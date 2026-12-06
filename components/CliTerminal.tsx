import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';
import {
  ENGINEER_PROFILE,
  FLAGSHIP_PROJECTS,
  POST_MORTEMS,
} from '../data/portfolioData';

interface CliTerminalProps {
  latencyMs: number;
  onExit: () => void;
}

interface TerminalEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: 'default' | 'accent' | 'success' | 'muted' | 'warn'; href?: string }[];
}

const SUPPORTED_COMMANDS = [
  'help',
  'whoami',
  'certs',
  'projects',
  'stack',
  'contact',
  'clear',
  'exit',
] as const;

const WELCOME_ENTRY: TerminalEntry = {
  id: 0,
  lines: [
    {
      text: `Connected to ${ENGINEER_PROFILE.region} (${ENGINEER_PROFILE.runtime}) — Iremide Isaac-Oloye Interactive Shell`,
      tone: 'accent',
    },
    {
      text: "Type 'help' to list available commands, or click any quick command below.",
      tone: 'muted',
    },
  ],
};

export function CliTerminal({ latencyMs, onExit }: CliTerminalProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>([WELCOME_ENTRY]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    if (cmd === 'exit') {
      setInput('');
      onExit();
      return;
    }

    let outputLines: TerminalEntry['lines'] = [];

    switch (cmd) {
      case 'help':
        outputLines = [
          { text: 'Available commands:', tone: 'accent' },
          { text: '  whoami     Engineer identity, region, and runtime role' },
          { text: '  certs      Verified cloud certifications and credentials' },
          { text: '  projects   Flagship Cloud, DevOps & Distributed Systems projects' },
          { text: '  stack      Core IaC, container, CI/CD, and language tooling' },
          { text: '  contact    Direct email, GitHub, and LinkedIn endpoints' },
          { text: '  clear      Clear terminal output buffer' },
          { text: '  exit       Return to GUI View' },
        ];
        break;

      case 'whoami':
        outputLines = [
          { text: `${ENGINEER_PROFILE.name}`, tone: 'success' },
          { text: `Role:          ${ENGINEER_PROFILE.role}` },
          { text: `Region:        ${ENGINEER_PROFILE.region} (latency: ${latencyMs}ms)` },
          { text: `Runtime:       ${ENGINEER_PROFILE.runtime}` },
          { text: `Certification: ${ENGINEER_PROFILE.certification}` },
          { text: '', tone: 'muted' },
          { text: ENGINEER_PROFILE.bio, tone: 'muted' },
        ];
        break;

      case 'certs':
        outputLines = [
          { text: '[VERIFIED] Google Cloud Certified - Associate Cloud Engineer', tone: 'success' },
          { text: '  Focus Areas: IAM & Workload Identity Federation, GKE Autopilot,' },
          { text: '               Cloud Run Serverless, VPC Networking, Cloud SQL HA,' },
          { text: '               Cloud Monitoring SLOs & Terraform Provisioning.' },
        ];
        break;

      case 'projects':
        outputLines = [
          { text: 'Flagship Systems & Post-Mortems:', tone: 'accent' },
          ...FLAGSHIP_PROJECTS.flatMap((p) => [
            { text: `  [${p.index}] ${p.title}`, tone: 'success' as const },
            { text: `      Pattern: ${p.architecture.pattern}` },
            {
              text: `      Metrics: ${p.outcomes.map((o) => `${o.label}: ${o.value}`).join(' · ')}`,
              tone: 'muted' as const,
            },
          ]),
          { text: '  Post-Mortems:', tone: 'warn' },
          ...POST_MORTEMS.map((pm) => ({
            text: `    · ${pm.incidentCode}: ${pm.title} (${pm.deltaLabel})`,
          })),
        ];
        break;

      case 'stack':
        outputLines = [
          { text: 'Infrastructure & Software Stack:', tone: 'accent' },
          { text: '  Cloud & IaC:      Google Cloud Platform (GCP), Terraform, VPC, IAM' },
          { text: '  Containers:       Docker (Distroless / Multi-stage), Kubernetes (GKE), Cloud Run' },
          { text: '  CI/CD & Sec:      GitHub Actions, OIDC, Trivy, Cosign, Artifact Registry' },
          { text: '  Languages:        Go, TypeScript, Bash, SQL (PostgreSQL / Redis)' },
          { text: '  Observability:    OpenTelemetry, Prometheus, Grafana, Cloud Logging' },
        ];
        break;

      case 'contact':
        outputLines = [
          { text: 'Direct Endpoints:', tone: 'accent' },
          {
            text: `  Email:    ${ENGINEER_PROFILE.email}`,
            tone: 'success',
            href: `mailto:${ENGINEER_PROFILE.email}`,
          },
          {
            text: `  GitHub:   ${ENGINEER_PROFILE.github}`,
            href: ENGINEER_PROFILE.github,
          },
          {
            text: `  LinkedIn: ${ENGINEER_PROFILE.linkedin}`,
            href: ENGINEER_PROFILE.linkedin,
          },
        ];
        break;

      default:
        outputLines = [
          {
            text: `zsh: command not found: ${cmd}. Type 'help' to see supported commands.`,
            tone: 'warn',
          },
        ];
        break;
    }

    const entryId = nextId.current++;
    setEntries((prev) => [...prev, { id: entryId, command: raw.trim(), lines: outputLines }]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = SUPPORTED_COMMANDS.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <section
      aria-label="Interactive CLI Terminal Mode"
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      {/* Top Bar above Terminal */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <h1 className="font-display text-lg font-semibold text-slate-100">
            Interactive CLI Terminal
          </h1>
          <span className="font-mono text-xs text-slate-400">
            · {ENGINEER_PROFILE.region}
          </span>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#232936] bg-[#11141B] px-3.5 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:bg-[#171B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to GUI View</span>
        </button>
      </div>

      {/* Terminal Window */}
      <div
        className="overflow-hidden rounded-xl border border-[#232936] bg-[#0B0E14]"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between border-b border-[#1E2430] bg-[#11141B] px-4 py-2.5">
          <div className="font-mono text-xs text-slate-300">
            iremide@{ENGINEER_PROFILE.region}:~
          </div>
          <div className="font-mono text-[11px] tabular-nums text-slate-400">
            bash · Tab autocomplete · ↑/↓ history
          </div>
        </div>

        {/* Output Buffer */}
        <div
          ref={scrollRef}
          className="h-[440px] overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-4 last:mb-0">
              {entry.command && (
                <div className="flex items-center gap-2 text-slate-100">
                  <span className="text-emerald-400 shrink-0">
                    iremide@{ENGINEER_PROFILE.region}:~$
                  </span>
                  <span>{entry.command}</span>
                </div>
              )}
              <div className={entry.command ? 'mt-1.5 space-y-0.5' : 'space-y-0.5'}>
                {entry.lines.map((line, i) => {
                  const colorClass =
                    line.tone === 'accent'
                      ? 'text-sky-400 font-medium'
                      : line.tone === 'success'
                        ? 'text-emerald-400'
                        : line.tone === 'warn'
                          ? 'text-amber-400'
                          : line.tone === 'muted'
                            ? 'text-slate-400'
                            : 'text-slate-200';

                  if (line.href) {
                    return (
                      <div key={i} className={colorClass}>
                        <a
                          href={line.href}
                          target={line.href.startsWith('http') ? '_blank' : undefined}
                          rel={line.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="underline decoration-slate-600 underline-offset-4 hover:text-sky-300 hover:decoration-sky-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {line.text}
                        </a>
                      </div>
                    );
                  }

                  return (
                    <pre key={i} className={`whitespace-pre-wrap break-words font-mono ${colorClass}`}>
                      {line.text || '\u00A0'}
                    </pre>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Active Prompt */}
          <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
            <label
              htmlFor="cli-command-input"
              className="font-mono text-emerald-400 whitespace-nowrap shrink-0"
            >
              iremide@{ENGINEER_PROFILE.region}:~$
            </label>
            <input
              id="cli-command-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="type a command (e.g. help)"
              className="min-w-0 flex-1 bg-transparent font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
          </form>
        </div>

        {/* Quick Command Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#1E2430] bg-[#11141B] px-4 py-3">
          <span className="font-mono text-[11px] text-slate-400 mr-1">Quick run:</span>
          {SUPPORTED_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(cmd);
              }}
              className="min-h-[32px] rounded border border-[#232936] bg-[#0B0E14] px-2.5 py-1 font-mono text-xs text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

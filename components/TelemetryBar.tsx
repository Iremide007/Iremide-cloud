import { CheckCircle2, Monitor, Terminal } from 'lucide-react';
import { ENGINEER_PROFILE } from '../data/portfolioData';

export type ViewMode = 'gui' | 'cli';

interface TelemetryBarProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  latencyMs: number;
}

export function TelemetryBar({ mode, onModeChange, latencyMs }: TelemetryBarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1E2430] bg-[#090B0E]/95 backdrop-blur-md">
      <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Wordmark + Operational State */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            onClick={(e) => {
              if (mode === 'cli') {
                e.preventDefault();
                onModeChange('gui');
              }
            }}
            className="font-display text-sm font-semibold tracking-tight text-slate-100 whitespace-nowrap shrink-0 hover:text-sky-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            {ENGINEER_PROFILE.name}
          </a>
          <span className="hidden sm:inline text-slate-700" aria-hidden="true">
            /
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wide text-emerald-400 whitespace-nowrap shrink-0">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>SYSTEM OPERATIONAL</span>
          </span>
        </div>

        {/* Zone 2: SRE Telemetry Readout */}
        <div
          className="hidden md:flex items-center gap-2.5 font-mono text-xs tabular-nums text-slate-400 whitespace-nowrap shrink-0"
          aria-label="Infrastructure telemetry"
        >
          <span className="text-slate-300">{ENGINEER_PROFILE.region}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>{ENGINEER_PROFILE.runtime}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-sky-400">{latencyMs} ms</span>
        </div>

        {/* Zone 3: GUI / Interactive CLI Mode Toggle */}
        <div
          role="group"
          aria-label="Interface view mode"
          className="flex items-center rounded-lg border border-[#232936] bg-[#11141B] p-0.5 shrink-0"
        >
          <button
            type="button"
            onClick={() => onModeChange('gui')}
            aria-pressed={mode === 'gui'}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              mode === 'gui'
                ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>GUI View</span>
          </button>
          <button
            type="button"
            onClick={() => onModeChange('cli')}
            aria-pressed={mode === 'cli'}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              mode === 'cli'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>CLI Mode</span>
          </button>
        </div>
      </div>
    </header>
  );
}

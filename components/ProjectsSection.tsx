import { useEffect, useState } from 'react';
import { Check, Copy, Layers, Workflow } from 'lucide-react';
import { FLAGSHIP_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ArchitectureDiagram } from './ArchitectureDiagram';

export type ProjectTab = 'overview' | 'architecture';

interface ProjectsSectionProps {
  defaultTabSignal: { tab: ProjectTab; nonce: number };
}

function ProjectCard({
  project,
  defaultTabSignal,
}: {
  project: ProjectItem;
  defaultTabSignal: { tab: ProjectTab; nonce: number };
}) {
  const [activeTab, setActiveTab] = useState<ProjectTab>('overview');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultTabSignal.nonce > 0) {
      setActiveTab(defaultTabSignal.tab);
    }
  }, [defaultTabSignal]);

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(project.architecture.snippetCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-xl border border-[#232936] bg-[#11141B] p-6 sm:p-8">
      {/* Card Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 md:flex-row md:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span className="text-sky-400">{project.index}.</span>
            <span>{project.repoRef}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>{project.architecture.region}</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
        </div>

        {/* Overview vs Architecture & Infra Tab Switcher */}
        <div
          role="tablist"
          aria-label={`${project.title} views`}
          className="inline-flex self-start rounded-lg border border-[#232936] bg-[#0B0E14] p-0.5 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              activeTab === 'overview'
                ? 'bg-[#1A202C] text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Overview</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'architecture'}
            onClick={() => setActiveTab('architecture')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              activeTab === 'architecture'
                ? 'bg-sky-500/15 text-sky-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Workflow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Architecture &amp; Infra</span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' ? (
        <div className="mt-6 space-y-6">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.summary}
          </p>

          {/* Quantitative Outcomes */}
          <div className="grid grid-cols-1 gap-4 border-y border-[#1E2430] py-5 sm:grid-cols-3">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <div className="text-xs text-slate-400">{outcome.label}</div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-emerald-400">
                  {outcome.value}
                </div>
              </div>
            ))}
          </div>

          {/* Unboxed Tech Stack */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-slate-300">
            <span className="text-slate-500">Stack:</span>
            {project.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-3">
                <span>{tech}</span>
                {idx < project.stack.length - 1 && (
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {/* Interactive Visual Flow Diagram */}
          <ArchitectureDiagram
            region={project.architecture.region}
            pattern={project.architecture.pattern}
            nodes={project.architecture.nodes}
          />

          {/* Terraform / YAML Snippet */}
          <div className="overflow-hidden rounded-lg border border-[#232936] bg-[#0B0E14]">
            <div className="flex items-center justify-between gap-4 border-b border-[#1E2430] bg-[#0E1219] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300 truncate">
                <span>{project.architecture.snippetFilename}</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-400 uppercase">
                  {project.architecture.snippetLanguage}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded border border-[#232936] bg-[#141821] px-2.5 py-1 font-mono text-[11px] text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
              <code>{project.architecture.snippetCode}</code>
            </pre>
          </div>
        </div>
      )}
    </article>
  );
}

export function ProjectsSection({ defaultTabSignal }: ProjectsSectionProps) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Flagship Cloud &amp; DevOps Systems
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Production architectures built with Terraform, Kubernetes, Cloud Run, and GitHub Actions. Toggle any system to inspect topology flows and IaC definitions.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
          3 Production Architectures
        </div>
      </div>

      <div className="mt-8 space-y-8">
        {FLAGSHIP_PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            defaultTabSignal={defaultTabSignal}
          />
        ))}
      </div>
    </section>
  );
}

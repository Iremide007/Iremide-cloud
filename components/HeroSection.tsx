import { useState } from 'react';
import { ArrowDownRight, Server, ShieldCheck, Terminal } from 'lucide-react';
import { ENGINEER_PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onInspectArchitecture: () => void;
  onLaunchCli: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/hero_cloud_infra_1795116993561.jpg';

export function HeroSection({ onInspectArchitecture, onLaunchCli }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
      {/* 2-Column Hero Split */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Engineering Identity & CTAs */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            {/* Kicker: Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-sky-400">{ENGINEER_PROFILE.role}</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>{ENGINEER_PROFILE.region}</span>
            </div>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-slate-50 leading-[1.08]"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              {ENGINEER_PROFILE.name}
            </h1>

            {/* Verified Certification Line */}
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-400">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ENGINEER_PROFILE.certification}</span>
            </div>

            {/* Bio */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {ENGINEER_PROFILE.bio}
            </p>

            {/* Core Stack: Clean Unboxed Typographic Row */}
            <div className="mt-6 border-t border-[#1E2430] pt-5">
              <div className="text-xs font-medium text-slate-400">Core Infrastructure & Language Stack</div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-sm text-slate-200">
                {ENGINEER_PROFILE.skills.map((skill, idx) => (
                  <span key={skill} className="inline-flex items-center gap-3">
                    <span>{skill}</span>
                    {idx < ENGINEER_PROFILE.skills.length - 1 && (
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onInspectArchitecture}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span>Inspect Architecture</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onLaunchCli}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2A3241] bg-[#11141B] px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:bg-[#171B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <Terminal className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>Launch CLI Mode</span>
            </button>
          </div>
        </div>

        {/* Right Column: Infrastructure Hardware Visual */}
        <div className="lg:col-span-5">
          <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[#232936] bg-[#11141B] lg:h-full lg:min-h-[380px]">
            {!imgFailed ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Enterprise cloud compute blades and network patch infrastructure in a European data center"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#11141B] via-[#151A24] to-[#090B0E] p-6 text-center">
                <Server className="h-10 w-10 text-slate-500" aria-hidden="true" />
                <p className="mt-3 font-mono text-xs text-slate-400">
                  {ENGINEER_PROFILE.region} · {ENGINEER_PROFILE.runtime}
                </p>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <div className="font-mono text-xs text-slate-300">europe-west1 · Belgium</div>
                <div className="mt-0.5 text-xs text-slate-400">
                  Production IaC, Kubernetes &amp; Serverless Mesh
                </div>
              </div>
              <span className="font-mono text-xs tabular-nums text-emerald-400 whitespace-nowrap shrink-0">
                99.99% SLA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Baseline Metrics Strip */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#1E2430] py-6 lg:grid-cols-4">
        {ENGINEER_PROFILE.baselineMetrics.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <div className="text-xs text-slate-400">{metric.label}</div>
            <div className="mt-1 font-mono text-base font-medium tabular-nums text-slate-100 sm:text-lg">
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { ENGINEER_PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ENGINEER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-[#1E2430] bg-[#090B0E]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs text-sky-400">Contact &amp; Engineering Links</div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Let&apos;s build resilient cloud infrastructure.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              Available for Cloud Infrastructure, DevOps/SRE, and Go/TypeScript backend engineering collaborations.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            {/* Primary Email Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-3">
              <a
                href={`mailto:${ENGINEER_PROFILE.email}`}
                className="inline-flex items-center gap-2.5 font-mono text-sm text-slate-100 hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <Mail className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>{ENGINEER_PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[#232936] bg-[#0B0E14] px-3 py-1 font-mono text-xs text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                {copiedEmail ? (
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

            {/* External Profile Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={ENGINEER_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={ENGINEER_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#1E2430] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>© 2026 {ENGINEER_PROFILE.name}. All rights reserved.</div>
          <div className="font-mono">
            {ENGINEER_PROFILE.certification} · {ENGINEER_PROFILE.region}
          </div>
        </div>
      </div>
    </footer>
  );
}

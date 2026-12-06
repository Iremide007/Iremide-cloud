import { useEffect, useState } from 'react';
import { CliTerminal } from './components/CliTerminal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { PostMortemsSection } from './components/PostMortemsSection';
import { ProjectsSection, type ProjectTab } from './components/ProjectsSection';
import { TelemetryBar, type ViewMode } from './components/TelemetryBar';

export default function App() {
  const [mode, setMode] = useState<ViewMode>('gui');
  const [latencyMs, setLatencyMs] = useState<number>(14);
  const [projectTabSignal, setProjectTabSignal] = useState<{
    tab: ProjectTab;
    nonce: number;
  }>({ tab: 'overview', nonce: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      // Simulate realistic europe-west1 regional probe jitter (11ms - 18ms)
      setLatencyMs((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const next = prev + delta;
        return Math.max(11, Math.min(18, next));
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  const handleInspectArchitecture = () => {
    setMode('gui');
    setProjectTabSignal((prev) => ({
      tab: 'architecture',
      nonce: prev.nonce + 1,
    }));
    window.requestAnimationFrame(() => {
      const target = document.getElementById('projects');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleLaunchCli = () => {
    setMode('cli');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100">
      <TelemetryBar mode={mode} onModeChange={setMode} latencyMs={latencyMs} />

      <main>
        {mode === 'cli' ? (
          <CliTerminal latencyMs={latencyMs} onExit={() => setMode('gui')} />
        ) : (
          <>
            <HeroSection
              onInspectArchitecture={handleInspectArchitecture}
              onLaunchCli={handleLaunchCli}
            />
            <ProjectsSection defaultTabSignal={projectTabSignal} />
            <PostMortemsSection />
            <ContactSection />
          </>
        )}
      </main>
    </div>
  );
}

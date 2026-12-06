import { useState } from 'react';
import { Activity, ArrowRight, Database, Globe, Server } from 'lucide-react';
import type { ArchNode } from '../data/portfolioData';

interface ArchitectureDiagramProps {
  region: string;
  pattern: string;
  nodes: ArchNode[];
}

function LayerIcon({ layer }: { layer: ArchNode['layer'] }) {
  switch (layer) {
    case 'edge':
      return <Globe className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    case 'compute':
      return <Server className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'data':
      return <Database className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />;
    case 'observability':
      return <Activity className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />;
  }
}

export function ArchitectureDiagram({ region, pattern, nodes }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="rounded-lg border border-[#232936] bg-[#0B0E14] p-4 sm:p-5">
      {/* Diagram Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2430] pb-3">
        <div className="text-xs font-medium text-slate-300">{pattern}</div>
        <div className="font-mono text-[11px] text-slate-400 whitespace-nowrap">{region}</div>
      </div>

      {/* Flow Nodes */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-2">
        {nodes.map((node, index) => {
          const isSelected = node.id === selectedNode?.id;
          return (
            <div key={node.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`w-full rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  isSelected
                    ? 'border-sky-500/50 bg-[#141A24]'
                    : 'border-[#232936] bg-[#10131A] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <LayerIcon layer={node.layer} />
                  <span className="font-mono text-[10px] text-slate-400 truncate">
                    {node.protocol}
                  </span>
                </div>
                <div className="mt-2.5 text-xs font-semibold text-slate-100 truncate">
                  {node.label}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400 truncate">{node.sublabel}</div>
              </button>
              {index < nodes.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 text-slate-600 md:block"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Inspection Strip */}
      {selectedNode && (
        <div className="mt-4 flex flex-col gap-1 border-t border-[#1E2430] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-300">
            <span className="font-semibold text-slate-100">{selectedNode.label}:</span>{' '}
            {selectedNode.detail}
          </div>
          <span className="font-mono text-[11px] text-sky-400 whitespace-nowrap shrink-0">
            {selectedNode.protocol}
          </span>
        </div>
      )}
    </div>
  );
}

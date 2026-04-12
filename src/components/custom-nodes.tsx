'use client';

import { Handle, Position } from '@xyflow/react';
import { dbColorMap } from '@/lib/dfd-data';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DataStoreNode({ data, selected }: { data: any; selected?: boolean }) {
  const borderColorMap: Record<string, string> = {
    d1: 'border-blue-500',
    d2: 'border-violet-500',
    d3: 'border-emerald-500',
    d4: 'border-amber-500',
  };

  const bgIdMap: Record<string, string> = {
    d1: 'bg-gradient-to-b from-blue-500 to-blue-600',
    d2: 'bg-gradient-to-b from-violet-500 to-violet-600',
    d3: 'bg-gradient-to-b from-emerald-500 to-emerald-600',
    d4: 'bg-gradient-to-b from-amber-500 to-amber-600',
  };

  const borderCls = borderColorMap[data.colorClass] ?? 'border-gray-400';
  const bgIdCls = bgIdMap[data.colorClass] ?? 'bg-gray-400';

  return (
    <div
      className={`
        flex min-w-[210px] bg-card border-y-2 border-x-0 transition-all duration-200
        ${borderCls}
        ${selected ? 'ring-2 ring-offset-1 ring-blue-500/40 shadow-lg' : 'shadow-sm'}
      `}
    >
      <Handle type="target" position={Position.Top} id="top" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />
      <Handle type="target" position={Position.Left} id="left" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />
      <Handle type="source" position={Position.Right} id="right" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />

      {/* ID Section */}
      <div className={`min-w-[44px] flex items-center justify-center px-1.5 py-2.5 font-mono text-[13px] font-bold text-white border-r-2 ${borderCls} ${bgIdCls}`}>
        {data.id}
      </div>

      {/* Content */}
      <div className="px-4 py-2.5 flex flex-col justify-center">
        <div className="text-[13px] font-semibold text-foreground leading-tight">
          {data.name}
        </div>
        <div className="text-[10px] text-muted-foreground mt-0.5 max-w-[180px] leading-snug">
          {data.description}
        </div>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProcessNode({ data, selected }: { data: any; selected?: boolean }) {
  const borderColorMap: Record<string, string> = {
    u1: 'border-blue-500',
    u2: 'border-violet-500',
    u3: 'border-emerald-500',
    u4: 'border-amber-500',
    u5: 'border-rose-500',
    u6: 'border-cyan-500',
    u7: 'border-indigo-500',
    u8: 'border-teal-500',
  };

  const headerBgMap: Record<string, string> = {
    u1: 'bg-blue-500/5 dark:bg-blue-500/15',
    u2: 'bg-violet-500/5 dark:bg-violet-500/15',
    u3: 'bg-emerald-500/5 dark:bg-emerald-500/15',
    u4: 'bg-amber-500/5 dark:bg-amber-500/15',
    u5: 'bg-rose-500/5 dark:bg-rose-500/15',
    u6: 'bg-cyan-500/5 dark:bg-cyan-500/15',
    u7: 'bg-indigo-500/5 dark:bg-indigo-500/15',
    u8: 'bg-teal-500/5 dark:bg-teal-500/15',
  };

  const badgeBgMap: Record<string, string> = {
    u1: 'bg-blue-500',
    u2: 'bg-violet-500',
    u3: 'bg-emerald-500',
    u4: 'bg-amber-500',
    u5: 'bg-rose-500',
    u6: 'bg-cyan-500',
    u7: 'bg-indigo-500',
    u8: 'bg-teal-500',
  };

  const borderCls = borderColorMap[data.colorClass] ?? 'border-gray-400';
  const headerBgCls = headerBgMap[data.colorClass] ?? '';
  const badgeBgCls = badgeBgMap[data.colorClass] ?? 'bg-gray-400';

  // Aggregate activities from all connected DBs
  const allActivities: { dbId: string; activity: string }[] = [];
  if (data.activities) {
    Object.entries(data.activities).forEach(([dbId, acts]) => {
      (acts as string[]).forEach(act => {
        allActivities.push({ dbId, activity: act });
      });
    });
  }

  const displayLimit = 5;
  const displayed = allActivities.slice(0, displayLimit);
  const remaining = allActivities.length - displayLimit;

  return (
    <div
      className={`
        min-w-[200px] max-w-[270px] rounded-xl bg-card border-2 overflow-hidden
        transition-all duration-200 hover:shadow-lg hover:scale-[1.02]
        ${borderCls}
        ${selected ? 'ring-2 ring-offset-1 ring-blue-500/40 shadow-xl' : 'shadow-md'}
      `}
    >
      <Handle type="target" position={Position.Top} id="top" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />
      <Handle type="target" position={Position.Left} id="left" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />
      <Handle type="source" position={Position.Right} id="right" className="!w-2 !h-2 !bg-blue-500 !border-2 !border-card" />

      {/* Header */}
      <div className={`px-3.5 py-2 flex items-center gap-2 border-b border-border ${headerBgCls}`}>
        <span className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded text-white ${badgeBgCls}`}>
          {data.id}
        </span>
        <span className="text-[13px] font-semibold text-foreground">{data.name}</span>
        <span className="ml-auto text-base">{data.icon}</span>
      </div>

      {/* Body */}
      <div className="px-3.5 py-2.5">
        <ul className="text-[11px] text-muted-foreground leading-relaxed space-y-0.5">
          {displayed.map((item, idx) => (
            <li key={idx} className="flex items-start gap-1">
              <span
                className="font-mono text-[9px] font-bold shrink-0 mt-0.5"
                style={{ color: dbColorMap[item.dbId] || '#888' }}
              >
                [{item.dbId}]
              </span>
              <span>{item.activity}</span>
            </li>
          ))}
          {remaining > 0 && (
            <li className="text-muted-foreground/60 italic">
              +{remaining} kegiatan lainnya...
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export const nodeTypes = {
  dataStore: DataStoreNode,
  process: ProcessNode,
};

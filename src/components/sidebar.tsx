'use client';

import { Database, Settings, ChevronRight } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { databases, units, unitActivities } from '@/lib/dfd-data';
import { cn } from '@/lib/utils';

export function Sidebar({
  collapsed,
  selectedId,
  onSelectDb,
  onSelectUnit,
}: {
  collapsed: boolean;
  selectedId: string | null;
  onSelectDb: (id: string) => void;
  onSelectUnit: (id: string) => void;
}) {
  const dbBorderActive: Record<string, string> = {
    D1: 'border-blue-500 bg-blue-500/5 dark:bg-blue-500/10',
    D2: 'border-violet-500 bg-violet-500/5 dark:bg-violet-500/10',
    D3: 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10',
    D4: 'border-amber-500 bg-amber-500/5 dark:bg-amber-500/10',
  };

  const dbIconBg: Record<string, string> = {
    D1: 'bg-gradient-to-br from-blue-500 to-blue-600',
    D2: 'bg-gradient-to-br from-violet-500 to-violet-600',
    D3: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    D4: 'bg-gradient-to-br from-amber-500 to-amber-600',
  };

  return (
    <aside
      className={cn(
        'h-full bg-card border-r border-border transition-all duration-300 ease-in-out',
        collapsed ? 'w-0 min-w-0 overflow-hidden border-r-0' : 'w-[340px] min-w-[340px]'
      )}
    >
      <ScrollArea className="h-full">
        <div className="p-5 space-y-5">
          {/* Data Stores */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Database className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Data Store (Database)
              </span>
            </div>
            <div className="space-y-2.5">
              {databases.map(db => {
                const usedByCount = Object.entries(unitActivities).filter(
                  ([, acts]) => acts[db.id]
                ).length;
                const isActive = selectedId === db.id;

                return (
                  <button
                    key={db.id}
                    onClick={() => onSelectDb(db.id)}
                    className={cn(
                      'w-full text-left p-3.5 rounded-xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group',
                      isActive
                        ? dbBorderActive[db.id]
                        : 'border-border bg-background hover:border-muted-foreground/30'
                    )}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0', dbIconBg[db.id])}>
                        {db.id}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-foreground truncate">{db.shortName}</div>
                        <div className="text-[11px] text-muted-foreground">Digunakan oleh {usedByCount} unit</div>
                      </div>
                      <ChevronRight className={cn(
                        'h-4 w-4 text-muted-foreground/50 ml-auto shrink-0 transition-transform',
                        isActive && 'rotate-90 text-foreground'
                      )} />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{db.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Process Units */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Settings className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Process (Unit / Bagian)
              </span>
            </div>
            <div className="space-y-1.5">
              {units.map(unit => {
                const activities = unitActivities[unit.id] || {};
                const dbCount = Object.keys(activities).length;
                const actCount = Object.values(activities).flat().length;
                const isActive = selectedId === unit.id;

                return (
                  <button
                    key={unit.id}
                    onClick={() => onSelectUnit(unit.id)}
                    className={cn(
                      'w-full text-left p-3 rounded-lg border flex items-center gap-2.5 transition-all duration-200 hover:shadow-sm',
                      isActive
                        ? 'border-violet-500 bg-violet-500/5 dark:bg-violet-500/10'
                        : 'border-border bg-background hover:border-muted-foreground/30'
                    )}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0"
                      style={{
                        background: `${unit.color}12`,
                        border: `1px solid ${unit.color}30`,
                      }}
                    >
                      {unit.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-foreground truncate">{unit.name}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">
                        {unit.id} · {dbCount} DB · {actCount} kegiatan
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}

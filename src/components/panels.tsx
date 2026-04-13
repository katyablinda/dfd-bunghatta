'use client';

import { X, Database, ArrowRightLeft, GitBranch } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { databases, units, unitActivities, crossUnitFlows } from '@/lib/dfd-data';

interface NodeData {
  id: string;
  type: string;
  data: Record<string, unknown>;
}

interface EdgeData {
  id: string;
  data?: Record<string, unknown>;
}

// ===== DETAIL PANEL =====
export function DetailPanel({
  selectedNode,
  selectedEdge,
  onClose,
}: {
  selectedNode: NodeData | null;
  selectedEdge: EdgeData | null;
  onClose: () => void;
}) {
  if (!selectedNode && !selectedEdge) return null;

  // Database detail
  if (selectedNode && selectedNode.type === 'dataStore') {
    const db = selectedNode.data;
    const connectedUnits: { unit: typeof units[0]; activities: string[] }[] = [];
    Object.entries(unitActivities).forEach(([unitId, dbActivities]) => {
      if (dbActivities[db.id as string]) {
        const unit = units.find(u => u.id === unitId)!;
        connectedUnits.push({ unit, activities: dbActivities[db.id as string] });
      }
    });

    return (
      <Card className="absolute top-4 right-4 z-10 w-[340px] shadow-xl border-border/80 animate-in slide-in-from-right-2 duration-300">
        <CardHeader className="pb-3 relative">
          <Button variant="ghost" size="icon" className="absolute top-3 right-3 h-7 w-7" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 pr-8">
            <Database className="h-5 w-5" style={{ color: db.color as string }} />
            <div>
              <CardTitle className="text-base">{db.fullName as string || db.name as string}</CardTitle>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">{db.id as string} — Data Store</p>
            </div>
          </div>
        </CardHeader>
        <Separator />
        <ScrollArea className="max-h-[calc(100vh-200px)]">
          <CardContent className="pt-4 space-y-4">
            {/* Description */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Deskripsi</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{db.description as string}</p>
            </div>

            {/* Fields */}
            {(db.fields as string[]) && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Field Utama</h4>
                <div className="flex flex-wrap gap-1.5">
                  {(db.fields as string[]).map((field: string, idx: number) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-xs font-medium"
                      style={{
                        borderColor: `${db.color as string}40`,
                        color: db.color as string,
                        backgroundColor: `${db.color as string}08`,
                      }}
                    >
                      {field}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Connected Units */}
            {connectedUnits.map(({ unit, activities }) => (
              <div key={unit.id}>
                <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: unit.color }}>
                  {unit.icon} {unit.name} ({unit.id})
                </h4>
                <div className="space-y-1">
                  {activities.map((act, idx) => (
                    <div key={idx} className="text-sm px-3 py-1.5 rounded-lg bg-muted/50 text-muted-foreground border border-border/50">
                      {act}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </ScrollArea>
      </Card>
    );
  }

  // Unit detail
  if (selectedNode && selectedNode.type === 'process') {
    const unit = selectedNode.data;
    const activities = (unit.activities as Record<string, string[]>) || {};
    const crossFlows = crossUnitFlows.filter(
      f => f.from === unit.id || f.to === unit.id
    );

    return (
      <Card className="absolute top-4 right-4 z-10 w-[340px] max-h-[calc(100vh-32px)] shadow-xl border-border/80 animate-in slide-in-from-right-2 duration-300 flex flex-col">
        <CardHeader className="pb-3 relative shrink-0">
          <Button variant="ghost" size="icon" className="absolute top-3 right-3 h-7 w-7" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
          <div className="pr-8">
            <CardTitle className="text-base flex items-center gap-2">
              <span>{unit.icon as string}</span>
              {unit.name as string}
            </CardTitle>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">{unit.id as string} — Process</p>
          </div>
        </CardHeader>
        <Separator className="shrink-0" />
        <div className="overflow-y-auto flex-1 min-h-0">
          <CardContent className="pt-4 space-y-4 pb-6">
            {Object.entries(activities).map(([dbId, acts]) => {
              const db = databases.find(d => d.id === dbId);
              return (
                <div key={dbId}>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5" style={{ color: db?.color }}>
                    <Database className="h-3 w-3" /> {db?.name || dbId}
                  </h4>
                  <div className="space-y-1">
                    {acts.map((act: string, idx: number) => (
                      <div key={idx} className="text-sm px-3 py-1.5 rounded-lg bg-muted/50 text-muted-foreground border border-border/50">
                        {act}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {crossFlows.length > 0 && (
              <>
                <Separator />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                    <ArrowRightLeft className="h-3 w-3" /> Interaksi Antar Unit
                  </h4>
                  <div className="space-y-2">
                    {crossFlows.map((flow, idx) => {
                      const fromUnit = units.find(u => u.id === flow.from);
                      const toUnit = units.find(u => u.id === flow.to);
                      return (
                        <div key={idx} className="text-sm px-3 py-2 rounded-lg bg-muted/50 border border-border/50">
                          <div className="flex items-center gap-1 font-medium text-foreground text-xs mb-1">
                            <span>{fromUnit?.icon}</span> {fromUnit?.name}
                            <GitBranch className="h-3 w-3 text-muted-foreground mx-1" />
                            <span>{toUnit?.icon}</span> {toUnit?.name}
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{flow.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </div>
      </Card>
    );
  }

  // Edge detail
  if (selectedEdge) {
    const edgeData = selectedEdge.data;
    if (!edgeData) return null;

    if (edgeData.isCrossUnit) {
      return (
        <Card className="absolute top-4 right-4 z-10 w-[340px] shadow-xl border-border/80 animate-in slide-in-from-right-2 duration-300">
          <CardHeader className="pb-3 relative">
            <Button variant="ghost" size="icon" className="absolute top-3 right-3 h-7 w-7" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
            <div className="pr-8">
              <CardTitle className="text-base flex items-center gap-2">
                <ArrowRightLeft className="h-4 w-4" /> Interaksi Antar Unit
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                {edgeData.fromName as string} → {edgeData.toName as string}
              </p>
            </div>
          </CardHeader>
          <Separator />
          <CardContent className="pt-4 space-y-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Deskripsi</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{edgeData.description as string}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Database Terkait</h4>
              <div className="flex flex-wrap gap-1.5">
                {(edgeData.databases as string[]).map((dbId: string, idx: number) => {
                  const db = databases.find(d => d.id === dbId);
                  return (
                    <Badge key={idx} variant="outline" style={{
                      borderColor: `${db?.color}40`,
                      color: db?.color,
                      backgroundColor: `${db?.color}08`,
                    }}>
                      {dbId}: {db?.shortName}
                    </Badge>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    // Regular DB -> Unit edge
    return (
      <Card className="absolute top-4 right-4 z-10 w-[340px] shadow-xl border-border/80 animate-in slide-in-from-right-2 duration-300">
        <CardHeader className="pb-3 relative">
          <Button variant="ghost" size="icon" className="absolute top-3 right-3 h-7 w-7" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
          <div className="pr-8">
            <CardTitle className="text-base flex items-center gap-2">
              <Database className="h-4 w-4" /> Aliran Data
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              {edgeData.dbName as string} → {edgeData.unitName as string}
            </p>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Kegiatan</h4>
          <div className="space-y-1">
            {((edgeData.activities as string[]) || []).map((act: string, idx: number) => (
              <div key={idx} className="text-sm px-3 py-1.5 rounded-lg bg-muted/50 text-muted-foreground border border-border/50">
                {act}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}

// ===== LEGEND PANEL =====
export function LegendPanel() {
  return (
    <Card className="absolute bottom-4 right-4 z-10 w-[320px] shadow-xl border-border/80 animate-in slide-in-from-bottom-2 duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          📋 Legenda — Notasi Gane &amp; Sarson
        </CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="pt-3 space-y-3">
        {/* Shapes */}
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Bentuk Notasi</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-9 h-5 border-y-2 border-blue-500 flex">
                <div className="w-3 h-full border-r-2 border-blue-500 bg-blue-500/10" />
              </div>
              <span>Data Store (Penyimpanan Data)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-9 h-[22px] rounded-md border-2 border-violet-500 bg-violet-500/5" />
              <span>Process (Proses / Unit)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="relative w-9 h-0.5 bg-muted-foreground">
                <div className="absolute right-0 -top-[3px] w-0 h-0 border-l-[6px] border-l-muted-foreground border-y-[4px] border-y-transparent" />
              </div>
              <span>Data Flow (Aliran Data)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="relative w-9 h-0 border-t-[1.5px] border-dashed border-muted-foreground">
                <div className="absolute right-0 -top-[3px] w-0 h-0 border-l-[6px] border-l-muted-foreground border-y-[4px] border-y-transparent" />
              </div>
              <span>Cross-Unit Flow</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* DB Colors */}
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Warna Database</h4>
          <div className="space-y-1.5">
            {databases.map(db => (
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground" key={db.id}>
                <div className="w-3 h-3 rounded-sm shrink-0" style={{ background: db.color }} />
                <span className="font-mono text-[11px] font-semibold w-5">{db.id}</span>
                <span>{db.shortName}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
          Klik pada node atau edge untuk melihat detail kegiatan dan aliran data.
        </p>
      </CardContent>
    </Card>
  );
}

'use client';

import { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { Sun, Moon, PanelLeftClose, PanelLeft, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

import { nodeTypes } from '@/components/custom-nodes';
import { DetailPanel, LegendPanel } from '@/components/panels';
import { Sidebar } from '@/components/sidebar';
import { useTheme } from '@/components/theme-provider';
import { generateNodes, generateEdges, databases, units } from '@/lib/dfd-data';

export default function DFDFlow() {
  const initialNodes = useMemo(() => generateNodes() as Node[], []);
  const initialEdges = useMemo(() => generateEdges() as Edge[], []);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const { theme, toggleTheme } = useTheme();
  const [showLegend, setShowLegend] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedNode, setSelectedNode] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedEdge, setSelectedEdge] = useState<any>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
    setSelectedEdge(null);
    setSelectedId(node.id);
  }, []);

  const onEdgeClick = useCallback((_: React.MouseEvent, edge: Edge) => {
    setSelectedEdge(edge);
    setSelectedNode(null);
    setSelectedId(null);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null);
    setSelectedId(null);
  }, []);

  const closeDetail = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null);
    setSelectedId(null);
  }, []);

  const handleSelectDb = useCallback((dbId: string) => {
    setSelectedId(dbId);
    const node = nodes.find(n => n.id === dbId);
    if (node) {
      setSelectedNode(node);
      setSelectedEdge(null);
    }
  }, [nodes]);

  const handleSelectUnit = useCallback((unitId: string) => {
    setSelectedId(unitId);
    const node = nodes.find(n => n.id === unitId);
    if (node) {
      setSelectedNode(node);
      setSelectedEdge(null);
    }
  }, [nodes]);

  const nodeColor = useCallback((node: Node) => {
    const data = node.data as Record<string, unknown>;
    if (data?.color) return data.color as string;
    return '#94a3b8';
  }, []);

  const totalEdges = edges.filter(e => !(e.data as Record<string, unknown>)?.isCrossUnit).length;
  const crossEdges = edges.filter(e => (e.data as Record<string, unknown>)?.isCrossUnit).length;

  return (
    <div className="w-full h-full">
      {/* ===== HEADER ===== */}
      <header className="fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center justify-between px-5 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-extrabold text-sm shadow-lg shadow-blue-500/20">
            UBH
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold text-foreground tracking-tight leading-tight">
              Data Flow Diagram — Universitas Bung Hatta
            </h1>
            <span className="text-[11px] text-muted-foreground">
              Sistem Informasi Terintegrasi · Notasi Gane &amp; Sarson
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Legend Toggle */}
          <Tooltip>
            <TooltipTrigger render={<Button variant={showLegend ? 'default' : 'outline'} size="sm" onClick={() => setShowLegend(prev => !prev)} className="gap-1.5 text-xs" />}>
              <BookOpen className="h-3.5 w-3.5" />
              Legenda
            </TooltipTrigger>
            <TooltipContent>Tampilkan legenda notasi</TooltipContent>
          </Tooltip>

          {/* Sidebar Toggle */}
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" size="sm" onClick={() => setSidebarCollapsed(prev => !prev)} className="gap-1.5 text-xs" />}>
              {sidebarCollapsed ? <PanelLeft className="h-3.5 w-3.5" /> : <PanelLeftClose className="h-3.5 w-3.5" />}
              Panel
            </TooltipTrigger>
            <TooltipContent>{sidebarCollapsed ? 'Buka panel' : 'Tutup panel'}</TooltipContent>
          </Tooltip>

          {/* Theme Toggle */}
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" size="icon" className="h-8 w-8" onClick={toggleTheme} />}>
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </TooltipTrigger>
            <TooltipContent>
              {theme === 'light' ? 'Mode gelap' : 'Mode terang'}
            </TooltipContent>
          </Tooltip>
        </div>
      </header>

      {/* ===== MAIN CONTAINER ===== */}
      <div className="flex h-screen pt-[68px]">
        <Sidebar
          collapsed={sidebarCollapsed}
          selectedId={selectedId}
          onSelectDb={handleSelectDb}
          onSelectUnit={handleSelectUnit}
        />

        <div className="flex-1 h-full relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.3}
            maxZoom={2}
            defaultEdgeOptions={{ type: 'smoothstep' }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1.5}
              className="!bg-background"
              color="hsl(var(--muted-foreground) / 0.15)"
            />
            <Controls
              position="bottom-left"
              showInteractive={false}
              className="!border !border-border !rounded-xl !overflow-hidden !shadow-lg [&>button]:!bg-card [&>button]:!border-b [&>button]:!border-border [&>button]:!text-muted-foreground [&>button:hover]:!bg-accent [&>button>svg]:!fill-muted-foreground"
            />
            <MiniMap
              nodeColor={nodeColor}
              position="top-right"
              style={{ width: 180, height: 120 }}
              maskColor="hsl(var(--background) / 0.7)"
              className="!bg-card/90 !border !border-border !rounded-xl !overflow-hidden"
            />
          </ReactFlow>

          {/* Detail Panel */}
          <DetailPanel
            selectedNode={selectedNode}
            selectedEdge={selectedEdge}
            onClose={closeDetail}
          />

          {/* Legend Panel */}
          {showLegend && <LegendPanel />}

          {/* Info Bar */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-card/80 backdrop-blur-xl border border-border rounded-xl px-5 py-2.5 flex items-center gap-5 shadow-lg">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span>{databases.length} Data Store</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-violet-500" />
              <span>{units.length} Process</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{totalEdges} Aliran Data</span>
            </div>
            <Badge variant="outline" className="text-xs gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {crossEdges} Interaksi
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

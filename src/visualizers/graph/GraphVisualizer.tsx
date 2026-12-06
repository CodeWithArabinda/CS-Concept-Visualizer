import { useMemo, useState } from 'react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';
import { usePlayback } from '../../hooks/usePlayback';
import {
  DEFAULT_NODES,
  generateGraphSteps,
  getEdgesForAlgo,
  isDirectedAlgo,
} from './graphAlgorithms';

const SCC_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export default function GraphVisualizer({ topic }: { topic: TopicMeta }) {
  const [startNode, setStartNode] = useState(0);
  const edges = useMemo(() => getEdgesForAlgo(topic.id), [topic.id]);
  const directed = isDirectedAlgo(topic.id);

  const steps = useMemo(
    () => generateGraphSteps(topic.id, startNode),
    [topic.id, startNode]
  );

  const playback = usePlayback(steps.length, 650);
  const current = steps[playback.stepIndex] ?? steps[0];

  const hasEdge = (list: [number, number][], u: number, v: number) =>
    list.some(([a, b]) => (a === u && b === v) || (!directed && a === v && b === u));

  return (
    <VisualizerShell
      topic={topic}
      explanation={current.explanation}
      stats={[
        { label: current.auxLabel, value: current.auxItems.join(', ') || '—' },
        { label: 'Visited', value: `${current.visitedNodes.length} / ${DEFAULT_NODES.length}` },
      ]}
      playback={{
        stepIndex: playback.stepIndex,
        totalSteps: steps.length,
        isPlaying: playback.isPlaying,
        speedMs: playback.speedMs,
        onTogglePlay: playback.togglePlay,
        onStepBack: playback.stepBackward,
        onStepForward: playback.stepForward,
        onReset: playback.reset,
        onSpeedChange: playback.setSpeedMs,
        isAtStart: playback.isAtStart,
        isAtEnd: playback.isAtEnd,
      }}
      controls={
        !['kruskal', 'floyd-warshall', 'topological-sort', 'scc'].includes(topic.id) ? (
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-400">Start Vertex:</span>
            {DEFAULT_NODES.map((n) => (
              <button
                key={n.id}
                onClick={() => {
                  setStartNode(n.id);
                  playback.reset();
                }}
                className={`w-8 h-8 rounded-lg font-mono font-bold cursor-pointer transition-colors ${
                  startNode === n.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        ) : undefined
      }
      legend={[
        { label: 'Active', colorClass: 'bg-amber-400' },
        { label: 'In Queue/Stack', colorClass: 'bg-indigo-500' },
        { label: 'Visited / MST', colorClass: 'bg-emerald-500' },
      ]}
    >
      <div className="space-y-4">
        <div className="w-full overflow-x-auto bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
          <svg viewBox="0 0 760 340" className="w-full min-w-[520px] h-[320px]">
            {directed && (
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="26"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
                </marker>
              </defs>
            )}

            {edges.map((e, idx) => {
              const n1 = DEFAULT_NODES[e.u];
              const n2 = DEFAULT_NODES[e.v];
              const isAct =
                current.activeEdge &&
                ((current.activeEdge[0] === e.u && current.activeEdge[1] === e.v) ||
                  (!directed &&
                    current.activeEdge[0] === e.v &&
                    current.activeEdge[1] === e.u));
              const isHl = hasEdge(current.highlightedEdges, e.u, e.v);
              const mx = (n1.x + n2.x) / 2;
              const my = (n1.y + n2.y) / 2;

              return (
                <g key={idx}>
                  <line
                    x1={n1.x}
                    y1={n1.y}
                    x2={n2.x}
                    y2={n2.y}
                    stroke={isAct ? '#f59e0b' : isHl ? '#10b981' : '#94a3b8'}
                    strokeWidth={isAct ? 4 : isHl ? 3.5 : 2}
                    markerEnd={directed ? 'url(#arrow)' : undefined}
                  />
                  {topic.id !== 'bfs' && topic.id !== 'dfs' && topic.id !== 'topological-sort' && topic.id !== 'scc' && (
                    <g>
                      <circle cx={mx} cy={my} r={11} className="fill-white dark:fill-slate-900" />
                      <text
                        x={mx}
                        y={my + 4}
                        textAnchor="middle"
                        className="font-mono text-[11px] font-bold fill-slate-700 dark:fill-slate-300"
                      >
                        {e.w}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {DEFAULT_NODES.map((n) => {
              const isAct = current.activeNode === n.id;
              const isVis = current.visitedNodes.includes(n.id);
              const isQ = current.queuedNodes.includes(n.id);
              const group = current.nodeGroups?.[n.id];

              let fill = '#334155';
              if (group !== undefined) fill = SCC_COLORS[group % SCC_COLORS.length];
              else if (isAct) fill = '#f59e0b';
              else if (isQ) fill = '#6366f1';
              else if (isVis) fill = '#10b981';

              return (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r={24} fill={fill} stroke="#ffffff" strokeWidth={3} />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fill="#ffffff"
                    className="font-mono text-sm font-bold"
                  >
                    {n.label}
                  </text>
                  {current.distances && (
                    <text
                      x={n.x}
                      y={n.y - 31}
                      textAnchor="middle"
                      className="font-mono text-xs font-bold fill-blue-600 dark:fill-blue-400"
                    >
                      d={current.distances[n.id]}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {current.matrix && (
          <div className="overflow-x-auto">
            <table className="mx-auto text-center font-mono text-xs border-collapse">
              <thead>
                <tr>
                  <th className="p-1.5 text-slate-400"></th>
                  {DEFAULT_NODES.map((n) => (
                    <th key={n.id} className="p-1.5 text-slate-500">{n.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {current.matrix.map((row, i) => (
                  <tr key={i}>
                    <td className="p-1.5 font-bold text-slate-500">{DEFAULT_NODES[i].label}</td>
                    {row.map((val, j) => (
                      <td
                        key={j}
                        className="w-10 h-9 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 font-semibold"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </VisualizerShell>
  );
}

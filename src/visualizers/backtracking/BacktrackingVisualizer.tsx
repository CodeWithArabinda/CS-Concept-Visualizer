import { useMemo } from 'react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';
import { usePlayback } from '../../hooks/usePlayback';
import { generateBacktrackingSteps } from './backtrackingAlgorithms';

const GRAPH_COLORS = ['#64748b', '#3b82f6', '#10b981', '#f59e0b'];

export default function BacktrackingVisualizer({ topic }: { topic: TopicMeta }) {
  const steps = useMemo(() => generateBacktrackingSteps(topic.id), [topic.id]);
  const playback = usePlayback(steps.length, 380);
  const current = steps[playback.stepIndex] ?? steps[0];

  return (
    <VisualizerShell
      topic={topic}
      explanation={current.explanation}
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
    >
      {current.kind === 'grid' && (
        <div className="flex justify-center py-4 overflow-x-auto">
          <div
            className="grid gap-1 p-2 bg-slate-200 dark:bg-slate-800 rounded-xl"
            style={{
              gridTemplateColumns: `repeat(${current.grid[0].length}, minmax(0, 1fr))`,
            }}
          >
            {current.grid.map((row, r) =>
              row.map((cell, c) => {
                const isAct =
                  current.activeCell?.[0] === r && current.activeCell?.[1] === c;
                const isBlocked = current.blockedCells?.some(
                  ([br, bc]) => br === r && bc === c
                );
                const isPath = current.pathCells?.some(
                  ([pr, pc]) => pr === r && pc === c
                );
                const isChecker = (r + c) % 2 === 1;

                let bg = isChecker
                  ? 'bg-slate-100 dark:bg-slate-900'
                  : 'bg-white dark:bg-slate-950';
                if (isBlocked) bg = 'bg-slate-800 dark:bg-slate-700 text-slate-500';
                if (isPath) bg = 'bg-emerald-500 text-white';
                if (isAct) bg = 'bg-amber-400 text-slate-950 scale-105 shadow-md';

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-md flex items-center justify-center font-mono font-bold text-sm sm:text-base transition-all ${bg}`}
                  >
                    {cell}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {current.kind === 'graph' && (
        <div className="w-full overflow-x-auto bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
          <svg viewBox="0 0 600 350" className="w-full min-w-[440px] h-[320px]">
            {current.edges.map(([u, v], idx) => {
              const n1 = current.nodes[u];
              const n2 = current.nodes[v];
              const inPath = current.path.some(
                (p, i) =>
                  i < current.path.length - 1 &&
                  ((p === u && current.path[i + 1] === v) ||
                    (p === v && current.path[i + 1] === u))
              );
              return (
                <line
                  key={idx}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  stroke={inPath ? '#10b981' : '#94a3b8'}
                  strokeWidth={inPath ? 4 : 2}
                />
              );
            })}
            {current.nodes.map((n) => {
              const isAct = current.activeNode === n.id;
              const inPath = current.path.includes(n.id);
              const fill = isAct
                ? '#f59e0b'
                : current.colors[n.id] > 0
                ? GRAPH_COLORS[current.colors[n.id]]
                : inPath
                ? '#10b981'
                : '#475569';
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
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {current.kind === 'list' && (
        <div className="space-y-6 py-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {current.items.map((item, i) => (
              <div
                key={i}
                className="px-5 py-3 rounded-xl bg-blue-600 text-white font-mono font-bold text-lg shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="text-center font-mono text-sm">
            <span className="text-slate-500">Current State: </span>
            <span className="font-bold text-amber-600 dark:text-amber-400">
              {current.current}
            </span>
          </div>
          <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Solutions Found ({current.results.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {current.results.length === 0 ? (
                <span className="text-xs font-mono text-slate-400">Searching...</span>
              ) : (
                current.results.map((r, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-mono text-xs font-bold"
                  >
                    {r}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </VisualizerShell>
  );
}

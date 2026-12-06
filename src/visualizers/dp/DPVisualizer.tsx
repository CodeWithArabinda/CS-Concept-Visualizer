import { useMemo } from 'react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';
import { usePlayback } from '../../hooks/usePlayback';
import { generateDPSteps } from './dpAlgorithms';

export default function DPVisualizer({ topic }: { topic: TopicMeta }) {
  const steps = useMemo(() => generateDPSteps(topic.id), [topic.id]);
  const playback = usePlayback(steps.length, 450);
  const current = steps[playback.stepIndex] ?? steps[0];

  return (
    <VisualizerShell
      topic={topic}
      explanation={current.explanation}
      stats={[{ label: 'Result', value: current.answer }]}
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
      legend={[
        { label: 'Current Cell', colorClass: 'bg-blue-600' },
        { label: 'Dependency Subproblem', colorClass: 'bg-amber-400' },
      ]}
    >
      <div className="overflow-x-auto py-4">
        <table className="mx-auto border-collapse font-mono text-xs sm:text-sm">
          <thead>
            <tr>
              <th className="p-2.5 text-slate-400 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
                DP
              </th>
              {current.cols.map((col, j) => (
                <th
                  key={j}
                  className="p-2.5 min-w-12 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.table.map((row, i) => (
              <tr key={i}>
                <th className="p-2.5 text-left text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 whitespace-nowrap">
                  {current.rows[i]}
                </th>
                {row.map((val, j) => {
                  const isActive =
                    current.activeCell?.[0] === i && current.activeCell?.[1] === j;
                  const isDep = current.highlightCells.some(
                    ([r, c]) => r === i && c === j
                  );
                  return (
                    <td
                      key={j}
                      className={`p-2.5 text-center border border-slate-200 dark:border-slate-800 font-bold transition-colors ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : isDep
                          ? 'bg-amber-300/80 dark:bg-amber-500/40 text-slate-900 dark:text-white'
                          : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualizerShell>
  );
}

import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Shuffle } from 'lucide-react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';
import { usePlayback } from '../../hooks/usePlayback';
import { generateSearchSteps } from './searchingAlgorithms';

function makeArray(sorted: boolean): number[] {
  const arr = Array.from({ length: 16 }, () => Math.floor(Math.random() * 90) + 5);
  return sorted ? arr.sort((a, b) => a - b) : arr;
}

export default function SearchingVisualizer({ topic }: { topic: TopicMeta }) {
  const isSortedAlgo = topic.id !== 'linear-search';
  const [searchParams, setSearchParams] = useSearchParams();
  const [array, setArray] = useState<number[]>(() => {
    const raw = searchParams.get('arr');
    if (raw) {
      const nums = raw.split(',').map(Number).filter((n) => !Number.isNaN(n));
      if (nums.length >= 2) return isSortedAlgo ? nums.sort((a, b) => a - b) : nums;
    }
    return makeArray(isSortedAlgo);
  });
  const [target, setTarget] = useState<number>(() => {
    const t = Number(searchParams.get('target'));
    return !Number.isNaN(t) && searchParams.get('target') !== null
      ? t
      : array[Math.floor(array.length * 0.65)];
  });

  const steps = useMemo(
    () => generateSearchSteps(topic.id, array, target),
    [topic.id, array, target]
  );

  const playback = usePlayback(steps.length, 550);
  const current = steps[playback.stepIndex] ?? steps[0];

  const handleRandomize = () => {
    const next = makeArray(isSortedAlgo);
    const nextTarget = next[Math.floor(Math.random() * next.length)];
    setArray(next);
    setTarget(nextTarget);
    setSearchParams({ arr: next.join(','), target: String(nextTarget) }, { replace: true });
    playback.reset();
  };

  return (
    <VisualizerShell
      topic={topic}
      explanation={current.explanation}
      stats={[
        { label: 'Target', value: target },
        { label: 'Comparisons', value: current.comparisons },
        { label: 'Active Range', value: current.low <= current.high ? `[${current.low}..${current.high}]` : 'Empty' },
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
        <div className="flex flex-wrap items-center gap-3 w-full">
          <button
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> New Array
          </button>

          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="text-slate-600 dark:text-slate-400">Target:</span>
            <input
              type="number"
              value={target}
              onChange={(e) => {
                setTarget(Number(e.target.value));
                playback.reset();
              }}
              className="w-20 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
            />
          </div>

          <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto">
            Click any cell to set it as target
          </span>
        </div>
      }
      legend={[
        { label: 'In Search Range', colorClass: 'bg-blue-500' },
        { label: 'Currently Checking', colorClass: 'bg-amber-400' },
        { label: 'Checked / Excluded', colorClass: 'bg-slate-300 dark:bg-slate-700' },
        { label: 'Found', colorClass: 'bg-emerald-500' },
      ]}
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5 py-10 px-3 bg-slate-50/70 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-800/80">
        {current.array.map((val, idx) => {
          const isFound = current.foundIndex === idx;
          const isCurrent = current.current === idx;
          const isVisited = current.visited.includes(idx);
          const inRange = idx >= current.low && idx <= current.high;

          let boxStyle =
            'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100';
          if (!inRange || isVisited) {
            boxStyle =
              'bg-slate-200/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600';
          }
          if (inRange && !isVisited) {
            boxStyle =
              'bg-blue-50 dark:bg-blue-950/50 border-blue-400 dark:border-blue-600 text-blue-900 dark:text-blue-200';
          }
          if (isCurrent) {
            boxStyle =
              'bg-amber-400 border-amber-500 text-slate-950 scale-110 shadow-md';
          }
          if (isFound) {
            boxStyle =
              'bg-emerald-500 border-emerald-600 text-white scale-110 shadow-lg ring-4 ring-emerald-400/30';
          }

          return (
            <button
              key={idx}
              onClick={() => {
                setTarget(val);
                playback.reset();
              }}
              className={`w-12 h-14 sm:w-14 sm:h-16 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${boxStyle}`}
            >
              <span className="text-sm sm:text-base font-mono font-bold">{val}</span>
              <span className="text-[10px] opacity-70 font-mono">[{idx}]</span>
            </button>
          );
        })}
      </div>
    </VisualizerShell>
  );
}

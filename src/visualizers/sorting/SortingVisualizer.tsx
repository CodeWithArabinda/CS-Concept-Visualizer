import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Shuffle } from 'lucide-react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';
import { usePlayback } from '../../hooks/usePlayback';
import { generateSortSteps } from './sortingAlgorithms';

function randomArray(size = 16): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 88) + 12);
}

function parseArrParam(param: string | null): number[] | null {
  if (!param) return null;
  const nums = param
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 999)
    .slice(0, 30);
  return nums.length >= 2 ? nums : null;
}

export default function SortingVisualizer({ topic }: { topic: TopicMeta }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFromUrl = parseArrParam(searchParams.get('arr'));
  const [inputArray, setInputArray] = useState<number[]>(() => initialFromUrl ?? randomArray(16));
  const [size, setSize] = useState(inputArray.length);
  const [customText, setCustomText] = useState('');

  const steps = useMemo(
    () => generateSortSteps(topic.id, inputArray),
    [topic.id, inputArray]
  );

  const playback = usePlayback(steps.length, 300);
  const current = steps[playback.stepIndex] ?? steps[0];
  const maxVal = Math.max(...current.array, 100);

  const updateArray = (next: number[]) => {
    setInputArray(next);
    setSize(next.length);
    setSearchParams({ arr: next.join(',') }, { replace: true });
    playback.reset();
  };

  const handleRandomize = (newSize = size) => {
    updateArray(randomArray(newSize));
  };

  const handleApplyCustom = () => {
    const parsed = customText
      .split(/[,\s]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 999)
      .slice(0, 30);
    if (parsed.length >= 2) {
      updateArray(parsed);
    }
  };

  return (
    <VisualizerShell
      topic={topic}
      explanation={current.explanation}
      activeCodeLine={current.activeLine}
      stats={[
        { label: 'Comparisons', value: current.comparisons },
        { label: 'Writes/Swaps', value: current.swaps },
        { label: 'Elements', value: current.array.length },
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
        <div className="flex flex-wrap items-center gap-2.5 w-full">
          <button
            onClick={() => handleRandomize(size)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Random
          </button>

          <button
            onClick={() => updateArray([...Array.from({ length: size }, (_, i) => 12 + i * 5)])}
            className="px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 cursor-pointer"
          >
            Sorted (Best)
          </button>

          <button
            onClick={() => updateArray([...Array.from({ length: size }, (_, i) => 12 + (size - 1 - i) * 5)])}
            className="px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 hover:bg-rose-100 cursor-pointer"
          >
            Reversed (Worst)
          </button>

          <button
            onClick={() => updateArray(Array.from({ length: size }, (_, i) => [20, 45, 70, 20, 90, 45][i % 6]))}
            className="px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 hover:bg-amber-100 cursor-pointer"
          >
            Duplicates
          </button>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span>Size: {size}</span>
            <input
              type="range"
              min={6}
              max={28}
              value={size}
              onChange={(e) => {
                const s = Number(e.target.value);
                setSize(s);
                handleRandomize(s);
              }}
              className="w-20 accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="e.g. 42, 17, 85, 23, 9"
              className="px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleApplyCustom}
              className="px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-semibold bg-slate-900 dark:bg-slate-700 text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Set Array
            </button>
          </div>
        </div>
      }
      legend={[
        { label: 'Default', colorClass: 'bg-blue-500' },
        { label: 'Comparing', colorClass: 'bg-amber-400' },
        { label: 'Swapping / Writing', colorClass: 'bg-rose-500' },
        { label: 'Pivot', colorClass: 'bg-purple-500' },
        { label: 'Sorted', colorClass: 'bg-emerald-500' },
      ]}
    >
      <div className="h-72 sm:h-80 flex items-end justify-center gap-1.5 sm:gap-2 px-2 pt-6 pb-2 bg-slate-50/70 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-800/80">
        {current.array.map((val, idx) => {
          const isSwapping = current.swapping.includes(idx);
          const isComparing = current.comparing.includes(idx);
          const isSorted = current.sorted.includes(idx);
          const isPivot = current.pivot === idx;

          let barColor = 'bg-blue-500 dark:bg-blue-600';
          if (isSorted) barColor = 'bg-emerald-500 dark:bg-emerald-500';
          if (isPivot) barColor = 'bg-purple-500 dark:bg-purple-500';
          if (isComparing) barColor = 'bg-amber-400 dark:bg-amber-400 text-slate-900 -translate-y-1.5';
          if (isSwapping) barColor = 'bg-rose-500 dark:bg-rose-500 -translate-y-2 scale-y-105';

          const heightPct = Math.max(12, Math.round((val / maxVal) * 100));

          return (
            <div
              key={idx}
              style={{ height: `${heightPct}%` }}
              className={`flex-1 max-w-11 rounded-t-lg ${barColor} text-white flex flex-col justify-end items-center pb-1.5 text-[10px] sm:text-xs font-mono font-bold transition-all duration-300 ease-out shadow-sm`}
            >
              {current.array.length <= 22 && <span>{val}</span>}
            </div>
          );
        })}
      </div>
    </VisualizerShell>
  );
}

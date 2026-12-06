import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  GitCompare,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { usePlayback } from '../hooks/usePlayback';
import { generateSortSteps } from '../visualizers/sorting/sortingAlgorithms';
import { generateSearchSteps } from '../visualizers/searching/searchingAlgorithms';

const SORT_TOPICS = TOPICS.filter((t) => t.category === 'sorting');
const SEARCH_TOPICS = TOPICS.filter((t) => t.category === 'searching');

function randomArray(len = 14): number[] {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 88) + 12);
}

export default function ComparePage() {
  const [mode, setMode] = useState<'sorting' | 'searching'>('sorting');
  const [leftSort, setLeftSort] = useState('bubble-sort');
  const [rightSort, setRightSort] = useState('quick-sort');
  const [leftSearch, setLeftSearch] = useState('linear-search');
  const [rightSearch, setRightSearch] = useState('binary-search');

  const [baseArray, setBaseArray] = useState<number[]>(() => randomArray(14));
  const sortedArray = useMemo(() => [...baseArray].sort((a, b) => a - b), [baseArray]);
  const [target, setTarget] = useState<number>(() => sortedArray[Math.floor(sortedArray.length * 0.7)]);

  const sortLeftSteps = useMemo(
    () => (mode === 'sorting' ? generateSortSteps(leftSort, baseArray) : []),
    [mode, leftSort, baseArray]
  );
  const sortRightSteps = useMemo(
    () => (mode === 'sorting' ? generateSortSteps(rightSort, baseArray) : []),
    [mode, rightSort, baseArray]
  );

  const searchLeftSteps = useMemo(
    () => (mode === 'searching' ? generateSearchSteps(leftSearch, sortedArray, target) : []),
    [mode, leftSearch, sortedArray, target]
  );
  const searchRightSteps = useMemo(
    () => (mode === 'searching' ? generateSearchSteps(rightSearch, sortedArray, target) : []),
    [mode, rightSearch, sortedArray, target]
  );

  const maxSteps =
    mode === 'sorting'
      ? Math.max(sortLeftSteps.length, sortRightSteps.length)
      : Math.max(searchLeftSteps.length, searchRightSteps.length);

  const playback = usePlayback(maxSteps, 320);

  const handleRandomize = () => {
    const next = randomArray(14);
    const nextSorted = [...next].sort((a, b) => a - b);
    setBaseArray(next);
    setTarget(nextSorted[Math.floor(Math.random() * nextSorted.length)]);
    playback.reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2.5 text-slate-900 dark:text-white">
            <GitCompare className="w-7 h-7 text-blue-600" />
            Side-by-Side Algorithm Comparison
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Run two algorithms on the exact same input simultaneously to compare operations and speed.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 self-start">
          {(['sorting', 'searching'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                playback.reset();
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                mode === m
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {m} Race
            </button>
          ))}
        </div>
      </div>

      {/* Unified Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={playback.togglePlay}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
          >
            {playback.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playback.isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={playback.stepBackward}
            disabled={playback.isAtStart}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={playback.stepForward}
            disabled={playback.isAtEnd}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={playback.reset}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
          <button
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> New Input
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
          {mode === 'searching' && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold">
              Target: {target}
            </span>
          )}
          <span>
            Step {playback.stepIndex + 1} / {maxSteps}
          </span>
        </div>
      </div>

      {/* Side-by-Side Cards */}
      {mode === 'sorting' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            { selected: leftSort, setSelected: setLeftSort, steps: sortLeftSteps },
            { selected: rightSort, setSelected: setRightSort, steps: sortRightSteps },
          ].map((side, idx) => {
            const step = side.steps[Math.min(playback.stepIndex, side.steps.length - 1)];
            const maxVal = Math.max(...step.array, 100);
            const finished = playback.stepIndex >= side.steps.length - 1;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <select
                    value={side.selected}
                    onChange={(e) => {
                      side.setSelected(e.target.value);
                      playback.reset();
                    }}
                    className="px-3 py-2 rounded-xl text-sm font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {SORT_TOPICS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.timeComplexity})
                      </option>
                    ))}
                  </select>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      finished
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {finished ? 'DONE' : `Step ${Math.min(playback.stepIndex + 1, side.steps.length)}/${side.steps.length}`}
                  </span>
                </div>

                <div className="flex gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
                  <span>
                    Comparisons: <strong className="text-slate-900 dark:text-white">{step.comparisons}</strong>
                  </span>
                  <span>
                    Writes/Swaps: <strong className="text-slate-900 dark:text-white">{step.swaps}</strong>
                  </span>
                </div>

                <div className="h-56 flex items-end justify-center gap-1.5 px-2 pt-4 pb-1 bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                  {step.array.map((val, i) => {
                    const isSwap = step.swapping.includes(i);
                    const isCmp = step.comparing.includes(i);
                    const isSorted = step.sorted.includes(i);
                    let color = 'bg-blue-500';
                    if (isSorted) color = 'bg-emerald-500';
                    if (isCmp) color = 'bg-amber-400 text-slate-950';
                    if (isSwap) color = 'bg-rose-500';
                    return (
                      <div
                        key={i}
                        style={{ height: `${Math.max(12, Math.round((val / maxVal) * 100))}%` }}
                        className={`flex-1 rounded-t-md ${color} text-white flex items-end justify-center pb-1 text-[10px] font-mono font-bold transition-all`}
                      >
                        {val}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            { selected: leftSearch, setSelected: setLeftSearch, steps: searchLeftSteps },
            { selected: rightSearch, setSelected: setRightSearch, steps: searchRightSteps },
          ].map((side, idx) => {
            const step = side.steps[Math.min(playback.stepIndex, side.steps.length - 1)];
            const finished = playback.stepIndex >= side.steps.length - 1;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <select
                    value={side.selected}
                    onChange={(e) => {
                      side.setSelected(e.target.value);
                      playback.reset();
                    }}
                    className="px-3 py-2 rounded-xl text-sm font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {SEARCH_TOPICS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.timeComplexity})
                      </option>
                    ))}
                  </select>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      finished
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Comparisons: {step.comparisons}
                  </span>
                </div>

                <div className="flex flex-wrap justify-center gap-2 py-6 px-2 bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
                  {step.array.map((val, i) => {
                    const isFound = step.foundIndex === i;
                    const isCur = step.current === i;
                    const isVis = step.visited.includes(i);
                    const inRange = i >= step.low && i <= step.high;
                    let cls = 'bg-slate-200/70 dark:bg-slate-800/40 text-slate-400 border-slate-200 dark:border-slate-800';
                    if (inRange && !isVis) cls = 'bg-blue-50 dark:bg-blue-950/40 border-blue-400 text-blue-800 dark:text-blue-200';
                    if (isCur) cls = 'bg-amber-400 border-amber-500 text-slate-950 scale-105';
                    if (isFound) cls = 'bg-emerald-500 border-emerald-600 text-white scale-110';
                    return (
                      <div
                        key={i}
                        className={`w-10 h-11 rounded-lg border-2 flex items-center justify-center font-mono text-xs font-bold transition-all ${cls}`}
                      >
                        {val}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

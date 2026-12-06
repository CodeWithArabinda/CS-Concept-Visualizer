import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Clock,
  HardDrive,
} from 'lucide-react';
import { TopicMeta, getCategoryById } from '../data/topics';

interface PlaybackProps {
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speedMs: number;
  onTogglePlay: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onSpeedChange: (ms: number) => void;
  isAtStart: boolean;
  isAtEnd: boolean;
}

interface VisualizerShellProps {
  topic: TopicMeta;
  explanation?: string;
  playback?: PlaybackProps;
  controls?: React.ReactNode;
  legend?: { label: string; colorClass: string }[];
  stats?: { label: string; value: string | number }[];
  children: React.ReactNode;
}

export function VisualizerShell({
  topic,
  explanation,
  playback,
  controls,
  legend,
  stats,
  children,
}: VisualizerShellProps) {
  const category = getCategoryById(topic.category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Dashboard
            </Link>
            <span>/</span>
            <span>{category?.label}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {topic.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {topic.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            Time: {topic.timeComplexity}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            <HardDrive className="w-3.5 h-3.5 text-emerald-500" />
            Space: {topic.spaceComplexity}
          </span>
        </div>
      </div>

      {/* Controls & Playback Bar */}
      {(controls || playback) && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
          {controls && <div className="flex flex-wrap items-center gap-3">{controls}</div>}

          {playback && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <button
                  onClick={playback.onTogglePlay}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors cursor-pointer"
                >
                  {playback.isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" /> Play
                    </>
                  )}
                </button>
                <button
                  onClick={playback.onStepBack}
                  disabled={playback.isAtStart}
                  title="Step Backward"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={playback.onStepForward}
                  disabled={playback.isAtEnd}
                  title="Step Forward"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={playback.onReset}
                  title="Reset"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span>Speed:</span>
                  <input
                    type="range"
                    min={50}
                    max={1200}
                    step={50}
                    value={1250 - playback.speedMs}
                    onChange={(e) => playback.onSpeedChange(1250 - Number(e.target.value))}
                    className="w-24 accent-blue-600 cursor-pointer"
                  />
                  <span className="font-mono w-12 text-right">{playback.speedMs}ms</span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-slate-700 dark:text-slate-300">
                  Step {playback.totalSteps > 0 ? playback.stepIndex + 1 : 0} / {playback.totalSteps}
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Explanation & Stats */}
      {(explanation || stats) && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {explanation && (
            <div className="lg:col-span-2 bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 rounded-2xl px-4 py-3 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 animate-pulse" />
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {explanation}
              </p>
            </div>
          )}
          {stats && stats.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-1.5 mr-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400">{s.label}:</span>
                  <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Visualization Canvas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm">
        {children}

        {legend && legend.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
            {legend.map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-sm ${item.colorClass}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

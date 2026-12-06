import React, { useEffect, useState } from 'react';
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
  Maximize2,
  Minimize2,
  Share2,
  Check,
  Code2,
  Copy,
  Lightbulb,
} from 'lucide-react';
import { TopicMeta, getCategoryById } from '../data/topics';
import { CodeLang, getCodeSnippets } from '../data/codeSnippets';
import { getTopicInsight } from '../data/topicInsights';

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
  activeCodeLine?: number;
  playback?: PlaybackProps;
  controls?: React.ReactNode;
  legend?: { label: string; colorClass: string }[];
  stats?: { label: string; value: string | number }[];
  children: React.ReactNode;
}

export function VisualizerShell({
  topic,
  explanation,
  activeCodeLine,
  playback,
  controls,
  legend,
  stats,
  children,
}: VisualizerShellProps) {
  const category = getCategoryById(topic.category);
  const insight = getTopicInsight(topic.id);
  const [projectorMode, setProjectorMode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [codeLang, setCodeLang] = useState<CodeLang>('python');
  const [copiedCode, setCopiedCode] = useState(false);

  const snippets = getCodeSnippets(
    topic.id,
    topic.title,
    topic.timeComplexity,
    topic.spaceComplexity
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' && projectorMode) {
        setProjectorMode(false);
      } else if (e.key === 'p' || e.key === 'P') {
        setProjectorMode((v) => !v);
      } else if (playback) {
        if (e.code === 'Space') {
          e.preventDefault();
          playback.onTogglePlay();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          playback.onStepForward();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          playback.onStepBack();
        } else if (e.key === 'r' || e.key === 'R') {
          playback.onReset();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playback, projectorMode]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippets[codeLang]);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore
    }
  };

  const wrapperClass = projectorMode
    ? 'fixed inset-0 z-50 bg-white dark:bg-slate-950 overflow-y-auto px-6 sm:px-10 py-6 space-y-5'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5';

  return (
    <div className={wrapperClass}>
      {/* Breadcrumb & Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1.5">
          {!projectorMode && (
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
          )}
          <h1
            className={`${
              projectorMode ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
            } font-extrabold tracking-tight text-slate-900 dark:text-white`}
          >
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
          <button
            onClick={() => setShowCode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              showCode
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Code
          </button>
          <button
            onClick={handleCopyLink}
            title="Copy shareable lecture link"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" /> Share
              </>
            )}
          </button>
          <button
            onClick={() => setProjectorMode((v) => !v)}
            title="Projector Mode (Shortcut: P)"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              projectorMode
                ? 'bg-amber-500 text-slate-950 border-amber-500'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {projectorMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" /> Exit Projector
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" /> Projector
              </>
            )}
          </button>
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
                  title="Play / Pause (Space)"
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
                  title="Step Backward (←)"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={playback.onStepForward}
                  disabled={playback.isAtEnd}
                  title="Step Forward (→)"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={playback.onReset}
                  title="Reset (R)"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
                <span className="hidden lg:inline text-[11px] text-slate-400 ml-2">
                  Keys: Space / ← / → / R / P
                </span>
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

      {/* Key Invariant / Recurrence Box */}
      {insight && (
        <div className="bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <span className="font-bold mr-1.5">Key Invariant:</span>
              <span>{insight.invariant}</span>
              {insight.watchOut && (
                <span className="block sm:inline sm:ml-2 text-amber-800/80 dark:text-amber-300/80">
                  • {insight.watchOut}
                </span>
              )}
            </div>
          </div>
          {insight.formula && (
            <code className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-amber-200 dark:border-amber-800/60 font-mono text-xs font-semibold text-amber-900 dark:text-amber-200 shrink-0">
              {insight.formula}
            </code>
          )}
        </div>
      )}

      {/* Explanation & Stats */}
      {(explanation || stats) && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" aria-live="polite">
          {explanation && (
            <div className="lg:col-span-2 bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 rounded-2xl px-4 py-3 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 animate-pulse" />
              <p
                className={`${
                  projectorMode ? 'text-base sm:text-lg' : 'text-sm'
                } font-medium text-slate-800 dark:text-slate-200`}
              >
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

      {/* Main Canvas + Optional Code Panel */}
      <div className={`grid grid-cols-1 ${showCode ? 'xl:grid-cols-3' : ''} gap-5`}>
        <div
          className={`${
            showCode ? 'xl:col-span-2' : ''
          } bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm`}
        >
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

        {showCode && (
          <div className="bg-slate-950 text-slate-100 border border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg">
                {(['python', 'cpp', 'java'] as CodeLang[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setCodeLang(lang)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                      codeLang === lang
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {lang === 'cpp' ? 'C++' : lang === 'python' ? 'Python' : 'Java'}
                  </button>
                ))}
              </div>
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 text-xs font-mono leading-relaxed overflow-x-auto text-slate-200 flex-1">
              {snippets[codeLang].split('\n').map((line, i) => {
                const lineNum = i + 1;
                const isActive = activeCodeLine === lineNum;
                return (
                  <div
                    key={i}
                    className={`flex gap-3 px-2 py-0.5 rounded transition-colors ${
                      isActive
                        ? 'bg-blue-500/25 border-l-2 border-blue-400 text-white font-semibold'
                        : 'border-l-2 border-transparent'
                    }`}
                  >
                    <span
                      className={`select-none w-5 text-right shrink-0 ${
                        isActive ? 'text-blue-300' : 'text-slate-600'
                      }`}
                    >
                      {lineNum}
                    </span>
                    <span>{line}</span>
                  </div>
                );
              })}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

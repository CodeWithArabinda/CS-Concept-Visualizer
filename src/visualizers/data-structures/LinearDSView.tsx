import { useState } from 'react';
import { Plus, Trash2, Search, RotateCcw, ArrowRight } from 'lucide-react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';

export function LinearDSView({ topic }: { topic: TopicMeta }) {
  const [items, setItems] = useState<number[]>([15, 28, 42, 7]);
  const [inputVal, setInputVal] = useState('33');
  const [highlightIdx, setHighlightIdx] = useState<number | null>(null);
  const [explanation, setExplanation] = useState(
    `Interactive ${topic.title}. Use the controls above to mutate the structure.`
  );

  // Hash Table state
  const TABLE_SIZE = 7;
  const [hashMode, setHashMode] = useState<'chaining' | 'probing'>('chaining');
  const [buckets, setBuckets] = useState<number[][]>([
    [14],
    [8],
    [],
    [10, 17],
    [],
    [12],
    [6],
  ]);
  const [probeTable, setProbeTable] = useState<(number | null)[]>([
    14, 8, null, 10, 17, 12, 6,
  ]);
  const [hashHighlight, setHashHighlight] = useState<number | null>(null);

  const numVal = Number(inputVal);

  // Stack / Queue / Linked List handlers
  const handlePush = () => {
    if (Number.isNaN(numVal)) return;
    if (items.length >= 10) {
      setExplanation('Max visual capacity (10) reached.');
      return;
    }
    const next = [...items, numVal];
    setItems(next);
    setHighlightIdx(next.length - 1);
    setExplanation(
      topic.id === 'stack'
        ? `Pushed ${numVal} onto Top of Stack (index ${next.length - 1}).`
        : topic.id === 'queue'
        ? `Enqueued ${numVal} at Rear of Queue.`
        : `Inserted ${numVal} at Tail of Linked List.`
    );
    setInputVal(String(Math.floor(Math.random() * 90) + 10));
  };

  const handlePop = () => {
    if (items.length === 0) {
      setExplanation(`${topic.title} is empty (Underflow).`);
      return;
    }
    if (topic.id === 'stack') {
      const removed = items[items.length - 1];
      setItems(items.slice(0, -1));
      setHighlightIdx(null);
      setExplanation(`Popped ${removed} from Top of Stack.`);
    } else {
      const removed = items[0];
      setItems(items.slice(1));
      setHighlightIdx(null);
      setExplanation(
        topic.id === 'queue'
          ? `Dequeued ${removed} from Front of Queue.`
          : `Deleted Head node (${removed}) from Linked List.`
      );
    }
  };

  const handleInsertHead = () => {
    if (Number.isNaN(numVal) || items.length >= 10) return;
    setItems([numVal, ...items]);
    setHighlightIdx(0);
    setExplanation(`Inserted ${numVal} as new Head of Linked List.`);
    setInputVal(String(Math.floor(Math.random() * 90) + 10));
  };

  const handleReverse = () => {
    setItems([...items].reverse());
    setHighlightIdx(null);
    setExplanation('Reversed all next pointers in O(n) time.');
  };

  const handleSearch = () => {
    const idx = items.indexOf(numVal);
    setHighlightIdx(idx >= 0 ? idx : null);
    setExplanation(
      idx >= 0
        ? `Found ${numVal} at position ${idx}!`
        : `${numVal} not found in ${topic.title}.`
    );
  };

  // Hash Table handlers
  const handleHashInsert = () => {
    if (Number.isNaN(numVal)) return;
    const h = ((numVal % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE;
    if (hashMode === 'chaining') {
      const next = buckets.map((b, i) => (i === h && !b.includes(numVal) ? [...b, numVal] : b));
      setBuckets(next);
      setHashHighlight(h);
      setExplanation(`hash(${numVal}) = ${numVal} % ${TABLE_SIZE} = ${h}. Inserted into bucket ${h}.`);
    } else {
      const next = [...probeTable];
      let idx = h;
      let steps = 0;
      while (next[idx] !== null && next[idx] !== numVal && steps < TABLE_SIZE) {
        idx = (idx + 1) % TABLE_SIZE;
        steps++;
      }
      if (steps >= TABLE_SIZE) {
        setExplanation('Hash Table is full!');
        return;
      }
      next[idx] = numVal;
      setProbeTable(next);
      setHashHighlight(idx);
      setExplanation(
        steps === 0
          ? `hash(${numVal}) = ${h}. Slot ${h} was empty -> placed at ${idx}.`
          : `Collision at ${h}! Linear probed ${steps} step(s) -> placed at slot ${idx}.`
      );
    }
    setInputVal(String(Math.floor(Math.random() * 90) + 10));
  };

  const handleHashDelete = () => {
    if (Number.isNaN(numVal)) return;
    if (hashMode === 'chaining') {
      const h = ((numVal % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE;
      setBuckets(buckets.map((b, i) => (i === h ? b.filter((v) => v !== numVal) : b)));
      setHashHighlight(h);
      setExplanation(`Removed ${numVal} from bucket ${h} (if present).`);
    } else {
      const idx = probeTable.indexOf(numVal);
      if (idx >= 0) {
        const next = [...probeTable];
        next[idx] = null;
        setProbeTable(next);
        setHashHighlight(idx);
        setExplanation(`Deleted ${numVal} from slot ${idx}.`);
      } else {
        setExplanation(`${numVal} not found in table.`);
      }
    }
  };

  if (topic.id === 'hash-table') {
    return (
      <VisualizerShell
        topic={topic}
        explanation={explanation}
        stats={[
          { label: 'Table Size', value: TABLE_SIZE },
          { label: 'Mode', value: hashMode === 'chaining' ? 'Separate Chaining' : 'Linear Probing' },
        ]}
        controls={
          <div className="flex flex-wrap items-center gap-2.5 w-full">
            <input
              type="number"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-24 px-3 py-1.5 rounded-xl text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
            <button
              onClick={handleHashInsert}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Insert
            </button>
            <button
              onClick={handleHashDelete}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            <div className="flex items-center gap-1 ml-auto bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {(['chaining', 'probing'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setHashMode(m);
                    setHashHighlight(null);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    hashMode === m
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {m === 'chaining' ? 'Chaining' : 'Linear Probing'}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="space-y-2.5 py-4">
          {Array.from({ length: TABLE_SIZE }, (_, idx) => {
            const isActive = hashHighlight === idx;
            return (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                  isActive
                    ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                }`}
              >
                <div className="w-12 h-10 rounded-lg bg-slate-900 dark:bg-slate-800 text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                  [{idx}]
                </div>
                {hashMode === 'chaining' ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {buckets[idx].length === 0 ? (
                      <span className="text-xs font-mono text-slate-400">null</span>
                    ) : (
                      buckets[idx].map((val, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <span className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-mono text-sm font-bold shadow-sm">
                            {val}
                          </span>
                          {j < buckets[idx].length - 1 && (
                            <ArrowRight className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      ))
                    )}
                  </div>
                ) : (
                  <div>
                    {probeTable[idx] === null ? (
                      <span className="text-xs font-mono text-slate-400">EMPTY</span>
                    ) : (
                      <span className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white font-mono text-sm font-bold shadow-sm">
                        {probeTable[idx]}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </VisualizerShell>
    );
  }

  return (
    <VisualizerShell
      topic={topic}
      explanation={explanation}
      stats={[
        { label: 'Size', value: items.length },
        {
          label: topic.id === 'stack' ? 'Top' : 'Front / Head',
          value:
            items.length === 0
              ? 'None'
              : topic.id === 'stack'
              ? items[items.length - 1]
              : items[0],
        },
      ]}
      controls={
        <div className="flex flex-wrap items-center gap-2.5 w-full">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-24 px-3 py-1.5 rounded-xl text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
          <button
            onClick={handlePush}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {topic.id === 'stack' ? 'Push' : topic.id === 'queue' ? 'Enqueue' : 'Append Tail'}
          </button>
          {topic.id === 'linked-list' && (
            <button
              onClick={handleInsertHead}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Insert Head
            </button>
          )}
          <button
            onClick={handlePop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {topic.id === 'stack' ? 'Pop' : topic.id === 'queue' ? 'Dequeue' : 'Delete Head'}
          </button>
          {topic.id === 'linked-list' && (
            <>
              <button
                onClick={handleSearch}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" /> Search
              </button>
              <button
                onClick={handleReverse}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reverse
              </button>
            </>
          )}
          <button
            onClick={() => {
              setItems([]);
              setHighlightIdx(null);
              setExplanation('Cleared all elements.');
            }}
            className="ml-auto px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Clear
          </button>
        </div>
      }
    >
      {topic.id === 'stack' ? (
        <div className="flex flex-col items-center justify-end min-h-[320px] py-6">
          <div className="w-56 border-x-4 border-b-4 border-slate-300 dark:border-slate-700 rounded-b-2xl p-3 flex flex-col-reverse gap-2 min-h-[260px] bg-slate-50/60 dark:bg-slate-950/40">
            {items.length === 0 ? (
              <div className="my-auto text-center text-xs font-mono text-slate-400">
                EMPTY STACK
              </div>
            ) : (
              items.map((val, idx) => {
                const isTop = idx === items.length - 1;
                const isHl = highlightIdx === idx;
                return (
                  <div
                    key={`${idx}-${val}`}
                    className={`h-11 rounded-xl font-mono font-bold text-sm flex items-center justify-between px-4 transition-all shadow-sm ${
                      isHl || isTop
                        ? 'bg-blue-600 text-white ring-2 ring-blue-400/40'
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <span>{val}</span>
                    {isTop && (
                      <span className="text-[10px] uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
                        TOP
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-3 min-h-[240px] py-10 px-4 bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
          {items.length === 0 ? (
            <span className="text-sm font-mono text-slate-400">EMPTY</span>
          ) : (
            items.map((val, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === items.length - 1;
              const isHl = highlightIdx === idx;
              return (
                <div key={`${idx}-${val}`} className="flex items-center gap-2.5">
                  <div
                    className={`relative px-5 py-3.5 rounded-xl border-2 font-mono font-bold text-base transition-all shadow-sm ${
                      isHl
                        ? 'bg-amber-400 border-amber-500 text-slate-950 scale-105'
                        : 'bg-white dark:bg-slate-800 border-blue-500/60 dark:border-blue-500/50 text-slate-900 dark:text-white'
                    }`}
                  >
                    {val}
                    {isFirst && (
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                        {topic.id === 'queue' ? 'Front' : 'Head'}
                      </span>
                    )}
                    {isLast && (
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                        {topic.id === 'queue' ? 'Rear' : 'Tail'}
                      </span>
                    )}
                  </div>
                  {idx < items.length - 1 ? (
                    <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    topic.id === 'linked-list' && (
                      <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs">
                        <ArrowRight className="w-4 h-4" />
                        <span>NULL</span>
                      </div>
                    )
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </VisualizerShell>
  );
}

import { useMemo, useState } from 'react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';

interface Process {
  id: string;
  arrival: number;
  burst: number;
  priority: number;
  color: string;
}

const DEFAULT_PROCESSES: Process[] = [
  { id: 'P1', arrival: 0, burst: 5, priority: 2, color: 'bg-blue-500' },
  { id: 'P2', arrival: 1, burst: 3, priority: 1, color: 'bg-emerald-500' },
  { id: 'P3', arrival: 2, burst: 8, priority: 4, color: 'bg-amber-500' },
  { id: 'P4', arrival: 3, burst: 6, priority: 3, color: 'bg-violet-500' },
];

export default function OSVisualizer({ topic }: { topic: TopicMeta }) {
  // CPU Scheduling state
  const [schedAlgo, setSchedAlgo] = useState<'fcfs' | 'sjf' | 'rr' | 'priority'>('fcfs');
  const [quantum, setQuantum] = useState(2);

  // Page Replacement state
  const [pageAlgo, setPageAlgo] = useState<'fifo' | 'lru' | 'optimal'>('lru');
  const [framesCount, setFramesCount] = useState(3);
  const [refString] = useState<number[]>([7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2]);

  // Memory Allocation state
  const [memAlgo, setMemAlgo] = useState<'first' | 'best' | 'worst'>('first');
  const [blocks, setBlocks] = useState<{ size: number; allocatedTo?: string; used?: number }[]>([
    { size: 100 },
    { size: 500 },
    { size: 200 },
    { size: 300 },
    { size: 600 },
  ]);
  const [reqSize, setReqSize] = useState(212);
  const [procCounter, setProcCounter] = useState(1);
  const [memMsg, setMemMsg] = useState('Choose an allocation strategy and allocate a process.');

  // CPU Scheduling computation
  const gantt = useMemo(() => {
    const procs = DEFAULT_PROCESSES.map((p) => ({ ...p, rem: p.burst, finish: 0 }));
    const timeline: { id: string; start: number; end: number; color: string }[] = [];
    let t = 0;

    if (schedAlgo === 'fcfs') {
      for (const p of [...procs].sort((a, b) => a.arrival - b.arrival)) {
        if (t < p.arrival) t = p.arrival;
        timeline.push({ id: p.id, start: t, end: t + p.burst, color: p.color });
        t += p.burst;
        p.finish = t;
      }
    } else if (schedAlgo === 'sjf' || schedAlgo === 'priority') {
      const done = new Set<string>();
      while (done.size < procs.length) {
        const avail = procs.filter((p) => !done.has(p.id) && p.arrival <= t);
        if (avail.length === 0) {
          t++;
          continue;
        }
        avail.sort((a, b) =>
          schedAlgo === 'sjf' ? a.burst - b.burst : a.priority - b.priority
        );
        const pick = avail[0];
        timeline.push({ id: pick.id, start: t, end: t + pick.burst, color: pick.color });
        t += pick.burst;
        pick.finish = t;
        done.add(pick.id);
      }
    } else {
      const queue = [...procs].sort((a, b) => a.arrival - b.arrival);
      const ready: typeof procs = [];
      let idx = 0;
      while (idx < queue.length || ready.length > 0) {
        while (idx < queue.length && queue[idx].arrival <= t) ready.push(queue[idx++]);
        if (ready.length === 0) {
          t = queue[idx].arrival;
          continue;
        }
        const curr = ready.shift()!;
        const run = Math.min(quantum, curr.rem);
        timeline.push({ id: curr.id, start: t, end: t + run, color: curr.color });
        t += run;
        curr.rem -= run;
        while (idx < queue.length && queue[idx].arrival <= t) ready.push(queue[idx++]);
        if (curr.rem > 0) ready.push(curr);
        else curr.finish = t;
      }
    }

    const metrics = procs.map((p) => {
      const tat = p.finish - p.arrival;
      const wt = tat - p.burst;
      return { ...p, tat, wt };
    });
    const avgWT = (metrics.reduce((s, m) => s + m.wt, 0) / metrics.length).toFixed(2);
    const avgTAT = (metrics.reduce((s, m) => s + m.tat, 0) / metrics.length).toFixed(2);
    return { timeline, metrics, avgWT, avgTAT, totalTime: t };
  }, [schedAlgo, quantum]);

  // Page Replacement computation
  const pageResult = useMemo(() => {
    const frames: (number | null)[] = new Array(framesCount).fill(null);
    const history: { page: number; frames: (number | null)[]; hit: boolean }[] = [];
    const lastUsed = new Map<number, number>();
    const fifoQueue: number[] = [];
    let faults = 0;

    refString.forEach((page, idx) => {
      const hit = frames.includes(page);
      if (!hit) {
        faults++;
        const emptyIdx = frames.indexOf(null);
        if (emptyIdx !== -1) {
          frames[emptyIdx] = page;
          fifoQueue.push(page);
        } else if (pageAlgo === 'fifo') {
          const victim = fifoQueue.shift()!;
          const vIdx = frames.indexOf(victim);
          frames[vIdx] = page;
          fifoQueue.push(page);
        } else if (pageAlgo === 'lru') {
          let victimIdx = 0;
          let oldest = Infinity;
          frames.forEach((f, i) => {
            const u = lastUsed.get(f!) ?? -1;
            if (u < oldest) {
              oldest = u;
              victimIdx = i;
            }
          });
          frames[victimIdx] = page;
        } else {
          let victimIdx = 0;
          let farthest = -1;
          frames.forEach((f, i) => {
            const nextUse = refString.indexOf(f!, idx + 1);
            const dist = nextUse === -1 ? Infinity : nextUse;
            if (dist > farthest) {
              farthest = dist;
              victimIdx = i;
            }
          });
          frames[victimIdx] = page;
        }
      }
      lastUsed.set(page, idx);
      history.push({ page, frames: [...frames], hit });
    });

    return {
      history,
      faults,
      hits: refString.length - faults,
      hitRate: (((refString.length - faults) / refString.length) * 100).toFixed(1),
    };
  }, [pageAlgo, framesCount, refString]);

  if (topic.id === 'cpu-scheduling') {
    return (
      <VisualizerShell
        topic={topic}
        explanation={`Simulated ${schedAlgo.toUpperCase()} scheduling across ${DEFAULT_PROCESSES.length} processes.`}
        stats={[
          { label: 'Avg Waiting', value: `${gantt.avgWT} ms` },
          { label: 'Avg Turnaround', value: `${gantt.avgTAT} ms` },
        ]}
        controls={
          <div className="flex flex-wrap items-center gap-2.5 w-full">
            {(['fcfs', 'sjf', 'rr', 'priority'] as const).map((a) => (
              <button
                key={a}
                onClick={() => setSchedAlgo(a)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase cursor-pointer ${
                  schedAlgo === a
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {a === 'rr' ? 'Round Robin' : a}
              </button>
            ))}
            {schedAlgo === 'rr' && (
              <label className="flex items-center gap-2 text-xs font-semibold ml-auto">
                Quantum:
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={quantum}
                  onChange={(e) => setQuantum(Math.max(1, Number(e.target.value)))}
                  className="w-16 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono"
                />
              </label>
            )}
          </div>
        }
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Gantt Chart
            </h3>
            <div className="flex w-full h-14 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              {gantt.timeline.map((seg, idx) => {
                const widthPct = ((seg.end - seg.start) / gantt.totalTime) * 100;
                return (
                  <div
                    key={idx}
                    style={{ width: `${widthPct}%` }}
                    className={`${seg.color} text-white font-mono text-xs font-bold flex flex-col items-center justify-center border-r border-white/30`}
                  >
                    <span>{seg.id}</span>
                    <span className="text-[10px] opacity-85">
                      {seg.start}–{seg.end}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="p-2.5">Process</th>
                  <th className="p-2.5">Arrival</th>
                  <th className="p-2.5">Burst</th>
                  <th className="p-2.5">Priority</th>
                  <th className="p-2.5">Finish</th>
                  <th className="p-2.5">Turnaround</th>
                  <th className="p-2.5">Waiting</th>
                </tr>
              </thead>
              <tbody>
                {gantt.metrics.map((m) => (
                  <tr key={m.id} className="border-b border-slate-100 dark:border-slate-800/60">
                    <td className="p-2.5 font-bold">{m.id}</td>
                    <td className="p-2.5">{m.arrival}</td>
                    <td className="p-2.5">{m.burst}</td>
                    <td className="p-2.5">{m.priority}</td>
                    <td className="p-2.5">{m.finish}</td>
                    <td className="p-2.5 text-blue-600 dark:text-blue-400 font-bold">{m.tat}</td>
                    <td className="p-2.5 text-emerald-600 dark:text-emerald-400 font-bold">{m.wt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </VisualizerShell>
    );
  }

  if (topic.id === 'page-replacement') {
    return (
      <VisualizerShell
        topic={topic}
        explanation={`Reference string: [${refString.join(', ')}] using ${pageAlgo.toUpperCase()} with ${framesCount} frames.`}
        stats={[
          { label: 'Page Faults', value: pageResult.faults },
          { label: 'Page Hits', value: pageResult.hits },
          { label: 'Hit Rate', value: `${pageResult.hitRate}%` },
        ]}
        controls={
          <div className="flex flex-wrap items-center gap-2.5 w-full">
            {(['fifo', 'lru', 'optimal'] as const).map((a) => (
              <button
                key={a}
                onClick={() => setPageAlgo(a)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase cursor-pointer ${
                  pageAlgo === a
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {a}
              </button>
            ))}
            <label className="flex items-center gap-2 text-xs font-semibold ml-auto">
              Frames:
              <select
                value={framesCount}
                onChange={(e) => setFramesCount(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono"
              >
                {[2, 3, 4, 5].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </label>
          </div>
        }
      >
        <div className="overflow-x-auto py-3">
          <div className="inline-flex gap-2 min-w-full">
            {pageResult.history.map((col, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5 min-w-12">
                <div className="w-11 h-9 rounded-lg bg-slate-900 dark:bg-slate-800 text-white font-mono font-bold text-sm flex items-center justify-center">
                  {col.page}
                </div>
                {col.frames.map((f, r) => (
                  <div
                    key={r}
                    className={`w-11 h-9 rounded-lg border font-mono text-xs font-bold flex items-center justify-center ${
                      f === col.page
                        ? col.hit
                          ? 'bg-emerald-500 text-white border-emerald-600'
                          : 'bg-rose-500 text-white border-rose-600'
                        : 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {f ?? '—'}
                  </div>
                ))}
                <span
                  className={`text-[10px] font-bold uppercase ${
                    col.hit ? 'text-emerald-600' : 'text-rose-500'
                  }`}
                >
                  {col.hit ? 'HIT' : 'FAULT'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </VisualizerShell>
    );
  }

  if (topic.id === 'bankers-algorithm') {
    const alloc = [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2],
    ];
    const max = [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3],
    ];
    const avail = [3, 3, 2];
    const need = max.map((row, i) => row.map((v, j) => v - alloc[i][j]));

    // Compute safe sequence
    const work = [...avail];
    const finish = new Array(5).fill(false);
    const safeSeq: string[] = [];
    for (let k = 0; k < 5; k++) {
      for (let i = 0; i < 5; i++) {
        if (!finish[i] && need[i].every((n, j) => n <= work[j])) {
          for (let j = 0; j < 3; j++) work[j] += alloc[i][j];
          finish[i] = true;
          safeSeq.push(`P${i}`);
          break;
        }
      }
    }

    return (
      <VisualizerShell
        topic={topic}
        explanation={`System is in a SAFE state! Safe Sequence: ${safeSeq.join(' → ')}.`}
        stats={[
          { label: 'Available', value: `[${avail.join(', ')}]` },
          { label: 'Safe Sequence', value: safeSeq.join(' → ') },
        ]}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="p-3">Process</th>
                <th className="p-3">Allocation (A B C)</th>
                <th className="p-3">Max (A B C)</th>
                <th className="p-3">Need = Max − Alloc</th>
              </tr>
            </thead>
            <tbody>
              {alloc.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-slate-800/60">
                  <td className="p-3 font-bold">P{i}</td>
                  <td className="p-3">[ {row.join('  ')} ]</td>
                  <td className="p-3">[ {max[i].join('  ')} ]</td>
                  <td className="p-3 font-bold text-blue-600 dark:text-blue-400">
                    [ {need[i].join('  ')} ]
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </VisualizerShell>
    );
  }

  // Memory Allocation
  const allocateBlock = () => {
    const next = blocks.map((b) => ({ ...b }));
    let targetIdx = -1;
    if (memAlgo === 'first') {
      targetIdx = next.findIndex((b) => !b.allocatedTo && b.size >= reqSize);
    } else if (memAlgo === 'best') {
      let best = Infinity;
      next.forEach((b, i) => {
        if (!b.allocatedTo && b.size >= reqSize && b.size < best) {
          best = b.size;
          targetIdx = i;
        }
      });
    } else {
      let worst = -1;
      next.forEach((b, i) => {
        if (!b.allocatedTo && b.size >= reqSize && b.size > worst) {
          worst = b.size;
          targetIdx = i;
        }
      });
    }
    if (targetIdx === -1) {
      setMemMsg(`Allocation failed: no free block >= ${reqSize} KB.`);
      return;
    }
    next[targetIdx].allocatedTo = `P${procCounter}`;
    next[targetIdx].used = reqSize;
    setBlocks(next);
    setProcCounter((c) => c + 1);
    setMemMsg(
      `${memAlgo.toUpperCase()} Fit: allocated P${procCounter} (${reqSize} KB) into ${next[targetIdx].size} KB block (internal frag: ${next[targetIdx].size - reqSize} KB).`
    );
  };

  return (
    <VisualizerShell
      topic={topic}
      explanation={memMsg}
      controls={
        <div className="flex flex-wrap items-center gap-2.5 w-full">
          {(['first', 'best', 'worst'] as const).map((a) => (
            <button
              key={a}
              onClick={() => setMemAlgo(a)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize cursor-pointer ${
                memAlgo === a
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {a} Fit
            </button>
          ))}
          <input
            type="number"
            value={reqSize}
            onChange={(e) => setReqSize(Number(e.target.value))}
            className="w-24 px-3 py-1.5 rounded-xl text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
          <button
            onClick={allocateBlock}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
          >
            Allocate (KB)
          </button>
          <button
            onClick={() => {
              setBlocks([
                { size: 100 },
                { size: 500 },
                { size: 200 },
                { size: 300 },
                { size: 600 },
              ]);
              setProcCounter(1);
              setMemMsg('Reset all memory partitions.');
            }}
            className="ml-auto px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            Reset
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 py-6">
        {blocks.map((b, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl border-2 flex flex-col justify-between min-h-32 ${
              b.allocatedTo
                ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/30'
                : 'border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-950/40'
            }`}
          >
            <div className="text-xs font-mono text-slate-500">Block #{i + 1}</div>
            <div className="text-lg font-mono font-extrabold text-slate-900 dark:text-white">
              {b.size} KB
            </div>
            {b.allocatedTo ? (
              <div className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                {b.allocatedTo}: {b.used} KB used
              </div>
            ) : (
              <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">FREE</div>
            )}
          </div>
        ))}
      </div>
    </VisualizerShell>
  );
}

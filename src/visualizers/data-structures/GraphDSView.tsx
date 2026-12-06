import { useState } from 'react';
import { Link2, Search, RotateCcw } from 'lucide-react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';

const INITIAL_EDGES = [
  { u: 0, v: 1, w: 4 },
  { u: 0, v: 2, w: 2 },
  { u: 1, v: 3, w: 5 },
  { u: 2, v: 3, w: 8 },
  { u: 3, v: 4, w: 3 },
];

export function GraphDSView({ topic }: { topic: TopicMeta }) {
  // Union-Find state (7 elements: 0..6)
  const N = 7;
  const [parent, setParent] = useState<number[]>(() => Array.from({ length: N }, (_, i) => i));
  const [rank, setRank] = useState<number[]>(() => new Array(N).fill(0));
  const [uInput, setUInput] = useState(0);
  const [vInput, setVInput] = useState(1);
  const [hlNodes, setHlNodes] = useState<number[]>([]);
  const [explanation, setExplanation] = useState(
    topic.id === 'union-find'
      ? 'Disjoint Set Union (0..6). Perform Union(u, v) or Find(u) with path compression.'
      : 'Compare Adjacency Matrix vs Adjacency List representations.'
  );

  // Graph Representations state
  const [directed, setDirected] = useState(false);
  const [edges, setEdges] = useState(INITIAL_EDGES);

  const findRoot = (p: number[], x: number): number => {
    if (p[x] !== x) p[x] = findRoot(p, p[x]);
    return p[x];
  };

  const handleUnion = () => {
    const p = [...parent];
    const r = [...rank];
    const ru = findRoot(p, uInput);
    const rv = findRoot(p, vInput);
    if (ru === rv) {
      setParent(p);
      setHlNodes([uInput, vInput]);
      setExplanation(`Find(${uInput}) = ${ru}, Find(${vInput}) = ${rv}. Already in the same set!`);
      return;
    }
    if (r[ru] < r[rv]) p[ru] = rv;
    else if (r[ru] > r[rv]) p[rv] = ru;
    else {
      p[rv] = ru;
      r[ru]++;
    }
    setParent(p);
    setRank(r);
    setHlNodes([uInput, vInput]);
    setExplanation(`Union(${uInput}, ${vInput}): merged roots ${ru} and ${rv} by rank.`);
  };

  const handleFind = () => {
    const p = [...parent];
    const r = findRoot(p, uInput);
    setParent(p);
    setHlNodes([uInput, r]);
    setExplanation(`Find(${uInput}) = ${r} (with path compression applied).`);
  };

  if (topic.id === 'union-find') {
    return (
      <VisualizerShell
        topic={topic}
        explanation={explanation}
        stats={[
          { label: 'Elements', value: N },
          {
            label: 'Disjoint Sets',
            value: parent.filter((p, i) => p === i).length,
          },
        ]}
        controls={
          <div className="flex flex-wrap items-center gap-2.5 w-full">
            <label className="text-xs font-semibold flex items-center gap-1.5">
              u:
              <select
                value={uInput}
                onChange={(e) => setUInput(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono"
              >
                {Array.from({ length: N }, (_, i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold flex items-center gap-1.5">
              v:
              <select
                value={vInput}
                onChange={(e) => setVInput(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono"
              >
                {Array.from({ length: N }, (_, i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </label>
            <button
              onClick={handleUnion}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" /> Union(u, v)
            </button>
            <button
              onClick={handleFind}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" /> Find(u)
            </button>
            <button
              onClick={() => {
                setParent(Array.from({ length: N }, (_, i) => i));
                setRank(new Array(N).fill(0));
                setHlNodes([]);
                setExplanation('Reset all elements to singleton sets.');
              }}
              className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 py-6">
          {parent.map((p, i) => {
            const isRoot = p === i;
            const isHl = hlNodes.includes(i);
            return (
              <div
                key={i}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  isHl
                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30'
                    : isRoot
                    ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                }`}
              >
                <div className="text-lg font-mono font-extrabold text-slate-900 dark:text-white">
                  {i}
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                  parent: <span className="font-bold text-blue-600 dark:text-blue-400">{p}</span>
                </div>
                <div className="text-[11px] font-mono text-slate-400">rank: {rank[i]}</div>
              </div>
            );
          })}
        </div>
      </VisualizerShell>
    );
  }

  // Graph Representations (5 nodes: 0..4)
  const V = 5;
  const matrix: number[][] = Array.from({ length: V }, () => new Array(V).fill(0));
  const adjList: { to: number; w: number }[][] = Array.from({ length: V }, () => []);
  for (const e of edges) {
    matrix[e.u][e.v] = e.w;
    adjList[e.u].push({ to: e.v, w: e.w });
    if (!directed) {
      matrix[e.v][e.u] = e.w;
      adjList[e.v].push({ to: e.u, w: e.w });
    }
  }

  const toggleEdge = (u: number, v: number) => {
    if (u === v) return;
    const exists = edges.some(
      (e) => (e.u === u && e.v === v) || (!directed && e.u === v && e.v === u)
    );
    if (exists) {
      setEdges(
        edges.filter(
          (e) => !((e.u === u && e.v === v) || (!directed && e.u === v && e.v === u))
        )
      );
      setExplanation(`Removed edge (${u}, ${v}).`);
    } else {
      const w = Math.floor(Math.random() * 9) + 1;
      setEdges([...edges, { u, v, w }]);
      setExplanation(`Added edge (${u} ${directed ? '→' : '—'} ${v}) with weight ${w}.`);
    }
  };

  return (
    <VisualizerShell
      topic={topic}
      explanation={explanation}
      stats={[
        { label: 'Vertices', value: V },
        { label: 'Edges', value: edges.length },
      ]}
      controls={
        <div className="flex flex-wrap items-center gap-3 w-full">
          <button
            onClick={() => setDirected((d) => !d)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white cursor-pointer"
          >
            Mode: {directed ? 'Directed' : 'Undirected'}
          </button>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Click any cell in the Adjacency Matrix to toggle an edge
          </span>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Adjacency Matrix (O(V²) space)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-center font-mono text-xs border-collapse">
              <thead>
                <tr>
                  <th className="p-2 text-slate-400">#</th>
                  {Array.from({ length: V }, (_, j) => (
                    <th key={j} className="p-2 text-slate-500">V{j}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row, i) => (
                  <tr key={i}>
                    <td className="p-2 font-bold text-slate-500">V{i}</td>
                    {row.map((val, j) => (
                      <td key={j} className="p-1">
                        <button
                          onClick={() => toggleEdge(i, j)}
                          disabled={i === j}
                          className={`w-10 h-10 rounded-lg font-bold transition-colors cursor-pointer ${
                            i === j
                              ? 'bg-slate-100 dark:bg-slate-800/40 text-slate-300 dark:text-slate-700 cursor-not-allowed'
                              : val > 0
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          {val}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Adjacency List (O(V + E) space)
          </h3>
          <div className="space-y-2">
            {adjList.map((neighbors, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 font-mono text-xs"
              >
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-white font-bold">
                  V{i}
                </span>
                <span className="text-slate-400">→</span>
                <div className="flex flex-wrap gap-1.5">
                  {neighbors.length === 0 ? (
                    <span className="text-slate-400">null</span>
                  ) : (
                    neighbors.map((nb, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-semibold"
                      >
                        V{nb.to} (w:{nb.w})
                      </span>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VisualizerShell>
  );
}

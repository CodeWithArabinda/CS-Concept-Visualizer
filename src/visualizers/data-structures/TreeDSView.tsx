import { useState } from 'react';
import { Plus, Search, Trash2, RotateCcw } from 'lucide-react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';

interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  height: number;
  color?: 'red' | 'black';
}

interface PositionedNode {
  val: number;
  x: number;
  y: number;
  bf?: number;
  color?: 'red' | 'black';
  parentX?: number;
  parentY?: number;
}

function getHeight(n: TreeNode | null): number {
  return n ? n.height : 0;
}

function updateHeight(n: TreeNode): TreeNode {
  n.height = 1 + Math.max(getHeight(n.left), getHeight(n.right));
  return n;
}

function rotateRight(y: TreeNode): TreeNode {
  const x = y.left!;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  updateHeight(y);
  updateHeight(x);
  return x;
}

function rotateLeft(x: TreeNode): TreeNode {
  const y = x.right!;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  updateHeight(x);
  updateHeight(y);
  return y;
}

function insertBST(node: TreeNode | null, val: number): TreeNode {
  if (!node) return { val, left: null, right: null, height: 1 };
  if (val < node.val) node.left = insertBST(node.left, val);
  else if (val > node.val) node.right = insertBST(node.right, val);
  return updateHeight(node);
}

function insertAVL(node: TreeNode | null, val: number, log: string[]): TreeNode {
  if (!node) return { val, left: null, right: null, height: 1 };
  if (val < node.val) node.left = insertAVL(node.left, val, log);
  else if (val > node.val) node.right = insertAVL(node.right, val, log);
  else return node;

  updateHeight(node);
  const bf = getHeight(node.left) - getHeight(node.right);

  if (bf > 1 && val < node.left!.val) {
    log.push(`LL imbalance at ${node.val} -> Right Rotation`);
    return rotateRight(node);
  }
  if (bf < -1 && val > node.right!.val) {
    log.push(`RR imbalance at ${node.val} -> Left Rotation`);
    return rotateLeft(node);
  }
  if (bf > 1 && val > node.left!.val) {
    log.push(`LR imbalance at ${node.val} -> Left-Right Rotation`);
    node.left = rotateLeft(node.left!);
    return rotateRight(node);
  }
  if (bf < -1 && val < node.right!.val) {
    log.push(`RL imbalance at ${node.val} -> Right-Left Rotation`);
    node.right = rotateRight(node.right!);
    return rotateLeft(node);
  }
  return node;
}

// Left-Leaning Red-Black Tree (LLRB) for clean, guaranteed-valid Red-Black insertion
function isRed(n: TreeNode | null): boolean {
  return n !== null && n.color === 'red';
}

function rbRotateLeft(h: TreeNode): TreeNode {
  const x = h.right!;
  h.right = x.left;
  x.left = h;
  x.color = h.color;
  h.color = 'red';
  return x;
}

function rbRotateRight(h: TreeNode): TreeNode {
  const x = h.left!;
  h.left = x.right;
  x.right = h;
  x.color = h.color;
  h.color = 'red';
  return x;
}

function flipColors(h: TreeNode) {
  h.color = 'red';
  if (h.left) h.left.color = 'black';
  if (h.right) h.right.color = 'black';
}

function insertRB(h: TreeNode | null, val: number, log: string[]): TreeNode {
  if (!h) return { val, left: null, right: null, height: 1, color: 'red' };
  if (val < h.val) h.left = insertRB(h.left, val, log);
  else if (val > h.val) h.right = insertRB(h.right, val, log);

  if (isRed(h.right) && !isRed(h.left)) {
    log.push(`Rotate Left at ${h.val}`);
    h = rbRotateLeft(h);
  }
  if (isRed(h.left) && isRed(h.left!.left)) {
    log.push(`Rotate Right at ${h.val}`);
    h = rbRotateRight(h);
  }
  if (isRed(h.left) && isRed(h.right)) {
    log.push(`Flip Colors at ${h.val}`);
    flipColors(h);
  }
  return updateHeight(h);
}

function cloneTree(n: TreeNode | null): TreeNode | null {
  if (!n) return null;
  return {
    val: n.val,
    height: n.height,
    color: n.color,
    left: cloneTree(n.left),
    right: cloneTree(n.right),
  };
}

function layoutTree(
  node: TreeNode | null,
  x: number,
  y: number,
  dx: number,
  parentX?: number,
  parentY?: number,
  out: PositionedNode[] = []
): PositionedNode[] {
  if (!node) return out;
  const bf = getHeight(node.left) - getHeight(node.right);
  out.push({ val: node.val, x, y, bf, color: node.color, parentX, parentY });
  layoutTree(node.left, x - dx, y + 72, dx * 0.54, x, y, out);
  layoutTree(node.right, x + dx, y + 72, dx * 0.54, x, y, out);
  return out;
}

// Trie Node
interface TrieNode {
  char: string;
  children: Record<string, TrieNode>;
  isEnd: boolean;
}

export function TreeDSView({ topic }: { topic: TopicMeta }) {
  const [inputVal, setInputVal] = useState('35');
  const [highlightVal, setHighlightVal] = useState<number | null>(null);
  const [explanation, setExplanation] = useState(`Interactive ${topic.title}. Insert or search values.`);

  // BST / AVL / RB state
  const [root, setRoot] = useState<TreeNode | null>(() => {
    const initial = [30, 15, 45, 10, 22, 40, 55];
    let r: TreeNode | null = null;
    for (const v of initial) {
      if (topic.id === 'avl') r = insertAVL(r, v, []);
      else if (topic.id === 'red-black') {
        r = insertRB(r, v, []);
        r.color = 'black';
      } else r = insertBST(r, v);
    }
    return r;
  });

  // Heap state
  const [heapType, setHeapType] = useState<'min' | 'max'>('min');
  const [heap, setHeap] = useState<number[]>([10, 20, 15, 40, 50, 30, 25]);

  // Trie state
  const [words, setWords] = useState<string[]>(['cat', 'car', 'card', 'code', 'tea']);
  const [wordInput, setWordInput] = useState('cap');
  const [activePrefix, setActivePrefix] = useState('');

  const handleTreeInsert = () => {
    const v = Number(inputVal);
    if (Number.isNaN(v)) return;
    const log: string[] = [];
    let next = cloneTree(root);
    if (topic.id === 'avl') next = insertAVL(next, v, log);
    else if (topic.id === 'red-black') {
      next = insertRB(next, v, log);
      next.color = 'black';
    } else next = insertBST(next, v);
    setRoot(next);
    setHighlightVal(v);
    setExplanation(
      log.length > 0
        ? `Inserted ${v}. Rebalanced: ${log.join(' → ')}.`
        : `Inserted ${v} into ${topic.title}.`
    );
    setInputVal(String(Math.floor(Math.random() * 89) + 10));
  };

  const handleTreeSearch = () => {
    const v = Number(inputVal);
    if (Number.isNaN(v)) return;
    let curr = root;
    const path: number[] = [];
    while (curr) {
      path.push(curr.val);
      if (curr.val === v) {
        setHighlightVal(v);
        setExplanation(`Found ${v}! Path: ${path.join(' → ')}.`);
        return;
      }
      curr = v < curr.val ? curr.left : curr.right;
    }
    setHighlightVal(null);
    setExplanation(`${v} not found. Traversed: ${path.join(' → ') || 'empty'}.`);
  };

  // Heap handlers
  const cmp = (a: number, b: number) => (heapType === 'min' ? a < b : a > b);

  const handleHeapInsert = () => {
    const v = Number(inputVal);
    if (Number.isNaN(v) || heap.length >= 15) return;
    const next = [...heap, v];
    let i = next.length - 1;
    let swaps = 0;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (cmp(next[i], next[p])) {
        [next[i], next[p]] = [next[p], next[i]];
        i = p;
        swaps++;
      } else break;
    }
    setHeap(next);
    setHighlightVal(v);
    setExplanation(`Inserted ${v} and bubbled up (${swaps} swap${swaps === 1 ? '' : 's'}).`);
    setInputVal(String(Math.floor(Math.random() * 89) + 10));
  };

  const handleHeapExtract = () => {
    if (heap.length === 0) return;
    const top = heap[0];
    const next = [...heap];
    const last = next.pop()!;
    if (next.length > 0) {
      next[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let best = i;
        if (l < next.length && cmp(next[l], next[best])) best = l;
        if (r < next.length && cmp(next[r], next[best])) best = r;
        if (best !== i) {
          [next[i], next[best]] = [next[best], next[i]];
          i = best;
        } else break;
      }
    }
    setHeap(next);
    setHighlightVal(null);
    setExplanation(`Extracted ${heapType === 'min' ? 'Min' : 'Max'} (${top}) and heapified down.`);
  };

  const switchHeapType = (type: 'min' | 'max') => {
    setHeapType(type);
    const arr = [...heap];
    const c = (a: number, b: number) => (type === 'min' ? a < b : a > b);
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      let cur = i;
      while (true) {
        const l = 2 * cur + 1;
        const r = 2 * cur + 2;
        let best = cur;
        if (l < arr.length && c(arr[l], arr[best])) best = l;
        if (r < arr.length && c(arr[r], arr[best])) best = r;
        if (best !== cur) {
          [arr[cur], arr[best]] = [arr[best], arr[cur]];
          cur = best;
        } else break;
      }
    }
    setHeap(arr);
    setExplanation(`Converted to ${type.toUpperCase()} Heap.`);
  };

  // Build Heap TreeNode for SVG layout
  const heapToTree = (idx = 0): TreeNode | null => {
    if (idx >= heap.length) return null;
    return {
      val: heap[idx],
      height: 1,
      left: heapToTree(2 * idx + 1),
      right: heapToTree(2 * idx + 2),
    };
  };

  if (topic.id === 'trie') {
    const trieRoot: TrieNode = { char: 'ROOT', children: {}, isEnd: false };
    for (const w of words) {
      let curr = trieRoot;
      for (const ch of w) {
        if (!curr.children[ch]) curr.children[ch] = { char: ch, children: {}, isEnd: false };
        curr = curr.children[ch];
      }
      curr.isEnd = true;
    }

    const handleAddWord = () => {
      const clean = wordInput.trim().toLowerCase().replace(/[^a-z]/g, '');
      if (!clean) return;
      if (!words.includes(clean)) setWords([...words, clean]);
      setActivePrefix(clean);
      setExplanation(`Inserted "${clean}" into Trie.`);
      setWordInput('');
    };

    const handleSearchPrefix = () => {
      const clean = wordInput.trim().toLowerCase();
      setActivePrefix(clean);
      const matches = words.filter((w) => w.startsWith(clean));
      setExplanation(
        matches.length > 0
          ? `Prefix "${clean}" matches ${matches.length} word(s): ${matches.join(', ')}.`
          : `No words start with "${clean}".`
      );
    };

    const renderTrieBranch = (node: TrieNode, prefix = ''): React.ReactNode => {
      const keys = Object.keys(node.children).sort();
      return (
        <div className="flex flex-col items-start pl-4 border-l-2 border-slate-200 dark:border-slate-800 ml-3 mt-1.5 space-y-1.5">
          {keys.map((k) => {
            const child = node.children[k];
            const pathStr = prefix + k;
            const isHighlighted = activePrefix.startsWith(pathStr) || pathStr.startsWith(activePrefix) && activePrefix.length > 0;
            return (
              <div key={pathStr}>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center border ${
                      child.isEnd
                        ? 'bg-emerald-500 border-emerald-600 text-white'
                        : isHighlighted
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {k}
                  </span>
                  {child.isEnd && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                      "{pathStr}"
                    </span>
                  )}
                </div>
                {Object.keys(child.children).length > 0 && renderTrieBranch(child, pathStr)}
              </div>
            );
          })}
        </div>
      );
    };

    return (
      <VisualizerShell
        topic={topic}
        explanation={explanation}
        stats={[{ label: 'Stored Words', value: words.length }]}
        controls={
          <div className="flex flex-wrap items-center gap-2.5 w-full">
            <input
              type="text"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value)}
              placeholder="word or prefix..."
              className="w-40 px-3 py-1.5 rounded-xl text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
            <button
              onClick={handleAddWord}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Insert Word
            </button>
            <button
              onClick={handleSearchPrefix}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" /> Search Prefix
            </button>
            <button
              onClick={() => {
                setWords([]);
                setActivePrefix('');
                setExplanation('Cleared Trie.');
              }}
              className="ml-auto px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              Clear
            </button>
          </div>
        }
        legend={[
          { label: 'End of Word', colorClass: 'bg-emerald-500' },
          { label: 'Active Prefix', colorClass: 'bg-blue-600' },
        ]}
      >
        <div className="p-4 bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800 overflow-x-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
            ROOT
          </div>
          {renderTrieBranch(trieRoot)}
        </div>
      </VisualizerShell>
    );
  }

  const activeTreeRoot = topic.id === 'heap' ? heapToTree() : root;
  const nodes = layoutTree(activeTreeRoot, 400, 48, 175);

  return (
    <VisualizerShell
      topic={topic}
      explanation={explanation}
      stats={
        topic.id === 'heap'
          ? [
              { label: 'Size', value: heap.length },
              { label: heapType === 'min' ? 'Min' : 'Max', value: heap[0] ?? 'None' },
            ]
          : [{ label: 'Nodes', value: nodes.length }]
      }
      controls={
        <div className="flex flex-wrap items-center gap-2.5 w-full">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-24 px-3 py-1.5 rounded-xl text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
          {topic.id === 'heap' ? (
            <>
              <button
                onClick={handleHeapInsert}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Insert
              </button>
              <button
                onClick={handleHeapExtract}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Extract {heapType === 'min' ? 'Min' : 'Max'}
              </button>
              <div className="flex items-center gap-1 ml-auto bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                {(['min', 'max'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => switchHeapType(t)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase cursor-pointer ${
                      heapType === t
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    {t} Heap
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <button
                onClick={handleTreeInsert}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Insert
              </button>
              <button
                onClick={handleTreeSearch}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" /> Search
              </button>
              <button
                onClick={() => {
                  const seq = [10, 20, 30, 40, 50];
                  let r: TreeNode | null = null;
                  const log: string[] = [];
                  for (const v of seq) {
                    if (topic.id === 'avl') r = insertAVL(r, v, log);
                    else if (topic.id === 'red-black') {
                      r = insertRB(r, v, log);
                      r.color = 'black';
                    } else r = insertBST(r, v);
                  }
                  setRoot(r);
                  setHighlightVal(null);
                  setExplanation(
                    topic.id === 'bst'
                      ? 'Inserted [10, 20, 30, 40, 50]: BST degraded into a skewed O(n) chain!'
                      : `Inserted [10, 20, 30, 40, 50]: ${topic.title} stayed balanced at O(log n)!`
                  );
                }}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 cursor-pointer"
              >
                Skewed [10..50]
              </button>
              <button
                onClick={() => {
                  setRoot(null);
                  setHighlightVal(null);
                  setExplanation('Cleared tree.');
                }}
                className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
            </>
          )}
        </div>
      }
    >
      <div className="space-y-4">
        <div className="w-full overflow-x-auto bg-slate-50/70 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800">
          <svg viewBox="0 0 800 360" className="w-full min-w-[540px] h-[340px]">
            {nodes.map(
              (n) =>
                n.parentX !== undefined &&
                n.parentY !== undefined && (
                  <line
                    key={`edge-${n.val}-${n.x}`}
                    x1={n.parentX}
                    y1={n.parentY}
                    x2={n.x}
                    y2={n.y}
                    className="stroke-slate-300 dark:stroke-slate-700 transition-all duration-300 ease-out"
                    strokeWidth={2.5}
                  />
                )
            )}
            {nodes.map((n) => {
              const isHl = highlightVal === n.val;
              const isRB = topic.id === 'red-black';
              const fill = isHl
                ? '#f59e0b'
                : isRB
                ? n.color === 'red'
                  ? '#ef4444'
                  : '#1e293b'
                : '#2563eb';
              return (
                <g key={`node-${n.val}`} className="transition-all duration-300 ease-out">
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={21}
                    fill={fill}
                    stroke={isHl ? '#fbbf24' : '#ffffff'}
                    strokeWidth={2.5}
                  />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fill="#ffffff"
                    className="font-mono text-xs font-bold"
                  >
                    {n.val}
                  </text>
                  {topic.id === 'avl' && (
                    <text
                      x={n.x + 26}
                      y={n.y + 4}
                      className="font-mono text-[10px] fill-slate-500 dark:fill-slate-400"
                    >
                      bf:{n.bf}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {topic.id === 'heap' && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">Array:</span>
            {heap.map((v, i) => (
              <div
                key={i}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold"
              >
                <span className="text-slate-400 mr-1">[{i}]</span>
                {v}
              </div>
            ))}
          </div>
        )}
      </div>
    </VisualizerShell>
  );
}

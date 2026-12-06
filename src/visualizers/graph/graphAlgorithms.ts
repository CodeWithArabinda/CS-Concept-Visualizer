export interface GraphNode {
  id: number;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  u: number;
  v: number;
  w: number;
}

export interface GraphStep {
  activeNode: number | null;
  visitedNodes: number[];
  queuedNodes: number[];
  activeEdge: [number, number] | null;
  highlightedEdges: [number, number][];
  distances?: (number | string)[];
  matrix?: (number | string)[][];
  nodeGroups?: Record<number, number>;
  auxLabel: string;
  auxItems: string[];
  explanation: string;
}

export const DEFAULT_NODES: GraphNode[] = [
  { id: 0, label: 'A', x: 140, y: 170 },
  { id: 1, label: 'B', x: 290, y: 75 },
  { id: 2, label: 'C', x: 290, y: 265 },
  { id: 3, label: 'D', x: 470, y: 75 },
  { id: 4, label: 'E', x: 470, y: 265 },
  { id: 5, label: 'F', x: 630, y: 170 },
];

export const UNDIRECTED_EDGES: GraphEdge[] = [
  { u: 0, v: 1, w: 4 },
  { u: 0, v: 2, w: 2 },
  { u: 1, v: 2, w: 1 },
  { u: 1, v: 3, w: 5 },
  { u: 2, v: 4, w: 8 },
  { u: 3, v: 4, w: 2 },
  { u: 3, v: 5, w: 6 },
  { u: 4, v: 5, w: 3 },
];

export const DAG_EDGES: GraphEdge[] = [
  { u: 0, v: 1, w: 1 },
  { u: 0, v: 2, w: 1 },
  { u: 1, v: 3, w: 1 },
  { u: 2, v: 3, w: 1 },
  { u: 2, v: 4, w: 1 },
  { u: 3, v: 5, w: 1 },
  { u: 4, v: 5, w: 1 },
];

export const SCC_EDGES: GraphEdge[] = [
  { u: 0, v: 1, w: 1 },
  { u: 1, v: 2, w: 1 },
  { u: 2, v: 0, w: 1 },
  { u: 2, v: 3, w: 1 },
  { u: 3, v: 4, w: 1 },
  { u: 4, v: 5, w: 1 },
  { u: 5, v: 3, w: 1 },
];

export function isDirectedAlgo(algoId: string): boolean {
  return algoId === 'topological-sort' || algoId === 'scc' || algoId === 'bellman-ford';
}

export function getEdgesForAlgo(algoId: string): GraphEdge[] {
  if (algoId === 'topological-sort') return DAG_EDGES;
  if (algoId === 'scc') return SCC_EDGES;
  return UNDIRECTED_EDGES;
}

export function generateGraphSteps(algoId: string, startNode = 0): GraphStep[] {
  const nodes = DEFAULT_NODES;
  const n = nodes.length;
  const edges = getEdgesForAlgo(algoId);
  const directed = isDirectedAlgo(algoId);
  const steps: GraphStep[] = [];

  const adj: { to: number; w: number }[][] = Array.from({ length: n }, () => []);
  for (const e of edges) {
    adj[e.u].push({ to: e.v, w: e.w });
    if (!directed) adj[e.v].push({ to: e.u, w: e.w });
  }

  const label = (id: number) => nodes[id]?.label ?? String(id);

  if (algoId === 'bfs') {
    const visited = new Set<number>([startNode]);
    const queue = [startNode];
    const hlEdges: [number, number][] = [];
    steps.push({
      activeNode: startNode,
      visitedNodes: [startNode],
      queuedNodes: [...queue],
      activeEdge: null,
      highlightedEdges: [],
      auxLabel: 'Queue',
      auxItems: queue.map(label),
      explanation: `Start BFS at node ${label(startNode)}.`,
    });
    while (queue.length > 0) {
      const u = queue.shift()!;
      steps.push({
        activeNode: u,
        visitedNodes: Array.from(visited),
        queuedNodes: [...queue],
        activeEdge: null,
        highlightedEdges: [...hlEdges],
        auxLabel: 'Queue',
        auxItems: queue.map(label),
        explanation: `Dequeue ${label(u)} and explore its neighbors.`,
      });
      for (const nb of adj[u]) {
        if (!visited.has(nb.to)) {
          visited.add(nb.to);
          queue.push(nb.to);
          hlEdges.push([u, nb.to]);
          steps.push({
            activeNode: u,
            visitedNodes: Array.from(visited),
            queuedNodes: [...queue],
            activeEdge: [u, nb.to],
            highlightedEdges: [...hlEdges],
            auxLabel: 'Queue',
            auxItems: queue.map(label),
            explanation: `Discovered ${label(nb.to)} from ${label(u)}, enqueue ${label(nb.to)}.`,
          });
        }
      }
    }
    steps.push({
      activeNode: null,
      visitedNodes: Array.from(visited),
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: hlEdges,
      auxLabel: 'Queue',
      auxItems: [],
      explanation: 'BFS traversal complete!',
    });
    return steps;
  }

  if (algoId === 'dfs') {
    const visited = new Set<number>();
    const stack: number[] = [startNode];
    const hlEdges: [number, number][] = [];
    steps.push({
      activeNode: startNode,
      visitedNodes: [],
      queuedNodes: [startNode],
      activeEdge: null,
      highlightedEdges: [],
      auxLabel: 'Stack',
      auxItems: [label(startNode)],
      explanation: `Push start node ${label(startNode)} onto Stack.`,
    });
    while (stack.length > 0) {
      const u = stack.pop()!;
      if (visited.has(u)) continue;
      visited.add(u);
      steps.push({
        activeNode: u,
        visitedNodes: Array.from(visited),
        queuedNodes: [...stack],
        activeEdge: null,
        highlightedEdges: [...hlEdges],
        auxLabel: 'Stack',
        auxItems: stack.map(label),
        explanation: `Visit ${label(u)} and push unvisited neighbors.`,
      });
      for (const nb of [...adj[u]].reverse()) {
        if (!visited.has(nb.to)) {
          stack.push(nb.to);
          hlEdges.push([u, nb.to]);
        }
      }
    }
    steps.push({
      activeNode: null,
      visitedNodes: Array.from(visited),
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: hlEdges,
      auxLabel: 'Stack',
      auxItems: [],
      explanation: 'DFS traversal complete!',
    });
    return steps;
  }

  if (algoId === 'dijkstra') {
    const dist = new Array(n).fill(Infinity);
    const visited = new Set<number>();
    const hlEdges: [number, number][] = [];
    dist[startNode] = 0;
    const fmt = (d: number[]) => d.map((v) => (v === Infinity ? '∞' : v));
    steps.push({
      activeNode: startNode,
      visitedNodes: [],
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      distances: fmt(dist),
      auxLabel: 'Distances',
      auxItems: nodes.map((nd, i) => `${nd.label}:${dist[i] === Infinity ? '∞' : dist[i]}`),
      explanation: `Initialize distance to ${label(startNode)} = 0, others = ∞.`,
    });

    for (let iter = 0; iter < n; iter++) {
      let u = -1;
      for (let i = 0; i < n; i++) {
        if (!visited.has(i) && (u === -1 || dist[i] < dist[u])) u = i;
      }
      if (u === -1 || dist[u] === Infinity) break;
      visited.add(u);
      steps.push({
        activeNode: u,
        visitedNodes: Array.from(visited),
        queuedNodes: [],
        activeEdge: null,
        highlightedEdges: [...hlEdges],
        distances: fmt(dist),
        auxLabel: 'Distances',
        auxItems: nodes.map((nd, i) => `${nd.label}:${dist[i] === Infinity ? '∞' : dist[i]}`),
        explanation: `Pick unvisited node ${label(u)} with minimum distance ${dist[u]}.`,
      });

      for (const nb of adj[u]) {
        if (!visited.has(nb.to) && dist[u] + nb.w < dist[nb.to]) {
          dist[nb.to] = dist[u] + nb.w;
          hlEdges.push([u, nb.to]);
          steps.push({
            activeNode: u,
            visitedNodes: Array.from(visited),
            queuedNodes: [nb.to],
            activeEdge: [u, nb.to],
            highlightedEdges: [...hlEdges],
            distances: fmt(dist),
            auxLabel: 'Distances',
            auxItems: nodes.map((nd, i) => `${nd.label}:${dist[i] === Infinity ? '∞' : dist[i]}`),
            explanation: `Relax (${label(u)}→${label(nb.to)}): new distance to ${label(nb.to)} = ${dist[nb.to]}.`,
          });
        }
      }
    }
    return steps;
  }

  if (algoId === 'bellman-ford') {
    const dist = new Array(n).fill(Infinity);
    dist[startNode] = 0;
    const fmt = (d: number[]) => d.map((v) => (v === Infinity ? '∞' : v));
    steps.push({
      activeNode: startNode,
      visitedNodes: [startNode],
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      distances: fmt(dist),
      auxLabel: 'Distances',
      auxItems: nodes.map((nd, i) => `${nd.label}:${dist[i] === Infinity ? '∞' : dist[i]}`),
      explanation: `Bellman-Ford: set dist[${label(startNode)}] = 0. Relax all edges ${n - 1} passes.`,
    });

    for (let pass = 1; pass < n; pass++) {
      let updated = false;
      for (const e of edges) {
        if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
          dist[e.v] = dist[e.u] + e.w;
          updated = true;
          steps.push({
            activeNode: e.v,
            visitedNodes: [],
            queuedNodes: [],
            activeEdge: [e.u, e.v],
            highlightedEdges: [[e.u, e.v]],
            distances: fmt(dist),
            auxLabel: `Pass ${pass}`,
            auxItems: nodes.map((nd, i) => `${nd.label}:${dist[i] === Infinity ? '∞' : dist[i]}`),
            explanation: `Pass ${pass}: relaxed (${label(e.u)}→${label(e.v)}), dist[${label(e.v)}] = ${dist[e.v]}.`,
          });
        }
      }
      if (!updated) break;
    }
    steps.push({
      activeNode: null,
      visitedNodes: nodes.map((x) => x.id),
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      distances: fmt(dist),
      auxLabel: 'Final',
      auxItems: nodes.map((nd, i) => `${nd.label}:${dist[i] === Infinity ? '∞' : dist[i]}`),
      explanation: 'Bellman-Ford shortest paths converged with no negative cycles!',
    });
    return steps;
  }

  if (algoId === 'floyd-warshall') {
    const mat: number[][] = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))
    );
    for (const e of edges) {
      mat[e.u][e.v] = e.w;
      mat[e.v][e.u] = e.w;
    }
    const fmtMat = (m: number[][]) =>
      m.map((r) => r.map((v) => (v === Infinity ? '∞' : v)));

    steps.push({
      activeNode: null,
      visitedNodes: [],
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      matrix: fmtMat(mat),
      auxLabel: 'Matrix',
      auxItems: ['Initial direct edge weights'],
      explanation: 'Floyd-Warshall: initialize all-pairs distance matrix.',
    });

    for (let k = 0; k < n; k++) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (mat[i][k] + mat[k][j] < mat[i][j]) {
            mat[i][j] = mat[i][k] + mat[k][j];
            steps.push({
              activeNode: k,
              visitedNodes: [i, j],
              queuedNodes: [],
              activeEdge: null,
              highlightedEdges: [],
              matrix: fmtMat(mat),
              auxLabel: `Via ${label(k)}`,
              auxItems: [`d[${label(i)}][${label(j)}] = ${mat[i][j]}`],
              explanation: `Via ${label(k)}: improved path ${label(i)} → ${label(j)} to ${mat[i][j]}.`,
            });
          }
        }
      }
    }
    return steps;
  }

  if (algoId === 'prim') {
    const inMst = new Set<number>([startNode]);
    const mstEdges: [number, number][] = [];
    let totalW = 0;
    steps.push({
      activeNode: startNode,
      visitedNodes: [startNode],
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      auxLabel: 'MST Weight',
      auxItems: ['0'],
      explanation: `Start Prim's MST from node ${label(startNode)}.`,
    });

    while (inMst.size < n) {
      let best: GraphEdge | null = null;
      for (const e of edges) {
        const uIn = inMst.has(e.u);
        const vIn = inMst.has(e.v);
        if (uIn !== vIn) {
          if (!best || e.w < best.w) best = e;
        }
      }
      if (!best) break;
      const nextNode = inMst.has(best.u) ? best.v : best.u;
      inMst.add(nextNode);
      mstEdges.push([best.u, best.v]);
      totalW += best.w;
      steps.push({
        activeNode: nextNode,
        visitedNodes: Array.from(inMst),
        queuedNodes: [],
        activeEdge: [best.u, best.v],
        highlightedEdges: [...mstEdges],
        auxLabel: 'MST Weight',
        auxItems: [`Total: ${totalW}`],
        explanation: `Pick minimum cut edge (${label(best.u)}—${label(best.v)}, w=${best.w}). Total MST = ${totalW}.`,
      });
    }
    return steps;
  }

  if (algoId === 'kruskal') {
    const sorted = [...edges].sort((a, b) => a.w - b.w);
    const parent = Array.from({ length: n }, (_, i) => i);
    const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const mstEdges: [number, number][] = [];
    let totalW = 0;

    steps.push({
      activeNode: null,
      visitedNodes: [],
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      auxLabel: 'Sorted Edges',
      auxItems: sorted.map((e) => `${label(e.u)}-${label(e.v)}(${e.w})`),
      explanation: 'Sort all edges by weight in ascending order.',
    });

    for (const e of sorted) {
      const ru = find(e.u);
      const rv = find(e.v);
      if (ru !== rv) {
        parent[ru] = rv;
        mstEdges.push([e.u, e.v]);
        totalW += e.w;
        steps.push({
          activeNode: null,
          visitedNodes: Array.from(new Set(mstEdges.flat())),
          queuedNodes: [],
          activeEdge: [e.u, e.v],
          highlightedEdges: [...mstEdges],
          auxLabel: 'MST Weight',
          auxItems: [`Total: ${totalW}`],
          explanation: `Add edge (${label(e.u)}—${label(e.v)}, w=${e.w}) — no cycle. Total = ${totalW}.`,
        });
      } else {
        steps.push({
          activeNode: null,
          visitedNodes: Array.from(new Set(mstEdges.flat())),
          queuedNodes: [],
          activeEdge: [e.u, e.v],
          highlightedEdges: [...mstEdges],
          auxLabel: 'MST Weight',
          auxItems: [`Total: ${totalW}`],
          explanation: `Skip (${label(e.u)}—${label(e.v)}, w=${e.w}) — would form a cycle.`,
        });
      }
    }
    return steps;
  }

  if (algoId === 'topological-sort') {
    const indeg = new Array(n).fill(0);
    for (const e of edges) indeg[e.v]++;
    const queue: number[] = [];
    for (let i = 0; i < n; i++) if (indeg[i] === 0) queue.push(i);
    const order: number[] = [];
    const hlEdges: [number, number][] = [];

    steps.push({
      activeNode: null,
      visitedNodes: [],
      queuedNodes: [...queue],
      activeEdge: null,
      highlightedEdges: [],
      auxLabel: 'Topo Order',
      auxItems: ['(empty)'],
      explanation: `Kahn's Algorithm: enqueue nodes with in-degree 0 (${queue.map(label).join(', ')}).`,
    });

    while (queue.length > 0) {
      const u = queue.shift()!;
      order.push(u);
      steps.push({
        activeNode: u,
        visitedNodes: [...order],
        queuedNodes: [...queue],
        activeEdge: null,
        highlightedEdges: [...hlEdges],
        auxLabel: 'Topo Order',
        auxItems: order.map(label),
        explanation: `Pop ${label(u)} and append to topological order.`,
      });
      for (const nb of adj[u]) {
        indeg[nb.to]--;
        hlEdges.push([u, nb.to]);
        if (indeg[nb.to] === 0) queue.push(nb.to);
      }
    }
    return steps;
  }

  // SCC (Kosaraju's)
  const visited = new Set<number>();
  const finishStack: number[] = [];
  function dfs1(u: number) {
    visited.add(u);
    for (const nb of adj[u]) if (!visited.has(nb.to)) dfs1(nb.to);
    finishStack.push(u);
  }
  for (let i = 0; i < n; i++) if (!visited.has(i)) dfs1(i);

  const revAdj: number[][] = Array.from({ length: n }, () => []);
  for (const e of edges) revAdj[e.v].push(e.u);

  const visited2 = new Set<number>();
  const groups: Record<number, number> = {};
  let compId = 0;

  steps.push({
    activeNode: null,
    visitedNodes: [],
    queuedNodes: [],
    activeEdge: null,
    highlightedEdges: [],
    auxLabel: 'Finish Stack',
    auxItems: finishStack.map(label),
    explanation: 'Pass 1 DFS complete. Now pop nodes in reverse finish order on transposed graph.',
  });

  while (finishStack.length > 0) {
    const u: number = finishStack.pop()!;
    if (visited2.has(u)) continue;
    const comp: number[] = [];
    const stack: number[] = [u];
    while (stack.length > 0) {
      const curr: number = stack.pop()!;
      if (visited2.has(curr)) continue;
      visited2.add(curr);
      groups[curr] = compId;
      comp.push(curr);
      for (const nb of revAdj[curr]) if (!visited2.has(nb)) stack.push(nb);
    }
    compId++;
    steps.push({
      activeNode: u,
      visitedNodes: Array.from(visited2),
      queuedNodes: [],
      activeEdge: null,
      highlightedEdges: [],
      nodeGroups: { ...groups },
      auxLabel: `SCC #${compId}`,
      auxItems: comp.map(label),
      explanation: `Found Strongly Connected Component #${compId}: { ${comp.map(label).join(', ')} }.`,
    });
  }

  return steps;
}

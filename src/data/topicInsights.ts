export interface TopicInsight {
  invariant: string;
  formula?: string;
  watchOut?: string;
}

const INSIGHTS: Record<string, TopicInsight> = {
  // Data Structures
  stack: {
    invariant: 'LIFO (Last In, First Out): every push and pop happens strictly at the Top pointer.',
    watchOut: 'Popping an empty stack causes Stack Underflow.',
  },
  queue: {
    invariant: 'FIFO (First In, First Out): insertions happen at Rear, deletions at Front.',
    watchOut: 'Array-based queues need circular indexing to avoid O(n) shifts.',
  },
  'linked-list': {
    invariant: 'Each node stores data + a pointer to the next node; head tracks the entry point.',
    watchOut: 'Random access by index is O(n), unlike O(1) in arrays.',
  },
  'hash-table': {
    invariant: 'Keys map to bucket indices via hash(key) % table_size for O(1) expected lookup.',
    watchOut: 'High load factor (> 0.7) increases collisions; rehashing restores O(1) average time.',
  },
  bst: {
    invariant: 'For every node: all keys in Left subtree < node < all keys in Right subtree.',
    watchOut: 'Inserting sorted data creates a skewed O(n) chain unless self-balanced.',
  },
  avl: {
    invariant: 'Self-balancing BST invariant: |height(Left) − height(Right)| ≤ 1 for every node.',
    formula: 'bf(u) = height(u.left) − height(u.right) ∈ {-1, 0, 1}',
    watchOut: '4 rotation cases restore balance in O(1): LL (Right), RR (Left), LR, and RL.',
  },
  'red-black': {
    invariant: 'Root is Black, no two consecutive Red nodes, and every root-to-null path has equal Black-height.',
    watchOut: 'Guarantees height ≤ 2·log₂(n + 1) with fewer rotations than AVL on heavy writes.',
  },
  heap: {
    invariant: 'Complete binary tree where each parent ≤ children (Min-Heap) or ≥ children (Max-Heap).',
    formula: 'parent(i) = ⌊(i−1)/2⌋, left(i) = 2i+1, right(i) = 2i+2',
  },
  trie: {
    invariant: 'Each edge represents a character; shared prefixes share the same ancestor path.',
    watchOut: 'Lookup depends only on word length L (O(L)), independent of dictionary size.',
  },
  'union-find': {
    invariant: 'Each disjoint set is a rooted tree; Path Compression + Union by Rank flatten trees to ~O(1).',
    formula: 'Amortized time per op: O(α(n)) ≤ 4 for all practical n',
  },
  'graph-representations': {
    invariant: 'Adjacency Matrix gives O(1) edge lookup; Adjacency List saves space on sparse graphs.',
    formula: 'Matrix: O(V²) space | List: O(V + E) space',
  },

  // Sorting
  'bubble-sort': {
    invariant: 'After pass i, the i largest elements are in their final sorted positions at the end.',
    watchOut: 'Early-exit flag makes Best Case (already sorted) O(n); Worst Case (reversed) is O(n²).',
  },
  'selection-sort': {
    invariant: 'Prefix [0..i-1] is sorted and contains the i smallest elements of the entire array.',
    watchOut: 'Always performs O(n²) comparisons regardless of input order, but at most O(n) swaps.',
  },
  'insertion-sort': {
    invariant: 'Prefix [0..i-1] is always sorted; each step inserts arr[i] into its proper position.',
    watchOut: 'Fastest simple sort on nearly-sorted or small arrays (O(n) best case, stable).',
  },
  'merge-sort': {
    invariant: 'Divide into halves, recursively sort, and merge two sorted halves in O(n) linear time.',
    formula: 'T(n) = 2T(n/2) + O(n) → Θ(n log n) always',
    watchOut: 'Stable and predictable, but requires O(n) auxiliary space.',
  },
  'quick-sort': {
    invariant: 'Partition places the pivot in its exact final index with smaller items left and larger right.',
    formula: 'Average: O(n log n) | Worst (sorted + bad pivot): O(n²)',
  },
  'heap-sort': {
    invariant: 'Build a Max-Heap in O(n), then repeatedly swap root (max) to the end and heapify.',
    watchOut: 'In-place O(1) space and guaranteed O(n log n), but not stable.',
  },
  'counting-sort': {
    invariant: 'Counts frequency of each key value and computes prefix sums to place items directly.',
    watchOut: 'Linear O(n + k) time, but only practical when key range k is small.',
  },
  'radix-sort': {
    invariant: 'Sorts digit-by-digit from LSD to MSD using a stable subroutine (Counting Sort).',
    formula: 'Time: O(d · (n + b)) where d = digits, b = base 10',
  },
  'shell-sort': {
    invariant: 'Performs gapped insertion sorts with shrinking gaps down to 1, reducing inversions early.',
  },

  // Searching
  'linear-search': {
    invariant: 'Checks elements sequentially from index 0; works on unsorted data.',
  },
  'binary-search': {
    invariant: 'Maintains target ∈ [low..high]; each comparison eliminates half of the remaining range.',
    watchOut: 'Requires a sorted array. Use mid = low + (high - low) // 2 to avoid overflow.',
  },
  'jump-search': {
    invariant: 'Jumps by √n blocks until arr[block] ≥ target, then linearly scans the single block.',
  },
  'interpolation-search': {
    invariant: 'Probes proportional to value distribution rather than always picking the midpoint.',
    watchOut: 'O(log log n) on uniform data, but degrades to O(n) on skewed distributions.',
  },
  'exponential-search': {
    invariant: 'Doubles bound 1, 2, 4, 8... until arr[bound] ≥ target, then runs Binary Search.',
  },

  // Graph
  bfs: {
    invariant: 'Queue guarantees vertices are visited in non-decreasing order of unweighted distance from start.',
  },
  dfs: {
    invariant: 'Explores one branch to full depth via stack/recursion before backtracking.',
  },
  dijkstra: {
    invariant: 'Greedy invariant: the unvisited node with smallest dist[u] already has its final shortest path.',
    watchOut: 'Fails with negative edge weights because a later negative edge could shorten a finalized path.',
  },
  'bellman-ford': {
    invariant: 'Relaxes all E edges V−1 times; a V-th relaxation still improving a distance proves a negative cycle.',
  },
  'floyd-warshall': {
    invariant: 'dp[i][j] = shortest path from i to j using only intermediate vertices from {0..k}.',
    formula: 'dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])',
  },
  prim: {
    invariant: 'Cut property: the minimum-weight edge crossing (Visited, Unvisited) is always safe for the MST.',
  },
  kruskal: {
    invariant: 'Processes edges in ascending weight order; Union-Find rejects any edge forming a cycle.',
  },
  'topological-sort': {
    invariant: 'Kahn’s Algorithm repeatedly outputs vertices with in-degree 0 and decrements neighbors.',
    watchOut: 'Only exists for Directed Acyclic Graphs (DAGs).',
  },
  scc: {
    invariant: "Kosaraju's 2-pass DFS: finish times on G + DFS on G^T isolate each Strongly Connected Component.",
  },

  // DP
  'fibonacci-dp': {
    invariant: 'Overlapping subproblems are computed once and stored in a 1D table.',
    formula: 'dp[i] = dp[i−1] + dp[i−2]',
  },
  knapsack: {
    invariant: 'For each item i and capacity w, choose between skipping item i or taking it.',
    formula: 'dp[i][w] = max(dp[i−1][w], val[i] + dp[i−1][w − wt[i]])',
  },
  'coin-change': {
    invariant: 'dp[a] stores the minimum coins required to form exact amount a.',
    formula: 'dp[a] = min_{c ∈ coins} (1 + dp[a − c])',
  },
  lcs: {
    invariant: 'If characters match, extend diagonal LCS; otherwise take max of top or left cell.',
    formula: 'dp[i][j] = (s1[i]==s2[j]) ? 1+dp[i−1][j−1] : max(dp[i−1][j], dp[i][j−1])',
  },
  lis: {
    invariant: 'dp[i] is the length of the longest strictly increasing subsequence ending at index i.',
    formula: 'dp[i] = 1 + max_{j < i, a[j] < a[i]} dp[j]',
  },
  'edit-distance': {
    invariant: 'Minimum Insert, Delete, or Replace operations to convert prefix s1[0..i] to s2[0..j].',
    formula: 'dp[i][j] = 1 + min(dp[i−1][j], dp[i][j−1], dp[i−1][j−1])',
  },
  'matrix-chain': {
    invariant: 'dp[i][j] minimizes scalar multiplications over all split points k ∈ [i, j−1].',
    formula: 'dp[i][j] = min_k (dp[i][k] + dp[k+1][j] + p[i−1]·p[k]·p[j])',
  },

  // Backtracking
  'n-queens': {
    invariant: 'Places one queen per row and prunes columns/diagonals already under attack.',
  },
  'sudoku-solver': {
    invariant: 'Tries digits 1–9 in empty cells, pruning immediately on row, column, or 3×3 box conflict.',
  },
  'rat-in-maze': {
    invariant: 'Explores 4 directions and unmarks/backtracks from dead ends.',
  },
  'knights-tour': {
    invariant: "Warnsdorff's rule visits squares with fewest onward moves first to avoid dead ends.",
  },
  'graph-coloring': {
    invariant: 'Assigns color c ∈ [1..M] only if no adjacent neighbor already uses color c.',
  },
  'hamiltonian-cycle': {
    invariant: 'Visits every vertex exactly once and checks if the last vertex connects back to start.',
  },
  'subset-sum': {
    invariant: 'Branches on include/exclude for each element and prunes when current sum > target.',
  },
  permutations: {
    invariant: 'Fixes one element at index l via swaps and recursively permutes [l+1..n−1].',
  },

  // OS
  'cpu-scheduling': {
    invariant: 'Compares non-preemptive (FCFS, SJF, Priority) vs preemptive time-sliced (Round Robin) scheduling.',
    formula: 'Turnaround = Finish − Arrival | Waiting = Turnaround − Burst',
  },
  'page-replacement': {
    invariant: 'Minimizes page faults when physical frames are full; Optimal is the theoretical lower bound.',
  },
  'bankers-algorithm': {
    invariant: 'Grants resources only if a Safe Sequence exists where every process can finish.',
    formula: 'Need[i] = Max[i] − Allocation[i]',
  },
  'memory-allocation': {
    invariant: 'First Fit optimizes speed, Best Fit minimizes leftover hole, Worst Fit leaves large holes.',
  },

  // Networks
  'tcp-handshake': {
    invariant: '3-way handshake (SYN → SYN-ACK → ACK) synchronizes sequence numbers before data transfer.',
  },
  'sliding-window': {
    invariant: 'Allows up to W unacknowledged frames in flight, sliding forward as ACKs arrive.',
  },
  'lru-cache': {
    invariant: 'HashMap gives O(1) lookup + Doubly Linked List gives O(1) promotion & LRU eviction.',
  },
};

export function getTopicInsight(topicId: string): TopicInsight | undefined {
  return INSIGHTS[topicId];
}

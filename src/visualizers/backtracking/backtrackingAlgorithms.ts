export type BacktrackStep =
  | {
      kind: 'grid';
      grid: (string | number)[][];
      activeCell?: [number, number];
      blockedCells?: [number, number][];
      pathCells?: [number, number][];
      explanation: string;
    }
  | {
      kind: 'graph';
      nodes: { id: number; label: string; x: number; y: number }[];
      edges: [number, number][];
      colors: number[];
      path: number[];
      activeNode: number | null;
      explanation: string;
    }
  | {
      kind: 'list';
      items: string[];
      current: string;
      results: string[];
      explanation: string;
    };

export function generateBacktrackingSteps(algoId: string): BacktrackStep[] {
  const steps: BacktrackStep[] = [];

  if (algoId === 'n-queens') {
    const N = 4;
    const board = Array.from({ length: N }, () => new Array(N).fill(''));
    const snap = (r: number, c: number, exp: string) =>
      steps.push({
        kind: 'grid',
        grid: board.map((row) => [...row]),
        activeCell: r >= 0 ? [r, c] : undefined,
        explanation: exp,
      });

    const isSafe = (r: number, c: number) => {
      for (let i = 0; i < r; i++) if (board[i][c] === '♛') return false;
      for (let i = r - 1, j = c - 1; i >= 0 && j >= 0; i--, j--)
        if (board[i][j] === '♛') return false;
      for (let i = r - 1, j = c + 1; i >= 0 && j < N; i--, j++)
        if (board[i][j] === '♛') return false;
      return true;
    };

    function solve(r: number): boolean {
      if (r === N) {
        snap(-1, -1, 'All 4 Queens placed safely!');
        return true;
      }
      for (let c = 0; c < N; c++) {
        snap(r, c, `Try placing Queen at (${r}, ${c}).`);
        if (isSafe(r, c)) {
          board[r][c] = '♛';
          snap(r, c, `Safe! Placed Queen at (${r}, ${c}).`);
          if (solve(r + 1)) return true;
          board[r][c] = '';
          snap(r, c, `Backtrack: remove Queen from (${r}, ${c}).`);
        }
      }
      return false;
    }
    solve(0);
    return steps;
  }

  if (algoId === 'sudoku-solver') {
    const board: number[][] = [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ];
    const snap = (r: number, c: number, exp: string) => {
      if (steps.length < 180) {
        steps.push({
          kind: 'grid',
          grid: board.map((row) => row.map((v) => (v === 0 ? '' : v))),
          activeCell: r >= 0 ? [r, c] : undefined,
          explanation: exp,
        });
      }
    };
    snap(-1, -1, 'Initial 9×9 Sudoku puzzle.');
    const valid = (r: number, c: number, num: number) => {
      for (let i = 0; i < 9; i++) {
        if (board[r][i] === num || board[i][c] === num) return false;
      }
      const br = Math.floor(r / 3) * 3;
      const bc = Math.floor(c / 3) * 3;
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) if (board[br + i][bc + j] === num) return false;
      return true;
    };
    function solve(): boolean {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (board[r][c] === 0) {
            for (let num = 1; num <= 9; num++) {
              if (valid(r, c, num)) {
                board[r][c] = num;
                snap(r, c, `Place ${num} at (${r}, ${c}).`);
                if (solve()) return true;
                board[r][c] = 0;
              }
            }
            return false;
          }
        }
      }
      return true;
    }
    solve();
    steps.push({
      kind: 'grid',
      grid: board.map((row) => [...row]),
      explanation: 'Sudoku solved!',
    });
    return steps;
  }

  if (algoId === 'rat-in-maze') {
    const maze = [
      [1, 0, 0, 0, 0],
      [1, 1, 1, 1, 0],
      [0, 1, 0, 1, 0],
      [1, 1, 0, 1, 1],
      [0, 0, 0, 0, 1],
    ];
    const N = maze.length;
    const blocked: [number, number][] = [];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) if (maze[i][j] === 0) blocked.push([i, j]);
    const path: [number, number][] = [];
    const visited = Array.from({ length: N }, () => new Array(N).fill(false));

    const snap = (r: number, c: number, exp: string) =>
      steps.push({
        kind: 'grid',
        grid: Array.from({ length: N }, (_, i) =>
          Array.from({ length: N }, (_, j) =>
            i === 0 && j === 0 ? 'S' : i === N - 1 && j === N - 1 ? 'E' : maze[i][j] === 0 ? '█' : ''
          )
        ),
        activeCell: [r, c],
        blockedCells: blocked,
        pathCells: [...path],
        explanation: exp,
      });

    function dfs(r: number, c: number): boolean {
      if (r < 0 || c < 0 || r >= N || c >= N || maze[r][c] === 0 || visited[r][c]) return false;
      visited[r][c] = true;
      path.push([r, c]);
      snap(r, c, `Move to (${r}, ${c}).`);
      if (r === N - 1 && c === N - 1) {
        snap(r, c, 'Reached destination!');
        return true;
      }
      if (dfs(r + 1, c) || dfs(r, c + 1) || dfs(r - 1, c) || dfs(r, c - 1)) return true;
      path.pop();
      snap(r, c, `Dead end at (${r}, ${c}) — backtrack.`);
      return false;
    }
    dfs(0, 0);
    return steps;
  }

  if (algoId === 'knights-tour') {
    const N = 5;
    const board = Array.from({ length: N }, () => new Array(N).fill(''));
    const moves = [
      [2, 1], [1, 2], [-1, 2], [-2, 1],
      [-2, -1], [-1, -2], [1, -2], [2, -1],
    ];
    board[0][0] = 0;
    steps.push({
      kind: 'grid',
      grid: board.map((r) => [...r]),
      activeCell: [0, 0],
      explanation: "Knight's Tour on 5×5 board starting at (0, 0).",
    });

    function solve(r: number, c: number, step: number): boolean {
      if (step === N * N) return true;
      // Warnsdorff heuristic for fast visual tour
      const cands = moves
        .map(([dr, dc]) => [r + dr, c + dc])
        .filter(([nr, nc]) => nr >= 0 && nc >= 0 && nr < N && nc < N && board[nr][nc] === '')
        .sort((a, b) => {
          const deg = (x: number, y: number) =>
            moves.filter(([dr, dc]) => {
              const nx = x + dr, ny = y + dc;
              return nx >= 0 && ny >= 0 && nx < N && ny < N && board[nx][ny] === '';
            }).length;
          return deg(a[0], a[1]) - deg(b[0], b[1]);
        });
      for (const [nr, nc] of cands) {
        board[nr][nc] = step;
        steps.push({
          kind: 'grid',
          grid: board.map((row) => [...row]),
          activeCell: [nr, nc],
          explanation: `Move #${step}: Knight jumps to (${nr}, ${nc}).`,
        });
        if (solve(nr, nc, step + 1)) return true;
        board[nr][nc] = '';
      }
      return false;
    }
    solve(0, 0, 1);
    return steps;
  }

  if (algoId === 'graph-coloring' || algoId === 'hamiltonian-cycle') {
    const nodes = [
      { id: 0, label: '0', x: 180, y: 80 },
      { id: 1, label: '1', x: 420, y: 80 },
      { id: 2, label: '2', x: 500, y: 220 },
      { id: 3, label: '3', x: 300, y: 290 },
      { id: 4, label: '4', x: 100, y: 220 },
    ];
    const edges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3],
    ];
    const adj: number[][] = Array.from({ length: 5 }, () => []);
    for (const [u, v] of edges) {
      adj[u].push(v);
      adj[v].push(u);
    }

    if (algoId === 'graph-coloring') {
      const colors = new Array(5).fill(0);
      const M = 3;
      const snap = (u: number | null, exp: string) =>
        steps.push({
          kind: 'graph',
          nodes,
          edges,
          colors: [...colors],
          path: [],
          activeNode: u,
          explanation: exp,
        });
      snap(null, '3-Coloring: assign colors 1..3 so adjacent vertices differ.');
      function solve(u: number): boolean {
        if (u === 5) {
          snap(null, 'Valid 3-Coloring found for all vertices!');
          return true;
        }
        for (let c = 1; c <= M; c++) {
          if (adj[u].every((nb) => colors[nb] !== c)) {
            colors[u] = c;
            snap(u, `Assign color #${c} to vertex ${u}.`);
            if (solve(u + 1)) return true;
            colors[u] = 0;
            snap(u, `Backtrack vertex ${u}.`);
          }
        }
        return false;
      }
      solve(0);
      return steps;
    }

    // hamiltonian-cycle
    const path = [0];
    const used = new Set([0]);
    const snap = (u: number | null, exp: string) =>
      steps.push({
        kind: 'graph',
        nodes,
        edges,
        colors: new Array(5).fill(0),
        path: [...path],
        activeNode: u,
        explanation: exp,
      });
    snap(0, 'Start Hamiltonian Cycle at vertex 0.');
    function ham(u: number): boolean {
      if (path.length === 5) {
        if (adj[u].includes(0)) {
          path.push(0);
          snap(0, `Cycle closed back to 0! Path: ${path.join(' → ')}.`);
          return true;
        }
        return false;
      }
      for (const nb of adj[u]) {
        if (!used.has(nb)) {
          used.add(nb);
          path.push(nb);
          snap(nb, `Visit ${nb} (path: ${path.join(' → ')}).`);
          if (ham(nb)) return true;
          path.pop();
          used.delete(nb);
          snap(u, `Backtrack from ${nb} to ${u}.`);
        }
      }
      return false;
    }
    ham(0);
    return steps;
  }

  if (algoId === 'subset-sum') {
    const nums = [3, 4, 5, 2];
    const target = 9;
    const results: string[] = [];
    const current: number[] = [];
    function bt(idx: number, sum: number) {
      steps.push({
        kind: 'list',
        items: nums.map((n, i) => (i === idx ? `[${n}]` : String(n))),
        current: `[${current.join(', ')}] (sum=${sum})`,
        results: [...results],
        explanation:
          sum === target
            ? `Found valid subset [${current.join(', ')}] = ${target}!`
            : `Index ${idx}, current subset [${current.join(', ')}], sum = ${sum}.`,
      });
      if (sum === target) {
        results.push(`[${current.join(', ')}]`);
        return;
      }
      if (sum > target || idx >= nums.length) return;
      current.push(nums[idx]);
      bt(idx + 1, sum + nums[idx]);
      current.pop();
      bt(idx + 1, sum);
    }
    bt(0, 0);
    return steps;
  }

  // permutations
  const chars = ['A', 'B', 'C'];
  const results: string[] = [];
  function perm(arr: string[], l: number) {
    if (l === arr.length - 1) {
      results.push(arr.join(''));
      steps.push({
        kind: 'list',
        items: [...arr],
        current: arr.join(''),
        results: [...results],
        explanation: `Generated permutation: ${arr.join('')}`,
      });
      return;
    }
    for (let i = l; i < arr.length; i++) {
      [arr[l], arr[i]] = [arr[i], arr[l]];
      steps.push({
        kind: 'list',
        items: [...arr],
        current: arr.join(''),
        results: [...results],
        explanation: `Swap index ${l} and ${i} -> ${arr.join('')}`,
      });
      perm([...arr], l + 1);
      [arr[l], arr[i]] = [arr[i], arr[l]];
    }
  }
  perm([...chars], 0);
  return steps;
}

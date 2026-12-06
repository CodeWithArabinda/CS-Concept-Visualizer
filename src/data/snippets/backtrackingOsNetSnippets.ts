import type { CodeBundle } from '../codeSnippets';

export const BACKTRACKING_OS_NET_SNIPPETS: Record<string, CodeBundle> = {
  'n-queens': {
    python: `def solve_n_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    board = [["."] * n for _ in range(n)]
    def backtrack(r):
        if r == n: return True
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2: continue
            cols.add(c); diag1.add(r - c); diag2.add(r + c); board[r][c] = "Q"
            if backtrack(r + 1): return True
            cols.remove(c); diag1.remove(r - c); diag2.remove(r + c); board[r][c] = "."
        return False
    backtrack(0)
    return ["".join(row) for row in board]

if __name__ == "__main__":
    for row in solve_n_queens(4): print(row)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isSafe(vector<string>& b, int r, int c, int n) {
    for (int i = 0; i < r; i++) if (b[i][c] == 'Q') return false;
    for (int i = r-1, j = c-1; i >= 0 && j >= 0; i--, j--) if (b[i][j] == 'Q') return false;
    for (int i = r-1, j = c+1; i >= 0 && j < n; i--, j++) if (b[i][j] == 'Q') return false;
    return true;
}
bool solve(vector<string>& b, int r, int n) {
    if (r == n) return true;
    for (int c = 0; c < n; c++) if (isSafe(b, r, c, n)) {
        b[r][c] = 'Q';
        if (solve(b, r + 1, n)) return true;
        b[r][c] = '.';
    }
    return false;
}
int main() {
    vector<string> b(4, string(4, '.'));
    solve(b, 0, 4);
    for (auto& r : b) cout << r << "\\n";
    return 0;
}`,
    java: `public class Main {
    static boolean safe(char[][] b, int r, int c, int n) {
        for (int i = 0; i < r; i++) if (b[i][c] == 'Q') return false;
        for (int i=r-1, j=c-1; i>=0 && j>=0; i--, j--) if (b[i][j] == 'Q') return false;
        for (int i=r-1, j=c+1; i>=0 && j<n; i--, j++) if (b[i][j] == 'Q') return false;
        return true;
    }
    static boolean solve(char[][] b, int r, int n) {
        if (r == n) return true;
        for (int c = 0; c < n; c++) if (safe(b, r, c, n)) {
            b[r][c] = 'Q';
            if (solve(b, r + 1, n)) return true;
            b[r][c] = '.';
        }
        return false;
    }
    public static void main(String[] args) {
        char[][] b = new char[4][4];
        for (char[] r : b) java.util.Arrays.fill(r, '.');
        solve(b, 0, 4);
        for (char[] r : b) System.out.println(new String(r));
    }
}`,
  },

  'sudoku-solver': {
    python: `def solve_sudoku(board):
    for r in range(9):
        for c in range(9):
            if board[r][c] == 0:
                for num in range(1, 10):
                    if (all(board[r][i] != num and board[i][c] != num for i in range(9)) and
                        all(board[3*(r//3)+i][3*(c//3)+j] != num for i in range(3) for j in range(3))):
                        board[r][c] = num
                        if solve_sudoku(board): return True
                        board[r][c] = 0
                return False
    return True

if __name__ == "__main__":
    grid = [[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],
            [8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],
            [0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]]
    solve_sudoku(grid)
    for row in grid: print(row)`,
    cpp: `#include <iostream>
using namespace std;

bool valid(int b[9][9], int r, int c, int num) {
    for (int i = 0; i < 9; i++) if (b[r][i] == num || b[i][c] == num) return false;
    int br = (r / 3) * 3, bc = (c / 3) * 3;
    for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) if (b[br+i][bc+j] == num) return false;
    return true;
}
bool solve(int b[9][9]) {
    for (int r = 0; r < 9; r++) for (int c = 0; c < 9; c++) if (b[r][c] == 0) {
        for (int num = 1; num <= 9; num++) if (valid(b, r, c, num)) {
            b[r][c] = num;
            if (solve(b)) return true;
            b[r][c] = 0;
        }
        return false;
    }
    return true;
}
int main() {
    int b[9][9] = {{5,3,0,0,7,0,0,0,0},{6,0,0,1,9,5,0,0,0},{0,9,8,0,0,0,0,6,0},
                   {8,0,0,0,6,0,0,0,3},{4,0,0,8,0,3,0,0,1},{7,0,0,0,2,0,0,0,6},
                   {0,6,0,0,0,0,2,8,0},{0,0,0,4,1,9,0,0,5},{0,0,0,0,8,0,0,7,9}};
    solve(b);
    for (int r = 0; r < 9; r++) { for (int c = 0; c < 9; c++) cout << b[r][c] << " "; cout << "\\n"; }
    return 0;
}`,
    java: `public class Main {
    static boolean valid(int[][] b, int r, int c, int num) {
        for (int i = 0; i < 9; i++) if (b[r][i] == num || b[i][c] == num) return false;
        int br = (r / 3) * 3, bc = (c / 3) * 3;
        for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) if (b[br+i][bc+j] == num) return false;
        return true;
    }
    static boolean solve(int[][] b) {
        for (int r = 0; r < 9; r++) for (int c = 0; c < 9; c++) if (b[r][c] == 0) {
            for (int num = 1; num <= 9; num++) if (valid(b, r, c, num)) {
                b[r][c] = num;
                if (solve(b)) return true;
                b[r][c] = 0;
            }
            return false;
        }
        return true;
    }
    public static void main(String[] args) {
        int[][] b = {{5,3,0,0,7,0,0,0,0},{6,0,0,1,9,5,0,0,0},{0,9,8,0,0,0,0,6,0},
                     {8,0,0,0,6,0,0,0,3},{4,0,0,8,0,3,0,0,1},{7,0,0,0,2,0,0,0,6},
                     {0,6,0,0,0,0,2,8,0},{0,0,0,4,1,9,0,0,5},{0,0,0,0,8,0,0,7,9}};
        solve(b);
        System.out.println("Solved top-left row: " + java.util.Arrays.toString(b[0]));
    }
}`,
  },

  'rat-in-maze': {
    python: `def find_path(maze):
    n, path = len(maze), []
    vis = [[False] * n for _ in range(n)]
    def dfs(r, c):
        if not (0 <= r < n and 0 <= c < n) or maze[r][c] == 0 or vis[r][c]: return False
        vis[r][c] = True; path.append((r, c))
        if (r, c) == (n - 1, n - 1): return True
        if any(dfs(r + dr, c + dc) for dr, dc in [(1,0),(0,1),(-1,0),(0,-1)]): return True
        path.pop()
        return False
    dfs(0, 0)
    return path

if __name__ == "__main__":
    maze = [[1,0,0,0],[1,1,0,1],[0,1,0,0],[1,1,1,1]]
    print("Path:", find_path(maze))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

bool dfs(vector<vector<int>>& m, int r, int c, vector<pair<int,int>>& path) {
    int n = m.size();
    if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return false;
    m[r][c] = 0; path.push_back({r, c});
    if (r == n - 1 && c == n - 1) return true;
    if (dfs(m, r+1, c, path) || dfs(m, r, c+1, path) || dfs(m, r-1, c, path) || dfs(m, r, c-1, path)) return true;
    path.pop_back();
    return false;
}
int main() {
    vector<vector<int>> m = {{1,0,0,0},{1,1,0,1},{0,1,0,0},{1,1,1,1}};
    vector<pair<int,int>> path;
    dfs(m, 0, 0, path);
    for (auto [r, c] : path) cout << "(" << r << "," << c << ") ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static boolean dfs(int[][] m, int r, int c, List<String> path) {
        int n = m.length;
        if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return false;
        m[r][c] = 0; path.add("(" + r + "," + c + ")");
        if (r == n - 1 && c == n - 1) return true;
        if (dfs(m,r+1,c,path) || dfs(m,r,c+1,path) || dfs(m,r-1,c,path) || dfs(m,r,c-1,path)) return true;
        path.remove(path.size() - 1);
        return false;
    }
    public static void main(String[] args) {
        int[][] m = {{1,0,0,0},{1,1,0,1},{0,1,0,0},{1,1,1,1}};
        List<String> path = new ArrayList<>();
        dfs(m, 0, 0, path);
        System.out.println("Path: " + path);
    }
}`,
  },

  'knights-tour': {
    python: `def knights_tour(n=5):
    board = [[-1] * n for _ in range(n)]
    moves = [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)]
    board[0][0] = 0
    def solve(r, c, step):
        if step == n * n: return True
        for dr, dc in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and board[nr][nc] == -1:
                board[nr][nc] = step
                if solve(nr, nc, step + 1): return True
                board[nr][nc] = -1
        return False
    solve(0, 0, 1)
    return board

if __name__ == "__main__":
    for row in knights_tour(5): print(row)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int dr[] = {2,1,-1,-2,-2,-1,1,2}, dc[] = {1,2,2,1,-1,-2,-2,-1};
bool solve(vector<vector<int>>& b, int r, int c, int step, int n) {
    if (step == n * n) return true;
    for (int i = 0; i < 8; i++) {
        int nr = r + dr[i], nc = c + dc[i];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && b[nr][nc] == -1) {
            b[nr][nc] = step;
            if (solve(b, nr, nc, step + 1, n)) return true;
            b[nr][nc] = -1;
        }
    }
    return false;
}
int main() {
    int n = 5;
    vector<vector<int>> b(n, vector<int>(n, -1)); b[0][0] = 0;
    solve(b, 0, 0, 1, n);
    for (auto& r : b) { for (int x : r) cout << x << "\\t"; cout << "\\n"; }
    return 0;
}`,
    java: `public class Main {
    static int[] dr = {2,1,-1,-2,-2,-1,1,2}, dc = {1,2,2,1,-1,-2,-2,-1};
    static boolean solve(int[][] b, int r, int c, int step, int n) {
        if (step == n * n) return true;
        for (int i = 0; i < 8; i++) {
            int nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < n && b[nr][nc] == -1) {
                b[nr][nc] = step;
                if (solve(b, nr, nc, step + 1, n)) return true;
                b[nr][nc] = -1;
            }
        }
        return false;
    }
    public static void main(String[] args) {
        int n = 5; int[][] b = new int[n][n];
        for (int[] r : b) java.util.Arrays.fill(r, -1);
        b[0][0] = 0; solve(b, 0, 0, 1, n);
        for (int[] r : b) System.out.println(java.util.Arrays.toString(r));
    }
}`,
  },

  'graph-coloring': {
    python: `def graph_coloring(adj, m):
    n = len(adj)
    colors = [0] * n
    def solve(u):
        if u == n: return True
        for c in range(1, m + 1):
            if all(colors[v] != c for v in adj[u]):
                colors[u] = c
                if solve(u + 1): return True
                colors[u] = 0
        return False
    return colors if solve(0) else None

if __name__ == "__main__":
    adj = [[1,2,4], [0,2,3], [0,1,3], [1,2,4], [0,3]]
    print("Colors:", graph_coloring(adj, 3))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

bool solve(int u, vector<vector<int>>& adj, vector<int>& col, int m) {
    if (u == (int)adj.size()) return true;
    for (int c = 1; c <= m; c++) {
        bool ok = true;
        for (int v : adj[u]) if (col[v] == c) ok = false;
        if (ok) { col[u] = c; if (solve(u + 1, adj, col, m)) return true; col[u] = 0; }
    }
    return false;
}
int main() {
    vector<vector<int>> adj = {{1,2,4},{0,2,3},{0,1,3},{1,2,4},{0,3}};
    vector<int> col(5, 0);
    solve(0, adj, col, 3);
    for (int c : col) cout << c << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static boolean solve(int u, int[][] adj, int[] col, int m) {
        if (u == adj.length) return true;
        for (int c = 1; c <= m; c++) {
            boolean ok = true;
            for (int v : adj[u]) if (col[v] == c) ok = false;
            if (ok) { col[u] = c; if (solve(u + 1, adj, col, m)) return true; col[u] = 0; }
        }
        return false;
    }
    public static void main(String[] args) {
        int[][] adj = {{1,2,4},{0,2,3},{0,1,3},{1,2,4},{0,3}};
        int[] col = new int[5]; solve(0, adj, col, 3);
        System.out.println("Colors: " + Arrays.toString(col));
    }
}`,
  },

  'hamiltonian-cycle': {
    python: `def hamiltonian_cycle(adj):
    n = len(adj)
    path = [0]
    def solve(u):
        if len(path) == n:
            return 0 in adj[u]
        for v in adj[u]:
            if v not in path:
                path.append(v)
                if solve(v): return True
                path.pop()
        return False
    return path + [0] if solve(0) else None

if __name__ == "__main__":
    adj = [[1,4], [0,2,3], [1,3,4], [1,2,4], [0,2,3]]
    print("Cycle:", hamiltonian_cycle(adj))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

bool solve(int u, vector<vector<int>>& adj, vector<int>& path, vector<bool>& vis) {
    if (path.size() == adj.size()) return find(adj[u].begin(), adj[u].end(), 0) != adj[u].end();
    for (int v : adj[u]) if (!vis[v]) {
        vis[v] = true; path.push_back(v);
        if (solve(v, adj, path, vis)) return true;
        path.pop_back(); vis[v] = false;
    }
    return false;
}
int main() {
    vector<vector<int>> adj = {{1,4},{0,2,3},{1,3,4},{1,2,4},{0,2,3}};
    vector<int> path = {0}; vector<bool> vis(5, false); vis[0] = true;
    if (solve(0, adj, path, vis)) { for (int x : path) cout << x << " -> "; cout << "0\\n"; }
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static boolean solve(int u, int[][] adj, List<Integer> path, boolean[] vis) {
        if (path.size() == adj.length) {
            for (int nb : adj[u]) if (nb == 0) return true;
            return false;
        }
        for (int v : adj[u]) if (!vis[v]) {
            vis[v] = true; path.add(v);
            if (solve(v, adj, path, vis)) return true;
            path.remove(path.size() - 1); vis[v] = false;
        }
        return false;
    }
    public static void main(String[] args) {
        int[][] adj = {{1,4},{0,2,3},{1,3,4},{1,2,4},{0,2,3}};
        List<Integer> path = new ArrayList<>(List.of(0));
        boolean[] vis = new boolean[5]; vis[0] = true;
        if (solve(0, adj, path, vis)) System.out.println("Cycle: " + path + " -> 0");
    }
}`,
  },

  'subset-sum': {
    python: `def subset_sum(nums, target):
    res, cur = [], []
    def bt(i, s):
        if s == target: res.append(list(cur)); return
        if s > target or i == len(nums): return
        cur.append(nums[i]); bt(i + 1, s + nums[i]); cur.pop()
        bt(i + 1, s)
    bt(0, 0)
    return res

if __name__ == "__main__":
    print("Subsets:", subset_sum([3, 4, 5, 2], 9))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void bt(vector<int>& nums, int i, int s, int target, vector<int>& cur) {
    if (s == target) { for (int x : cur) cout << x << " "; cout << "\\n"; return; }
    if (s > target || i == (int)nums.size()) return;
    cur.push_back(nums[i]); bt(nums, i + 1, s + nums[i], target, cur); cur.pop_back();
    bt(nums, i + 1, s, target, cur);
}
int main() {
    vector<int> nums = {3, 4, 5, 2}, cur;
    bt(nums, 0, 0, 9, cur);
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static void bt(int[] nums, int i, int s, int target, List<Integer> cur) {
        if (s == target) { System.out.println(cur); return; }
        if (s > target || i == nums.length) return;
        cur.add(nums[i]); bt(nums, i + 1, s + nums[i], target, cur); cur.remove(cur.size() - 1);
        bt(nums, i + 1, s, target, cur);
    }
    public static void main(String[] args) {
        bt(new int[]{3, 4, 5, 2}, 0, 0, 9, new ArrayList<>());
    }
}`,
  },

  permutations: {
    python: `def permute(arr, l=0):
    if l == len(arr) - 1:
        print("".join(arr))
        return
    for i in range(l, len(arr)):
        arr[l], arr[i] = arr[i], arr[l]
        permute(arr, l + 1)
        arr[l], arr[i] = arr[i], arr[l]

if __name__ == "__main__":
    permute(list("ABC"))`,
    cpp: `#include <iostream>
#include <string>
using namespace std;

void permute(string& s, int l) {
    if (l == (int)s.size() - 1) { cout << s << "\\n"; return; }
    for (int i = l; i < (int)s.size(); i++) {
        swap(s[l], s[i]); permute(s, l + 1); swap(s[l], s[i]);
    }
}
int main() { string s = "ABC"; permute(s, 0); return 0; }`,
    java: `public class Main {
    static void permute(char[] a, int l) {
        if (l == a.length - 1) { System.out.println(new String(a)); return; }
        for (int i = l; i < a.length; i++) {
            char t = a[l]; a[l] = a[i]; a[i] = t;
            permute(a, l + 1);
            t = a[l]; a[l] = a[i]; a[i] = t;
        }
    }
    public static void main(String[] args) { permute("ABC".toCharArray(), 0); }
}`,
  },

  'cpu-scheduling': {
    python: `processes = [("P1", 0, 5), ("P2", 1, 3), ("P3", 2, 8), ("P4", 3, 6)]
t = 0
for pid, arrival, burst in sorted(processes, key=lambda x: x[1]):
    t = max(t, arrival) + burst
    tat = t - arrival
    wt = tat - burst
    print(f"{pid}: Finish={t}, TAT={tat}, WT={wt}")`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<tuple<string,int,int>> p = {{"P1",0,5},{"P2",1,3},{"P3",2,8},{"P4",3,6}};
    int t = 0;
    for (auto [id, arr, burst] : p) {
        t = max(t, arr) + burst;
        int tat = t - arr, wt = tat - burst;
        cout << id << ": Finish=" << t << " TAT=" << tat << " WT=" << wt << "\\n";
    }
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int[][] p = {{0, 5}, {1, 3}, {2, 8}, {3, 6}};
        int t = 0;
        for (int i = 0; i < p.length; i++) {
            t = Math.max(t, p[i][0]) + p[i][1];
            int tat = t - p[i][0], wt = tat - p[i][1];
            System.out.println("P" + (i+1) + ": Finish=" + t + " TAT=" + tat + " WT=" + wt);
        }
    }
}`,
  },

  'page-replacement': {
    python: `def lru_page_faults(pages, capacity):
    frames, recent, faults = [], {}, 0
    for idx, p in enumerate(pages):
        if p not in frames:
            faults += 1
            if len(frames) < capacity: frames.append(p)
            else:
                victim = min(frames, key=lambda x: recent[x])
                frames[frames.index(victim)] = p
        recent[p] = idx
    return faults

if __name__ == "__main__":
    print("LRU Faults:", lru_page_faults([7,0,1,2,0,3,0,4,2,3,0,3,2], 3))`,
    cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

int main() {
    vector<int> pages = {7,0,1,2,0,3,0,4,2,3,0,3,2}, frames;
    unordered_map<int, int> recent;
    int cap = 3, faults = 0;
    for (int i = 0; i < (int)pages.size(); i++) {
        int p = pages[i];
        if (find(frames.begin(), frames.end(), p) == frames.end()) {
            faults++;
            if ((int)frames.size() < cap) frames.push_back(p);
            else {
                auto it = min_element(frames.begin(), frames.end(), [&](int a, int b){ return recent[a] < recent[b]; });
                *it = p;
            }
        }
        recent[p] = i;
    }
    cout << "LRU Faults: " << faults << "\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] pages = {7,0,1,2,0,3,0,4,2,3,0,3,2};
        List<Integer> frames = new ArrayList<>();
        Map<Integer, Integer> recent = new HashMap<>();
        int cap = 3, faults = 0;
        for (int i = 0; i < pages.length; i++) {
            int p = pages[i];
            if (!frames.contains(p)) {
                faults++;
                if (frames.size() < cap) frames.add(p);
                else {
                    int vIdx = 0;
                    for (int j = 1; j < frames.size(); j++)
                        if (recent.get(frames.get(j)) < recent.get(frames.get(vIdx))) vIdx = j;
                    frames.set(vIdx, p);
                }
            }
            recent.put(p, i);
        }
        System.out.println("LRU Faults: " + faults);
    }
}`,
  },

  'bankers-algorithm': {
    python: `alloc = [[0,1,0], [2,0,0], [3,0,2], [2,1,1], [0,0,2]]
max_m = [[7,5,3], [3,2,2], [9,0,2], [2,2,2], [4,3,3]]
avail = [3, 3, 2]
n, m = len(alloc), len(avail)
need = [[max_m[i][j] - alloc[i][j] for j in range(m)] for i in range(n)]
finish, seq = [False] * n, []

for _ in range(n):
    for i in range(n):
        if not finish[i] and all(need[i][j] <= avail[j] for j in range(m)):
            for j in range(m): avail[j] += alloc[i][j]
            finish[i] = True; seq.append(f"P{i}"); break
print("Safe Sequence:", " -> ".join(seq))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int alloc[5][3] = {{0,1,0},{2,0,0},{3,0,2},{2,1,1},{0,0,2}};
    int maxM[5][3]  = {{7,5,3},{3,2,2},{9,0,2},{2,2,2},{4,3,3}};
    int avail[3] = {3, 3, 2}; bool fin[5] = {};
    for (int k = 0; k < 5; k++)
        for (int i = 0; i < 5; i++) if (!fin[i]) {
            bool ok = true;
            for (int j = 0; j < 3; j++) if (maxM[i][j] - alloc[i][j] > avail[j]) ok = false;
            if (ok) {
                for (int j = 0; j < 3; j++) avail[j] += alloc[i][j];
                fin[i] = true; cout << "P" << i << " "; break;
            }
        }
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int[][] alloc = {{0,1,0},{2,0,0},{3,0,2},{2,1,1},{0,0,2}};
        int[][] maxM  = {{7,5,3},{3,2,2},{9,0,2},{2,2,2},{4,3,3}};
        int[] avail = {3, 3, 2}; boolean[] fin = new boolean[5];
        for (int k = 0; k < 5; k++)
            for (int i = 0; i < 5; i++) if (!fin[i]) {
                boolean ok = true;
                for (int j = 0; j < 3; j++) if (maxM[i][j] - alloc[i][j] > avail[j]) ok = false;
                if (ok) {
                    for (int j = 0; j < 3; j++) avail[j] += alloc[i][j];
                    fin[i] = true; System.out.print("P" + i + " "); break;
                }
            }
    }
}`,
  },

  'memory-allocation': {
    python: `blocks = [100, 500, 200, 300, 600]
processes = [212, 417, 112, 426]
for p in processes:
    idx = next((i for i, b in enumerate(blocks) if b >= p), -1)
    if idx != -1:
        print(f"Process {p}KB -> Block {idx} ({blocks[idx]}KB)")
        blocks[idx] -= p
    else:
        print(f"Process {p}KB -> Not Allocated")`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> blocks = {100, 500, 200, 300, 600};
    for (int p : {212, 417, 112, 426}) {
        int idx = -1;
        for (int i = 0; i < (int)blocks.size(); i++)
            if (blocks[i] >= p) { idx = i; break; }
        if (idx != -1) { cout << p << "KB -> Block " << idx << "\\n"; blocks[idx] -= p; }
        else cout << p << "KB -> Not Allocated\\n";
    }
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int[] blocks = {100, 500, 200, 300, 600};
        for (int p : new int[]{212, 417, 112, 426}) {
            int idx = -1;
            for (int i = 0; i < blocks.length; i++) if (blocks[i] >= p) { idx = i; break; }
            if (idx != -1) { System.out.println(p + "KB -> Block " + idx); blocks[idx] -= p; }
            else System.out.println(p + "KB -> Not Allocated");
        }
    }
}`,
  },

  'tcp-handshake': {
    python: `steps = [
    ("Client -> Server", "SYN (seq=100)", "SYN_SENT", "LISTEN"),
    ("Server -> Client", "SYN-ACK (seq=300, ack=101)", "SYN_SENT", "SYN_RCVD"),
    ("Client -> Server", "ACK (ack=301)", "ESTABLISHED", "ESTABLISHED"),
]
for direction, pkt, c_state, s_state in steps:
    print(f"{direction}: {pkt} | Client={c_state}, Server={s_state}")`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "1. Client -> Server: SYN (seq=100)\\n";
    cout << "2. Server -> Client: SYN-ACK (seq=300, ack=101)\\n";
    cout << "3. Client -> Server: ACK (ack=301) => ESTABLISHED\\n";
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("1. Client -> Server: SYN (seq=100)");
        System.out.println("2. Server -> Client: SYN-ACK (seq=300, ack=101)");
        System.out.println("3. Client -> Server: ACK (ack=301) => ESTABLISHED");
    }
}`,
  },

  'sliding-window': {
    python: `total_frames, window_size = 10, 4
base = 0
while base < total_frames:
    end = min(base + window_size, total_frames)
    print(f"Sending frames {list(range(base, end))}")
    print(f"ACK received for frame {base} -> sliding window")
    base += 1`,
    cpp: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int total = 10, win = 4, base = 0;
    while (base < total) {
        int end = min(base + win, total);
        cout << "Window [" << base << ".." << end - 1 << "] -> ACK " << base << "\\n";
        base++;
    }
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int total = 10, win = 4, base = 0;
        while (base < total) {
            int end = Math.min(base + win, total);
            System.out.println("Window [" + base + ".." + (end - 1) + "] -> ACK " + base);
            base++;
        }
    }
}`,
  },

  'lru-cache': {
    python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, cap):
        self.cap = cap
        self.cache = OrderedDict()

    def get(self, key):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key, val):
        if key in self.cache: self.cache.move_to_end(key)
        self.cache[key] = val
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)

if __name__ == "__main__":
    lru = LRUCache(2)
    lru.put("A", 1); lru.put("B", 2)
    print("Get A:", lru.get("A"))
    lru.put("C", 3) # evicts B
    print("Get B:", lru.get("B"))`,
    cpp: `#include <iostream>
#include <list>
#include <unordered_map>
using namespace std;

class LRUCache {
    int cap;
    list<pair<string,int>> dll;
    unordered_map<string, list<pair<string,int>>::iterator> mp;
public:
    LRUCache(int c) : cap(c) {}
    int get(string k) {
        if (!mp.count(k)) return -1;
        dll.splice(dll.begin(), dll, mp[k]);
        return mp[k]->second;
    }
    void put(string k, int v) {
        if (mp.count(k)) { mp[k]->second = v; dll.splice(dll.begin(), dll, mp[k]); return; }
        if ((int)dll.size() == cap) { mp.erase(dll.back().first); dll.pop_back(); }
        dll.push_front({k, v}); mp[k] = dll.begin();
    }
};
int main() {
    LRUCache lru(2); lru.put("A", 1); lru.put("B", 2);
    cout << "Get A: " << lru.get("A") << "\\n";
    lru.put("C", 3);
    cout << "Get B: " << lru.get("B") << "\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int cap = 2;
        LinkedHashMap<String, Integer> lru = new LinkedHashMap<>(cap, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<String, Integer> e) {
                return size() > cap;
            }
        };
        lru.put("A", 1); lru.put("B", 2);
        System.out.println("Get A: " + lru.get("A"));
        lru.put("C", 3); // evicts B
        System.out.println("Get B: " + lru.getOrDefault("B", -1));
    }
}`,
  },
};

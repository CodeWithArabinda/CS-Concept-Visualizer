import type { CodeBundle } from '../codeSnippets';

export const GRAPH_DP_SNIPPETS: Record<string, CodeBundle> = {
  bfs: {
    python: `from collections import deque

def bfs(adj, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order

if __name__ == "__main__":
    adj = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2]}
    print("BFS:", bfs(adj, 0))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    vector<vector<int>> adj = {{1, 2}, {0, 3}, {0, 3}, {1, 2}};
    vector<bool> vis(4, false);
    queue<int> q;
    vis[0] = true; q.push(0);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u])
            if (!vis[v]) { vis[v] = true; q.push(v); }
    }
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[][] adj = {{1, 2}, {0, 3}, {0, 3}, {1, 2}};
        boolean[] vis = new boolean[4];
        Queue<Integer> q = new LinkedList<>();
        vis[0] = true; q.add(0);
        while (!q.isEmpty()) {
            int u = q.poll();
            System.out.print(u + " ");
            for (int v : adj[u])
                if (!vis[v]) { vis[v] = true; q.add(v); }
        }
    }
}`,
  },

  dfs: {
    python: `def dfs(adj, u, visited=None):
    if visited is None: visited = set()
    visited.add(u)
    print(u, end=" ")
    for v in adj[u]:
        if v not in visited:
            dfs(adj, v, visited)

if __name__ == "__main__":
    adj = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2]}
    dfs(adj, 0)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void dfs(const vector<vector<int>>& adj, int u, vector<bool>& vis) {
    vis[u] = true;
    cout << u << " ";
    for (int v : adj[u]) if (!vis[v]) dfs(adj, v, vis);
}

int main() {
    vector<vector<int>> adj = {{1, 2}, {0, 3}, {0, 3}, {1, 2}};
    vector<bool> vis(4, false);
    dfs(adj, 0, vis);
    return 0;
}`,
    java: `public class Main {
    static void dfs(int[][] adj, int u, boolean[] vis) {
        vis[u] = true;
        System.out.print(u + " ");
        for (int v : adj[u]) if (!vis[v]) dfs(adj, v, vis);
    }
    public static void main(String[] args) {
        int[][] adj = {{1, 2}, {0, 3}, {0, 3}, {1, 2}};
        dfs(adj, 0, new boolean[4]);
    }
}`,
  },

  dijkstra: {
    python: `import heapq

def dijkstra(adj, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")): continue
        for v, w in adj[u]:
            if d + w < dist.get(v, float("inf")):
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist

if __name__ == "__main__":
    adj = {0: [(1, 4), (2, 2)], 1: [(2, 1), (3, 5)], 2: [(3, 8)], 3: []}
    print("Shortest distances:", dijkstra(adj, 0))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
#include <climits>
using namespace std;

int main() {
    int n = 4;
    vector<vector<pair<int,int>>> adj(n);
    adj[0] = {{1, 4}, {2, 2}}; adj[1] = {{2, 1}, {3, 5}}; adj[2] = {{3, 8}};
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[0] = 0; pq.push({0, 0});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u])
            if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
    }
    for (int i = 0; i < n; i++) cout << "0->" << i << ": " << dist[i] << "\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 4;
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        adj.get(0).add(new int[]{1, 4}); adj.get(0).add(new int[]{2, 2});
        adj.get(1).add(new int[]{2, 1}); adj.get(1).add(new int[]{3, 5});
        int[] dist = new int[n]; Arrays.fill(dist, Integer.MAX_VALUE);
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        dist[0] = 0; pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            if (cur[0] > dist[cur[1]]) continue;
            for (int[] e : adj.get(cur[1]))
                if (cur[0] + e[1] < dist[e[0]]) {
                    dist[e[0]] = cur[0] + e[1];
                    pq.add(new int[]{dist[e[0]], e[0]});
                }
        }
        System.out.println(Arrays.toString(dist));
    }
}`,
  },

  'bellman-ford': {
    python: `def bellman_ford(n, edges, src):
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist

if __name__ == "__main__":
    edges = [(0, 1, 4), (0, 2, 5), (1, 2, -3), (2, 3, 2)]
    print("Distances:", bellman_ford(4, edges, 0))`,
    cpp: `#include <iostream>
#include <vector>
#include <tuple>
using namespace std;

int main() {
    int n = 4;
    vector<tuple<int,int,int>> edges = {{0,1,4},{0,2,5},{1,2,-3},{2,3,2}};
    vector<int> dist(n, 1e9); dist[0] = 0;
    for (int i = 0; i < n - 1; i++)
        for (auto [u, v, w] : edges)
            if (dist[u] < 1e9 && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    for (int d : dist) cout << d << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int n = 4;
        int[][] edges = {{0,1,4},{0,2,5},{1,2,-3},{2,3,2}};
        int[] dist = new int[n]; Arrays.fill(dist, 1_000_000_000); dist[0] = 0;
        for (int i = 0; i < n - 1; i++)
            for (int[] e : edges)
                if (dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
        System.out.println(Arrays.toString(dist));
    }
}`,
  },

  'floyd-warshall': {
    python: `INF = float("inf")
dist = [
    [0, 3, INF, 7],
    [8, 0, 2, INF],
    [5, INF, 0, 1],
    [2, INF, INF, 0],
]
n = len(dist)
for k in range(n):
    for i in range(n):
        for j in range(n):
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
for row in dist: print(row)`,
    cpp: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    const int INF = 1e9;
    int d[4][4] = {{0,3,INF,7},{8,0,2,INF},{5,INF,0,1},{2,INF,INF,0}};
    for (int k = 0; k < 4; k++)
        for (int i = 0; i < 4; i++)
            for (int j = 0; j < 4; j++)
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) cout << d[i][j] << " ";
        cout << "\\n";
    }
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int INF = 1_000_000_000;
        int[][] d = {{0,3,INF,7},{8,0,2,INF},{5,INF,0,1},{2,INF,INF,0}};
        for (int k = 0; k < 4; k++)
            for (int i = 0; i < 4; i++)
                for (int j = 0; j < 4; j++)
                    d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
        for (int[] row : d) System.out.println(Arrays.toString(row));
    }
}`,
  },

  prim: {
    python: `import heapq

def prim_mst(n, adj):
    vis = [False] * n
    pq = [(0, 0)]
    total = 0
    while pq:
        w, u = heapq.heappop(pq)
        if vis[u]: continue
        vis[u] = True
        total += w
        for v, wt in adj[u]:
            if not vis[v]: heapq.heappush(pq, (wt, v))
    return total

if __name__ == "__main__":
    adj = {0: [(1,4),(2,2)], 1: [(0,4),(2,1),(3,5)], 2: [(0,2),(1,1),(3,8)], 3: [(1,5),(2,8)]}
    print("MST Weight:", prim_mst(4, adj))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    vector<vector<pair<int,int>>> adj = {{{1,4},{2,2}}, {{0,4},{2,1},{3,5}}, {{0,2},{1,1},{3,8}}, {{1,5},{2,8}}};
    vector<bool> vis(4, false);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    pq.push({0, 0}); int total = 0;
    while (!pq.empty()) {
        auto [w, u] = pq.top(); pq.pop();
        if (vis[u]) continue;
        vis[u] = true; total += w;
        for (auto [v, wt] : adj[u]) if (!vis[v]) pq.push({wt, v});
    }
    cout << "MST Weight: " << total << "\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[][][] adj = {{{1,4},{2,2}}, {{0,4},{2,1},{3,5}}, {{0,2},{1,1},{3,8}}, {{1,5},{2,8}}};
        boolean[] vis = new boolean[4];
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.add(new int[]{0, 0}); int total = 0;
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            if (vis[cur[1]]) continue;
            vis[cur[1]] = true; total += cur[0];
            for (int[] e : adj[cur[1]]) if (!vis[e[0]]) pq.add(new int[]{e[1], e[0]});
        }
        System.out.println("MST Weight: " + total);
    }
}`,
  },

  kruskal: {
    python: `def kruskal(n, edges):
    parent = list(range(n))
    def find(x):
        if parent[x] != x: parent[x] = find(parent[x])
        return parent[x]
    total = 0
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
    return total

if __name__ == "__main__":
    edges = [(4,0,1), (2,0,2), (1,1,2), (5,1,3), (8,2,3)]
    print("MST Weight:", kruskal(4, edges))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

int main() {
    int n = 4;
    vector<tuple<int,int,int>> edges = {{4,0,1},{2,0,2},{1,1,2},{5,1,3},{8,2,3}};
    sort(edges.begin(), edges.end());
    vector<int> p(n); iota(p.begin(), p.end(), 0);
    auto find = [&](auto& self, int x) -> int { return p[x] == x ? x : p[x] = self(self, p[x]); };
    int total = 0;
    for (auto [w, u, v] : edges) {
        int ru = find(find, u), rv = find(find, v);
        if (ru != rv) { p[ru] = rv; total += w; }
    }
    cout << "MST Weight: " << total << "\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int[] p = {0, 1, 2, 3};
    static int find(int x) { return p[x] == x ? x : (p[x] = find(p[x])); }
    public static void main(String[] args) {
        int[][] edges = {{4,0,1},{2,0,2},{1,1,2},{5,1,3},{8,2,3}};
        Arrays.sort(edges, Comparator.comparingInt(a -> a[0]));
        int total = 0;
        for (int[] e : edges) {
            int ru = find(e[1]), rv = find(e[2]);
            if (ru != rv) { p[ru] = rv; total += e[0]; }
        }
        System.out.println("MST Weight: " + total);
    }
}`,
  },

  'topological-sort': {
    python: `from collections import deque

def topo_sort(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order

if __name__ == "__main__":
    print("Order:", topo_sort(6, [(5,2),(5,0),(4,0),(4,1),(2,3),(3,1)]))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n = 6;
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0);
    for (auto [u, v] : vector<pair<int,int>>{{5,2},{5,0},{4,0},{4,1},{2,3},{3,1}}) {
        adj[u].push_back(v); indeg[v]++;
    }
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 6;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : new int[][]{{5,2},{5,0},{4,0},{4,1},{2,3},{3,1}}) {
            adj.get(e[0]).add(e[1]); indeg[e[1]]++;
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        while (!q.isEmpty()) {
            int u = q.poll(); System.out.print(u + " ");
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
        }
    }
}`,
  },

  scc: {
    python: `def kosaraju(n, edges):
    adj = [[] for _ in range(n)]
    rev = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); rev[v].append(u)
    vis, order = [False]*n, []
    def dfs1(u):
        vis[u] = True
        for v in adj[u]:
            if not vis[v]: dfs1(v)
        order.append(u)
    for i in range(n):
        if not vis[i]: dfs1(i)
    vis2, sccs = [False]*n, []
    def dfs2(u, comp):
        vis2[u] = True; comp.append(u)
        for v in rev[u]:
            if not vis2[v]: dfs2(v, comp)
    for u in reversed(order):
        if not vis2[u]:
            comp = []; dfs2(u, comp); sccs.append(comp)
    return sccs

if __name__ == "__main__":
    print("SCCs:", kosaraju(5, [(1,0),(0,2),(2,1),(0,3),(3,4)]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void dfs(int u, vector<vector<int>>& g, vector<bool>& vis, vector<int>& out) {
    vis[u] = true;
    for (int v : g[u]) if (!vis[v]) dfs(v, g, vis, out);
    out.push_back(u);
}

int main() {
    int n = 5;
    vector<vector<int>> adj(n), rev(n);
    for (auto [u, v] : vector<pair<int,int>>{{1,0},{0,2},{2,1},{0,3},{3,4}}) {
        adj[u].push_back(v); rev[v].push_back(u);
    }
    vector<bool> vis(n, false); vector<int> order;
    for (int i = 0; i < n; i++) if (!vis[i]) dfs(i, adj, vis, order);
    fill(vis.begin(), vis.end(), false);
    for (int i = n - 1; i >= 0; i--) if (!vis[order[i]]) {
        vector<int> comp; dfs(order[i], rev, vis, comp);
        for (int x : comp) cout << x << " ";
        cout << "\\n";
    }
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static void dfs(int u, List<List<Integer>> g, boolean[] vis, List<Integer> out) {
        vis[u] = true;
        for (int v : g.get(u)) if (!vis[v]) dfs(v, g, vis, out);
        out.add(u);
    }
    public static void main(String[] args) {
        int n = 5;
        List<List<Integer>> adj = new ArrayList<>(), rev = new ArrayList<>();
        for (int i = 0; i < n; i++) { adj.add(new ArrayList<>()); rev.add(new ArrayList<>()); }
        for (int[] e : new int[][]{{1,0},{0,2},{2,1},{0,3},{3,4}}) {
            adj.get(e[0]).add(e[1]); rev.get(e[1]).add(e[0]);
        }
        boolean[] vis = new boolean[n]; List<Integer> order = new ArrayList<>();
        for (int i = 0; i < n; i++) if (!vis[i]) dfs(i, adj, vis, order);
        Arrays.fill(vis, false);
        for (int i = n - 1; i >= 0; i--) if (!vis[order.get(i)]) {
            List<Integer> comp = new ArrayList<>();
            dfs(order.get(i), rev, vis, comp);
            System.out.println("SCC: " + comp);
        }
    }
}`,
  },

  'fibonacci-dp': {
    python: `def fib(n):
    dp = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

if __name__ == "__main__":
    print("F(9) =", fib(9))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 9;
    vector<int> dp(n + 1, 0); dp[1] = 1;
    for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    cout << "F(9) = " << dp[n] << "\\n";
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int n = 9;
        int[] dp = new int[n + 1]; dp[1] = 1;
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        System.out.println("F(9) = " + dp[n]);
    }
}`,
  },

  knapsack: {
    python: `def knapsack(W, wt, val, n):
    dp = [[0] * (W + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(1, W + 1):
            if wt[i - 1] <= w:
                dp[i][w] = max(dp[i - 1][w], val[i - 1] + dp[i - 1][w - wt[i - 1]])
            else:
                dp[i][w] = dp[i - 1][w]
    return dp[n][W]

if __name__ == "__main__":
    print("Max Value:", knapsack(7, [1, 3, 4, 5], [1, 4, 5, 7], 4))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int W = 7, n = 4;
    vector<int> wt = {1, 3, 4, 5}, val = {1, 4, 5, 7};
    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int w = 1; w <= W; w++)
            dp[i][w] = (wt[i-1] <= w) ? max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]]) : dp[i-1][w];
    cout << "Max Value: " << dp[n][W] << "\\n";
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int W = 7, n = 4;
        int[] wt = {1, 3, 4, 5}, val = {1, 4, 5, 7};
        int[][] dp = new int[n + 1][W + 1];
        for (int i = 1; i <= n; i++)
            for (int w = 1; w <= W; w++)
                dp[i][w] = (wt[i-1] <= w) ? Math.max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]]) : dp[i-1][w];
        System.out.println("Max Value: " + dp[n][W]);
    }
}`,
  },

  'coin-change': {
    python: `def coin_change(coins, amount):
    dp = [float("inf")] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if a - c >= 0:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] != float("inf") else -1

if __name__ == "__main__":
    print("Min coins:", coin_change([1, 3, 4], 8))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> coins = {1, 3, 4};
    int amount = 8;
    vector<int> dp(amount + 1, 1e9); dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (a - c >= 0) dp[a] = min(dp[a], 1 + dp[a - c]);
    cout << "Min coins: " << dp[amount] << "\\n";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] coins = {1, 3, 4}; int amount = 8;
        int[] dp = new int[amount + 1]; Arrays.fill(dp, 1_000_000); dp[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int c : coins)
                if (a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
        System.out.println("Min coins: " + dp[amount]);
    }
}`,
  },

  lcs: {
    python: `def lcs(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]: dp[i][j] = 1 + dp[i - 1][j - 1]
            else: dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]

if __name__ == "__main__":
    print("LCS Length:", lcs("AGGTAB", "GXTXAYB"))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s1 = "AGGTAB", s2 = "GXTXAYB";
    int m = s1.size(), n = s2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (s1[i-1] == s2[j-1]) ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
    cout << "LCS Length: " << dp[m][n] << "\\n";
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        String s1 = "AGGTAB", s2 = "GXTXAYB";
        int m = s1.length(), n = s2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = (s1.charAt(i-1) == s2.charAt(j-1))
                    ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
        System.out.println("LCS Length: " + dp[m][n]);
    }
}`,
  },

  lis: {
    python: `def lis(arr):
    dp = [1] * len(arr)
    for i in range(1, len(arr)):
        for j in range(i):
            if arr[j] < arr[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

if __name__ == "__main__":
    print("LIS Length:", lis([10, 9, 2, 5, 3, 7, 101, 18]))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> a = {10, 9, 2, 5, 3, 7, 101, 18};
    vector<int> dp(a.size(), 1);
    for (int i = 1; i < (int)a.size(); i++)
        for (int j = 0; j < i; j++)
            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
    cout << "LIS Length: " << *max_element(dp.begin(), dp.end()) << "\\n";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {10, 9, 2, 5, 3, 7, 101, 18};
        int[] dp = new int[a.length]; Arrays.fill(dp, 1);
        for (int i = 1; i < a.length; i++)
            for (int j = 0; j < i; j++)
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
        System.out.println("LIS Length: " + Arrays.stream(dp).max().getAsInt());
    }
}`,
  },

  'edit-distance': {
    python: `def edit_distance(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]: dp[i][j] = dp[i - 1][j - 1]
            else: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]

if __name__ == "__main__":
    print("Edit Distance:", edit_distance("HORSE", "ROS"))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    string s1 = "HORSE", s2 = "ROS";
    int m = s1.size(), n = s2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (s1[i-1] == s2[j-1]) ? dp[i-1][j-1] : 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});
    cout << "Edit Distance: " << dp[m][n] << "\\n";
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        String s1 = "HORSE", s2 = "ROS";
        int m = s1.length(), n = s2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = (s1.charAt(i-1) == s2.charAt(j-1))
                    ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
        System.out.println("Edit Distance: " + dp[m][n]);
    }
}`,
  },

  'matrix-chain': {
    python: `def matrix_chain(p):
    n = len(p) - 1
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = min(dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1] for k in range(i, j))
    return dp[0][n - 1]

if __name__ == "__main__":
    print("Min Multiplications:", matrix_chain([10, 30, 5, 60]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> p = {10, 30, 5, 60};
    int n = p.size() - 1;
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int len = 2; len <= n; len++)
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1; dp[i][j] = 1e9;
            for (int k = i; k < j; k++)
                dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1]);
        }
    cout << "Min Multiplications: " << dp[0][n - 1] << "\\n";
    return 0;
}`,
    java: `public class Main {
    public static void main(String[] args) {
        int[] p = {10, 30, 5, 60}; int n = p.length - 1;
        int[][] dp = new int[n][n];
        for (int len = 2; len <= n; len++)
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1; dp[i][j] = Integer.MAX_VALUE;
                for (int k = i; k < j; k++)
                    dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1]);
            }
        System.out.println("Min Multiplications: " + dp[0][n - 1]);
    }
}`,
  },
};

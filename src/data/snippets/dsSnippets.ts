import type { CodeBundle } from '../codeSnippets';

export const DS_SNIPPETS: Record<string, CodeBundle> = {
  stack: {
    python: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, val):
        self.items.append(val)

    def pop(self):
        return self.items.pop() if self.items else None

    def peek(self):
        return self.items[-1] if self.items else None

if __name__ == "__main__":
    s = Stack()
    for x in [10, 20, 30]:
        s.push(x)
    print("Top:", s.peek())
    print("Popped:", s.pop())
    print("Stack:", s.items)`,
    cpp: `#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> s;
    for (int x : {10, 20, 30}) s.push(x);
    cout << "Top: " << s.top() << "\\n";
    s.pop();
    cout << "Top after pop: " << s.top() << "\\n";
    return 0;
}`,
    java: `import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(10);
        stack.push(20);
        stack.push(30);
        System.out.println("Top: " + stack.peek());
        System.out.println("Popped: " + stack.pop());
        System.out.println("Stack: " + stack);
    }
}`,
  },

  queue: {
    python: `from collections import deque

if __name__ == "__main__":
    q = deque()
    for x in [10, 20, 30]:
        q.append(x)
    print("Front:", q[0])
    print("Dequeued:", q.popleft())
    print("Queue:", list(q))`,
    cpp: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;
    for (int x : {10, 20, 30}) q.push(x);
    cout << "Front: " << q.front() << "\\n";
    q.pop();
    cout << "Front after dequeue: " << q.front() << "\\n";
    return 0;
}`,
    java: `import java.util.LinkedList;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<Integer> q = new LinkedList<>();
        q.add(10);
        q.add(20);
        q.add(30);
        System.out.println("Front: " + q.peek());
        System.out.println("Dequeued: " + q.poll());
        System.out.println("Queue: " + q);
    }
}`,
  },

  'linked-list': {
    python: `class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev

def print_list(head):
    res = []
    while head:
        res.append(str(head.val))
        head = head.next
    print(" -> ".join(res) + " -> None")

if __name__ == "__main__":
    head = Node(10, Node(20, Node(30)))
    print_list(head)
    head = reverse_list(head)
    print_list(head)`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v, Node* n = nullptr) : val(v), next(n) {}
};

Node* reverseList(Node* head) {
    Node *prev = nullptr, *curr = head;
    while (curr) {
        Node* nxt = curr->next;
        curr->next = prev;
        prev = curr; curr = nxt;
    }
    return prev;
}

int main() {
    Node* head = new Node(10, new Node(20, new Node(30)));
    head = reverseList(head);
    for (Node* p = head; p; p = p->next) cout << p->val << " -> ";
    cout << "NULL\\n";
    return 0;
}`,
    java: `public class Main {
    static class Node {
        int val; Node next;
        Node(int v, Node n) { val = v; next = n; }
    }
    static Node reverse(Node head) {
        Node prev = null, curr = head;
        while (curr != null) {
            Node nxt = curr.next;
            curr.next = prev;
            prev = curr; curr = nxt;
        }
        return prev;
    }
    public static void main(String[] args) {
        Node head = new Node(10, new Node(20, new Node(30, null)));
        head = reverse(head);
        for (Node p = head; p != null; p = p.next) System.out.print(p.val + " -> ");
        System.out.println("NULL");
    }
}`,
  },

  'hash-table': {
    python: `class HashTable:
    def __init__(self, size=7):
        self.size = size
        self.buckets = [[] for _ in range(size)]

    def insert(self, key):
        h = key % self.size
        if key not in self.buckets[h]:
            self.buckets[h].append(key)

    def search(self, key):
        return key in self.buckets[key % self.size]

if __name__ == "__main__":
    ht = HashTable()
    for k in [14, 8, 10, 17, 12]:
        ht.insert(k)
    print("Buckets:", ht.buckets)
    print("Contains 17?", ht.search(17))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int size = 7;
    vector<vector<int>> table(size);
    for (int k : {14, 8, 10, 17, 12}) table[k % size].push_back(k);
    for (int i = 0; i < size; i++) {
        cout << "[" << i << "]: ";
        for (int v : table[i]) cout << v << " ";
        cout << "\\n";
    }
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int size = 7;
        List<List<Integer>> table = new ArrayList<>();
        for (int i = 0; i < size; i++) table.add(new ArrayList<>());
        for (int k : new int[]{14, 8, 10, 17, 12}) table.get(k % size).add(k);
        for (int i = 0; i < size; i++) System.out.println("[" + i + "]: " + table.get(i));
    }
}`,
  },

  bst: {
    python: `class Node:
    def __init__(self, val):
        self.val = val
        self.left = self.right = None

def insert(root, val):
    if not root:
        return Node(val)
    if val < root.val:
        root.left = insert(root.left, val)
    elif val > root.val:
        root.right = insert(root.right, val)
    return root

def inorder(root):
    return inorder(root.left) + [root.val] + inorder(root.right) if root else []

if __name__ == "__main__":
    root = None
    for v in [30, 15, 45, 10, 22, 40]:
        root = insert(root, v)
    print("Inorder:", inorder(root))`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int val; Node *left = nullptr, *right = nullptr;
    Node(int v) : val(v) {}
};

Node* insert(Node* r, int v) {
    if (!r) return new Node(v);
    if (v < r->val) r->left = insert(r->left, v);
    else if (v > r->val) r->right = insert(r->right, v);
    return r;
}

void inorder(Node* r) {
    if (!r) return;
    inorder(r->left); cout << r->val << " "; inorder(r->right);
}

int main() {
    Node* root = nullptr;
    for (int v : {30, 15, 45, 10, 22, 40}) root = insert(root, v);
    inorder(root);
    return 0;
}`,
    java: `public class Main {
    static class Node {
        int val; Node left, right;
        Node(int v) { val = v; }
    }
    static Node insert(Node r, int v) {
        if (r == null) return new Node(v);
        if (v < r.val) r.left = insert(r.left, v);
        else if (v > r.val) r.right = insert(r.right, v);
        return r;
    }
    static void inorder(Node r) {
        if (r == null) return;
        inorder(r.left); System.out.print(r.val + " "); inorder(r.right);
    }
    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{30, 15, 45, 10, 22, 40}) root = insert(root, v);
        inorder(root);
    }
}`,
  },

  avl: {
    python: `class Node:
    def __init__(self, key):
        self.key = key
        self.left = self.right = None
        self.height = 1

def h(n): return n.height if n else 0

def rotate_right(y):
    x = y.left
    y.left = x.right
    x.right = y
    y.height = 1 + max(h(y.left), h(y.right))
    x.height = 1 + max(h(x.left), h(x.right))
    return x

def rotate_left(x):
    y = x.right
    x.right = y.left
    y.left = x
    x.height = 1 + max(h(x.left), h(x.right))
    y.height = 1 + max(h(y.left), h(y.right))
    return y

def insert_avl(node, key):
    if not node: return Node(key)
    if key < node.key: node.left = insert_avl(node.left, key)
    elif key > node.key: node.right = insert_avl(node.right, key)
    node.height = 1 + max(h(node.left), h(node.right))
    bf = h(node.left) - h(node.right)
    if bf > 1 and key < node.left.key: return rotate_right(node)
    if bf < -1 and key > node.right.key: return rotate_left(node)
    if bf > 1 and key > node.left.key:
        node.left = rotate_left(node.left)
        return rotate_right(node)
    if bf < -1 and key < node.right.key:
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

if __name__ == "__main__":
    root = None
    for v in [10, 20, 30, 40, 50]:
        root = insert_avl(root, v)
    print("Balanced Root:", root.key, "Height:", root.height)`,
    cpp: `#include <iostream>
#include <algorithm>
using namespace std;

struct Node {
    int key, height = 1;
    Node *left = nullptr, *right = nullptr;
    Node(int k) : key(k) {}
};
int h(Node* n) { return n ? n->height : 0; }
Node* rotateRight(Node* y) {
    Node* x = y->left; y->left = x->right; x->right = y;
    y->height = 1 + max(h(y->left), h(y->right));
    x->height = 1 + max(h(x->left), h(x->right));
    return x;
}
Node* rotateLeft(Node* x) {
    Node* y = x->right; x->right = y->left; y->left = x;
    x->height = 1 + max(h(x->left), h(x->right));
    y->height = 1 + max(h(y->left), h(y->right));
    return y;
}
Node* insertAVL(Node* node, int key) {
    if (!node) return new Node(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    node->height = 1 + max(h(node->left), h(node->right));
    int bf = h(node->left) - h(node->right);
    if (bf > 1 && key < node->left->key) return rotateRight(node);
    if (bf < -1 && key > node->right->key) return rotateLeft(node);
    if (bf > 1 && key > node->left->key) { node->left = rotateLeft(node->left); return rotateRight(node); }
    if (bf < -1 && key < node->right->key) { node->right = rotateRight(node->right); return rotateLeft(node); }
    return node;
}
int main() {
    Node* root = nullptr;
    for (int v : {10, 20, 30, 40, 50}) root = insertAVL(root, v);
    cout << "Balanced Root: " << root->key << " Height: " << root->height << "\\n";
    return 0;
}`,
    java: `public class Main {
    static class Node {
        int key, height = 1; Node left, right;
        Node(int k) { key = k; }
    }
    static int h(Node n) { return n == null ? 0 : n.height; }
    static Node rotateRight(Node y) {
        Node x = y.left; y.left = x.right; x.right = y;
        y.height = 1 + Math.max(h(y.left), h(y.right));
        x.height = 1 + Math.max(h(x.left), h(x.right));
        return x;
    }
    static Node rotateLeft(Node x) {
        Node y = x.right; x.right = y.left; y.left = x;
        x.height = 1 + Math.max(h(x.left), h(x.right));
        y.height = 1 + Math.max(h(y.left), h(y.right));
        return y;
    }
    static Node insertAVL(Node node, int key) {
        if (node == null) return new Node(key);
        if (key < node.key) node.left = insertAVL(node.left, key);
        else if (key > node.key) node.right = insertAVL(node.right, key);
        node.height = 1 + Math.max(h(node.left), h(node.right));
        int bf = h(node.left) - h(node.right);
        if (bf > 1 && key < node.left.key) return rotateRight(node);
        if (bf < -1 && key > node.right.key) return rotateLeft(node);
        if (bf > 1 && key > node.left.key) { node.left = rotateLeft(node.left); return rotateRight(node); }
        if (bf < -1 && key < node.right.key) { node.right = rotateRight(node.right); return rotateLeft(node); }
        return node;
    }
    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{10, 20, 30, 40, 50}) root = insertAVL(root, v);
        System.out.println("Balanced Root: " + root.key + " Height: " + root.height);
    }
}`,
  },

  'red-black': {
    python: `RED, BLACK = True, False

class Node:
    def __init__(self, key, color=RED):
        self.key = key
        self.color = color
        self.left = self.right = None

def is_red(n): return n is not None and n.color == RED

def rotate_left(h):
    x = h.right; h.right = x.left; x.left = h
    x.color, h.color = h.color, RED
    return x

def rotate_right(h):
    x = h.left; h.left = x.right; x.right = h
    x.color, h.color = h.color, RED
    return x

def flip_colors(h):
    h.color = RED
    h.left.color = h.right.color = BLACK

def insert_rb(h, key):
    if not h: return Node(key)
    if key < h.key: h.left = insert_rb(h.left, key)
    elif key > h.key: h.right = insert_rb(h.right, key)
    if is_red(h.right) and not is_red(h.left): h = rotate_left(h)
    if is_red(h.left) and is_red(h.left.left): h = rotate_right(h)
    if is_red(h.left) and is_red(h.right): flip_colors(h)
    return h

if __name__ == "__main__":
    root = None
    for v in [10, 20, 30, 40, 50]:
        root = insert_rb(root, v)
        root.color = BLACK
    print("RB Root:", root.key)`,
    cpp: `#include <iostream>
#include <set>
using namespace std;

int main() {
    // std::set in C++ is implemented as a Red-Black Tree
    set<int> rbTree = {10, 20, 30, 40, 50};
    for (int x : rbTree) cout << x << " ";
    cout << "\\nContains 30? " << (rbTree.count(30) ? "Yes" : "No") << "\\n";
    return 0;
}`,
    java: `import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        // TreeSet in Java is backed by a Red-Black Tree (TreeMap)
        TreeSet<Integer> rbTree = new TreeSet<>();
        for (int x : new int[]{10, 20, 30, 40, 50}) rbTree.add(x);
        System.out.println("Red-Black Tree (inorder): " + rbTree);
    }
}`,
  },

  heap: {
    python: `import heapq

if __name__ == "__main__":
    heap = [30, 10, 50, 20, 40]
    heapq.heapify(heap)
    print("Min-Heap:", heap)
    heapq.heappush(heap, 5)
    print("Extracted Min:", heapq.heappop(heap))
    print("Heap:", heap)`,
    cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : {30, 10, 50, 20, 40}) minHeap.push(x);
    cout << "Min: " << minHeap.top() << "\\n";
    minHeap.pop();
    cout << "Next Min: " << minHeap.top() << "\\n";
    return 0;
}`,
    java: `import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : new int[]{30, 10, 50, 20, 40}) minHeap.add(x);
        System.out.println("Min: " + minHeap.poll());
        System.out.println("Next Min: " + minHeap.peek());
    }
}`,
  },

  trie: {
    python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        curr = self.root
        for ch in word:
            curr = curr.children.setdefault(ch, TrieNode())
        curr.is_end = True

    def starts_with(self, prefix):
        curr = self.root
        for ch in prefix:
            if ch not in curr.children:
                return False
            curr = curr.children[ch]
        return True

if __name__ == "__main__":
    t = Trie()
    for w in ["cat", "car", "card", "code"]:
        t.insert(w)
    print("Prefix 'ca':", t.starts_with("ca"))`,
    cpp: `#include <iostream>
#include <unordered_map>
using namespace std;

struct TrieNode {
    unordered_map<char, TrieNode*> children;
    bool isEnd = false;
};

int main() {
    TrieNode* root = new TrieNode();
    for (string w : {"cat", "car", "card"}) {
        TrieNode* cur = root;
        for (char c : w) {
            if (!cur->children[c]) cur->children[c] = new TrieNode();
            cur = cur->children[c];
        }
        cur->isEnd = true;
    }
    cout << "Inserted cat, car, card into Trie!\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static class TrieNode {
        Map<Character, TrieNode> children = new HashMap<>();
        boolean isEnd = false;
    }
    public static void main(String[] args) {
        TrieNode root = new TrieNode();
        for (String w : new String[]{"cat", "car", "card"}) {
            TrieNode cur = root;
            for (char c : w.toCharArray()) {
                cur = cur.children.computeIfAbsent(c, k -> new TrieNode());
            }
            cur.isEnd = true;
        }
        System.out.println("Prefix 'c' exists: " + root.children.containsKey('c'));
    }
}`,
  },

  'union-find': {
    python: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, u, v):
        ru, rv = self.find(u), self.find(v)
        if ru == rv: return False
        if self.rank[ru] < self.rank[rv]: self.parent[ru] = rv
        elif self.rank[ru] > self.rank[rv]: self.parent[rv] = ru
        else:
            self.parent[rv] = ru
            self.rank[ru] += 1
        return True

if __name__ == "__main__":
    dsu = UnionFind(5)
    dsu.union(0, 1)
    dsu.union(1, 2)
    print("Same set (0, 2)?", dsu.find(0) == dsu.find(2))`,
    cpp: `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

struct DSU {
    vector<int> p, r;
    DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    void unite(int a, int b) {
        a = find(a); b = find(b);
        if (a != b) {
            if (r[a] < r[b]) swap(a, b);
            p[b] = a;
            if (r[a] == r[b]) r[a]++;
        }
    }
};

int main() {
    DSU dsu(5);
    dsu.unite(0, 1); dsu.unite(1, 2);
    cout << "Same set (0,2)? " << (dsu.find(0) == dsu.find(2)) << "\\n";
    return 0;
}`,
    java: `public class Main {
    static int[] parent = {0, 1, 2, 3, 4};
    static int find(int x) {
        return parent[x] == x ? x : (parent[x] = find(parent[x]));
    }
    static void union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra != rb) parent[rb] = ra;
    }
    public static void main(String[] args) {
        union(0, 1); union(1, 2);
        System.out.println("Same set (0,2)? " + (find(0) == find(2)));
    }
}`,
  },

  'graph-representations': {
    python: `V = 4
edges = [(0, 1, 5), (0, 2, 3), (1, 3, 2)]

matrix = [[0] * V for _ in range(V)]
adj_list = [[] for _ in range(V)]

for u, v, w in edges:
    matrix[u][v] = matrix[v][u] = w
    adj_list[u].append((v, w))
    adj_list[v].append((u, w))

print("Adjacency Matrix:", matrix)
print("Adjacency List:", adj_list)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int V = 4;
    vector<vector<int>> mat(V, vector<int>(V, 0));
    vector<vector<pair<int,int>>> adj(V);
    for (auto [u, v, w] : vector<tuple<int,int,int>>{{0,1,5},{0,2,3},{1,3,2}}) {
        mat[u][v] = mat[v][u] = w;
        adj[u].push_back({v, w}); adj[v].push_back({u, w});
    }
    cout << "Edge (0,1) weight: " << mat[0][1] << "\\n";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int V = 4;
        int[][] mat = new int[V][V];
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        int[][] edges = {{0, 1, 5}, {0, 2, 3}, {1, 3, 2}};
        for (int[] e : edges) {
            mat[e[0]][e[1]] = mat[e[1]][e[0]] = e[2];
            adj.get(e[0]).add(new int[]{e[1], e[2]});
            adj.get(e[1]).add(new int[]{e[0], e[2]});
        }
        System.out.println("Edge (0,1) weight: " + mat[0][1]);
    }
}`,
  },
};

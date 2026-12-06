import type { CodeBundle } from '../codeSnippets';

export const SORTING_SEARCHING_SNIPPETS: Record<string, CodeBundle> = {
  'bubble-sort': {
    python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break

if __name__ == "__main__":
    data = [64, 34, 25, 12, 22, 11, 90]
    bubble_sort(data)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    vector<int> data = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(data);
    for (int x : data) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
    public static void main(String[] args) {
        int[] data = {64, 34, 25, 12, 22, 11, 90};
        bubbleSort(data);
        System.out.println(Arrays.toString(data));
    }
}`,
  },

  'selection-sort': {
    python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]

if __name__ == "__main__":
    data = [29, 10, 14, 37, 13]
    selection_sort(data)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> data = {29, 10, 14, 37, 13};
    selectionSort(data);
    for (int x : data) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void selectionSort(int[] arr) {
        for (int i = 0; i < arr.length - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < arr.length; j++)
                if (arr[j] < arr[minIdx]) minIdx = j;
            int tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp;
        }
    }
    public static void main(String[] args) {
        int[] data = {29, 10, 14, 37, 13};
        selectionSort(data);
        System.out.println(Arrays.toString(data));
    }
}`,
  },

  'insertion-sort': {
    python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key

if __name__ == "__main__":
    data = [12, 11, 13, 5, 6]
    insertion_sort(data)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> data = {12, 11, 13, 5, 6};
    insertionSort(data);
    for (int x : data) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i], j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
    public static void main(String[] args) {
        int[] data = {12, 11, 13, 5, 6};
        insertionSort(data);
        System.out.println(Arrays.toString(data));
    }
}`,
  },

  'merge-sort': {
    python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    return res + left[i:] + right[j:]

if __name__ == "__main__":
    print("Sorted:", merge_sort([38, 27, 43, 3, 9, 82, 10]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& a, int l, int m, int r) {
    vector<int> L(a.begin() + l, a.begin() + m + 1);
    vector<int> R(a.begin() + m + 1, a.begin() + r + 1);
    int i = 0, j = 0, k = l;
    while (i < (int)L.size() && j < (int)R.size())
        a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < (int)L.size()) a[k++] = L[i++];
    while (j < (int)R.size()) a[k++] = R[j++];
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m); mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}

int main() {
    vector<int> a = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(a, 0, a.size() - 1);
    for (int x : a) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void merge(int[] a, int l, int m, int r) {
        int[] L = Arrays.copyOfRange(a, l, m + 1);
        int[] R = Arrays.copyOfRange(a, m + 1, r + 1);
        int i = 0, j = 0, k = l;
        while (i < L.length && j < R.length) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
        while (i < L.length) a[k++] = L[i++];
        while (j < R.length) a[k++] = R[j++];
    }
    static void mergeSort(int[] a, int l, int r) {
        if (l >= r) return;
        int m = l + (r - l) / 2;
        mergeSort(a, l, m); mergeSort(a, m + 1, r);
        merge(a, l, m, r);
    }
    public static void main(String[] args) {
        int[] a = {38, 27, 43, 3, 9, 82, 10};
        mergeSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));
    }
}`,
  },

  'quick-sort': {
    python: `def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

if __name__ == "__main__":
    data = [10, 7, 8, 9, 1, 5]
    quick_sort(data, 0, len(data) - 1)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& a, int low, int high) {
    int pivot = a[high], i = low - 1;
    for (int j = low; j < high; j++)
        if (a[j] < pivot) swap(a[++i], a[j]);
    swap(a[i + 1], a[high]);
    return i + 1;
}

void quickSort(vector<int>& a, int low, int high) {
    if (low < high) {
        int pi = partition(a, low, high);
        quickSort(a, low, pi - 1);
        quickSort(a, pi + 1, high);
    }
}

int main() {
    vector<int> a = {10, 7, 8, 9, 1, 5};
    quickSort(a, 0, a.size() - 1);
    for (int x : a) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static int partition(int[] a, int low, int high) {
        int pivot = a[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (a[j] < pivot) {
                i++;
                int t = a[i]; a[i] = a[j]; a[j] = t;
            }
        }
        int t = a[i + 1]; a[i + 1] = a[high]; a[high] = t;
        return i + 1;
    }
    static void quickSort(int[] a, int low, int high) {
        if (low < high) {
            int pi = partition(a, low, high);
            quickSort(a, low, pi - 1);
            quickSort(a, pi + 1, high);
        }
    }
    public static void main(String[] args) {
        int[] a = {10, 7, 8, 9, 1, 5};
        quickSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));
    }
}`,
  },

  'heap-sort': {
    python: `def heapify(arr, n, i):
    largest = i
    l, r = 2 * i + 1, 2 * i + 2
    if l < n and arr[l] > arr[largest]: largest = l
    if r < n and arr[r] > arr[largest]: largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

if __name__ == "__main__":
    data = [12, 11, 13, 5, 6, 7]
    heap_sort(data)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void heapify(vector<int>& a, int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) { swap(a[i], a[largest]); heapify(a, n, largest); }
}

void heapSort(vector<int>& a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) { swap(a[0], a[i]); heapify(a, i, 0); }
}

int main() {
    vector<int> a = {12, 11, 13, 5, 6, 7};
    heapSort(a);
    for (int x : a) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void heapify(int[] a, int n, int i) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;
        if (largest != i) {
            int t = a[i]; a[i] = a[largest]; a[largest] = t;
            heapify(a, n, largest);
        }
    }
    static void heapSort(int[] a) {
        int n = a.length;
        for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
        for (int i = n - 1; i > 0; i--) {
            int t = a[0]; a[0] = a[i]; a[i] = t;
            heapify(a, i, 0);
        }
    }
    public static void main(String[] args) {
        int[] a = {12, 11, 13, 5, 6, 7};
        heapSort(a);
        System.out.println(Arrays.toString(a));
    }
}`,
  },

  'counting-sort': {
    python: `def counting_sort(arr):
    if not arr: return arr
    k = max(arr)
    count = [0] * (k + 1)
    for x in arr: count[x] += 1
    res = []
    for val, c in enumerate(count):
        res.extend([val] * c)
    return res

if __name__ == "__main__":
    print("Sorted:", counting_sort([4, 2, 2, 8, 3, 3, 1]))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> a = {4, 2, 2, 8, 3, 3, 1};
    int k = *max_element(a.begin(), a.end());
    vector<int> cnt(k + 1, 0);
    for (int x : a) cnt[x]++;
    for (int v = 0; v <= k; v++)
        while (cnt[v]--) cout << v << " ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] a = {4, 2, 2, 8, 3, 3, 1};
        int k = Arrays.stream(a).max().getAsInt();
        int[] cnt = new int[k + 1];
        for (int x : a) cnt[x]++;
        for (int v = 0; v <= k; v++)
            while (cnt[v]-- > 0) System.out.print(v + " ");
    }
}`,
  },

  'radix-sort': {
    python: `def counting_by_digit(arr, exp):
    output = [0] * len(arr)
    count = [0] * 10
    for x in arr: count[(x // exp) % 10] += 1
    for i in range(1, 10): count[i] += count[i - 1]
    for x in reversed(arr):
        d = (x // exp) % 10
        count[d] -= 1
        output[count[d]] = x
    arr[:] = output

def radix_sort(arr):
    m = max(arr)
    exp = 1
    while m // exp > 0:
        counting_by_digit(arr, exp)
        exp *= 10

if __name__ == "__main__":
    data = [170, 45, 75, 90, 802, 24, 2, 66]
    radix_sort(data)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void countSort(vector<int>& a, int exp) {
    vector<int> out(a.size()), cnt(10, 0);
    for (int x : a) cnt[(x / exp) % 10]++;
    for (int i = 1; i < 10; i++) cnt[i] += cnt[i - 1];
    for (int i = (int)a.size() - 1; i >= 0; i--)
        out[--cnt[(a[i] / exp) % 10]] = a[i];
    a = out;
}

int main() {
    vector<int> a = {170, 45, 75, 90, 802, 24, 2, 66};
    int m = *max_element(a.begin(), a.end());
    for (int exp = 1; m / exp > 0; exp *= 10) countSort(a, exp);
    for (int x : a) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void countSort(int[] a, int exp) {
        int[] out = new int[a.length], cnt = new int[10];
        for (int x : a) cnt[(x / exp) % 10]++;
        for (int i = 1; i < 10; i++) cnt[i] += cnt[i - 1];
        for (int i = a.length - 1; i >= 0; i--) out[--cnt[(a[i] / exp) % 10]] = a[i];
        System.arraycopy(out, 0, a, 0, a.length);
    }
    public static void main(String[] args) {
        int[] a = {170, 45, 75, 90, 802, 24, 2, 66};
        int m = Arrays.stream(a).max().getAsInt();
        for (int exp = 1; m / exp > 0; exp *= 10) countSort(a, exp);
        System.out.println(Arrays.toString(a));
    }
}`,
  },

  'shell-sort': {
    python: `def shell_sort(arr):
    n = len(arr)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            temp = arr[i]
            j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap //= 2

if __name__ == "__main__":
    data = [12, 34, 54, 2, 3]
    shell_sort(data)
    print("Sorted:", data)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {12, 34, 54, 2, 3};
    int n = a.size();
    for (int gap = n / 2; gap > 0; gap /= 2)
        for (int i = gap; i < n; i++) {
            int temp = a[i], j = i;
            for (; j >= gap && a[j - gap] > temp; j -= gap)
                a[j] = a[j - gap];
            a[j] = temp;
        }
    for (int x : a) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {12, 34, 54, 2, 3};
        for (int gap = a.length / 2; gap > 0; gap /= 2)
            for (int i = gap; i < a.length; i++) {
                int temp = a[i], j = i;
                for (; j >= gap && a[j - gap] > temp; j -= gap) a[j] = a[j - gap];
                a[j] = temp;
            }
        System.out.println(Arrays.toString(a));
    }
}`,
  },

  'linear-search': {
    python: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1

if __name__ == "__main__":
    print("Index:", linear_search([10, 23, 45, 70, 11], 70))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == target) return i;
    return -1;
}

int main() {
    cout << "Index: " << linearSearch({10, 23, 45, 70, 11}, 70) << "\\n";
    return 0;
}`,
    java: `public class Main {
    static int linearSearch(int[] a, int target) {
        for (int i = 0; i < a.length; i++)
            if (a[i] == target) return i;
        return -1;
    }
    public static void main(String[] args) {
        System.out.println("Index: " + linearSearch(new int[]{10, 23, 45, 70, 11}, 70));
    }
}`,
  },

  'binary-search': {
    python: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

if __name__ == "__main__":
    print("Index:", binary_search([2, 5, 8, 12, 16, 23, 38], 23))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& a, int target) {
    int low = 0, high = (int)a.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    cout << "Index: " << binarySearch({2, 5, 8, 12, 16, 23, 38}, 23) << "\\n";
    return 0;
}`,
    java: `public class Main {
    static int binarySearch(int[] a, int target) {
        int low = 0, high = a.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        System.out.println("Index: " + binarySearch(new int[]{2, 5, 8, 12, 16, 23, 38}, 23));
    }
}`,
  },

  'jump-search': {
    python: `import math

def jump_search(arr, target):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n: return -1
    for i in range(prev, min(step, n)):
        if arr[i] == target: return i
    return -1

if __name__ == "__main__":
    print("Index:", jump_search([0, 1, 2, 3, 5, 8, 13, 21, 34, 55], 21))`,
    cpp: `#include <iostream>
#include <vector>
#include <cmath>
using namespace std;

int jumpSearch(const vector<int>& a, int target) {
    int n = a.size(), step = sqrt(n), prev = 0;
    while (a[min(step, n) - 1] < target) {
        prev = step; step += sqrt(n);
        if (prev >= n) return -1;
    }
    for (int i = prev; i < min(step, n); i++)
        if (a[i] == target) return i;
    return -1;
}

int main() {
    cout << "Index: " << jumpSearch({0, 1, 2, 3, 5, 8, 13, 21, 34, 55}, 21) << "\\n";
    return 0;
}`,
    java: `public class Main {
    static int jumpSearch(int[] a, int target) {
        int n = a.length, step = (int)Math.sqrt(n), prev = 0;
        while (a[Math.min(step, n) - 1] < target) {
            prev = step; step += (int)Math.sqrt(n);
            if (prev >= n) return -1;
        }
        for (int i = prev; i < Math.min(step, n); i++)
            if (a[i] == target) return i;
        return -1;
    }
    public static void main(String[] args) {
        System.out.println("Index: " + jumpSearch(new int[]{0,1,2,3,5,8,13,21,34,55}, 21));
    }
}`,
  },

  'interpolation-search': {
    python: `def interpolation_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high and arr[low] <= target <= arr[high]:
        if low == high:
            return low if arr[low] == target else -1
        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])
        if arr[pos] == target: return pos
        if arr[pos] < target: low = pos + 1
        else: high = pos - 1
    return -1

if __name__ == "__main__":
    print("Index:", interpolation_search([10, 20, 30, 40, 50, 60, 70], 50))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int interpolationSearch(const vector<int>& a, int x) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi && x >= a[lo] && x <= a[hi]) {
        if (lo == hi) return a[lo] == x ? lo : -1;
        int pos = lo + ((double)(hi - lo) / (a[hi] - a[lo])) * (x - a[lo]);
        if (a[pos] == x) return pos;
        if (a[pos] < x) lo = pos + 1;
        else hi = pos - 1;
    }
    return -1;
}

int main() {
    cout << "Index: " << interpolationSearch({10, 20, 30, 40, 50, 60, 70}, 50) << "\\n";
    return 0;
}`,
    java: `public class Main {
    static int interpolationSearch(int[] a, int x) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi && x >= a[lo] && x <= a[hi]) {
            if (lo == hi) return a[lo] == x ? lo : -1;
            int pos = lo + ((x - a[lo]) * (hi - lo)) / (a[hi] - a[lo]);
            if (a[pos] == x) return pos;
            if (a[pos] < x) lo = pos + 1;
            else hi = pos - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        System.out.println("Index: " + interpolationSearch(new int[]{10,20,30,40,50,60,70}, 50));
    }
}`,
  },

  'exponential-search': {
    python: `def binary_search(arr, l, r, target):
    while l <= r:
        m = (l + r) // 2
        if arr[m] == target: return m
        if arr[m] < target: l = m + 1
        else: r = m - 1
    return -1

def exponential_search(arr, target):
    if arr[0] == target: return 0
    bound = 1
    while bound < len(arr) and arr[bound] <= target:
        bound *= 2
    return binary_search(arr, bound // 2, min(bound, len(arr) - 1), target)

if __name__ == "__main__":
    print("Index:", exponential_search([2, 3, 4, 10, 40, 55, 70], 40))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> a = {2, 3, 4, 10, 40, 55, 70};
    int target = 40, n = a.size();
    int b = 1;
    while (b < n && a[b] <= target) b *= 2;
    auto it = lower_bound(a.begin() + b / 2, a.begin() + min(b, n - 1) + 1, target);
    cout << "Index: " << (it != a.end() && *it == target ? it - a.begin() : -1) << "\\n";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {2, 3, 4, 10, 40, 55, 70};
        int target = 40, b = 1;
        while (b < a.length && a[b] <= target) b *= 2;
        int idx = Arrays.binarySearch(a, b / 2, Math.min(b, a.length), target);
        System.out.println("Index: " + idx);
    }
}`,
  },
};

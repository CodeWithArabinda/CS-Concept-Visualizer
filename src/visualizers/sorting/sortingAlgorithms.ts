export interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number;
  activeLine?: number;
  explanation: string;
  comparisons: number;
  swaps: number;
}

function snap(
  array: number[],
  comparing: number[],
  swapping: number[],
  sorted: Set<number>,
  explanation: string,
  comparisons: number,
  swaps: number,
  pivot?: number,
  activeLine?: number
): SortStep {
  return {
    array: [...array],
    comparing,
    swapping,
    sorted: Array.from(sorted),
    pivot,
    activeLine,
    explanation,
    comparisons,
    swaps,
  };
}

export function generateSortSteps(algoId: string, initial: number[]): SortStep[] {
  const arr = [...initial];
  const steps: SortStep[] = [];
  const sorted = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  steps.push(snap(arr, [], [], sorted, 'Initial unsorted array.', 0, 0));

  switch (algoId) {
    case 'bubble-sort': {
      const n = arr.length;
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
          comparisons++;
          steps.push(snap(arr, [j, j + 1], [], sorted, `Compare index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]}).`, comparisons, swaps, undefined, 6));
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swaps++;
            swapped = true;
            steps.push(snap(arr, [], [j, j + 1], sorted, `Swap ${arr[j + 1]} and ${arr[j]} since ${arr[j + 1]} > ${arr[j]}.`, comparisons, swaps, undefined, 7));
          }
        }
        sorted.add(n - 1 - i);
        if (!swapped) {
          steps.push(snap(arr, [], [], sorted, 'No swaps in this pass — array is already sorted (early exit)!', comparisons, swaps, undefined, 10));
          for (let k = 0; k < n - 1 - i; k++) sorted.add(k);
          break;
        }
      }
      sorted.add(0);
      break;
    }

    case 'selection-sort': {
      const n = arr.length;
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          comparisons++;
          steps.push(snap(arr, [minIdx, j], [], sorted, `Check if ${arr[j]} < current min ${arr[minIdx]}.`, comparisons, swaps, undefined, 6));
          if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          swaps++;
          steps.push(snap(arr, [], [i, minIdx], sorted, `Swap minimum ${arr[i]} into index ${i}.`, comparisons, swaps, undefined, 8));
        }
        sorted.add(i);
      }
      sorted.add(n - 1);
      break;
    }

    case 'insertion-sort': {
      const n = arr.length;
      sorted.add(0);
      for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        steps.push(snap(arr, [i], [], sorted, `Pick key ${key} at index ${i} to insert into sorted prefix.`, comparisons, swaps, undefined, 3));
        while (j >= 0 && arr[j] > key) {
          comparisons++;
          arr[j + 1] = arr[j];
          swaps++;
          steps.push(snap(arr, [j], [j, j + 1], sorted, `Shift ${arr[j]} right to index ${j + 1}.`, comparisons, swaps, undefined, 6));
          j--;
        }
        if (j >= 0) comparisons++;
        arr[j + 1] = key;
        sorted.add(i);
        steps.push(snap(arr, [], [j + 1], sorted, `Insert ${key} at index ${j + 1}.`, comparisons, swaps, undefined, 8));
      }
      break;
    }

    case 'merge-sort': {
      function merge(l: number, m: number, r: number) {
        const left = arr.slice(l, m + 1);
        const right = arr.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
          comparisons++;
          steps.push(snap(arr, [l + i, m + 1 + j], [], sorted, `Compare ${left[i]} and ${right[j]} during merge [${l}..${r}].`, comparisons, swaps));
          if (left[i] <= right[j]) {
            arr[k] = left[i++];
          } else {
            arr[k] = right[j++];
          }
          swaps++;
          steps.push(snap(arr, [], [k], sorted, `Place ${arr[k]} at index ${k}.`, comparisons, swaps));
          k++;
        }
        while (i < left.length) {
          arr[k] = left[i++];
          swaps++;
          steps.push(snap(arr, [], [k], sorted, `Copy remaining ${arr[k]} to index ${k}.`, comparisons, swaps));
          k++;
        }
        while (j < right.length) {
          arr[k] = right[j++];
          swaps++;
          steps.push(snap(arr, [], [k], sorted, `Copy remaining ${arr[k]} to index ${k}.`, comparisons, swaps));
          k++;
        }
        if (l === 0 && r === arr.length - 1) {
          for (let idx = l; idx <= r; idx++) sorted.add(idx);
        }
      }
      function sort(l: number, r: number) {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        sort(l, m);
        sort(m + 1, r);
        merge(l, m, r);
      }
      sort(0, arr.length - 1);
      break;
    }

    case 'quick-sort': {
      function partition(low: number, high: number): number {
        const pivotVal = arr[high];
        let i = low - 1;
        steps.push(snap(arr, [], [], sorted, `Choose pivot ${pivotVal} at index ${high}.`, comparisons, swaps, high));
        for (let j = low; j < high; j++) {
          comparisons++;
          steps.push(snap(arr, [j, high], [], sorted, `Compare ${arr[j]} with pivot ${pivotVal}.`, comparisons, swaps, high));
          if (arr[j] < pivotVal) {
            i++;
            if (i !== j) {
              [arr[i], arr[j]] = [arr[j], arr[i]];
              swaps++;
              steps.push(snap(arr, [], [i, j], sorted, `Swap ${arr[i]} and ${arr[j]}.`, comparisons, swaps, high));
            }
          }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        swaps++;
        sorted.add(i + 1);
        steps.push(snap(arr, [], [i + 1, high], sorted, `Place pivot ${pivotVal} at final index ${i + 1}.`, comparisons, swaps));
        return i + 1;
      }
      function qsort(low: number, high: number) {
        if (low < high) {
          const pi = partition(low, high);
          qsort(low, pi - 1);
          qsort(pi + 1, high);
        } else if (low === high) {
          sorted.add(low);
        }
      }
      qsort(0, arr.length - 1);
      break;
    }

    case 'heap-sort': {
      const n = arr.length;
      function heapify(size: number, i: number) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < size) {
          comparisons++;
          if (arr[l] > arr[largest]) largest = l;
        }
        if (r < size) {
          comparisons++;
          if (arr[r] > arr[largest]) largest = r;
        }
        if (largest !== i) {
          steps.push(snap(arr, [i, largest], [], sorted, `Heapify: ${arr[largest]} > parent ${arr[i]}.`, comparisons, swaps));
          [arr[i], arr[largest]] = [arr[largest], arr[i]];
          swaps++;
          steps.push(snap(arr, [], [i, largest], sorted, `Swap ${arr[i]} and ${arr[largest]}.`, comparisons, swaps));
          heapify(size, largest);
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
      for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        swaps++;
        sorted.add(i);
        steps.push(snap(arr, [], [0, i], sorted, `Extract max ${arr[i]} to sorted index ${i}.`, comparisons, swaps));
        heapify(i, 0);
      }
      sorted.add(0);
      break;
    }

    case 'counting-sort': {
      const maxVal = Math.max(...arr, 0);
      const count = new Array(maxVal + 1).fill(0);
      for (let i = 0; i < arr.length; i++) {
        count[arr[i]]++;
        steps.push(snap(arr, [i], [], sorted, `Count frequency of ${arr[i]} (count = ${count[arr[i]]}).`, comparisons, swaps));
      }
      let idx = 0;
      for (let v = 0; v <= maxVal; v++) {
        while (count[v] > 0) {
          arr[idx] = v;
          swaps++;
          sorted.add(idx);
          steps.push(snap(arr, [], [idx], sorted, `Write value ${v} at index ${idx}.`, comparisons, swaps));
          idx++;
          count[v]--;
        }
      }
      break;
    }

    case 'radix-sort': {
      const maxVal = Math.max(...arr, 0);
      for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
        const output = new Array(arr.length).fill(0);
        const count = new Array(10).fill(0);
        for (let i = 0; i < arr.length; i++) {
          const digit = Math.floor(arr[i] / exp) % 10;
          count[digit]++;
          steps.push(snap(arr, [i], [], sorted, `Bucket ${arr[i]} by digit ${digit} (place ${exp}).`, comparisons, swaps));
        }
        for (let i = 1; i < 10; i++) count[i] += count[i - 1];
        for (let i = arr.length - 1; i >= 0; i--) {
          const digit = Math.floor(arr[i] / exp) % 10;
          output[--count[digit]] = arr[i];
        }
        for (let i = 0; i < arr.length; i++) {
          arr[i] = output[i];
          swaps++;
          steps.push(snap(arr, [], [i], sorted, `Update index ${i} to ${arr[i]} after place-${exp} pass.`, comparisons, swaps));
        }
      }
      for (let i = 0; i < arr.length; i++) sorted.add(i);
      break;
    }

    case 'shell-sort': {
      const n = arr.length;
      for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        for (let i = gap; i < n; i++) {
          const temp = arr[i];
          let j = i;
          while (j >= gap) {
            comparisons++;
            steps.push(snap(arr, [j - gap, j], [], sorted, `Gap ${gap}: compare ${arr[j - gap]} and ${temp}.`, comparisons, swaps));
            if (arr[j - gap] > temp) {
              arr[j] = arr[j - gap];
              swaps++;
              steps.push(snap(arr, [], [j - gap, j], sorted, `Shift ${arr[j]} forward by gap ${gap}.`, comparisons, swaps));
              j -= gap;
            } else {
              break;
            }
          }
          arr[j] = temp;
        }
      }
      for (let i = 0; i < n; i++) sorted.add(i);
      break;
    }
  }

  for (let i = 0; i < arr.length; i++) sorted.add(i);
  steps.push(snap(arr, [], [], sorted, 'Sorting complete! Array is fully sorted.', comparisons, swaps));
  return steps;
}

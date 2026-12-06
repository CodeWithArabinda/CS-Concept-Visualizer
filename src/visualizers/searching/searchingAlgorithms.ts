export interface SearchStep {
  array: number[];
  low: number;
  high: number;
  current: number;
  foundIndex: number | null;
  visited: number[];
  comparisons: number;
  activeLine?: number;
  explanation: string;
}

export function generateSearchSteps(
  algoId: string,
  initial: number[],
  target: number
): SearchStep[] {
  const arr = algoId === 'linear-search' ? [...initial] : [...initial].sort((a, b) => a - b);
  const steps: SearchStep[] = [];
  const visited = new Set<number>();
  let comparisons = 0;

  const push = (
    low: number,
    high: number,
    current: number,
    foundIndex: number | null,
    explanation: string,
    activeLine?: number
  ) => {
    steps.push({
      array: arr,
      low,
      high,
      current,
      foundIndex,
      visited: Array.from(visited),
      comparisons,
      activeLine,
      explanation,
    });
  };

  push(0, arr.length - 1, -1, null, `Searching for target ${target}.`);

  if (algoId === 'linear-search') {
    for (let i = 0; i < arr.length; i++) {
      comparisons++;
      push(0, arr.length - 1, i, null, `Check index ${i}: value is ${arr[i]}.`, 3);
      if (arr[i] === target) {
        push(0, arr.length - 1, i, i, `Found ${target} at index ${i}!`, 4);
        return steps;
      }
      visited.add(i);
    }
    push(0, arr.length - 1, -1, null, `${target} not found in the array.`, 5);
    return steps;
  }

  if (algoId === 'binary-search') {
    let low = 0;
    let high = arr.length - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      comparisons++;
      push(low, high, mid, null, `Range [${low}..${high}]: check mid index ${mid} (${arr[mid]}).`, 4);
      if (arr[mid] === target) {
        push(low, high, mid, mid, `Found ${target} at index ${mid}!`, 6);
        return steps;
      }
      visited.add(mid);
      if (arr[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    push(low, high, -1, null, `${target} not found in the sorted array.`, 11);
    return steps;
  }

  if (algoId === 'jump-search') {
    const n = arr.length;
    const step = Math.max(1, Math.floor(Math.sqrt(n)));
    let prev = 0;
    let curr = step;

    while (prev < n && arr[Math.min(curr, n) - 1] < target) {
      const checkIdx = Math.min(curr, n) - 1;
      comparisons++;
      push(prev, n - 1, checkIdx, null, `Jump block [${prev}..${checkIdx}]: ${arr[checkIdx]} < ${target}, jump ahead by ${step}.`);
      visited.add(checkIdx);
      prev = curr;
      curr += step;
      if (prev >= n) {
        push(0, n - 1, -1, null, `${target} exceeds all elements.`);
        return steps;
      }
    }

    const end = Math.min(curr, n);
    for (let i = prev; i < end; i++) {
      comparisons++;
      push(prev, end - 1, i, null, `Linear scan in block [${prev}..${end - 1}]: check index ${i} (${arr[i]}).`);
      if (arr[i] === target) {
        push(prev, end - 1, i, i, `Found ${target} at index ${i}!`);
        return steps;
      }
      visited.add(i);
    }
    push(prev, end - 1, -1, null, `${target} not found.`);
    return steps;
  }

  if (algoId === 'interpolation-search') {
    let low = 0;
    let high = arr.length - 1;
    while (low <= high && target >= arr[low] && target <= arr[high]) {
      if (low === high) {
        comparisons++;
        push(low, high, low, arr[low] === target ? low : null, `Single element at ${low} (${arr[low]}).`);
        return steps;
      }
      const pos =
        low +
        Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));
      comparisons++;
      push(low, high, pos, null, `Interpolated probe index ${pos} (${arr[pos]}) in [${low}..${high}].`);
      if (arr[pos] === target) {
        push(low, high, pos, pos, `Found ${target} at index ${pos}!`);
        return steps;
      }
      visited.add(pos);
      if (arr[pos] < target) low = pos + 1;
      else high = pos - 1;
    }
    push(low, high, -1, null, `${target} not found.`);
    return steps;
  }

  // exponential-search
  if (arr[0] === target) {
    comparisons++;
    push(0, 0, 0, 0, `Found ${target} at index 0!`);
    return steps;
  }
  comparisons++;
  let bound = 1;
  while (bound < arr.length && arr[bound] <= target) {
    comparisons++;
    push(0, Math.min(bound, arr.length - 1), bound, null, `Exponential bound check at index ${bound} (${arr[bound]} <= ${target}).`);
    visited.add(bound);
    bound *= 2;
  }
  let low = Math.floor(bound / 2);
  let high = Math.min(bound, arr.length - 1);
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons++;
    push(low, high, mid, null, `Binary search in [${low}..${high}]: check mid ${mid} (${arr[mid]}).`);
    if (arr[mid] === target) {
      push(low, high, mid, mid, `Found ${target} at index ${mid}!`);
      return steps;
    }
    visited.add(mid);
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  push(low, high, -1, null, `${target} not found.`);
  return steps;
}

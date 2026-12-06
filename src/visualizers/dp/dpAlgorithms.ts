export interface DPStep {
  rows: string[];
  cols: string[];
  table: (number | string)[][];
  activeCell: [number, number] | null;
  highlightCells: [number, number][];
  answer: string;
  explanation: string;
}

export function generateDPSteps(algoId: string): DPStep[] {
  const steps: DPStep[] = [];

  if (algoId === 'fibonacci-dp') {
    const n = 9;
    const cols = Array.from({ length: n + 1 }, (_, i) => `F(${i})`);
    const dp: (number | string)[] = new Array(n + 1).fill('—');
    dp[0] = 0;
    dp[1] = 1;
    steps.push({
      rows: ['dp[i]'],
      cols,
      table: [[...dp]],
      activeCell: [0, 1],
      highlightCells: [[0, 0], [0, 1]],
      answer: 'F(9) = ?',
      explanation: 'Base cases: dp[0] = 0, dp[1] = 1.',
    });
    for (let i = 2; i <= n; i++) {
      dp[i] = Number(dp[i - 1]) + Number(dp[i - 2]);
      steps.push({
        rows: ['dp[i]'],
        cols,
        table: [[...dp]],
        activeCell: [0, i],
        highlightCells: [[0, i - 1], [0, i - 2]],
        answer: `F(${i}) = ${dp[i]}`,
        explanation: `dp[${i}] = dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]}.`,
      });
    }
    return steps;
  }

  if (algoId === 'coin-change') {
    const coins = [1, 3, 4];
    const amount = 8;
    const cols = Array.from({ length: amount + 1 }, (_, i) => String(i));
    const dp: (number | string)[] = new Array(amount + 1).fill('∞');
    dp[0] = 0;
    steps.push({
      rows: ['Min Coins'],
      cols,
      table: [[...dp]],
      activeCell: [0, 0],
      highlightCells: [],
      answer: `Coins: [${coins.join(', ')}]`,
      explanation: 'Base case: 0 coins needed to make amount 0.',
    });
    for (let a = 1; a <= amount; a++) {
      let best = Infinity;
      let usedCoin = -1;
      for (const c of coins) {
        if (a - c >= 0 && dp[a - c] !== '∞') {
          const cand = Number(dp[a - c]) + 1;
          if (cand < best) {
            best = cand;
            usedCoin = c;
          }
        }
      }
      dp[a] = best === Infinity ? '∞' : best;
      steps.push({
        rows: ['Min Coins'],
        cols,
        table: [[...dp]],
        activeCell: [0, a],
        highlightCells: usedCoin > 0 ? [[0, a - usedCoin]] : [],
        answer: `dp[${amount}] = ${dp[amount]}`,
        explanation: `Amount ${a}: take coin ${usedCoin} + dp[${a - usedCoin}] -> min ${dp[a]} coins.`,
      });
    }
    return steps;
  }

  if (algoId === 'lis') {
    const arr = [10, 9, 2, 5, 3, 7, 101, 18];
    const cols = arr.map((v) => String(v));
    const dp = new Array(arr.length).fill(1);
    steps.push({
      rows: ['LIS Len'],
      cols,
      table: [[...dp]],
      activeCell: null,
      highlightCells: [],
      answer: 'Max LIS = 1',
      explanation: 'Initialize every element with LIS length 1.',
    });
    for (let i = 1; i < arr.length; i++) {
      for (let j = 0; j < i; j++) {
        if (arr[j] < arr[i] && dp[j] + 1 > dp[i]) {
          dp[i] = dp[j] + 1;
          steps.push({
            rows: ['LIS Len'],
            cols,
            table: [[...dp]],
            activeCell: [0, i],
            highlightCells: [[0, j]],
            answer: `Max LIS = ${Math.max(...dp)}`,
            explanation: `${arr[j]} < ${arr[i]}: update dp[${i}] = dp[${j}] + 1 = ${dp[i]}.`,
          });
        }
      }
    }
    return steps;
  }

  if (algoId === 'knapsack') {
    const weights = [1, 3, 4, 5];
    const values = [1, 4, 5, 7];
    const W = 7;
    const rows = ['0', ...weights.map((w, i) => `i${i + 1}(w=${w},v=${values[i]})`)];
    const cols = Array.from({ length: W + 1 }, (_, w) => `w=${w}`);
    const dp: number[][] = Array.from({ length: weights.length + 1 }, () =>
      new Array(W + 1).fill(0)
    );
    steps.push({
      rows,
      cols,
      table: dp.map((r) => [...r]),
      activeCell: null,
      highlightCells: [],
      answer: 'Max Value = 0',
      explanation: '0/1 Knapsack (Capacity W=7): base row and column initialized to 0.',
    });
    for (let i = 1; i <= weights.length; i++) {
      for (let w = 1; w <= W; w++) {
        const wi = weights[i - 1];
        const vi = values[i - 1];
        if (wi <= w) {
          dp[i][w] = Math.max(dp[i - 1][w], vi + dp[i - 1][w - wi]);
        } else {
          dp[i][w] = dp[i - 1][w];
        }
        steps.push({
          rows,
          cols,
          table: dp.map((r) => [...r]),
          activeCell: [i, w],
          highlightCells: wi <= w ? [[i - 1, w], [i - 1, w - wi]] : [[i - 1, w]],
          answer: `Max Value = ${dp[weights.length][W]}`,
          explanation:
            wi <= w
              ? `Item ${i} (w=${wi}, v=${vi}) at cap ${w}: max(skip=${dp[i - 1][w]}, take=${vi + dp[i - 1][w - wi]}) = ${dp[i][w]}.`
              : `Item ${i} (w=${wi}) > cap ${w}: skip -> ${dp[i][w]}.`,
        });
      }
    }
    return steps;
  }

  if (algoId === 'lcs') {
    const s1 = 'AGGTAB';
    const s2 = 'GXTXAYB';
    const rows = ['∅', ...s1.split('')];
    const cols = ['∅', ...s2.split('')];
    const dp: number[][] = Array.from({ length: s1.length + 1 }, () =>
      new Array(s2.length + 1).fill(0)
    );
    steps.push({
      rows,
      cols,
      table: dp.map((r) => [...r]),
      activeCell: null,
      highlightCells: [],
      answer: 'LCS = ?',
      explanation: `Find LCS of "${s1}" and "${s2}".`,
    });
    for (let i = 1; i <= s1.length; i++) {
      for (let j = 1; j <= s2.length; j++) {
        if (s1[i - 1] === s2[j - 1]) {
          dp[i][j] = 1 + dp[i - 1][j - 1];
          steps.push({
            rows,
            cols,
            table: dp.map((r) => [...r]),
            activeCell: [i, j],
            highlightCells: [[i - 1, j - 1]],
            answer: `LCS Len = ${dp[s1.length][s2.length]}`,
            explanation: `Match '${s1[i - 1]}' == '${s2[j - 1]}': dp[${i}][${j}] = 1 + dp[${i - 1}][${j - 1}] = ${dp[i][j]}.`,
          });
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
          steps.push({
            rows,
            cols,
            table: dp.map((r) => [...r]),
            activeCell: [i, j],
            highlightCells: [[i - 1, j], [i, j - 1]],
            answer: `LCS Len = ${dp[s1.length][s2.length]}`,
            explanation: `'${s1[i - 1]}' != '${s2[j - 1]}': max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`,
          });
        }
      }
    }
    return steps;
  }

  if (algoId === 'edit-distance') {
    const s1 = 'HORSE';
    const s2 = 'ROS';
    const rows = ['∅', ...s1.split('')];
    const cols = ['∅', ...s2.split('')];
    const dp: number[][] = Array.from({ length: s1.length + 1 }, (_, i) =>
      Array.from({ length: s2.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    );
    steps.push({
      rows,
      cols,
      table: dp.map((r) => [...r]),
      activeCell: null,
      highlightCells: [],
      answer: 'Distance = ?',
      explanation: `Transform "${s1}" -> "${s2}". Base row/col initialized.`,
    });
    for (let i = 1; i <= s1.length; i++) {
      for (let j = 1; j <= s2.length; j++) {
        if (s1[i - 1] === s2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
          steps.push({
            rows,
            cols,
            table: dp.map((r) => [...r]),
            activeCell: [i, j],
            highlightCells: [[i - 1, j - 1]],
            answer: `Edit Distance = ${dp[s1.length][s2.length]}`,
            explanation: `'${s1[i - 1]}' == '${s2[j - 1]}': no op needed -> ${dp[i][j]}.`,
          });
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
          steps.push({
            rows,
            cols,
            table: dp.map((r) => [...r]),
            activeCell: [i, j],
            highlightCells: [[i - 1, j], [i, j - 1], [i - 1, j - 1]],
            answer: `Edit Distance = ${dp[s1.length][s2.length]}`,
            explanation: `'${s1[i - 1]}' != '${s2[j - 1]}': 1 + min(del, ins, rep) = ${dp[i][j]}.`,
          });
        }
      }
    }
    return steps;
  }

  // matrix-chain
  const dims = [10, 30, 5, 60];
  const n = dims.length - 1;
  const rows = Array.from({ length: n }, (_, i) => `M${i + 1}`);
  const cols = Array.from({ length: n }, (_, i) => `M${i + 1}`);
  const dp: (number | string)[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : '—'))
  );
  steps.push({
    rows,
    cols,
    table: dp.map((r) => [...r]),
    activeCell: null,
    highlightCells: [],
    answer: `Dims: [${dims.join('×')}]`,
    explanation: 'Matrix Chain Multiplication: diagonal = 0 cost for single matrices.',
  });
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      let best = Infinity;
      for (let k = i; k < j; k++) {
        const cost = Number(dp[i][k]) + Number(dp[k + 1][j]) + dims[i] * dims[k + 1] * dims[j + 1];
        if (cost < best) best = cost;
      }
      dp[i][j] = best;
      steps.push({
        rows,
        cols,
        table: dp.map((r) => [...r]),
        activeCell: [i, j],
        highlightCells: [],
        answer: `Min Cost = ${dp[0][n - 1]}`,
        explanation: `Chain M${i + 1}..M${j + 1}: minimum scalar multiplications = ${best}.`,
      });
    }
  }
  return steps;
}

import { DS_SNIPPETS } from './snippets/dsSnippets';
import { SORTING_SEARCHING_SNIPPETS } from './snippets/sortingSearchingSnippets';
import { GRAPH_DP_SNIPPETS } from './snippets/graphDpSnippets';
import { BACKTRACKING_OS_NET_SNIPPETS } from './snippets/backtrackingOsNetSnippets';

export type CodeLang = 'python' | 'cpp' | 'java';

export interface CodeBundle {
  python: string;
  cpp: string;
  java: string;
}

const SNIPPETS: Record<string, CodeBundle> = {
  ...DS_SNIPPETS,
  ...SORTING_SEARCHING_SNIPPETS,
  ...GRAPH_DP_SNIPPETS,
  ...BACKTRACKING_OS_NET_SNIPPETS,
};

export function getCodeSnippets(
  topicId: string,
  title: string,
  time: string,
  space: string
): CodeBundle {
  if (SNIPPETS[topicId]) return SNIPPETS[topicId];
  return {
    python: `# ${title} (Time: ${time}, Space: ${space})`,
    cpp: `// ${title} (Time: ${time}, Space: ${space})`,
    java: `// ${title} (Time: ${time}, Space: ${space})`,
  };
}

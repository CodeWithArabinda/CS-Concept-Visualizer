import { TopicMeta } from '../../data/topics';
import { LinearDSView } from './LinearDSView';
import { TreeDSView } from './TreeDSView';
import { GraphDSView } from './GraphDSView';

export default function DataStructuresVisualizer({ topic }: { topic: TopicMeta }) {
  if (
    topic.id === 'stack' ||
    topic.id === 'queue' ||
    topic.id === 'linked-list' ||
    topic.id === 'hash-table'
  ) {
    return <LinearDSView topic={topic} />;
  }

  if (
    topic.id === 'bst' ||
    topic.id === 'avl' ||
    topic.id === 'red-black' ||
    topic.id === 'heap' ||
    topic.id === 'trie'
  ) {
    return <TreeDSView topic={topic} />;
  }

  return <GraphDSView topic={topic} />;
}

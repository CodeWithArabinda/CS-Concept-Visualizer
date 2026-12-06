import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { getTopicById } from './data/topics';

const SortingVisualizer = lazy(() => import('./visualizers/sorting/SortingVisualizer'));
const SearchingVisualizer = lazy(() => import('./visualizers/searching/SearchingVisualizer'));
const DataStructuresVisualizer = lazy(
  () => import('./visualizers/data-structures/DataStructuresVisualizer')
);
const GraphVisualizer = lazy(() => import('./visualizers/graph/GraphVisualizer'));
const DPVisualizer = lazy(() => import('./visualizers/dp/DPVisualizer'));
const BacktrackingVisualizer = lazy(
  () => import('./visualizers/backtracking/BacktrackingVisualizer')
);
const OSVisualizer = lazy(() => import('./visualizers/os/OSVisualizer'));
const NetworksVisualizer = lazy(() => import('./visualizers/networks/NetworksVisualizer'));
const ComparePage = lazy(() => import('./pages/ComparePage'));

function VisualizerRoute() {
  const { category, id } = useParams<{ category: string; id: string }>();
  const topic = id ? getTopicById(id) : undefined;

  if (!topic || topic.category !== category) {
    return <Navigate to="/" replace />;
  }

  switch (topic.category) {
    case 'sorting':
      return <SortingVisualizer topic={topic} />;
    case 'searching':
      return <SearchingVisualizer topic={topic} />;
    case 'data-structures':
      return <DataStructuresVisualizer topic={topic} />;
    case 'graph':
      return <GraphVisualizer topic={topic} />;
    case 'dp':
      return <DPVisualizer topic={topic} />;
    case 'backtracking':
      return <BacktrackingVisualizer topic={topic} />;
    case 'os':
      return <OSVisualizer topic={topic} />;
    case 'networks':
      return <NetworksVisualizer topic={topic} />;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Suspense
              fallback={
                <div className="max-w-7xl mx-auto px-6 py-20 text-center text-sm font-medium text-slate-500">
                  Loading visualizer...
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/:category/:id" element={<VisualizerRoute />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <footer className="border-t border-slate-200/70 dark:border-slate-800/70 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            CS Concept Visualizer • Built with Vite, React &amp; Tailwind CSS • Ready for Vercel
          </footer>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThinkingMapProvider } from './context/ThinkingMapContext';
import { Layout } from './components/shared/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { NodeList } from './components/nodes/NodeList';
import { NodeDetail } from './components/nodes/NodeDetail';
import { NodeEditor } from './components/nodes/NodeEditor';
import { EdgeList } from './components/edges/EdgeList';
import { EdgeDetail } from './components/edges/EdgeDetail';
import { ValidationPanel } from './components/edges/ValidationPanel';
import { EventTimeline } from './components/events/EventTimeline';

function App() {
  return (
    <ThinkingMapProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/nodes" element={<NodeList />} />
            <Route path="/nodes/new" element={<NodeEditor />} />
            <Route path="/nodes/:id" element={<NodeDetail />} />
            <Route path="/nodes/:id/edit" element={<NodeEditor />} />
            <Route path="/edges" element={<EdgeList />} />
            <Route path="/edges/:id" element={<EdgeDetail />} />
            <Route path="/edges/validate" element={<ValidationPanel />} />
            <Route path="/events" element={<EventTimeline />} />
          </Routes>
        </Layout>
      </Router>
    </ThinkingMapProvider>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { AIChat } from './pages/AIChat';
import { AIDimensions } from './pages/AIDimensions';
import { DataMatching } from './pages/DataMatching';
import { ManualMapping } from './pages/ManualMapping';
import { Summary } from './pages/Summary';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chat" element={<AIChat />} />
        <Route path="/dimensions" element={<AIDimensions />} />
        <Route path="/matching" element={<DataMatching />} />
        <Route path="/manual-mapping" element={<ManualMapping />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </Router>
  );
}

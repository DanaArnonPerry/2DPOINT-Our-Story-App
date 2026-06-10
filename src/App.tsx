import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { WriterFlow } from './pages/WriterFlow';
import { AdminSettings } from './pages/AdminSettings';
import { FamilyTree } from './pages/FamilyTree';
import { ReaderView } from './pages/ReaderView';

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Navigate to="/write" replace />} />
        <Route path="/write" element={<WriterFlow />} />
        <Route path="/admin" element={<AdminSettings />} />
        <Route path="/tree" element={<FamilyTree />} />
        <Route path="/read" element={<ReaderView />} />
      </Routes>
    </BrowserRouter>
  );
}

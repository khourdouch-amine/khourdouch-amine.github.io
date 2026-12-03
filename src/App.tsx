import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import ResearchPapersPage from './pages/ResearchPapersPage'
import ResearchPaperDetailPage from './pages/ResearchPaperDetailPage'
import SymbolicQLearningDashboard from './components/dashboards/SymbolicQLearningDashboard'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="/research-paper-implementations" element={<ResearchPapersPage />} />
        <Route path="/research-paper-implementations/:slug" element={<ResearchPaperDetailPage />} />
        <Route path="/research/symbolic-q-learning" element={<SymbolicQLearningDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}

export default App

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import KVSPage from './pages/KVSPage'
import SubjectPage from './pages/SubjectPage'
import TestMePage from './pages/TestMePage'
import PracticeSetPage from './pages/PracticeSetPage'
import PreviousYearPage from './pages/PreviousYearPage'
import ResultPage from './pages/ResultPage'
import SubjectPYQPage from './pages/SubjectPYQPage'
import MixedPracticePage from './pages/MixedPracticePage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-mesh" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/crack-kvs" element={<KVSPage />} />
        <Route path="/crack-kvs/subject/:subjectId" element={<SubjectPage />} />
        <Route path="/crack-kvs/subject/:subjectId/pyq" element={<SubjectPYQPage />} />
        <Route path="/crack-kvs/subject/:subjectId/mixed" element={<MixedPracticePage />} />
        <Route path="/crack-kvs/test-me" element={<TestMePage />} />
        <Route path="/crack-kvs/practice/:subjectId/:setId" element={<PracticeSetPage />} />
        <Route path="/crack-kvs/previous-year" element={<PreviousYearPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  )
}

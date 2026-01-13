import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import LetterDetail from './pages/LetterDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LetterDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

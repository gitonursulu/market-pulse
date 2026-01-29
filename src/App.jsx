import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import CurrencyDetail from './pages/CurrencyDetail'
import Markets from './pages/Markets'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="markets" element={<Markets />} />
        <Route path="currency/:pair" element={<CurrencyDetail />} />
      </Route>
    </Routes>
  )
}

export default App

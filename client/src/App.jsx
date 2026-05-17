import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Layout    from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Products  from './pages/Products'
import Social    from './pages/Social'
import Traffic   from './pages/Traffic'
import Ads       from './pages/Ads'
import Pipeline  from './pages/Pipeline'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // memastikan DOM sudah siap sebelum render
    setReady(true)
  }, [])

  if (!ready) return null

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index           element={<Dashboard />} />
          <Route path="products" element={<Products  />} />
          <Route path="social"   element={<Social    />} />
          <Route path="traffic"  element={<Traffic   />} />
          <Route path="ads"      element={<Ads       />} />
          <Route path="pipeline" element={<Pipeline  />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
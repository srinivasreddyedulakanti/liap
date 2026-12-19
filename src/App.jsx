import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import FrameworkPage from './pages/FrameworkPage'
import ChaptersPage from './pages/ChaptersPage'
import AiSystemPage from './pages/AiSystemPage'
import ToolkitPage from './pages/ToolkitPage'
import AuthorPage from './pages/AuthorPage'

// Helper component that scrolls to hash target or top on route transition
function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative bg-cream min-h-screen text-navy-950 font-sans selection:bg-gold/25 selection:text-navy-950">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/framework" element={<FrameworkPage />} />
            <Route path="/chapters" element={<ChaptersPage />} />
            <Route path="/ai-system" element={<AiSystemPage />} />
            <Route path="/toolkit" element={<ToolkitPage />} />
            <Route path="/author" element={<AuthorPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

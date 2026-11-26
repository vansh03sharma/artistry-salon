import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgressBar from './components/ScrollProgressBar'
import { ModalProvider } from './context/ModalContext'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ModalProvider>
        {/* Smooth scroll-to-top on every route change */}
        <ScrollToTop />
        {/* Fixed 2px metallic gold scroll progress indicator */}
        <ScrollProgressBar />
        {/* overflow-x-clip blocks horizontal overflow while keeping position: sticky active for ScrollExpand */}
        <div className="min-h-screen bg-obsidian flex flex-col overflow-x-clip">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              {/* Catch-all: redirect unknown routes to home silently */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </ModalProvider>
    </BrowserRouter>
  )
}

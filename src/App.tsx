import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { SmoothScrollProvider, useSmoothScroll } from '@/lib/smooth-scroll'
import { ThemeProvider } from '@/lib/theme-context'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import FacilitiesPage from '@/pages/FacilitiesPage'
import GalleryPage from '@/pages/GalleryPage'
import HomePage from '@/pages/HomePage'
import ProgramsPage from '@/pages/ProgramsPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  const { scrollTo, refreshScroll } = useSmoothScroll()

  useEffect(() => {
    scrollTo(0, { immediate: true, force: true })
    const frameId = window.requestAnimationFrame(() => {
      refreshScroll()
    })
    return () => window.cancelAnimationFrame(frameId)
  }, [pathname, scrollTo, refreshScroll])

  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ThemeSwitcher />
        </BrowserRouter>
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}

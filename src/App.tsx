import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { SmoothScrollProvider, useSmoothScroll } from '@/lib/smooth-scroll'
import { ThemeProvider } from '@/lib/theme-context'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import EquipmentPage from '@/pages/EquipmentPage'
import FacilitiesPage from '@/pages/FacilitiesPage'
import FaqPage from '@/pages/FaqPage'
import GalleryPage from '@/pages/GalleryPage'
import HomePage from '@/pages/HomePage'
import PlansPage from '@/pages/PlansPage'
import PrivacyPage from '@/pages/PrivacyPage'
import ProgramsPage from '@/pages/ProgramsPage'
import TermsPage from '@/pages/TermsPage'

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
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/equipment" element={<EquipmentPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ThemeSwitcher />
        </BrowserRouter>
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}

import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { SmoothScrollProvider, useSmoothScroll } from '@/lib/smooth-scroll'
import { ThemeProvider } from '@/lib/theme-context'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import Equipment from '@/pages/Equipment/Equipment'
import EquipmentDetails from '@/pages/Equipment/EquipmentDetails'
import Facilities from '@/pages/Facilities/Facilities'
import FacilityDetails from '@/pages/Facilities/FacilityDetails'
import FaqPage from '@/pages/FaqPage'
import Gallery from '@/pages/Gallery/Gallery'
import HomePage from '@/pages/HomePage'
import NotFoundPage from '@/pages/NotFoundPage'
import PlanDetails from '@/pages/Plans/PlanDetails'
import Plans from '@/pages/Plans/Plans'
import PrivacyPage from '@/pages/PrivacyPage'
import ProgramDetails from '@/pages/Programs/ProgramDetails'
import Programs from '@/pages/Programs/Programs'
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
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/facilities/:slug" element={<FacilityDetails />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:slug" element={<ProgramDetails />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/plans/:slug" element={<PlanDetails />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/equipment/:slug" element={<EquipmentDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <ThemeSwitcher />
        </BrowserRouter>
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}

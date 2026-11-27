import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AdminLayout } from '@/admin/components/AdminLayout'
import EquipmentForm from '@/admin/forms/EquipmentForm'
import FacilityForm from '@/admin/forms/FacilityForm'
import GalleryForm from '@/admin/forms/GalleryForm'
import PlanForm from '@/admin/forms/PlanForm'
import ProgramForm from '@/admin/forms/ProgramForm'
import AdminLogin from '@/admin/pages/AdminLogin'
import AdminProfile from '@/admin/pages/AdminProfile'
import ContactManagement from '@/admin/pages/ContactManagement'
import Dashboard from '@/admin/pages/Dashboard'
import EquipmentManagement from '@/admin/pages/EquipmentManagement'
import FacilityManagement from '@/admin/pages/FacilityManagement'
import FAQManagement from '@/admin/pages/FAQManagement'
import GalleryManagement from '@/admin/pages/GalleryManagement'
import AdminNotFound from '@/admin/pages/NotFound'
import PlanManagement from '@/admin/pages/PlanManagement'
import ProgramManagement from '@/admin/pages/ProgramManagement'
import TestimonialManagement from '@/admin/pages/TestimonialManagement'
import TrainerManagement from '@/admin/pages/TrainerManagement'
import WebsiteSettings from '@/admin/pages/WebsiteSettings'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { SiteConfigProvider } from '@/lib/site-config-context'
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

function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')

  return (
    <SmoothScrollProvider enabled={!isAdmin}>
      <ScrollToTop />
      {children}
      <ThemeSwitcher />
    </SmoothScrollProvider>
  )
}

export default function App() {
  return (
    <SiteConfigProvider>
      <ThemeProvider>
        <BrowserRouter>
          <AppShell>
            <Routes>
              {/* Public Website Routes */}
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

              {/* Admin Authentication */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Protected Admin CMS Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="equipment" element={<EquipmentManagement />} />
                <Route path="equipment/create" element={<EquipmentForm />} />
                <Route path="equipment/edit/:id" element={<EquipmentForm />} />
                <Route path="plans" element={<PlanManagement />} />
                <Route path="plans/create" element={<PlanForm />} />
                <Route path="plans/edit/:id" element={<PlanForm />} />
                <Route path="programs" element={<ProgramManagement />} />
                <Route path="programs/create" element={<ProgramForm />} />
                <Route path="programs/edit/:id" element={<ProgramForm />} />
                <Route path="gallery" element={<GalleryManagement />} />
                <Route path="gallery/create" element={<GalleryForm />} />
                <Route path="gallery/edit/:id" element={<GalleryForm />} />
                <Route path="facilities" element={<FacilityManagement />} />
                <Route path="facilities/create" element={<FacilityForm />} />
                <Route path="facilities/edit/:id" element={<FacilityForm />} />
                <Route path="trainers" element={<TrainerManagement />} />
                <Route path="testimonials" element={<TestimonialManagement />} />
                <Route path="faq" element={<FAQManagement />} />
                <Route path="contact" element={<ContactManagement />} />
                <Route path="settings" element={<WebsiteSettings />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="*" element={<AdminNotFound />} />
              </Route>

              {/* Public 404 Fallback */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AppShell>
        </BrowserRouter>
      </ThemeProvider>
    </SiteConfigProvider>
  )
}

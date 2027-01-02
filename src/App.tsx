import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from '@/layout/RootLayout';
import { PageLoader } from '@/components/PageLoader';
import { useGoogleAnalytics } from '@/hooks/useGoogleAnalytics';

const HomePage = lazy(() => import('@/pages/HomePage'));
const WorkPage = lazy(() => import('@/pages/WorkPage'));
const WorkDetailPage = lazy(() => import('@/pages/WorkDetailPage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const BlogsPage = lazy(() => import('@/pages/BlogsPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage'));
const BlogDetailPage = lazy(() => import('@/pages/BlogDetailPage'));
const LegalPage = lazy(() => import('@/pages/LegalPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export default function App() {
  useGoogleAnalytics();
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="work/:slug" element={<WorkDetailPage />} />
          <Route path="projects" element={<Navigate to="/work" replace />} />
          <Route path="project/:id" element={<Navigate to="/work" replace />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="blogs" element={<BlogsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="service/:id" element={<ServiceDetailPage />} />
          <Route path="blog/:id" element={<BlogDetailPage />} />
          <Route path="terms" element={<LegalPage />} />
          <Route path="privacy" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

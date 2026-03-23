import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Eagerly-loaded homepage components (always needed on first visit)
import Hero from './components/Hero/Hero';
import Welcome from './components/Welcome/Welcome';
import MapSection from './components/MapSection/MapSection';
import TourPackages from './components/TourPackages/TourPackages';
import Journey from './components/Journey/Journey';
import Testimonials from './components/Testimonials/Testimonials';

// Lazily-loaded pages — each splits into its own JS chunk
const About = lazy(() => import('./pages/About'));
const Tours = lazy(() => import('./pages/Tours'));
const DestinationsPage = lazy(() => import('./pages/DestinationsPage'));
const ExperiencesPage = lazy(() => import('./pages/ExperiencesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const TripPlanner = lazy(() => import('./pages/TripPlanner'));

// Minimal loading fallback that matches the site's navy background
function PageLoader() {
  return (
    <div style={{
      minHeight: '100dvh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#071527'
    }}>
      <i className="fas fa-spinner fa-spin" style={{ fontSize: '1.8rem', color: '#0fb3aa', opacity: 0.7 }} />
    </div>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <MapSection />
      <TourPackages />
      <Journey />
      <Testimonials />
    </>
  );
}

function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Routes with Navbar + Footer */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Full-screen route — no Navbar or Footer */}
          <Route path="/trip-planner" element={<TripPlanner />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
    </ErrorBoundary>
  );
}


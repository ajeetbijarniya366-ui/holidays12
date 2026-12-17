import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import CabBooking from './pages/CabBooking';
import TourPackages from './pages/TourPackages';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Destinations from './pages/Destinations';
import GenericPage from './pages/GenericPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('srg-theme') || 'sunrise');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-ocean', 'theme-forest', 'theme-royal');
    if (theme !== 'sunrise') root.classList.add(`theme-${theme}`);
    localStorage.setItem('srg-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-white font-body text-slate-700">
      <ScrollToTop />
      <Navbar theme={theme} setTheme={setTheme} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/cab-booking" element={<CabBooking />} />
          <Route path="/one-way-cab" element={<CabBooking defaultType="One Way" />} />
          <Route path="/round-trip-cab" element={<CabBooking defaultType="Round Trip" />} />
          <Route path="/airport-transfer" element={<CabBooking defaultType="Airport Transfer" />} />
          <Route path="/local-rental" element={<CabBooking defaultType="Local Rental" />} />
          <Route path="/outstation-taxi" element={<CabBooking defaultType="Outstation" />} />
          <Route path="/tour-packages" element={<TourPackages />} />
          <Route path="/domestic-tours" element={<TourPackages />} />
          <Route path="/international-tours" element={<TourPackages international />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/services" element={<Services />} />
          <Route path="/wedding-transportation" element={<Services focus="wedding" />} />
          <Route path="/corporate-travel" element={<Services focus="corporate" />} />
          <Route path="/luxury-car-rental" element={<Services focus="luxury" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<GenericPage title="Frequently Asked Questions" subtitle="Everything you need to know before you travel with SRG Holidays." kind="faq" />} />
          <Route path="/privacy-policy" element={<GenericPage title="Privacy Policy" subtitle="How we handle your information with care and responsibility." kind="policy" />} />
          <Route path="/terms-conditions" element={<GenericPage title="Terms & Conditions" subtitle="Clear terms for a smooth booking experience." kind="terms" />} />
          <Route path="*" element={<GenericPage title="Page Not Found" subtitle="The page you are looking for has moved or doesn't exist." kind="notfound" />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <FloatingActions />
    </div>
  );
}

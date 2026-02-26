import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { About } from './pages/About';
import { Booking } from './pages/Booking';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/destinationer" element={<PageWrapper><Destinations /></PageWrapper>} />
        <Route path="/destinationer/:id" element={<PageWrapper><Destinations /></PageWrapper>} />
        <Route path="/om-oss" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/boka" element={<PageWrapper><Booking /></PageWrapper>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

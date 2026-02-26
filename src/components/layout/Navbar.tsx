import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/destinationer', label: 'Destinationer' },
  { to: '/om-oss', label: 'Om oss' },
  { to: '/boka', label: 'Boka resa' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const textColor = isScrolled ? 'text-snall-dark' : 'text-white';
  const bgClass = isScrolled ? 'bg-white shadow-lg' : 'bg-transparent';

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass}`}
        initial={false}
        animate={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)',
          boxShadow: isScrolled ? '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' : 'none',
        }}
        transition={{ duration: 0.25 }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link
            to="/"
            className="flex items-center font-serif text-xl font-bold tracking-tight transition-colors duration-200 hover:opacity-90 lg:text-2xl"
          >
            <span className={textColor}>Sn</span>
            <span className="text-snall-red">ä</span>
            <span className={textColor}>lltåget</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors duration-200 hover:text-snall-red ${textColor}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/boka"
              className="rounded-md bg-snall-red px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-snall-red-dark"
            >
              Boka nu
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Stäng meny' : 'Öppna meny'}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`flex p-2 transition-colors duration-200 lg:hidden ${textColor}`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-snall-dark lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-snall-dark-light p-8 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-6 pt-16">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium text-white transition-colors duration-200 hover:text-snall-red"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/boka"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 inline-flex w-fit rounded-md bg-snall-red px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-snall-red-dark"
                >
                  Boka nu
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

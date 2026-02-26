import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

const linjerLinks = [
  { label: 'Dagtåg Stockholm–Köpenhamn', to: '/destinationer' },
  { label: 'Nattåg till Berlin', to: '/destinationer' },
  { label: 'Nattåg till Åre', to: '/destinationer' },
  { label: 'Dagtåg till Oslo', to: '/destinationer' },
  { label: 'Nattåg till Österrike', to: '/destinationer' },
];

const omLinks = [
  { label: 'Om oss', to: '/om-oss' },
  { label: 'Allt om resan', to: '/om-oss' },
  { label: 'Krogen', to: '/om-oss' },
  { label: 'Jobba hos oss', to: '/om-oss' },
  { label: 'Kontakt', to: '/om-oss' },
];

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/snalltaget', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com/snalltaget', label: 'Facebook' },
  { icon: Linkedin, href: 'https://linkedin.com/company/snalltaget', label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="relative border-t-2 border-snall-red bg-snall-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block font-serif text-2xl font-bold text-white">
              Sn<span className="text-snall-red">ä</span>lltåget
            </Link>
            <p className="max-w-[260px] text-sm leading-relaxed text-gray-400">
              Det lilla tågbolaget med stora drömmar
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-500 text-gray-400 transition-colors duration-200 hover:border-snall-red hover:text-snall-red"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Linjer column */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Linjer</h3>
            <ul className="space-y-3">
              {linjerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 transition-colors duration-200 hover:text-snall-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Om Snälltåget column */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Om Snälltåget</h3>
            <ul className="space-y-3">
              {omLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 transition-colors duration-200 hover:text-snall-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter column */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">
              Håll dig uppdaterad
            </h3>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Din e-post"
                className="flex-1 rounded-md border border-gray-600 bg-snall-dark-light px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-snall-red focus:outline-none focus:ring-1 focus:ring-snall-red"
              />
              <button
                type="submit"
                className="rounded-md bg-snall-red px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-snall-red-dark"
              >
                Prenumerera
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 lg:flex-row lg:px-8">
          <p className="text-center text-sm text-gray-500 lg:text-left">
            © 2026 Snälltåget AB. Norra Vallgatan 34, 211 25 Malmö
          </p>
          <div className="flex gap-6">
            <Link
              to="/cookies"
              className="text-sm text-gray-500 transition-colors duration-200 hover:text-gray-300"
            >
              Cookies
            </Link>
            <Link
              to="/villkor"
              className="text-sm text-gray-500 transition-colors duration-200 hover:text-gray-300"
            >
              Villkor
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

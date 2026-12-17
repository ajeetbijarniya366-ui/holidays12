import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu, X, Phone, ChevronDown,
  Palette, ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND, navLinks } from '../data/siteData';

const themes = [
  { id: 'sunrise', label: 'Sunrise', color: '#f28c28' },
  { id: 'ocean', label: 'Ocean', color: '#22c1f1' },
  { id: 'forest', label: 'Forest', color: '#4ade80' },
  { id: 'royal', label: 'Royal', color: '#c084fc' },
];

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDrop, setActiveDrop] = useState(null);
  const [showThemes, setShowThemes] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome || open;

  // Close menu only when the page (route) changes
  useEffect(() => {
    setOpen(false);
    setActiveDrop(null);
    setShowThemes(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    setActiveDrop(null);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="container-shell pt-3">
        <nav className={`rounded-2xl transition-all duration-500 ${
          solid
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_14px_50px_-18px_rgba(20,20,20,0.25)] border border-slate-100'
            : 'bg-white/10 backdrop-blur-md border border-white/15'
        }`}>

          <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-3">

            {/* Logo (can shrink so the menu button never gets pushed off-screen) */}
            <Link to="/" onClick={closeMenu} className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 lg:flex-none">
              <div className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl ${
                solid ? 'bg-navy-900' : 'bg-white/15 border border-white/20'
              }`}>
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 17h14M6 17l2-6h8l2 6" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="8.5" cy="17" r="1.5" fill="currentColor" stroke="none"/>
                  <circle cx="15.5" cy="17" r="1.5" fill="currentColor" stroke="none"/>
                  <path d="M9 11V8.5c0-1.4 1.1-2.5 2.5-2.5h1c1.4 0 2.5 1.1 2.5 2.5V11" strokeLinecap="round"/>
                </svg>
              </div>

              <div className="leading-none min-w-0">
                <div className={`font-display text-lg sm:text-2xl font-bold truncate ${
                  solid ? 'text-navy-900' : 'text-white'
                }`}>
                  SRG <span className="text-gold-500">Holidays</span>
                </div>
                <div className={`mt-1 hidden min-[380px]:block truncate text-[8px] sm:text-[9px] uppercase tracking-wider ${
                  solid ? 'text-slate-500' : 'text-white/70'
                }`}>
                  Pvt. Ltd. · {BRAND.tagline}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setActiveDrop(link.label)}
                  onMouseLeave={() => setActiveDrop(null)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-2.5 text-[13px] font-semibold rounded-xl ${
                        solid
                          ? isActive ? 'text-gold-600 bg-gold-500/10' : 'text-navy-800 hover:text-gold-600'
                          : isActive ? 'text-gold-400 bg-white/10' : 'text-white/90 hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14}/>}
                  </NavLink>

                  {link.children && activeDrop === link.label && (
                    <div className="absolute top-full left-0 pt-3 w-60">
                      <div className="rounded-2xl bg-white border border-slate-100 p-2 shadow-xl">
                        {link.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="block rounded-xl px-4 py-3 text-sm text-slate-700 hover:bg-slate-100"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowThemes(!showThemes)}
                  className="h-10 w-10 flex items-center justify-center rounded-xl bg-sand text-navy-900"
                  aria-label="Change theme"
                >
                  <Palette size={18}/>
                </button>

                {showThemes && (
                  <div className="absolute right-0 top-full mt-3 w-44 bg-white rounded-xl p-3 shadow-xl">
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTheme(t.id);
                          setShowThemes(false);
                        }}
                        className="w-full flex items-center gap-3 p-2 text-sm text-slate-700"
                      >
                        <span className="h-5 w-5 rounded-full" style={{ background: t.color }}/>
                        {t.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a href={`tel:${BRAND.phoneTel}`} className={`px-3 py-2 text-sm font-semibold ${
                solid ? 'text-navy-900' : 'text-white'
              }`}>
                <Phone size={16} className="inline mr-2"/>Call
              </a>

              <Link to="/cab-booking" className="btn-primary !py-3 !px-5">
                Book a Cab <ArrowUpRight size={16}/>
              </Link>
            </div>

            {/* Mobile Buttons (always visible, never shrink) */}
            <div className="lg:hidden flex items-center gap-2 shrink-0">
              <a
                href={`tel:${BRAND.phoneTel}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-white"
                aria-label="Call"
              >
                <Phone size={18}/>
              </a>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-md ${
                  solid ? 'bg-navy-900 text-white' : 'bg-white text-navy-900'
                }`}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X size={23}/> : <Menu size={23}/>}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden overflow-hidden border-t border-slate-100"
              >
                <div className="bg-white px-4 py-4 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-b-2xl">

                  {/* Theme Selector */}
                  <div className="flex items-center gap-3 pb-4 mb-2 border-b border-slate-100">
                    <span className="text-xs font-semibold text-slate-500">
                      Theme:
                    </span>

                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        aria-label={t.label}
                        className={`h-6 w-6 rounded-full ${
                          theme === t.id ? 'ring-2 ring-gold-500 ring-offset-2' : ''
                        }`}
                        style={{ background: t.color }}
                      />
                    ))}
                  </div>

                  {/* All Navigation Links */}
                  <div className="space-y-1">
                    {navLinks.map((link) => (
                      <div key={link.label} className="border-b border-slate-100 last:border-0">

                        <div className="flex items-center justify-between">
                          <NavLink
                            to={link.to}
                            onClick={closeMenu}
                            className={({ isActive }) =>
                              `flex-1 py-3.5 text-sm font-semibold ${
                                isActive ? 'text-gold-600' : 'text-navy-900'
                              }`
                            }
                          >
                            {link.label}
                          </NavLink>

                          {link.children && (
                            <button
                              type="button"
                              onClick={() => setActiveDrop(
                                activeDrop === link.label ? null : link.label
                              )}
                              className="p-3 rounded-lg text-navy-900 hover:bg-sand"
                              aria-label={`Toggle ${link.label} submenu`}
                            >
                              <ChevronDown
                                size={18}
                                className={`transition-transform ${
                                  activeDrop === link.label ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          )}
                        </div>

                        {/* Dropdown Links */}
                        <AnimatePresence>
                          {link.children && activeDrop === link.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-4 pb-3 border-l-2 border-gold-500/30 ml-2 overflow-hidden"
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.to}
                                  to={child.to}
                                  onClick={closeMenu}
                                  className="block py-2.5 text-sm text-slate-600 hover:text-gold-600"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    ))}
                  </div>

                  {/* Mobile Action Buttons */}
                  <div className="pt-5 grid grid-cols-2 gap-3">
                    <Link
                      to="/cab-booking"
                      onClick={closeMenu}
                      className="btn-primary flex justify-center items-center !px-3"
                    >
                      Book a Cab
                    </Link>

                    <a
                      href={`tel:${BRAND.phoneTel}`}
                      className="btn-navy flex justify-center items-center gap-2 !px-3"
                    >
                      <Phone size={16}/> Call Now
                    </a>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </nav>
      </div>
    </header>
  );
}

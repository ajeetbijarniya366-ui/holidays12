import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, Palette, ArrowUpRight } from 'lucide-react';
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

  useEffect(() => { setOpen(false); setActiveDrop(null); setShowThemes(false); }, [location]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      <div className="container-shell pt-3">
        <nav className={`rounded-2xl transition-all duration-500 ${solid ? 'bg-white/95 backdrop-blur-xl shadow-[0_14px_50px_-18px_rgba(20,20,20,0.25)] border border-slate-100' : 'bg-white/10 backdrop-blur-md border border-white/15'}`}>
          <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3">
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition ${solid ? 'bg-navy-900' : 'bg-white/15 border border-white/20'}`}>
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 17h14M6 17l2-6h8l2 6" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="8.5" cy="17" r="1.5" fill="currentColor" stroke="none"/>
                  <circle cx="15.5" cy="17" r="1.5" fill="currentColor" stroke="none"/>
                  <path d="M9 11V8.5c0-1.4 1.1-2.5 2.5-2.5h1c1.4 0 2.5 1.1 2.5 2.5V11" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="leading-none">
                <div className={`font-display text-xl sm:text-[1.65rem] font-bold tracking-wide ${solid ? 'text-navy-900' : 'text-white'}`}>
                  SRG <span className="text-gold-500">Holidays</span>
                </div>
                <div className={`mt-1 text-[9px] uppercase tracking-[0.28em] ${solid ? 'text-slate-500' : 'text-white/70'}`}>Pvt. Ltd. ? {BRAND.tagline}</div>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.label} className="relative" onMouseEnter={() => setActiveDrop(link.label)} onMouseLeave={() => setActiveDrop(null)}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => `flex items-center gap-1 px-3.5 py-2.5 text-[13px] font-semibold transition rounded-xl ${solid
                      ? (isActive ? 'text-gold-600 bg-gold-500/10' : 'text-navy-800 hover:text-gold-600 hover:bg-sand')
                      : (isActive ? 'text-gold-400 bg-white/10' : 'text-white/90 hover:text-white hover:bg-white/10')}`}
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14} className={`transition ${activeDrop === link.label ? 'rotate-180' : ''}`} />}
                  </NavLink>
                  {link.children && (
                    <AnimatePresence>
                      {activeDrop === link.label && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.18 }}
                          className="absolute top-full left-0 mt-3 w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-soft">
                          <div className="absolute -top-2 left-6 h-4 w-4 rotate-45 bg-white border-l border-t border-slate-100" />
                          {link.children.map((c) => (
                            <Link key={c.to} to={c.to} className="relative block rounded-xl px-4 py-2.5 text-sm text-slate-700 hover:bg-sand hover:text-navy-900 transition">
                              {c.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-2.5">
              <div className="relative">
                <button onClick={() => setShowThemes((v) => !v)} className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition ${solid ? 'bg-sand text-navy-900 hover:bg-gold-500/15' : 'bg-white/10 text-white border border-white/15 hover:bg-white/20'}`} aria-label="Change theme" title="Change theme">
                  <Palette size={18} />
                </button>
                <AnimatePresence>
                  {showThemes && (
                    <motion.div initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.96 }} className="absolute right-0 top-full mt-3 w-44 rounded-2xl border border-slate-100 bg-white p-3 shadow-soft">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-2 px-1">Theme</p>
                      <div className="space-y-1">
                        {themes.map((t) => (
                          <button key={t.id} onClick={() => { setTheme(t.id); setShowThemes(false); }} className={`w-full flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition ${theme === t.id ? 'bg-sand text-navy-900 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
                            <span className="h-5 w-5 rounded-full border border-slate-200" style={{ background: t.color }} />
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <a href={`tel:${BRAND.phoneTel}`} className={`hidden xl:inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${solid ? 'text-navy-900 hover:bg-sand' : 'text-white hover:bg-white/10'}`}>
                <Phone size={16} className="text-gold-500" /> Call
              </a>
              <Link to="/cab-booking" className="btn-primary !py-3 !px-6">Book a Cab <ArrowUpRight size={16} /></Link>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <a href={`tel:${BRAND.phoneTel}`} className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-white shadow-sm" aria-label="Call"><Phone size={17} /></a>
              <button onClick={() => setOpen(!open)} className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${solid ? 'bg-navy-900 text-white' : 'bg-white/15 text-white border border-white/20 backdrop-blur'}`} aria-label="Toggle menu">
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden border-t border-slate-100/80">
                <div className="px-4 sm:px-5 py-5 space-y-1 max-h-[75vh] overflow-y-auto bg-white rounded-b-2xl">
                  <div className="flex items-center gap-2 pb-4 mb-2 border-b border-slate-100">
                    <span className="text-xs font-semibold text-slate-500 mr-1">Theme:</span>
                    {themes.map((t) => (
                      <button key={t.id} onClick={() => setTheme(t.id)} aria-label={t.label} className={`theme-swatch ${theme === t.id ? 'ring-2 ring-gold-500 scale-110' : ''}`} style={{ background: t.color }} />
                    ))}
                  </div>
                  {navLinks.map((link) => (
                    <div key={link.label}>
                      <div className="flex items-center justify-between">
                        <NavLink to={link.to} className={({ isActive }) => `block py-3 text-sm font-semibold ${isActive ? 'text-gold-600' : 'text-navy-900'}`}>{link.label}</NavLink>
                        {link.children && (
                          <button onClick={() => setActiveDrop(activeDrop === link.label ? null : link.label)} className="p-2 text-slate-500 rounded-lg hover:bg-sand">
                            <ChevronDown size={16} className={`transition ${activeDrop === link.label ? 'rotate-180' : ''}`} />
                          </button>
                        )}
                      </div>
                      {link.children && activeDrop === link.label && (
                        <div className="pl-4 pb-2 space-y-1 border-l-2 border-gold-500/20 ml-1">
                          {link.children.map((c) => <Link key={c.to} to={c.to} className="block py-2 text-sm text-slate-600 hover:text-gold-600">{c.label}</Link>)}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="pt-4 grid grid-cols-2 gap-3">
                    <Link to="/cab-booking" className="btn-primary w-full !px-4">Book a Cab</Link>
                    <a href={`tel:${BRAND.phoneTel}`} className="btn-navy w-full !px-4"><Phone size={16} />Call</a>
                  </div>
                  <p className="pt-3 text-xs text-slate-500 text-center">{BRAND.email}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
}

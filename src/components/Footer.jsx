import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, Send } from 'lucide-react';
import { BRAND, navLinks } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
      <div className="container-shell relative">
        {/* CTA band */}
        <div className="grid md:grid-cols-2 gap-6 items-center py-12 border-b border-white/10">
          <div>
            <p className="text-gold-400 font-semibold tracking-wide text-sm uppercase mb-2">Ready for your next journey?</p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">Let's plan something <span className="text-gold-400">beautiful.</span></h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">Get a Free Quote <ArrowUpRight size={16} /></a>
            <a href={`tel:${BRAND.phoneTel}`} className="btn-outline"><Phone size={16} /> Call Now</a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-500/30">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 17h14M6 17l2-6h8l2 6" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="8.5" cy="17" r="1.5" fill="currentColor" stroke="none"/>
                  <circle cx="15.5" cy="17" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
              </div>
              <div>
                <div className="font-display text-2xl font-bold">SRG <span className="text-gold-400">Holidays</span></div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-white/50">Pvt. Ltd.</div>
              </div>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              Premium cab services and thoughtfully planned tour packages across India. We make every journey comfortable, safe, and memorable.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61556314622484" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition"><svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H8v3h2.4v7h3.1z"/></svg></a>
              <a href="https://www.instagram.com/srg_holidays_pvt_ltd/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a>
              <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition"><Send size={17} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Cab Booking', to: '/cab-booking' },
                { label: 'Tour Packages', to: '/tour-packages' },
                { label: 'Destinations', to: '/destinations' },
                { label: 'Contact Us', to: '/contact' },
              ].map((l) => (
                <li key={l.to}><Link to={l.to} className="text-sm text-white/65 hover:text-gold-400 transition inline-flex items-center gap-2">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Our Services</h4>
            <ul className="space-y-3">
              {[
                { label: 'Outstation Taxi', to: '/outstation-taxi' },
                { label: 'Airport Transfer', to: '/airport-transfer' },
                { label: 'Local Cab Rental', to: '/local-rental' },
                { label: 'Wedding Transportation', to: '/wedding-transportation' },
                { label: 'Corporate Travel', to: '/corporate-travel' },
                { label: 'Luxury Car Rental', to: '/luxury-car-rental' },
              ].map((l) => (
                <li key={l.to}><Link to={l.to} className="text-sm text-white/65 hover:text-gold-400 transition">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-5">Get in Touch</h4>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${BRAND.phoneTel}`} className="flex items-start gap-3 text-sm text-white/70 hover:text-gold-400 transition">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-400"><Phone size={16} /></span>
                  <span><span className="block text-white/40 text-xs mb-0.5">Call Us 24/7</span>{BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex items-start gap-3 text-sm text-white/70 hover:text-gold-400 transition">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-400"><Mail size={16} /></span>
                  <span><span className="block text-white/40 text-xs mb-0.5">Email Us</span>{BRAND.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-400"><MapPin size={16} /></span>
                <span><span className="block text-white/40 text-xs mb-0.5">Location</span>{BRAND.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/45">
          <p>© {new Date().getFullYear()} {BRAND.legal}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-gold-400 transition">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-gold-400 transition">Terms & Conditions</Link>
            <Link to="/faq" className="hover:text-gold-400 transition">FAQs</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

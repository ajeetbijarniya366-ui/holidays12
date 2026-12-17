import { Phone, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-600/30 transition hover:scale-105">
        <MessageCircle size={24} />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100">WhatsApp Us</span>
      </a>
      <a href={`tel:${BRAND.phoneTel}`} aria-label="Call now"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/30 transition hover:scale-105">
        <Phone size={22} />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100">Call Now</span>
      </a>
    </div>
  );
}

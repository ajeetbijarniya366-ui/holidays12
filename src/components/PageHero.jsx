import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({ eyebrow, title, highlight, description, image, breadcrumbs = [] }) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-navy-950">
      <div className="absolute inset-0">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/40" />
      </div>
      <div className="relative container-shell">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          {breadcrumbs.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-white/60 mb-6">
              <Link to="/" className="hover:text-gold-400 transition">Home</Link>
              {breadcrumbs.map((b) => (
                <span key={b.label} className="flex items-center gap-2">
                  <ChevronRight size={14} />
                  {b.to ? <Link to={b.to} className="hover:text-gold-400 transition">{b.label}</Link> : <span className="text-white/85">{b.label}</span>}
                </span>
              ))}
            </div>
          )}
          {eyebrow && <span className="section-kicker !text-gold-400 mb-4"><span className="inline-block h-px w-8 bg-gold-400" />{eyebrow}</span>}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl">
            {title} {highlight && <span className="text-gold-400">{highlight}</span>}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">{description}</p>}
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 20C1200 55 960 65 720 55C480 45 240 25 0 0L0 60Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}

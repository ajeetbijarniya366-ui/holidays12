import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Star, ArrowRight, Search, Sparkles } from "lucide-react";
import PageHero from "../components/PageHero";
import { packages, BRAND } from "../data/siteData";

export default function TourPackages({ international = false }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const term = q.toLowerCase().trim();
    if (!term) return packages;
    return packages.filter((p) => [p.title, p.location, p.duration, p.tag].join(" ").toLowerCase().includes(term));
  }, [q]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero
        eyebrow={international ? "International Tours" : "Tour Packages"}
        title={international ? "International trips," : "Handpicked tours,"}
        highlight={international ? "crafted for you." : "unforgettable memories."}
        description={international ? "Planning a trip abroad? Share your dream destination and our team will craft a custom international package with the same SRG care." : "Explore curated domestic tour packages across India — from royal Rajasthan to serene Himalayas and spiritual circuits."}
        image={international ? "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" : "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2070&auto=format&fit=crop"}
        breadcrumbs={[{ label: "Tour Packages", to: "/tour-packages" }, ...(international ? [{ label: "International Tours" }] : [])]}
      />

      {international && (
        <section className="py-16 bg-white">
          <div className="container-shell">
            <div className="rounded-3xl bg-sand border border-amber-100 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/10 px-4 py-2 text-sm font-semibold text-gold-700 mb-4"><Sparkles size={16} /> Custom International Packages</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">Your international holiday, planned personally.</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">We are expanding our international offerings. Tell us your destination, dates and budget — our team will build a tailored itinerary with flights, stays, transfers and experiences.</p>
              </div>
              <a href={BRAND.whatsapp + "?text=" + encodeURIComponent("Hello SRG Holidays, I want to plan an international tour package.")} target="_blank" rel="noreferrer" className="btn-primary shrink-0">Plan My Trip <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />{international ? "Popular Domestic Picks" : "Explore Packages"}</span>
              <h2 className="section-title mt-4">{international ? "Meanwhile, explore India" : "Find your perfect getaway"}</h2>
            </div>
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destination or package..." className="input-premium pl-11" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filtered.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="group rounded-3xl bg-white text-navy-900 overflow-hidden shadow-sm border border-slate-100 hover:shadow-soft hover:-translate-y-1 transition-all duration-500">
                <div className="relative h-56 overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4"><span className="rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-navy-900 shadow">{p.tag}</span></div>
                  <div className="absolute bottom-4 left-4 rounded-full bg-navy-950/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-white flex items-center gap-1.5">
                    <Clock size={13} className="text-gold-400" /> {p.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 text-gold-500 mb-2">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-semibold text-navy-900">{p.rating}</span>
                    <span className="text-xs text-slate-500">({p.reviews} reviews)</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 leading-tight mb-1">{p.title}</h3>
                  <p className="text-sm text-slate-500 flex items-center gap-1.5 mb-4"><MapPin size={14} className="text-gold-600" />{p.location}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.highlights.map((h) => <span key={h} className="text-[11px] bg-sand text-slate-600 px-2.5 py-1 rounded-full">{h}</span>)}
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-500 block">Starting from</span>
                      <span className="text-xl font-bold text-navy-900">{p.price}</span>
                    </div>
                    <a href={BRAND.whatsapp.split("?")[0] + "?text=" + encodeURIComponent("Hello SRG Holidays, I want details for " + p.title + " (" + p.duration + ").")} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-gold-500 hover:text-navy-950 transition">
                      Enquire <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-500">
              <p className="text-lg font-medium text-navy-900 mb-2">No packages found for "{q}"</p>
              <p>Try another destination or <a href={BRAND.whatsapp} className="text-gold-600 font-semibold underline">ask us for a custom package</a>.</p>
            </div>
          )}
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container-shell">
          <div className="rounded-[2rem] bg-navy-900 p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-gold-400 font-semibold text-sm uppercase tracking-[0.2em] mb-2">Custom Tour Planning</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Don't see your destination?</h2>
              <p className="mt-3 text-white/70 max-w-xl">We create personalized itineraries for any destination in India. Share your plan and we'll handle the rest.</p>
            </div>
            <a href={BRAND.whatsapp + "?text=" + encodeURIComponent("Hello SRG Holidays, I want a custom tour package. Please help me plan my trip.")} target="_blank" rel="noreferrer" className="btn-primary shrink-0">Get Custom Quote <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

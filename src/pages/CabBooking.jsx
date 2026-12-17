import { motion } from "framer-motion";
import { Phone, CheckCircle2, MapPin, Clock, Shield } from "lucide-react";
import BookingWidget from "../components/BookingWidget";
import PageHero from "../components/PageHero";
import { BRAND } from "../data/siteData";

export default function CabBooking({ defaultType = "One Way" }) {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero
        eyebrow="Book a Cab"
        title="Reliable cabs,"
        highlight="wherever you go."
        description="Book one-way, round trip, airport transfer or local rentals with SRG Holidays. Clean cars, verified drivers and transparent pricing."
        image="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
        breadcrumbs={[{ label: "Cab Booking" }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-shell grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3">
            <BookingWidget defaultType={defaultType} />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl bg-navy-900 text-white p-7">
              <p className="text-gold-400 text-sm font-semibold uppercase tracking-wider mb-2">Need help?</p>
              <h3 className="font-display text-3xl font-bold mb-3">Book on call in minutes</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">Share your route and travel date. Our team will suggest the right car and best fare.</p>
              <a href={"tel:" + BRAND.phoneTel} className="btn-primary w-full"><Phone size={16} /> {BRAND.phone}</a>
              <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="mt-3 btn-outline w-full">WhatsApp Booking</a>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-sand/50 p-7">
              <h4 className="font-display text-2xl font-bold text-navy-900 mb-5">Why book with SRG</h4>
              <ul className="space-y-4">
                {[
                  { icon: Shield, text: "Verified drivers & safe vehicles" },
                  { icon: Clock, text: "On-time pickup, every time" },
                  { icon: CheckCircle2, text: "Transparent pricing, no surprises" },
                  { icon: MapPin, text: "Pan-India outstation coverage" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><item.icon size={17} /></span>
                    <span className="pt-2">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container-shell">
          <div className="rounded-3xl border border-slate-100 p-8 sm:p-10 bg-gradient-to-br from-sand to-white">
            <div className="max-w-3xl">
              <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />Popular Routes</span>
              <h2 className="section-title mt-4">Book cabs for top routes</h2>
              <p className="section-sub">Frequently booked routes by our customers. Call us for custom routes and best pricing.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Jaipur to Delhi", "Jaipur to Agra", "Jaipur to Udaipur", "Delhi to Jaipur", "Jaipur to Jodhpur", "Jaipur to Haridwar", "Udaipur to Jodhpur", "Jaipur Airport Pickup", "Delhi Airport to Jaipur", "Jaipur to Khatu Shyam"].map((r) => (
                <a key={r} href={BRAND.whatsapp.split("?")[0] + "?text=" + encodeURIComponent("Hello SRG Holidays, I want a cab for " + r)} target="_blank" rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm text-slate-700 hover:border-gold-500 hover:text-gold-700 hover:shadow-sm transition">
                  {r}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}


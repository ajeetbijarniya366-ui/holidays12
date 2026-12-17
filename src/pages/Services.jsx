import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Route, Plane, Clock, Crown, Briefcase, MapPin, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { BRAND } from "../data/siteData";

const allServices = [
  { icon: Route, title: "Outstation Cabs", desc: "Comfortable one-way and round-trip outstation taxis across India with professional drivers and transparent fares.", to: "/outstation-taxi", points: ["One-way & round trip", "Multiple car options", "Experienced drivers"] },
  { icon: Plane, title: "Airport Transfers", desc: "On-time airport pickups and drops with flight-aware coordination. Start and end your journey stress-free.", to: "/airport-transfer", points: ["24/7 availability", "On-time pickup", "All major airports"] },
  { icon: Clock, title: "Local Car Rental", desc: "Flexible hourly local rentals for city sightseeing, business meetings, shopping and personal errands.", to: "/local-rental", points: ["Hourly packages", "City sightseeing", "Flexible plans"] },
  { icon: MapPin, title: "Tour Packages", desc: "Curated domestic tour packages with comfortable travel, planned itineraries and trusted support.", to: "/tour-packages", points: ["Custom itineraries", "Family & group tours", "Pan-India destinations"] },
  { icon: Crown, title: "Wedding Transportation", desc: "Make grand entries with premium decorated cars and professional chauffeurs for weddings and special events.", to: "/wedding-transportation", points: ["Luxury fleet", "Decor options", "Professional chauffeurs"] },
  { icon: Briefcase, title: "Corporate Travel", desc: "Reliable transport for employees, guests and events with punctual service and professional billing support.", to: "/corporate-travel", points: ["Employee transport", "Event logistics", "GST-ready billing"] },
];

export default function Services({ focus }) {
  const focusMap = {
    wedding: { eyebrow: "Wedding Transportation", title: "Arrive in style on", highlight: "your big day.", desc: "Premium wedding cars, decorated vehicles and professional chauffeurs for baraat, bride/groom entry and guest transport.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop" },
    corporate: { eyebrow: "Corporate Travel", title: "Professional transport for", highlight: "modern businesses.", desc: "Reliable employee pickups, client transfers and event transportation with punctual service and clean vehicles.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2072&auto=format&fit=crop" },
    luxury: { eyebrow: "Luxury Car Rental", title: "Luxury travel,", highlight: "redefined.", desc: "Premium and luxury cars for VIP travel, weddings, corporate events and special occasions across India.", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop" },
  };
  const f = focusMap[focus];

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero
        eyebrow={f ? f.eyebrow : "Our Services"}
        title={f ? f.title : "Travel services built around"}
        highlight={f ? f.highlight : "your comfort."}
        description={f ? f.desc : "From airport transfers to outstation cabs, tours, weddings and corporate travel — SRG Holidays delivers reliable service across India."}
        image={f ? f.image : "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"}
        breadcrumbs={focus ? [{ label: "Services", to: "/services" }, { label: f.eyebrow }] : [{ label: "Services" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-shell">
          <div className="max-w-2xl mb-12">
            <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />What We Offer</span>
            <h2 className="section-title mt-4">One trusted partner for <span className="text-gold-500">every journey.</span></h2>
            <p className="section-sub">Choose the service you need — our team will handle the rest with care and professionalism.</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {allServices.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-600 mb-5"><s.icon size={24} /></div>
                <h3 className="font-display text-2xl font-bold text-navy-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{s.desc}</p>
                <ul className="space-y-2 mb-6">
                  {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 size={15} className="text-gold-600 shrink-0" />{p}</li>)}
                </ul>
                <Link to={s.to} className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition">
                  Explore <ArrowRight size={15} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container-shell">
          <div className="rounded-[2rem] bg-sand border border-amber-100 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-gold-700 font-semibold text-sm uppercase tracking-[0.2em] mb-2">Need a custom plan?</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">Tell us what you need.</h2>
              <p className="mt-3 text-slate-600 max-w-xl">We'll recommend the right vehicle, route and package for your trip.</p>
            </div>
            <div className="flex gap-4 flex-wrap">
              <Link to="/contact" className="btn-primary">Get a Quote <ArrowRight size={16} /></Link>
              <a href={"tel:" + BRAND.phoneTel} className="btn-navy"><Phone size={16} /> Call Us</a>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

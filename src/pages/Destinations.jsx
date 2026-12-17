import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { destinations, BRAND } from "../data/siteData";

const extraDestinations = [
  { name: "Agra", state: "Uttar Pradesh", image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop", tagline: "City of Taj" },
  { name: "Rishikesh", state: "Uttarakhand", image: "https://images.unsplash.com/photo-1609766418204-94aae0ecf4e5?q=80&w=1200&auto=format&fit=crop", tagline: "Yoga Capital" },
  { name: "Jaisalmer", state: "Rajasthan", image: "https://images.unsplash.com/photo-1600954700722-b9a768fc72cc?q=80&w=1200&auto=format&fit=crop", tagline: "The Golden City" },
];

const all = [...destinations, ...extraDestinations];

export default function Destinations() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero
        eyebrow="Popular Destinations"
        title="Discover India,"
        highlight="one journey at a time."
        description="From royal forts to mountain valleys and sacred cities — explore the destinations our travellers love most."
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
        breadcrumbs={[{ label: "Destinations" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-shell">
          <div className="max-w-2xl mb-12">
            <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />Explore by Destination</span>
            <h2 className="section-title mt-4">Where do you want to <span className="text-gold-500">go?</span></h2>
            <p className="section-sub">We provide cab services and tour packages to all major destinations across India. Pick a place and let’s plan your trip.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {all.map((d, i) => (
              <motion.div key={d.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <div className="group relative block h-[380px] rounded-3xl overflow-hidden shadow-sm">
                  <img src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                  <div className="absolute inset-0 p-7 flex flex-col justify-end">
                    <p className="text-gold-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">{d.state}</p>
                    <h3 className="font-display text-3xl font-bold text-white">{d.name}</h3>
                    <p className="text-white/70 mt-1">{d.tagline}</p>
                    <div className="mt-5 flex items-center gap-3">
                      <a href={BRAND.whatsapp.split("?")[0] + "?text=" + encodeURIComponent("Hello SRG Holidays, I want to plan a trip to " + d.name + ".")} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition">
                        Plan Trip <ArrowRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container-shell">
          <div className="rounded-[2rem] bg-sand border border-amber-100 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-gold-700 font-semibold text-sm uppercase tracking-[0.2em] mb-2">Custom Destination</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">Don't see your destination?</h2>
              <p className="mt-3 text-slate-600 max-w-xl">We cover 100+ destinations across India. Tell us where you want to go and we'll arrange the perfect ride or tour.</p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">Enquire Now <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

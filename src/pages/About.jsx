import { motion } from "framer-motion";
import { Phone, CheckCircle2, MapPin, Users, Award, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { BRAND, stats, whyChoose } from "../data/siteData";
import { Shield, BadgeCheck, Headphones, Clock3 } from "lucide-react";

const iconMap = { shield: Shield, badge: BadgeCheck, headset: Headphones, clock3: Clock3 };

export default function About() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero
        eyebrow="About SRG Holidays"
        title="A travel partner you can"
        highlight="trust."
        description="SRG Holidays Pvt. Ltd. is a Jaipur-based travel company offering premium cab services, tour packages and reliable transport solutions across India."
        image="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1974&auto=format&fit=crop"
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />Our Story</span>
            <h2 className="section-title mt-4">Making every Indian journey <span className="text-gold-500">comfortable & memorable.</span></h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              SRG Holidays Pvt. Ltd. was built on a simple promise: travel should feel easy, safe and enjoyable. From local city rides to outstation trips, airport transfers, family tours and wedding transportation, we bring the same level of care to every booking.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Based in Jaipur and serving travellers across India, we combine local route knowledge, verified drivers, clean vehicles and responsive support to deliver a premium travel experience at honest prices.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: "Customer-first service" },
                { icon: MapPin, label: "Pan-India coverage" },
                { icon: Award, label: "Quality vehicles" },
                { icon: Heart, label: "Trusted by families" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-sand p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><item.icon size={18} /></span>
                  <span className="text-sm font-semibold text-navy-900">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative">
            <div className="rounded-[2rem] overflow-hidden shadow-soft">
              <img src="https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop" alt="Jaipur travel" className="w-full h-[500px] object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 bg-navy-900 text-white rounded-2xl p-6 shadow-lg">
              <p className="font-display text-4xl font-bold text-gold-400">50K+</p>
              <p className="text-white/75 text-sm mt-1">Happy travellers served</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-sand/60 border-y border-slate-100">
        <div className="container-shell grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-navy-900">{s.value}{statSuffix(s.suffix)}</div>
              <p className="mt-2 text-sm text-slate-600 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-shell">
          <div className="max-w-2xl mb-12">
            <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />Why Choose SRG</span>
            <h2 className="section-title mt-4">Built on trust, driven by <span className="text-gold-500">service.</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item) => {
              const Icon = iconMap[item.icon] || Shield;
              return (
                <div key={item.title} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm hover:shadow-soft transition">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-600 mb-5 h-12 w-12"><Icon size={22} /></div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container-shell">
          <div className="rounded-[2rem] bg-navy-900 p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-gold-400 font-semibold text-sm uppercase tracking-[0.2em] mb-2">Let's travel together</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Planning a trip? We're here to help.</h2>
              <p className="mt-3 text-white/70">Call us anytime for bookings, custom packages, or travel advice.</p>
            </div>
            <div className="flex gap-4 flex-wrap">
              <Link to="/contact" className="btn-primary">Contact Us</Link>
              <a href={"tel:" + BRAND.phoneTel} className="btn-outline"><Phone size={16} /> {BRAND.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

function statSuffix(suffix) {
  return <span className="text-gold-500">{suffix}</span>;
}

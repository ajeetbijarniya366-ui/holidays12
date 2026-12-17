import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Shield, BadgeCheck, Headphones, Clock3, MapPin, Phone, ChevronRight, Quote, ChevronDown, CheckCircle2, Route, Plane, Clock, Crown, Briefcase, Users, Sparkles, Navigation, CarFront, Mail } from "lucide-react";
import BookingWidget from "../components/BookingWidget";
import { BRAND, heroSlides, stats, services, fleet, destinations, packages, testimonials, faqs, whyChoose } from "../data/siteData";

const iconMap = { route: Route, plane: Plane, map: MapPin, clock: Clock, crown: Crown, briefcase: Briefcase, shield: Shield, badge: BadgeCheck, headset: Headphones, clock3: Clock3 };

function useCounter(target, decimals, active) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(target * ease);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, decimals]);
  return decimals ? val.toFixed(decimals) : Math.floor(val);
}

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
};

function SectionHeading({ eyebrow, title, highlight, sub, center, light }) {
  return (
    <div className={center ? "text-center mx-auto max-w-3xl" : "max-w-2xl"}>
      <span className={"section-kicker " + (light ? "!text-gold-400" : "") }>
        <span className={"inline-block h-px w-8 " + (light ? "bg-gold-400" : "bg-gold-500")} />
        {eyebrow}
      </span>
      <h2 className={"section-title mt-4 " + (light ? "!text-white" : "") }>
        {title} {highlight && <span className="text-gold-500">{highlight}</span>}
      </h2>
      {sub && <p className={"section-sub " + (center ? "mx-auto " : "") + (light ? "!text-white/75" : "")}>{sub}</p>}
    </div>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5200);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-page overflow-x-hidden">
      <Hero slide={slide} setSlide={setSlide} />
      <BookingBand />
      <TrustStats />
      <SignatureStrip />
      <ServicesSection />
      <FeaturedFleet />
      <DestinationsSection />
      <PackagesSection />
      <WhyChooseSection />
      <ExperienceBanner />
      <TestimonialsSection />
      <FaqSection />
      <FinalCta />
    </motion.main>
  );
}

function Hero({ slide, setSlide }) {
  const s = heroSlides[slide];
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-navy-950">
      <AnimatePresence mode="wait">
        <motion.div key={slide} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0">
          <div className="absolute inset-0 kenburns">
            <img src={s.image} alt={s.title} className="h-full w-full object-cover pan-slow" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/62 to-navy-950/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-navy-950/25" />
        </motion.div>
      </AnimatePresence>

      {/* ambient animated elements */}
      <motion.div className="absolute top-28 right-[8%] hidden lg:block" animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-5 py-4 text-white shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-white shadow-glow"><Navigation size={18} /></div>
            <div>
              <p className="text-[11px] text-white/65 uppercase tracking-wider">Plan your escape</p>
              <p className="font-semibold">Happy Journeys, Made Easy</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div className="absolute bottom-40 right-[6%] hidden xl:block" animate={{ y: [0, 12, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}>
        <div className="rounded-2xl bg-white shadow-2xl px-5 py-4 w-60 border border-white/60">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex -space-x-2">
              {["A","R","S"].map((l,i)=><span key={i} className="h-7 w-7 rounded-full bg-navy-900 text-gold-400 text-[10px] font-bold flex items-center justify-center border-2 border-white">{l}</span>)}
            </div>
            <div className="flex text-gold-500">{[...Array(5)].map((_,i)=><Star key={i} size={11} fill="currentColor" />)}</div>
          </div>
          <p className="text-xs text-slate-600"><span className="font-semibold text-navy-900">50,000+</span> happy travelers trust SRG Holidays</p>
        </div>
      </motion.div>

      <motion.div className="absolute top-1/3 left-[52%] hidden xl:block" animate={{ y: [0, -10, 0], x: [0, 6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        <div className="rounded-2xl bg-navy-900/45 backdrop-blur-md border border-white/10 px-4 py-3 text-white">
          <div className="flex items-center gap-2 text-sm"><CarFront size={16} className="text-gold-400" /><span>Clean cars ? Professional drivers</span></div>
        </div>
      </motion.div>

      <div className="blob w-72 h-72 bg-gold-500/25 top-20 -left-10" />
      <div className="blob w-96 h-96 bg-gold-400/15 bottom-10 right-1/3" style={{ animationDelay: '2s' }} />

      <div className="relative container-shell pt-36 sm:pt-40 pb-40 lg:pb-44">
        <div className="max-w-3xl">
          <motion.div key={"k-" + slide} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-400 backdrop-blur-md">
              <Sparkles size={14} className="text-gold-400" />
              {s.eyebrow}
            </span>
          </motion.div>

          <motion.h1 key={"h-" + slide} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-[5.3rem] font-bold leading-[0.96] text-white tracking-tight">
            {s.title}
            <span className="block mt-2 sm:mt-3"><span className="shimmer-text">{s.highlight}</span></span>
          </motion.h1>

          <motion.p key={"p-" + slide} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-7 max-w-2xl text-base sm:text-lg lg:text-xl text-white/82 leading-relaxed">
            {s.sub}
          </motion.p>

          <motion.div key={"c-" + slide} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/cab-booking" className="btn-primary !px-8 !py-4 text-base shadow-glow pulse-soft">Book Your Ride <ArrowRight size={18} /></Link>
            <Link to="/tour-packages" className="btn-outline !px-8 !py-4 text-base">Explore Tour Packages</Link>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/85">
            {["Trusted Drivers", "Clean & Comfortable Cars", "Transparent Pricing"].map((t) => (
              <span key={t} className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-gold-400" />{t}</span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/75">
            <a href={"tel:" + BRAND.phoneTel} className="inline-flex items-center gap-2 hover:text-gold-400 transition"><Phone size={15} className="text-gold-400" />{BRAND.phone}</a>
            <a href={"mailto:" + BRAND.email} className="inline-flex items-center gap-2 hover:text-gold-400 transition"><Mail size={15} className="text-gold-400" />{BRAND.email}</a>
          </div>
        </div>

        <div className="absolute right-4 sm:right-8 bottom-44 lg:bottom-48 flex flex-col gap-3">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} aria-label={"Go to slide " + (i + 1)}
              className={"w-1.5 rounded-full transition-all duration-300 " + (i === slide ? "h-10 bg-gold-400" : "h-5 bg-white/35 hover:bg-white/70")} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-white/60 z-10">
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="h-10 w-[1px] bg-gradient-to-b from-gold-400 to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
          <path d="M0 90L1440 90L1440 40C1200 78 960 92 720 80C480 68 240 38 0 10L0 90Z" fill="rgb(var(--page-bg))" />
        </svg>
      </div>
    </section>
  );
}

function BookingBand() {
  return (
    <section className="relative z-20 -mt-14 sm:-mt-16 pb-4">
      <div className="container-shell">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="glow-ring rounded-3xl">
          <BookingWidget />
        </motion.div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500">
          {["Quick booking", "Fair pricing", "WhatsApp confirmation"].map((t) => (
            <span key={t} className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-gold-500" />{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const perks = ["Pan-India Service", "Trusted Drivers", "Transparent Pricing", "24/7 Support", "Clean AC Cars", "Custom Tour Plans", "Airport Pickup", "Family Friendly"];
  return (
    <section ref={ref} className="pt-10 sm:pt-14">
      <div className="container-shell">
        <div className="rounded-3xl bg-sand border border-orange-100/60 p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {stats.map((s, i) => <StatItem key={s.label} stat={s} active={inView} index={i} />)}
          </div>
        </div>
      </div>
      <div className="mt-8 border-y border-slate-100 bg-white py-4 overflow-hidden">
        <div className="marquee-track">
          {[...perks, ...perks].map((p, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-3 text-sm font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />{p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ stat, active, index }) {
  const val = useCounter(stat.value, stat.decimals || 0, active);
  return (
    <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={index}
      className="text-center lg:text-left lg:flex lg:items-center lg:gap-4">
      <div className="font-display text-4xl sm:text-5xl font-bold text-navy-900">
        {val}<span className="text-gold-500">{stat.suffix}</span>
      </div>
      <div className="mt-1 lg:mt-0 text-sm text-slate-600 font-medium leading-snug">{stat.label}</div>
    </motion.div>
  );
}

function SignatureStrip() {
  const cards = [
    { title: 'Scenic Road Trips', desc: 'Beautiful routes and memorable views.', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=900&auto=format&fit=crop' },
    { title: 'Comfortable Rides', desc: 'Clean cars with professional drivers.', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=900&auto=format&fit=crop' },
    { title: 'Made for Every Plan', desc: 'Family trips, airport runs, and holidays.', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=900&auto=format&fit=crop' },
  ];
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="container-shell">
        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <motion.div key={c.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="group relative overflow-hidden rounded-3xl min-h-[220px] shadow-sm">
              <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/25 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-end">
                <p className="text-gold-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">SRG Holidays</p>
                <h3 className="font-display text-2xl font-bold text-white">{c.title}</h3>
                <p className="text-white/75 text-sm mt-1">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading eyebrow="Our Services" title="Travel solutions for" highlight="every plan." sub="From quick airport transfers to scenic road trips and full holiday packages ? we make travel simple and comfortable." />
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition self-start lg:self-auto">
            View all services <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || MapPin;
            return (
              <motion.div key={s.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
                <Link to={s.to} className="group block h-full rounded-3xl border border-slate-100 bg-white overflow-hidden shadow-sm hover:shadow-soft transition-all duration-500 hover:-translate-y-2 hover-shine">
                  <div className="relative h-56 overflow-hidden">
                    <img src={s.image} alt={s.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />
                    <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/95 text-gold-600 shadow-md backdrop-blur">
                      <Icon size={22} />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-display text-2xl font-bold text-white">{s.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700">
                      Learn more <ChevronRight size={16} className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedFleet() {
  return (
    <section className="py-20 sm:py-24 bg-sand/70 dot-pattern">
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading eyebrow="Our Fleet" title="The right car for" highlight="every journey." sub="Clean, comfortable, and well-maintained vehicles ? from practical sedans to premium rides for special occasions." />
          <Link to="/cab-booking" className="btn-navy self-start lg:self-auto">Book a Vehicle <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {fleet.map((car, i) => (
            <motion.div key={car.name} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="group rounded-3xl bg-white border border-slate-100 overflow-hidden shadow-sm hover:shadow-soft transition-all duration-500 hover:-translate-y-2 hover-shine">
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img src={car.image} alt={car.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900 shadow">{car.tag}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-600 mb-1">{car.category}</p>
                    <h3 className="font-display text-2xl font-bold text-navy-900">{car.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-navy-900">{car.price}</div>
                    <div className="text-[11px] text-slate-500">starting</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                  <span className="flex items-center gap-1.5"><Users size={15} className="text-gold-600" />{car.seats} Seats</span>
                  <span className="flex items-center gap-1.5"><Briefcase size={15} className="text-gold-600" />{car.bags} Bags</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {car.features.map((f) => <span key={f} className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-slate-600 border border-orange-100/60">{f}</span>)}
                </div>
                <Link to="/cab-booking" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition">
                  Book this car <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationsSection() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading eyebrow="Popular Destinations" title="Places our travelers" highlight="love to explore." sub="Beautiful destinations, comfortable rides, and trips planned with care." />
          <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition self-start lg:self-auto">
            Explore all destinations <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d, i) => (
            <motion.div key={d.name} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
              <Link to="/destinations" className="group relative block h-[340px] sm:h-[420px] rounded-3xl overflow-hidden shadow-sm hover-shine">
                <img src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                <div className="absolute top-4 right-4 rounded-full bg-white/15 backdrop-blur border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-white">{d.state}</div>
                <div className="absolute inset-0 p-7 flex flex-col justify-end">
                  <p className="text-gold-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">Discover</p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">{d.name}</h3>
                  <p className="text-white/75 mt-1">{d.tagline}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-white shadow-lg group-hover:scale-110 transition">
                      <ArrowRight size={16} />
                    </span>
                    Plan a trip
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackagesSection() {
  return (
    <section className="py-20 sm:py-24 bg-navy-950 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-gold-400/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      <div className="container-shell relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading light eyebrow="Tour Packages" title="Handpicked holidays," highlight="beautifully planned." sub="Easy, comfortable, and memorable trips for every kind of traveler." />
          <Link to="/tour-packages" className="btn-primary self-start lg:self-auto">View All Packages <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((p, i) => (
            <motion.div key={p.id} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="group rounded-3xl bg-white text-navy-900 overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-500 hover-shine">
              <div className="relative h-56 overflow-hidden">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-navy-900 shadow">{p.tag}</span>
                </div>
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
                  {p.highlights.map((h) => <span key={h} className="text-[11px] bg-sand text-slate-600 px-2.5 py-1 rounded-full border border-orange-100/60">{h}</span>)}
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-xs text-slate-500 block">Starting from</span>
                    <span className="text-xl font-bold text-navy-900">{p.price}</span>
                  </div>
                  <a href={BRAND.whatsapp.split("?")[0] + "?text=" + encodeURIComponent("Hello SRG Holidays, I would like to know more about " + p.title + " (" + p.duration + ").")} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-gold-500 hover:text-white transition">
                    Enquire <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-24 bg-white overflow-hidden">
      <div className="container-shell">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <SectionHeading eyebrow="Why Choose SRG Holidays" title="More than a ride." highlight="A better travel experience." sub="Reliable service, comfortable cars, and a team that cares about your journey." />
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {whyChoose.map((item) => {
                const Icon = iconMap[item.icon] || Shield;
                return (
                  <div key={item.title} className="flex gap-4 group">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/about" className="btn-navy">Learn More About Us <ArrowRight size={16} /></Link>
              <a href={"tel:" + BRAND.phoneTel} className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-navy-900 hover:text-gold-600 transition">
                <Phone size={16} className="text-gold-600" /> {BRAND.phone}
              </a>
            </div>
          </motion.div>

          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-soft">
              <img src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1400&auto=format&fit=crop" alt="Scenic travel destination" className="w-full h-[520px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 to-transparent" />
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -left-2 sm:-left-6 bg-white rounded-2xl shadow-soft border border-slate-100 p-5 max-w-[260px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-green-600"><CheckCircle2 size={22} /></div>
                <div>
                  <p className="font-display text-2xl font-bold text-navy-900">4.9/5</p>
                  <p className="text-xs text-slate-500">Average customer rating</p>
                </div>
              </div>
              <div className="flex text-gold-500">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
            </motion.div>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute -top-4 -right-2 sm:right-4 bg-navy-900 text-white rounded-2xl shadow-lg p-5">
              <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1">Trusted by</p>
              <p className="font-display text-3xl font-bold">50K+</p>
              <p className="text-white/70 text-sm">Happy Travelers</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExperienceBanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop" alt="Scenic road trip by car" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/70" />
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob w-72 h-72 bg-gold-500/20 -top-10 left-10" />
        <div className="blob w-64 h-64 bg-gold-400/15 bottom-0 right-10" style={{animationDelay:'1.5s'}} />
      </div>
      <div className="relative container-shell">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span initial={{opacity:0, y:16}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="section-kicker !text-gold-400 justify-center">
            <span className="inline-block h-px w-8 bg-gold-400" />Your Journey Starts Here<span className="inline-block h-px w-8 bg-gold-400" />
          </motion.span>
          <motion.h2 initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:0.05}} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Ready for a road trip <span className="shimmer-text">worth remembering?</span>
          </motion.h2>
          <motion.p initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:0.1}} className="mt-6 text-lg text-white/78 max-w-2xl mx-auto leading-relaxed">
            From quick city rides to family holidays, we make every mile comfortable, safe, and easy.
          </motion.p>
          <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:0.15}} className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/cab-booking" className="btn-primary !px-8 !py-4">Book a Cab Now <ArrowRight size={18} /></Link>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-outline !px-8 !py-4">Chat on WhatsApp</a>
          </motion.div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/75">
            {["No hidden charges", "Trusted drivers", "Clean & comfortable cars", "24/7 support"].map((t) => (
              <span key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold-400" />{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-sand/60">
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading eyebrow="Testimonials" title="Loved by travelers" highlight="across India." sub="Real experiences from people who travel with us." />
          <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-4 border border-slate-100 shadow-sm self-start">
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-navy-900">4.9</div>
              <div className="flex text-gold-500">{[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}</div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-sm text-slate-600"><span className="font-semibold text-navy-900">50K+</span><br />Happy travelers</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="rounded-3xl bg-white p-7 border border-slate-100 shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
              <Quote size={28} className="text-gold-400/40 mb-4" />
              <div className="flex text-gold-500 mb-4">{[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-gold-400 font-bold text-sm">{t.avatar}</div>
                <div>
                  <p className="font-semibold text-navy-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="container-shell">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <SectionHeading eyebrow="FAQs" title="Questions? We have" highlight="answers." sub="Quick answers before you book. Need help? Just call or message us." />
            <div className="mt-10 rounded-3xl bg-navy-900 p-8 text-white overflow-hidden relative">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/15" />
              <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-gold-500/10" />
              <p className="text-gold-400 text-sm font-semibold uppercase tracking-wider mb-2">Need help booking?</p>
              <h3 className="font-display text-3xl font-bold mb-3">Talk to our team</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">Call or WhatsApp us for quick booking help and trip planning.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={"tel:" + BRAND.phoneTel} className="btn-primary"><Phone size={16} />{BRAND.phone}</a>
                <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn-outline">WhatsApp</a>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-gold-500/30 transition">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left">
                  <span className="font-semibold text-navy-900 pr-2">{faq.q}</span>
                  <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition " + (open === i ? "bg-gold-500 text-white" : "bg-slate-100 text-slate-600")}>
                    <ChevronDown size={16} className={"transition-transform " + (open === i ? "rotate-180" : "")} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-16 bg-sand">
      <div className="container-shell">
        <div className="rounded-[2rem] bg-navy-900 px-8 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 dot-pattern opacity-20" />
          <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-gold-500/15 to-transparent" />
          <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-gold-500/10 blur-2xl" />
          <div className="relative">
            <p className="text-gold-400 font-semibold text-sm uppercase tracking-[0.2em] mb-2">SRG Holidays Pvt. Ltd.</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Your next great journey <br className="hidden sm:block" />starts with one call.
            </h2>
            <p className="mt-4 text-white/70 max-w-xl">Cabs, tours, and airport rides ? planned with care across India.</p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <Link to="/cab-booking" className="btn-primary !py-4 !px-8 justify-center">Book Now <ArrowRight size={18} /></Link>
            <a href={"tel:" + BRAND.phoneTel} className="btn-outline !py-4 !px-8 justify-center"><Phone size={18} /> {BRAND.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

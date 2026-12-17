import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { faqs, BRAND } from "../data/siteData";
import { Phone, ArrowRight } from "lucide-react";

const policyPoints = [
  "We collect basic contact and travel details you share with us (name, phone, email, trip details) to respond to enquiries and manage bookings.",
  "Your information is used only for booking communication, customer support, and service improvement.",
  "We do not sell your personal information to third parties.",
  "Payment details, when collected through payment partners, are handled by secure third-party gateways.",
  "You can contact us anytime to update or request deletion of your contact information where applicable.",
];

const termsPoints = [
  "Booking confirmation is subject to vehicle availability and trip details shared by the customer.",
  "Fares may vary based on route, travel dates, vehicle type, tolls, parking, state taxes and waiting charges.",
  "Customers are responsible for providing accurate pickup details, timing and contact information.",
  "Cancellation and refund terms depend on the booking type and timing; please confirm at the time of booking.",
  "SRG Holidays Pvt. Ltd. reserves the right to update services, pricing and policies with prior notice where practical.",
];

export default function GenericPage({ title, subtitle, kind }) {
  const image =
    kind === "faq" ? "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop" :
    kind === "notfound" ? "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1974&auto=format&fit=crop" :
    "https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1931&auto=format&fit=crop";

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero eyebrow="SRG Holidays" title={title} highlight="" description={subtitle} image={image} breadcrumbs={[{ label: title }]} />

      <section className="py-20 bg-white">
        <div className="container-shell max-w-4xl">
          {kind === "faq" && (
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="font-semibold text-navy-900 text-lg mb-2">{f.q}</h3>
                  <p className="text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          )}

          {kind === "policy" && (
            <div className="rounded-3xl border border-slate-100 bg-sand/40 p-8 sm:p-10">
              <p className="text-slate-600 leading-relaxed mb-6">We respect your privacy and handle your information responsibly. The points below outline how we generally manage customer details for enquiries and bookings.</p>
              <ul className="space-y-4">
                {policyPoints.map((p) => <li key={p} className="flex gap-3 text-slate-700 leading-relaxed"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" />{p}</li>)}
              </ul>
            </div>
          )}

          {kind === "terms" && (
            <div className="rounded-3xl border border-slate-100 bg-sand/40 p-8 sm:p-10">
              <p className="text-slate-600 leading-relaxed mb-6">These general terms help ensure a smooth booking experience. Specific trip details, inclusions, and charges are confirmed at the time of booking.</p>
              <ul className="space-y-4">
                {termsPoints.map((p) => <li key={p} className="flex gap-3 text-slate-700 leading-relaxed"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" />{p}</li>)}
              </ul>
            </div>
          )}

          {kind === "notfound" && (
            <div className="text-center py-10">
              <p className="font-display text-8xl font-bold text-gold-500 mb-4">404</p>
              <h2 className="font-display text-3xl font-bold text-navy-900 mb-3">This page took a wrong turn.</h2>
              <p className="text-slate-600 mb-8">Let's get you back on track.</p>
              <div className="flex justify-center gap-4 flex-wrap">
                <Link to="/" className="btn-primary">Go Home <ArrowRight size={16} /></Link>
                <Link to="/contact" className="btn-navy">Contact Us</Link>
              </div>
            </div>
          )}

          {kind !== "notfound" && (
            <div className="mt-10 rounded-3xl bg-navy-900 p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl font-bold">Still have questions?</h3>
                <p className="text-white/70 mt-1">Our team is happy to help you.</p>
              </div>
              <a href={"tel:" + BRAND.phoneTel} className="btn-primary"><Phone size={16} /> Call Us</a>
            </div>
          )}
        </div>
      </section>
    </motion.main>
  );
}

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, ArrowRight } from "lucide-react";
import { useState } from "react";
import PageHero from "../components/PageHero";
import { BRAND } from "../data/siteData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "Cab Booking", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const onChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]: "" }); };
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) er.phone = "Enter valid 10-digit number";
    if (!form.message.trim()) er.message = "Please write your message";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter valid email";
    setErrors(er);
    if (Object.keys(er).length !== 0) return;

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
    try {
      await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (err) {
      // Demo fallback: keep WhatsApp/call flow even if backend is not running.
      console.warn("Enquiry API not reachable, continuing with demo confirmation.", err);
    }

    setSent(true);
  };

  const waText = encodeURIComponent(`Hello SRG Holidays,\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nMessage: ${form.message}`);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageHero
        eyebrow="Contact Us"
        title="Let's plan your"
        highlight="next journey."
        description="Have a question, need a quote, or want to book a trip? Our team is available 24/7 to help you."
        image="https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1931&auto=format&fit=crop"
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-shell grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="section-kicker"><span className="inline-block h-px w-8 bg-gold-500" />Get in Touch</span>
              <h2 className="section-title mt-4">We're here to <span className="text-gold-500">help.</span></h2>
              <p className="section-sub">Reach out by phone, WhatsApp, or the form — we respond quickly.</p>
            </div>

            {[
              { icon: Phone, label: "Call Us (24/7)", value: BRAND.phone, href: "tel:" + BRAND.phoneTel, sub: "Tap to call now" },
              { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: BRAND.whatsapp, sub: "Quick replies on WhatsApp" },
              { icon: Mail, label: "Email", value: BRAND.email, href: "mailto:" + BRAND.email, sub: "For detailed enquiries" },
              { icon: MapPin, label: "Location", value: BRAND.address, href: null, sub: "Serving travellers across India" },
            ].map((c) => (
              <div key={c.label} className="flex gap-4 rounded-2xl border border-slate-100 bg-sand/40 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-600"><c.icon size={20} /></div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">{c.label}</p>
                  {c.href ? <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="font-semibold text-navy-900 hover:text-gold-600 transition">{c.value}</a> : <p className="font-semibold text-navy-900">{c.value}</p>}
                  <p className="text-xs text-slate-500 mt-1">{c.sub}</p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-navy-900 text-white p-6">
              <div className="flex items-center gap-3 mb-2"><Clock size={18} className="text-gold-400" /><span className="font-semibold">Working Hours</span></div>
              <p className="text-white/70 text-sm">We are available 24 hours a day, 7 days a week for bookings and support.</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-soft">
              <h3 className="font-display text-3xl font-bold text-navy-900 mb-2">Send an Enquiry</h3>
              <p className="text-slate-600 mb-8">Fill the form and we'll get back to you shortly. For instant booking, use WhatsApp or call.</p>

              {sent ? (
                <div className="text-center py-10">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600"><Send size={28} /></div>
                  <h4 className="font-display text-2xl font-bold text-navy-900 mb-2">Enquiry details ready!</h4>
                  <p className="text-slate-600 mb-6 max-w-md mx-auto">Send your enquiry on WhatsApp for the fastest response, or call us directly. We'll get back to you shortly.</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href={BRAND.whatsapp.split('?')[0] + "?text=" + waText} target="_blank" rel="noreferrer" className="btn-primary">Send on WhatsApp <ArrowRight size={16} /></a>
                    <button onClick={() => setSent(false)} className="btn-navy">Edit Message</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="label-premium">Full Name</span>
                    <input name="name" value={form.name} onChange={onChange} className="input-premium" placeholder="Your name" />
                    {errors.name && <span className="mt-1.5 block text-xs text-red-600">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="label-premium">Mobile Number</span>
                    <input name="phone" value={form.phone} onChange={onChange} className="input-premium" placeholder="10-digit number" />
                    {errors.phone && <span className="mt-1.5 block text-xs text-red-600">{errors.phone}</span>}
                  </label>
                  <label className="block">
                    <span className="label-premium">Email (Optional)</span>
                    <input name="email" value={form.email} onChange={onChange} className="input-premium" placeholder="you@example.com" />
                    {errors.email && <span className="mt-1.5 block text-xs text-red-600">{errors.email}</span>}
                  </label>
                  <label className="block">
                    <span className="label-premium">Service</span>
                    <select name="service" value={form.service} onChange={onChange} className="input-premium">
                      <option>Cab Booking</option>
                      <option>Tour Package</option>
                      <option>Airport Transfer</option>
                      <option>Wedding Transportation</option>
                      <option>Corporate Travel</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="label-premium">Message</span>
                    <textarea name="message" value={form.message} onChange={onChange} rows={5} className="input-premium resize-none" placeholder="Tell us about your travel plan..." />
                    {errors.message && <span className="mt-1.5 block text-xs text-red-600">{errors.message}</span>}
                  </label>
                  <div className="sm:col-span-2 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <button type="submit" className="btn-primary">Send Enquiry <Send size={16} /></button>
                    <p className="text-xs text-slate-500">By submitting, you agree to be contacted by SRG Holidays.</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

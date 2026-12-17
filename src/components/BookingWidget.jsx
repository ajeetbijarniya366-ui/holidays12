import { useMemo, useState } from 'react';
import { MapPin, Calendar, Clock, Users, Car, Phone, Mail, User, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { BRAND, fleet } from '../data/siteData';

const tripTypes = ['One Way', 'Round Trip', 'Airport Transfer', 'Local Rental', 'Outstation'];

export default function BookingWidget({ defaultType = 'One Way', compact = false, embedded = false }) {
  const [tripType, setTripType] = useState(defaultType);
  const [form, setForm] = useState({
    pickup: '', drop: '', date: '', time: '', returnDate: '', passengers: '2', vehicle: 'Sedan', name: '', phone: '', email: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectedVehicle = useMemo(() => fleet.find((f) => f.category.toLowerCase().includes(form.vehicle.toLowerCase())) || fleet[0], [form.vehicle]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.pickup.trim()) e.pickup = 'Pickup location is required';
    if (tripType !== 'Local Rental' && !form.drop.trim()) e.drop = 'Drop location is required';
    if (!form.date) e.date = 'Select pickup date';
    if (!form.time) e.time = 'Select pickup time';
    if (tripType === 'Round Trip' && !form.returnDate) e.returnDate = 'Return date is required';
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter valid 10-digit mobile number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eMap = validate();
    setErrors(eMap);
    if (Object.keys(eMap).length !== 0) return;

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
    try {
      await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tripType, ...form }),
      });
    } catch (err) {
      // Demo fallback: keep WhatsApp/call confirmation even if backend is not running.
      console.warn("Booking API not reachable, continuing with demo confirmation.", err);
    }

    setSubmitted(true);
  };

  const message = encodeURIComponent(
    `Hello SRG Holidays, I want to book a cab.\n\nTrip Type: ${tripType}\nPickup: ${form.pickup}\nDrop: ${form.drop || 'Local usage'}\nDate: ${form.date}\nTime: ${form.time}\nReturn Date: ${form.returnDate || 'N/A'}\nPassengers: ${form.passengers}\nVehicle: ${form.vehicle}\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}`
  );

  if (submitted) {
    return (
      <div className={`${embedded ? '' : 'glass-card rounded-3xl'} bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-slate-100`}>
        <div className="text-center max-w-xl mx-auto py-4">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={34} />
          </div>
          <p className="text-gold-600 font-semibold text-sm uppercase tracking-[0.2em] mb-2">Booking Request Ready</p>
          <h3 className="font-display text-3xl font-bold text-navy-900 mb-3">Your trip details are ready!</h3>
          <p className="text-slate-600 mb-6">Share these details on WhatsApp or give us a quick call to confirm your booking. Our team will respond promptly.</p>
          <div className="bg-sand rounded-2xl p-5 text-left text-sm space-y-2 mb-6 border border-amber-100">
            <div className="flex justify-between gap-4"><span className="text-slate-500">Trip</span><span className="font-semibold text-navy-900">{tripType}</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Route</span><span className="font-semibold text-navy-900 text-right">{form.pickup} {form.drop ? `→ ${form.drop}` : '(Local)'}</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Pickup</span><span className="font-semibold text-navy-900">{form.date} at {form.time}</span></div>
            {form.returnDate && <div className="flex justify-between gap-4"><span className="text-slate-500">Return</span><span className="font-semibold text-navy-900">{form.returnDate}</span></div>}
            <div className="flex justify-between gap-4"><span className="text-slate-500">Vehicle</span><span className="font-semibold text-navy-900">{form.vehicle}</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Passenger</span><span className="font-semibold text-navy-900">{form.name} ({form.phone})</span></div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`${BRAND.whatsapp.split('?')[0]}?text=${message}`} target="_blank" rel="noreferrer" className="btn-primary">Confirm on WhatsApp <ArrowRight size={16} /></a>
            <a href={`tel:${BRAND.phoneTel}`} className="btn-navy">Call {BRAND.phone}</a>
          </div>
          <button onClick={() => setSubmitted(false)} className="mt-5 text-sm text-slate-500 hover:text-gold-600 underline underline-offset-4">Edit details</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${embedded ? '' : 'glass-card rounded-3xl'} bg-white rounded-3xl p-5 sm:p-6 lg:p-7 shadow-soft border border-slate-100`}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-gold-600 font-semibold text-xs uppercase tracking-[0.22em] mb-1">Quick Booking</p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">Book your ride</h3>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 bg-sand px-3 py-2 rounded-full border border-amber-100">
          <Shield size={14} className="text-gold-600" /> No hidden charges
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tripTypes.map((t) => (
          <button key={t} type="button" onClick={() => setTripType(t)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${tripType === t ? 'bg-navy-900 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {t}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Field label="Pickup Location" icon={MapPin} error={errors.pickup}>
          <input name="pickup" value={form.pickup} onChange={onChange} className="input-premium pl-11" placeholder="e.g. Jaipur" />
        </Field>
        <Field label={tripType === 'Local Rental' ? 'City / Area (Optional drop)' : 'Drop Location'} icon={MapPin} error={errors.drop}>
          <input name="drop" value={form.drop} onChange={onChange} className="input-premium pl-11" placeholder={tripType === 'Local Rental' ? 'e.g. Jaipur local' : 'e.g. Delhi'} />
        </Field>
        <Field label="Pickup Date" icon={Calendar} error={errors.date}>
          <input type="date" name="date" value={form.date} onChange={onChange} className="input-premium pl-11" />
        </Field>
        <Field label="Pickup Time" icon={Clock} error={errors.time}>
          <input type="time" name="time" value={form.time} onChange={onChange} className="input-premium pl-11" />
        </Field>

        {tripType === 'Round Trip' && (
          <Field label="Return Date" icon={Calendar} error={errors.returnDate}>
            <input type="date" name="returnDate" value={form.returnDate} onChange={onChange} className="input-premium pl-11" />
          </Field>
        )}

        <Field label="Passengers" icon={Users}>
          <select name="passengers" value={form.passengers} onChange={onChange} className="input-premium pl-11">
            {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Passenger{n>1?'s':''}</option>)}
          </select>
        </Field>
        <Field label="Vehicle Type" icon={Car}>
          <select name="vehicle" value={form.vehicle} onChange={onChange} className="input-premium pl-11">
            <option>Sedan</option>
            <option>SUV</option>
            <option>Premium SUV</option>
            <option>Luxury</option>
            <option>Tempo Traveller</option>
          </select>
        </Field>
        <Field label="Full Name" icon={User} error={errors.name}>
          <input name="name" value={form.name} onChange={onChange} className="input-premium pl-11" placeholder="Your name" />
        </Field>
        <Field label="Mobile Number" icon={Phone} error={errors.phone}>
          <input name="phone" value={form.phone} onChange={onChange} className="input-premium pl-11" placeholder="10-digit mobile number" />
        </Field>
        <Field label="Email (Optional)" icon={Mail} error={errors.email}>
          <input name="email" value={form.email} onChange={onChange} className="input-premium pl-11" placeholder="you@example.com" />
        </Field>

        <div className="sm:col-span-2 lg:col-span-2 flex items-end">
          <button type="submit" className="btn-primary w-full !py-4 text-base">
            Get Fare & Book Now <ArrowRight size={18} />
          </button>
        </div>
      </form>

      {!compact && (
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-green-500" />Verified drivers</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-green-500" />Clean AC vehicles</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-green-500" />24/7 booking support</span>
          <span className="ml-auto text-slate-400">Selected: <span className="font-semibold text-navy-800">{selectedVehicle.name}</span> ({selectedVehicle.price})</span>
        </div>
      )}
    </div>
  );
}

function Field({ label, icon: Icon, error, children }) {
  return (
    <label className="block">
      <span className="label-premium">{label}</span>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><Icon size={17} /></span>
        {children}
      </div>
      {error && <span className="mt-1.5 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

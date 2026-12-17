export const BRAND = {
  name: 'SRG Holidays',
  legal: 'SRG Holidays Pvt. Ltd.',
  tagline: 'Your Journey, Our Responsibility',
  phone: '+91 98290 12345',
  phoneTel: '+919829012345',
  email: 'care@srgholidays.com',
  whatsapp: 'https://wa.me/919829012345?text=Hello%20SRG%20Holidays%2C%20I%20would%20like%20to%20plan%20a%20trip.',
  address: 'Jaipur, Rajasthan, India',
  hours: 'Available 24/7 for Bookings',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  {
    label: 'Cab Services', to: '/cab-booking',
    children: [
      { label: 'Book a Cab', to: '/cab-booking' },
      { label: 'One-Way Cab', to: '/one-way-cab' },
      { label: 'Round Trip', to: '/round-trip-cab' },
      { label: 'Airport Transfer', to: '/airport-transfer' },
      { label: 'Local Rental', to: '/local-rental' },
      { label: 'Outstation Taxi', to: '/outstation-taxi' },
    ],
  },
  {
    label: 'Tour Packages', to: '/tour-packages',
    children: [
      { label: 'All Packages', to: '/tour-packages' },
      { label: 'Domestic Tours', to: '/domestic-tours' },
      { label: 'International Tours', to: '/international-tours' },
      { label: 'Popular Destinations', to: '/destinations' },
    ],
  },
  {
    label: 'Services', to: '/services',
    children: [
      { label: 'All Services', to: '/services' },
      { label: 'Wedding Transportation', to: '/wedding-transportation' },
      { label: 'Corporate Travel', to: '/corporate-travel' },
      { label: 'Luxury Car Rental', to: '/luxury-car-rental' },
    ],
  },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop',
    eyebrow: 'Happy Journey ? Private Cab Travel',
    title: 'Make Every Road',
    highlight: 'a Happy Journey.',
    sub: 'Comfortable cabs, scenic routes, and smooth travel planning for your next getaway.',
  },
  {
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop',
    eyebrow: 'Happy Journey ? Tour Packages',
    title: 'Plan a Trip',
    highlight: 'You?ll Love.',
    sub: 'Beautiful destinations, trusted drivers, and easy bookings ? all in one place.',
  },
  {
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop',
    eyebrow: 'Premium Cabs Across India',
    title: 'Travel in Comfort.',
    highlight: 'Arrive Happy.',
    sub: 'Clean cars, polite drivers, and easy booking for every ride.',
  },
];

export const stats = [
  { value: 50, suffix: 'K+', label: 'Happy Travelers' },
  { value: 100, suffix: '+', label: 'Destinations Covered' },
  { value: 4.9, suffix: '/5', label: 'Customer Rating', decimals: 1 },
  { value: 24, suffix: '/7', label: 'Booking Support' },
];

export const services = [
  { icon: 'route', title: 'Outstation Cabs', desc: 'Comfortable one-way and round-trip rides across India with transparent pricing and experienced drivers.', to: '/outstation-taxi', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop' },
  { icon: 'plane', title: 'Airport Transfers', desc: 'Punctual airport pickups and drop-offs with smooth coordination, so you never have to rush.', to: '/airport-transfer', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop' },
  { icon: 'map', title: 'Tour Packages', desc: 'Handpicked holiday packages for beautiful destinations across India.', to: '/tour-packages', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop' },
  { icon: 'clock', title: 'Local Rentals', desc: 'Flexible hourly car rentals for city sightseeing, meetings, shopping, and everyday travel.', to: '/local-rental', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop' },
  { icon: 'crown', title: 'Wedding Cars', desc: 'Arrive in style with premium wedding cars and professional chauffeurs for your special day.', to: '/wedding-transportation', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop' },
  { icon: 'briefcase', title: 'Corporate Travel', desc: 'Reliable transport for teams, guests, and business events with punctual service and clean vehicles.', to: '/corporate-travel', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop' },
];

export const fleet = [
  { name: 'Swift Dzire', category: 'Sedan', seats: 4, bags: 2, price: '?11/km', tag: 'Best Value', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1200&auto=format&fit=crop', features: ['AC', 'Comfortable', 'Budget Friendly'] },
  { name: 'Toyota Innova', category: 'SUV', seats: 6, bags: 4, price: '?16/km', tag: 'Family Favorite', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&auto=format&fit=crop', features: ['AC', 'Spacious', 'Extra Luggage'] },
  { name: 'Innova Crysta', category: 'Premium SUV', seats: 6, bags: 4, price: '?18/km', tag: 'Premium', image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=1200&auto=format&fit=crop', features: ['Premium AC', 'Captain Seats', 'Long Drive'] },
  { name: 'Luxury Sedan', category: 'Luxury', seats: 4, bags: 2, price: 'On Request', tag: 'Luxury', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=1200&auto=format&fit=crop', features: ['Luxury Interior', 'Chauffeur', 'VIP Travel'] },
];

export const destinations = [
  { name: 'Kerala', state: 'South India', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop', tagline: 'Backwaters & Beyond' },
  { name: 'Jaipur', state: 'Rajasthan', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop', tagline: 'The Pink City' },
  { name: 'Udaipur', state: 'Rajasthan', image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1200&auto=format&fit=crop', tagline: 'City of Lakes' },
  { name: 'Kashmir', state: 'Jammu & Kashmir', image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1200&auto=format&fit=crop', tagline: 'Paradise on Earth' },
  { name: 'Goa', state: 'Goa', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop', tagline: 'Sun, Sand & Sea' },
  { name: 'Manali', state: 'Himachal', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', tagline: 'Mountain Escape' },
];

export const packages = [
  { id: 'kerala-delight', title: 'Kerala Backwater Escape', duration: '5 Days / 4 Nights', location: 'Munnar ? Thekkady ? Alleppey', price: '?22,999', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop', rating: 4.9, reviews: 112, tag: 'Trending', highlights: ['Houseboat Stay', 'Private Cab', 'Scenic Routes'] },
  { id: 'royal-rajasthan', title: 'Royal Rajasthan Tour', duration: '6 Days / 5 Nights', location: 'Jaipur ? Jodhpur ? Udaipur', price: '?24,999', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop', rating: 4.9, reviews: 128, tag: 'Bestseller', highlights: ['Heritage Hotels', 'Private Cab', 'Guided Sightseeing'] },
  { id: 'golden-triangle', title: 'Golden Triangle Delight', duration: '5 Days / 4 Nights', location: 'Delhi ? Agra ? Jaipur', price: '?19,999', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop', rating: 4.8, reviews: 96, tag: 'Popular', highlights: ['Taj Mahal Sunrise', 'Fort Tours', 'Comfort Stays'] },
  { id: 'himachal-retreat', title: 'Himachal Mountain Retreat', duration: '7 Days / 6 Nights', location: 'Shimla ? Manali ? Kasol', price: '?28,500', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', rating: 4.9, reviews: 74, tag: 'Scenic', highlights: ['Snow Views', 'Adventure Add-ons', 'Family Friendly'] },
];

export const testimonials = [
  { name: 'Amit Sharma', location: 'Delhi', rating: 5, text: 'Our family trip was smooth from start to finish. The car was spotless, the driver was polite, and the whole experience felt truly premium.', avatar: 'A' },
  { name: 'Riya Mehta', location: 'Jaipur', rating: 5, text: 'We booked a Rajasthan tour and everything was perfectly managed. Great communication, comfortable travel, and no last-minute hassles.', avatar: 'R' },
  { name: 'Sanjay Patel', location: 'Gujarat', rating: 5, text: 'SRG Holidays made our outstation journey very comfortable. The driver was professional and the pricing was clear from the beginning.', avatar: 'S' },
  { name: 'Deepa Nair', location: 'Kerala', rating: 5, text: 'Excellent service and very reliable team. Booking was easy, pickup was on time, and the ride was safe and comfortable throughout.', avatar: 'D' },
];

export const faqs = [
  { q: 'What services does SRG Holidays offer?', a: 'We offer outstation cabs, one-way and round trips, airport transfers, local rentals, tour packages, wedding transportation, corporate travel, and luxury car rentals across India.' },
  { q: 'How can I book a cab or tour package?', a: 'You can book through our website form, call us at +91 98290 12345, or message us on WhatsApp. Our team will confirm your booking quickly with all the details.' },
  { q: 'Are the fares transparent?', a: 'Yes. We share clear pricing before your trip. Any tolls, parking, or state taxes are communicated in advance so there are no surprises.' },
  { q: 'Do you offer customized tour packages?', a: 'Absolutely. We create customized domestic and international travel plans based on your destination, budget, and travel style.' },
  { q: 'Is airport pickup available 24/7?', a: 'Yes, we provide airport pickups and drop-offs 24/7. Share your flight details and our driver will be there on time.' },
  { q: 'Can I book a vehicle for weddings or corporate events?', a: 'Yes. We provide premium wedding cars and dependable corporate transportation with professional chauffeurs and well-maintained vehicles.' },
];

export const whyChoose = [
  { icon: 'shield', title: 'Safe & Reliable', desc: 'Verified drivers and well-maintained vehicles for a worry-free travel experience.' },
  { icon: 'badge', title: 'Transparent Pricing', desc: 'Honest quotes with clear details, so you always know what you are paying for.' },
  { icon: 'headset', title: '24/7 Support', desc: 'Friendly assistance before, during, and after your trip whenever you need it.' },
  { icon: 'clock3', title: 'Always On Time', desc: 'Punctual pickups and smart planning to keep your journey smooth and stress-free.' },
];

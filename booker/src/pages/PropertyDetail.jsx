import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star, MapPin, Users, Bed, Bath, ChevronLeft, Check,
  Wifi, Car, Flame, Heart, Share2, Shield, Phone, MessageSquare
} from 'lucide-react';
import { properties } from '../data/properties';

const amenityIcons = {
  'Pool': '🏊', 'Sea View': '🌊', 'Parking': '🚗', 'WiFi': '📶', 'AC': '❄️',
  'BBQ': '🔥', 'Terrace': '🪴', 'Fireplace': '🔥', 'Hot Tub': '🛁', 'Sauna': '🧖',
  'Mountain View': '⛰️', 'Ski-in/Ski-out': '⛷️', 'Breakfast Included': '🍳',
  'Kitchen': '🍽️', 'Gym Access': '💪', 'City View': '🏙️', 'Concierge': '🎩',
  'Garden': '🌿', 'Beach Access': '🏖️', 'Washing Machine': '🫧', 'Balcony': '🌅',
  'Ski Storage': '⛷️',
};

const BOOKING_STEPS = ['Dates', 'Details', 'Confirm'];

function BookingWidget({ property }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 0;

  const subtotal = nights * property.pricePerNight;
  const serviceFee = Math.round(subtotal * 0.12);
  const total = subtotal + serviceFee;

  const handleNext = () => {
    if (step === 0 && nights < 1) return;
    if (step < 2) setStep(s => s + 1);
    else {
      setConfirmed(true);
    }
  };

  if (confirmed) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
        <p className="text-gray-500 text-sm mb-4">
          A confirmation has been sent to <strong>{email}</strong>.<br />
          Our team will contact you within 2 hours.
        </p>
        <div className="bg-brand-50 rounded-xl p-4 text-left text-sm mb-5">
          <div className="flex justify-between mb-1"><span className="text-gray-500">Property</span><span className="font-medium">{property.name}</span></div>
          <div className="flex justify-between mb-1"><span className="text-gray-500">Check-in</span><span className="font-medium">{checkIn}</span></div>
          <div className="flex justify-between mb-1"><span className="text-gray-500">Check-out</span><span className="font-medium">{checkOut}</span></div>
          <div className="flex justify-between mb-1"><span className="text-gray-500">Guests</span><span className="font-medium">{guests}</span></div>
          <div className="flex justify-between font-bold text-brand-700 border-t border-brand-100 pt-2 mt-2">
            <span>Total</span><span>€{total}</span>
          </div>
        </div>
        <Link to="/properties" className="btn-primary block w-full text-center">Browse More Properties</Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-gray-900">€{property.pricePerNight}</span>
          <span className="text-gray-400 text-sm">/ night</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-semibold">{property.rating}</span>
          <span className="text-gray-400 text-xs">({property.reviews} reviews)</span>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex border-b border-gray-100">
        {BOOKING_STEPS.map((s, i) => (
          <button key={s} onClick={() => i < step && setStep(i)}
            className={`flex-1 py-2.5 text-xs font-medium transition-colors ${i === step ? 'bg-brand-50 text-brand-700 border-b-2 border-brand-600' : i < step ? 'text-brand-500 cursor-pointer' : 'text-gray-400'}`}>
            {i < step ? <Check className="w-3 h-3 inline mr-1" /> : `${i + 1}. `}{s}
          </button>
        ))}
      </div>

      <div className="p-5">
        {step === 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Check-in</label>
                <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-field text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Check-out</label>
                <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  className="input-field text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Guests (max {property.guests})</label>
              <select value={guests} onChange={e => setGuests(+e.target.value)} className="input-field text-sm">
                {Array.from({ length: property.guests }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} guest{i > 0 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            {nights > 0 && (
              <div className="bg-gray-50 rounded-xl p-3 text-sm space-y-1.5">
                <div className="flex justify-between text-gray-600">
                  <span>€{property.pricePerNight} × {nights} nights</span><span>€{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service fee (12%)</span><span>€{serviceFee}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 border-t border-gray-200 pt-1.5">
                  <span>Total</span><span>€{total}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">First Name</label>
                <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Ana" className="input-field text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Last Name</label>
                <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Kovač" className="input-field text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ana@example.com" className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Phone</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+387 61 000 000" className="input-field text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Message (optional)</label>
              <textarea value={message} onChange={e => setMessage(e.target.value)} rows={2} placeholder="Any special requests..." className="input-field text-sm resize-none" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Review Your Booking</h4>
            <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Property</span><span className="font-medium text-right">{property.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Check-in</span><span className="font-medium">{checkIn}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Check-out</span><span className="font-medium">{checkOut}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Guests</span><span className="font-medium">{guests}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Name</span><span className="font-medium">{firstName} {lastName}</span></div>
              <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-gray-900">
                <span>Total</span><span>€{total}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-green-50 rounded-xl p-3 text-xs text-green-700">
              <Shield className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Your booking is protected by BookBiH payment security. No-show policy applies.</span>
            </div>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={step === 0 && nights < 1}
          className="btn-primary w-full mt-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
        >
          {step === 2 ? '✓ Confirm Booking' : step === 1 ? 'Review Booking →' : nights > 0 ? `Continue — €${total}` : 'Select Dates'}
        </button>

        {step === 0 && (
          <p className="text-center text-xs text-gray-400 mt-3">You won't be charged yet</p>
        )}
      </div>
    </div>
  );
}

export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === +id);
  const [activeImg, setActiveImg] = useState(0);
  const [saved, setSaved] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🏠</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Property Not Found</h2>
          <Link to="/properties" className="btn-primary">Browse Properties</Link>
        </div>
      </div>
    );
  }

  const similar = properties.filter(p => p.id !== property.id && p.location === property.location).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back button */}
        <Link to="/properties" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-600 text-sm mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Properties
        </Link>

        {/* Title bar */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{property.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
              <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /><strong className="text-gray-900">{property.rating}</strong> ({property.reviews} reviews)</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{property.location}</span>
              <span className="bg-brand-50 text-brand-700 px-2.5 py-0.5 rounded-full text-xs font-medium border border-brand-100">{property.type}</span>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => setSaved(!saved)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${saved ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              <Heart className={`w-4 h-4 ${saved ? 'fill-red-500 text-red-500' : ''}`} />
              {saved ? 'Saved' : 'Save'}
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:border-gray-300 bg-white transition-colors">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8 rounded-2xl overflow-hidden">
          <div className="md:col-span-2 h-72 md:h-96">
            <img src={property.images[0]} alt={property.name} className="w-full h-full object-cover" />
          </div>
          <div className="hidden md:flex flex-col gap-3">
            {property.images.slice(1, 3).map((img, i) => (
              <div key={i} className="flex-1 overflow-hidden">
                <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
            {property.images.length < 3 && (
              <div className="flex-1 bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center rounded-lg">
                <span className="text-4xl">{property.type === 'Chalet' ? '🏔️' : property.type === 'Villa' ? '🏖️' : '🏠'}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content + Booking widget */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Quick stats */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2"><Users className="w-5 h-5 text-brand-500" /><span className="text-gray-700">{property.guests} guests</span></div>
                <div className="flex items-center gap-2"><Bed className="w-5 h-5 text-brand-500" /><span className="text-gray-700">{property.beds} bedrooms</span></div>
                <div className="flex items-center gap-2"><Bath className="w-5 h-5 text-brand-500" /><span className="text-gray-700">{property.baths} bathrooms</span></div>
              </div>
            </div>

            {/* Host */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Hosted by {property.host}</h2>
              <div className="flex items-center gap-4">
                <img src={property.hostAvatar} alt={property.host} className="w-14 h-14 rounded-full border-2 border-brand-100" />
                <div>
                  <p className="font-semibold text-gray-900">{property.host}</p>
                  <p className="text-sm text-gray-500">Verified BookBiH Partner</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm text-gray-600">{property.rating} · {property.reviews} reviews</span>
                  </div>
                </div>
                <div className="ml-auto flex gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-gray-600 text-sm hover:border-brand-300 transition-colors">
                    <MessageSquare className="w-4 h-4" /> Message
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-gray-600 text-sm hover:border-brand-300 transition-colors">
                    <Phone className="w-4 h-4" /> Call
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">About This Property</h2>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-lg">{amenityIcons[a] || '✓'}</span>
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Location</h2>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="w-5 h-5 text-brand-500" />
                <span>{property.location}, Bosnia & Herzegovina</span>
              </div>
              {/* Map placeholder */}
              <div className="h-48 bg-gradient-to-br from-brand-50 to-brand-100 rounded-xl flex items-center justify-center border border-brand-100">
                <div className="text-center">
                  <div className="text-4xl mb-2">📍</div>
                  <p className="text-sm text-brand-600 font-medium">{property.location}</p>
                  <p className="text-xs text-gray-400">Exact address provided after booking</p>
                </div>
              </div>
            </div>

            {/* Reviews preview */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-5">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="text-lg font-bold text-gray-900">{property.rating}</span>
                <span className="text-gray-500">· {property.reviews} reviews</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'Mirko T.', text: 'Absolutely stunning property. Clean, well-equipped and in a perfect location.', rating: 5 },
                  { name: 'Sarah M.', text: 'Best holiday we have ever had. The host was incredibly helpful and responsive.', rating: 5 },
                  { name: 'Ivan K.', text: 'Perfect for our family trip. Kids loved it, adults loved it even more!', rating: 5 },
                  { name: 'Emma R.', text: 'Would definitely come back. Exactly as described, no surprises. Wonderful stay.', rating: 5 },
                ].map(r => (
                  <div key={r.name} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 text-xs font-bold">
                        {r.name[0]}
                      </div>
                      <span className="font-medium text-sm text-gray-900">{r.name}</span>
                      <div className="flex ml-auto">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking widget */}
          <div>
            <BookingWidget property={property} />
          </div>
        </div>

        {/* Similar properties */}
        {similar.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">More in {property.location}</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {similar.map(p => (
                <div key={p.id} className="card overflow-hidden group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                  <Link to={`/properties/${p.id}`}>
                    <img src={p.images[0]} alt={p.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="p-4">
                      <h3 className="font-semibold text-sm text-gray-900 mb-1">{p.name}</h3>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{p.rating}</span>
                        <span className="font-bold text-gray-800">€{p.pricePerNight}/night</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

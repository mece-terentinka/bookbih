import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, TrendingUp, ChevronDown, ChevronUp,
  Check, ArrowRight, Zap, Globe, BarChart3, Headphones,
  Camera, DollarSign, Lock, RefreshCw, Mail, Rocket
} from 'lucide-react';
import { faqs, platforms } from '../data/properties';

const LOCATIONS = ['Neum', 'Mostar', 'Sarajevo', 'Međugorje', 'Bjelašnica', 'Vlašić', 'Jahorina'];
const BASE_EARNINGS = { Neum: 3200, Mostar: 2200, Sarajevo: 2800, Međugorje: 1800, Bjelašnica: 2400, Vlašić: 1600, Jahorina: 2100 };
const NIGHTS_PER_YEAR = { Neum: 180, Mostar: 200, Sarajevo: 220, Međugorje: 190, Bjelašnica: 140, Vlašić: 120, Jahorina: 130 };

const features = [
  { icon: Globe, title: '20+ Booking Platforms', desc: 'Listamo vaš smještaj na Booking.com, Airbnb, Expedia i još 17+ platformi odjednom.' },
  { icon: Headphones, title: '24/7 Podrška Gostima', desc: 'Mi odgovaramo na sve upite, koordiniramo check-in i rješavamo probleme umjesto vas.' },
  { icon: Shield, title: 'Zaštita Plaćanja', desc: 'Sigurna plaćanja, zaštita od no-show-a i prevencija lažnih rezervacija.' },
  { icon: TrendingUp, title: 'Dinamično Određivanje Cijena', desc: 'Prilagođavamo cijene prema potražnji i sezoni kako bi maksimizirali prihod.' },
  { icon: Camera, title: 'Profesionalne Fotografije', desc: 'Organiziramo besplatno profesionalno fotografiranje vašeg smještaja.' },
  { icon: BarChart3, title: 'Transparentni Izvještaji', desc: 'Detaljni mjesečni izvještaji — vidite točno koliko ste zaradili i odakle dolaze rezervacije.' },
];

function EarningsCalculator() {
  const [location, setLocation] = useState('Neum');
  const [units, setUnits] = useState(1);
  const [beds, setBeds] = useState(4);
  const [hasPool, setHasPool] = useState(false);
  const [hasView, setHasView] = useState(false);
  const [hasParking, setHasParking] = useState(false);

  const basePerNight = BASE_EARNINGS[location] / NIGHTS_PER_YEAR[location];
  let multiplier = 1;
  if (hasPool) multiplier += 0.25;
  if (hasView) multiplier += 0.15;
  if (hasParking) multiplier += 0.05;
  multiplier += (beds - 2) * 0.08;

  const nightlyRate = Math.round(basePerNight * multiplier * 10) / 10;
  const monthlyEst = Math.round((BASE_EARNINGS[location] * multiplier * units) / 12);
  const yearlyEst = Math.round(BASE_EARNINGS[location] * multiplier * units);
  const nights = NIGHTS_PER_YEAR[location];

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-brand-600 to-brand-800 p-6 text-white">
        <h3 className="text-xl font-bold mb-1">Kalkulator Zarade</h3>
        <p className="text-brand-200 text-sm">Izračunajte koliko možete zaraditi</p>
      </div>
      <div className="p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Lokacija</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {LOCATIONS.map(loc => (
              <button key={loc} onClick={() => setLocation(loc)}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${location === loc ? 'bg-brand-600 text-white border-brand-600 shadow' : 'border-gray-200 text-gray-600 hover:border-brand-300'}`}>
                {loc}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Broj jedinica: <span className="text-brand-600 font-bold">{units}</span></label>
          <input type="range" min={1} max={10} value={units} onChange={e => setUnits(+e.target.value)} className="w-full accent-brand-600" />
          <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1</span><span>10</span></div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Kreveti po jedinici: <span className="text-brand-600 font-bold">{beds}</span></label>
          <input type="range" min={1} max={12} value={beds} onChange={e => setBeds(+e.target.value)} className="w-full accent-brand-600" />
          <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1</span><span>12</span></div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Sadržaji</label>
          <div className="flex flex-wrap gap-2">
            {[['🏊 Bazen', hasPool, setHasPool], ['🌊 Pogled more/planina', hasView, setHasView], ['🚗 Parking', hasParking, setHasParking]].map(([label, val, set]) => (
              <button key={label} onClick={() => set(!val)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${val ? 'bg-brand-50 border-brand-400 text-brand-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                {val && <Check className="w-3 h-3" />}{label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-5 border border-brand-200">
          <div className="grid grid-cols-3 gap-4 text-center mb-4">
            <div>
              <div className="text-lg font-bold text-brand-700">€{nightlyRate}</div>
              <div className="text-xs text-gray-500">avg/noć</div>
            </div>
            <div className="border-x border-brand-200">
              <div className="text-lg font-bold text-brand-700">€{monthlyEst.toLocaleString()}</div>
              <div className="text-xs text-gray-500">mjesečno</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-brand-800">€{yearlyEst.toLocaleString()}</div>
              <div className="text-xs text-gray-500">godišnje</div>
            </div>
          </div>
          <div className="text-center text-xs text-gray-500">
            Procjena zasnovana na ~{nights} rezerviranih noći/godišnje u {location}
          </div>
        </div>

        <Link to="/list-property" className="btn-accent block text-center w-full">
          Prijavite Se Besplatno →
        </Link>
      </div>
    </div>
  );
}

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${open ? 'border-brand-200 bg-brand-50/30' : 'border-gray-100 bg-white'}`}>
      <button className="w-full flex items-center justify-between px-5 py-4 text-left" onClick={() => setOpen(!open)}>
        <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
        {open ? <ChevronUp className="w-5 h-5 text-brand-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed animate-in">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-4">
        <div className="text-4xl mb-3">🎉</div>
        <h4 className="font-bold text-gray-900 text-lg mb-1">Hvala, {name || 'Vas'}!</h4>
        <p className="text-gray-500 text-sm">Kontaktirati ćemo vas čim budemo spremni za vaš smještaj.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Vaše ime"
        value={name}
        onChange={e => setName(e.target.value)}
        className="input-field"
      />
      <input
        type="email"
        placeholder="Email adresa"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        className="input-field"
      />
      <button type="submit" className="btn-accent w-full flex items-center justify-center gap-2">
        <Mail className="w-4 h-4" /> Prijavite Se na Listu Čekanja
      </button>
      <p className="text-xs text-center text-gray-400">Bez spama. Kontaktiramo vas lično.</p>
    </form>
  );
}

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="gradient-hero text-white py-20 md:py-28 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-in">
              {/* Startup badge */}
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-sm mb-6">
                <Rocket className="w-4 h-4 text-accent-400" />
                <span>Tek počinjemo — budite prvi</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Više Rezervacija.<br />
                <span className="text-accent-400">Manje Stresa.</span>
              </h1>
              <p className="text-lg text-brand-100 leading-relaxed mb-8 max-w-xl">
                Upravljamo vašim apartmanima, vilama i kućama na 20+ platformi — vi zarađujete, mi radimo. Tražimo prve partnere u BiH.
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                <Link to="/list-property" className="btn-accent flex items-center gap-2">
                  Postanite Partner <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#kako-radi" className="glass text-white font-semibold py-3 px-6 rounded-xl hover:bg-white/20 transition-all duration-200">
                  Kako funkcionira?
                </a>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-brand-100">
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-400" />Bez ekskluzivnosti</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-400" />Besplatno počinjanje</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-400" />Plaćate samo kad zaradite</span>
              </div>
            </div>

            <div className="animate-in" style={{ animationDelay: '0.15s' }}>
              <EarningsCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* EARLY ACCESS BANNER */}
      <section className="bg-accent-500 text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
            <Rocket className="w-5 h-5 shrink-0" />
            <p className="font-semibold">
              🚀 Upravo lansiramo — tražimo prve 10 partnera u BiH koji žele rasti s nama.
            </p>
            <Link to="/list-property" className="shrink-0 bg-white text-accent-600 font-bold px-4 py-1.5 rounded-full text-sm hover:bg-orange-50 transition-colors">
              Prijavite se →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="kako-radi" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-brand-600 font-semibold text-sm uppercase tracking-wide">Jednostavan Proces</span>
            <h2 className="section-title mt-2">Kako Funkcionira?</h2>
            <p className="section-subtitle">Od prijave do prve rezervacije za manje od 72 sata.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: Camera, title: 'Prijavite Smještaj', desc: 'Registrirate vaš smještaj i organiziramo profesionalno fotografiranje — besplatno.' },
              { step: '02', icon: Globe, title: 'Mi Kreiramo Oglase', desc: 'Optimizirani oglasi idu na 20+ platformi odmah, sa savršenim opisima i cijenama.' },
              { step: '03', icon: DollarSign, title: 'Vi Zarađujete', desc: 'Gosti rezerviraju, mi se brinemo o svemu. Vi dobivate isplate svaki mjesec.' },
            ].map(item => (
              <div key={item.step} className="relative text-center">
                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-brand-100">
                  <item.icon className="w-7 h-7 text-brand-600" />
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 text-7xl font-black text-gray-50 -z-0 select-none">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2 relative">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed relative">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-brand-600 font-semibold text-sm uppercase tracking-wide">Sve Uključeno</span>
            <h2 className="section-title mt-2">Kompletno Upravljanje Smještajem</h2>
            <p className="section-subtitle">Sve što vam treba da zarađujete više uz minimalan trud.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="card p-6 flex gap-4">
                <div className="w-11 h-11 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-400 font-medium uppercase tracking-widest mb-8">Vaš smještaj na svim velikim platformama</p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {platforms.map(p => (
              <span key={p} className="text-gray-400 font-semibold text-sm md:text-base hover:text-brand-600 transition-colors cursor-default">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PAYMENT SECURITY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-600 font-semibold text-sm uppercase tracking-wide">Mir Uma</span>
              <h2 className="section-title mt-2 mb-6">100% Sigurna Plaćanja</h2>
              <div className="space-y-4">
                {[
                  { icon: Lock, title: 'Verifikacija Kartice', desc: 'Sve rezervacije zahtijevaju valjane podatke kreditne kartice — nikakve lažne rezervacije.' },
                  { icon: Shield, title: 'Automatska Naplata', desc: 'Automatska naplata prema vašoj politici otkazivanja. No-show nikad ne košta vas ništa.' },
                  { icon: RefreshCw, title: 'Zaštita od Prevara', desc: 'Napredna prevencija prijevara s virtualnom karticom na svim platformama.' },
                  { icon: DollarSign, title: 'Mjesečne Isplate', desc: 'Transparentni mjesečni izvještaji i direktni bankarski transferi. Uvijek na vrijeme.' },
                ].map(item => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-3xl p-8 border border-brand-100">
              <div className="space-y-3">
                {['Bez skrivenih naknada', 'Potvrde plaćanja u realnom vremenu', 'Notifikacije o rezervacijama odmah', 'Podrška pri sporovima', 'Kompletna historija transakcija'].map(item => (
                  <div key={item} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WAITLIST / EARLY PARTNERS */}
      <section className="py-20 bg-gradient-to-br from-brand-900 to-brand-950 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <Rocket className="w-4 h-4 text-accent-400" />
            <span>Tražimo prve partnere</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Budite Među Prvima</h2>
          <p className="text-brand-200 text-lg mb-8 leading-relaxed">
            Upravo gradimo nešto posebno za tržište BiH. Prvim partnerima nudimo posebne uvjete, direktnu komunikaciju s nama i zajednički rast od samog početka.
          </p>
          <div className="bg-white/10 border border-white/15 backdrop-blur rounded-2xl p-7">
            <h3 className="font-bold text-lg mb-4">Prijavite se na listu čekanja</h3>
            <WaitlistForm />
          </div>
          <p className="text-brand-400 text-xs mt-5">Trenutno: 0 partnera. Cilj: 10 prvih partnera u BiH.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold text-sm uppercase tracking-wide">FAQ</span>
            <h2 className="section-title mt-2">Česta Pitanja</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(faq => <FAQItem key={faq.question} faq={faq} />)}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-brand-600 to-brand-800 rounded-3xl p-10 md:p-14 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,white_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Rastemite se s nama</h2>
              <p className="text-brand-100 text-lg mb-8 max-w-xl mx-auto">
                Nema skrivenih troškova, nema ekskluzivnosti. Prvim partnerima posvećujemo punu pažnju.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/list-property" className="btn-accent flex items-center justify-center gap-2">
                  Postanite Partner <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="mailto:info@bookbih.ba" className="glass text-white font-semibold py-3 px-6 rounded-xl hover:bg-white/20 transition-all duration-200">
                  Kontaktirajte nas
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Star, Globe, Shield, TrendingUp, Camera, Headphones, Upload, Rocket, Heart } from 'lucide-react';

const STEPS = ['Vaš Smještaj', 'Sadržaji', 'Fotografije & Cijene', 'Pregled'];

const LOCATION_OPTIONS = ['Neum', 'Mostar', 'Sarajevo', 'Međugorje', 'Bjelašnica', 'Vlašić', 'Jahorina', 'Ostalo'];
const TYPE_OPTIONS = ['Apartman', 'Vila', 'Kuća', 'Studio', 'Soba', 'Chalet', 'Lodge', 'Suite'];
const AMENITY_OPTIONS = ['WiFi', 'Klima', 'Parking', 'Bazen', 'Pogled na more', 'Pogled na planinu', 'Terasa', 'Balkon', 'Roštilj', 'Vrt', 'Kamin', 'Jacuzzi', 'Sauna', 'Kuhinja', 'Veš mašina', 'Ski in/out', 'Pristup plaži', 'Pogled na grad'];

const BENEFITS = [
  { icon: Globe, title: '20+ platformi odjednom', desc: 'Booking.com, Airbnb, Expedia i više' },
  { icon: TrendingUp, title: 'Dinamično određivanje cijena', desc: 'Maksimiziramo prihod svake sezone' },
  { icon: Headphones, title: '24/7 Podrška gostima', desc: 'Mi se brinemo o svim upitima' },
  { icon: Camera, title: 'Besplatno fotografiranje', desc: 'Profesionalne fotografije bez troška' },
  { icon: Shield, title: 'Zaštita plaćanja', desc: 'Zaštita od no-show-a uključena' },
  { icon: Heart, title: 'Osobni pristup', desc: 'Startup = direktna komunikacija s nama' },
];

export default function ListProperty() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '', type: '', location: '', address: '',
    beds: 1, baths: 1, guests: 2,
    description: '',
    amenities: [],
    pricePerNight: '',
    phoneNumber: '',
    email: '',
    firstName: '',
    lastName: '',
  });

  const update = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const toggleAmenity = (a) => {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a],
    }));
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else setSubmitted(true);
  };

  const handleBack = () => setStep(s => s - 1);

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
            <div className="text-6xl mb-5">🙌</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Primili smo vašu prijavu!</h2>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Hvala, <strong>{form.firstName}</strong>! Lično ćemo vam se javiti na <strong>{form.email}</strong> u roku od 24 sata.
            </p>
            <div className="bg-brand-50 border border-brand-100 rounded-xl p-5 mb-6 text-left">
              <h4 className="font-semibold text-brand-800 mb-3">Šta se dešava dalje?</h4>
              <div className="space-y-2.5">
                {[
                  'Pregledamo vašu prijavu (24h)',
                  'Javimo vam se direktno',
                  'Dogovaramo fotografiranje',
                  'Postavljamo oglase na platforme',
                  'Prve rezervacije kreću!',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <div className="w-5 h-5 bg-brand-600 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <Link to="/" className="btn-primary block w-full text-center">Nazad na Početnu</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="gradient-hero text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-sm mb-4">
            <Rocket className="w-4 h-4 text-accent-400" />
            <span>Tražimo prve partnere u BiH</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Prijavite Vaš Smještaj</h1>
          <p className="text-brand-200 max-w-xl mx-auto">
            Kao startup koji tek počinje, svaki partner nam je poseban. Prvim partnerima posvećujemo punu pažnju i nudimo fleksibilne uvjete.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card p-6">
              <h3 className="font-bold text-gray-900 mb-5">Zašto BookBiH?</h3>
              <div className="space-y-4">
                {BENEFITS.map(b => (
                  <div key={b.title} className="flex gap-3">
                    <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                      <b.icon className="w-4 h-4 text-brand-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{b.title}</div>
                      <div className="text-xs text-gray-500">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-6 text-white">
              <div className="text-2xl font-bold mb-1">€0</div>
              <div className="text-brand-200 text-sm mb-4">Troškovi registracije</div>
              <div className="space-y-2 text-sm">
                {['Provizija samo na zaradu', 'Fleksibilni uvjeti', 'Bez ekskluzivnosti', 'Besplatno fotografiranje'].map(i => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-green-300" />{i}
                  </div>
                ))}
              </div>
            </div>

            {/* Honest note */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
              <div className="text-2xl mb-2">👋</div>
              <p className="text-sm text-amber-800 font-medium mb-1">Iskreno o nama</p>
              <p className="text-xs text-amber-700 leading-relaxed">
                Upravo smo u startu — nemate fake recenzija, nemamo 1000+ klijenata. Imate tim koji radi naporno i koji se lično brine za svaki smještaj.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card overflow-hidden">
              {/* Step indicator */}
              <div className="bg-gray-50 border-b border-gray-100 px-6 py-4">
                <div className="flex items-center gap-2">
                  {STEPS.map((s, i) => (
                    <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? 'bg-brand-600 text-white' : i === step ? 'bg-brand-600 text-white ring-4 ring-brand-100' : 'bg-gray-200 text-gray-400'}`}>
                        {i < step ? <Check className="w-4 h-4" /> : i + 1}
                      </div>
                      <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-brand-600' : 'text-gray-400'}`}>{s}</span>
                      {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 hidden sm:block ${i < step ? 'bg-brand-600' : 'bg-gray-200'}`} />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8">
                {step === 0 && (
                  <div className="space-y-5">
                    <h3 className="text-xl font-bold text-gray-900">Recite nam o vašem smještaju</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Vaše ime</label>
                        <input value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="Ana" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Vaše prezime</label>
                        <input value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="Kovač" className="input-field" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Naziv smještaja</label>
                      <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="npr. Vila Sunce Neum" className="input-field" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Tip smještaja</label>
                        <select value={form.type} onChange={e => update('type', e.target.value)} className="input-field">
                          <option value="">Odaberite tip</option>
                          {TYPE_OPTIONS.map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Lokacija</label>
                        <select value={form.location} onChange={e => update('location', e.target.value)} className="input-field">
                          <option value="">Odaberite lokaciju</option>
                          {LOCATION_OPTIONS.map(l => <option key={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Adresa</label>
                      <input value={form.address} onChange={e => update('address', e.target.value)} placeholder="Ulica, Grad, Poštanski broj" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Opis smještaja</label>
                      <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={4} placeholder="Opišite vaš smještaj, posebnosti i šta gosti mogu očekivati..." className="input-field resize-none" />
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900">Detalji i sadržaji</h3>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: 'Spavaće sobe', key: 'beds', min: 1, max: 12 },
                        { label: 'Kupaonice', key: 'baths', min: 1, max: 8 },
                        { label: 'Max gostiju', key: 'guests', min: 1, max: 20 },
                      ].map(f => (
                        <div key={f.key}>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                            <button onClick={() => update(f.key, Math.max(f.min, form[f.key] - 1))}
                              className="px-3 py-2.5 text-gray-500 hover:bg-gray-50 text-lg font-bold">−</button>
                            <span className="flex-1 text-center font-semibold text-gray-900">{form[f.key]}</span>
                            <button onClick={() => update(f.key, Math.min(f.max, form[f.key] + 1))}
                              className="px-3 py-2.5 text-gray-500 hover:bg-gray-50 text-lg font-bold">+</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Sadržaji</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {AMENITY_OPTIONS.map(a => (
                          <button key={a} onClick={() => toggleAmenity(a)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border transition-all text-left ${form.amenities.includes(a) ? 'bg-brand-50 border-brand-400 text-brand-700' : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'}`}>
                            {form.amenities.includes(a) && <Check className="w-3.5 h-3.5 shrink-0" />}
                            {a}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900">Fotografije & Cijene</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Fotografije smještaja</label>
                      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-brand-300 transition-colors cursor-pointer group">
                        <Upload className="w-10 h-10 text-gray-300 group-hover:text-brand-400 mx-auto mb-3 transition-colors" />
                        <p className="text-sm text-gray-500">Povucite fotografije ovdje ili kliknite za upload</p>
                        <p className="text-xs text-gray-400 mt-1">JPG, PNG do 10MB</p>
                      </div>
                      <p className="text-xs text-brand-600 mt-2 flex items-center gap-1">
                        <Camera className="w-3.5 h-3.5" /> Ili mi organiziramo BESPLATNO profesionalno fotografiranje.
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Predložena cijena po noći (€)</label>
                      <input type="number" value={form.pricePerNight} onChange={e => update('pricePerNight', e.target.value)}
                        placeholder="npr. 120" className="input-field" />
                      <p className="text-xs text-gray-400 mt-1">Naš sistem će optimizirati cijene prema tržištu.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                        <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="vas@email.com" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Broj telefona</label>
                        <input type="tel" value={form.phoneNumber} onChange={e => update('phoneNumber', e.target.value)} placeholder="+387 61 000 000" className="input-field" />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <h3 className="text-xl font-bold text-gray-900">Pregledajte Prijavu</h3>
                    <div className="bg-gray-50 rounded-2xl divide-y divide-gray-100">
                      {[
                        ['Ime i Prezime', `${form.firstName} ${form.lastName}`],
                        ['Naziv smještaja', form.name || '—'],
                        ['Tip', form.type || '—'],
                        ['Lokacija', form.location || '—'],
                        ['Spavaće sobe', form.beds],
                        ['Kupaonice', form.baths],
                        ['Max Gostiju', form.guests],
                        ['Cijena/Noć', form.pricePerNight ? `€${form.pricePerNight}` : 'Dogovoriti'],
                        ['Email', form.email || '—'],
                        ['Telefon', form.phoneNumber || '—'],
                        ['Sadržaji', form.amenities.length > 0 ? form.amenities.join(', ') : 'Nije odabrano'],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between items-start px-4 py-3 text-sm">
                          <span className="text-gray-500 font-medium">{k}</span>
                          <span className="text-gray-900 text-right max-w-xs">{String(v)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800 flex items-start gap-3">
                      <Rocket className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold mb-1">Lično ćemo vas kontaktirati</p>
                        <p>Budući da smo tek u startu, svaki partner dobiva direktnu komunikaciju s nama — ne automatske emailove.</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                  {step > 0 ? (
                    <button onClick={handleBack} className="btn-secondary text-sm py-2.5">← Nazad</button>
                  ) : (
                    <div />
                  )}
                  <button onClick={handleNext} className="btn-primary flex items-center gap-2 text-sm">
                    {step === STEPS.length - 1 ? 'Pošalji Prijavu' : 'Nastavi'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

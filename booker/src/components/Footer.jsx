import { Link } from 'react-router-dom';
import { Building2, Phone, Mail, MapPin, Instagram, Facebook, Rocket } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Book<span className="text-brand-400">BiH</span></span>
              <span className="text-xs bg-accent-500 text-white px-1.5 py-0.5 rounded font-semibold">BETA</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Startup iz Bosne i Hercegovine koji pomaže vlasnicima smještaja da zarade više uz manje truda.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigacija</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/#kako-radi" className="hover:text-white transition-colors">Kako funkcionira</a></li>
              <li><a href="/#faq" className="hover:text-white transition-colors">Česta pitanja</a></li>
              <li><Link to="/list-property" className="hover:text-white transition-colors">Postanite Partner</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="mailto:info@bookbih.ba" className="hover:text-white transition-colors">info@bookbih.ba</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <span>+387 63 000 001</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>Bosna i Hercegovina</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link to="/list-property" className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
                <Rocket className="w-4 h-4" /> Postanite Partner
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; 2026 BookBiH. Sva prava pridržana.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Politika Privatnosti</a>
            <a href="#" className="hover:text-white transition-colors">Uvjeti Korištenja</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

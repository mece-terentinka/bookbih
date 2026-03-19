import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2, Rocket } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-brand-200 transition-shadow">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl text-gray-900">
                Book<span className="text-brand-600">BiH</span>
              </span>
              <span className="ml-2 text-xs bg-accent-500 text-white px-1.5 py-0.5 rounded font-semibold align-middle">BETA</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <a href="/#kako-radi" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              Kako funkcionira
            </a>
            <a href="/#faq" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              FAQ
            </a>
            <a href="mailto:info@bookbih.ba" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              Kontakt
            </a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/list-property" className="btn-primary text-sm py-2 px-5 flex items-center gap-2">
              <Rocket className="w-4 h-4" /> Postanite Partner
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-3 border-t border-gray-100 animate-in">
            <div className="flex flex-col gap-1 pb-3">
              <a href="/#kako-radi" onClick={() => setOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Kako funkcionira</a>
              <a href="/#faq" onClick={() => setOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">FAQ</a>
              <a href="mailto:info@bookbih.ba" onClick={() => setOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Kontakt</a>
              <Link to="/list-property" onClick={() => setOpen(false)} className="btn-primary text-sm mt-2 text-center flex items-center justify-center gap-2">
                <Rocket className="w-4 h-4" /> Postanite Partner
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white font-bold text-lg mb-4">ElektrikerStellenangebote.de</h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Die führende Jobbörse für das Elektrohandwerk in Deutschland. Wir verbinden qualifizierte Fachkräfte mit Top-Unternehmen.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Für Bewerber</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/jobs" className="hover:text-amber-500 transition-colors">Alle Jobs ansehen</Link></li>
              <li><Link to="/karriere-ratgeber" className="hover:text-amber-500 transition-colors">Gehaltsvergleich</Link></li>
              <li><Link to="/karriere-ratgeber" className="hover:text-amber-500 transition-colors">Karriere-Ratgeber</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Für Arbeitgeber</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/arbeitgeber" className="hover:text-amber-500 transition-colors">Stelle schalten</Link></li>
              <li><Link to="/arbeitgeber" className="hover:text-amber-500 transition-colors">Preise & Pakete</Link></li>
              <li><Link to="/arbeitgeber" className="hover:text-amber-500 transition-colors">Arbeitgeber-Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/impressum" className="hover:text-amber-500 transition-colors">Impressum</Link></li>
              <li><Link to="/impressum" className="hover:text-amber-500 transition-colors">Datenschutz</Link></li>
              <li><Link to="/impressum" className="hover:text-amber-500 transition-colors">AGB</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ElektrikerStellenangebote.de. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

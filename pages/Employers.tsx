import React from 'react';
import { CheckCircle } from 'lucide-react';
import Seo from '../components/Seo';

const Employers: React.FC = () => (
  <div className="py-20 bg-white">
    <Seo
      title="Elektro-Fachkräfte finden | Stellenanzeige schalten"
      description="Erreichen Sie qualifizierte Elektriker, Elektroniker und Mechatroniker über die spezialisierte Nischen-Jobbörse für das Elektrohandwerk."
      path="/arbeitgeber"
    />
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">Finden Sie die besten Fachkräfte</h1>
      <p className="text-xl text-slate-600 mb-12">
        ElektrikerStellenangebote.de ist die spezialisierte Nischen-Jobbörse.
        Erreichen Sie genau die Kandidaten, die Sie suchen – ohne Streuverluste.
      </p>

      <div className="grid md:grid-cols-2 gap-8 text-left mb-16">
        <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
          <h3 className="text-xl font-bold mb-4">Basis Inserat</h3>
          <div className="text-3xl font-bold text-slate-900 mb-6">199€ <span className="text-sm text-slate-500 font-normal">/ 30 Tage</span></div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-slate-700"><CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Laufzeit 30 Tage</li>
            <li className="flex items-center text-slate-700"><CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Firmenlogo inklusive</li>
            <li className="flex items-center text-slate-700"><CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Standard Reichweite</li>
          </ul>
          <button className="w-full border-2 border-slate-900 text-slate-900 font-bold py-3 rounded-lg hover:bg-slate-900 hover:text-white transition-colors">
            Auswählen
          </button>
        </div>
        <div className="bg-slate-900 p-8 rounded-xl border border-slate-900 text-white transform scale-105 shadow-xl">
          <div className="bg-amber-500 text-xs font-bold inline-block px-2 py-1 rounded mb-4">BELIEBT</div>
          <h3 className="text-xl font-bold mb-4">Premium Inserat</h3>
          <div className="text-3xl font-bold mb-6">349€ <span className="text-sm text-slate-400 font-normal">/ 60 Tage</span></div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-slate-300"><CheckCircle className="w-5 h-5 text-amber-500 mr-2" /> Laufzeit 60 Tage</li>
            <li className="flex items-center text-slate-300"><CheckCircle className="w-5 h-5 text-amber-500 mr-2" /> Top-Listing (ganz oben)</li>
            <li className="flex items-center text-slate-300"><CheckCircle className="w-5 h-5 text-amber-500 mr-2" /> Social Media Boost</li>
            <li className="flex items-center text-slate-300"><CheckCircle className="w-5 h-5 text-amber-500 mr-2" /> E-Mail Push an Bewerber</li>
          </ul>
          <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg transition-colors shadow-lg">
            Jetzt schalten
          </button>
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">Sie haben Fragen?</h2>
        <p className="mb-6">Unser Team hilft Ihnen gerne bei der Erstellung der perfekten Stellenanzeige.</p>
        <a href="mailto:info@elektrikerstellenangebote.de" className="text-blue-600 font-bold underline">Kontakt aufnehmen</a>
      </div>
    </div>
  </div>
);

export default Employers;

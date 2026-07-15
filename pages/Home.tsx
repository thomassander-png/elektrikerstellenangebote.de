import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, CheckCircle, ArrowRight, Star, Zap } from 'lucide-react';
import JobCard from '../components/JobCard';
import Seo from '../components/Seo';
import { MOCK_JOBS } from '../constants';

const handleApply = (id: string) => {
  alert(`Bewerbungsprozess für Job-ID ${id} würde hier starten.`);
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ElektrikerStellenangebote.de',
  url: 'https://elektrikerstellenangebote.de',
  description: 'Spezialisierte Jobbörse für Elektriker, Elektroniker und Mechatroniker in Deutschland.',
  parentOrganization: {
    '@type': 'Organization',
    name: 'track by track GmbH',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Schliemannstr. 23',
    addressLocality: 'Berlin',
    postalCode: '10437',
    addressCountry: 'DE',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+49-30-403665430',
    email: 'info@famefact.com',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ElektrikerStellenangebote.de',
  url: 'https://elektrikerstellenangebote.de',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://elektrikerstellenangebote.de/jobs?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
};

const Home: React.FC = () => {
  return (
    <>
      <Seo
        title="Elektriker Jobs & Stellenangebote | Karriere im Handwerk"
        description="Finden Sie die besten Jobs als Elektriker, Elektroniker und Mechatroniker. Stellenangebote in Ihrer Region. Ratgeber für Ausbildung, Gehalt und Weiterbildung."
        path="/"
        jsonLd={[organizationSchema, websiteSchema]}
      />
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=80&auto=format&fit=crop"
            alt="Elektriker installiert Verkabelung mit Schutzhelm"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-block bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-wider">
              #1 Jobbörse für das Handwerk
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Jobs mit Spannung. <br/>
              <span className="text-blue-400">Karriere mit Zukunft.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Finden Sie die besten Stellenangebote für Elektriker, Elektroniker und Mechatroniker in Ihrer Region. Direktbewerbung ohne Lebenslauf-Chaos.
            </p>

            <form action="/jobs" method="get" className="bg-white p-2 rounded-lg shadow-xl flex flex-col md:flex-row gap-2 max-w-2xl">
              <div className="flex-1 relative flex items-center border-b md:border-b-0 md:border-r border-slate-200 px-2">
                <Search className="w-5 h-5 text-slate-400 ml-2" />
                <input
                  type="text"
                  name="q"
                  placeholder="Jobtitel oder Stichwort"
                  className="w-full p-3 text-slate-800 focus:outline-none"
                />
              </div>
              <div className="flex-1 relative flex items-center px-2">
                <MapPin className="w-5 h-5 text-slate-400 ml-2" />
                <input
                  type="text"
                  name="ort"
                  placeholder="Ort oder PLZ"
                  className="w-full p-3 text-slate-800 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-md transition-colors whitespace-nowrap"
              >
                Jobs suchen
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Featured Benefits Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Warum ElektrikerStellenangebote.de?</h2>
            <p className="mt-4 text-slate-600">Wir sind spezialisiert auf die Bedürfnisse der Elektro-Branche.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Geprüfte Arbeitgeber</h3>
              <p className="text-slate-600">Nur seriöse Handwerksbetriebe und Industrieunternehmen. Keine Zeitarbeitsfallen.</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Top Gehälter</h3>
              <p className="text-slate-600">Transparente Gehaltsangaben bei vielen Stellenanzeigen. Finde, was du verdienst.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Schnelle Bewerbung</h3>
              <p className="text-slate-600">Oft reicht ein Kurprofil. Bewirb dich in unter 2 Minuten mobil vom Smartphone.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Jobs Preview */}
      <div className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Aktuelle Top-Jobs</h2>
              <p className="text-slate-600 mt-2">Die neuesten Angebote aus unserem Netzwerk.</p>
            </div>
            <Link
              to="/jobs"
              className="hidden md:flex items-center text-blue-600 font-semibold hover:underline"
            >
              Alle Jobs ansehen <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="space-y-4">
            {MOCK_JOBS.slice(0, 3).map(job => (
              <JobCard key={job.id} job={job} onApply={handleApply} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/jobs"
              className="text-blue-600 font-semibold flex items-center justify-center mx-auto"
            >
              Alle Jobs ansehen <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Content Teaser */}
      <div className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1635335874521-7987db781153?w=800&q=80&auto=format&fit=crop"
              alt="Elektrische Verkabelung an einem Verteilerkasten"
              className="rounded-xl shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Wissen für deine Karriere</h2>
            <p className="text-slate-600 mb-6 text-lg">
              Vom Azubi bis zum Meister – unser Karriere-Guide begleitet dich. Erfahre alles über Weiterbildungsmöglichkeiten,
              Gehaltsverhandlungen und die neuesten Trends der Branche wie Smart Home und E-Mobilität.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-slate-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Gehaltsvergleich für alle Bundesländer
              </li>
              <li className="flex items-center text-slate-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Ratgeber: Meisterschule vs. Techniker
              </li>
              <li className="flex items-center text-slate-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Tipps für die perfekte Bewerbung
              </li>
            </ul>
            <Link
              to="/karriere-ratgeber"
              className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Zum Karriere-Ratgeber
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

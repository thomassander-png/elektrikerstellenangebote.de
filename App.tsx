import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import JobCard from './components/JobCard';
import CareerGuide from './components/CareerGuide';
import Impressum from './components/Impressum';
import Footer from './components/Footer';
import { MOCK_JOBS } from './constants';
import { ViewState } from './types';
import { Search, MapPin, CheckCircle, ArrowRight, Star, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const filteredJobs = MOCK_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(locationTerm.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const handleApply = (id: string) => {
    alert(`Bewerbungsprozess für Job-ID ${id} würde hier starten.`);
  };

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Elektriker bei der Arbeit" 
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
            
            {/* Quick Search Box */}
            <div className="bg-white p-2 rounded-lg shadow-xl flex flex-col md:flex-row gap-2 max-w-2xl">
              <div className="flex-1 relative flex items-center border-b md:border-b-0 md:border-r border-slate-200 px-2">
                <Search className="w-5 h-5 text-slate-400 ml-2" />
                <input 
                  type="text" 
                  placeholder="Jobtitel oder Stichwort" 
                  className="w-full p-3 text-slate-800 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex-1 relative flex items-center px-2">
                <MapPin className="w-5 h-5 text-slate-400 ml-2" />
                <input 
                  type="text" 
                  placeholder="Ort oder PLZ" 
                  className="w-full p-3 text-slate-800 focus:outline-none"
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                />
              </div>
              <button 
                onClick={() => setCurrentView('JOBS')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-md transition-colors whitespace-nowrap"
              >
                Jobs suchen
              </button>
            </div>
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
            <button 
              onClick={() => setCurrentView('JOBS')}
              className="hidden md:flex items-center text-blue-600 font-semibold hover:underline"
            >
              Alle Jobs ansehen <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="space-y-4">
            {MOCK_JOBS.slice(0, 3).map(job => (
              <JobCard key={job.id} job={job} onApply={handleApply} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <button 
                onClick={() => setCurrentView('JOBS')}
                className="text-blue-600 font-semibold flex items-center justify-center mx-auto"
            >
                Alle Jobs ansehen <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Teaser */}
      <div className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
                <img 
                    src="https://picsum.photos/800/600?grayscale" 
                    alt="Elektriker plant Installation" 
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
                <button 
                    onClick={() => setCurrentView('CAREER_GUIDE')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                >
                    Zum Karriere-Ratgeber
                </button>
            </div>
        </div>
      </div>
    </>
  );

  const renderJobs = () => (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Aktuelle Stellenangebote</h1>
        
        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Suchbegriff</label>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="z.B. Elektroniker" 
                className="w-full border border-slate-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ort</label>
              <input 
                type="text" 
                value={locationTerm}
                onChange={(e) => setLocationTerm(e.target.value)}
                placeholder="z.B. Berlin" 
                className="w-full border border-slate-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="flex items-end">
               <button className="w-full bg-slate-900 text-white p-2 rounded-md hover:bg-slate-800 transition-colors">Filter anwenden</button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <JobCard key={job.id} job={job} onApply={handleApply} />
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border border-slate-200 border-dashed">
                <p className="text-slate-500">Keine Jobs gefunden, die Ihren Kriterien entsprechen.</p>
                <button onClick={() => {setSearchTerm(''); setLocationTerm('');}} className="text-blue-600 mt-2 hover:underline">Filter zurücksetzen</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderEmployers = () => (
    <div className="py-20 bg-white">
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
            <button className="text-blue-600 font-bold underline">Kontakt aufnehmen</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navigation currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-grow">
        {currentView === 'HOME' && renderHome()}
        {currentView === 'JOBS' && renderJobs()}
        {currentView === 'EMPLOYERS' && renderEmployers()}
        {currentView === 'CAREER_GUIDE' && <CareerGuide />}
        {currentView === 'IMPRESSUM' && <Impressum />}
      </main>

      <Footer setView={setCurrentView} />
    </div>
  );
};

export default App;
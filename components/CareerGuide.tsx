import React from 'react';
import { TrendingUp, Zap, Book, Sun } from 'lucide-react';
import Seo from './Seo';
import { FAQS } from '../constants';

const CareerGuide: React.FC = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://elektrikerstellenangebote.de/' },
      { '@type': 'ListItem', position: 2, name: 'Karriere-Ratgeber', item: 'https://elektrikerstellenangebote.de/karriere-ratgeber' },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
      <Seo
        title="Karriere-Ratgeber für Elektriker | Gehalt, Ausbildung, Zukunft"
        description="Alles über Gehalt, Weiterbildung und Zukunftschancen im Elektrohandwerk. Der umfassende Ratgeber für Elektroniker-Karrieren in Deutschland."
        path="/karriere-ratgeber"
        jsonLd={[faqSchema, breadcrumbSchema]}
      />

      {/* Introduction */}
      <section className="text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Karriere im Elektrohandwerk: Der umfassende Ratgeber</h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Warum der Beruf des Elektronikers einer der sichersten und lukrativsten Karrierewege in Deutschland ist.
          Alles über Gehalt, Weiterbildung und Zukunftschancen.
        </p>
      </section>

      {/* SEO Section: Why become an electrician? */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
          <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
          Warum Elektroniker werden? Die goldenen Aussichten
        </h2>
        <div className="prose prose-slate max-w-none text-slate-700">
          <p className="mb-4">
            Das Elektrohandwerk bildet das Rückgrat der modernen Infrastruktur. Ohne Elektroniker gibt es keine Energiewende, keine E-Mobilität und kein Internet.
            Der Beruf hat sich in den letzten Jahren massiv gewandelt – weg vom einfachen „Schlitze klopfen“ hin zu High-Tech-Lösungen.
          </p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li><strong>Krisensicherheit:</strong> Handwerk hat goldenen Boden. Strom wird immer benötigt, und die Nachfrage nach Fachkräften übersteigt das Angebot bei weitem.</li>
            <li><strong>Zukunftstechnologien:</strong> Arbeite an vorderster Front der Energiewende (Photovoltaik, Wärmepumpen, Smart Home).</li>
            <li><strong>Gute Bezahlung:</strong> Durch den Fachkräftemangel steigen die Löhne kontinuierlich. Tarifverträge sichern faire Konditionen.</li>
            <li><strong>Vielseitigkeit:</strong> Vom Bau über die Industrie bis hin zur Programmierung von Steuerungen (KNX, SPS).</li>
          </ul>
        </div>
      </section>

      {/* GEO Section: Detailed Job Profiles */}
      <section>
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Die wichtigsten Berufsbilder im Überblick</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <Zap className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Elektroniker für Energie- & Gebäudetechnik</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Der "Klassiker". Du planst und installierst elektrotechnische Anlagen in Gebäuden. Von der Steckdose bis zur komplexen Lichtsteuerung und Solaranlage.
              <br/><br/>
              <strong>Ideal für:</strong> Allrounder, die gerne auf Baustellen und direkt beim Kunden arbeiten.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <Building className="w-10 h-10 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Elektroniker für Betriebstechnik</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Hier bist du meist in der Industrie tätig. Du wartest riesige Produktionsanlagen, programmierst Steuerungen und sorgst dafür, dass die Bänder nicht stillstehen.
              <br/><br/>
              <strong>Ideal für:</strong> Technik-Nerds, die gerne tief in Schaltpläne und Automatisierung eintauchen.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <Sun className="w-10 h-10 text-orange-500 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Solarteur / PV-Monteur</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Ein spezialisiertes Feld für die Installation von Photovoltaikanlagen und Speichersystemen. Oft eine Zusatzqualifikation für Dachdecker oder Elektriker.
              <br/><br/>
              <strong>Ideal für:</strong> Schwindelfreie Outdoor-Fans mit Interesse an erneuerbaren Energien.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <Book className="w-10 h-10 text-indigo-500 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">Informationselektroniker</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Fokus auf Bürosystemtechnik, Sicherheitstechnik (Alarmanlagen) und Telekommunikation.
              <br/><br/>
              <strong>Ideal für:</strong> Tüftler mit Feingefühl und IT-Affinität.
            </p>
          </div>
        </div>
      </section>

      {/* Salary Information */}
      <section className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Was verdient ein Elektriker?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-slate-800 p-6 rounded-lg">
              <p className="text-slate-400 text-sm mb-2 uppercase tracking-wide">Ausbildung (1.-4. Jahr)</p>
              <p className="text-3xl font-bold text-blue-400">800€ - 1.200€</p>
              <p className="text-xs text-slate-500 mt-2">pro Monat</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-blue-500/30">
              <p className="text-slate-400 text-sm mb-2 uppercase tracking-wide">Einstiegsgehalt</p>
              <p className="text-3xl font-bold text-white">2.800€ - 3.500€</p>
              <p className="text-xs text-slate-500 mt-2">pro Monat (Brutto)</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg">
              <p className="text-slate-400 text-sm mb-2 uppercase tracking-wide">Meister / Spezialist</p>
              <p className="text-3xl font-bold text-amber-400">4.500€ - 6.000€+</p>
              <p className="text-xs text-slate-500 mt-2">pro Monat (Brutto)</p>
            </div>
          </div>
          <p className="mt-8 text-sm text-slate-400 max-w-2xl mx-auto text-center">
            *Hinweis: Gehälter variieren stark je nach Bundesland, Tarifbindung, Unternehmensgröße und Spezialisierung. Angaben sind Schätzwerte basierend auf Marktdaten von 2024.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
      </section>

      {/* Market data section for GEO/authority */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
          <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
          Fachkräftemangel im Elektrohandwerk: Die Zahlen
        </h2>
        <div className="prose prose-slate max-w-none text-slate-700">
          <p className="mb-4">
            Die Bauelektrik ist von der Bundesagentur für Arbeit offiziell als bundesweiter <strong>Engpassberuf</strong> eingestuft
            (Engpasswert 2,7 von 3,0) – einer der höchsten Werte aller Handwerksberufe. Auch auf Meister- und Technikerebene
            gilt die Elektrotechnik separat als Engpassbereich (2,2 von 3,0).
          </p>
          <p className="mb-4">
            2026 gibt es bundesweit rund <strong>65.300 offene Stellen</strong> in den Elektrohandwerken. Der Rückgang seit dem
            Höchststand von 2023 (96.600 Stellen) betrifft dabei überwiegend gering qualifizierte Positionen: Hilfskräfte-Stellen
            sind um über die Hälfte zurückgegangen, während die Nachfrage nach Meistern und Facharbeitern nahezu stabil bleibt –
            qualifizierte Fachkräfte werden also relativ gesehen noch knapper.
          </p>
          <p className="mb-4">
            Regional gibt es deutliche Unterschiede: Elektroniker verdienen in Stuttgart im Schnitt rund 44.700 € im Jahr,
            in Berlin rund 38.300 € und in Bochum rund 38.600 € – Süddeutschland und Industrieregionen zahlen spürbar mehr.
            Im Photovoltaik-Handwerk berichten 82 % der befragten Installationsbetriebe in Baden-Württemberg von akutem
            Fachkräftemangel.
          </p>
          <p className="text-xs text-slate-400 mt-6">
            Quellen: Bundesagentur für Arbeit (Engpassanalyse 2024), ZVEH/elektrowirtschaft.de, StepStone Gehaltsdaten, photovoltaik-bw.de.
          </p>
        </div>
      </section>

      {/* FAQ for SEO/GEO schema mapping */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Häufig gestellte Fragen (FAQ)</h2>
        <div className="space-y-4">
          {FAQS.map(faq => (
            <details key={faq.question} className="group bg-white rounded-lg border border-slate-200 open:border-blue-200">
              <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-900">
                <span>{faq.question}</span>
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="group-open:animate-fadeIn p-4 pt-0 text-slate-600">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}

// Icon helper
function Building(props: any) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="22.01"></line><line x1="15" y1="22" x2="15" y2="22.01"></line><line x1="9" y1="18" x2="9" y2="18.01"></line><line x1="15" y1="18" x2="15" y2="18.01"></line><line x1="9" y1="14" x2="9" y2="14.01"></line><line x1="15" y1="14" x2="15" y2="14.01"></line><line x1="9" y1="10" x2="9" y2="10.01"></line><line x1="15" y1="10" x2="15" y2="10.01"></line><line x1="9" y1="6" x2="9" y2="6.01"></line><line x1="15" y1="6" x2="15" y2="6.01"></line></svg>
}

export default CareerGuide;

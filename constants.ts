import { JobListing, JobType, FaqItem } from './types';

export const MOCK_JOBS: JobListing[] = [
  {
    id: '1',
    title: 'Elektroniker für Energie- und Gebäudetechnik (m/w/d)',
    company: 'VoltMaster GmbH',
    location: 'Berlin',
    salaryRange: '45.000€ - 55.000€',
    type: JobType.FULL_TIME,
    postedDate: 'Vor 2 Tagen',
    datePostedISO: '2026-07-05',
    description: 'Wir suchen einen erfahrenen Elektroniker für Großprojekte im Berliner Raum. Firmenwagen inklusive.',
    tags: ['Gebäudetechnik', 'Montage', 'Kundendienst'],
    isPremium: true,
    isExample: true
  },
  {
    id: '2',
    title: 'Meister Elektrotechnik (m/w/d) als Teamleiter',
    company: 'Kraftstrom Nord',
    location: 'Hamburg',
    salaryRange: '60.000€ - 75.000€',
    type: JobType.FULL_TIME,
    postedDate: 'Heute',
    datePostedISO: '2026-07-07',
    description: 'Leiten Sie unser Team von 10 Technikern. Planung, Überwachung und Abnahme von Industrieanlagen.',
    tags: ['Führungsposition', 'Industrie', 'Planung'],
    isPremium: true,
    isExample: true
  },
  {
    id: '3',
    title: 'Azubi zum Elektroniker (m/w/d)',
    company: 'Elektro Müller & Söhne',
    location: 'München',
    salaryRange: 'Tarifgebunden',
    type: JobType.APPRENTICESHIP,
    postedDate: 'Vor 1 Woche',
    datePostedISO: '2026-06-30',
    description: 'Starte deine Karriere bei einem Traditionsunternehmen. Wir bieten Übernahmegarantie bei guten Leistungen.',
    tags: ['Ausbildung', 'Handwerk', 'Zukunft'],
    isPremium: false,
    isExample: true
  },
  {
    id: '4',
    title: 'Servicetechniker für Windkraftanlagen (m/w/d)',
    company: 'GreenEnergy Solutions',
    location: 'Bundesweit / Nordsee',
    salaryRange: '55.000€ + Zulagen',
    type: JobType.FULL_TIME,
    postedDate: 'Vor 3 Tagen',
    datePostedISO: '2026-07-04',
    description: 'Arbeiten wo andere Urlaub machen – oder auf hoher See. Höhentauglichkeit erforderlich.',
    tags: ['Erneuerbare Energien', 'Montage', 'Reisebereitschaft'],
    isPremium: false,
    isExample: true
  },
  {
    id: '5',
    title: 'Elektrohelfer / Quereinsteiger (m/w/d)',
    company: 'BauProfis AG',
    location: 'Frankfurt am Main',
    salaryRange: '32.000€ - 38.000€',
    type: JobType.FULL_TIME,
    postedDate: 'Vor 5 Tagen',
    datePostedISO: '2026-07-02',
    description: 'Unterstützung unserer Fachkräfte bei der Kabelverlegung und Schlitzarbeiten. Keine Vorkenntnisse nötig.',
    tags: ['Quereinstieg', 'Bau', 'Baustelle'],
    isPremium: false,
    isExample: true
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Was verdient ein Elektroniker für Energie- und Gebäudetechnik?",
    answer: "Das Einstiegsgehalt liegt oft zwischen 32.000 € und 38.000 € brutto im Jahr. Mit Berufserfahrung steigt dies auf 40.000 € bis 55.000 €. Als Meister oder in der Industrie sind Gehälter über 65.000 € möglich."
  },
  {
    question: "Welche Voraussetzungen brauche ich für eine Ausbildung?",
    answer: "Meist wird ein qualifizierter Hauptschulabschluss oder die Mittlere Reife erwartet. Gute Noten in Mathe und Physik sowie handwerkliches Geschick sind von Vorteil."
  },
  {
    question: "Wie sieht die Zukunft als Elektriker aus?",
    answer: "Exzellent. Durch die Energiewende (Photovoltaik, E-Mobilität, Wärmepumpen) und Smart Home Technologien ist der Bedarf an Fachkräften riesig und krisensicher."
  },
  {
    question: "Was kostet eine Stellenanzeige auf ElektrikerStellenangebote.de?",
    answer: "Für Arbeitgeber bieten wir verschiedene Pakete an, beginnend ab 199€ für 30 Tage. Für Bewerber ist die Nutzung der Plattform komplett kostenlos."
  }
];
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MapPin, Euro, Clock, Building, ArrowLeft } from 'lucide-react';
import { MOCK_JOBS } from '../constants';
import { JobType } from '../types';
import Seo from '../components/Seo';
import { parseSalaryRange, addDaysISO } from '../utils';

const EMPLOYMENT_TYPE_MAP: Record<JobType, string> = {
  [JobType.FULL_TIME]: 'FULL_TIME',
  [JobType.PART_TIME]: 'PART_TIME',
  [JobType.APPRENTICESHIP]: 'OTHER',
  [JobType.FREELANCE]: 'CONTRACTOR',
};

const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const job = MOCK_JOBS.find(j => j.id === id);

  if (!job) {
    return <Navigate to="/jobs" replace />;
  }

  const salary = parseSalaryRange(job.salaryRange);

  const jobPostingSchema = job.isExample ? undefined : {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    identifier: {
      '@type': 'PropertyValue',
      name: job.company,
      value: job.id,
    },
    datePosted: job.datePostedISO,
    validThrough: addDaysISO(job.datePostedISO, 30),
    employmentType: EMPLOYMENT_TYPE_MAP[job.type],
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
        addressCountry: 'DE',
      },
    },
    ...(salary ? {
      baseSalary: {
        '@type': 'MonetaryAmount',
        currency: 'EUR',
        value: {
          '@type': 'QuantitativeValue',
          minValue: salary.min,
          maxValue: salary.max,
          unitText: 'YEAR',
        },
      },
    } : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://elektrikerstellenangebote.de/' },
      { '@type': 'ListItem', position: 2, name: 'Stellenangebote', item: 'https://elektrikerstellenangebote.de/jobs' },
      { '@type': 'ListItem', position: 3, name: job.title, item: `https://elektrikerstellenangebote.de/jobs/${job.id}` },
    ],
  };

  const jsonLd = jobPostingSchema ? [jobPostingSchema, breadcrumbSchema] : [breadcrumbSchema];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Seo
        title={`${job.title} bei ${job.company} | ElektrikerStellenangebote.de`}
        description={job.description}
        path={`/jobs/${job.id}`}
        jsonLd={jsonLd}
      />
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/jobs" className="inline-flex items-center text-blue-600 font-medium mb-6 hover:underline">
          <ArrowLeft className="w-4 h-4 mr-1" /> Zurück zur Übersicht
        </Link>

        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          {job.isExample && (
            <div className="bg-slate-100 border border-slate-200 text-slate-600 text-sm rounded-lg px-4 py-3 mb-6">
              Dies ist eine Beispiel-Anzeige zur Veranschaulichung. Die genannte Firma und Stelle sind nicht real.
            </div>
          )}
          <span className="text-slate-500 text-xs font-medium">{job.postedDate}</span>
          <h1 className="text-3xl font-bold text-slate-900 mt-2 mb-4">{job.title}</h1>

          <div className="flex flex-wrap gap-y-2 gap-x-4 mb-6 text-sm text-slate-600">
            <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-md">
              <Building className="w-4 h-4 mr-1.5 text-slate-400" /> {job.company}
            </div>
            <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-md">
              <MapPin className="w-4 h-4 mr-1.5 text-blue-500" /> {job.location}
            </div>
            <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-md">
              <Euro className="w-4 h-4 mr-1.5 text-green-600" /> {job.salaryRange}
            </div>
            <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-md">
              <Clock className="w-4 h-4 mr-1.5 text-slate-400" /> {job.type}
            </div>
          </div>

          <p className="text-slate-700 leading-relaxed mb-6">{job.description}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {job.tags.map(tag => (
              <span key={tag} className="text-xs text-slate-500 border border-slate-200 px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <button
            onClick={() => alert(`Bewerbungsprozess für Job-ID ${job.id} würde hier starten.`)}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Jetzt bewerben
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;

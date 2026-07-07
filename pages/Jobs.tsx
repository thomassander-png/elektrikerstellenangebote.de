import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobCard from '../components/JobCard';
import Seo from '../components/Seo';
import { MOCK_JOBS } from '../constants';

const handleApply = (id: string) => {
  alert(`Bewerbungsprozess für Job-ID ${id} würde hier starten.`);
};

const Jobs: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') ?? '');
  const [locationTerm, setLocationTerm] = useState(searchParams.get('ort') ?? '');

  const filteredJobs = MOCK_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(locationTerm.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const applyFilters = () => {
    const next = new URLSearchParams();
    if (searchTerm) next.set('q', searchTerm);
    if (locationTerm) next.set('ort', locationTerm);
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setLocationTerm('');
    setSearchParams({});
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Seo
        title="Aktuelle Elektriker-Stellenangebote | ElektrikerStellenangebote.de"
        description="Durchsuchen Sie aktuelle Stellenangebote für Elektriker, Elektroniker und Mechatroniker in ganz Deutschland."
        path="/jobs"
      />
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Aktuelle Stellenangebote</h1>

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
              <button onClick={applyFilters} className="w-full bg-slate-900 text-white p-2 rounded-md hover:bg-slate-800 transition-colors">Filter anwenden</button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <JobCard key={job.id} job={job} onApply={handleApply} />
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border border-slate-200 border-dashed">
              <p className="text-slate-500">Keine Jobs gefunden, die Ihren Kriterien entsprechen.</p>
              <button onClick={resetFilters} className="text-blue-600 mt-2 hover:underline">Filter zurücksetzen</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;

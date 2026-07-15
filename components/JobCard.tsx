import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Euro, Clock, Building, CheckCircle } from 'lucide-react';
import { JobListing } from '../types';

interface JobCardProps {
  job: JobListing;
  onApply: (id: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onApply }) => {
  return (
    <div className={`bg-white rounded-xl p-6 border transition-all duration-300 hover:shadow-lg ${job.isPremium ? 'border-amber-200 shadow-md ring-1 ring-amber-100' : 'border-slate-200'}`}>
      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {job.isExample && (
              <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full font-semibold">
                Beispiel-Anzeige
              </span>
            )}
            {job.isPremium && (
              <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Top Job
              </span>
            )}
            <span className="text-slate-500 text-xs font-medium">{job.postedDate}</span>
          </div>
          <Link to={`/jobs/${job.id}`}>
            <h3 className="text-xl font-bold text-slate-900 mb-1 hover:text-blue-600 cursor-pointer">
              {job.title}
            </h3>
          </Link>
          <div className="flex items-center text-slate-600 mb-4 font-medium">
            <Building className="w-4 h-4 mr-1.5" />
            {job.company}
          </div>

          <div className="flex flex-wrap gap-y-2 gap-x-4 mb-4 text-sm text-slate-500">
            <div className="flex items-center bg-slate-50 px-3 py-1 rounded-md">
              <MapPin className="w-4 h-4 mr-1.5 text-blue-500" />
              {job.location}
            </div>
            <div className="flex items-center bg-slate-50 px-3 py-1 rounded-md">
              <Euro className="w-4 h-4 mr-1.5 text-green-600" />
              {job.salaryRange}
            </div>
            <div className="flex items-center bg-slate-50 px-3 py-1 rounded-md">
              <Clock className="w-4 h-4 mr-1.5 text-slate-400" />
              {job.type}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {job.tags.map(tag => (
              <span key={tag} className="text-xs text-slate-500 border border-slate-200 px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-[140px]">
          <button
            onClick={() => onApply(job.id)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors text-center shadow-sm"
          >
            Bewerben
          </button>
          <Link
            to={`/jobs/${job.id}`}
            className="w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-medium py-2.5 px-4 rounded-lg transition-colors text-center text-sm"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;

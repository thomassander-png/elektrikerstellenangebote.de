import React, { useState } from 'react';
import { Menu, X, Zap, Briefcase, BookOpen, Building2 } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Jobbörse', value: 'JOBS' as ViewState, icon: Briefcase },
    { label: 'Für Arbeitgeber', value: 'EMPLOYERS' as ViewState, icon: Building2 },
    { label: 'Karriere-Ratgeber', value: 'CAREER_GUIDE' as ViewState, icon: BookOpen },
  ];

  const handleNav = (view: ViewState) => {
    setView(view);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('HOME')}>
            <div className="bg-blue-600 p-2 rounded-lg mr-2">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">Elektriker</span>
              <span className="font-light text-xl text-blue-600">Stellenangebote</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.value)}
                className={`flex items-center px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                  currentView === item.value
                    ? 'text-blue-600 bg-blue-50 rounded-md'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <item.icon className="w-4 h-4 mr-1.5" />
                {item.label}
              </button>
            ))}
            <button 
                onClick={() => handleNav('JOBS')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full font-medium text-sm transition-colors shadow-md transform hover:-translate-y-0.5"
            >
              Job finden
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="pt-2 pb-3 space-y-1 px-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.value)}
                className={`w-full flex items-center px-3 py-3 text-base font-medium rounded-md ${
                  currentView === item.value
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            ))}
            <button 
                onClick={() => handleNav('JOBS')}
                className="w-full mt-4 bg-amber-500 text-white px-3 py-3 rounded-lg font-medium text-center shadow"
            >
              Jetzt Job finden
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
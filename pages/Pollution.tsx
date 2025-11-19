import React from 'react';
import { AlertTriangle, ThermometerSun, CloudRain, Users, CheckCircle, List } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Pollution: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
      
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-red-400">{t.pol.title}</h1>
        <p className="text-slate-400 text-lg">{t.pol.subtitle}</p>
      </div>

      {/* Problem Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {t.pol.problems.map((item, idx) => (
          <div key={idx} className={`bg-slate-800/50 p-8 rounded-3xl border transition-colors ${
            idx === 0 ? 'border-red-500/20 hover:border-red-500/50' : 
            idx === 1 ? 'border-orange-500/20 hover:border-orange-500/50' : 
            'border-yellow-500/20 hover:border-yellow-500/50'
          }`}>
             {idx === 0 && <AlertTriangle className="w-12 h-12 text-red-500 mb-6" />}
             {idx === 1 && <ThermometerSun className="w-12 h-12 text-orange-500 mb-6" />}
             {idx === 2 && <CloudRain className="w-12 h-12 text-yellow-500 mb-6" />}
             <h3 className="text-xl font-bold mb-3">{item.title}</h3>
             <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Project Section */}
      <div className="glass-panel p-8 md:p-12 rounded-[2rem] border-l-8 rtl:border-l-0 rtl:border-r-8 border-blue-500 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="flex items-center gap-4 mb-8">
           <div className="p-4 bg-blue-600 rounded-2xl">
             <Users className="w-8 h-8 text-white" />
           </div>
           <div>
             <h2 className="text-3xl font-bold text-white">{t.pol.project.title}</h2>
             <p className="text-blue-300 font-medium">{t.pol.project.subtitle}</p>
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <List className="w-5 h-5 text-blue-400" /> {t.pol.project.points_title}
            </h3>
            <ul className="space-y-4 text-slate-300">
              {t.pol.project.points.map((point, i) => (
                <li key={i} className="flex gap-3">
                  <span className="font-bold text-blue-400">{i + 1}.</span> 
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-lg font-bold text-slate-200 mb-4 uppercase tracking-wider">{t.pol.project.criteria_title}</h3>
            <ul className="space-y-3">
              {t.pol.project.criteria.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Pollution;
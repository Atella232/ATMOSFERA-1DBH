import React, { useState } from 'react';
import { Wind, Flame, Droplets, Eye, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Experiment } from '../types';

const Experiments: React.FC = () => {
  const [activeExpIndex, setActiveExpIndex] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const { t } = useLanguage();

  const icons = [<Wind className="w-6 h-6" />, <Droplets className="w-6 h-6" />, <Flame className="w-6 h-6" />];

  // Merge translation data with icons
  const EXPERIMENTS: Experiment[] = t.exp.items.map((item, index) => ({
    ...item,
    id: index + 1,
    icon: icons[index]
  }));

  const currentExperiment = EXPERIMENTS[activeExpIndex];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Intro */}
      <div className="mb-12 bg-gradient-to-r from-blue-900/50 to-slate-900/50 p-8 rounded-3xl border border-blue-500/20">
        <h1 className="text-3xl font-bold mb-4">{t.exp.title}</h1>
        <p className="text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{__html: t.exp.subtitle}}></p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Menu */}
        <div className="lg:w-1/3 space-y-4">
          {EXPERIMENTS.map((exp, index) => (
            <button
              key={exp.id}
              onClick={() => { setActiveExpIndex(index); setShowExplanation(false); }}
              className={`w-full p-4 rounded-2xl text-left rtl:text-right transition-all flex items-center gap-4 border ${
                activeExpIndex === index
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-900/50' 
                  : 'bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-800'
              }`}
            >
              <div className={`p-2 rounded-lg ${activeExpIndex === index ? 'bg-white/20' : 'bg-slate-900'}`}>
                {exp.icon}
              </div>
              <span className="font-bold text-lg">{t.exp.session} {exp.id}</span>
            </button>
          ))}
        </div>

        {/* Active Experiment Display */}
        <div className="lg:w-2/3">
          <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-700 min-h-[500px] flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              {currentExperiment.icon}
            </div>

            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              {currentExperiment.title}
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-3">{t.exp.materials}</h3>
                <ul className="bg-slate-900/50 p-4 rounded-xl space-y-2 text-slate-300 text-sm border border-slate-700/50">
                  {currentExperiment.materials.map((m, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-green-400 uppercase tracking-wider mb-3">{t.exp.procedure}</h3>
                <ol className="space-y-3 text-slate-300 text-sm">
                  {currentExperiment.procedure.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-slate-700">
              {!showExplanation ? (
                <button 
                  onClick={() => setShowExplanation(true)}
                  className="w-full py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-colors"
                >
                  <Eye size={20} /> {t.exp.btn_show}
                </button>
              ) : (
                <div className="bg-blue-600/20 border border-blue-500/30 p-6 rounded-xl animate-fade-in-up">
                  <div className="flex items-start gap-4">
                    <HelpCircle className="text-blue-400 shrink-0 w-8 h-8 mt-1" />
                    <div>
                      <h4 className="font-bold text-blue-300 text-lg mb-2">{t.exp.explanation}</h4>
                      <p className="text-slate-200 leading-relaxed">{currentExperiment.explanation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiments;
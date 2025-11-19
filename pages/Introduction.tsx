import React from 'react';
import { Clock, ShieldCheck, Sun, Wind } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Introduction: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-20">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
          {t.intro.title}
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          {t.intro.subtitle}
        </p>
      </div>

      {/* Definition Cards - Flip Concept */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-3xl border-l-4 rtl:border-l-0 rtl:border-r-4 border-blue-500 relative overflow-hidden group">
          <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wind size={100} />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-blue-400">{t.intro.cards.atmos.title}</h2>
          <p className="text-slate-300 text-lg leading-relaxed" dangerouslySetInnerHTML={{__html: t.intro.cards.atmos.text}}></p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border-l-4 rtl:border-l-0 rtl:border-r-4 border-purple-500 relative overflow-hidden group">
          <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wind size={100} className="rotate-90"/>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-purple-400">{t.intro.cards.air.title}</h2>
          <p className="text-slate-300 text-lg leading-relaxed" dangerouslySetInnerHTML={{__html: t.intro.cards.air.text}}></p>
        </div>
      </div>

      {/* History Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400"><Clock /></div>
          <h2 className="text-3xl font-bold">{t.intro.history.title}</h2>
        </div>
        
        <div className="relative border-l-2 rtl:border-l-0 rtl:border-r-2 border-slate-700 ml-4 rtl:ml-0 rtl:mr-4 md:ml-8 md:rtl:mr-8 space-y-12">
          {t.intro.history.items.map((item, idx) => (
            <div key={idx} className="relative pl-8 rtl:pl-0 rtl:pr-8 md:pl-12 md:rtl:pr-12">
              <div className={`absolute -left-[9px] rtl:left-auto rtl:-right-[9px] top-0 w-4 h-4 rounded-full ring-4 ring-[#0f172a] ${idx === 0 ? 'bg-red-500' : idx === 1 ? 'bg-green-500' : 'bg-blue-500'}`} />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">{item.time}</span>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-slate-300 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Functions Section */}
      <section>
        <div className="flex items-center gap-3 mb-8">
           <div className="p-3 bg-cyan-500/20 rounded-xl text-cyan-400"><ShieldCheck /></div>
           <h2 className="text-3xl font-bold">{t.intro.functions.title}</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {t.intro.functions.items.map((item, idx) => (
            <div key={idx} className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
              {idx === 0 && <ShieldCheck className="w-10 h-10 text-blue-400 mb-4" />}
              {idx === 1 && <Sun className="w-10 h-10 text-orange-400 mb-4" />}
              {idx === 2 && <Wind className="w-10 h-10 text-green-400 mb-4" />}
              <h3 className="font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Introduction;
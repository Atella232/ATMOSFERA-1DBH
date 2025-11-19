import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Wind, FlaskConical, Factory, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Home: React.FC = () => {
  const { t, dir } = useLanguage();
  const isRtl = dir === 'rtl';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="flex flex-col justify-center items-center min-h-[85vh] px-4 text-center relative">
      <div className="max-w-5xl mx-auto space-y-10 animate-fade-in-up">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4 hover:bg-blue-500/20 transition-colors cursor-default">
          <span>🚀</span> {t.home.badge}
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">
          {t.home.title_line1} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-pulse-slow">
            {t.home.title_line2}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {t.home.subtitle}
        </p>

        {/* Main CTA */}
        <div className="flex justify-center">
          <Link 
            to="/geruzak" 
            className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center gap-3 shadow-lg shadow-blue-600/25 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              {t.home.start_btn} <ArrowIcon className="w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
          {[
            { to: "/sarrera", label: t.home.cards.intro, icon: <Wind className="w-6 h-6" />, color: "text-green-400", bg: "bg-green-500/10" },
            { to: "/konposizioa", label: t.home.cards.comp, icon: <Layers className="w-6 h-6" />, color: "text-purple-400", bg: "bg-purple-500/10" },
            { to: "/esperimentuak", label: t.home.cards.lab, icon: <FlaskConical className="w-6 h-6" />, color: "text-amber-400", bg: "bg-amber-500/10" },
            { to: "/kutsadura", label: t.home.cards.pol, icon: <Factory className="w-6 h-6" />, color: "text-red-400", bg: "bg-red-500/10" },
          ].map((item, idx) => (
            <Link 
              key={idx} 
              to={item.to} 
              className="glass-panel p-6 rounded-2xl hover:bg-slate-800/80 transition-all hover:-translate-y-1 group flex flex-col items-center gap-3"
            >
              <div className={`p-3 rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <span className="font-bold text-slate-300 group-hover:text-white">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
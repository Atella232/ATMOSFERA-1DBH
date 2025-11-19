import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { HelpCircle, Beaker } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GasData } from '../types';

const Composition: React.FC = () => {
  const { t } = useLanguage();

  const GAS_DATA: GasData[] = [
    { name: t.comp.gases[0].name, value: 78, color: '#3b82f6', desc: t.comp.gases[0].desc },
    { name: t.comp.gases[1].name, value: 21, color: '#10b981', desc: t.comp.gases[1].desc },
    { name: t.comp.gases[2].name, value: 0.9, color: '#a855f7', desc: t.comp.gases[2].desc },
    { name: t.comp.gases[3].name, value: 0.1, color: '#f59e0b', desc: t.comp.gases[3].desc },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex p-3 bg-blue-600/20 rounded-2xl text-blue-400 mb-4">
           <Beaker size={32} />
        </div>
        <h1 className="text-4xl font-bold mb-4">{t.comp.title}</h1>
        <p className="text-slate-400">{t.comp.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center bg-slate-800/30 p-8 rounded-3xl border border-slate-700">
        {/* Chart */}
        <div className="h-[400px] w-full flex items-center justify-center relative">
           <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={GAS_DATA}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={140}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {GAS_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle"/>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
               <span className="text-5xl font-black text-white">100%</span>
               <span className="block text-slate-400 text-sm">{t.comp.chart_label}</span>
            </div>
          </div>
        </div>

        {/* Info List */}
        <div className="space-y-4">
          {GAS_DATA.map((gas, idx) => (
            <div key={idx} className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl border border-slate-700 hover:bg-slate-800 transition-all hover:scale-[1.02] cursor-default">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-lg shrink-0" style={{ backgroundColor: gas.color, color: '#fff' }}>
                {gas.value}%
              </div>
              <div>
                <h4 className="font-bold text-xl text-white">{gas.name}</h4>
                <p className="text-slate-400 text-sm">{gas.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Question Box */}
      <div className="mt-12 p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex gap-4 items-start animate-fade-in-up">
        <HelpCircle className="text-amber-500 shrink-0 w-8 h-8" />
        <div>
          <h3 className="text-lg font-bold text-amber-400 mb-2">{t.comp.warning_title}</h3>
          <p className="text-slate-300 text-sm leading-relaxed" dangerouslySetInnerHTML={{__html: t.comp.warning_text}}></p>
        </div>
      </div>
    </div>
  );
};

export default Composition;
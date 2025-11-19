import React, { useState } from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Evaluation: React.FC = () => {
  const { t, dir } = useLanguage();
  const CHECKLIST_ITEMS = t.eval.items;

  const [checkedState, setCheckedState] = useState<boolean[]>(new Array(CHECKLIST_ITEMS.length).fill(false));

  const toggleCheck = (index: number) => {
    const updated = [...checkedState];
    updated[index] = !updated[index];
    setCheckedState(updated);
  };

  const progress = Math.round((checkedState.filter(Boolean).length / CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{t.eval.title}</h1>
        <p className="text-slate-400">{t.eval.subtitle}</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 bg-slate-800 rounded-full h-6 w-full overflow-hidden relative border border-slate-700">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-green-400 transition-all duration-700 ease-out flex items-center px-2"
          style={{ width: `${progress}%`, justifyContent: dir === 'rtl' ? 'flex-start' : 'flex-end' }}
        >
          <span className="text-xs font-bold text-black">{progress}%</span>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-md rounded-3xl border border-slate-700 overflow-hidden">
        <div className="p-6 md:p-8 space-y-2">
          {CHECKLIST_ITEMS.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => toggleCheck(idx)}
              className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                checkedState[idx] 
                  ? 'bg-green-500/10 border-green-500/30' 
                  : 'bg-transparent border-transparent hover:bg-slate-700/50'
              }`}
            >
               <div className={`shrink-0 transition-transform duration-300 ${checkedState[idx] ? 'scale-110' : 'scale-100'}`}>
                 {checkedState[idx] 
                   ? <CheckCircle className="w-6 h-6 text-green-400" /> 
                   : <Circle className="w-6 h-6 text-slate-500" />
                 }
               </div>
               <div className="flex-1">
                 <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">{item.category}</span>
                 <p className={`text-sm md:text-base transition-colors ${checkedState[idx] ? 'text-white font-medium' : 'text-slate-400'}`}>
                   {item.text}
                 </p>
               </div>
            </div>
          ))}
        </div>
        
        <div className="bg-slate-900 p-6 text-center border-t border-slate-700">
          {progress === 100 ? (
             <p className="text-green-400 font-bold text-lg animate-bounce">{t.eval.success}</p>
          ) : (
             <p className="text-slate-500 text-sm">{t.eval.pending}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Evaluation;
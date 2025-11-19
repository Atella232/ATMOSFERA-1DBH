import React from 'react';
import Atmosphere3D from '../components/Atmosphere3D';
import { useLanguage } from '../context/LanguageContext';

const Layers: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="w-full h-[calc(100vh-80px)] bg-black relative">
       <div className="absolute top-4 left-4 z-10 md:top-8 md:left-8 rtl:left-auto rtl:right-4 rtl:md:right-8 pointer-events-none">
         <h1 className="text-3xl font-bold text-white drop-shadow-lg">{t.layers.page_title}</h1>
         <p className="text-slate-300 text-sm max-w-md drop-shadow-md mt-2">
           {t.layers.page_desc}
         </p>
       </div>
       <Atmosphere3D />
    </div>
  );
};

export default Layers;
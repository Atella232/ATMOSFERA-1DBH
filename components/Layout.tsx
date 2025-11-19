import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { NavItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t, dir } = useLanguage();

  const NAV_ITEMS: NavItem[] = [
    { id: 'home', label: t.nav.home, path: '/' },
    { id: 'intro', label: t.nav.intro, path: '/sarrera' },
    { id: 'layers', label: t.nav.layers, path: '/geruzak' },
    { id: 'composition', label: t.nav.composition, path: '/konposizioa' },
    { id: 'experiments', label: t.nav.experiments, path: '/esperimentuak' },
    { id: 'pollution', label: t.nav.pollution, path: '/kutsadura' },
    { id: 'eval', label: t.nav.eval, path: '/ebaluazioa' },
  ];

  // Handle Direction
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <div className={`min-h-screen bg-[#0f172a] text-slate-100 relative overflow-x-hidden ${dir === 'rtl' ? 'font-sans' : ''}`}>
       {/* Background Elements */}
       <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-700/50 bg-[#0f172a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-2 group rtl:flex-row-reverse">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                <Globe className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight">Atmosfera<span className="text-blue-400 font-light">3D</span></span>
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-4 rtl:gap-6">
              {NAV_ITEMS.map(item => (
                <Link 
                  key={item.id} 
                  to={item.path}
                  className={`text-sm font-medium transition-all hover:text-blue-400 px-3 py-2 rounded-lg ${
                    location.pathname === item.path 
                      ? 'bg-blue-500/10 text-blue-400' 
                      : 'text-slate-400'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Language Switcher */}
              <div className="flex items-center bg-slate-800 rounded-lg p-1 ml-4 rtl:mr-4 rtl:ml-0">
                <button onClick={() => setLanguage('eu')} className={`px-2 py-1 text-xs font-bold rounded ${language === 'eu' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>EU</button>
                <button onClick={() => setLanguage('es')} className={`px-2 py-1 text-xs font-bold rounded ${language === 'es' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>ES</button>
                <button onClick={() => setLanguage('ar')} className={`px-2 py-1 text-xs font-bold rounded ${language === 'ar' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>AR</button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 lg:hidden">
              <div className="flex items-center bg-slate-800 rounded-lg p-1">
                  <button onClick={() => setLanguage('eu')} className={`px-2 py-1 text-xs font-bold rounded ${language === 'eu' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>EU</button>
                  <button onClick={() => setLanguage('es')} className={`px-2 py-1 text-xs font-bold rounded ${language === 'es' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>ES</button>
                  <button onClick={() => setLanguage('ar')} className={`px-2 py-1 text-xs font-bold rounded ${language === 'ar' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>AR</button>
              </div>
              <button className="p-2 text-slate-400" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_ITEMS.map(item => (
                <Link 
                  key={item.id} 
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full text-left rtl:text-right px-3 py-3 rounded-lg text-base font-medium ${
                    location.pathname === item.path
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main className="pt-20 min-h-[calc(100vh-80px)] animate-fade-in">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 mt-auto bg-[#0a0f1c]">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p className="mb-2">{t.nav.project} {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
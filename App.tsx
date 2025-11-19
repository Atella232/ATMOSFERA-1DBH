import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Introduction from './pages/Introduction';
import Layers from './pages/Layers';
import Composition from './pages/Composition';
import Experiments from './pages/Experiments';
import Pollution from './pages/Pollution';
import Evaluation from './pages/Evaluation';

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sarrera" element={<Introduction />} />
        <Route path="/geruzak" element={<Layers />} />
        <Route path="/konposizioa" element={<Composition />} />
        <Route path="/esperimentuak" element={<Experiments />} />
        <Route path="/kutsadura" element={<Pollution />} />
        <Route path="/ebaluazioa" element={<Evaluation />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
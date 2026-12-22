import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { EcosystemExplorerPage } from './pages/EcosystemExplorerPage';
import { OrganismDatabasePage } from './pages/OrganismDatabasePage';
import { RelationshipsPage } from './pages/RelationshipsPage';
import { ScenarioStudioPage } from './pages/ScenarioStudioPage';
import { MicroDataLabPage } from './pages/MicroDataLabPage';
import { ResearchPage } from './pages/ResearchPage';
import { AboutPage } from './pages/AboutPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/ecosystems" element={<EcosystemExplorerPage />} />
            <Route path="/organisms" element={<OrganismDatabasePage />} />
            <Route path="/relationships" element={<RelationshipsPage />} />
            <Route path="/scenario-studio" element={<ScenarioStudioPage />} />
            <Route path="/data-lab" element={<MicroDataLabPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

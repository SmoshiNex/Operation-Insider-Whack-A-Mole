import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import IncidentReport from './components/IncidentReport.jsx';
import Phase1 from './components/Phase1.jsx';
import Phase2 from './components/Phase2.jsx';
import Phase3 from './components/Phase3.jsx';
import Phase4 from './components/Phase4.jsx';
import Phase5 from './components/Phase5.jsx';
import FinalReport from './components/FinalReport.jsx';

const PHASES = {
  'incident-report': IncidentReport,
  'phase-1': Phase1,
  'phase-2': Phase2,
  'phase-3': Phase3,
  'phase-4': Phase4,
  'phase-5': Phase5,
  'final-report': FinalReport,
};

export default function App() {
  const [activePhase, setActivePhase] = useState('incident-report');
  const ActiveComponent = PHASES[activePhase];

  return (
    <div className="app-layout">
      <Sidebar activePhase={activePhase} setActivePhase={setActivePhase} />
      <div className="main-wrapper">
        <Header />
        <main className="main-content">
          <div className="main-content-inner">
            <AnimatePresence mode="wait">
              <ActiveComponent key={activePhase} />
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

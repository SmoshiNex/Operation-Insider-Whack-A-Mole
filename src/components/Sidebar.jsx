import { motion } from 'framer-motion';
import s from './Sidebar.module.css';

const NAV_ITEMS = [
  { id: 'incident-report', code: 'INC', label: 'Incident Report' },
  { id: 'phase-1', code: 'PH-01', label: 'Physical Security' },
  { id: 'phase-2', code: 'PH-02', label: 'Mobile & Data' },
  { id: 'phase-3', code: 'PH-03', label: 'Personnel Security' },
  { id: 'phase-4', code: 'PH-04', label: 'Security Management' },
  { id: 'phase-5', code: 'PH-05', label: 'Digital Forensics' },
  { id: 'final-report', code: 'RPT', label: 'Final Report' },
];

export default function Sidebar({ activePhase, setActivePhase }) {
  return (
    <aside className={s.sidebar} role="navigation" aria-label="Investigation phases">
      <div className={s.header}>
        <p className={s.caseId}>CASE FILE #02</p>
        <p className={s.opName}>
          Operation Insider<br />Whack-A-Mole
        </p>
        <motion.div
          className={s.badge}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          THREAT LEVEL: HIGH
        </motion.div>
      </div>

      <nav className={s.nav}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`${s.navItem} ${activePhase === item.id ? s.active : ''}`}
            onClick={() => setActivePhase(item.id)}
            onKeyDown={(e) => { if (e.key === 'Enter') setActivePhase(item.id); }}
            aria-current={activePhase === item.id ? 'page' : undefined}
          >
            <span className={s.navCode}>{item.code}</span>
            <span className={s.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className={s.footer}>
        <p className={s.footerText}>IAS — CASE #02</p>
        <p className={s.footerText}>CLASSIFICATION: RESTRICTED</p>
      </div>
    </aside>
  );
}

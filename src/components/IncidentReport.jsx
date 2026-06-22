import { motion } from 'framer-motion';
import s from './IncidentReport.module.css';

const AFFECTED_AREAS = [
  'Research and Innovation Center',
  'Registrar\'s Office',
  'Data Center Facility',
  'Human Resource Office',
  'Faculty Records Repository',
];

const FINDINGS = [
  'Unauthorized access card usage',
  'CCTV blind spots exploited',
  'Multiple after-hours facility entries',
  'Confidential files copied to external storage devices',
  'Missing visitor access logs',
  'Unauthorized account activity',
  'Evidence of deleted log files',
];

const itemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: 'easeOut' } },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function IncidentReport() {
  return (
    <motion.div
      className={s.page}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {/* Alert header */}
      <div className={s.alertBanner}>
        <span className={s.alertPulse} aria-hidden="true" />
        <span className={s.alertLabel}>SECURITY INCIDENT ALERT</span>
      </div>

      <div className={s.orgHeader}>
        <p className={s.orgLabel}>// ISSUING AUTHORITY</p>
        <h2 className={s.orgName}>University Security Management Office</h2>
      </div>

      {/* Metadata strip */}
      <div className={s.metaGrid}>
        <div className={s.metaItem}>
          <span className={s.metaKey}>TIME DETECTED</span>
          <span className={s.metaVal}>08:45 AM</span>
        </div>
        <div className={s.metaItem}>
          <span className={s.metaKey}>THREAT LEVEL</span>
          <span className={`${s.metaVal} ${s.metaRed}`}>HIGH</span>
        </div>
        <div className={s.metaItem}>
          <span className={s.metaKey}>CASE NUMBER</span>
          <span className={s.metaVal}>#02</span>
        </div>
        <div className={s.metaItem}>
          <span className={s.metaKey}>INVESTIGATION</span>
          <span className={`${s.metaVal} ${s.metaAmber}`}>ACTIVE</span>
        </div>
        <div className={s.metaItem}>
          <span className={s.metaKey}>OPERATION</span>
          <span className={s.metaVal}>INSIDER WHACK-A-MOLE</span>
        </div>
        <div className={s.metaItem}>
          <span className={s.metaKey}>CLASSIFICATION</span>
          <span className={s.metaVal}>RESTRICTED</span>
        </div>
      </div>

      {/* Investigators */}
      <div className={s.investigators}>
        <p className={s.invLabel}>// ASSIGNED INVESTIGATORS</p>
        <div className={s.invGrid}>
          <div className={s.invItem}>
            <span className={s.invId}>INV-01</span>
            <span className={s.invName}>Miravilla, Francis John D.</span>
          </div>
          <div className={s.invItem}>
            <span className={s.invId}>INV-02</span>
            <span className={s.invName}>Usman, Albriane Jay E.</span>
          </div>
        </div>
      </div>

      {/* Two-column: Affected Areas + Initial Findings */}
      <div className={s.columns}>
        <div className={s.col}>
          <p className={s.colLabel}>// AFFECTED AREAS</p>
          <motion.ul
            className={s.list}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {AFFECTED_AREAS.map((area, i) => (
              <motion.li key={i} variants={itemVariants} className={s.areaItem}>
                <span className={s.dot} aria-hidden="true" />
                {area}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <div className={s.colDivider} aria-hidden="true" />

        <div className={s.col}>
          <p className={s.colLabel}>// INITIAL FINDINGS</p>
          <motion.ul
            className={s.list}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {FINDINGS.map((finding, i) => (
              <motion.li key={i} variants={itemVariants} className={s.findingItem}>
                <span className={s.findingDot} aria-hidden="true" />
                {finding}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Person of interest callout */}
      <div className={s.poiBlock}>
        <p className={s.poiLabel}>// PERSON OF INTEREST</p>
        <p className={s.poiText}>
          A recently resigned employee is considered the primary person of interest in this incident.
          The individual's departure pre-dates detection by approximately fourteen days. Access
          credentials, physical entry records, and endpoint activity logs are under active forensic
          review. Investigation remains ongoing pending full evidence analysis.
        </p>
      </div>

      {/* Footer note */}
      <div className={s.footer}>
        <span className={s.footerMono}>USE THE NAVIGATION PANEL TO REVIEW EACH PHASE OF THE INVESTIGATION</span>
      </div>
    </motion.div>
  );
}

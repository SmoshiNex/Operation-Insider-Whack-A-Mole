import { motion } from 'framer-motion';
import s from './FinalReport.module.css';

const TIMELINE = [
  { period: 'T−14 days', event: 'Employee submits formal resignation. No offboarding security checklist is initiated by HR or IT Security.', domain: 'Personnel Security' },
  { period: 'T−14 days', event: 'System account and administrator privileges remain fully active. No deprovisioning action is taken by IT Security.', domain: 'Personnel / Management' },
  { period: 'T−7 days', event: 'Physical access card remains functional. University-issued laptop is not collected from the departing employee.', domain: 'Personnel Security' },
  { period: 'Day 0 / 23:37', event: 'Suspect tailgates into restricted server room behind an authorized staff member. RFID log records one valid credential only.', domain: 'Physical Security' },
  { period: 'Day 0 / 23:37–00:15', event: 'Confidential records from five offices accessed. Multiple file transfers executed via personal USB device to university workstation.', domain: 'Mobile & Data Security' },
  { period: 'Day 0 / 23:40', event: 'Browser history and targeted document deletion detected on workstation. Deletion timestamps recovered forensically post-incident.', domain: 'Digital Forensics' },
  { period: 'T+3 days', event: 'Account login from off-campus IP address recorded in server authentication logs. Active credentials enable remote file system access.', domain: 'Personnel / Digital Forensics' },
  { period: 'T+14 days', event: 'IT Security identifies anomalous account activity. Formal investigation initiated. Account disabled and access card revoked.', domain: 'Security Management' },
];

const FORENSIC_PHASES = [
  {
    label: 'PHASE 1: IDENTIFICATION',
    text: "Investigators identified the primary evidence sources: the suspect's workstation, USB connection event logs in the Windows Registry, physical access card system logs, CCTV footage for available corridor segments, server authentication logs, and email system records. Each source was documented before any collection activity commenced.",
  },
  {
    label: 'PHASE 2: COLLECTION',
    text: 'A forensic bit-for-bit image of the workstation drive was created using write-blocking hardware to prevent any modification to the original media. No files were opened, executed, or previewed on the original drive. Access card and server logs were exported from their respective systems under witnessed conditions.',
  },
  {
    label: 'PHASE 3: PRESERVATION',
    text: 'SHA-256 cryptographic hash values were computed for the forensic image immediately upon creation. Hash values are recorded in the case file. Any future modification to even a single bit of the image would produce a different hash value, providing mathematical proof of tampering. The original drive is stored in a tamper-evident evidence bag in a locked, access-logged facility.',
  },
  {
    label: 'PHASE 4: ANALYSIS',
    text: 'Analysis was performed exclusively on the forensic image. Deleted files were recovered from unallocated sectors. Browser history deletion events were identified and timestamped. Windows Registry USBSTOR keys yielded 14 USB connection events with device serial numbers. Server authentication logs identified post-resignation remote access from an off-campus IP address.',
  },
  {
    label: 'PHASE 5: PRESENTATION',
    text: 'Findings are documented in this report with direct reference to evidence sources, hash values, and specific timestamps. The report is structured to support review by HR, university legal counsel, and if required, law enforcement. All evidence referenced in this report is available for independent examination under controlled conditions.',
  },
];

const IMPACTS = [
  {
    label: '04.A — OPERATIONAL',
    title: 'Operational Impact',
    text: 'The incident required suspension of the affected workstation and associated accounts, interrupting the operational workflows dependent on those resources. The forensic investigation itself consumed significant IT Security personnel time and required external forensic specialist engagement. Remediation activities — account audits, access card reviews, policy rewrites, and physical security assessments — will impose further operational load across the subsequent quarter.',
  },
  {
    label: '04.B — FINANCIAL',
    title: 'Financial Impact',
    text: 'Direct costs include forensic investigation fees, legal counsel time, and the remediation of identified control gaps including CCTV coverage extension and endpoint DLP deployment. Indirect costs may include regulatory fines if the data accessed is found to include categories protected under applicable privacy legislation. Long-term financial exposure depends on whether affected data subjects pursue civil claims, contingent on the legal assessment of notification obligations.',
  },
  {
    label: '04.C — REPUTATIONAL',
    title: 'Reputational Impact',
    text: 'Discovery that a former employee retained active credentials for 14 days post-resignation and accessed confidential records across five offices without triggering any alert represents a significant reputational risk if disclosed publicly. Trust from students, staff, partner institutions, and research funding bodies depends on demonstrated data stewardship competence. Any required disclosure will demand a communication strategy emphasizing the remediation steps being implemented.',
  },
  {
    label: '04.D — LEGAL',
    title: 'Legal Impact',
    text: 'The unauthorized access to computer systems by a former employee using retained credentials constitutes a potential criminal offense under applicable computer misuse legislation. The unauthorized copying of confidential records may constitute additional offenses under data protection and intellectual property law. University legal counsel must assess notification obligations to affected individuals and relevant regulatory bodies, and determine whether referral to law enforcement is appropriate.',
  },
  {
    label: '04.E — PRIVACY',
    title: 'Privacy Impact',
    text: 'Confidential records from five university offices were accessed and copied. The nature of those records determines the severity of the privacy impact: if they include personally identifiable information of students, staff, or research subjects, notification obligations under applicable privacy legislation may be triggered. A data mapping exercise is required to identify every record type accessed during the incident and assess the risk to each category of data subject.',
  },
];

const IMPROVEMENT_PLAN = [
  {
    label: '05.A — PHYSICAL CONTROLS',
    title: 'Physical Security',
    bullets: [
      'Install mantraps or access vestibules at the server room entrance and all restricted floor entry points, enforcing single-occupancy entry with secondary credential verification.',
      'Commission a full CCTV coverage audit to identify and eliminate all blind spots in restricted areas. Extend camera coverage to achieve complete corridor visibility from elevator access points to all restricted room entries.',
      'Configure CCTV monitoring with motion-triggered after-hours alerts for all restricted areas, routed to an on-call security officer with authority to dispatch a physical response.',
      'Require mandatory visitor log completion as a software-enforced prerequisite before any access card enables a restricted door, logged to a tamper-resistant audit trail.',
    ],
  },
  {
    label: '05.B — PERSONNEL PROCEDURES',
    title: 'Personnel Security',
    bullets: [
      'Implement a mandatory IT Security offboarding checklist requiring sign-off from both HR and the IT Security Officer before departure is finalized, covering: account deactivation, administrator rights removal, access card revocation, device recovery, and remote access certificate revocation.',
      'Enforce the Principle of Least Privilege through a quarterly access rights review, auditing all accounts with elevated privileges and removing any that exceed current role requirements.',
      'Establish an SLA for account deactivation upon resignation acceptance: all accounts to be disabled within one hour of HR notifying IT Security of a confirmed departure.',
      'Require hardware receipts — signed by both the employee and an IT representative — for all university-issued devices collected at departure, stored in the personnel file.',
    ],
  },
  {
    label: '05.C — MAINTENANCE CYCLE',
    title: 'Security Maintenance',
    bullets: [
      'Establish a Security Steering Committee with cross-departmental representation and a defined mandate to own and drive the annual security maintenance cycle.',
      'Schedule annual policy reviews with mandatory mid-year spot checks. Policy updates must be approved by the Steering Committee and communicated to all staff within 30 days of ratification.',
      'Mandate quarterly technical and physical vulnerability assessments. Physical assessments must include CCTV coverage mapping, access control testing, and visitor process verification. Technical assessments must include patch status, account privilege audits, and endpoint configuration reviews.',
      'Schedule annual independent security audits conducted by an external party with no accountability relationship to the IT Security team being assessed. Findings must be reported directly to university governance.',
    ],
  },
  {
    label: '05.D — FORENSIC READINESS',
    title: 'Forensic Readiness',
    bullets: [
      'Enable USB connection event logging on all university workstations via Group Policy, routing logs to a centralized SIEM with a retention period of no less than 12 months.',
      'Deploy endpoint DLP software on all workstations configured to detect and alert on bulk file copy operations to external storage, and to block unregistered USB devices at the driver level.',
      'Establish a forensic evidence handling procedure specifying chain of custody requirements, approved imaging tools and methods, hash verification standards, and evidence storage requirements — before the next incident requires it.',
      'Conduct annual forensic readiness exercises to confirm investigators are trained on current tools and that evidence collection can begin within one hour of incident declaration.',
    ],
  },
];

const RECOMMENDATIONS = [
  {
    num: '01',
    title: 'Deploy Endpoint DLP and Disable Unmanaged USB Ports',
    text: 'The single most impactful technical remediation from this incident is the deployment of endpoint Data Loss Prevention software on all university workstations, combined with Group Policy enforcement that disables USB mass storage drivers for all devices not in an approved hardware register. This control eliminates the primary exfiltration channel used in this incident and provides the monitoring capability required to detect future attempts at the point of execution.',
  },
  {
    num: '02',
    title: 'Implement a Mandatory Offboarding Security Checklist',
    text: 'A documented, system-enforced offboarding checklist with mandatory completion before HR can finalize a departure would have prevented every personnel security failure in this incident. The checklist should be triggered automatically by an HR system departure event, assigned simultaneously to the IT Security Officer and line manager, and require timestamped sign-off at each step. Completion status must be auditable by university governance without requiring HR or IT intermediaries.',
  },
  {
    num: '03',
    title: 'Install Mantraps and Conduct a Full CCTV Blind Spot Audit',
    text: 'Physical access control at the server room level must be raised to a standard where a single valid credential cannot admit multiple persons. Mantraps enforce this at the hardware level, independent of guard presence or policy compliance. The concurrent CCTV audit should target complete corridor coverage with no unrecorded approach paths to any restricted area, ensuring that any future physical security event is captured in full from entry point to destination.',
  },
  {
    num: '04',
    title: 'Establish a Formal Security Maintenance Cycle',
    text: "The university must re-enter the security maintenance cycle with formal governance accountability. This means establishing a Security Steering Committee, scheduling policy reviews, committing to quarterly vulnerability assessments, and engaging an independent auditor annually. Security cannot be treated as a one-time project — it is an ongoing operational function that requires dedicated budget, assigned staffing, and executive sponsorship to sustain across changes in personnel, technology, and threat landscape.",
  },
  {
    num: '05',
    title: 'Deploy Centralized Log Management with After-Hours Alerting',
    text: "Centralized aggregation of access card events, account authentication logs, USB connection events, and network authentication records into a SIEM platform would have detected this incident within hours of the first anomalous event rather than 14 days later. Alert rules for after-hours server room access, administrator-level actions from accounts with pending departure flags, and bulk file operations outside business hours are all achievable configurations that would have triggered an investigation before the damage reached its final extent.",
  },
];

export default function FinalReport() {
  return (
    <motion.div
      className={s.report}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <p className={s.topEyebrow}>// FINAL REPORT — CONSOLIDATED FINDINGS</p>
      <h2 className={s.reportTitle}>Case File #02: Operation Insider Whack-A-Mole</h2>
      <p className={s.reportSubtitle}>Confidential — IT Security Division — Classification: Restricted</p>

      <hr className={s.divider} />

      {/* Section 01: Incident Timeline */}
      <section className={s.section}>
        <p className={s.sectionEyebrow}>// SECTION 01</p>
        <h3 className={s.sectionTitle}>Incident Timeline</h3>
        <div className={s.tableWrapper}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Time / Period</th>
                <th>Event</th>
                <th>Security Domain</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map((row, i) => (
                <tr key={i}>
                  <td className={s.monoCell}>{row.period}</td>
                  <td>{row.event}</td>
                  <td><span className={s.domainBadge}>{row.domain}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr className={s.divider} />

      {/* Section 02: Security Failure Analysis */}
      <section className={s.section}>
        <p className={s.sectionEyebrow}>// SECTION 02</p>
        <h3 className={s.sectionTitle}>Security Failure Analysis</h3>

        <div className={s.subsection}>
          <p className={s.subsectionEyebrow}>// 02.A — PHYSICAL SECURITY FAILURES</p>
          <h4 className={s.subsectionTitle}>Physical Security Failures</h4>
          <ol className={s.failureList}>
            <li>
              <strong>Anti-Tailgating Controls Absent.</strong> The server room entrance was protected only by an RFID card reader with no secondary verification mechanism. The reader authenticates one credential but cannot prevent additional persons from passing through the open door. The installation of mantraps or access vestibules would enforce single-occupancy entry and eliminate this vector entirely.
            </li>
            <li>
              <strong>CCTV Coverage Gaps Unidentified.</strong> Three blind spots existed in the camera coverage of the restricted corridor leading to the server room. These gaps were not identified in any prior vulnerability assessment and left the suspect's approach route unrecorded, limiting the evidentiary value of available footage.
            </li>
            <li>
              <strong>No Real-Time After-Hours Monitoring.</strong> After-hours presence in the server room generated no alert and no guard response during the 38-minute window. A monitored CCTV system with motion-triggered alerts for restricted areas outside business hours would have prompted a physical response within minutes of entry.
            </li>
          </ol>
        </div>

        <div className={s.subsection}>
          <p className={s.subsectionEyebrow}>// 02.B — PERSONNEL SECURITY FAILURES</p>
          <h4 className={s.subsectionTitle}>Personnel Security Failures</h4>
          <ol className={s.failureList}>
            <li>
              <strong>No Offboarding Security Checklist.</strong> The university had no documented IT security offboarding procedure. Steps that would have prevented this incident — account deactivation, access card revocation, device recovery — were not mandatory, not assigned to any responsible party, and not tracked to completion.
            </li>
            <li>
              <strong>System Account Not Deactivated.</strong> The suspect's system account remained fully active for 14 days after resignation. Active credentials enabled both the local workstation login during the server room incident and the remote access session three days post-resignation, both of which required no exploitation of any vulnerability — only the use of credentials that should not have existed.
            </li>
            <li>
              <strong>Administrator Rights Not Removed.</strong> Administrator-level privileges provided access to systems and data that would have been inaccessible to a standard user account. Even if the account had remained active, enforcement of the Principle of Least Privilege would have substantially limited the data accessible during the incident.
            </li>
            <li>
              <strong>University Device Not Recovered.</strong> The university-issued laptop retained by the suspect provided a pre-configured access platform — stored credentials, cached certificates, and configured VPN access — that facilitated post-resignation remote access without requiring additional credential theft.
            </li>
          </ol>
        </div>

        <div className={s.subsection}>
          <p className={s.subsectionEyebrow}>// 02.C — SECURITY MANAGEMENT FAILURES</p>
          <h4 className={s.subsectionTitle}>Security Management Failures</h4>
          <ol className={s.failureList}>
            <li>
              <strong>Three-Year Policy Review Gap.</strong> Security policies had not been reviewed for three years and contained no provisions for USB device restrictions, physical access deactivation timelines, or offboarding security requirements. Controls that have since become standard practice were entirely absent from the policy framework.
            </li>
            <li>
              <strong>No Scheduled Vulnerability Assessments.</strong> Neither technical nor physical vulnerability assessments had been conducted on any regular schedule. CCTV blind spots and the absence of anti-tailgating controls — both remediable findings — were unknown to the security team and identified only in post-incident review.
            </li>
            <li>
              <strong>Outdated Security Awareness Training.</strong> Training materials had not been updated to reflect current threat patterns including insider threat indicators, USB exfiltration risks, or the security obligations of staff handling confidential data. Staff were not positioned to recognize or report the behavioral indicators that preceded this incident.
            </li>
            <li>
              <strong>No Independent Audit Function.</strong> No independent audit function existed to verify that controls described in policy were actually deployed and operating effectively. The endpoint DLP gap, USB logging absence, and physical security vulnerabilities had not been identified by any review prior to the incident, because no such review mechanism existed.
            </li>
          </ol>
        </div>
      </section>

      <hr className={s.divider} />

      {/* Section 03: Digital Forensics Analysis */}
      <section className={s.section}>
        <p className={s.sectionEyebrow}>// SECTION 03</p>
        <h3 className={s.sectionTitle}>Digital Forensics Analysis</h3>

        <div className={s.subsection}>
          <p className={s.subsectionEyebrow}>// FIVE-PHASE FORENSIC PROCESS</p>
          <div className={s.forensicPhases}>
            {FORENSIC_PHASES.map((phase, i) => (
              <div key={i} className={s.forensicPhase}>
                <span className={s.forensicLabel}>{phase.label}</span>
                <p className={s.forensicText}>{phase.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={s.subsection}>
          <p className={s.subsectionEyebrow}>// 03.B — CHAIN OF CUSTODY</p>
          <h4 className={s.subsectionTitle}>Chain of Custody</h4>
          <p className={s.bodyText}>
            Chain of custody documentation records the identity of every person who collected, transferred, stored, or accessed evidence at each point from collection to the present. A break in this chain — an undocumented transfer, an unwitnessed access event, or a gap in the log — provides grounds for legal challenge to the admissibility of the affected evidence. In this investigation, all evidence items were logged upon collection with the collecting officer's name, date, time, and storage location. All subsequent accesses are recorded with the same detail. The chain of custody log is maintained separately from the evidence itself and is available for independent review.
          </p>
        </div>
      </section>

      <hr className={s.divider} />

      {/* Section 04: Impact Analysis */}
      <section className={s.section}>
        <p className={s.sectionEyebrow}>// SECTION 04</p>
        <h3 className={s.sectionTitle}>Impact Analysis</h3>
        {IMPACTS.map((item, i) => (
          <div key={i} className={s.subsection}>
            <p className={s.subsectionEyebrow}>// {item.label}</p>
            <h4 className={s.subsectionTitle}>{item.title}</h4>
            <p className={s.bodyText}>{item.text}</p>
          </div>
        ))}
      </section>

      <hr className={s.divider} />

      {/* Section 05: Security Improvement Plan */}
      <section className={s.section}>
        <p className={s.sectionEyebrow}>// SECTION 05</p>
        <h3 className={s.sectionTitle}>Security Improvement Plan</h3>
        {IMPROVEMENT_PLAN.map((item, i) => (
          <div key={i} className={s.subsection}>
            <p className={s.subsectionEyebrow}>// {item.label}</p>
            <h4 className={s.subsectionTitle}>{item.title}</h4>
            <ul className={s.bullets}>
              {item.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <hr className={s.divider} />

      {/* Section 06: Cybersecurity Recommendations */}
      <section className={s.section}>
        <p className={s.sectionEyebrow}>// SECTION 06</p>
        <h3 className={s.sectionTitle}>Cybersecurity Recommendations</h3>
        {RECOMMENDATIONS.map((rec, i) => (
          <div key={i} className={s.recommendation}>
            <div className={s.recHeader}>
              <span className={s.recNum}>REC-{rec.num}</span>
              <h4 className={s.recTitle}>{rec.title}</h4>
            </div>
            <p className={s.bodyText}>{rec.text}</p>
          </div>
        ))}
      </section>

      <hr className={s.divider} />

      <div className={s.reportFooter}>
        <p className={s.footerMono}>CASE FILE #02 — OPERATION INSIDER WHACK-A-MOLE</p>
        <p className={s.footerMono}>CLASSIFICATION: RESTRICTED — IT SECURITY DIVISION</p>
        <p className={s.footerMono}>REPORT STATUS: FINAL — ACTIVE INVESTIGATION</p>
        <hr className={s.footerRule} />
        <p className={s.footerMono}>PREPARED BY</p>
        <p className={s.footerNames}>Miravilla, Francis John D. &nbsp;·&nbsp; Usman, Albriane Jay E.</p>
      </div>
    </motion.div>
  );
}

import PhaseLayout from './PhaseLayout.jsx';

const tasks = [
  {
    question: 'Explain how personnel security supports information security.',
    answer: "Personnel are the most direct point of interaction with every system in the organization. Their access rights, behavior, and departure procedures determine what an attacker with their credentials — or the employees themselves acting maliciously — can reach. Personnel security must therefore span the full employment lifecycle: background screening at hiring, access management during employment, and controlled revocation at departure. A breach at any stage undermines the technical controls built on the assumption that access holders are legitimate.",
  },
  {
    question: 'Define the Principle of Least Privilege.',
    answer: 'The Principle of Least Privilege states that each user, process, or system should hold only the minimum access rights required to perform their current function — no more, and no longer than necessary. When a role changes or ends, privileges must be immediately adjusted or revoked. In this incident, the suspect retained administrator rights that extended far beyond what their original role required, and those rights persisted for 14 days after their legitimate authorization to any access had expired.',
  },
  {
    question: 'Identify the personnel security failures at separation.',
    answer: 'Four distinct offboarding failures occurred: (1) the physical access card was never deactivated, enabling server room entry; (2) the system account was never disabled, enabling workstation login; (3) administrator rights were never removed, enabling elevated data access; and (4) the university-issued laptop was never recovered, providing the suspect with a device pre-configured for institutional access. Each failure represents a skipped step on an offboarding checklist that did not exist.',
  },
  {
    question: 'Explain why account deactivation at separation is critical.',
    answer: "An active account belonging to a former employee is a credential with no legitimate owner inside the organization. Unlike a current employee, a former employee's activity generates no HR context, no manager oversight, and no behavioral baseline against which anomalies are measured. Account activity monitoring systems that flag unusual behavior for current employees have no equivalent trigger for accounts belonging to people who are no longer employed. The account becomes a silent, unsupervised access path.",
  },
  {
    question: 'Discuss the risks created by excessive privilege.',
    answer: 'Administrator rights gave the suspect access to systems and data far beyond what their role ever required. Even if the account had remained active but with standard user privileges, the blast radius of misuse would have been significantly smaller — fewer systems accessible, fewer files readable, fewer logs writable. Least privilege enforcement acts as a damage-limiting control: it reduces the impact of both insider threats and compromised credentials by restricting the scope of what any single account can affect.',
  },
  {
    question: 'Recommend a formal offboarding security procedure.',
    answer: 'A mandatory offboarding checklist should require sign-off from both HR and IT Security before departure is finalized. Required steps: disable all system accounts within one hour of resignation acceptance; remove administrator and elevated rights immediately upon notice; deactivate physical access cards and update access control lists; recover all university-issued devices with a hardware receipt signed by both parties; revoke remote access credentials and VPN certificates; and document all steps with timestamps and the names of completing officers, stored in a personnel file that HR and IT Security can audit independently.',
  },
];

const findings = [
  {
    label: 'ADMIN RIGHTS: ACTIVE +14 DAYS',
    detail: "Administrator-level system privileges remained fully active for 14 days after the employee's resignation was accepted. No deprovisioning action was taken by IT Security or triggered by the HR departure notification.",
    borderColor: '#EF4444',
  },
  {
    label: 'ACCESS CARD: NEVER REVOKED',
    detail: 'The physical access card used to gain entry to the restricted floor on the night of the incident had never been deactivated. The access control system showed no revocation event from the resignation date to the date of detection.',
    borderColor: '#EF4444',
  },
  {
    label: 'DEVICE NOT RECOVERED',
    detail: 'The university-issued laptop assigned to the suspect was not collected at resignation. Forensic investigators confirmed the device was used to execute remote access to university systems three days after resignation.',
    borderColor: '#F59E0B',
  },
  {
    label: 'NO OFFBOARDING CHECKLIST',
    detail: 'Investigation found that the university had no formal IT security offboarding checklist. Account deactivation, access card revocation, and device recovery were discretionary actions with no documented workflow, no assigned responsibility, and no audit trail.',
    borderColor: '#EF4444',
  },
];

export default function Phase3() {
  return (
    <PhaseLayout
      eyebrow="// PHASE 03 — PERSONNEL SECURITY"
      title="Personnel Security Investigation"
      scenario="HR confirmed the employee had submitted a formal resignation two weeks before the incident was detected. Investigators found that all access privileges remained active at the time of the incident: system accounts were live, administrator rights were intact, the physical access card had not been deactivated, and the university-issued laptop had not been recovered at departure."
      tasks={tasks}
      findings={findings}
    />
  );
}

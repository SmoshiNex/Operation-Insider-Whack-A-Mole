import PhaseLayout from './PhaseLayout.jsx';

const tasks = [
  {
    question: 'Define physical security.',
    answer: "Physical security is the protection of facilities, equipment, personnel, and tangible assets from unauthorized access, theft, damage, or disruption. It forms the outermost defensive layer of an organization's security posture, ensuring that the physical environment in which information systems operate remains controlled and monitored at all times.",
  },
  {
    question: 'Identify four physical security weaknesses present in this incident.',
    answer: 'Four distinct weaknesses were identified: (1) No anti-tailgating controls at the server room entrance, allowing an unauthorized individual to follow authorized staff through without challenge; (2) CCTV blind spots across the restricted corridor, leaving portions of the intrusion unrecorded; (3) Absent real-time guard response to after-hours activity in a high-sensitivity area; and (4) Incomplete visitor logging — no entry record existed for the 23:37 access event.',
  },
  {
    question: 'Explain how tailgating bypasses access control systems.',
    answer: 'The RFID card reader authenticates a single valid credential and releases the door mechanism. It has no capacity to detect whether one or multiple people pass through the resulting open door. Without mantraps, access vestibules, or secondary anti-tailgating sensors, one valid scan can admit any number of persons — the authorized cardholder provides unwitting cover for the unauthorized entrant, and the access log records only the legitimate credential.',
  },
  {
    question: 'Explain why physical security is essential to information security.',
    answer: 'Physical access is the ultimate privilege escalation. Once an attacker is physically inside a restricted environment, every logical control protecting the systems in that environment — encryption at rest, network firewalls, authentication services, endpoint agents — can be bypassed by direct interaction with the hardware. Physical security is therefore the prerequisite on which all other security controls depend.',
  },
  {
    question: 'Recommend physical security controls to prevent recurrence.',
    answer: 'Recommended controls include: installation of mantraps or access vestibules at the server room entrance to enforce single-person entry; deployment of anti-tailgating sensors calibrated to door-open events; mandatory visitor log completion enforced through the access card system before entry is permitted; and real-time CCTV monitoring with motion-triggered alerts for after-hours access to restricted floors, reviewed by an on-call security officer.',
  },
  {
    question: 'Explain how CCTV supports security investigations.',
    answer: 'CCTV serves three investigative functions: deterrence through visibility, contemporaneous evidence capture, and post-incident timeline reconstruction. Footage establishes presence, sequence, and duration without relying on witness recollection. However, its evidentiary value is bounded by coverage area — blind spots, as identified in this incident, represent voids in the record. Regular blind spot audits form part of a thorough physical vulnerability assessment.',
  },
];

const findings = [
  {
    label: 'TAILGATING / RFID BYPASS',
    detail: "The suspect gained entry by following an authorized employee through the server room door. The RFID system logged one valid credential but could not detect the second body crossing the threshold.",
    borderColor: '#EF4444',
  },
  {
    label: 'CCTV BLIND SPOTS ×3',
    detail: "Three gaps in camera coverage were identified across the restricted corridor. The suspect's route from the elevator to the server room entry was not fully captured on any available recording.",
    borderColor: '#EF4444',
  },
  {
    label: 'NO GUARD RESPONSE',
    detail: 'After-hours presence in the server room generated no real-time alert and no guard response was dispatched during the 38-minute window from 23:37 to 00:15.',
    borderColor: '#F59E0B',
  },
  {
    label: 'VISITOR LOG: MISSING',
    detail: 'No visitor documentation was completed for the 23:37 entry event. The absence of a log entry means no secondary record exists to corroborate or contradict the RFID and CCTV evidence.',
    borderColor: '#F59E0B',
  },
];

export default function Phase1() {
  return (
    <PhaseLayout
      eyebrow="// PHASE 01 — PHYSICAL SECURITY"
      title="Physical Security Breach"
      scenario="Security personnel discovered an employee in a restricted server room at 23:37 without authorized access. CCTV footage confirmed tailgating behind authorized staff, access to a restricted floor, a prolonged unexplained presence of 38 minutes, and an absence of visitor documentation for the entry event."
      tasks={tasks}
      findings={findings}
    />
  );
}

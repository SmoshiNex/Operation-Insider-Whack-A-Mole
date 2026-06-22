import PhaseLayout from './PhaseLayout.jsx';

const tasks = [
  {
    question: 'Explain why information security requires continuous maintenance.',
    answer: 'Security is not a static condition. Threats evolve as attackers develop new techniques, new software vulnerabilities are disclosed daily, staff change and bring new risk profiles, and organizational technology shifts create new attack surfaces. A policy or technical control that was adequate three years ago may be completely ineffective against current attack patterns. The security framework described in Chapter 4 treats security as a continuous cycle of planning, assessment, remediation, and monitoring — stopping the cycle at any point allows the gap between organizational defenses and current threats to widen until a breach becomes probable.',
  },
  {
    question: 'Define vulnerability assessment and provide examples relevant to this incident.',
    answer: 'A vulnerability assessment is a structured process of identifying weaknesses in systems, configurations, physical controls, and organizational procedures before an attacker exploits them. Technical examples include unpatched software, misconfigured access control lists, and default credentials. Procedural examples include absent offboarding checklists and undocumented visitor logging requirements. Physical examples — directly applicable here — include CCTV blind spots across the restricted corridor and the absence of anti-tailgating controls at the server room entrance. Both were present and unidentified because no physical vulnerability assessment had been conducted.',
  },
  {
    question: 'Explain the relationship between planning, risk assessment, vulnerability assessment, and remediation.',
    answer: 'These four activities form a sequential and repeating cycle. Planning establishes the security objectives and defines what the organization is trying to protect and why. Risk assessment identifies what threats exist, how likely they are to materialize, and how damaging their impact would be. Vulnerability assessment identifies the specific weaknesses in systems and controls that those threats could exploit to cause that damage. Remediation closes identified weaknesses through technical, procedural, or physical controls. Monitoring then verifies that remediations held and detects new anomalies. The cycle then restarts because the threat environment has moved on.',
  },
  {
    question: 'Identify the organizational failures in security management present in this case.',
    answer: 'Four systemic failures were identified: (1) no policy review cycle — security policies had not been reviewed for three years and contained no provisions for the controls that would have limited this incident; (2) no scheduled vulnerability assessments — neither technical nor physical assessments had been conducted, leaving CCTV blind spots and the absent offboarding procedure unidentified; (3) no mechanism to flag that security awareness training had become outdated relative to current threat patterns; and (4) no independent audit function to verify that controls described in policy were actually implemented. The organization had effectively exited the security maintenance cycle.',
  },
  {
    question: 'Recommend improvements to the security management program.',
    answer: 'Recommended improvements: establish a Security Steering Committee with responsibility for owning and driving the maintenance cycle; schedule annual policy reviews with mandatory mid-year spot checks triggered by significant incidents or threat intelligence changes; mandate quarterly technical and physical vulnerability assessments with findings tracked to remediation; require semi-annual security awareness training for all staff with content updated to reflect current threat patterns; and schedule annual independent audits conducted by a party with no line accountability to the IT Security team whose controls are being assessed.',
  },
  {
    question: 'Discuss the role of continuous monitoring in preventing this type of incident.',
    answer: "Continuous monitoring is the control that catches anomalies between scheduled assessments. Centralized log management aggregating account activity, access card events, and endpoint USB connections would have flagged the suspect's post-resignation account activity within hours of the first login attempt. After-hours access alerts configured on the physical access control system would have triggered a guard response at 23:37. Account activity dashboards would have shown administrator-level operations being performed by an account whose owner had already resigned. The 14-day gap between resignation and detection is directly attributable to the absence of these monitoring capabilities.",
  },
];

const findings = [
  {
    label: 'POLICY REVIEW GAP: 3 YEARS',
    detail: 'Security policies had not been formally reviewed in three years at the time of the incident. Policies contained no provisions for USB device restrictions, physical access deactivation timelines, or offboarding security requirements.',
    borderColor: '#EF4444',
  },
  {
    label: 'NO VULNERABILITY ASSESSMENTS',
    detail: 'Neither technical nor physical vulnerability assessments had been conducted within the review period. Three CCTV blind spots and the absence of anti-tailgating controls at the server room were unknown to the security team prior to the incident.',
    borderColor: '#EF4444',
  },
  {
    label: 'TRAINING: PREDATED THREAT LANDSCAPE',
    detail: 'Security awareness training materials in use at the time of the incident predated current threat patterns. Staff had not been trained on insider threat indicators, USB device risks, or physical security procedures in the review period.',
    borderColor: '#F59E0B',
  },
  {
    label: 'AUDIT FUNCTION: ABSENT',
    detail: 'No independent audit function existed to verify that security controls described in policy were actually implemented and effective. The offboarding procedure gap, USB logging absence, and CCTV blind spots had not been identified by any internal review prior to the incident.',
    borderColor: '#EF4444',
  },
];

export default function Phase4() {
  return (
    <PhaseLayout
      eyebrow="// PHASE 04 — SECURITY MANAGEMENT"
      title="Security Management and Maintenance Review"
      scenario="Deeper investigation revealed systemic failures in the university's security maintenance program. Security policies had not been reviewed in three years, vulnerability assessments had not been conducted on any regular schedule, security awareness training had not been updated to reflect current threat patterns, and no independent audit had been completed within the review period."
      tasks={tasks}
      findings={findings}
    />
  );
}

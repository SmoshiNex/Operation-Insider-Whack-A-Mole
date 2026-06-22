import PhaseLayout from './PhaseLayout.jsx';

const tasks = [
  {
    question: 'Define digital forensics.',
    answer: 'Digital forensics is the process of identifying, collecting, preserving, analyzing, and presenting digital evidence to support incident investigations, internal disciplinary proceedings, and legal or law enforcement action. It is a disciplined technical process with strict procedural requirements designed to ensure that evidence remains admissible and defensible when subjected to legal scrutiny. In organizational contexts, it provides the factual foundation that separates documented findings from unsubstantiated allegation.',
  },
  {
    question: 'Explain the importance of digital evidence in security incidents.',
    answer: 'Digital evidence can reconstruct exactly what happened, when, who was responsible, what was accessed, and what was affected — with a precision that witness accounts and circumstantial observation cannot match. Without it, disciplinary or legal action rests on inference. With it, specific file transfers can be attributed to specific accounts at specific timestamps, browser deletion activity can be correlated with physical entry events, and remote access can be traced to a specific IP address on a specific date.',
  },
  {
    question: 'Describe the five phases of a digital forensics investigation.',
    answer: 'The five phases are: (1) Identification — locate and document potential evidence sources; in this case, the workstation, USB connection event logs, physical access card logs, CCTV footage, and server authentication records. (2) Collection — acquire evidence without altering it, typically by creating a forensic bit-for-bit image of storage media. (3) Preservation — maintain evidence integrity through hash verification; a SHA-256 hash computed immediately after imaging detects any subsequent modification to even a single bit. (4) Analysis — examine the forensic image for deleted files, browser artifacts, account logs, and transfer records to reconstruct the timeline of events. (5) Presentation — document and communicate findings clearly for management, HR, legal counsel, or law enforcement.',
  },
  {
    question: 'Explain why evidence preservation is critical.',
    answer: 'Any modification to evidence after the point of collection — even opening a file to view it — alters file system metadata including last-accessed timestamps, and can render that evidence inadmissible in legal proceedings. Courts require proof that evidence has not been altered between collection and presentation. Forensic imaging creates a write-blocked copy of the original media on which all analysis is performed, while the original is stored in a controlled environment. Hash verification provides mathematical proof that the image is an exact bit-for-bit copy and that neither image nor original has been modified.',
  },
  {
    question: 'Define chain of custody and explain its significance.',
    answer: 'Chain of custody is a documented record of who collected evidence, under what conditions, at what time, how it was packaged and stored, and who accessed it at every subsequent point. A break in custody — an undocumented transfer, a gap in the log, or an unwitnessed access event — gives opposing counsel grounds to argue that the evidence may have been tampered with and should be excluded. In criminal proceedings, this can result in critical evidence being ruled inadmissible. Continuous, documented custody from collection to presentation is not bureaucratic procedure — it is what makes digital evidence legally defensible.',
  },
  {
    question: 'Identify the digital evidence sources available in this investigation.',
    answer: 'Evidence sources identified: (1) The suspect workstation forensic image, containing deleted documents, browser history artifacts, and OS-level USB connection event logs with device serial numbers and timestamps. (2) Windows Registry USBSTOR keys, providing 14 distinct connection events. (3) Access card system logs confirming the 23:37 server room entry. (4) CCTV footage for available corridor segments. (5) Server authentication logs showing post-resignation remote logins from an off-campus IP address three days after departure. (6) Recovered deleted files providing evidence of the data accessed and transferred.',
  },
  {
    question: 'Explain how forensic findings support disciplinary and legal proceedings.',
    answer: 'Forensic findings provide a factual record that can withstand cross-examination. Hash-verified, chain-of-custody-documented evidence showing specific file transfers attributed to a named account at specific timestamps removes ambiguity about what occurred. Browser history deletion timestamped to the night of the server room entry suggests consciousness of guilt. Remote system access from off-campus three days post-resignation establishes continued unauthorized use of credentials after the legitimate authorization period ended. Together these findings support both internal disciplinary action and, if referred, criminal prosecution.',
  },
];

const findings = [
  {
    label: 'DELETED FILES: RECOVERED',
    detail: 'Files deleted from the suspect workstation were recovered through forensic imaging of unallocated disk sectors. Recovery confirmed the document types and classification levels of material accessed during the incident session.',
    borderColor: '#22C55E',
  },
  {
    label: 'BROWSER HISTORY: TIMESTAMPED DELETION',
    detail: 'Browser history deletion activity was recovered and timestamped to 23:40 on the night of the server room entry — three minutes after the initial RFID access event. The deletion pattern indicates deliberate evidence removal.',
    borderColor: '#3B82F6',
  },
  {
    label: 'USB EVENTS: 14 CONNECTIONS LOGGED',
    detail: 'Analysis of Windows Registry USBSTOR keys and system event logs identified 14 distinct USB device connection events attributable to the personal device used in the incident, spanning the session period from 23:37 to 00:15.',
    borderColor: '#3B82F6',
  },
  {
    label: 'REMOTE ACCESS: POST-RESIGNATION',
    detail: 'Server authentication logs confirmed an account login from an off-campus IP address three days after the resignation date. The session used credentials that IT Security had not yet deactivated and accessed university file systems remotely.',
    borderColor: '#EF4444',
  },
];

export default function Phase5() {
  return (
    <PhaseLayout
      eyebrow="// PHASE 05 — DIGITAL FORENSICS"
      title="Digital Forensics Investigation"
      scenario="Forensic analysts received the suspect's workstation for examination following the detection of the incident. The drive image yielded deleted documents, deleted browser history with recoverable timestamps, OS-level USB connection event records, unauthorized file transfer logs, and suspicious account activity. Investigators were instructed to preserve all evidence to the standard required for potential legal proceedings."
      tasks={tasks}
      findings={findings}
    />
  );
}

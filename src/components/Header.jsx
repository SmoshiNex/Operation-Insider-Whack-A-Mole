import s from './Header.module.css';

export default function Header() {
  return (
    <header className={s.header}>
      <span className={s.caseId}>CASE FILE #02</span>
      <div className={s.pills}>
        <span className={`${s.pill} ${s.red}`}>THREAT: HIGH</span>
        <span className={`${s.pill} ${s.amber}`}>STATUS: ACTIVE INVESTIGATION</span>
        <span className={`${s.pill} ${s.blue}`}>DEPT: IT SECURITY</span>
      </div>
    </header>
  );
}

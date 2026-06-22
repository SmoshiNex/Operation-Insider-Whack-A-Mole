import s from './TaskItem.module.css';

export default function TaskItem({ number, question, answer }) {
  return (
    <div className={s.item}>
      <span className={s.number}>T{String(number).padStart(2, '0')}</span>
      <div className={s.content}>
        <p className={s.question}>{question}</p>
        <p className={s.answer}>{answer}</p>
      </div>
    </div>
  );
}

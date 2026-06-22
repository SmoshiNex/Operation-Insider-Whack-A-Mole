import { motion } from 'framer-motion';
import TaskItem from './TaskItem.jsx';
import FindingCard from './FindingCard.jsx';
import s from './PhaseLayout.module.css';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

export default function PhaseLayout({ eyebrow, title, scenario, tasks, findings }) {
  return (
    <motion.div
      className={s.phase}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <p className={s.eyebrow}>{eyebrow}</p>
      <h2 className={s.title}>{title}</h2>

      <div className={s.scenario}>
        <p className={s.scenarioLabel}>// SCENARIO</p>
        <p className={s.scenarioText}>{scenario}</p>
      </div>

      <section className={s.tasks}>
        <p className={s.sectionLabel}>// INVESTIGATION TASKS</p>
        {tasks.map((task, i) => (
          <TaskItem key={i} number={i + 1} question={task.question} answer={task.answer} />
        ))}
      </section>

      <section className={s.findings}>
        <p className={s.sectionLabel}>// KEY FINDINGS</p>
        <motion.div
          className={s.grid}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {findings.map((finding, i) => (
            <FindingCard key={i} {...finding} />
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
}

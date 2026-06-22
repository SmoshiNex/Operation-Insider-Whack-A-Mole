import { motion } from 'framer-motion';
import s from './FindingCard.module.css';

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};

export default function FindingCard({ label, detail, borderColor = '#EF4444' }) {
  return (
    <motion.div
      variants={cardVariants}
      className={s.card}
      style={{ borderLeftColor: borderColor }}
    >
      <span className={s.label}>{label}</span>
      <p className={s.detail}>{detail}</p>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { processSteps } from '../data/process';
import './Timeline.css';

export default function Timeline() {
  return (
    <div className="timeline">
      {processSteps.map((step, i) => (
        <motion.div
          key={step.num}
          className="timeline-item"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
        >
          <div className="timeline-num">{step.num}</div>
          <div className="timeline-card">
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
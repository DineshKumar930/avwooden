import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import './Counter.css';

export default function Counter({ end, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (t) => {
      if (!start) start = t;
      const progress = Math.min((t - start) / duration, 1);
      setValue(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end]);

  return (
    <div className="counter" ref={ref}>
      <span className="counter-num">{value}{suffix}</span>
      <span className="counter-label">{label}</span>
    </div>
  );
}
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import './GalleryItem.css';

export default function GalleryItem({ item, onOpen }) {
  return (
    <motion.div
      className="gallery-item"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      onClick={() => onOpen && onOpen(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen && onOpen(item);
        }
      }}
      aria-label={`View ${item.title}`}
    >
      <div className="gallery-item-frame">
        <img src={item.img} alt={item.title} loading="lazy" />
      </div>

      <div className="gallery-item-overlay">
        <span className="gallery-cat">{item.category}</span>
        <h4>{item.title}</h4>
        <p>{item.desc}</p>
        <span className="gallery-expand" aria-hidden="true">
          <Expand size={16} />
        </span>
      </div>
    </motion.div>
  );
}
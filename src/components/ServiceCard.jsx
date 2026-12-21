import { motion } from 'framer-motion';
import { ArrowRight, Hammer, CookingPot, DoorOpen, Archive, LayoutGrid, BedDouble, Briefcase, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceCard.css';

const icons = { Hammer, CookingPot, DoorOpen, Archive, LayoutGrid, BedDouble, Briefcase, Ruler };

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon] || Hammer;
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <div className="service-card-img">
        <img src={service.img} alt={service.title} loading="lazy" />
        <div className="service-card-icon">
          <Icon size={22} />
        </div>
      </div>
      <div className="service-card-body">
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        <Link to="/services" className="service-learn">
          Learn More <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  );
}
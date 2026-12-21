import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import './Services.css';

export default function Services() {
  return (
    <div className="services-page">
      <section className="page-hero" style={{ backgroundImage: "url('/images/services-hero.jpg')" }}>
        <div className="page-hero-overlay" />
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p>Our Services</p>
          <h1>Craftsmanship Tailored to Your Vision</h1>
        </motion.div>
      </section>

      <section className="services-list">
        <SectionHeading
          eyebrow="What We Offer"
          title="Premium Carpentry Services"
          subtitle="Whether it's a single statement piece or a complete interior, we bring the same dedication to every job."
        />
        <div className="services-grid">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
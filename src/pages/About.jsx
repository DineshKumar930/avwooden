import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import './About.css';

const values = [
  'Sustainably sourced premium wood',
  'Traditional joinery meets modern design',
  'Transparent pricing and timelines',
  'Personal attention to every project',
];

export default function About() {
  return (
    <div className="about-page">
      <section className="page-hero" style={{ backgroundImage: "url('/images/gal3.jpeg')" }}>
        <div className="page-hero-overlay" />
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p>About Us</p>
          <h1>Passion for Wood. Excellence in Craft.</h1>
        </motion.div>
      </section>

      <section className="about-story">
        <div className="about-story-text">
          <SectionHeading eyebrow="Our Story" title="From a Small Workshop to a Trusted Brand" />
          <p>
            AV Wooden Craft began with a simple belief — that wood, shaped by skilled hands, can transform
            a house into a home. What started as a modest workshop has grown into a full-service carpentry
            studio trusted by families and businesses alike.
          </p>
          <p>
            Every project we take on is a partnership. We listen first, design thoughtfully, and craft
            with care — because we know the pieces we make will live in your space for years to come.
          </p>
        </div>
        <div className="about-story-img">
          <img src="/images/gal.jpeg" alt="Workshop" loading="lazy" />
        </div>
      </section>

      <section className="about-philosophy">
        <SectionHeading
          eyebrow="Our Philosophy"
          title="Quality Materials. Skilled Workmanship."
          subtitle="We believe great woodwork starts with great fundamentals."
        />
        <div className="philosophy-grid">
          <motion.div
            className="philosophy-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3>Quality Materials</h3>
            <p>We hand-select every board for grain, strength, and character — no shortcuts, ever.</p>
          </motion.div>
          <motion.div
            className="philosophy-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3>Skilled Workmanship</h3>
            <p>Our artisans combine time-honoured techniques with modern precision tools.</p>
          </motion.div>
          <motion.div
            className="philosophy-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3>Professional Process</h3>
            <p>A clear, five-step workflow keeps you informed from consultation to installation.</p>
          </motion.div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-img">
          <img src="/images/abt2.jpeg" alt="Craftsmanship" loading="lazy" />
        </div>
        <div className="about-values-text">
          <SectionHeading eyebrow="What We Stand For" title="Our Commitments" />
          <ul>
            {values.map((v) => (
              <motion.li
                key={v}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <span><Check size={16} /></span> {v}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

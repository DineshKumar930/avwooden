import { motion } from 'framer-motion';
import {
  Gem,
  Hammer,
  Palette,
  Eye,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import './WhyChooseUs.css';

const items = [
  {
    icon: Gem,
    title: 'Premium Quality Materials',
    desc: 'Only the finest, sustainably sourced wood for lasting beauty.',
  },
  {
    icon: Hammer,
    title: 'Skilled Craftsmanship',
    desc: 'Master artisans with years of hands-on experience.',
  },
  {
    icon: Palette,
    title: 'Custom Designs',
    desc: 'Every piece tailored to your style, space, and needs.',
  },
  {
    icon: Eye,
    title: 'Attention to Detail',
    desc: 'Finishes, joints, and textures perfected with care.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    desc: 'Your happiness is the measure of our success.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Service',
    desc: 'On-time delivery and dependable support throughout.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="Built on Trust, Crafted with Care"
        subtitle="Six reasons clients across the region trust AV Wooden Craft with their homes and offices."
      />

      <div className="why-grid">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className="why-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
            >
              <div className="why-icon">
                <Icon size={26} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
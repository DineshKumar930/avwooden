import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="contact-page">
      <section className="page-hero" style={{ backgroundImage: "url('/images/gal1.jpeg')" }}>
        <div className="page-hero-overlay" />
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p>Contact</p>
          <h1>Let's Build Something Beautiful</h1>
        </motion.div>
      </section>

      <section className="contact-section">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Request a Free Quote"
          subtitle="Tell us about your project and we'll get back to you within 24 hours."
        />
        <div className="contact-grid">
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> Send Message
            </button>
            {sent && <p className="form-success">Thanks! We'll be in touch soon.</p>}
          </motion.form>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="contact-info-item">
              <Phone size={20} />
              <div>
                <h4>Phone</h4>
                <p>+91 9616945898</p>
              </div>
            </div>
            <div className="contact-info-item">
              <Mail size={20} />
              <div>
                <h4>Email</h4>
                <p>avwoodencraft@gmail.com</p>
              </div>
            </div>
            <div className="contact-info-item">
              <MapPin size={20} />
              <div>
                <h4>Location</h4>
                <p>Sahjanwa, Gorakhpur, Uttar Pradesh, India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
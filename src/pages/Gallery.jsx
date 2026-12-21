import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import GalleryItem from '../components/GalleryItem';
import Lightbox from '../components/Lightbox';
import { galleryItems, categories } from '../data/gallery';
import './Gallery.css';

export default function Gallery() {
  const [activeCat, setActiveCat] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filtered =
    activeCat === 'All' ? galleryItems : galleryItems.filter((i) => i.category === activeCat);

  return (
    <div className="gallery-page">
      <section className="page-hero" style={{ backgroundImage: "url('/images/gal.jpeg')" }}>
        <div className="page-hero-overlay" />
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p>Portfolio</p>
          <h1>Our Gallery of Woodwork</h1>
        </motion.div>
      </section>

      <section className="gallery-section">
        <SectionHeading
          eyebrow="Explore"
          title="Projects That Speak for Themselves"
          subtitle="Filter by category and click any image to view details."
        />
        <div className="gallery-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCat === cat ? 'active' : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <motion.div className="gallery-masonry" layout>
          <AnimatePresence>
            {filtered.map((item) => (
              <GalleryItem key={item.id} item={item} onOpen={setLightboxItem} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
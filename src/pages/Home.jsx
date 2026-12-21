import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import GalleryItem from '../components/GalleryItem';
import Timeline from '../components/Timeline';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Counter from '../components/Counter';
import { services } from '../data/services';
import { galleryItems } from '../data/gallery';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const sliderImages = [
    '/images/gal1.jpeg',
    '/images/gal2.jpeg',
    '/images/gal3.jpeg',
    '/images/gal4.jpeg',
    '/images/sal1.jpeg',
    '/images/door1.jpeg',
    '/images/door2.jpeg',
    '/images/sal2.png',
    '/images/temp2.jpeg',
    
  ];``

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg" ref={bgRef} style={{ backgroundImage: "url('/images/gal3.jpeg')" }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Premium Carpentry & Wooden Craft
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Crafting Wood Into <span>Timeless Masterpieces.</span>
          </motion.h1>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            Where creativity meets craftsmanship. We bring your wooden furniture and interior dreams to life.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            <Link to="/gallery" className="btn btn-primary">
              Explore Our Work <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get a Free Quote
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <span>Scroll</span>
          <ChevronDown size={22} />
        </motion.div>
      </section>

      {/* SLIDER SHOWCASE */}
      <section className="slider-showcase">
        <SectionHeading
          eyebrow="Our Craft"
          title="A Glimpse of Our Woodwork"
          subtitle="Swipe through some of our favourite creations — each piece shaped by hand and heart."
        />
        <Swiper
          modules={[Autoplay, Pagination, EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 2.6 },
          }}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2, slideShadows: false }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="showcase-swiper"
        >
          {sliderImages.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="showcase-slide">
                <img src={img} alt={`Craft ${i + 1}`} loading="lazy" />
                <div className="showcase-slide-overlay">
                  <span>Premium Woodwork</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* COUNTERS */}
      <section className="counters">
        <Counter end={45} suffix="+" label="Years Experience" />
        <Counter end={520} suffix="+" label="Projects Completed" />
        <Counter end={400} suffix="+" label="Happy Clients" />
        <Counter end={50} suffix="+" label="Unique Designs" />
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview">
        <div className="about-preview-img">
          <img src="/images/about.jpg" alt="Our workshop" loading="lazy" />
        </div>
        <div className="about-preview-text">
          <SectionHeading
            eyebrow="About Us"
            title="Passion for Wood. Excellence in Craft."
            subtitle=""
          />
          <p>
            At AV Wooden Craft, every piece tells a story. With years of hands-on experience and a deep
            love for natural wood, we create furniture and interiors that are as durable as they are beautiful.
          </p>
          <p>
            From selecting premium timber to the final polish, our artisans pour their heart into every
            detail — ensuring your space feels warm, personal, and timeless.
          </p>
          <Link to="/about" className="btn btn-primary">
            Learn More About Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="services-preview">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          subtitle="From bespoke furniture to complete interior woodwork, we bring craftsmanship to every corner."
        />
        <div className="services-grid">
          {services.slice(0, 4).map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        <div className="center-cta">
          <Link to="/services" className="btn btn-outline-dark">
            View All Services <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="gallery-preview">
        <SectionHeading
          eyebrow="Our Work"
          title="Recent Projects"
          subtitle="Explore a selection of our favourite completed projects."
        />
        <div className="gallery-masonry">
          {galleryItems.slice(0, 6).map((item) => (
            <GalleryItem key={item.id} item={item} />
          ))}
        </div>
        <div className="center-cta">
          <Link to="/gallery" className="btn btn-primary">
            View Full Gallery <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <WhyChooseUs />

      {/* PROCESS */}
      <section className="process-section">
        <SectionHeading
          eyebrow="How We Work"
          title="Our Working Process"
          subtitle="A simple, transparent journey from first hello to final installation."
          light
        />
        <Timeline />
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />
    </div>
  );
}
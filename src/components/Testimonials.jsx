import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import SectionHeading from './SectionHeading';
import './Testimonials.css';

/**
 * Add genuine customer reviews here only.
 * Example shape:
 * {
 *   name: 'Anita Sharma',
 *   role: 'Homeowner, Pune',
 *   text: 'AV Wooden Craft transformed our kitchen...',
 *   rating: 5, // only include if genuinely provided by the customer
 * }
 */
const reviews = [];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title="What Our Clients Say"
        subtitle="Real feedback from real customers."
        light
      />

      {reviews.length === 0 ? (
        <motion.p
          className="testimonials-empty"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Customer reviews will appear here as we collect them.
        </motion.p>
      ) : (
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 },
          }}
          spaceBetween={28}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={reviews.length > 3}
          className="testimonials-swiper"
        >
          {reviews.map((r, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-card">
                <Quote className="testimonial-quote" size={36} />
                {typeof r.rating === 'number' && (
                  <div className="testimonial-stars" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, s) => (
                      <Star key={s} size={15} fill="currentColor" />
                    ))}
                  </div>
                )}
                <p className="testimonial-text">{r.text}</p>
                <div className="testimonial-author">
                  <strong>{r.name}</strong>
                  {r.role && <span>{r.role}</span>}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
}
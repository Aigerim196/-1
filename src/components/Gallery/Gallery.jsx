
import { useState } from 'react';
import { galleryImages } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './Gallery.css';

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">Галерея</span>
          <h2 className="section__title">Мектеп өмүрү</h2>
          <p className="section__desc">Окуу процесси, иш-чаралар жана спорттук ийгиликтер</p>
        </AnimatedSection>
        <div className="gallery__grid">
          {galleryImages.map((src, i) => (
            <AnimatedSection key={src} delay={i % 3} className={`gallery__item gallery__item--${(i % 3) + 1}`}>
              <button type="button" className="gallery__btn" onClick={() => setLightbox(src)}>
                <img src={src} alt={`Галерея ${i + 1}`} loading="lazy" />
                <span className="gallery__overlay">+</span>
              </button>
            </AnimatedSection>
          ))}
        </div>
      </div>
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <button type="button" className="lightbox__close" aria-label="Жабуу">×</button>
          <img src={lightbox} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

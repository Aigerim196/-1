
import { useEffect, useState } from 'react';
import { testimonials } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './Testimonials.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[active];

  return (
    <section className="section section--alt testimonials">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">Пикирлер</span>
          <h2 className="section__title">Окуучулар жана ата-энелер айтышат</h2>
        </AnimatedSection>
        <div className="testimonials__slider card">
          <div className="testimonials__track" style={{ transform: `translateX(-${active * 100}%)` }}>
            {testimonials.map((item) => (
              <blockquote key={item.name} className="testimonials__slide">
                <p className="testimonials__text">"{item.text}"</p>
                <footer className="testimonials__author">
                  <img src={item.avatar} alt="" />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.grade}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === active ? 'active' : ''}
                onClick={() => setActive(i)}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

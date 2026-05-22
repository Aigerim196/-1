
import { useState } from 'react';
import { faqItems } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './FAQ.css';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section section--alt faq">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">FAQ</span>
          <h2 className="section__title">Көп берилүүчү суроолор</h2>
        </AnimatedSection>
        <div className="faq__list">
          {faqItems.map((item, i) => (
            <AnimatedSection key={item.q} delay={i % 3}>
              <div className={`faq__item card ${open === i ? 'faq__item--open' : ''}`}>
                <button type="button" className="faq__question" onClick={() => setOpen(open === i ? -1 : i)}>
                  {item.q}
                  <span className="faq__icon">{open === i ? '−' : '+'}</span>
                </button>
                <div className="faq__answer">
                  <p>{item.a}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

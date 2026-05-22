
import { newsItems } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './News.css';

export default function News() {
  return (
    <section id="news" className="section section--alt">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">Жаңылыктар</span>
          <h2 className="section__title">Акыркы жаңылыктар</h2>
        </AnimatedSection>
        <div className="news__grid">
          {newsItems.map((item, i) => (
            <AnimatedSection key={item.title} delay={i}>
              <article className="news-card card">
                <div className="news-card__img">
                  <img src={item.image} alt="" loading="lazy" />
                  <span className="news-card__date">{item.date}</span>
                </div>
                <div className="news-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <a href="#news" className="news-card__link">Көбүрөөк окуу →</a>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

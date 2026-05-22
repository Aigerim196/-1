import { teachers } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './Teachers.css';

export default function Teachers() {
  return (
    <section id="teachers" className="section section--alt">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">Мугалимдер</span>
          <h2 className="section__title">Биздин мыкты команда</h2>
          <p className="section__desc">Тажрыйбалуу адистер — окуучулардын ийгиликтеринин негизи</p>
        </AnimatedSection>
        <div className="teachers__grid">
          {teachers.map((t, i) => (
            <AnimatedSection key={t.name} delay={i % 3}>
              <article className="teacher-card card">
                <div className="teacher-card__img-wrap">
                  <img src={t.image} alt={t.name} loading="lazy" />
                </div>
                <div className="teacher-card__body">
                  <h3>{t.name}</h3>
                  <p>{t.subject}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

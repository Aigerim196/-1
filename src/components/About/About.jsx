import { school } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <AnimatedSection className="about__visual">
          <div className="about__img-wrap card">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=700&h=500&fit=crop"
              alt="Мектеп имараты"
              loading="lazy"
            />
            <div className="about__badge card">
              <strong>№1</strong>
              <span>Токтогул шаары</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={1} className="about__text">
          <span className="section__label">Мектеп жөнүндө</span>
          <h2 className="section__title">{school.fullName}</h2>
          <p className="about__lead">
            Биздин мектеп — Токтогул шаарынын негизги билим берүү мекемелеринин бири.
            Окуучуларга сапаттуу билим, тарбия жана жеке өнүгүү мүмкүнчүлүктөрүн түзөбүз.
          </p>
          <ul className="about__features">
            <li className="card">
              <span className="about__icon">📚</span>
              <div>
                <strong>Заманбап программа</strong>
                <p>Мамлекеттик стандарттарга ылайык сапаттуу билим</p>
              </div>
            </li>
            <li className="card">
              <span className="about__icon">🏆</span>
              <div>
                <strong>Ийгиликтер</strong>
                <p>Олимпиада, спорт жана чыгармачылык иш-чаралар</p>
              </div>
            </li>
            <li className="card">
              <span className="about__icon">🤝</span>
              <div>
                <strong>Коомчулук</strong>
                <p>Ата-энелер жана окуучулар менен тыгыз байланыш</p>
              </div>
            </li>
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
}

import { school } from '../../data/content';
import AnimatedSection from '../AnimatedSection';
import './History.css';

const timeline = [
  {
    year: '1965',
    title: 'Мектептин ачылышы',
    text: 'Токтогул шаарында №1 жалпы орто билим берүү мектеби негизделди.',
  },
  {
    year: '1990',
    title: 'Өнүгүү жана кеңейтүү',
    text: 'Жаңы имарат, спорт залы жана лабораториялар иштете баштады.',
  },
  {
    year: '2010',
    title: 'Заманбаплаштыруу',
    text: 'Компьютердик кабинеттер, интернет жана санарип окуу куралдары киргизилди.',
  },
  {
    year: '2025',
    title: 'Жетишкендиктер',
    text: 'Республикалык олимпиадаларда медалдар, мыкты мектеп статусу жана жаңы ремонт.',
  },
];

const milestones = [
  'Райондук олимпиадада дайыма жеңүүчүлөр',
  'Спорттук мелдештерде 1-орундар',
  'Маданий иш-чаралар жана фестивалдар',
  'Мектептүүк ремонт жана жаңы жабдуулар',
];

export default function History() {
  return (
    <section id="history" className="section section--alt">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">Тарых</span>
          <h2 className="section__title">Мектептин тарыхы</h2>
          <p className="section__desc">
            {school.foundedYear}-жылдан бери Токтогул шаарынын билим берүү тармагында ишенимдүү ордо
          </p>
        </AnimatedSection>

        <div className="history__grid">
          <AnimatedSection className="history__timeline">
            {timeline.map((item, i) => (
              <article key={item.year} className={`history__item card ${i % 2 ? 'history__item--alt' : ''}`}>
                <span className="history__year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </AnimatedSection>

          <AnimatedSection delay={1} className="history__achievements">
            <div className="history__stats card">
              <span className="history__founded">{school.foundedYear}</span>
              <p>жылдан бери иштейт</p>
            </div>
            <h3>Негизги жетишкендиктер</h3>
            <ul>
              {milestones.map((m) => (
                <li key={m}>
                  <span className="history__check">✓</span>
                  {m}
                </li>
              ))}
            </ul>
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=350&fit=crop"
              alt="Мектеп тарыхы"
              className="history__img"
              loading="lazy"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

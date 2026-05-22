import { school } from '../../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1580582932707-658ea837b216?w=1920&h=1080&fit=crop"
          alt="Токтогул №1 мектеби"
          className="hero__image"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__particles" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <span key={i} className={`hero__particle hero__particle--${i + 1}`} />
        ))}
      </div>

      <div className="container hero__content">
        <span className="hero__badge hero-anim hero-anim--1">ЖОББМ • Токтогул шаары</span>
        <h1 className="hero__title hero-anim hero-anim--2">
          {school.fullName}
        </h1>
        <p className="hero__subtitle hero-anim hero-anim--3">
          Заманбап билим, мыкты мугалимдер жана жаркын келечек —
          ар бир окуучунун ийгиликтери үчүн биз бирге иштейбиз.
        </p>
        <div className="hero__actions hero-anim hero-anim--4">
          <a href="#about" className="btn btn--primary">Мектеп жөнүндө</a>
          <a href="#admission" className="btn btn--outline">Онлайн катталуу</a>
        </div>
        <a href="#about" className="hero__scroll" aria-label="Төмөн жылдыруу">
          <span className="hero__scroll-icon" />
        </a>
      </div>
    </section>
  );
}

import AnimatedSection from '../AnimatedSection';
import './Director.css';

export default function Director() {
  return (
    <section id="director" className="section">
      <div className="container director">
        <AnimatedSection className="director__photo-wrap">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=600&fit=crop"
            alt="Тагаева Рахат Аралбекова"
            className="director__photo"
          />
        </AnimatedSection>
        <AnimatedSection delay={1} className="director__content">
          <span className="section__label">Директор</span>
          <h2 className="section__title">Тагаева Рахат Аралбекова</h2>
          <p className="director__role">Мектеп директору</p>
          <blockquote className="director__quote card">
            <p>
              «Урматтуу ата-энелер, мугалимдер жана окуучулар! Токтогул атындагы №1 мектеби —
              бул билим, тарбия жана маданияттын үйү. Ар бир окуучунун жаркын келечеги үчүн
              биздин команда күндө-түндө эмгек кылат. Сиздерди биздин үлүштүү мектеп коомчулугуна
              чын жүрөктөн кош келиңиздер!»
            </p>
            <footer>— Тагаева Рахат Аралбекова</footer>
          </blockquote>
          <p className="director__bio">
            Көп жылдык педагогикалык тажрыйбасы бар. Мектептин стратегиялык өнүгүүсүнө,
            мугалимдердин кесиптик өсүүсүнө жана окуучулардын ийгиликтерине жетекчилик кылат.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

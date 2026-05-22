
import { achievements } from '../../data/content';
import { useCounter } from '../../hooks/useCounter';
import { useInView } from '../../hooks/useInView';
import './Achievements.css';

function StatCard({ value, suffix, label }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const count = useCounter(value, 2200, inView);
  return (
    <div ref={ref} className="stat-card card">
      <span className="stat-card__num">
        {count}{suffix}
      </span>
      <span className="stat-card__label">{label}</span>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="achievements section">
      <div className="container">
        <div className="achievements__header">
          <h2>Мектептин жетишкендиктери</h2>
          <p>Сандар биздин ийгиликтерибизди айтып турат</p>
        </div>
        <div className="achievements__grid">
          {achievements.map((a) => (
            <StatCard key={a.label} {...a} />
          ))}
        </div>
      </div>
    </section>
  );
}


import { school } from '../../data/content';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">№1</span>
          <div>
            <strong>{school.fullName}</strong>
            <p>{school.tagline}</p>
          </div>
        </div>
        <div className="footer__links">
          <a href="#about">Мектеп жөнүндө</a>
          <a href="#admission">Катталуу</a>
          <a href="#contact">Байланыш</a>
        </div>
        <p className="footer__copy">© {year} {school.fullName}. Бардык укуктар корголгон.</p>
      </div>
    </footer>
  );
}

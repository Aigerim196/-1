
import { useState } from 'react';
import { school } from '../../data/content';
import { sendToTelegram } from '../../api/telegram';
import Map2GIS from '../Map2GIS/Map2GIS';
import AnimatedSection from '../AnimatedSection';
import './Contact.css';

const initialForm = { name: '', phone: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await sendToTelegram('contact', form);
      setSent(true);
      setForm(initialForm);
    } catch {
      setError('Билдирүү жөнөтүлбөй калды. Кайра аракет кылыңыз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <AnimatedSection className="section__header">
          <span className="section__label">Байланыш</span>
          <h2 className="section__title">Биз менен байланышыңыз</h2>
        </AnimatedSection>
        <div className="contact__grid">
          <AnimatedSection delay={1} className="contact__info">
            <div className="contact__card card">
              <span className="contact__icon">📍</span>
              <h3>Дарек</h3>
              <p>{school.address}</p>
            </div>
            <div className="contact__card card">
              <span className="contact__icon">📞</span>
              <h3>Телефон</h3>
              <a href={`tel:${school.phone.replace(/\s/g, '')}`}>{school.phone}</a>
            </div>
            <div className="contact__card card">
              <span className="contact__icon">✉️</span>
              <h3>Email</h3>
              <a href={`mailto:${school.email}`}>{school.email}</a>
            </div>
            <div className="contact__card card">
              <span className="contact__icon">📷</span>
              <h3>Instagram</h3>
              <a href={school.instagram} target="_blank" rel="noopener noreferrer">@{school.instagramHandle}</a>
            </div>

            <form className="contact__form card" onSubmit={handleSubmit}>
              <h3>Билдирүү жөнөтүү</h3>
              {sent ? (
                <p className="contact__success">✓ Рахмат! Билдирүүңүз Telegramга жөнөтүлдү.</p>
              ) : (
                <>
                  {error && <p className="contact__error" role="alert">{error}</p>}
                  <label>
                    Аты-жөнү
                    <input type="text" required value={form.name} onChange={update('name')} disabled={loading} />
                  </label>
                  <label>
                    Телефон
                    <input type="tel" required value={form.phone} onChange={update('phone')} disabled={loading} />
                  </label>
                  <label>
                    Билдирүү
                    <textarea rows={3} required value={form.message} onChange={update('message')} disabled={loading} />
                  </label>
                  <button type="submit" className="btn btn--primary" disabled={loading}>
                    {loading ? 'Жөнөтүлүүдө...' : 'Жөнөтүү'}
                  </button>
                </>
              )}
            </form>
          </AnimatedSection>
          <AnimatedSection delay={2} className="contact__map card">
            <Map2GIS />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

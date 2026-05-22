
import { useState } from 'react';
import { sendToTelegram } from '../../api/telegram';
import AnimatedSection from '../AnimatedSection';
import './Admission.css';

const initialForm = {
  name: '', phone: '', email: '', grade: '', message: '',
};

export default function Admission() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState(initialForm);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await sendToTelegram('admission', form);
      setSent(true);
      setForm(initialForm);
    } catch {
      setError('Арыз жөнөтүлбөй калды. Кайра аракет кылыңыз же телефон аркылуу байланышыңыз.');
    } finally {
      setLoading(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <section id="admission" className="section">
      <div className="container admission">
        <AnimatedSection>
          <span className="section__label">Катталуу</span>
          <h2 className="section__title">Онлайн кабыл алуу</h2>
          <p className="section__desc">
            Форманы толтуруңуз, биз 24 саат ичинде сиз менен байланышабыз.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={1}>
          {sent ? (
            <div className="admission__success card">
              <span className="admission__success-icon">✓</span>
              <h3>Рахмат! Арыз кабыл алынды</h3>
              <p>Жакынкы убакта сиз менен телефон аркылуу байланышабыз.</p>
            </div>
          ) : (
            <form className="admission__form card" onSubmit={handleSubmit}>
              {error && <p className="admission__error" role="alert">{error}</p>}
              <div className="admission__row">
                <label>
                  Аты-жөнү
                  <input type="text" required value={form.name} onChange={update('name')} placeholder="Мисалы: Айгерим Бекова" disabled={loading} />
                </label>
                <label>
                  Телефон
                  <input type="tel" required value={form.phone} onChange={update('phone')} placeholder="+996 555 123 456" disabled={loading} />
                </label>
              </div>
              <div className="admission__row">
                <label>
                  Email
                  <input type="email" value={form.email} onChange={update('email')} placeholder="email@mail.com" disabled={loading} />
                </label>
                <label>
                  Класс
                  <select required value={form.grade} onChange={update('grade')} disabled={loading}>
                    <option value="">Тандаңыз</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
                      <option key={n} value={n}>{n}-класс</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Кошумча маалымат
                <textarea rows={4} value={form.message} onChange={update('message')} placeholder="Суроолоруңузду жазыңыз..." disabled={loading} />
              </label>
              <button type="submit" className="btn btn--primary" disabled={loading}>
                {loading ? 'Жөнөтүлүүдө...' : 'Арыз жөнөтүү'}
              </button>
            </form>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}

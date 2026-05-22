import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

app.use(cors());
app.use(express.json());

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatMessage(type, data) {
  const time = new Date().toLocaleString('ky-KG', { timeZone: 'Asia/Bishkek' });

  if (type === 'admission') {
    return [
      '📋 <b>Жаңы арыз — онлайн катталуу</b>',
      '',
      `👤 <b>Аты-жөнү:</b> ${escapeHtml(data.name)}`,
      `📞 <b>Телефон:</b> ${escapeHtml(data.phone)}`,
      `✉️ <b>Email:</b> ${escapeHtml(data.email || '—')}`,
      `🎓 <b>Класс:</b> ${escapeHtml(data.grade)}-класс`,
      `💬 <b>Кошумча:</b> ${escapeHtml(data.message || '—')}`,
      '',
      `🕐 ${time}`,
    ].join('\n');
  }

  if (type === 'contact') {
    return [
      '✉️ <b>Жаңы билдирүү — байланыш формасы</b>',
      '',
      `👤 <b>Аты-жөнү:</b> ${escapeHtml(data.name)}`,
      `📞 <b>Телефон:</b> ${escapeHtml(data.phone)}`,
      `💬 <b>Билдирүү:</b> ${escapeHtml(data.message)}`,
      '',
      `🕐 ${time}`,
    ].join('\n');
  }

  return `📩 <b>Билдирүү</b>\n\n${escapeHtml(JSON.stringify(data))}\n\n🕐 ${time}`;
}

app.post('/api/telegram', async (req, res) => {
  if (!TOKEN || !CHAT_ID) {
    return res.status(500).json({ ok: false, error: 'Telegram конфигурациясы жок' });
  }

  const { type = 'message', data } = req.body;
  if (!data || typeof data !== 'object') {
    return res.status(400).json({ ok: false, error: 'Жараксыз маалымат' });
  }

  const text = formatMessage(type, data);

  try {
    const response = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'HTML',
      }),
    });

    const result = await response.json();
    if (!result.ok) {
      console.error('Telegram API:', result);
      return res.status(502).json({ ok: false, error: 'Telegram жөнөтүү катасы' });
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: 'Сервер катасы' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, telegram: Boolean(TOKEN && CHAT_ID) });
});

app.listen(PORT, () => {
  console.log(`Telegram API сервер: http://localhost:${PORT}`);
});

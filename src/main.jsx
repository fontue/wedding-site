import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';
import App from './App.jsx';

const isTelegramWebView = () => {
  const params = new URLSearchParams(window.location.search);

  return (
    /Telegram/i.test(navigator.userAgent) ||
    Boolean(window.Telegram?.WebApp) ||
    [...params.keys()].some((key) => key.startsWith('tgWebApp'))
  );
};

if (isTelegramWebView()) {
  const setTelegramHeight = () => {
    document.documentElement.style.setProperty('--app-height', `${window.innerHeight}px`);
  };

  document.documentElement.classList.add('telegram-webview');
  setTelegramHeight();

  window.addEventListener('orientationchange', () => {
    window.setTimeout(setTelegramHeight, 250);
  });
}

const loadFonts = () =>
  Promise.allSettled([
    document.fonts.load('400 16px "Poiret One"', 'Свадебное приглашение'),
    document.fonts.load('300 16px "Jura"', 'Тайминг'),
    document.fonts.load('400 16px "Marck Script"', 'Иван и Мария'),
    document.fonts.load('400 16px "Montserrat"', 'Основной текст'),
    document.fonts.load('500 16px "Montserrat"', 'Основной текст'),
  ]);

const renderApp = async () => {
  await loadFonts();
  await document.fonts.ready;

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

renderApp();

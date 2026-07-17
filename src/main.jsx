import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';
import App from './App.jsx';

const TELEGRAM_SESSION_KEY = 'wedding-site:telegram-webview';

const wasTelegramDetectedInSession = () => {
  try {
    return sessionStorage.getItem(TELEGRAM_SESSION_KEY) === '1';
  } catch {
    return false;
  }
};

const rememberTelegramSession = () => {
  try {
    sessionStorage.setItem(TELEGRAM_SESSION_KEY, '1');
  } catch {
    // Storage can be unavailable in privacy-restricted WebViews.
  }
};

const hasTelegramReferrer = () => {
  if (!document.referrer) return false;

  try {
    const hostname = new URL(document.referrer).hostname;
    return hostname === 't.me' || hostname.endsWith('.t.me') || hostname === 'telegram.me';
  } catch {
    return false;
  }
};

const isTelegramWebView = () => {
  const params = new URLSearchParams(window.location.search);
  const hasTelegramParam =
    params.get('tg') === '1' ||
    params.get('telegram') === '1' ||
    [...params.keys()].some((key) => key.startsWith('tgWebApp'));
  const wasDetectedInSession = wasTelegramDetectedInSession();

  return (
    hasTelegramParam ||
    wasDetectedInSession ||
    /Telegram|TelegramBot|Telegram-Android|TDesktop/i.test(navigator.userAgent) ||
    Boolean(window.Telegram?.WebApp) ||
    hasTelegramReferrer()
  );
};

if (isTelegramWebView()) {
  const root = document.documentElement;
  const telegramWebApp = window.Telegram?.WebApp;
  let lockedWidth = window.innerWidth;
  let orientationTimer;

  const readLargeViewportHeight = () => {
    if (!window.CSS?.supports?.('height', '100lvh')) return 0;

    const probe = document.createElement('div');
    probe.style.cssText = [
      'position:fixed',
      'inset:0 auto auto 0',
      'width:0',
      'height:100lvh',
      'visibility:hidden',
      'pointer-events:none',
    ].join(';');
    root.appendChild(probe);

    const height = probe.getBoundingClientRect().height;
    probe.remove();

    return height;
  };

  const readDeviceScreenHeight = () => {
    const screenWidth = Number(window.screen?.width) || 0;
    const screenHeight = Number(window.screen?.height) || 0;
    const availableHeight = Number(window.screen?.availHeight) || 0;
    const isLandscape = window.matchMedia('(orientation: landscape)').matches;
    const orientedScreenHeight = isLandscape
      ? Math.min(screenWidth, screenHeight)
      : Math.max(screenWidth, screenHeight);

    return Math.max(availableHeight, orientedScreenHeight);
  };

  const readStableHeight = () => {
    const telegramStableHeight = Number(telegramWebApp?.viewportStableHeight);
    const candidates = [
      telegramStableHeight,
      readLargeViewportHeight(),
      readDeviceScreenHeight(),
      document.documentElement.clientHeight,
      window.innerHeight,
    ].filter((height) => Number.isFinite(height) && height > 0);

    return Math.max(...candidates);
  };

  const lockTelegramHeight = () => {
    const height = Math.round(readStableHeight());

    if (height > 0) {
      root.style.setProperty('--app-height', `${height}px`);
      root.style.setProperty('--telegram-locked-height', `${height}px`);
    }

    lockedWidth = window.innerWidth;
  };

  const relockAfterOrientationChange = () => {
    window.clearTimeout(orientationTimer);
    orientationTimer = window.setTimeout(lockTelegramHeight, 350);
  };

  rememberTelegramSession();
  root.classList.add('telegram-webview');
  lockTelegramHeight();

  window.addEventListener('orientationchange', relockAfterOrientationChange);
  window.addEventListener('resize', () => {
    const widthChanged = Math.abs(window.innerWidth - lockedWidth) > 80;

    if (widthChanged) relockAfterOrientationChange();
  });
}

const loadFonts = () =>
  Promise.allSettled([
    document.fonts.load('400 16px "Oranienbaum"', 'Свадебное приглашение'),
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

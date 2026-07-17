import { useEffect, useLayoutEffect, useState } from 'react';
import introBackground from './assets/intro-background.png';
import chatTelegramPlane from './assets/chat-telegram-plane.png';
import couplePhoto from './assets/couple-photo.jpg';
import dessertCake from './assets/dessert-cake.png';
import dessertGlassLeft from './assets/dessert-glass-left.png';
import dessertGlassRight from './assets/dessert-glass-right.png';
import dressFemale from './assets/dress-female.png';
import dressMale from './assets/dress-male.png';
import finallyBow from './assets/finally-bow.png';
import finallyDivider from './assets/finally-divider.png';
import finallyLemonWedge from './assets/finally-lemon-wedge.png';
import finallyRings from './assets/finally-rings.png';
import finallyToast from './assets/finally-toast.png';
import finalePhotoFrame from './assets/finale-photo-frame.png';
import placeLemon from './assets/place-lemon.png';
import placeTimelineBackground from './assets/place-timeline-background.png';
import placeTable from './assets/place-table.png';
import reasonBackground from './assets/reason-background.png';
import { initSectionSlider } from './sectionSlider.js';

const invitation = {
  couple: 'Даниил и Александра',
  coupleNames: ['Даниил', 'Александра'],
  date: '28/08/26',
  venue: {
    name: 'Дом у залива',
    address: 'Ульяновск, СНТ Залив-2, 171',
    note: 'Банкетный зал, 3 этаж',
  },
  schedule: [
    { time: '16:00', title: 'сбор гостей и фуршет' },
    { time: '17:00', title: 'начало торжества' },
    { time: '21:00', title: 'праздничный торт' },
    { time: '22:00', title: 'танцы и веселье' },
  ],
  contacts: {
    name: 'Никита',
    phone: '+7-937-273-77-57',
  },
  actions: {
    map: 'https://yandex.ru/maps/-/CTRNvO5u',
    dressCode: null,
    form: 'https://script.google.com/macros/s/AKfycbz7ragRXbOrEt8YauEePWIFax-3LIltCqu7Vlh0pIHINw4xtyIXG8RSUNikPu1CckYK/exec',
    chat: 'tg://join?invite=Ie9nSRVCnENkOTRi',
  },
};

function getInvitedGuests() {
  const encodedGuests = new URLSearchParams(window.location.search).get('i');

  if (!encodedGuests) return '';

  try {
    const normalized = encodedGuests
      .trim()
      .replace(/ /g, '+')
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
    const bytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);

    return decoded.trim().replace(/\s+/g, ' ').slice(0, 120);
  } catch {
    return '';
  }
}

function Lemon({ className = '', slice = false, half = false, dot = false }) {
  return (
    <span
      className={`lemon ${slice ? 'lemon--slice' : ''} ${half ? 'lemon--half' : ''} ${dot ? 'lemon--dot' : ''} ${className}`}
      aria-hidden="true"
    >
      <span />
    </span>
  );
}

function Bow({ className = '' }) {
  return (
    <span className={`bow ${className}`} aria-hidden="true">
      <span />
    </span>
  );
}

function DecorativeButton({ children, href = null, newTab = true, onClick = null }) {
  if (href) {
    return (
      <a
        className="decorative-button"
        href={href}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className="decorative-button"
      type="button"
      onClick={onClick ?? undefined}
      aria-disabled={onClick ? undefined : true}
    >
      {children}
    </button>
  );
}

function Shell({ className = '', pattern = '', children }) {
  return <section className={`paper ${pattern} ${className}`}>{children}</section>;
}

function IntroCard() {
  return (
    <Shell className="intro-card slider-section">
      <img className="intro-background" src={introBackground} alt="" aria-hidden="true" />
      <div className="label-frame label-frame--large">
        <p className="eyebrow">Wedding</p>
        <p className="script intro-names">
          <span>{invitation.coupleNames[0]}</span>
          <span className="intro-names__and">и</span>
          <span>{invitation.coupleNames[1]}</span>
        </p>
        <img className="intro-rings" src={finallyRings} alt="" aria-hidden="true" />
        <p className="date">{invitation.date}</p>
      </div>
    </Shell>
  );
}

function FinallyCard() {
  return (
    <Shell className="finally-card slider-section">
      <img
        className="finally-lemon finally-lemon--top"
        src={placeLemon}
        alt=""
        aria-hidden="true"
      />
      <img
        className="finally-lemon finally-lemon--side"
        src={finallyLemonWedge}
        alt=""
        aria-hidden="true"
      />
      <img
        className="finally-lemon finally-lemon--lower"
        src={placeLemon}
        alt=""
        aria-hidden="true"
      />
      <img
        className="finally-asset finally-asset--divider"
        src={finallyDivider}
        alt=""
        aria-hidden="true"
      />
      <div className="finally-text-group">
        <div className="finally-copy">
          <h2>Наконец-то!</h2>
          <p>Так сказали все наши родные и близкие, когда узнали эту новость.</p>
        </div>
        <img
          className="finally-asset finally-asset--bow"
          src={finallyBow}
          alt=""
          aria-hidden="true"
        />
        <p className="finally-note">
          <span>Мы сами не ожидали,</span>
          <span>но этот день настал.</span>
        </p>
        <p className="finally-signature">мы женимся!</p>
      </div>
      <div className="finally-assets-bottom" aria-hidden="true">
        <img className="finally-asset finally-asset--toast" src={finallyToast} alt="" />
        <img className="finally-asset finally-asset--rings" src={finallyRings} alt="" />
        <img className="finally-asset finally-asset--wedge" src={finallyLemonWedge} alt="" />
      </div>
    </Shell>
  );
}

function ReasonCard() {
  return (
    <Shell className="reason-card slider-section">
      <img className="reason-background" src={reasonBackground} alt="" aria-hidden="true" />
      <div className="reason-content">
        <h2>ПОЭТОМУ...</h2>
        <p>Ждём вас на нашей свадебной вечеринке!</p>
        <p>
          Давайте вместе смеяться, танцевать, обниматься и создавать воспоминания,
          которые останутся с нами на долгие годы.
        </p>
        <p className="date date--large">{invitation.date}</p>
        <img className="reason-table" src={placeTable} alt="" aria-hidden="true" />
      </div>
    </Shell>
  );
}

function PlaceTimelineCard() {
  return (
    <Shell className="place-timeline-card slider-section">
      <img
        className="place-timeline-background"
        src={placeTimelineBackground}
        alt=""
        aria-hidden="true"
      />
      <div className="place-panel">
        <h2>Место</h2>
        <p className="script venue-name">{invitation.venue.name}</p>
        <p>{invitation.venue.address}</p>
        <DecorativeButton href={invitation.actions.map}>открыть карту</DecorativeButton>
      </div>
      <div className="timeline-panel">
        <h2>Тайминг</h2>
        <ul className="timeline-list">
          {invitation.schedule.map((item) => (
            <li key={item.time}>
              <strong>{item.time}</strong>
              <span>{item.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}

function DressCodeCard() {
  const palette = [
    { name: 'молочный', color: '#fff8e8' },
    { name: 'бежевый', color: '#dfc8a9' },
    { name: 'песочный', color: '#d8b878' },
    { name: 'желтый', color: '#f6cf43' },
    { name: 'небесно-голубой/синий', color: '#7faedb' },
    { name: 'оливковый', color: '#77884a' },
    { name: 'шалфейный', color: '#a9b99a' },
  ];

  return (
    <Shell className="dress-card slider-overflow-section">
      <div className="dress-panel">
        <h2>Dress Code</h2>
        <p>
          Мы создаем свадьбу с атмосферой Италии - легкую, солнечную и
          наполненную теплом.
        </p>
        <p>
          Будем рады, если вы поддержите стиль нашего праздника и выберете
          наряды в светлой природной палитре:
        </p>
        <div className="dress-palette" aria-label="Палитра dress code">
          {palette.map((item) => (
            <span
              key={item.name}
              className="dress-swatch"
              style={{ '--swatch': item.color }}
              title={item.name}
              aria-label={item.name}
            />
          ))}
        </div>
        <p>
          Просим по возможности избегать ярких неоновых оттенков, насыщенного
          красного и полностью черного цвета, чтобы сохранить гармонию
          оформления и фотографий.
        </p>
        <img className="dress-asset dress-asset--female" src={dressFemale} alt="" aria-hidden="true" />
        <img className="dress-asset dress-asset--male" src={dressMale} alt="" aria-hidden="true" />
      </div>
    </Shell>
  );
}

function QuestionnaireCard({ onOpenQuestionnaire }) {
  return (
    <Shell className="form-card questionnaire-card slider-section">
      <img
        className="questionnaire-asset questionnaire-asset--lemon"
        src={placeLemon}
        alt=""
        aria-hidden="true"
      />
      <img
        className="questionnaire-asset questionnaire-asset--wedge"
        src={finallyLemonWedge}
        alt=""
        aria-hidden="true"
      />
      <img
        className="questionnaire-asset questionnaire-asset--toast"
        src={finallyToast}
        alt=""
        aria-hidden="true"
      />
      <img
        className="chat-telegram-asset"
        src={chatTelegramPlane}
        alt=""
        aria-hidden="true"
      />
      <div className="label-frame">
        <h2>Анкета</h2>
        <p>
          Мы хотим, чтобы у вас остались самые теплые воспоминания о нашей
          свадьбе, поэтому просим заполнить анкету.
        </p>
        <DecorativeButton onClick={onOpenQuestionnaire}>открыть анкету</DecorativeButton>
      </div>
      <div className="label-frame label-frame--plain">
        <h2>Чат</h2>
        <p>
          Присоединяйтесь к нашему чату для гостей, чтобы знакомиться, общаться
          и обмениваться фотографиями.
        </p>
        <DecorativeButton href={invitation.actions.chat} newTab={false}>
          присоединиться
        </DecorativeButton>
      </div>
    </Shell>
  );
}

function QuestionnaireModal({ invitedGuests, onClose }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('questionnaire-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.classList.remove('questionnaire-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const formData = new FormData(event.currentTarget);
    const body = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      body.append(key, value.toString());
    }

    try {
      await fetch(invitation.actions.form, {
        method: 'POST',
        mode: 'no-cors',
        body,
      });
      setIsSubmitted(true);
    } catch {
      setSubmitError('Не удалось отправить ответы. Проверьте соединение и попробуйте ещё раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="questionnaire-modal" role="presentation" onMouseDown={onClose}>
      <div
        className="questionnaire-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="questionnaire-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="questionnaire-close" type="button" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <div className="questionnaire-scroll">
          {isSubmitted ? (
            <div className="questionnaire-success">
              <h2 id="questionnaire-title">Спасибо!</h2>
              <p>
                {invitedGuests ? `${invitedGuests}, ваши ответы заполнены.` : 'Ваши ответы заполнены.'}
              </p>
              <button className="decorative-button" type="button" onClick={onClose}>
                закрыть
              </button>
            </div>
          ) : (
            <form className="questionnaire-form" onSubmit={handleSubmit}>
              <h2 id="questionnaire-title">Анкета</h2>
              {invitedGuests && <p className="questionnaire-modal-guests">{invitedGuests}</p>}
              <input type="hidden" name="guests" value={invitedGuests} />

            <fieldset>
              <legend>Подтвердите, пожалуйста, ваше присутствие</legend>
              <label><input type="radio" name="attendance" value="yes" required />Обязательно буду</label>
              <label><input type="radio" name="attendance" value="no" />К сожалению, не смогу присутствовать</label>
            </fieldset>

            <fieldset>
              <legend>Какие напитки вы предпочитаете?</legend>
              <p className="questionnaire-hint">Можно выбрать несколько вариантов:</p>
              {['Белое вино', 'Красное вино', 'Игристое', 'Лимончелло', 'Виски', 'Безалкогольные напитки (не одобряется)'].map((drink) => (
                <label key={drink}><input type="checkbox" name="drinks" value={drink} />{drink}</label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Планируете ли вы остаться на ночь после праздника?</legend>
              <label><input type="radio" name="overnight" value="yes" required />Да</label>
              <label><input type="radio" name="overnight" value="no" />Нет</label>
              <label><input type="radio" name="overnight" value="unknown" />Пока не знаю</label>
              <p className="questionnaire-note">
                *Количество мест для ночевки ограничено. Мы постараемся разместить всех
                желающих и заранее сообщим детали.
              </p>
            </fieldset>

              {submitError && (
                <p className="questionnaire-error" role="alert">{submitError}</p>
              )}
              <button
                className="decorative-button questionnaire-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'отправляем...' : 'отправить ответы'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactCard() {
  return (
    <Shell className="contact-card slider-auto-section">
      <p>
        Если вы подготовили для нас сюрприз или творческий подарок, не забудьте
        предупредить нашего свадебного ведущего.
      </p>
      <p className="script contact-script">
        {invitation.contacts.name}
        <br />
        {invitation.contacts.phone}
      </p>
      <div className="dessert-assets" aria-hidden="true">
        <img className="dessert-asset dessert-asset--glass-left" src={dessertGlassLeft} alt="" />
        <img className="dessert-asset dessert-asset--cake" src={dessertCake} alt="" />
        <img className="dessert-asset dessert-asset--glass-right" src={dessertGlassRight} alt="" />
      </div>
    </Shell>
  );
}

function FinaleCard() {
  return (
    <Shell className="finale-card slider-section">
      <h2>Ждем вас!</h2>
      <p className="signature">с любовью, {invitation.couple}</p>
      <div className="finale-photo" aria-label="Место для фотографии пары">
        <img className="couple-photo" src={couplePhoto} alt="Даниил и Александра" />
        <img className="finale-photo-frame" src={finalePhotoFrame} alt="" aria-hidden="true" />
      </div>
    </Shell>
  );
}

function App() {
  const [isQuestionnaireOpen, setIsQuestionnaireOpen] = useState(false);
  const invitedGuests = getInvitedGuests();

  useLayoutEffect(() => initSectionSlider({ duration: 950 }), []);

  return (
    <>
      <main className="page">
        <div className="invitation-flow" aria-label="Свадебное приглашение">
          <IntroCard />
          <FinallyCard />
          <ReasonCard />
          <PlaceTimelineCard />
          <DressCodeCard />
          <QuestionnaireCard
            onOpenQuestionnaire={() => setIsQuestionnaireOpen(true)}
          />
          <ContactCard />
          <FinaleCard />
        </div>
      </main>
      {isQuestionnaireOpen && (
        <QuestionnaireModal
          invitedGuests={invitedGuests}
          onClose={() => setIsQuestionnaireOpen(false)}
        />
      )}
    </>
  );
}

export default App;

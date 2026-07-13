import introBackground from './assets/intro-background.png';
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
    name: 'Степанида',
    phone: '+7-975-077-48-02',
  },
  actions: {
    map: null,
    dressCode: null,
    form: null,
    chat: null,
  },
};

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

function DecorativeButton({ children }) {
  return (
    <button className="decorative-button" type="button" aria-disabled="true">
      {children}
    </button>
  );
}

function Shell({ className = '', pattern = '', children }) {
  return <section className={`paper ${pattern} ${className}`}>{children}</section>;
}

function IntroCard() {
  return (
    <Shell className="intro-card">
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
    <Shell className="finally-card">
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
    <Shell className="reason-card">
      <img className="reason-background" src={reasonBackground} alt="" aria-hidden="true" />
      <div className="reason-content">
        <h2>Поэтому...</h2>
        <p>
          Откладывайте отпуск в июне - мы ждем вас на нашей свадьбе. Без вас она
          не будет такой счастливой, уютной и веселой.
        </p>
        <p>Приглашаем отметить этот день вместе с нами.</p>
        <p className="date date--large">{invitation.date}</p>
        <img className="reason-table" src={placeTable} alt="" aria-hidden="true" />
      </div>
    </Shell>
  );
}

function PlaceTimelineCard() {
  return (
    <Shell className="place-timeline-card">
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
        <DecorativeButton>открыть карту</DecorativeButton>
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
    <Shell className="dress-card">
      <img className="dress-asset dress-asset--female" src={dressFemale} alt="" aria-hidden="true" />
      <img className="dress-asset dress-asset--male" src={dressMale} alt="" aria-hidden="true" />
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
      </div>
    </Shell>
  );
}

function QuestionnaireCard() {
  return (
    <Shell className="form-card questionnaire-card">
      <Bow />
      <Lemon className="form-lemon" />
      <Lemon className="form-slice" half />
      <div className="label-frame">
        <h2>Анкета</h2>
        <p>
          Мы хотим, чтобы у вас остались самые теплые воспоминания о нашей
          свадьбе, поэтому просим заполнить анкету.
        </p>
        <DecorativeButton>открыть анкету</DecorativeButton>
      </div>
      <div className="label-frame label-frame--plain">
        <h2>Чат</h2>
        <p>
          Присоединяйтесь к нашему чату для гостей, чтобы знакомиться, общаться
          и обмениваться фотографиями.
        </p>
        <DecorativeButton>присоединиться</DecorativeButton>
      </div>
    </Shell>
  );
}

function ContactCard() {
  return (
    <Shell className="contact-card">
      <p>
        Если вы подготовили для нас сюрприз или творческий подарок, не забудьте
        предупредить нашего свадебного ведущего.
      </p>
      <p className="script">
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
    <Shell className="finale-card">
      <h2>Ждем вас!</h2>
      <p className="signature">с любовью, {invitation.couple}</p>
      <div className="finale-photo" aria-label="Место для фотографии пары">
        <div className="photo-placeholder">
          <span>Фото пары</span>
        </div>
        <img className="finale-photo-frame" src={finalePhotoFrame} alt="" aria-hidden="true" />
      </div>
    </Shell>
  );
}

function App() {
  return (
    <main className="page">
      <div className="invitation-flow" aria-label="Свадебное приглашение">
        <IntroCard />
        <FinallyCard />
        <ReasonCard />
        <PlaceTimelineCard />
        <DressCodeCard />
        <QuestionnaireCard />
        <ContactCard />
        <FinaleCard />
      </div>
    </main>
  );
}

export default App;

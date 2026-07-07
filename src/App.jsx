const invitation = {
  couple: 'Иван и Мария',
  date: '15/06/25',
  venue: {
    name: 'Лофт "Апельсин"',
    address: 'Омск, улица проспект Мира, 139, стр. 56',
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

function Lemon({ className = '', slice = false }) {
  return (
    <span className={`lemon ${slice ? 'lemon--slice' : ''} ${className}`} aria-hidden="true">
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
    <Shell className="intro-card" pattern="paper--striped">
      <div className="label-frame label-frame--large">
        <p className="eyebrow">Wedding</p>
        <p className="script">{invitation.couple}</p>
        <Bow />
        <p className="date">{invitation.date}</p>
      </div>
      <Lemon className="intro-lemon" />
      <Bow className="bow--float" />
      <div className="text-block">
        <h2>Наконец-то!</h2>
        <p>Так сказали все наши родные и близкие, когда узнали эту новость.</p>
        <p>Мы сами не ожидали, но этот день настал.</p>
      </div>
      <div className="doodle-row" aria-hidden="true">
        <span>⌁</span>
        <span>♢</span>
        <span>♡</span>
      </div>
    </Shell>
  );
}

function ReasonCard() {
  return (
    <Shell className="reason-card" pattern="paper--diamonds">
      <div className="label-frame">
        <h2>Поэтому...</h2>
        <p>
          Откладывайте отпуск в июне - мы ждем вас на нашей свадьбе. Без вас она
          не будет такой счастливой, уютной и веселой.
        </p>
        <p>Приглашаем отметить этот день вместе с нами.</p>
        <p className="date date--large">{invitation.date}</p>
      </div>
      <div className="candles" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </Shell>
  );
}

function PlaceCard() {
  return (
    <Shell className="place-card">
      <Lemon className="corner-lemon" />
      <h2>Место</h2>
      <p className="script venue-name">{invitation.venue.name}</p>
      <p>{invitation.venue.address}</p>
      <p className="muted">{invitation.venue.note}</p>
      <DecorativeButton>открыть карту</DecorativeButton>
      <div className="line-drawing line-drawing--table" aria-hidden="true">
        <span />
      </div>
    </Shell>
  );
}

function TimelineCard() {
  return (
    <Shell className="timeline-card" pattern="paper--striped">
      <Lemon className="timeline-lemon" />
      <div className="label-frame">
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
  return (
    <Shell className="dress-card">
      <div className="label-frame label-frame--blue">
        <h2>Dress Code</h2>
        <p>
          Чтобы вам было удобнее подобрать образ для нашей свадьбы, предлагаем
          ознакомиться с референсами ниже.
        </p>
        <DecorativeButton>открыть референсы</DecorativeButton>
      </div>
      <Lemon className="dress-lemon" slice />
    </Shell>
  );
}

function FormChatCard() {
  return (
    <Shell className="form-card" pattern="paper--gingham">
      <Bow />
      <Lemon className="form-lemon" />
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

function FinaleCard() {
  return (
    <Shell className="finale-card">
      <p>
        Если вы подготовили для нас сюрприз или творческий подарок, не забудьте
        предупредить нашего свадебного ведущего.
      </p>
      <p className="script">
        {invitation.contacts.name}
        <br />
        {invitation.contacts.phone}
      </p>
      <div className="cake-doodle" aria-hidden="true" />
      <h2>Ждем вас!</h2>
      <p className="signature">с любовью, {invitation.couple}</p>
      <div className="photo-placeholder" aria-label="Место для фотографии пары">
        <span>Фото пары</span>
      </div>
      <Lemon className="finale-lemon" />
    </Shell>
  );
}

function App() {
  return (
    <main className="page">
      <Lemon className="hero-lemon hero-lemon--left" />
      <Lemon className="hero-lemon hero-lemon--right" slice />
      <header className="hero">
        <h1>Сайт</h1>
        <p>приглашение на свадьбу</p>
      </header>

      <div className="columns" aria-label="Свадебное приглашение">
        <div className="column column--left">
          <IntroCard />
          <ReasonCard />
        </div>
        <div className="column column--center">
          <PlaceCard />
          <TimelineCard />
          <DressCodeCard />
        </div>
        <div className="column column--right">
          <FormChatCard />
          <FinaleCard />
        </div>
      </div>

      <Lemon className="bottom-lemon" slice />
    </main>
  );
}

export default App;

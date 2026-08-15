import "./Sales.css";

import fon0 from "../Images/фон.png";
import fon1 from "../Images/фон(1).png";
import fon2 from "../Images/фон(2).png";
import fon3 from "../Images/фон(3).png";
import fon4 from "../Images/фон(4).png";
import fon5 from "../Images/фон(5).png";
import fon6 from "../Images/фон(6).png";
import fon7 from "../Images/фон(7).png";
import fon8 from "../Images/фон(8).png";

const storeImages = [fon0, fon1, fon2, fon3, fon4, fon5, fon6, fon7, fon8];

const stores = [
  {
    name: "Abercrombie & Fitch",
    lines: [
      <>цены от <b>£7.99 (3365Р)</b> в разделе:</>,
      <>мужские вещи: <span className="link">CLEARANCE</span></>,
      <>женские вещи: <span className="link">CLEARANCE</span></>,
      <br key="br1" />,
      <>качественные детские вещи на <span className="link">Abercrombie kids</span></>,
    ],
    cta: "Только выкуп с оператором",
  },
  {
    name: "Timberland",
    badge: "NEW!",
    lines: [
      <>Коллаб <span className="link">Tommy Hilfiger x Timberland!</span></>,
      <br key="br1" />,
      <>Ботинки от <b>£7.99 (3365Р)</b></>,
      <>Зимние шапки за <b>£7.99 (3365Р)</b></>,
    ],
    cta: "Только выкуп с оператором",
  },
  {
    name: "Polo Ralph Lauren",
    lines: [
      <><span className="link">Рубашка</span> за <b>£7.99 (3365Р)</b></>,
      <><span className="link">Худи</span> за <b>£7.99 (3365Р)</b></>,
      <><span className="link">Свитшот с лого</span> за <b>£7.99 (3365Р)</b></>,
      <br key="br1" />,
      <>До <b>-40%</b> в разделе SALE</>,
    ],
    cta: "Только выкуп с оператором",
  },
  {
    name: "Hollister Co.",
    lines: [
      <>цены от <b>£7.99 (3365Р)</b> в разделе:</>,
      <>мужские вещи: <span className="link">CLEARANCE</span></>,
      <>женские вещи: <span className="link">CLEARANCE</span></>,
    ],
    cta: "Только выкуп с оператором",
  },
  {
    name: "Michael Kors",
    lines: [
      <>Новая коллекция!</>,
      <b>Michael Kors x 007 (James Bond)</b>,
      <br key="br1" />,
      <b>HOLIDAY HEAD START</b>,
      <>- 60% на сумки, обувь и одежду</>,
    ],
    cta: "В магазин",
  },
  {
    name: "Off 5th",
    lines: [
      <b>Black Friday Early Access</b>,
      <>Брендовые шапки, шарфы и перчатки – 60% OFF</>,
      <br key="br1" />,
      <>Shop Pajar, Sorel, UGG, Calvin Klein Jeans, Tommy Hilfiger</>,
    ],
    cta: "Только выкуп с оператором",
  },
  {
    name: "Victoria's Secret",
    lines: [
      <>Лосьоны и мисты за <b>£7.99 (3365Р)</b></>,
      <>7 трусиков за <b>£7.99 (3365Р)</b></>,
      <>Халаты за <b>£7.99 (3365Р)</b></>,
      <br key="br1" />,
      <>Потрать <b>£7.99 (3365Р)</b> – получи купон на $25 на следующий заказ</>,
    ],
    cta: "В магазин",
  },
  {
    name: "levi.com",
    lines: [
      <><span className="link">Джинсы</span> от <b>£7.99 (3365Р)</b></>,
      <br key="br1" />,
      <>Скидка 30% на заказы от $100 с кодом TREAT30</>,
    ],
    cta: "В магазин",
  },
  {
    name: "UGG® – вход с VPN",
    lines: [
      <>Угги за <b>£7.99 (3365Р)</b></>,
      <>Ботинки UGG от <b>£7.99 (3365Р)</b> в разделе SALE</>,
      <br key="br1" />,
      <>Мужские угги за <b>£7.99 (3365Р)</b></>,
      <>Слипперы за <b>£7.99 (3365Р)</b></>,
    ],
    cta: "Только выкуп с оператором",
  },
  {
    name: "New Balance",
    lines: [
      <>Вход с VPN</>,
      <>- 30% на некоторые модели</>,
      <>Бесплатная доставка $50+</>,
    ],
    cta: "Только выкуп с оператором",
  },
];

export default function Sales() {
  return (
    <div className="sales-page">
      <header className="header">
        <div className="header__inner">
          <a href="/" className="logo">
            OkeyPost
          </a>

          <nav class="nav-container">
            <a href="/how-to-buy" class="nav-link">Как покупать</a>
            <a href="/sales" class="nav-link active">Распродажи</a>
            <a href="/prices" class="nav-link">Цены</a>
            <a href="/help" class="nav-link">Помощь</a>
            <a href="/bonuce" class="nav-link">Бонусы</a>
            <a href="/blog" class="nav-link">Блог</a>
            <a href="/shops" class="nav-link">Магазины</a>
          </nav>

          <div className="header__actions">
            <a href="/login" className="login-link">
              <span className="user-icon" />
              Вход
            </a>
            <a href="/contact" className="btn btn--primary">Связаться с нами</a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero__breadcrumb">
          <a href="/">Главная</a> / <span>Распродажи</span>
        </div>
        <h1 className="hero__title">Распродажи</h1>
        
        <p className="hero__subtitle">ранний доступ к распродажам в магазинах</p>
        <a href className="btn btn--white">Получить адрес в UK</a>
      </section>

      <main className="content">
        <h2 className="content__title">Black Friday Early Access</h2>
        <p className="content__subtitle">
          ранний доступ к распродажам в магазинах Великобритании!
        </p>

        <div className="store-grid">
          {stores.map((store, index) => (
            <article className="store-card" key={store.name}>
              <div
                className="storeImg"
                style={{
                  backgroundImage: `url('${storeImages[index % storeImages.length]}')`,
                }}
                aria-hidden="true"
              />
              <div className="store-card__body">
                <div className="store-card__heading">
                  <h3>{store.name}</h3>
                  {store.badge && <span className="badge">{store.badge}</span>}
                </div>
                <div className="store-card__lines">
                  {store.lines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <a href="#" className="store-card__cta">
                  {store.cta} →
                </a>
              </div>
            </article>
          ))}
        </div>

        <Pagination />

        {/* CTA STRIP */}
        <section className="cta-strip">
          <p>Остались вопросы? Спросите нас в соцсетях!</p>
          <div className="cta-strip__icons">
            <a href="#" aria-label="WhatsApp" className="round-icon">📞</a>
            <a href="#" aria-label="Viber" className="round-icon">💬</a>
            <a href="#" aria-label="Telegram" className="round-icon">✈️</a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <a href="/" className="logo">
              <span className="logo__icon" />
              OkeyPost
            </a>
            <div className="footer__social">
              <a href="#" className="round-icon round-icon--sm">📞</a>
              <a href="#" className="round-icon round-icon--sm">💬</a>
              <a href="#" className="round-icon round-icon--sm">✈️</a>
            </div>
          </div>

          <div className="footer__col">
            <h4>О компании</h4>
            <a href="#">Услуги</a>
            <a href="#">Цены</a>
            <a href="#">Отзывы</a>
            <a href="#">Контакты</a>
            <a href="#">Вакансии</a>
            <a href="#">Соглашение о персональных данных</a>
            <a href="#">Условия использования</a>
          </div>

          <div className="footer__col">
            <h4>Полезное</h4>
            <a href="#">Как работает наш сервис</a>
            <a href="#">Как покупать с оператором</a>
            <a href="#">Ответы на частые вопросы</a>
            <a href="#">Популярные магазины</a>
            <a href="#">Черный список магазинов</a>
            <a href="#">Актуальные распродажи</a>
          </div>

          <div className="footer__col">
            <h4>Спецпроекты</h4>
            <a href="#">50% на первую доставку</a>
            <a href="#">Скидки для постоянных клиентов</a>
            <a href="#">Реферальная программа</a>
            <a href="#">Кэшбек Mr. Rebates и Rakuten</a>
            <a href="#">Stop Fraud</a>
          </div>
        </div>

        <div className="footer__bottom">© 2021 Okeypost. Все права защищены.</div>
      </footer>
    </div>
  );
}

function Pagination() {
  return (
    <div className="pagination">
      <button className="pagination__arrow" aria-label="Назад">←</button>
      <button className="pagination__page pagination__page--active">1</button>
      <button className="pagination__page">2</button>
      <span className="pagination__dots">…</span>
      <button className="pagination__page">23</button>
      <button className="pagination__page">24</button>
      <button className="pagination__arrow" aria-label="Вперёд">→</button>
    </div>
  );
}
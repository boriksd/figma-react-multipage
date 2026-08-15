import { Link } from "react-router-dom";
import "./Price.css";

import featureImg1 from "../Images/Иллюстрация(1).png";
import featureImg2 from "../Images/Иллюстрация(2).png";
import featureImg3 from "../Images/Иллюстрация(3).png";
import featureImg4 from "../Images/Иллюстрация(4).png";
import operatorBannerImg from "../Images/Слой 2.png";

const features = [
  {
    icon: featureImg1,
    title: "Ваш личный адрес для покупок",
    desc: "на нашем современном автоматизированном складе в безналоговом Делаваре",
    price: "Бесплатно",
  },
  {
    icon: featureImg2,
    title: "Объединение нескольких посылок в одну",
    desc: "ведь часто отправлять несколько посылок в одной коробке гораздо выгоднее, чем по одной",
    price: "от £10.00",
  },
  {
    icon: featureImg3,
    title: "Усиленная упаковка по запросу",
    desc: "Мы дополнительно упакуем вашу посылку в пленку, коробку с двойными стенками.",
    price: "от £0.25",
  },
  {
    icon: featureImg4,
    title: "Хранение входящих посылок 30 дней",
    desc: "чем больше срок хранения посылок на складе – тем больше вы сможете собрать",
    price: "Бесплатно",
  },
];

const deliveryMethods = [
  { name: "ПОЧТА РОССИИ", time: "10-14 дней", price: "£27.00", total: "£41.99" },
  { name: "EMS ПОЧТА РОССИИ", time: "9-12 дней", price: "£40.00", total: "£54.55" },
  { name: "ПОЧТА РОССИИ МЕЛКИЕ ПАКЕТЫ", time: "10-14 дней", price: "£13.00", total: "£90.50" },
];

const warehouseServices = [
  { title: "Консолидация", price: "£1.00 / трек" },
  { title: "Заполнение декларации", price: "£1.00" },
  { title: "Дополнительная упаковка", price: "£5.00" },
  { title: "Упаковка хрупких предметов", price: "£10.00" },
  { title: "Разделение заказа", price: "£2.00" },
];

const warehouseServicesFull = [
  {
    title: "Сборка исходящей посылки вне очереди или экспресс сборка",
    desc: "Чтобы сэкономить время",
    price: "£5.00",
  },
  {
    title: "Фото содержимого входящей посылки",
    desc: "3 фото за $5 или 10 фото за $8, а ещё можно попросить сфотографировать бирку или подарочный сертификат",
    price: "£1.00 за 1 фото",
  },
  {
    title: "Возврат вещей в магазин",
    desc: "В случае, если вещи нельзя отправить в страну назначения, возврат в магазин для услуги «Виртуальный адрес»",
    price: "£10 + почтовые расходы",
  },
  {
    title: "Проверка техники на работоспособность",
    desc: "Проверка электроники на включение/выключение (запрос через тикеты)",
    price: "£10",
  },
  {
    title: "Удаление инвойса",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    price: "Бесплатно",
  },
  {
    title: "Дополнительная упаковка",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    price: "По договоренности",
  },
];

const operatorServices = [
  {
    title: "Быстрое оформление покупок в интернет-магазинах",
    desc: "Вы присылаете ссылки, а оформлением заказов занимаются операторы Okeypost.com. Они сделают покупки за вас, проконтролируют доставку на склад и сообщат, когда всё будет готово.",
    price: "5% от стоимости товаров, минимум £7 для каждого магазина. Но не менее £7 для каждого лота eBay",
  },
  {
    title: "Фото товара по услуге «Покупка с операторами»",
    desc: "Три фото выбранного вами товара, приобретенного по услуге «Полное сопровождение»",
    price: "£2",
  },
];

const insuranceRows = [
  { title: "Почта России и EMS", price: "Застраховано по умолчанию на £50.00" },
  { title: "Мелкие пакеты", price: "Застраховано на £20.00" },
];

const packagingOptions = [
  { title: "Многослойная пленка", desc: "Дополнительная защита покупок", price: "£3.99" },
  { title: "Упаковка в пакет", desc: "Надежно защищает от влаги", price: "£1.99" },
  { title: "Упаковка в коробку с двойными стенками", desc: "Надежно защищает от влаги", price: "£4.99" },
  { title: "Наклейка «Обращаться с осторожностью»", desc: "Дополнительная защита покупок", price: "£0.25" },
  { title: "Наклейка «Хрупкий груз»", desc: "Дополнительная защита покупок", price: "£0.25" },
];

function PriceRow({ title, desc, price }) {
  return (
    <div className="price-row">
      <div className="price-row__text">
        <div className="price-row__title">{title}</div>
        {desc && <div className="price-row__desc">{desc}</div>}
      </div>
      <div className="price-row__price">{price}</div>
    </div>
  );
}

function DeliveryCalculator() {
  return (
    <div className="calculator">
      <div className="calculator__field">
        <label>Страна:</label>
        <div className="calculator__value">
          <span>🌍 Россия</span>
          <span className="chevron">▼</span>
        </div>
      </div>
      <div className="calculator__field">
        <label>Город:</label>
        <div className="calculator__value">
          <input type="text" defaultValue="Москва" readOnly />
        </div>
      </div>
      <div className="calculator__field">
        <label>Индекс:</label>
        <div className="calculator__value">
          <input type="text" placeholder="Введите индекс" />
        </div>
      </div>
      <div className="calculator__field">
        <label>Вес посылки:</label>
        <div className="calculator__value">
          <input type="text" defaultValue="0,5" readOnly />
        </div>
      </div>
      <div className="calculator__field calculator__field--wide">
        <label>Дополнительные услуги:</label>
        <div className="calculator__value">
          <span className="placeholder">Выберите услуги</span>
          <span className="chevron">▼</span>
        </div>
      </div>
      <button className="btn btn--primary calculator__submit">Рассчитать</button>
    </div>
  );
}

function DeliveryOptionsTable() {
  return (
    <div className="delivery-table">
      <h3>Варианты доставки:</h3>
      <div className="delivery-table__rows">
        {deliveryMethods.map((m) => (
          <div className="delivery-row" key={m.name}>
            <div className="delivery-row__name">
              <span className="delivery-row__icon">📮</span>
              {m.name}
            </div>
            <div className="delivery-row__col">
              <span className="delivery-row__label">Сроки:</span>
              <span className="delivery-row__value">{m.time}</span>
            </div>
            <div className="delivery-row__col">
              <span className="delivery-row__label">Стоимость доставки:</span>
              <span className="delivery-row__value">от {m.price}</span>
            </div>
            <div className="delivery-row__col">
              <span className="delivery-row__label">Итого:</span>
              <span className="delivery-row__value delivery-row__value--big">{m.total}</span>
            </div>
            <button className="delivery-row__toggle">▼</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Price() {
  return (
    <div className="price-page">
      <header className="header">
        <div className="header__inner">
          <Link to="/" className="logo">
            <span className="logo__icon" />
            OkeyPost
          </Link>

         <nav class="nav-container">
            <a href="/how-to-buy" class="nav-link">Как покупать</a>
            <a href="/sales" class="nav-link">Распродажи</a>
            <a href="/prices" class="nav-link active">Цены</a>
            <a href="/help" class="nav-link">Помощь</a>
            <a href="/bonuce" class="nav-link">Бонусы</a>
            <a href="/blog" class="nav-link">Блог</a>
            <a href="/shops" class="nav-link">Магазины</a>
          </nav>

          <div className="header__actions">
            <a href="#" className="login-link">
              <span className="user-icon" />
              Вход
            </a>
            <a href="#" className="btn btn--primary">Связаться с нами</a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero__breadcrumb">
          <Link to="/">Главная</Link> / <span>Цены</span>
        </div>
        <h1 className="hero__title">Услуги доставки из Великобритании</h1>
      </section>

      <main className="content">
        <section className="features">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-card__icon">
                {/* Вставляем картинку вместо эмодзи */}
                <img src={f.icon} alt={f.title} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <span className="feature-card__price">{f.price}</span>
            </div>
          ))}
        </section>

        <section className="section">
          <h2 className="section__title">Онлайн-калькулятор стоимости доставки товара</h2>
          <p className="section__subtitle">
            Задайте необходимые параметры посылки, и калькулятор рассчитает приблизительную
            стоимость доставки вашей посылки из Англии.
          </p>
          <DeliveryCalculator />
          <DeliveryOptionsTable />
        </section>

        <section className="section">
          <h3 className="section__subheading">Услуги склада</h3>
          <div className="price-grid">
            {warehouseServices.map((s) => (
              <PriceRow key={s.title} {...s} />
            ))}
          </div>
          <div className="price-list">
            {warehouseServicesFull.map((s) => (
              <PriceRow key={s.title} {...s} />
            ))}
          </div>
        </section>

        {/* OPERATOR SERVICES */}
        <section className="section">
          <h3 className="section__subheading">Покупки с операторами Okeypost.com</h3>
          <div className="price-list">
            {operatorServices.map((s) => (
              <PriceRow key={s.title} {...s} />
            ))}
          </div>
        </section>

        <section className="operator-banner">
          <div className="operator-banner__icon">
            <img src={operatorBannerImg} alt="Иллюстрация оператора" />
          </div>
          <div className="operator-banner__body">
            <h3>Попробуйте заказывать с оператором прямо сейчас.</h3>
            <p>Пришлите ссылку на товар, его купят и доставят на наш склад в кратчайшие сроки.</p>
            <div className="operator-banner__form">
              <div className="operator-banner__input">
                <span>🔗</span>
                <input type="text" placeholder="Введите ссылку на товар" />
              </div>
              <button className="btn btn--primary">Отправить</button>
            </div>
            <p className="operator-banner__note">
              Нажимая на кнопку вы подтверждаете согласие с правилами предоставления услуги и
              политикой конфиденциальности
            </p>
          </div>
        </section>

        <section className="section">
          <div className="price-list">
            {insuranceRows.map((r) => (
              <PriceRow key={r.title} {...r} />
            ))}
          </div>
        </section>

        <section className="section">
          <h3 className="section__subheading">Дополнительная упаковка</h3>
          <div className="price-grid">
            {packagingOptions.map((p) => (
              <PriceRow key={p.title} {...p} />
            ))}
          </div>
        </section>

        <section className="cta-strip">
          <p>Остались вопросы? Спросите нас в соцсетях!</p>
          <div className="cta-strip__icons">
            <a href="#" aria-label="WhatsApp" className="round-icon">📞</a>
            <a href="#" aria-label="Viber" className="round-icon">💬</a>
            <a href="#" aria-label="Telegram" className="round-icon">✈️</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <Link to="/" className="logo">
              <span className="logo__icon" />
              OkeyPost
            </Link>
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
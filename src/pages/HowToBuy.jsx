import { Link } from 'react-router-dom';
import styles from './HowToBuy.module.css';

const HowToBuy = () => {
  const steps = [
    {
      num: '01',
      title: 'Получаем адрес для покупок в магазинах Великобритании',
      text: [
        'Okeypost поможет притвориться американцем и не переплачивать. Для этого нужно зарегистрироваться в нашем сервисе. После регистрации вам станут доступны два адреса в Англии, которые вы сможете указывать при оформлении заказов в интернет-магазинах.'
      ],
      img: '/Иллюстрация(1).png'
    },
    {
      num: '02',
      title: 'Идём за покупками в онлайн-магазины',
      text: [
        'Выбираем нужные товары в магазинах Англии. Расплачиваемся, как обычно, в качестве адреса доставки указываем адрес OkeyPost. Покупки совершаем самостоятельно или с нашей помощью.'
      ],
      img: '/Иллюстрация(3).png'
    },
    {
      num: '03',
      title: 'Следим за перемещением посылки до склада',
      text: [
        'После оформления заказа магазин пришлет трек-номер посылки на ваш e-mail и отправит вещи на наш склад. Через 5–7 дней покупки придут к нам, мы поместим их в специальное хранилище, закрепленное за вашим аккаунтом.'
      ],
      img: '/Иллюстрация(4).png'
    },
    {
      num: '04',
      title: 'Оплачиваем доставку и покупки отправляются домой',
      text: [
        'Мы сообщим, когда ваши покупки поступят на склад. Вы сможете заказать что-то еще в других магазинах и отправить все одной посылкой (так выгоднее). До 30 дней покупки будут храниться бесплатно.',
        'Когда все товары поступили на склад, выбирайте способ доставки, мы надежно все упакуем и отправим вам, сообщив трек-номер.'
      ],
      img: '/Иллюстрация(5).png'
    },
    {
      num: '05',
      title: 'Получаем посылку и спешим сделать новый заказ',
      text: [
        'Примерно через 2 недели посылка приедет к вам домой, в пункт выдачи заказов или на почту. Получаем покупки и радуемся :)'
      ],
      img: '/Иллюстрация.png',
      hasButton: true
    }
  ];

  return (
    <div className={styles['page-wrapper']}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          <span className={styles['logo-text']}>OkeyPost</span>
        </Link>

        <nav class="nav-container">
            <a href="/how-to-buy" class="nav-link active">Как покупать</a>
            <a href="/sales" class="nav-link">Распродажи</a>
            <a href="/prices" class="nav-link">Цены</a>
            <a href="/help" class="nav-link">Помощь</a>
            <a href="/bonuce" class="nav-link">Бонусы</a>
            <a href="/blog" class="nav-link">Блог</a>
            <a href="/shops" class="nav-link">Магазины</a>
        </nav>

        <div className={styles['header-actions']}>
          <a href="#" className={styles['login-link']}>
            <span className={styles['user-icon']}>👤</span> Вход
          </a>
          <button className={`${styles.btn} ${styles['btn-green-sm']}`}>
            Связаться с нами
          </button>
        </div>
      </header>

      <section className={styles['hero-section']}>
        <div className={styles['hero-card']}>
          <div className={styles.breadcrumbs}>Главная / Как покупать</div>
          <h1 className={styles['hero-title']}>
            Научим покупать в Великобритании!<br />и экономить до 70%
          </h1>
          <button className={`${styles.btn} ${styles['btn-green-lg']}`}>
            Получить адрес в UK
          </button>
        </div>
      </section>

      <section className={styles['steps-section']}>
        <div className={styles['steps-intro']}>
          <h2 className={styles['steps-heading']}>
            Покупать в Великобритании очень просто
          </h2>
          <p className={styles['steps-subtext']}>
            Английские магазины не доставляют в Россию, но это не проблема.
            С OkeyPost можно покупать по лучшим ценам и экономить на доставке.
            Мы получим ваши посылки, надежно упакуем и отправим их к вам домой.
          </p>
        </div>

        <div className={styles['steps-list']}>
          {steps.map((step, index) => (
            <div key={index} className={styles['step-item']}>
              <div className={styles['step-image-wrap']}>
                <img
                  className={styles['step-image']}
                  src={step.img}
                  alt={step.title}
                />
              </div>

              <div className={styles['step-content']}>
                <div className={styles['step-header']}>
                  <div className={styles['step-num']}>{step.num}</div>
                  <h3 className={styles['step-title']}>{step.title}</h3>
                </div>

                <div className={styles['step-body']}>
                  {step.text.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>

                {step.hasButton && (
                  <button className={`${styles.btn} ${styles['btn-green-lg']} ${styles['mt-24']}`}>
                    Получить адрес в UK
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles['social-banner-section']}>
        <div className={styles['social-banner']}>
          <p className={styles['banner-heading']}>
            Остались вопросы? Спросите нас в соцсетях!
          </p>
          <div className={styles['social-icons']}>
            <a href="#" className={styles['social-btn']} aria-label="WhatsApp">📞</a>
            <a href="#" className={styles['social-btn']} aria-label="Viber">💬</a>
            <a href="#" className={styles['social-btn']} aria-label="Telegram">✈️</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles['footer-grid']}>
          <div className={styles['mb-16']}>
            <Link to="/" className={styles['footer-logo']}>
              <img src="/Иконка.png" alt="OkeyPost Logo" />
              <span>OkeyPost</span>
            </Link>
            <div className={styles['footer-socials']}>
              <a href="#" aria-label="WhatsApp">📞</a>
              <a href="#" aria-label="Viber">💬</a>
              <a href="#" aria-label="Telegram">✈️</a>
            </div>
          </div>

          <div>
            <h4 className={styles['footer-title']}>О компании</h4>
            <ul className={styles['footer-links']}>
              <li><a href="#">Услуги</a></li>
              <li><a href="#">Цены</a></li>
              <li><a href="#">Отзывы</a></li>
              <li><a href="#">Контакты</a></li>
              <li><a href="#">Вакансии</a></li>
              <li><a href="#">Соглашение о персональных данных</a></li>
              <li><a href="#">Условия использования</a></li>
            </ul>
          </div>

          <div>
            <h4 className={styles['footer-title']}>Полезное</h4>
            <ul className={styles['footer-links']}>
              <li><a href="#">Как работает наш сервис</a></li>
              <li><a href="#">Как покупать с оператором</a></li>
              <li><a href="#">Ответы на частые вопросы</a></li>
              <li><a href="#">Популярные магазины</a></li>
              <li><a href="#">Черный список магазинов</a></li>
              <li><a href="#">Актуальные распродажи</a></li>
            </ul>
          </div>

          <div>
            <h4 className={styles['footer-title']}>Спецпроекты</h4>
            <ul className={styles['footer-links']}>
              <li><a href="#">50% на первую доставку</a></li>
              <li><a href="#">Скидки для постоянных клиентов</a></li>
              <li><a href="#">Реферальная программа</a></li>
              <li><a href="#">Кэшбек Mr. Rebates и Rakuten</a></li>
              <li><a href="#">Stop Fraud</a></li>
            </ul>
          </div>
        </div>

        <div className={styles['footer-copy']}>© 2021 Okeypost. Все права защищены.</div>
      </footer>
    </div>
  );
};

export default HowToBuy;
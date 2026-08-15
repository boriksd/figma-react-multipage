import { useState } from "react";
import { Link } from "react-router-dom";
import "./Help.css";

const faqData = [
  {
    category: "Виртуальный адрес в Великобритании",
    questions: [
      { q: "Что делать, если Вы забыли внести трек номер на сайт, а заказ уже пришел?", a: "Ответ на этот вопрос..." },
      { q: "Как я узнаю что заказ пришел на склад?", a: "Ответ на этот вопрос..." },
      { q: "Покупки на Ебей / Ebay", a: "Ответ на этот вопрос..." },
      { q: "Что делать после того, как я выкупил заказ самостоятельно на ваш адрес?", a: "Ответ на этот вопрос..." },
      { q: "Как купить на виртуальный адрес?", a: "Ответ на этот вопрос..." },
      { q: "Сколько стоит виртуальный адрес?", a: "Ответ на этот вопрос..." },
    ],
  },
  {
    category: "Покупки в магазинах Англии, скидки и промокоды",
    questions: [
      { q: "Анонс скидочных купонов и промокодов", a: "Ответ на этот вопрос..." },
      { q: "Как узнать пришел ли заказ полностью?", a: "Ответ на этот вопрос..." },
      { q: "Что такое выкуп в компании?", a: "Ответ на этот вопрос..." },
      { q: "Можно ли купить с частичной предоплатой?", a: "Ответ на этот вопрос..." },
    ],
  },
  {
    category: "Доставка из Англии",
    questions: [
      { q: "Как часто вы отправляете посылки в россию?", a: "Ответ на этот вопрос..." },
      { q: "Возможна ли доставка в страны, не указанные на сайте?", a: "Ответ на этот вопрос..." },
      { q: "Сколько стоит доставка в Казахстан и другие страны Азии, какие сроки?", a: "Ответ на этот вопрос..." },
      { q: "Как дешевле всего отправить маленькую посылку в Россию?", a: "Ответ на этот вопрос..." },
      { q: "Как дешевле всего отправить посылку в Россию?", a: "Ответ на этот вопрос..." },
      { q: "Какая стоимость и сроки доставки из Англии в Россию?", a: "Ответ на этот вопрос..." },
    ],
  },
  {
    category: "Оплата",
    questions: [
      { q: "Где найти реквизиты для оплаты? И как оплатить?", a: "Ответ на этот вопрос..." },
      { q: "Как оплатить через пайпал?", a: "Ответ на этот вопрос..." },
      { q: "Какие способы оплаты вы принимаете из России?", a: "Ответ на этот вопрос..." },
    ],
  },
  {
    category: "Общие вопросы",
    questions: [
      { q: "Какой ваш Skype? Как с вами Связаться ? Какой график работы?", a: "Ответ на этот вопрос..." },
      { q: "Я хочу разделить заказ на несколько получателей, как это сделать и сколько стоит?", a: "Ответ на этот вопрос..." },
      { q: "Купил на Ebay, продавец не отправляет заказ, нужен самовывоз. Сколько стоит и как оформить?", a: "Ответ на этот вопрос..." },
      { q: "Сколько стоит удаление вешалок и коробок?", a: "Ответ на этот вопрос..." },
      { q: "Какой срок бесплатного хранения?", a: "Ответ на этот вопрос..." },
      { q: "Сколько стоит консолидация?", a: "Ответ на этот вопрос..." },
      { q: "Как рассчитать стоимость услуг и доставки?", a: "Ответ на этот вопрос..." },
    ],
  },
  {
    category: "Посылки",
    questions: [
      { q: "Где найти трек номер на отправленную вами посылку?", a: "Ответ на этот вопрос..." },
      { q: "Что такое адресная книга? Зачем ее заполнять, если адрес есть в моем профиле?", a: "Ответ на этот вопрос..." },
      { q: "Как заполнить декларацию, зачем ее заполнять, если лимит не превышен?", a: "Ответ на этот вопрос..." },
      { q: "Как отправить посылку? Как сделать запрос? Сколько это стоит?", a: "Ответ на этот вопрос..." },
      { q: "Как отправить несколько заказов в одной посылке? Сколько это стоит?", a: "Ответ на этот вопрос..." },
    ],
  },
];

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item border-b border-gray-200 py-4">
      <button
        className="faq-item__header w-full flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-sm text-gray-800">{question}</span>
        <span className={`text-emerald-400 transform transition-transform ${isOpen ? "rotate-180" : ""}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>
      {isOpen && (
        <div className="faq-item__body mt-3 text-sm text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function Help() {
  return (
    <div className="help-page font-sans text-gray-800 bg-white">
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center">
          </div>
          <span className="font-bold text-2xl tracking-tight">OkeyPost</span>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <Link className="hover:text-indigo-600" to="/how-to-buy">Как покупать</Link>
          <Link className="hover:text-indigo-600" to="/sales">Распродажи</Link>
          <Link className="hover:text-indigo-600" to="/prices">Цены</Link>
          <Link className="text-indigo-600 font-bold" to="/help">Помощь</Link>
          <Link className="hover:text-indigo-600" to="/bonuce">Бонусы</Link>
          <Link className="hover:text-indigo-600" to="/blog">Блог</Link>
          <Link className="hover:text-indigo-600" to="/shops">Магазины</Link>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#" className="text-sm font-medium flex items-center gap-1 hover:text-indigo-600">
            Вход
          </a>
          <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-full font-medium transition-colors">
            Связаться с нами
          </button>
        </div>
      </header>

      <section className="container mx-auto px-4 mt-4">
        <div className="bg-gradient-to-r from-indigo-500 via-purple-400 to-cyan-400 rounded-3xl p-10 md:p-16 text-white">
          <div className="text-sm mb-4 opacity-80">
            <Link to="/" className="hover:underline">Главная</Link> / <span>Часто задаваемые вопросы</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">Отвечаем на вопросы доставки</h1>
        </div>
      </section>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-16">
          <label className="block text-xs font-bold text-gray-800 mb-2">Поиск в вопросах и ответах:</label>
          <div className="relative border-b border-gray-300 pb-2">
            <input 
              type="text" 
              placeholder="Введите свой вопрос..." 
              className="w-full outline-none text-sm text-gray-600 placeholder-gray-400"
            />
            <button className="absolute right-0 top-0 text-emerald-400 hover:text-emerald-500">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="space-y-16">
          {faqData.map((section, index) => (
            <div key={index} className="faq-section">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">{section.category}</h2>
              <div className="faq-list">
                {section.questions.map((item, idx) => (
                  <FaqItem key={idx} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <section className="container mx-auto px-4 my-20">
        <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <h3 className="text-white text-2xl md:text-3xl font-bold text-center">Остались вопросы? Спросите нас в соцсетях!</h3>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
               <img src="/Ватсап.png" alt="WhatsApp" className="w-6 h-6 object-contain" />
            </a>
            <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
               <img src="/Вайбер.png" alt="Viber" className="w-6 h-6 object-contain" />
            </a>
            <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
               <img src="/Чат.png" alt="Telegram" className="w-6 h-6 object-contain" />
            </a>
          </div>
        </div>
      </section>

      <footer className="container mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center">
              </div>
              <span className="font-bold text-2xl text-gray-900">OkeyPost</span>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-green-500 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/Ватсап.png" alt="WhatsApp" className="w-5 h-5 object-contain" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-indigo-500 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/Вайбер.png" alt="Viber" className="w-5 h-5 object-contain" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-cyan-400 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/Чат.png" alt="Chat" className="w-5 h-5 object-contain" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">О компании</h4>
            <ul className="text-sm text-gray-500 space-y-4">
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Услуги</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Цены</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Отзывы</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Вакансии</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Соглашение о персональных данных</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Условия использования</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Полезное</h4>
            <ul className="text-sm text-gray-500 space-y-4">
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Как работает наш сервис</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Как покупать с оператором</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Ответы на частые вопросы</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Популярные магазины</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Черный список магазинов</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Актуальные распродажи</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Спецпроекты</h4>
            <ul className="text-sm text-gray-500 space-y-4">
              <li><a href="#" className="hover:text-indigo-500 transition-colors">50% на первую доставку</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Скидки для постоянных клиентов</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Реферальная программа</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Кэшбек Mr. Rebates и Rakuten</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Stop Fraud</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 text-center text-xs text-gray-400">
          © 2021 Okeypost. Все права защищены.
        </div>
      </footer>
    </div>
  );
}
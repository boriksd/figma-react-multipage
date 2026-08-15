import { Link } from 'react-router-dom';
import group69 from '../Images/Group 69.png';
import group24 from '../Images/Group 24.png';
import group25 from '../Images/Group 25.png';
import group1 from '../Images/Group(1).png';
import group from '../Images/Group.png';


const Bonuce = () => {
  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen">
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center">
          </div>
          <span className="font-bold text-2xl tracking-tight text-gray-900">OkeyPost</span>
        </Link>
        
        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <Link className="hover:text-indigo-600 transition-colors" to="/how-to-buy">Как покупать</Link>
          <Link className="hover:text-indigo-600 transition-colors" to="/sales">Распродажи</Link>
          <Link className="hover:text-indigo-600 transition-colors" to="/prices">Цены</Link>
          <Link className="hover:text-indigo-600 transition-colors" to="/help">Помощь</Link>
          <Link className="hover:text-indigo-600 transition-colors text-indigo-600 font-bold" to="/bonuce">Бонусы</Link>
          <Link className="hover:text-indigo-600 transition-colors" to="/blog">Блог</Link>
          <Link className="hover:text-indigo-600 transition-colors" to="/shops">Магазины</Link>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#" className="text-sm font-medium flex items-center gap-1 hover:text-indigo-600 transition-colors">
            Вход
          </a>
          <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm">
            Связаться с нами
          </button>
        </div>
      </header>

      <section className="container mx-auto px-4 mt-4 mb-16">
        <div className="bg-gradient-to-r from-indigo-600 to-cyan-400 rounded-3xl p-10 md:p-16 text-white shadow-lg">
          <div className="text-sm text-indigo-100 mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Главная</Link>
            <span>/</span>
            <span>Бонусы и партнёрская программа</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Бонусы и партнёрская программа
          </h1>
          <p className="text-xl md:text-2xl font-medium mb-10 text-indigo-50">
            Платим $3 с каждой отправленной посылки
          </p>
          <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-md">
            Начать зарабатывать
          </button>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900">
          Зарабатывать с нами — проще простого:
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto">
          <div className="flex flex-col">
            <div className="w-16 h-16 mb-6 flex items-center justify-center">
              <img src={group} alt="Скидка" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Дарим скидку 10% вашим друзьям и подписчикам</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              На их первую отправленную посылку. Вам есть чем мотивировать зарегистрироваться именно по вашему реферальному коду или ссылке.
            </p>
          </div>

          {/* Пункт 2 */}
          <div className="flex flex-col">
            <div className="w-16 h-16 mb-6 flex items-center justify-center">
              <img src={group24} alt="Деньги" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Платим по £3 за отправленную посылку</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Когда клиент, привлеченный по вашей ссылке, отправляет посылку — на ваш счет поступает $3. Вы можете оплачивать этими деньгами ваши посылки или выводить их себе на счет.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="w-16 h-16 mb-6 flex items-center justify-center">
              <img src={group1} alt="Промо" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Промо на любой вкус</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Автоматические или персональные реферальные коды для отправки друзьям или подписчикам в мессенджеры или социальные сети, а также реферальные ссылки и баннеры для ваших сайтов.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="w-16 h-16 mb-6 flex items-center justify-center">
              <img src={group25} alt="Выплаты" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Выплаты по запросу</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Платим по первому вашему требованию без задержек и других сложностей. Если на счету менее $50 — вы можете тратить их на оплату товаров или доставки. Если больше — выводить на свой счет.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="w-16 h-16 mb-6 flex items-center justify-center">
              <img src={group69} alt="Кэшбэк" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Начисляем кэшбэк £1 на 1 посылку</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              За каждую отправленную посылку , возможность оплатить после бонусного счета в 10 фунтов
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 mb-24">
        <div className="bg-gradient-to-r from-indigo-600 to-cyan-400 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-lg">
          <div className="md:w-1/2 flex justify-center order-2 md:order-1">
            <div className="w-full max-w-md h-64 flex items-center justify-center relative">
               <img src="/Иллюстрация(1).png" alt="Ready to earn" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="md:w-1/2 text-white order-1 md:order-2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Готовы начать зарабатывать вместе с нами?
            </h2>
            <p className="text-indigo-100 text-lg mb-8">
              Присоединяйтесь к партнерской программе Okeypost.com уже сегодня!
            </p>
            <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-md">
              Присоединиться
            </button>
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
              <a href="#" className="w-10 h-10 rounded-full border border-green-500 flex items-center justify-center hover:bg-green-50 transition-colors">
                <img src="/Ватсап.png" alt="WhatsApp" className="w-5 h-5 object-contain" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-indigo-500 flex items-center justify-center hover:bg-indigo-50 transition-colors">
                <img src="/Вайбер.png" alt="Viber" className="w-5 h-5 object-contain" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-cyan-400 flex items-center justify-center hover:bg-cyan-50 transition-colors">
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
};

export default Bonuce;
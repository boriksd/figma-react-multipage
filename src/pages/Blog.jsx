// src/pages/Blog.jsx
import { Link } from 'react-router-dom';
import foto1 from '../Images/фото(1).png';
import foto2 from '../Images/фото(2).png';
import foto3 from '../Images/фото(3).png';
import foto4 from '../Images/фото(4).png';
import foto5 from '../Images/фото(5).png';
import foto6 from '../Images/фото(6).png';
import foto7 from '../Images/фото(7).png';
import foto8 from '../Images/фото(8).png';
import foto9 from '../Images/фото(9).png';
import foto10 from '../Images/фото(10).png';

const Blog = () => {
  const blogPosts = [
    {
      title: 'Интернет-магазин Urban Outfitters в UK: обзор',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto1,
    },
    {
      title: 'Overstock. Брендовые товары по доступным ценам',
      date: '22.10.2021',
      readTime: '6 минут',
      image: foto2,
    },
    {
      title: 'Skechers с Amazon. Удобная обувь для всей семьи',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto3,
    },
    {
      title: '16 лучших подарков с Амазона в 2021 году',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto4,
    },
    {
      title: 'Target — семейный супермаркет с ценами от 300 рублей!',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto5,
    },
    {
      title: 'Английский магазин RIPNDIP. Покупаем самовыражение',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto6,
    },
    {
      title: 'Nautica. Элитные товары из Англии по низким ценам',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto7,
    },
    {
      title: 'Forever 21 – покупаем деньги за 1 500 рублей',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto8,
    },
    {
      title: 'Как купить кроссовки Balenciaga на 30 000 рублей дешевле?',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto9,
    },
    {
      title: 'Top-7 самых дорогих сумок Louis Vuitton',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto10,
    },
    {
      title: 'BH Cosmetics Galaxy. Галактика красоты и ухода',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto1,
    },
    {
      title: '"Вансы". Крутые кеды, которые не выйдут из моды никогда!',
      date: '22.10.2021',
      readTime: '8 минут',
      image: foto2,
    },
  ];

  return (
    <div className="font-sans text-gray-800 bg-white">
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
          <Link className="hover:text-indigo-600" to="/help">Помощь</Link>
          <Link className="hover:text-indigo-600" to="/bonuce">Бонусы</Link>
          <Link className="text-indigo-600 font-semibold" to="/blog">Блог</Link>
          <a href="#" className="hover:text-indigo-600">Магазины</a>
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

      
      <section className="container mx-auto px-4 my-20">
        <div className="bg-gradient-to-r from-indigo-500 via-purple-400 to-cyan-400 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
          <div className="flex flex-col">
            <span className="text-white/60 text-xs mb-1">Проверка / Блог</span>
            <h3 className="text-white text-2xl md:text-3xl font-bold">Блог</h3>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="w-full h-48 rounded-xl mb-4 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-lg leading-tight mb-3 hover:text-indigo-600 transition-colors line-clamp-2">
                {post.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span>Читать: {post.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12 flex justify-center">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center">1</button>
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">2</button>
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">3</button>
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">4</button>
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <section className="container mx-auto px-4 my-20">
        <div className="bg-gradient-to-r from-indigo-500 via-purple-400 to-cyan-400 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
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

      <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center">
                </div>
                <span className="font-bold text-xl text-gray-800">OkeyPost</span>
              </div>
              <div className="flex gap-3 mt-2">
                <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity">
                  <img src="/Ватсап.png" alt="WhatsApp" className="w-6 h-6 object-contain" />
                </a>
                <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity">
                  <img src="/Вайбер.png" alt="Viber" className="w-6 h-6 object-contain" />
                </a>
                <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity">
                  <img src="/Чат.png" alt="Telegram" className="w-6 h-6 object-contain" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800 mb-4">О компании</h4>
              <ul className="text-xs text-gray-500 space-y-2">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Услуги</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Цены</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Отзывы</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Контакты</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Вопросы</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Соглашение о конфиденциальности</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Условия использования</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800 mb-4">Полезное</h4>
              <ul className="text-xs text-gray-500 space-y-2">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Как работает наш сервис</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Как покупать с оператором</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Ответы на частые вопросы</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Популярные магазины</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Черный список магазинов</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Актуальные распродажи</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800 mb-4">Спецпроекты</h4>
              <ul className="text-xs text-gray-500 space-y-2">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">50% на первую доставку</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Скидки для постоянных клиентов</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Реферальная программа</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Кэшбэк Mr. Rebates и Rakuten</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Stop Fraud</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-xs text-gray-400 mt-16 pt-4 border-t border-gray-200">© 2021 Okeypost. Все права защищены.</div>
        </div>
      </footer>
    </div>
  );
};

export default Blog;
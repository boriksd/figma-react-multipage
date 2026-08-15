import { Link } from 'react-router-dom';

import i4 from '../Images/image 4.png';
import i5 from '../Images/image 5.png';
import i6 from '../Images/image 6.png';
import i7 from '../Images/image 7.png';
import i11 from '../Images/image 11.png';
import i12 from '../Images/image 12.png';
import i12b from '../Images/image 12(1).png';
import i13 from '../Images/image 13.png';
import i14 from '../Images/image 14.png';
import i16 from '../Images/image 16.png';
import i17 from '../Images/image 17.png';
import i18 from '../Images/image 18.png';
import i19 from '../Images/image 19.png';
import i20 from '../Images/image 20.png';
import i23 from '../Images/image 23.png';
import i24 from '../Images/image 24.png';
import i25 from '../Images/image 25.png';
import i26 from '../Images/image 26.png';
import i27 from '../Images/image 27.png';
import i29 from '../Images/image 29.png';
import i30 from '../Images/image 30.png';
import i31 from '../Images/image 31.png';
import i32 from '../Images/image 32.png';
import i33 from '../Images/image 33.png';

const shopImages = [
  i4, i5, i6, i7,
  i11, i12, i12b, i13, i14, i16, i17, i18, i19, i20,
  i23, i24, i25, i26, i27, i29, i30, i31, i32, i33,
];

const Shops = () => {
  const shopNames = [
    'PRIMARK',
    'H&M',
    'MANGO OUTLET',
    'next',
    'SPORTS DIRECT.COM',
    'F&F',
    'Clothing at Tesco',
    'George.',
    'ASDA',
    'Accessorize',
    'adidas UK',
    'amazon',
    'asos',
    'boohoo',
    'crocs',
    'ebay',
    'MATALAN',
    'mothercare',
    'New Look',
    'PUMA',
    'Timberland',
    'showroomprive.com',
  ];

  const shops = shopNames.map((name, i) => ({
    name,
    img: shopImages[i] || null,
  }));

  return (
    <div className="font-sans text-gray-800 bg-white">
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center">
            {/* <img src={foto} alt="OkeyPost" className="w-full h-full object-contain" /> */}
          </div>
          <span className="font-bold text-2xl tracking-tight">OkeyPost</span>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <Link className="hover:text-indigo-600" to="/how-to-buy">Как покупать</Link>
          <Link className="hover:text-indigo-600" to="/sales">Распродажи</Link>
          <Link className="hover:text-indigo-600" to="/prices">Цены</Link>
          <Link className="hover:text-indigo-600" to="/help">Помощь</Link>
          <Link className="hover:text-indigo-600" to="/bonuce">Бонусы</Link>
          <Link className="hover:text-indigo-600" to="/blog">Блог</Link>
          <Link className="text-indigo-600 font-semibold" to="/shops">Магазины</Link>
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
        <div className="bg-gradient-to-r from-indigo-500 via-purple-400 to-cyan-400 rounded-[2.5rem] p-10 md:p-16 text-white">
          <div className="flex items-center gap-2 text-sm text-indigo-100 mb-5">
            <Link to="/" className="hover:text-white">Главная</Link>
            <span>/</span>
            <span>Популярные магазины</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Популярные магазины</h1>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {shops.map((shop, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col items-center"
            >
              <div className="w-full h-32 bg-white flex items-center justify-center overflow-hidden p-4">
                {shop.img ? (
                  <img src={shop.img} alt={shop.name} className="max-w-full max-h-full object-contain" />
                ) : (
                  <div className="w-16 h-16 bg-white/50 rounded-full flex items-center justify-center text-2xl font-bold text-gray-400">
                    {shop.name.charAt(0)}
                  </div>
                )}
              </div>
              <span className="text-sm font-medium text-center text-gray-700 line-clamp-1 py-3 px-2">
                {shop.name}
              </span>
            </div>
          ))}
        </div>
      </section>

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
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Вакансии</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Соглашение о персональных данных</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Условия использования</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800 mb-4">Полезное</h4>
              <ul className="text-xs text-gray-500 space-y-2">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Как работает наш сервис</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Как покупать с оператором</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Ответы на частые вопросы</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Получить монтаж</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Черный список магазинов</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Актуальные предложения</a></li>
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

export default Shops;
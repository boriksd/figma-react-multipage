import { Routes, Route, Link } from 'react-router-dom';
import HowToBuy from './pages/HowToBuy';
import Sales from './pages/Sales';
import Price from './pages/Price';
import Help from './pages/Help';
import Bonuce from './pages/Bonuce';
import Blog from './pages/Blog';
import Shops from './pages/shops';

const LandingPage = () => {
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
        <div className="bg-gradient-to-r from-indigo-500 via-purple-400 to-cyan-400 rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between overflow-hidden relative">
          <div className="md:w-1/2 z-10 text-white">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Доставка товаров<br/>из Великобритании<br/>в Россию
            </h1>
            <p className="text-indigo-50 mb-8 max-w-md text-sm md:text-base leading-relaxed">
              Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost, 
              чтобы покупать со скидками в UK одежду, обувь, гаджеты известных 
              брендов и безопасно отправлять вещи в Россию.
            </p>
            <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Получить адрес в UK
            </button>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0 relative z-10 flex justify-center">
            <div className="w-80 h-80 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm relative">
              <img src="/Иллюстрация.png" alt="Delivery illustration" className="absolute w-[120%] h-[120%] object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold mb-10 max-w-md">Насколько выгодно покупать?</h2>
        
        <div className="flex flex-wrap justify-between items-center mb-16 overflow-x-auto pb-4 gap-4">
          <button className="text-gray-400 hover:text-emerald-400">&larr;</button>
          {['Одежда', 'Электроника', 'Аксессуары', 'Для детей', 'Для спорта', 'Косметика'].map((cat, i) => (
            <div key={i} className={`flex items-center gap-2 cursor-pointer ${i === 0 ? 'border-b-2 border-emerald-400 pb-2 text-gray-800' : 'text-gray-500 pb-2'}`}>
              <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-xs">
                <img src={`/Иконка(${i+2}).png`} alt={cat} className="w-5 h-5" /> 
              </div>
              <span className="font-medium text-sm">{cat}</span>
            </div>
          ))}
          <button className="text-gray-400 hover:text-emerald-400">&rarr;</button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-white rounded-3xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] relative flex flex-col justify-between min-h-[400px]">
             <h3 className="text-xl font-bold mb-4">Columbia Barlow Pass 550<br/>Turbodown Jacket</h3>
             <div className="flex justify-between items-end mt-auto z-10 gap-4">
                <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-8 h-6 rounded-sm overflow-hidden">
                    <img src="/Иконка(6).png" alt="RU" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Цена в России</div>
                    <div className="font-bold text-lg">7891,46₽</div>
                  </div>
                </div>
                <div className="bg-emerald-50 rounded-2xl p-4 flex items-center gap-3 border border-emerald-100">
                  <div className="w-8 h-6 rounded-sm overflow-hidden">
                    <img src="/Иконка(7).png" alt="UK" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Цена в UK</div>
                    <div className="font-bold text-lg text-emerald-500">£80.62</div>
                  </div>
                </div>
             </div>
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-64 flex items-center justify-center">
                <img src="/Куртка.png" alt="Columbia Jacket" className="w-full object-contain" />
             </div>
          </div>

          <div>
            <div className="text-lg mb-8">
              Доставка одежды из Великобритании от <span className="font-bold text-emerald-500">£7.79</span>
            </div>
            <div className="flex items-center gap-8 mb-12">
               <div className="text-center">
                 <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden">
                    <img src="/Футболка.png" alt="T-Shirt" className="w-10 h-10 object-contain" />
                 </div>
               </div>
               <div className="text-center flex-1">
                 <div className="text-sm text-gray-500 mb-1">Срок доставки примерно 10 дней</div>
                 <div className="font-bold text-xl">Вы экономите до <span className="text-emerald-500">$119.56</span></div>
               </div>
               <div className="text-center">
                 <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden">
                    <img src="/Джинсы.png" alt="Jeans" className="w-10 h-10 object-contain" />
                 </div>
               </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 border-t border-gray-100 pt-8">
               {[
                 { title: 'Экономия до 70%', icon: 'Иконка(2).png' },
                 { title: 'Только подлинная продукция', icon: 'Иконка(3).png' },
                 { title: 'Оперативная доставка', icon: 'Иконка(4).png' },
                 { title: 'Огромный выбор товаров', icon: 'Иконка(5).png' },
               ].map((feat, i) => (
                 <div key={i} className="flex flex-col items-start gap-2">
                    <div className="w-10 h-10 bg-indigo-50 rounded flex items-center justify-center">
                      <img src={`/${feat.icon}`} alt="icon" className="w-6 h-6" />
                    </div>
                    <div className="text-xs font-semibold leading-tight">{feat.title}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20">
        <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/3 flex justify-center">
             <div className="w-64 h-48 flex items-center justify-center">
                <img src="/Иллюстрация(1).png" alt="Illustration" className="w-full h-full object-contain" />
             </div>
          </div>
          <div className="md:w-2/3 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Поручите нашим мастерам шопинга оформить заказы в английских магазинах и освободите время для более важных дел.
            </h3>
            <p className="text-indigo-100 mb-6 text-sm">Такой способ покупки также подойдет, если магазин принимает только английские карты.</p>
            <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Попробовать
            </button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">OkeyPost удобная и быстрая доставка посылок из Великобритании</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Рассчитайте стоимость доставки из Англии к вам домой. Мы получим ваши 
            посылки на складе, при необходимости объединим несколько доставок в одну 
            и отправим их к вам надежно упакованными.
          </p>
        </div>

        <div className="bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] rounded-2xl p-6 md:p-8 flex flex-wrap gap-6 items-end">
          <div className="flex-1 min-w-[150px]">
            <label className="block text-xs font-bold text-gray-700 mb-2">Страна:</label>
            <div className="border-b border-gray-300 pb-2 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-gray-600">
                <img src="/Иконка(8).png" alt="world" className="w-4 h-4" />
                Россия
              </span>
              <span className="text-gray-400 text-xs">▼</span>
            </div>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-xs font-bold text-gray-700 mb-2">Город:</label>
            <div className="border-b border-gray-300 pb-2">
              <input type="text" value="Москва" className="w-full text-sm outline-none text-gray-600" readOnly />
            </div>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-xs font-bold text-gray-700 mb-2">Индекс:</label>
            <div className="border-b border-gray-300 pb-2">
              <input type="text" placeholder="Введите индекс" className="w-full text-sm outline-none" />
            </div>
          </div>
          <div className="flex-1 min-w-[100px]">
            <label className="block text-xs font-bold text-gray-700 mb-2">Вес посылки:</label>
            <div className="border-b border-gray-300 pb-2">
              <input type="text" value="0,5" className="w-full text-sm outline-none text-gray-600" readOnly />
            </div>
          </div>
          <div className="flex-2 min-w-[200px]">
            <label className="block text-xs font-bold text-gray-700 mb-2">Дополнительные услуги:</label>
            <div className="border-b border-gray-300 pb-2 flex items-center justify-between">
              <span className="text-sm text-gray-400">Выберите услуги</span>
              <span className="text-gray-400 text-xs">▼</span>
            </div>
          </div>
          <div className="w-full md:w-auto mt-4 md:mt-0">
             <button className="w-full bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Рассчитать
            </button>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8">Варианты доставки:</h3>
          <div className="space-y-4">
            {[
              { name: 'ПОЧТА РОССИИ', time: '10-14 дней', price: '£27.00', total: '£41.99' },
              { name: 'EMS ПОЧТА РОССИИ', time: '9-12 дней', price: '£40.00', total: '£54.55' },
              { name: 'ПОЧТА РОССИИ МЕЛКИЕ ПАКЕТЫ', time: '10-14 дней', price: '£13.00', total: '£90.50' },
            ].map((method, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center justify-between bg-white border border-gray-100 shadow-sm rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 w-full md:w-1/3 mb-4 md:mb-0">
                  <div className="w-12 h-12 bg-gray-50 rounded flex items-center justify-center">
                    <img src="/Group 29.png" alt="delivery" className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-sm">{method.name}</span>
                </div>
                <div className="flex items-center justify-between w-full md:w-2/3">
                  <div className="text-center px-4 border-l border-gray-200">
                    <div className="text-xs text-gray-400 mb-1">Сроки:</div>
                    <div className="font-bold text-sm">{method.time}</div>
                  </div>
                  <div className="text-center px-4 border-l border-gray-200">
                    <div className="text-xs text-gray-400 mb-1 flex items-center justify-center gap-1">
                      Стоимость доставки: <span className="w-3 h-3 bg-gray-200 rounded-full inline-block"></span>
                    </div>
                    <div className="font-bold text-sm">от {method.price}</div>
                  </div>
                  <div className="text-center px-4 border-l border-gray-200">
                    <div className="text-xs text-gray-400 mb-1">Итого:</div>
                    <div className="font-bold text-lg">{method.total}</div>
                  </div>
                  <div className="px-4">
                    <button className="text-emerald-400">▼</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold mb-12 max-w-lg">4 простых шага для ваших покупок в Великобритании</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {[
            { title: 'ВЫ ВЫБИРАЕТЕ ТОВАР', desc: 'в английском магазине, оплачиваете и указываете <span class="text-emerald-500">адрес склада</span> OkeyPost', img: 'Иллюстрация(2).png' },
            { title: 'ПОКУПКИ ПРИХОДЯТ НА СКЛАД', desc: 'и появляются в вашем личном кабинете на нашем сайте', img: 'Иллюстрация(3).png' },
            { title: 'ОТПРАВЛЯЕМ ИХ К ВАМ ДОМОЙ', desc: 'в надежной упаковке, по выгодной цене и очень быстро', img: 'Иллюстрация(4).png' },
            { title: 'ЗАБИРАЕТЕ СВОЮ ПОСЫЛКУ', desc: 'в пункте выдачи, на почте или с курьером', img: 'Иллюстрация(5).png' }
          ].map((step, i) => (
            <div key={i} className="flex flex-col">
              <div className="h-48 bg-gray-50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
                <img src={`/${step.img}`} alt={step.title} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-bold text-sm mb-3">{step.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed" dangerouslySetInnerHTML={{__html: step.desc}}></p>
            </div>
          ))}
        </div>
        <div className="max-w-xl">
          <p className="text-sm text-gray-600 mb-6">Не хотите разбираться самостоятельно, наши мастера шопинга с радостью купят все товары за вас.</p>
          <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-colors">Быстрая покупка</button>
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20">
        <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 flex justify-center">
             <div className="w-80 h-56 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg">
                <img src="/фон.png" alt="Virtual tour" className="w-full h-full object-cover" />
             </div>
          </div>
          <div className="md:w-1/2 text-white">
            <h3 className="text-3xl font-bold mb-4">Виртуальный тур по нашему складу в реальном времени</h3>
            <p className="text-indigo-100 mb-6 text-sm">Вы можете всегда посмотреть на нашу слаженную работу на складе</p>
            <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-colors">Попробовать</button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="max-w-xl mb-12">
          <h2 className="text-3xl font-bold mb-4">120 000 довольных клиентов в России уже сделали свой выбор</h2>
          <p className="text-gray-500 text-sm">За последний год десятки тысяч наших клиентов заказали товары из Англии и оставили 19 633 отзыва</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: 'Иконка(9).png', title: 'Больше не значит дороже', desc: 'С ростом веса посылки цена за каждые 0.5 кг уменьшается в прогрессии.' },
            { icon: 'Иконка(10).png', title: 'Быстрая обработка посылок', desc: 'Посылка обрабатывается не дольше 48 часов после поступления на склад.' },
            { icon: 'Иконка(11).png', title: 'SMS-уведомления', desc: 'Отслеживайте весь процесс с помощью sms-уведомлений.' },
          ].map((stat, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-6">
              <div className="w-10 h-10 bg-white rounded shadow-sm mb-4 flex items-center justify-center">
                 <img src={`/${stat.icon}`} alt="icon" className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm mb-2">{stat.title}</h4>
              <p className="text-xs text-gray-500">{stat.desc}</p>
            </div>
          ))}
        </div>
        <h3 className="text-2xl font-bold mb-8">Отзывы и цитаты блогеров:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {[
            { name: 'NIKOLAY S', city: 'Санкт-Петербург', date: '16 Ноября 2021', text: 'Ваша доставка самая быстрая и дешевая!!!', img: 'Group 4.png' },
            { name: 'DMITRIY O', city: 'Москва', date: '16 Ноября 2021', text: 'Пуховик Levi\'s c eBay. Все приехало быстро и целым.', img: 'Group 22.png' },
            { name: 'VLADIMIR E', city: 'Санкт-Петербург', date: '16 Ноября 2021', text: 'Огонь, как всегда! Отдельное спасибо за упаковку, часики от Apple пришли в простом бумажном пакете :(', img: 'Layer 11.png' },
            { name: 'Оксана', city: 'Одинцово', date: '16 Ноября 2021', text: 'Очень быстро, надежно! Как всегда большое спасибо за работу!', img: 'Вайбер.png' },
          ].map((review, i) => (
            <div key={i} className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-32 h-32 bg-gray-200 rounded-lg shrink-0 flex items-center justify-center overflow-hidden">
                <img src={`/${review.img}`} alt={review.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <h5 className="font-bold text-sm">{review.name}</h5>
                <div className="text-yellow-400 text-xs mb-2">★★★★★</div>
                <p className="text-xs text-gray-600 mb-4 italic leading-relaxed">"{review.text}"</p>
                <div className="mt-auto text-[10px] text-gray-400">
                  <div>Дата: <span className="text-gray-600 ml-1">{review.date}</span></div>
                  <div>Город: <span className="text-gray-600 ml-1">{review.city}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition-colors">Все отзывы</button>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-6">Ваш личный адрес в Великобритании для покупок</h2>
        <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
          <p>С нами вы получаете целых два адреса в UK! У нас есть два склада для приема посылок – в Лондоне и Манчестере. Указывайте в магазине тот из них, отправка на который обойдется дешевле (или покупка будет без налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и обувь, а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы всегда получаете максимальную выгоду!</p>
          <p>При доставке из UK в Россию все ваши товары обязательно страхуются. Прием посылок на наш склад, их обработка, удаление лишних коробок, хранение сроком до 70 дней – у нас полностью бесплатно. Мы также бесплатно проводим объединение посылок из разных магазинов в одну. Это необходимо для снижения стоимости доставки посылок из UK в Россию.</p>
          <p>У нас самая выгодная доставка! От £11.99 за посылку! А если у вас есть какие-то особенные требования, вроде проверки техники или дополнительной пленки для самых хрупких товаров, – операторы нашего склада с радостью выполнят их по спецзапросу.</p>
          <p>Okeypost.com – это надежно, быстро и выгодно. А в наших соцсетях вы всегда найдете информацию о лучших скидках британских магазинов. Не обязательно заходить в черную пятницу или Prime Day, крутые акции проходят каждый день!</p>
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20">
        <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <h3 className="text-white text-2xl font-bold md:w-1/3 leading-snug">Подпишитесь и будьте в курсе всех скидок и акций магазинов Великобритании!</h3>
          <div className="md:w-1/2 w-full">
            <div className="relative border-b border-white/30 flex items-center pb-2">
              <span className="text-white/60 mr-3">✉</span>
              <input type="email" placeholder="Введите ваш email" className="bg-transparent text-white placeholder-white/60 outline-none w-full text-sm" />
              <button className="absolute right-0 top-[-8px] bg-emerald-400 hover:bg-emerald-500 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm">Подписаться</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="container mx-auto px-4 py-12 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <img src="/Иконка.png" alt="OkeyPost Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-xl">OkeyPost</span>
            </div>
            <div className="flex gap-3 mt-2">
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity">
                <img src="/Ватсап.png" alt="WhatsApp" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity">
                <img src="/Group 22.png" alt="VK" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity">
                <img src="/Чат.png" alt="Telegram" className="w-full h-full object-contain" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">О компании</h4>
            <ul className="text-xs text-gray-500 space-y-2">
              <li><a href="#" className="hover:text-indigo-500">Услуги</a></li>
              <li><a href="#" className="hover:text-indigo-500">Цены</a></li>
              <li><a href="#" className="hover:text-indigo-500">Отзывы</a></li>
              <li><a href="#" className="hover:text-indigo-500">Контакты</a></li>
              <li><a href="#" className="hover:text-indigo-500">Вакансии</a></li>
              <li><a href="#" className="hover:text-indigo-500">Соглашение о конфиденциальности</a></li>
              <li><a href="#" className="hover:text-indigo-500">Условия использования</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">Полезное</h4>
            <ul className="text-xs text-gray-500 space-y-2">
              <li><a href="#" className="hover:text-indigo-500">Как работает наш сервис</a></li>
              <li><a href="#" className="hover:text-indigo-500">Как покупать с оператором</a></li>
              <li><a href="#" className="hover:text-indigo-500">Ответы на частые вопросы</a></li>
              <li><a href="#" className="hover:text-indigo-500">Популярные магазины</a></li>
              <li><a href="#" className="hover:text-indigo-500">Черный список магазинов</a></li>
              <li><a href="#" className="hover:text-indigo-500">Актуальные распродажи</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4">Спецпроекты</h4>
            <ul className="text-xs text-gray-500 space-y-2">
              <li><a href="#" className="hover:text-indigo-500">50% на первую доставку</a></li>
              <li><a href="#" className="hover:text-indigo-500">Скидки для постоянных клиентов</a></li>
              <li><a href="#" className="hover:text-indigo-500">Реферальная программа</a></li>
              <li><a href="#" className="hover:text-indigo-500">Кэшбек Mr. Rebates и Rakuten</a></li>
              <li><a href="#" className="hover:text-indigo-500">Stop Fraud</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-gray-400 mt-16 pb-4">© 2021 Okeypost. Все права защищены.</div>
      </footer>
    </div>
  );
};

function App() {
  return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-to-buy" element={<HowToBuy />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/prices" element={<Price />} />
        <Route path="/help" element={<Help />} />
        <Route path="/bonuce" element={<Bonuce />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/shops" element={<Shops />} />
      </Routes>
  );
}

export default App;
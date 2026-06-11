/* ═══════════════════════════════════════════════════════════
   ДАННЫЕ ПРОЕКТА
   Цены: DNS, апрель 2026
   ═══════════════════════════════════════════════════════════ */

/* ── ПИОНЕРЫ ВЫЧИСЛИТЕЛЬНОЙ ТЕХНИКИ ── */
const PIONEERS = [
  {
    id: 'babbage',
    name: 'Чарльз Бэббидж',
    nameEn: 'Charles Babbage',
    years: '1791 – 1871',
    age: 79,
    role: 'Отец вычислительной машины',
    image: 'images/pioneers/babbage.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/6/6b/Charles_Babbage_-_1860.jpg,
    bio: 'Английский математик, философ, изобретатель и инженер-механик. Разработал концепцию первой программируемой вычислительной машины — «аналитической машины». В 1822 году в возрасте 31 года представил проект разностной машины для расчёта математических таблиц. Аналитическая машина, спроектированная им в 1837 году, содержала все основные элементы современного компьютера: устройство ввода (перфокарты), память («склад»), процессор («мельница») и устройство вывода. Машина так и не была построена при его жизни из-за технологических ограничений XIX века.',
    achievements: ['Разностная машина (1822)', 'Аналитическая машина (1837)', 'Концепция перфокарт для программ'],
    quote: '«Дважды меня спрашивали: „Скажите, мистер Бэббидж, если в машину ввести неверные числа, получатся ли правильные ответы?" Я не способен правильно осознать заблуждение, могущее побудить к подобному вопросу».'
  },
  {
    id: 'lovelace',
    name: 'Ада Лавлейс',
    nameEn: 'Augusta Ada King, Countess of Lovelace',
    years: '1815 – 1852',
    age: 36,
    role: 'Первый программист в истории',
    image: 'images/pioneers/lovelace.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/0/0c/Carpenter_portrait_of_Ada_Lovelace_-_detail.png,
    bio: 'Английский математик. Дочь поэта лорда Байрона. В 1843 году в возрасте 27 лет опубликовала перевод статьи итальянского математика Менабреа об аналитической машине Бэббиджа, дополнив его собственными «Примечаниями» (Notes), которые втрое превысили объём оригинала. В Примечании G привела алгоритм вычисления чисел Бернулли — первую в мире компьютерную программу. Предсказала, что машины будут не только считать, но и сочинять музыку, генерировать графику. В её честь назван язык программирования Ada (разработан Министерством обороны США в 1979).',
    achievements: ['Первый алгоритм для вычислительной машины', 'Концепция универсальности вычислений', 'Идея «думающих машин»'],
    quote: '«Аналитическая машина не претендует на то, чтобы создавать что-либо. Она может делать то, что мы умеем ей предписать».'
  },
  {
    id: 'turing',
    name: 'Алан Тьюринг',
    nameEn: 'Alan Mathison Turing',
    years: '1912 – 1954',
    age: 41,
    role: 'Отец теоретической информатики и ИИ',
    image: 'images/pioneers/turing.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg,
    bio: 'Английский математик, логик, криптограф. В 1936 году в возрасте 24 лет опубликовал статью «О вычислимых числах», где описал абстрактную модель вычислителя — «машину Тьюринга», ставшую теоретическим фундаментом всей информатики. Во время Второй мировой войны возглавлял группу в Блетчли-парке, взломавшую немецкую шифровальную машину «Энигма» — это, по оценкам, сократило войну на 2-4 года и спасло миллионы жизней. В 1950 году предложил знаменитый «тест Тьюринга» для определения интеллекта машины. Высшая награда в информатике — премия Тьюринга — носит его имя.',
    achievements: ['Машина Тьюринга (1936)', 'Взлом «Энигмы» (1939–1945)', 'Тест Тьюринга (1950)'],
    quote: '«Мы можем заглянуть лишь на короткое расстояние вперёд, но и там мы видим, что предстоит сделать ещё многое».'
  },
  {
    id: 'neumann',
    name: 'Джон фон Нейман',
    nameEn: 'John von Neumann',
    years: '1903 – 1957',
    age: 53,
    role: 'Архитектор современного компьютера',
    image: 'images/pioneers/neumann.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/5/5e/JohnvonNeumann-LosAlamos.jpg,
    bio: 'Венгеро-американский математик, физик, экономист. В 1945 году в возрасте 41 года в работе «Первый набросок отчёта по EDVAC» сформулировал принципы архитектуры компьютера, которые используются по сей день: двоичное кодирование, хранимая в памяти программа, последовательное исполнение, общая память для данных и команд. Эта архитектура получила его имя — «архитектура фон Неймана». Также внёс огромный вклад в квантовую механику, теорию игр (вместе с Моргенштерном) и создание атомной бомбы (Манхэттенский проект). Считался одним из самых блестящих умов XX века.',
    achievements: ['Архитектура фон Неймана (1945)', 'Теория игр', 'Самовоспроизводящиеся автоматы', 'Квантовая логика'],
    quote: '«В математике мы не понимаем вещи, мы просто привыкаем к ним».'
  },
  {
    id: 'zuse',
    name: 'Конрад Цузе',
    nameEn: 'Konrad Zuse',
    years: '1910 – 1995',
    age: 85,
    role: 'Создатель первого программируемого компьютера',
    image: 'images/pioneers/zuse.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/0/04/ETH-BIB-Zuse%2C_Konrad_%281910-1995%29-Portr_17287.tif_%28cropped%29.jpg,
    bio: 'Немецкий инженер, изобретатель, предприниматель. В 1941 году в возрасте 31 года в Берлине представил Z3 — первый в мире работающий программируемый компьютер с автоматическим управлением. Z3 использовал двоичную систему, имел 64 слова памяти, выполнял операции с плавающей запятой и был полностью электромеханическим (на реле). В 1945 году разработал Plankalkül — первый высокоуровневый язык программирования, на 30 лет опередивший своё время. После войны основал одну из первых в мире компьютерных компаний — Zuse KG.',
    achievements: ['Z3 — первый программируемый компьютер (1941)', 'Plankalkül — первый ЯВУ (1945)', 'Z4 — первый коммерческий компьютер (1950)'],
    quote: '«Если бы у меня было больше денег, я бы сделал больше. Если бы у меня было меньше, мне бы пришлось работать ещё интенсивнее».'
  },
  {
    id: 'eckert-mauchly',
    name: 'Дж. Эккерт и Дж. Мокли',
    nameEn: 'J. Presper Eckert & John Mauchly',
    years: '1919–1995 / 1907–1980',
    age: '76 / 72',
    role: 'Создатели ENIAC',
    image: 'images/pioneers/eckert-mauchly.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/4/4e/Two_women_operating_ENIAC_%28full_resolution%29.jpg,
    bio: 'Американские инженеры, разработавшие в 1946 году в Пенсильванском университете ENIAC (Electronic Numerical Integrator and Computer) — первый универсальный электронный компьютер. ENIAC содержал 17 468 электронных ламп, весил 27 тонн, занимал 167 м² и потреблял 150 кВт. Эккерту было 26 лет, Мокли — 38 лет на момент завершения проекта. ENIAC был в 1000 раз быстрее электромеханических машин. Программирование осуществлялось переключением переключателей и перекоммутацией кабелей — могло занимать недели. В 1951 году создали UNIVAC I — первый коммерчески успешный компьютер в США.',
    achievements: ['ENIAC (1946)', 'UNIVAC I (1951)', 'EDVAC (совм. с фон Нейманом)'],
    quote: '«ENIAC сделал ставку на скорость электронов вместо скорости реле — и победил».'
  },
  {
    id: 'shockley',
    name: 'Уильям Шокли',
    nameEn: 'William Shockley',
    years: '1910 – 1989',
    age: 79,
    role: 'Изобретатель транзистора',
    image: 'images/pioneers/shockley.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/5/53/William_Shockley_at_the_blackboard.jpeg,
    bio: 'Американский физик. В 1947 году вместе с Уолтером Браттейном и Джоном Бардином в Bell Labs изобрёл транзистор — устройство, заменившее громоздкие электронные лампы. Шокли было 37 лет. Транзистор стал основой всей современной микроэлектроники. В 1956 году все трое получили Нобелевскую премию по физике. В 1956 году Шокли основал Shockley Semiconductor Laboratory в Калифорнии — это положило начало Кремниевой долине. Восемь его сотрудников («предательская восьмёрка») в 1957 году ушли и основали Fairchild Semiconductor, а позже — Intel и AMD.',
    achievements: ['Транзистор (1947)', 'Нобелевская премия (1956)', 'Основание Кремниевой долины'],
    quote: '«Если вы хотите чего-то добиться — вы должны получить ответ от природы, а не от своих коллег».'
  },
  {
    id: 'kilby-noyce',
    name: 'Джек Килби и Роберт Нойс',
    nameEn: 'Jack Kilby & Robert Noyce',
    years: '1923–2005 / 1927–1990',
    age: '81 / 62',
    role: 'Изобретатели интегральной схемы',
    image: 'images/pioneers/kilby-noyce.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/d/d1/Jack_Kilby.jpg,
    bio: 'Независимо друг от друга в 1958–1959 годах создали первую интегральную микросхему. Килби работал в Texas Instruments, ему было 35 лет. Нойс работал в Fairchild Semiconductor, ему было 31 год — он разработал планарную технологию массового производства. В 1968 году вместе с Гордоном Муром Нойс основал Intel. Килби в 2000 году получил Нобелевскую премию по физике (Нойс не дожил до этого момента). Интегральная схема позволила перейти от шкафов с тысячами транзисторов к крошечным чипам — это и сделало возможным появление персонального компьютера.',
    achievements: ['Интегральная схема (1958–59)', 'Планарная технология', 'Основание Intel (1968)'],
    quote: 'Килби: «То, что мы сделали, было простой идеей. Только она оказалась правильной».'
  },
  {
    id: 'hoff',
    name: 'Тед Хофф (с командой Intel)',
    nameEn: 'Marcian "Ted" Hoff, Federico Faggin, Stanley Mazor, Masatoshi Shima',
    years: 'род. 1937 / 1941 / 1941 / 1943',
    age: '34 (Хофф)',
    role: 'Создатели Intel 4004 — первого микропроцессора',
    image: 'images/pioneers/hoff.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/c/c5/Intel_C4004.jpg,
    bio: 'В 1971 году команда Intel выпустила первый в мире микропроцессор Intel 4004. Тед Хофф предложил архитектуру (общего назначения вместо набора специализированных чипов под японский калькулятор Busicom). Федерико Фаджин разработал технологию silicon-gate MOS и реализовал чип физически. Стэнли Мазор написал систему команд. Масатоси Сима со стороны Busicom отвечал за логику. 4004 содержал 2300 транзисторов, имел частоту 740 кГц и был 4-битным. Чип 4×3 мм имел вычислительную мощность ENIAC, занимавшего комнату. Это положило начало эре персональных компьютеров.',
    achievements: ['Intel 4004 (1971)', 'Intel 8080 (1974)', 'Архитектура x86'],
    quote: 'Фаджин: «4004 был первым шагом — но мы тогда не понимали, насколько большим будет следующий».'
  },
  {
    id: 'wozniak-jobs',
    name: 'Стив Возняк и Стив Джобс',
    nameEn: 'Steve Wozniak & Steve Jobs',
    years: 'род. 1950 / 1955–2011',
    age: '25/20 (на момент Apple I)',
    role: 'Создатели первого массового ПК',
    image: 'images/pioneers/wozniak-jobs.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/d/da/Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg,
    bio: 'В 1976 году в гараже в Купертино (Калифорния) Стив Возняк (25 лет) и Стив Джобс (20 лет) основали Apple Computer. Возняк, инженер-самоучка, в одиночку спроектировал Apple I — первый компьютер, который продавался в собранном виде, а не в виде набора деталей. В 1977 году выпустили Apple II — первый массовый персональный компьютер с цветной графикой и звуком, ставший легендой. В 1984 году выпустили Macintosh — первый ПК с графическим интерфейсом и мышью для широкого рынка. Apple преобразила отрасль: компьютер стал бытовой техникой.',
    achievements: ['Apple I (1976)', 'Apple II (1977)', 'Macintosh (1984)', 'Iphone (2007)'],
    quote: 'Джобс: «Простота — это высшая форма утончённости».'
  },
  {
    id: 'torvalds',
    name: 'Линус Торвальдс',
    nameEn: 'Linus Torvalds',
    years: 'род. 1969',
    age: 21,
    role: 'Создатель Linux',
    image: 'images/pioneers/torvalds.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/0/02/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg,
    bio: 'Финско-американский программист. В 1991 году в возрасте 21 года, будучи студентом Хельсинкского университета, опубликовал первую версию ядра Linux. Сегодня Linux работает на 100% суперкомпьютеров мира, на большинстве серверов интернета, на всех Android-устройствах и в миллионах встраиваемых систем. В 2005 году создал систему контроля версий Git — стандарт индустрии. Известен прямолинейным и порой резким стилем общения.',
    achievements: ['Ядро Linux (1991)', 'Git (2005)', 'GPL-движение'],
    quote: '«Talk is cheap. Show me the code» — «Болтать дёшево. Покажи мне код».'
  },
  {
    id: 'moore',
    name: 'Гордон Мур',
    nameEn: 'Gordon Moore',
    years: '1929 – 2023',
    age: 94,
    role: 'Соавтор закона Мура, основатель Intel',
    image: 'images/pioneers/moore.jpg', // оригинал: https://upload.wikimedia.org/wikipedia/commons/0/0d/Gordon_Moore_with_brain_2004.jpg,
    bio: 'Американский предприниматель, химик. В 1965 году в возрасте 36 лет опубликовал в журнале Electronics статью, в которой предсказал: число транзисторов на кристалле будет удваиваться каждые два года. Это предсказание стало известно как «закон Мура» и точно описывало развитие микроэлектроники более 50 лет. В 1968 году вместе с Робертом Нойсом основал Intel. Сегодня в современном процессоре больше 100 миллиардов транзисторов — именно благодаря закону Мура мы держим в кармане смартфон мощнее суперкомпьютеров 90-х годов.',
    achievements: ['Закон Мура (1965)', 'Соучредитель Intel (1968)', 'Технологии CMOS'],
    quote: '«Я никогда не думал, что предсказание сбудется хоть сколько-нибудь точно. Но оно работает уже более полувека».'
  }
];

/* ── ВРЕМЕННАЯ ЛИНЕЙКА ВЫЧИСЛИТЕЛЬНОЙ ТЕХНИКИ ── */
const TIMELINE = [
  { year: '~2400 до н.э.', title: 'Абак (Вавилон)', desc: 'Первое механическое счётное приспособление — деревянная доска с камешками в желобках. Использовался тысячелетиями.' },
  { year: '1642', title: 'Паскалина — Блез Паскаль (19 лет)', desc: 'Первый работающий механический калькулятор. Складывал и вычитал шестизначные числа. Произведено 50 экземпляров.' },
  { year: '1822', title: 'Разностная машина — Чарльз Бэббидж', desc: 'Проект механической машины для расчёта математических таблиц. В 31 год Бэббидж получил финансирование от британского правительства.' },
  { year: '1843', title: 'Первая программа — Ада Лавлейс', desc: 'В 27 лет опубликовала алгоритм вычисления чисел Бернулли для аналитической машины — первую программу в истории.' },
  { year: '1936', title: 'Машина Тьюринга — Алан Тьюринг (24 года)', desc: 'Теоретическая модель универсального вычислителя. Фундамент всей теории вычислимости.' },
  { year: '1941', title: 'Z3 — Конрад Цузе (31 год)', desc: 'Первый в мире работающий программируемый компьютер. Двоичная система, 64 слова памяти, операции с плавающей запятой.' },
  { year: '1945', title: 'Архитектура фон Неймана (41 год)', desc: 'В работе «Первый набросок отчёта по EDVAC» сформулированы принципы, по которым строятся компьютеры до сих пор.' },
  { year: '1946', title: 'ENIAC — Эккерт и Мокли', desc: 'Первый универсальный электронный компьютер. 27 тонн, 17 468 ламп, 167 м². В 1000 раз быстрее реле.' },
  { year: '1947', title: 'Транзистор — Шокли, Бардин, Браттейн', desc: 'В Bell Labs изобретён биполярный транзистор. Революция в электронике — лампы становятся не нужны.' },
  { year: '1958', title: 'Интегральная схема — Килби', desc: 'Первая микросхема: 5 транзисторов на одной германиевой пластине. В 1959 Нойс предложил кремниевую планарную технологию.' },
  { year: '1969', title: 'ARPANET → интернет', desc: 'Первое соединение между UCLA и Стэнфордом. Первое слово, переданное по сети, было «LO» — связь оборвалась на «LOGIN».' },
  { year: '1971', title: 'Intel 4004 — Хофф, Фаджин (34/30)', desc: 'Первый микропроцессор. 2300 транзисторов, 740 кГц, 4 бита. Размер 3×4 мм. Мощность ENIAC в одной микросхеме.' },
  { year: '1974', title: 'Altair 8800', desc: 'Первый коммерчески успешный персональный компьютер. На базе Intel 8080. С него началась карьера Билла Гейтса.' },
  { year: '1976', title: 'Apple I — Возняк (25), Джобс (20)', desc: 'Первый ПК, продававшийся в собранном виде. 666,66 $. В 1977 — Apple II с цветной графикой.' },
  { year: '1981', title: 'IBM PC', desc: 'Стандарт x86, открытая архитектура, MS-DOS от Microsoft. С него началась эра ПК как массового товара.' },
  { year: '1985', title: 'Microsoft Windows 1.0', desc: 'Графический интерфейс для DOS. Эра WIMP (Window-Icon-Menu-Pointer) на массовых ПК.' },
  { year: '1991', title: 'Linux 0.01 — Линус Торвальдс (21 год)', desc: 'Опубликовано первое ядро Linux. Сегодня — основа интернета, Android, суперкомпьютеров.' },
  { year: '1993', title: 'Pentium — суперскалярная архитектура', desc: 'Intel Pentium: одновременное выполнение двух команд за такт. 3,1 млн транзисторов, 60–66 МГц.' },
  { year: '2003', title: 'AMD Athlon 64 — 64-битная эра ПК', desc: 'Первый x86-процессор с поддержкой 64-битных вычислений (AMD64). Адресное пространство выросло с 4 ГБ до 16 ЭБ.' },
  { year: '2005', title: 'Двухъядерные процессоры', desc: 'Intel Pentium D и AMD Athlon 64 X2 — переход к многоядерности. Гонка частот сменилась гонкой ядер.' },
  { year: '2007', title: 'iPhone — мобильная революция', desc: 'Смартфон со ёмкостным мультитач-экраном. Сегодня в смартфоне больше вычислительной мощности, чем в Cray-1 (1976).' },
  { year: '2017', title: 'AMD Ryzen — возвращение AMD', desc: 'Архитектура Zen. AMD после долгого отставания от Intel снова в гонке. Революция в многопоточности на ПК.' },
  { year: '2020', title: 'Apple M1 — ARM на десктопе', desc: 'Apple переходит со x86 на свой ARM-чип. Поразительная производительность на ватт. ПК-индустрия в шоке.' },
  { year: '2024', title: 'Чипы 2 нм (TSMC, Intel 18A)', desc: 'Транзисторы размером с несколько атомов. Закон Мура в физическом тупике, но GAAFET и chiplets продлевают жизнь.' },
  { year: '2026', title: 'Нейроморфные процессоры', desc: 'NVIDIA Blackwell B200, AMD MI350, Intel Gaudi 4 — чипы для ИИ с десятками миллиардов транзисторов и оптической интерконнектом.' }
];

/* ═══════════════════════════════════════════════════════════
   КОМПОНЕНТЫ ПК · Каталог · Цены DNS, апрель 2026
   ═══════════════════════════════════════════════════════════ */

const COMPONENTS = {
  /* ── ПРОЦЕССОРЫ ── */
  cpu: [
    // Бюджет
    { name: 'Intel Core i3-14100F', price: 11999, spec: '4 ядра / 8 потоков, 3.5–4.7 ГГц, LGA1700, 110W', tier: 'budget', socket: 'LGA1700', source: 'DNS' },
    { name: 'AMD Ryzen 5 7500F', price: 13499, spec: '6 ядер / 12 потоков, 3.7–5.0 ГГц, AM5, 65W', tier: 'budget', socket: 'AM5', source: 'DNS' },
    { name: 'Intel Core i5-14400F', price: 15699, spec: '10 ядер (6P+4E) / 16 потоков, 2.5–4.7 ГГц, LGA1700, 148W', tier: 'budget', socket: 'LGA1700', source: 'DNS' },

    // Средний
    { name: 'AMD Ryzen 5 9600X', price: 18799, spec: '6 ядер / 12 потоков, 3.9–5.4 ГГц, AM5, 65W, Zen 5', tier: 'mid', socket: 'AM5', source: 'DNS' },
    { name: 'Intel Core i5-14600K', price: 22299, spec: '14 ядер (6P+8E) / 20 потоков, 3.5–5.3 ГГц, LGA1700, 181W', tier: 'mid', socket: 'LGA1700', source: 'DNS' },
    { name: 'AMD Ryzen 7 9700X', price: 26299, spec: '8 ядер / 16 потоков, 3.8–5.5 ГГц, AM5, 65W, Zen 5', tier: 'mid', socket: 'AM5', source: 'DNS' },
    { name: 'AMD Ryzen 7 7800X3D', price: 36299, spec: '8 ядер / 16 потоков, 4.2–5.0 ГГц, 96 МБ L3, AM5, 120W', tier: 'mid', socket: 'AM5', source: 'DNS' },

    // Топ
    { name: 'Intel Core i7-14700K', price: 36999, spec: '20 ядер (8P+12E) / 28 потоков, 3.4–5.6 ГГц, LGA1700, 253W', tier: 'high', socket: 'LGA1700', source: 'DNS' },
    { name: 'AMD Ryzen 9 9900X', price: 38499, spec: '12 ядер / 24 потока, 4.4–5.6 ГГц, AM5, 120W, Zen 5', tier: 'high', socket: 'AM5', source: 'DNS' },
    { name: 'AMD Ryzen 9 9950X', price: 46299, spec: '16 ядер / 32 потока, 4.3–5.7 ГГц, AM5, 170W, Zen 5', tier: 'high', socket: 'AM5', source: 'DNS' },
    { name: 'AMD Ryzen 7 9800X3D', price: 53299, spec: '8 ядер / 16 потоков, 4.7–5.2 ГГц, 96 МБ L3, AM5, 120W', tier: 'high', socket: 'AM5', source: 'DNS' },
    { name: 'AMD Ryzen 9 9950X3D', price: 78999, spec: '16 ядер / 32 потока, 4.3–5.7 ГГц, 128 МБ L3, AM5, 170W', tier: 'flagship', socket: 'AM5', source: 'DNS' }
  ],

  /* ── МАТЕРИНСКИЕ ПЛАТЫ ── */
  motherboard: [
    { name: 'ASUS PRIME B760M-A WiFi', price: 14999, spec: 'LGA1700, B760, mATX, DDR5, Wi-Fi 6', tier: 'budget', socket: 'LGA1700', source: 'DNS' },
    { name: 'Gigabyte B650 EAGLE AX', price: 15999, spec: 'AM5, B650, ATX, DDR5, Wi-Fi 6E', tier: 'budget', socket: 'AM5', source: 'DNS' },
    { name: 'MSI MAG B650 TOMAHAWK', price: 19999, spec: 'AM5, B650, ATX, DDR5, USB4', tier: 'mid', socket: 'AM5', source: 'DNS' },
    { name: 'MSI MAG Z790 TOMAHAWK', price: 23999, spec: 'LGA1700, Z790, ATX, DDR5, Wi-Fi 6E, 16+1+1 фаз', tier: 'mid', socket: 'LGA1700', source: 'DNS' },
    { name: 'ASUS ROG STRIX B850-A', price: 28999, spec: 'AM5, B850, ATX, DDR5, Wi-Fi 7, USB4', tier: 'mid', socket: 'AM5', source: 'DNS' },
    { name: 'ASUS ROG STRIX X670E-E', price: 37999, spec: 'AM5, X670E, ATX, DDR5-7600+, Wi-Fi 6E', tier: 'high', socket: 'AM5', source: 'DNS' },
    { name: 'Gigabyte X870E AORUS MASTER', price: 49999, spec: 'AM5, X870E, ATX, DDR5-8000, USB4 x2, Wi-Fi 7', tier: 'high', socket: 'AM5', source: 'DNS' },
    { name: 'ASUS ROG MAXIMUS Z890 HERO', price: 74999, spec: 'LGA1851, Z890, EATX, DDR5-9600, Wi-Fi 7', tier: 'flagship', socket: 'LGA1851', source: 'DNS' }
  ],

  /* ── ОЗУ ── */
  ram: [
    { name: 'Kingston Fury Beast 16ГБ DDR5-5600', price: 4999, spec: '2×8 ГБ, CL36, без RGB', tier: 'budget', source: 'DNS' },
    { name: 'Kingston Fury Beast 32ГБ DDR5-5600', price: 8999, spec: '2×16 ГБ, CL36', tier: 'budget', source: 'DNS' },
    { name: 'Patriot Viper Venom 32ГБ DDR5-6000', price: 9999, spec: '2×16 ГБ, CL30, EXPO', tier: 'mid', source: 'DNS' },
    { name: 'G.Skill Trident Z5 RGB 32ГБ DDR5-6400', price: 13499, spec: '2×16 ГБ, CL32, RGB', tier: 'mid', source: 'DNS' },
    { name: 'Corsair Vengeance 64ГБ DDR5-6000', price: 18999, spec: '2×32 ГБ, CL36, AMD EXPO', tier: 'high', source: 'DNS' },
    { name: 'G.Skill Trident Z5 Royal 64ГБ DDR5-7200', price: 26999, spec: '2×32 ГБ, CL36, RGB, hand-binned', tier: 'high', source: 'DNS' },
    { name: 'Kingston Fury Renegade 96ГБ DDR5-6400', price: 34999, spec: '2×48 ГБ, CL32, для рабочих станций', tier: 'flagship', source: 'DNS' }
  ],

  /* ── ВИДЕОКАРТЫ ── */
  gpu: [
    { name: 'NVIDIA RTX 5050', price: 28999, spec: '8 ГБ GDDR7, PCIe 5.0, 130W, FullHD', tier: 'budget', source: 'DNS' },
    { name: 'AMD Radeon RX 7600', price: 31999, spec: '8 ГБ GDDR6, PCIe 4.0, 165W', tier: 'budget', source: 'DNS' },
    { name: 'NVIDIA RTX 5060', price: 38999, spec: '8 ГБ GDDR7, PCIe 5.0, 145W, DLSS 4', tier: 'mid', source: 'DNS' },
    { name: 'AMD Radeon RX 9060 XT 16ГБ', price: 49999, spec: '16 ГБ GDDR6, PCIe 5.0, 190W', tier: 'mid', source: 'DNS' },
    { name: 'NVIDIA RTX 5060 Ti 16ГБ', price: 54999, spec: '16 ГБ GDDR7, PCIe 5.0, 180W, RT cores 4', tier: 'mid', source: 'DNS' },
    { name: 'NVIDIA RTX 5070', price: 79999, spec: '12 ГБ GDDR7, PCIe 5.0, 250W, DLSS 4', tier: 'high', source: 'DNS' },
    { name: 'AMD Radeon RX 9070 XT', price: 94999, spec: '16 ГБ GDDR6, PCIe 5.0, 304W', tier: 'high', source: 'DNS' },
    { name: 'NVIDIA RTX 5070 Ti', price: 119999, spec: '16 ГБ GDDR7, PCIe 5.0, 300W, 8960 CUDA', tier: 'high', source: 'DNS' },
    { name: 'NVIDIA RTX 5080', price: 159999, spec: '16 ГБ GDDR7, PCIe 5.0, 360W, 10752 CUDA, 4K', tier: 'flagship', source: 'DNS' },
    { name: 'NVIDIA RTX 5090', price: 299999, spec: '32 ГБ GDDR7, PCIe 5.0, 575W, 21760 CUDA, 4K/8K', tier: 'flagship', source: 'DNS' }
  ],

  /* ── НАКОПИТЕЛИ ── */
  storage: [
    { name: 'Kingston NV3 500ГБ', price: 3999, spec: 'NVMe Gen4, 5000/3000 МБ/с, TLC', tier: 'budget', source: 'DNS' },
    { name: 'Samsung 980 EVO 1ТБ', price: 7499, spec: 'NVMe Gen4, 5000/4000 МБ/с', tier: 'budget', source: 'DNS' },
    { name: 'WD Black SN770 1ТБ', price: 8999, spec: 'NVMe Gen4, 5150/4900 МБ/с, без DRAM', tier: 'budget', source: 'DNS' },
    { name: 'Samsung 990 PRO 1ТБ', price: 11999, spec: 'NVMe Gen4, 7450/6900 МБ/с, DRAM', tier: 'mid', source: 'DNS' },
    { name: 'WD Black SN850X 2ТБ', price: 17999, spec: 'NVMe Gen4, 7300/6600 МБ/с, DRAM', tier: 'mid', source: 'DNS' },
    { name: 'Samsung 990 PRO 2ТБ', price: 21999, spec: 'NVMe Gen4, 7450/6900 МБ/с, DRAM', tier: 'mid', source: 'DNS' },
    { name: 'Crucial T705 2ТБ', price: 28999, spec: 'NVMe Gen5, 14500/12700 МБ/с, флагман', tier: 'high', source: 'DNS' },
    { name: 'Samsung 9100 PRO 4ТБ', price: 49999, spec: 'NVMe Gen5, 14800/13400 МБ/с', tier: 'flagship', source: 'DNS' },
    { name: 'Seagate Barracuda 2ТБ HDD', price: 5499, spec: 'SATA, 7200 об/мин, 256 МБ кэш', tier: 'budget', source: 'DNS' },
    { name: 'Toshiba MG09 18ТБ Enterprise', price: 39999, spec: 'SATA HDD 7200 об/мин, гелий', tier: 'high', source: 'DNS' }
  ],

  /* ── БЛОКИ ПИТАНИЯ ── */
  psu: [
    { name: 'DeepCool PF600 600W', price: 4999, spec: '80+ Bronze, частично модульный', tier: 'budget', wattage: 600, source: 'DNS' },
    { name: 'Chieftec Photon 750W', price: 6999, spec: '80+ Gold, ATX 3.0, 12VHPWR', tier: 'budget', wattage: 750, source: 'DNS' },
    { name: 'be quiet! Pure Power 12 M 750W', price: 8999, spec: '80+ Gold, модульный, ATX 3.0', tier: 'mid', wattage: 750, source: 'DNS' },
    { name: 'Corsair RM750e 750W', price: 9999, spec: '80+ Gold, полностью модульный, тихий', tier: 'mid', wattage: 750, source: 'DNS' },
    { name: 'Corsair RM850x 850W', price: 13999, spec: '80+ Gold, ATX 3.1, 12V-2x6', tier: 'mid', wattage: 850, source: 'DNS' },
    { name: 'Corsair RM1000x 1000W', price: 18999, spec: '80+ Gold, ATX 3.1, для RTX 5080', tier: 'high', wattage: 1000, source: 'DNS' },
    { name: 'Seasonic Vertex GX-1200', price: 23999, spec: '80+ Gold, 1200W, ATX 3.1', tier: 'high', wattage: 1200, source: 'DNS' },
    { name: 'Seasonic Prime TX-1300', price: 32999, spec: '80+ Titanium, 1300W, для RTX 5090', tier: 'flagship', wattage: 1300, source: 'DNS' }
  ],

  /* ── КУЛЕРЫ ── */
  cooler: [
    { name: 'DeepCool AK400', price: 2499, spec: 'Башня 120 мм, до 220W TDP', tier: 'budget', source: 'DNS' },
    { name: 'ID-Cooling SE-224-XTS', price: 2999, spec: '120 мм, 4 теплотрубки, до 180W', tier: 'budget', source: 'DNS' },
    { name: 'DeepCool AK620', price: 4999, spec: 'Двойная башня, 2×120 мм, до 260W', tier: 'mid', source: 'DNS' },
    { name: 'Arctic Liquid Freezer III 240', price: 7999, spec: 'AIO 240 мм, поддержка LGA1700/AM5', tier: 'mid', source: 'DNS' },
    { name: 'Noctua NH-D15 chromax', price: 11999, spec: 'Двойная башня, 2×140 мм, NF-A15', tier: 'high', source: 'DNS' },
    { name: 'NZXT Kraken X63 RGB', price: 14999, spec: 'AIO 280 мм, LCD, ARGB', tier: 'high', source: 'DNS' },
    { name: 'Corsair iCUE H170i ELITE LCD', price: 24999, spec: 'AIO 420 мм, IPS экран, для i9/Ryzen 9', tier: 'flagship', source: 'DNS' }
  ],

  /* ── КОРПУСА ── */
  case: [
    { name: 'DeepCool Matrexx 40', price: 2999, spec: 'mATX, 1×120 mm, прозрачное стекло', tier: 'budget', source: 'DNS' },
    { name: 'Zalman Z1 Iceberg White', price: 4999, spec: 'ATX, mesh-front, 4×120 mm в комплекте', tier: 'budget', source: 'DNS' },
    { name: 'be quiet! Pure Base 500DX', price: 8999, spec: 'ATX, ARGB, 3 вентилятора, тихий', tier: 'mid', source: 'DNS' },
    { name: 'Lian Li Lancool 216 RGB', price: 11499, spec: 'ATX, 3×160 mm, mesh-фронт, USB-C', tier: 'mid', source: 'DNS' },
    { name: 'Fractal Design North', price: 15999, spec: 'ATX, дерево/mesh, дизайнерский', tier: 'mid', source: 'DNS' },
    { name: 'Corsair iCUE 5000T RGB', price: 21999, spec: 'ATX, 3×120 mm RGB, темп. стекло', tier: 'high', source: 'DNS' },
    { name: 'Lian Li O11 Dynamic Evo XL', price: 26999, spec: 'E-ATX, dual-chamber, 2 стекла', tier: 'high', source: 'DNS' },
    { name: 'HYTE Y70 Touch Infinite', price: 39999, spec: 'ATX, 14.1" touchscreen, ARGB', tier: 'flagship', source: 'DNS' }
  ]
};

/* ═══════════════════════════════════════════════════════════
   ГОТОВЫЕ СБОРКИ — для разных задач
   ═══════════════════════════════════════════════════════════ */

const PREBUILDS = [
  {
    id: 'office',
    name: 'Офис / Учёба',
    icon: '📚',
    tag: 'Базовая',
    color: '#06d6a0',
    desc: 'Сборка для работы в офисных программах, учёбы, веб-сёрфинга, видеоконференций. Минимальное энергопотребление, бесшумная работа, надёжность 24/7.',
    components: {
      cpu: 'Intel Core i3-14100F',
      motherboard: 'ASUS PRIME B760M-A WiFi',
      ram: 'Kingston Fury Beast 16ГБ DDR5-5600',
      gpu: 'NVIDIA RTX 5050',
      storage: 'Samsung 980 EVO 1ТБ',
      psu: 'DeepCool PF600 600W',
      cooler: 'DeepCool AK400',
      case: 'Zalman Z1 Iceberg White'
    },
    perf: { tasks: 'Word, Excel, Zoom', games: 'CS2, Dota 2 на низких', power: '~200 Вт пик', warranty: '3 года' }
  },
  {
    id: 'student-dev',
    name: 'Студент-разработчик',
    icon: '💻',
    tag: 'Универсальная',
    color: '#3b82f6',
    desc: 'Идеальный баланс для программирования, виртуальных машин, работы с базами данных, лёгкого гейминга. Хватит на 5+ лет учёбы и работы.',
    components: {
      cpu: 'AMD Ryzen 5 9600X',
      motherboard: 'Gigabyte B650 EAGLE AX',
      ram: 'Patriot Viper Venom 32ГБ DDR5-6000',
      gpu: 'NVIDIA RTX 5060',
      storage: 'Samsung 990 PRO 1ТБ',
      psu: 'be quiet! Pure Power 12 M 750W',
      cooler: 'DeepCool AK620',
      case: 'Lian Li Lancool 216 RGB'
    },
    perf: { tasks: 'IDE, Docker, VM', games: '1080p Ultra 60+ FPS', power: '~350 Вт пик', warranty: '3 года' }
  },
  {
    id: 'gaming-mid',
    name: 'Игровой 1440p',
    icon: '🎮',
    tag: 'Игровая',
    color: '#a855f7',
    desc: 'Оптимальная игровая сборка 2026 года для разрешения 1440p в максимальных настройках с 100+ FPS в большинстве игр. С трассировкой лучей и DLSS 4.',
    components: {
      cpu: 'AMD Ryzen 7 7800X3D',
      motherboard: 'MSI MAG B650 TOMAHAWK',
      ram: 'G.Skill Trident Z5 RGB 32ГБ DDR5-6400',
      gpu: 'NVIDIA RTX 5070 Ti',
      storage: 'Samsung 990 PRO 2ТБ',
      psu: 'Corsair RM850x 850W',
      cooler: 'Arctic Liquid Freezer III 240',
      case: 'Corsair iCUE 5000T RGB'
    },
    perf: { tasks: 'Stream + игра', games: '1440p Ultra 144 FPS', power: '~520 Вт пик', warranty: '3 года' }
  },
  {
    id: 'gaming-4k',
    name: 'Игровой 4K Ultra',
    icon: '🚀',
    tag: 'Топ-игровая',
    color: '#ec4899',
    desc: 'Бескомпромиссная сборка для 4K-гейминга в максимальных настройках с трассировкой лучей. Способна тянуть будущие игры ещё годами.',
    components: {
      cpu: 'AMD Ryzen 7 9800X3D',
      motherboard: 'ASUS ROG STRIX X670E-E',
      ram: 'G.Skill Trident Z5 Royal 64ГБ DDR5-7200',
      gpu: 'NVIDIA RTX 5080',
      storage: 'Crucial T705 2ТБ',
      psu: 'Corsair RM1000x 1000W',
      cooler: 'NZXT Kraken X63 RGB',
      case: 'Lian Li O11 Dynamic Evo XL'
    },
    perf: { tasks: 'Стрим 4K HDR', games: '4K Ultra RT 120 FPS', power: '~720 Вт пик', warranty: '3 года' }
  },
  {
    id: 'workstation-design',
    name: 'Рабочая станция (3D / видео)',
    icon: '🎨',
    tag: 'Творческая',
    color: '#f59e0b',
    desc: 'Для 3D-моделирования (Blender, 3ds Max), видеомонтажа в DaVinci Resolve и Premiere Pro 4K, работы с RAW в Photoshop, рендеринга на CUDA.',
    components: {
      cpu: 'AMD Ryzen 9 9950X',
      motherboard: 'Gigabyte X870E AORUS MASTER',
      ram: 'Kingston Fury Renegade 96ГБ DDR5-6400',
      gpu: 'NVIDIA RTX 5070 Ti',
      storage: 'Samsung 990 PRO 2ТБ',
      psu: 'Corsair RM1000x 1000W',
      cooler: 'Noctua NH-D15 chromax',
      case: 'Fractal Design North'
    },
    perf: { tasks: '3D рендер CUDA', games: 'не основная цель', power: '~580 Вт пик', warranty: '3 года' }
  },
  {
    id: 'ai-ml',
    name: 'ИИ / Машинное обучение',
    icon: '🤖',
    tag: 'AI/ML',
    color: '#8b5cf6',
    desc: 'Локальное обучение нейросетей, работа с LLM (Ollama, llama.cpp), генерация изображений Stable Diffusion. Максимум VRAM, мощный GPU.',
    components: {
      cpu: 'AMD Ryzen 9 9950X',
      motherboard: 'Gigabyte X870E AORUS MASTER',
      ram: 'Corsair Vengeance 64ГБ DDR5-6000',
      gpu: 'NVIDIA RTX 5090',
      storage: 'Samsung 9100 PRO 4ТБ',
      psu: 'Seasonic Prime TX-1300',
      cooler: 'Corsair iCUE H170i ELITE LCD',
      case: 'HYTE Y70 Touch Infinite'
    },
    perf: { tasks: 'LLM 70B локально', games: '4K 240 FPS', power: '~1000 Вт пик', warranty: '3 года' }
  },
  {
    id: 'streaming',
    name: 'Стримерская',
    icon: '🎥',
    tag: 'Контент',
    color: '#ef4444',
    desc: 'Для стриминга на Twitch / YouTube в 1080p60 / 1440p60 параллельно с игрой. Много ядер для энкодинга, AV1 на GPU, низкие задержки.',
    components: {
      cpu: 'Intel Core i7-14700K',
      motherboard: 'MSI MAG Z790 TOMAHAWK',
      ram: 'Corsair Vengeance 64ГБ DDR5-6000',
      gpu: 'NVIDIA RTX 5070 Ti',
      storage: 'WD Black SN850X 2ТБ',
      psu: 'Corsair RM1000x 1000W',
      cooler: 'NZXT Kraken X63 RGB',
      case: 'Corsair iCUE 5000T RGB'
    },
    perf: { tasks: 'OBS + игра', games: '1440p 144 FPS', power: '~620 Вт пик', warranty: '3 года' }
  },
  {
    id: 'flagship',
    name: 'Бескомпромиссный флагман',
    icon: '👑',
    tag: 'Флагман',
    color: '#fbbf24',
    desc: 'Топ-сборка 2026 года без компромиссов. Лучшие компоненты в каждой категории. Не имеет смысла прямо сейчас, но впечатляет.',
    components: {
      cpu: 'AMD Ryzen 9 9950X3D',
      motherboard: 'ASUS ROG MAXIMUS Z890 HERO',
      ram: 'Kingston Fury Renegade 96ГБ DDR5-6400',
      gpu: 'NVIDIA RTX 5090',
      storage: 'Samsung 9100 PRO 4ТБ',
      psu: 'Seasonic Prime TX-1300',
      cooler: 'Corsair iCUE H170i ELITE LCD',
      case: 'HYTE Y70 Touch Infinite'
    },
    perf: { tasks: 'Что угодно', games: '4K 240 FPS RT', power: '~1100 Вт пик', warranty: '3 года' }
  }
];

/* ═══════════════════════════════════════════════════════════
   ШАГИ СБОРКИ ПК — для интерактивного гайда
   ═══════════════════════════════════════════════════════════ */

const BUILD_STEPS = [
  { key: 'psu', label: 'Блок питания', svg: 'cs-psu', cn: 'cn-psu',
    desc: 'БП устанавливается первым в нижнюю часть корпуса. Он питает всю систему через кабели 24-pin ATX, 8-pin CPU и PCIe 12VHPWR. Закрепите 4 винтами с задней панели.',
    items: COMPONENTS.psu },
  { key: 'motherboard', label: 'Материнская плата', svg: 'cs-mb', cn: 'cn-mb',
    desc: 'Плата крепится к стойкам корпуса 9 винтами. Перед установкой положите её на коробку и установите CPU, RAM, M.2-накопитель — это удобнее. Совместите I/O-щиток.',
    items: COMPONENTS.motherboard,
    after: () => ['cs-cpu','cs-ram','cs-gpu','cs-storage'].forEach(id => { const el = document.getElementById(id); if(el) el.style.display=''; }) },
  { key: 'cpu', label: 'Процессор (CPU)', svg: 'cs-cpu', cn: 'cn-cpu',
    desc: 'Аккуратно поднимите рычаг сокета. Совместите метку-треугольник на CPU с углом сокета. Опустите процессор без давления — он должен лечь сам. Закройте рамку рычагом. Не касайтесь контактов!',
    items: COMPONENTS.cpu,
    after: () => { const el = document.getElementById('cs-cooler'); if(el) el.style.display=''; } },
  { key: 'cooler', label: 'Система охлаждения', svg: 'cs-cooler', cn: 'cn-cooler',
    desc: 'Нанесите термопасту: одна капля размером с горошину по центру CPU. Установите кулер, равномерно затягивая 4 винта крест-накрест. Подключите вентилятор к разъёму CPU_FAN на плате.',
    items: COMPONENTS.cooler,
    after: () => { const el = document.getElementById('cs-cpu'); if(el) el.style.display='none'; } },
  { key: 'ram', label: 'Оперативная память', svg: 'cs-ram', cn: 'cn-ram',
    desc: 'Откройте защёлки слотов DIMM. Совместите вырез на планке с ключом в слоте. Нажмите равномерно с двух сторон до щелчка. Для двухканального режима используйте слоты A2 и B2 (обычно 2 и 4).',
    items: COMPONENTS.ram },
  { key: 'gpu', label: 'Видеокарта (GPU)', svg: 'cs-gpu', cn: 'cn-gpu',
    desc: 'Снимите 2-3 заглушки PCI с задней стенки корпуса. Откройте защёлку на верхнем слоте PCIe x16. Вставьте GPU до щелчка. Закрепите винтами. Подключите 8-pin или 12VHPWR от БП.',
    items: COMPONENTS.gpu },
  { key: 'storage', label: 'Накопитель', svg: 'cs-storage', cn: 'cn-storage',
    desc: 'M.2 NVMe SSD: вставьте под углом 30° в разъём M.2 на плате, опустите и зафиксируйте винтиком. SATA SSD/HDD: установите в отсек 2.5"/3.5", подключите кабель данных SATA и питание SATA от БП.',
    items: COMPONENTS.storage },
  { key: 'cables', label: 'Финальное подключение', svg: null, cn: null,
    desc: 'Проверьте всё: 24-pin ATX → плата, 8-pin CPU EPS → плата, 6/8-pin или 12VHPWR → GPU, SATA → накопители. Подключите фронт-панель (Power, Reset, USB, Audio). Уложите кабели за задней стенкой.',
    items: [{ name: 'Подключить и протянуть кабели', price: 0, spec: 'Контроль соединений: ATX, EPS, PCIe, SATA, фронт-панель' }] }
];

/* ═══════════════════════════════════════════════════════════
   ТЕСТЫ — расширенная база (40+ вопросов)
   ═══════════════════════════════════════════════════════════ */

const QUIZ_DATA = {
  basics: [
    { q: 'Кто впервые сформулировал принцип хранимой программы (ставшую основой архитектуры современного компьютера)?',
      o: ['Алан Тьюринг', 'Джон фон Нейман', 'Чарльз Бэббидж', 'Конрад Цузе'], a: 1,
      e: 'Джон фон Нейман в 1945 году в работе «Первый набросок отчёта по EDVAC» сформулировал принцип хранимой в памяти программы — данные и команды находятся в одной памяти.' },
    { q: 'Какой принцип НЕ относится к архитектуре фон Неймана?',
      o: ['Двоичное кодирование', 'Хранимая программа', 'Раздельная память для команд и данных', 'Последовательное выполнение'], a: 2,
      e: 'Раздельная память для команд и данных — это принцип Гарвардской архитектуры. Фон Нейман предложил единую память.' },
    { q: 'Какая элементная база использовалась в I поколении ЭВМ?',
      o: ['Транзисторы', 'Электронные лампы', 'Интегральные схемы', 'Микропроцессоры'], a: 1,
      e: 'I поколение (1946–1958): электронные лампы. ENIAC содержал 17 468 ламп. II поколение — транзисторы, III — ИС, IV — микропроцессоры.' },
    { q: 'Что утверждает закон Мура?',
      o: ['Частота удваивается каждые 6 месяцев', 'Производительность растёт линейно', 'Число транзисторов на кристалле удваивается ~каждые 2 года', 'Цена удваивается каждые 5 лет'], a: 2,
      e: 'Закон Мура (1965): число транзисторов удваивается ~каждые 2 года при сохранении стоимости. Работал более 50 лет.' },
    { q: 'Когда был выпущен первый микропроцессор Intel 4004?',
      o: ['1965', '1971', '1975', '1981'], a: 1,
      e: 'Intel 4004 выпущен 15 ноября 1971 года. 2300 транзисторов, 740 кГц, 4 бита. Размер 3×4 мм.' },
    { q: 'Сколько транзисторов содержал Intel 4004?',
      o: ['230', '2 300', '23 000', '230 000'], a: 1,
      e: 'Intel 4004 содержал 2 300 транзисторов. Современный CPU — десятки миллиардов.' },
    { q: 'Что такое «узкое место» (bottleneck) фон-неймановской архитектуры?',
      o: ['Малый объём ОЗУ', 'Шина между CPU и памятью', 'Низкая частота', 'Перегрев'], a: 1,
      e: 'CPU работает быстрее памяти. Шина между ними становится «узким местом» — ради неё придумали кэш-память.' },
    { q: 'Чем Гарвардская архитектура отличается от фон-неймановской?',
      o: ['Использует троичную систему', 'Память команд и данных физически разделены', 'Не имеет регистров', 'Не использует двоичную систему'], a: 1,
      e: 'В Гарвардской — раздельные шины и память для команд и данных. Это позволяет параллельно их извлекать. Используется в DSP, микроконтроллерах, кэшах CPU.' },
    { q: 'Кто создал первый работающий программируемый компьютер Z3?',
      o: ['Конрад Цузе', 'Алан Тьюринг', 'Чарльз Бэббидж', 'Стив Возняк'], a: 0,
      e: 'Конрад Цузе в 1941 году в Берлине. Z3 — двоичный, 64 слова памяти, операции с плавающей запятой, на электромеханических реле.' },
    { q: 'Кто считается первым программистом в истории?',
      o: ['Грейс Хоппер', 'Ада Лавлейс', 'Маргарет Гамильтон', 'Хеди Ламарр'], a: 1,
      e: 'Ада Лавлейс в 1843 году опубликовала алгоритм вычисления чисел Бернулли для аналитической машины Бэббиджа.' }
  ],

  components: [
    { q: 'Какой регистр CPU хранит адрес следующей команды?',
      o: ['ACC (аккумулятор)', 'IR (регистр команды)', 'PC (счётчик команд)', 'SP (указатель стека)'], a: 2,
      e: 'PC (Program Counter) хранит адрес следующей выполняемой команды. После Fetch значение PC увеличивается.' },
    { q: 'Для чего используется регистр IR (Instruction Register)?',
      o: ['Хранит результат', 'Хранит текущую исполняемую команду', 'Хранит адрес стека', 'Хранит флаги'], a: 1,
      e: 'IR хранит текущую команду, полученную из памяти. Декодер CPU извлекает из неё код операции.' },
    { q: 'Какой тип памяти используется для кэша CPU?',
      o: ['DRAM', 'SRAM', 'Flash', 'EEPROM'], a: 1,
      e: 'Кэш — это SRAM (Static RAM): не требует регенерации, работает быстро (~1 нс), но дорогая (6 транзисторов на бит).' },
    { q: 'Какая память требует периодической регенерации?',
      o: ['SRAM', 'DRAM', 'ROM', 'Flash'], a: 1,
      e: 'DRAM (Dynamic RAM) хранит бит на конденсаторе, который теряет заряд. Регенерируется ~каждые 64 мс.' },
    { q: 'Что определяет максимальный объём адресуемой памяти?',
      o: ['Тактовая частота шины', 'Разрядность шины адреса', 'Объём кэша', 'Число регистров'], a: 1,
      e: '32-битная адресная шина → 2³² = 4 ГБ. 64-битная → 2⁶⁴ = 16 эксабайт. На практике 48–52 бита физических.' },
    { q: 'Что такое DMA?',
      o: ['Динамическая адресация памяти', 'Прямой доступ к памяти без участия CPU', 'Метод сжатия', 'Тип кэша'], a: 1,
      e: 'DMA (Direct Memory Access) — устройство (диск, GPU) напрямую обменивается данными с RAM, не нагружая CPU.' },
    { q: 'Какой интерфейс самый быстрый для SSD?',
      o: ['SATA III', 'USB 3.0', 'NVMe (PCIe)', 'IDE'], a: 2,
      e: 'NVMe через PCIe Gen4 даёт до 7 ГБ/с, Gen5 — до 14 ГБ/с. SATA III — потолок 600 МБ/с.' },
    { q: 'Какова типовая задержка обращения к L1-кэшу?',
      o: ['~1 нс', '~10 нс', '~100 нс', '~1 мкс'], a: 0,
      e: 'L1: ~1 нс (3-4 такта). L2: ~5 нс. L3: ~15 нс. RAM: ~100 нс. SSD NVMe: ~20 мкс.' },
    { q: 'Что такое сокет процессора?',
      o: ['Тип кэша', 'Разъём для CPU на материнской плате', 'Сетевой порт', 'Слот для RAM'], a: 1,
      e: 'Сокет — физический разъём для CPU. Современные: LGA1700/1851 (Intel), AM5 (AMD).' },
    { q: 'Какой тип DDR-памяти используется в современных ПК (2026)?',
      o: ['DDR3', 'DDR4', 'DDR5', 'DDR6'], a: 2,
      e: 'DDR5 (с 2021) — стандарт. DDR6 пока в разработке. DDR4 ещё работает на старых платформах.' },
    { q: 'Что такое TDP процессора?',
      o: ['Максимальная частота', 'Тепловыделение в ваттах', 'Объём кэша', 'Число потоков'], a: 1,
      e: 'TDP (Thermal Design Power) — расчётное тепловыделение, которое должна отвести система охлаждения. Например, i9-14900K — 125W базовое, до 253W пиковое.' },
    { q: 'Сколько каналов имеют современные CPU для оперативной памяти?',
      o: ['1', '2 (двухканальный)', '4', '8'], a: 1,
      e: 'Десктопные CPU — 2 канала. Серверные (Threadripper, Xeon) — 4–12 каналов. Двухканальный режим почти удваивает пропускную способность.' }
  ],

  advanced: [
    { q: 'Сколько ступеней в классическом RISC-конвейере?',
      o: ['3', '5 (IF, ID, EX, MEM, WB)', '8', '12'], a: 1,
      e: 'Классический MIPS-конвейер: Instruction Fetch → Instruction Decode → Execute → Memory access → Write Back.' },
    { q: 'Что такое Data Hazard?',
      o: ['Конфликт ресурсов', 'Зависимость по данным между командами', 'Промах кэша', 'Ошибка предсказания'], a: 1,
      e: 'Data Hazard — следующая команда нуждается в результате предыдущей, ещё не записанной. Решается forwarding или stall.' },
    { q: 'Какая стратегия замещения вытесняет давно неиспользуемую строку кэша?',
      o: ['FIFO', 'LRU (Least Recently Used)', 'Random', 'LFU'], a: 1,
      e: 'LRU вытесняет ту строку, к которой не обращались дольше всего. Самая популярная стратегия.' },
    { q: 'Принцип временной локальности — это:',
      o: ['Данные хранятся рядом', 'Если обратились к адресу — скоро обратятся снова', 'Кэш работает быстро', 'Предсказание переходов'], a: 1,
      e: 'Временная (temporal) локальность: цикл for(i=0;i<n;i++) обращается к i много раз — оно остаётся в кэше.' },
    { q: 'Принцип пространственной локальности — это:',
      o: ['Данные рядом по адресу — скорее всего понадобятся', 'Данные в одном файле', 'Данные одного процесса', 'Данные одного пользователя'], a: 0,
      e: 'Пространственная (spatial) локальность: после array[5] вероятно нужен array[6]. Поэтому кэш загружает блоками (cache line) по 64 байта.' },
    { q: 'В RISC-архитектуре с памятью работают:',
      o: ['Любые команды', 'Только MOV', 'Только LOAD/STORE', 'Только команды флагов'], a: 2,
      e: 'RISC использует Load/Store архитектуру: только эти 2 команды обращаются к памяти. Все остальные — над регистрами.' },
    { q: 'Что такое Cache Miss?',
      o: ['Кэш переполнен', 'Запрошенных данных нет в кэше', 'Кэш сломан', 'Hazard в конвейере'], a: 1,
      e: 'Cache Miss — данные нужно загружать из RAM (~100 нс). Cache Hit — есть в кэше (~1 нс). Hit Rate современных CPU >95%.' },
    { q: 'Что делает Branch Predictor (предсказатель переходов)?',
      o: ['Сжимает команды', 'Угадывает, куда пойдёт условный переход', 'Распределяет команды по ядрам', 'Уменьшает TDP'], a: 1,
      e: 'Угадывает результат условного перехода ещё до его вычисления, чтобы конвейер не простаивал. Точность современных предсказателей >95%.' },
    { q: 'Чем отличается CISC от RISC?',
      o: ['CISC дешевле', 'CISC имеет много сложных команд, RISC — мало простых', 'RISC устаревший', 'CISC только в серверах'], a: 1,
      e: 'CISC (x86): сотни сложных команд. RISC (ARM, RISC-V): десятки простых. Современные x86 внутри переводят CISC в RISC-микрокоманды.' },
    { q: 'Что такое суперскалярная архитектура?',
      o: ['Очень быстрый процессор', 'Возможность выполнять несколько команд одновременно', 'Многоядерность', 'Кэш L4'], a: 1,
      e: 'Суперскаляр запускает несколько команд за такт по разным исполнительным блокам. Pentium (1993) был первым x86-суперскаляром.' },
    { q: 'Что такое Hyper-Threading / SMT?',
      o: ['Удвоение частоты', 'Один физический поток логически выглядит как два', 'Кэш только для одного потока', 'Способ разгона'], a: 1,
      e: 'SMT (Simultaneous Multi-Threading) или Hyper-Threading у Intel: на одном ядре работают 2 логических потока, заполняя простаивающие блоки конвейера.' },
    { q: 'Что такое out-of-order execution?',
      o: ['Команды выполняются в порядке поступления', 'Команды переупорядочиваются для эффективности', 'Параллельное выполнение', 'Спекулятивное исполнение'], a: 1,
      e: 'CPU реорганизует команды (если нет зависимостей) для лучшей загрузки конвейера. Все современные desktop-CPU — out-of-order.' }
  ],

  history: [
    { q: 'Сколько лет было Аде Лавлейс, когда она написала первую в истории программу?',
      o: ['18', '23', '27', '34'], a: 2,
      e: 'Аде было 27 лет в 1843 году, когда она опубликовала «Примечания» с алгоритмом вычисления чисел Бернулли.' },
    { q: 'Сколько лет было Биллу Гейтсу при основании Microsoft?',
      o: ['16', '19', '24', '28'], a: 1,
      e: 'Биллу Гейтсу было 19 лет в 1975 году, когда он вместе с Полом Алленом основал Microsoft.' },
    { q: 'Сколько весил ENIAC (1946)?',
      o: ['2,7 тонны', '27 тонн', '270 тонн', '2700 кг'], a: 1,
      e: 'ENIAC весил 27 тонн, занимал 167 м², потреблял 150 кВт и содержал 17 468 электронных ламп.' },
    { q: 'Сколько лет было Стиву Возняку при создании Apple I?',
      o: ['18', '22', '25', '30'], a: 2,
      e: 'Стиву Возняку было 25 лет, Стиву Джобсу — 20, когда они в 1976 году основали Apple Computer.' },
    { q: 'Кто был руководителем группы по взлому «Энигмы» в Блетчли-парке?',
      o: ['Алан Тьюринг', 'Уинстон Черчилль', 'Джон фон Нейман', 'Норберт Винер'], a: 0,
      e: 'Алан Тьюринг возглавил «Хижину 8» в Блетчли-парке. Их работа сократила Вторую мировую войну на 2-4 года.' },
    { q: 'Сколько лет было Линусу Торвальдсу при создании Linux?',
      o: ['17', '21', '25', '30'], a: 1,
      e: 'Линусу Торвальдсу было 21 год в 1991 году, когда он, будучи студентом, опубликовал первое ядро Linux.' },
    { q: 'Что было первым словом, переданным по ARPANET?',
      o: ['HELLO', 'LO (планировалось LOGIN)', 'TEST', 'HI'], a: 1,
      e: '29 октября 1969 года передавалось «LOGIN», но связь оборвалась после «LO». Это и стало первым «словом» интернета.' },
    { q: 'Кто основал Intel в 1968 году?',
      o: ['Тед Хофф и Федерико Фаджин', 'Роберт Нойс и Гордон Мур', 'Джек Килби и Уильям Шокли', 'Стив Возняк и Стив Джобс'], a: 1,
      e: 'Роберт Нойс (соизобретатель ИС) и Гордон Мур (закон Мура) основали Intel в 1968 году. Их прозвище — Intel = «Integrated Electronics».' }
  ],

  prebuilds: [
    { q: 'Какой процессор лучше всего подходит для игр в 2026 году по соотношению цена/производительность?',
      o: ['AMD Ryzen 7 9800X3D', 'Intel Core i9-14900K', 'Intel Core i3-14100F', 'AMD Ryzen 5 7500F'], a: 0,
      e: '9800X3D с 96 МБ 3D V-Cache — текущий «король» игр благодаря огромному L3-кэшу. В играх часто опережает 14900K при меньшем TDP.' },
    { q: 'Какой минимальный блок питания нужен для системы с RTX 5090?',
      o: ['650W', '750W', '850W', '1000W+'], a: 3,
      e: 'RTX 5090 потребляет 575W TDP, плюс CPU и периферия. NVIDIA рекомендует БП от 1000W. Лучше 1200-1300W с запасом и стандарт ATX 3.1.' },
    { q: 'Сколько ОЗУ нужно для современной игровой сборки в 2026?',
      o: ['8 ГБ', '16 ГБ', '32 ГБ', '128 ГБ'], a: 2,
      e: '32 ГБ DDR5 — оптимум для игр и фоновых задач (стрим, Discord). 16 ГБ уже впритык для AAA-игр. 64 ГБ — для рабочих станций.' },
    { q: 'Что такое стандарт 80+ Gold для блока питания?',
      o: ['Цвет золотистый', 'КПД ≥ 87% при типичной нагрузке', 'Только золотые контакты', 'Гарантия 80 лет'], a: 1,
      e: '80 PLUS Gold — сертификат КПД БП: 87% при 20%, 90% при 50%, 87% при 100% нагрузке. Bronze — ~85%, Titanium — ~94%.' },
    { q: 'Какой сокет у современных AMD Ryzen 9000?',
      o: ['AM4', 'AM5', 'LGA1700', 'sTRX4'], a: 1,
      e: 'Ryzen 7000/8000/9000 — сокет AM5 (с 2022). LGA1700 — у Intel 12-14 поколений. AMD планирует поддержку AM5 до 2027+.' },
    { q: 'Что такое 12VHPWR (12V-2x6) разъём?',
      o: ['Старый стандарт', 'Новый разъём питания GPU до 600W', 'USB-C', 'Разъём для процессора'], a: 1,
      e: '12VHPWR (теперь 12V-2x6) — новый стандарт ATX 3.0/3.1 для питания GPU до 600W одним разъёмом. Используется в RTX 40/50.' }
  ]
};

/* ═══════════════════════════════════════════════════════════
   ГЛОССАРИЙ
   ═══════════════════════════════════════════════════════════ */

const GLOSSARY = [
  { t: 'ALU (АЛУ)', d: 'Arithmetic Logic Unit — арифметико-логическое устройство. Часть процессора, выполняющая арифметические (+,−,×,÷) и логические (AND, OR, NOT, XOR) операции над целыми числами и битами.' },
  { t: 'CPU', d: 'Central Processing Unit — центральный процессор, «мозг» компьютера. Состоит из АЛУ, УУ, регистров и кэша. Выполняет команды программ.' },
  { t: 'GPU', d: 'Graphics Processing Unit — графический процессор. Содержит тысячи простых ядер для параллельной обработки графики, видео, нейросетей.' },
  { t: 'RAM (ОЗУ)', d: 'Random Access Memory — оперативная память. Энергозависимая (теряется при выключении), быстрый доступ ~100 нс. Хранит работающие программы и данные.' },
  { t: 'ROM (ПЗУ)', d: 'Read Only Memory — постоянное запоминающее устройство. Хранит BIOS/UEFI и микропрограммы. Не теряется при выключении.' },
  { t: 'Кэш (Cache)', d: 'Сверхбыстрая память внутри CPU между процессором и RAM. L1 (32-128 КБ, ~1 нс), L2 (256 КБ-2 МБ, ~5 нс), L3 (8-128 МБ, ~15 нс).' },
  { t: 'Регистр', d: 'Сверхбыстрая ячейка памяти внутри ядра CPU. Размер 1 слово (32/64 бит). Доступ за 1 такт. Примеры: PC, IR, ACC, RAX-RDX в x86-64.' },
  { t: 'Шина (Bus)', d: 'Совокупность проводников для передачи сигналов: шина данных (передаёт информацию), адреса (указывает ячейку), управления (read/write/IRQ).' },
  { t: 'PCIe', d: 'Peripheral Component Interconnect Express — скоростная шина для GPU, SSD, сетевых карт. Gen4: 2 ГБ/с/линия, Gen5: 4 ГБ/с/линия. x16 GPU = 32-64 ГБ/с.' },
  { t: 'DDR (DDR4/DDR5)', d: 'Double Data Rate — стандарт оперативной памяти. Передаёт данные на обоих фронтах сигнала. DDR5 (2021): 4800-8000+ МТ/с, до 51 ГБ/с.' },
  { t: 'NVMe', d: 'Non-Volatile Memory Express — протокол для SSD по PCIe. Скорость до 14 ГБ/с (Gen5), задержка ~20 мкс. Заменил устаревший AHCI/SATA.' },
  { t: 'SATA', d: 'Serial ATA — интерфейс для HDD/SSD. SATA III: 6 Гбит/с (~600 МБ/с). Морально устарел для SSD, но ещё используется для HDD и бюджетных дисков.' },
  { t: 'BIOS / UEFI', d: 'Basic Input/Output System / Unified Extensible Firmware Interface. Прошивка, инициализирующая железо при включении и загружающая ОС. UEFI заменил BIOS в 2010-х.' },
  { t: 'Pipeline (Конвейер)', d: 'Параллельное выполнение разных стадий нескольких команд. Классический RISC: IF→ID→EX→MEM→WB. Идеально 1 команда за такт.' },
  { t: 'Hazard (Хазард)', d: 'Конфликт в конвейере: Data (зависимость по данным), Control (переход), Structural (нехватка ресурсов). Решаются forwarding, branch prediction, удвоением блоков.' },
  { t: 'DMA', d: 'Direct Memory Access — прямой доступ устройств (диск, GPU, сетевая карта) к ОЗУ без участия CPU. Освобождает процессор для других задач.' },
  { t: 'IRQ', d: 'Interrupt Request — запрос на прерывание. Сигнал от устройства к CPU: «обработай меня». CPU сохраняет состояние, вызывает обработчик и возвращается.' },
  { t: 'CISC', d: 'Complex Instruction Set Computer — сложный набор команд. Сотни команд разной длины. Пример: x86-64 (Intel, AMD). Внутри современные x86 переводят CISC в RISC-микрооперации.' },
  { t: 'RISC', d: 'Reduced Instruction Set Computer — сокращённый набор команд. Десятки простых команд фиксированной длины. Примеры: ARM, RISC-V, MIPS.' },
  { t: 'ARM', d: 'Advanced RISC Machines — архитектура процессоров, доминирующая в мобильных устройствах и набирающая обороты на десктопе (Apple M1-M5).' },
  { t: 'x86-64 (AMD64)', d: '64-битное расширение архитектуры x86. Разработано AMD в 2000 году (Athlon 64). Регистры RAX-R15 (64 бит), 16 эксабайт виртуальной памяти.' },
  { t: 'SSD', d: 'Solid State Drive — твердотельный накопитель на NAND-памяти. Без движущихся частей. Скорость SATA SSD ~550 МБ/с, NVMe — 7-14 ГБ/с.' },
  { t: 'HDD', d: 'Hard Disk Drive — жёсткий диск с магнитными пластинами. Скорость 100-200 МБ/с, задержка 5-10 мс. Дёшев на ёмкость (₽/ТБ), но медленный.' },
  { t: 'TDP', d: 'Thermal Design Power — расчётная тепловая мощность CPU/GPU в ваттах. Определяет требования к системе охлаждения. Современные desktop CPU: 65-253 W.' },
  { t: 'Сокет', d: 'Разъём для CPU на материнской плате. Текущие: AM5 (AMD Ryzen 7000+), LGA1700 (Intel 12-14), LGA1851 (Intel Core Ultra).' },
  { t: 'Чипсет', d: 'Микросхема на материнской плате, обеспечивающая связь CPU с периферией: USB, SATA, PCIe-устройствами. Примеры: Z890, B650, X870E.' },
  { t: 'PSU (БП)', d: 'Power Supply Unit — блок питания. Преобразует переменный ток (220V) в постоянный (12V/5V/3.3V) для компонентов. Сертификации: 80+ Bronze/Gold/Platinum/Titanium.' },
  { t: 'Branch Prediction', d: 'Предсказание условных переходов. Современные предсказатели угадывают с точностью >95%, что позволяет конвейеру не простаивать при ветвлениях.' },
  { t: 'Out-of-Order (OoO)', d: 'Внеочередное исполнение. CPU переупорядочивает команды (если нет зависимостей) для максимальной загрузки конвейера. Все современные desktop-CPU — OoO.' },
  { t: 'SMT / Hyper-Threading', d: 'Simultaneous Multi-Threading. Один физический поток исполняет 2 логических за счёт заполнения простоев. У Intel называется Hyper-Threading.' },
  { t: 'Кэш-линия', d: 'Минимальный блок данных, копируемый между уровнями кэша и RAM. Обычно 64 байта. Поэтому соседние массивы быстрее последовательных обращений.' },
  { t: 'Закон Мура', d: 'Эмпирический закон: число транзисторов на чипе удваивается ~каждые 2 года. Сформулирован Гордоном Муром (Intel) в 1965 году.' },
  { t: 'Архитектура фон Неймана', d: 'Принципы построения компьютера, сформулированные в 1945 году: 1) двоичная система, 2) хранимая программа, 3) адресность, 4) последовательность, 5) однородная память.' },
  { t: 'Гарвардская архитектура', d: 'Альтернатива фон-неймановской: память команд и данных физически разделены и имеют разные шины. Используется в DSP, микроконтроллерах, кэшах CPU.' },
  { t: 'Машина Тьюринга', d: 'Теоретическая модель универсального вычислителя (Тьюринг, 1936). Состоит из бесконечной ленты, головки и таблицы переходов. Доказывает, что вычислимо.' },
  { t: 'Транзистор', d: 'Полупроводниковый прибор для усиления и переключения сигналов. Изобретён в Bell Labs в 1947 (Шокли, Бардин, Браттейн). Современный CPU — десятки миллиардов.' },
  { t: 'Интегральная схема (ИС)', d: 'Множество транзисторов на одном кристалле кремния. Изобретена Килби (TI, 1958) и Нойсом (Fairchild, 1959). Основа современной электроники.' },
  { t: 'Микропроцессор', d: 'CPU на одном чипе. Первый — Intel 4004 (1971): 2300 транзисторов, 740 кГц, 4 бита. Современные — десятки миллиардов транзисторов, 5+ ГГц, 16+ ядер.' },
  { t: 'Тактовая частота', d: 'Частота сигнала тактового генератора, синхронизирующего работу CPU. Измеряется в ГГц (миллиардов тактов/сек). Современные desktop CPU: 3.5-6 ГГц.' },
  { t: 'IPC', d: 'Instructions Per Clock — число команд, выполняемых за такт. Зависит от архитектуры. У современных CPU IPC > 4. Реальная производительность = частота × IPC × ядра.' },
  { t: 'Виртуальная память', d: 'Механизм, при котором программа видит непрерывное адресное пространство, отображаемое на физическое ОЗУ + файл подкачки на диске.' },
  { t: 'MMU', d: 'Memory Management Unit — блок управления памятью. Преобразует виртуальные адреса в физические через таблицы страниц. Часть современных CPU.' },
  { t: 'TLB', d: 'Translation Lookaside Buffer — кэш таблицы страниц виртуальной памяти. Ускоряет преобразование виртуальный→физический адрес.' },
  { t: 'SIMD', d: 'Single Instruction, Multiple Data — параллельная обработка нескольких данных одной командой. Расширения: SSE, AVX (Intel), NEON (ARM). Ключ к производительности в графике, ИИ.' },
  { t: 'EXPO / XMP', d: 'Extended Memory Profile (Intel) / EXPO (AMD) — профили заводского разгона DDR-памяти, активируемые в BIOS одной галочкой. Без них — стандартная JEDEC-частота.' },
  { t: 'ATX', d: 'Advanced Technology eXtended — стандарт форм-фактора материнских плат и блоков питания. ATX 3.1 (2024) — поддержка GPU до 600W через 12V-2x6.' },
  { t: 'M.2', d: 'Слот на материнской плате для компактных SSD-накопителей. Поддерживает NVMe (PCIe) и SATA. Размеры: 2280, 2260, 2230 (длина в мм).' },
  { t: 'Wi-Fi 7', d: 'Стандарт IEEE 802.11be (2024). Скорость до 46 Гбит/с, частоты 2.4/5/6 ГГц, MLO (Multi-Link Operation), низкие задержки для облачного гейминга.' }
];

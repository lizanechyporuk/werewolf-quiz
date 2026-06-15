const roleOrder = [
  'alpha','luna','beta','gamma','delta','sentinel','hunter','scout',
  'healer','elder','youngling','omega','rogue','sigma','poserSigma','fakeAlpha'
];

const roles = {
  alpha:{
    title:'Alpha', tag:'Верхівка зграї', img:'assets/alpha.jpg',
    desc:'Ти заходиш у драму як менеджер апокаліпсису. Якщо щось валиться, ти вже побудував план, резервний план і погляд людини, яка всіх зараз організує.',
    power:'Авторитет, рішучість, захист своїх, уміння вести.',
    weakness:'Іноді вмикається режим “я правий, бо я красивий і грізний”.',
    story:'Лідер, якого або боготворять, або хочуть урочисто скинути в 3 акті.',
    quote:'«Я не токсичний. Я просто говорю як терміновий наказ під час повні.»'
  },
  luna:{
    title:'Luna', tag:'Місячна хранителька', img:'assets/luna.jpg',
    desc:'Ти емоційний GPS зграї. Помічаєш, хто вже от-от розплачеться, хто влаштує переворот, і кому терміново треба чай та ковдра.',
    power:'Інтуїція, дипломатія, мʼяка сила, внутрішня єдність.',
    weakness:'Можеш занадто тягнути на собі чужі драми й чужих клоунів.',
    story:'Духовний центр зграї, без якого навіть Alpha звучить як злий подкаст.',
    quote:'«Сідай, дихай, не гарчи. Я вже запалила свічку й моральну підтримку.»'
  },
  beta:{
    title:'Beta', tag:'Права лапа лідера', img:'assets/beta.jpg',
    desc:'Ти не просто “другий”. Ти людина, яка реально знає, де лежать ключі, списки, плани й запасний здоровий глузд усієї зграї.',
    power:'Системність, надійність, контроль хаосу, організація.',
    weakness:'Можеш брати на себе все — аж поки не станеш дуже втомленим Excel-вовком.',
    story:'Той, без кого героїчний лідер перетворюється на гучний декоративний предмет.',
    quote:'«Я не душню. Я просто люблю, коли катастрофа заповнила форму заздалегідь.»'
  },
  gamma:{
    title:'Gamma', tag:'Бойова сила', img:'assets/gamma.jpg',
    desc:'Ти живеш у режимі “скажіть, кого бити і де стильно стояти”. У тобі багато сили, сміливості й вайбу людини, яка ламає двері не тому, що треба, а тому, що красиво.',
    power:'Сміливість, прямота, бойовий драйв, напір.',
    weakness:'Іноді швидкість рішення обганяє саме рішення.',
    story:'Головний таран історії: заходить голосно, виходить легендою.',
    quote:'«План? Мій план — щоб супротивник уже нервово планував втечу.»'
  },
  delta:{
    title:'Delta', tag:'Тактик і наставник', img:'assets/delta.jpg',
    desc:'Ти не галасуєш без потреби, бо вже все порахував. Любиш дисципліну, логіку і той момент, коли всі нарешті розуміють, що твоя схема таки була геніальною.',
    power:'Стратегія, холодна голова, навчання, дисципліна.',
    weakness:'Можеш виглядати занадто строгим, навіть коли просто правий.',
    story:'Людина-планшет із тактикою, без якої фінальна битва стала б цирком.',
    quote:'«Не хвилюйтесь, я вже намалював стрілочки. По стрілочках виживемо.»'
  },
  sentinel:{
    title:'Sentinel', tag:'Вартовий', img:'assets/sentinel.jpg',
    desc:'Ти той самий нічний охоронець вайбу. Перевіряєш, хто зайшов, хто вийшов і чому у темному лісі знову підозріло тихо.',
    power:'Пильність, витримка, відповідальність, охорона.',
    weakness:'Можеш занадто довго жити в режимі “а раптом щось станеться”.',
    story:'Перший щит зграї й останній, хто лягає спати спокійно.',
    quote:'«Я не параноїк. Я просто люблю знати, звідки на нас полізе драма.»'
  },
  hunter:{
    title:'Hunter', tag:'Мисливець', img:'assets/hunter.jpg',
    desc:'Твоя стихія — слід, погоня й азарт. Якщо є ціль, ти вже десь поруч, красивий, зосереджений і трохи занадто радий пригоді.',
    power:'Інстинкт, реакція, рішучість, переслідування цілі.',
    weakness:'Можеш так захопитись гонитвою, що забудеш поїсти, поспати і написати “я живий”.',
    story:'Той, хто знаходить шлях навіть тоді, коли карти вже плачуть.',
    quote:'«Якщо я взяв слід, то або знайду відповідь, або дуже ефектно зникну в тумані.»'
  },
  scout:{
    title:'Scout', tag:'Розвідник', img:'assets/scout.jpg',
    desc:'Ти тихий збирач інформації й король фрази “я просто перевірю”. Поки всі сперечаються, ти вже знаєш факти, секрети і хто з них брешe драматичніше.',
    power:'Спостережливість, швидкість, хитрість, розвідка.',
    weakness:'Іноді надто довіряєш своїй соло-місії й менше просиш допомоги.',
    story:'Той, хто приносить у сюжет інформацію, без якої всі інші виглядали б безпорадно.',
    quote:'«Я не пліткар. Я польовий аналітик із нюхом на дивних персонажів.»'
  },
  healer:{
    title:'Healer', tag:'Цілитель', img:'assets/healer.jpg',
    desc:'Ти збираєш по шматочках людей, плани й іноді самооцінку. Лікуєш, заспокоюєш і вмієш робити так, щоб навіть катастрофа відчула себе трішки краще.',
    power:'Турбота, знання, відновлення, емоційний баланс.',
    weakness:'Ризик забути про себе, рятуючи всіх навколо.',
    story:'Мʼяка сила історії, без якої герої просто не дотягли б до фіналу.',
    quote:'«Так, це чай. Так, це трави. Так, я буду лікувати тебе навіть від дурних рішень.»'
  },
  elder:{
    title:'Elder', tag:'Старійшина', img:'assets/elder.jpg',
    desc:'Ти людина з вайбом “я вже бачив цей сюжетний поворот у 1468 році”. Спокійний, мудрий і небезпечно точний у висновках.',
    power:'Мудрість, памʼять, традиція, моральний авторитет.',
    weakness:'Іноді виглядаєш так, ніби вже втомився пояснювати очевидне молодшим поколінням.',
    story:'Носій законів і старих правд, який тримає глибину світу.',
    quote:'«Колись ми теж були хаотичні. Але не настільки, щоб носити це як бренд.»'
  },
  youngling:{
    title:'Юний вовк', tag:'Хаос на лапках', img:'assets/youngling.jpg',
    desc:'Ти енергія, шум, ентузіазм і щира віра, що все можна вирішити стрибком. У тобі багато життя, сміливості й трохи золотого бардаку.',
    power:'Ентузіазм, сміливість, допитливість, чисті емоції.',
    weakness:'Іноді спочатку біжиш, а вже потім питаєш, куди саме.',
    story:'Серце нового покоління, яке робить сюжет живим і дуже неспокійним.',
    quote:'«Я не проблема. Я просто дуже мотивований і ще не знаю слова “обережно”.»'
  },
  omega:{
    title:'Omega', tag:'Тиха сила', img:'assets/omega.jpg',
    desc:'Тебе можуть недооцінювати, але саме ти часто виявляєшся найлюдянішим і найвитривалішим. Ти не про гучну владу — ти про справжню внутрішню силу.',
    power:'Емпатія, витримка, співчуття, моральний центр.',
    weakness:'Можеш терпіти зайве і довго мовчати про власний біль.',
    story:'Той, хто бачить систему знизу і тому змінює її чесніше за інших.',
    quote:'«Моя мʼякість не означає слабкість. Це просто deluxe-версія виживання.»'
  },
  rogue:{
    title:'Rogue', tag:'Самітник', img:'assets/rogue.jpg',
    desc:'Ти вовк без GPS і без бажання питати дозволу. Свобода для тебе важливіша за чужі правила, а сарказм — нормальний спосіб дихати.',
    power:'Незалежність, адаптивність, свобода, хитрий досвід.',
    weakness:'Можеш так захищати автономію, що нікого не підпустиш близько.',
    story:'Мандрівник, вигнанець або антигерой, який зʼявляється тоді, коли офіційна система вже тріщить.',
    quote:'«Я не втік. Я просто не бачу сенсу лишатися в місці, де всі дивні, крім мене.»'
  },
  sigma:{
    title:'Sigma', tag:'Мовчазний одинак', img:'assets/sigma.jpg',
    desc:'Ти загадкова людина-туман. Не прагнеш офіційного трону, але всі все одно дивляться, що ти робиш, бо в тобі є дивний магнетизм і вайб “я прийшов ненадовго, але залишив lore”.',
    power:'Самодостатність, нестандартність, спокійна харизма.',
    weakness:'Можеш випадково здаватися холодним навіть тоді, коли тобі просто лінь пояснювати.',
    story:'Антигерой або мандрівник, який не входить у систему, але змінює її присутністю.',
    quote:'«Я не відлюдник. Я просто беру участь у хаосі дистанційно.»'
  },
  poserSigma:{
    title:'Позер-сігма', tag:'Крінж-легенда туману', img:'assets/poser_sigma.jpg',
    desc:'Ти — естетика “я мовчу, бо це загадково”, навіть коли просто не знаєш, що сказати. Любиш образ самітника-генія і подаєш себе так, ніби кожен твій погляд — трейлер до серіалу.',
    power:'Самопрезентація, мемність, контент, ефектна подача.',
    weakness:'Іноді образ глибшої людини випереджає саму глибину.',
    story:'Комедійний архетип, який або смішить усю зграю, або раптово влучно видає істину.',
    quote:'«Я не позер. Я просто дуже концептуальний і в тумані краще виглядаю.»'
  },
  fakeAlpha:{
    title:'Фейк-альфа', tag:'Корона з фольги', img:'assets/fake_alpha.jpg',
    desc:'Ти маєш енергію людини, яка вже оголосила себе лідером, поки всі інші ще навіть не відкрили чат. Гучний, самовпевнений і місцями трагічно смішний.',
    power:'Впевненість, напір, уміння зайняти простір і мікрофон.',
    weakness:'Є ризик переплутати справжній авторитет із просто дуже гучною подачею.',
    story:'Комічний псевдолідер або токсичний хвалько, який створює драму одним входом.',
    quote:'«Так, я сам себе обрав. Бо справжній лідер не чекає голосування.»'
  }
};

const signOptions = ['Не знаю','Овен','Телець','Близнюки','Рак','Лев','Діва','Терези','Скорпіон','Стрілець','Козоріг','Водолій','Риби'];

const signData = {
  'Овен': ['alpha','gamma','hunter'],
  'Телець': ['beta','sentinel','healer'],
  'Близнюки': ['scout','poserSigma','youngling'],
  'Рак': ['luna','omega','healer'],
  'Лев': ['alpha','fakeAlpha','poserSigma'],
  'Діва': ['delta','beta','healer'],
  'Терези': ['luna','beta','omega'],
  'Скорпіон': ['sigma','rogue','hunter'],
  'Стрілець': ['rogue','hunter','youngling'],
  'Козоріг': ['delta','sentinel','elder'],
  'Водолій': ['sigma','scout','poserSigma'],
  'Риби': ['luna','omega','elder']
};

const questions = [
  {
    q:'Зграя прокидається від страшного виття. Твій перший хід?',
    a:[
      ['Вийду першим і скажу: “за мною”.', 'Пахне владою і трохи головним героєм.', {alpha:2.2,gamma:1,beta:.4}],
      ['Поставлю чай і заспокою всіх, бо паніка без чаю — несерйозно.', 'Місячна терапія deluxe.', {luna:2.1,healer:1.2,omega:.4}],
      ['Перерахую всіх, заблокую двері й роздам ролі.', 'Адмін зграї вже онлайн.', {beta:2,delta:1.1,sentinel:.5}],
      ['Піду прямо на звук, бо якщо драма вже почалась — я в кадрі.', 'Режим “в атаку” активовано.', {gamma:2,hunter:1,alpha:.6}],
      ['Зникну в тіні й з’ясую, що сталося насправді.', 'Шерлок із кущів.', {scout:2,sigma:1,rogue:.6}],
      ['Стану під місяцем для естетичного вступного кадру.', 'Контент сам себе не зніме.', {poserSigma:2,fakeAlpha:1.1,youngling:.4}]
    ]
  },
  {
    q:'На зборах зграї починається суперечка. Як ти поводишся?',
    a:[
      ['Припиняю базар і формулюю рішення.', 'Диктатор? Ні. Просто ефективний.', {alpha:2,beta:.8,delta:.7}],
      ['Вислухаю всіх і примирю тих, хто вже шипить очима.', 'Конфлікт-менеджмент під повне затемнення.', {luna:2,omega:1,healer:.8}],
      ['Запишу аргументи й зведу їх до логічної таблиці.', 'Слайд “плюси/мінуси” вже існує в голові.', {delta:2,beta:1.2,elder:.5}],
      ['Скажу: “хто хоче сперечатися — виходимо назовні”.', 'Емоційний спорт.', {gamma:1.8,hunter:1,fakeAlpha:.8}],
      ['Поки всі кричать, тихо подивлюсь, хто кому бреше.', 'Твоя сила — читати кімнату, як мем-аналіз.', {scout:1.8,sigma:1,rogue:.7}],
      ['Встану, поправлю плащ і скажу щось загадкове на кшталт “істина в тумані”.', 'Це або геніально, або дуже смішно.', {poserSigma:2,sigma:.8,elder:.5}]
    ]
  },
  {
    q:'Яка естетика твоєї ідеальної ночі?',
    a:[
      ['Трон, вогонь, карта територій і повага.', 'Монархія, але красивенька.', {alpha:1.9,delta:.8}],
      ['Свічки, місяць, спокій і розмови по душах.', 'Луна-core.', {luna:2,healer:1,omega:.7}],
      ['Патруль лісу, перевірка кордонів, жодних сюрпризів.', 'Професійна настороженість.', {sentinel:2,beta:.8,hunter:.5}],
      ['Полювання, рух, адреналін і вітер у шерсті.', 'Тут пахне сюжетом і кардіо.', {hunter:2,gamma:1,rogue:.6}],
      ['Самотня прогулянка десь між соснами й existential crisis.', 'Меланхолія, але з породистим вайбом.', {sigma:2,rogue:1.1,elder:.5}],
      ['Селфі під місяцем, чорний плащ і підпис “не всі зрозуміють”.', 'Всі зрозуміли. Але лайк поставили.', {poserSigma:1.9,fakeAlpha:1,youngling:.5}]
    ]
  },
  {
    q:'Тобі довірили новачка в зграї. Що робитимеш?',
    a:[
      ['Поясню правила, межі та хто тут головний.', 'Ознайомчий курс “не роби дурниць”.', {alpha:1.8,beta:1.1,sentinel:.5}],
      ['Підтримаю, заспокою і скажу, що боятись нормально.', 'Мʼяка посадка у вовчий колектив.', {luna:1.7,omega:1.2,healer:1}],
      ['Складу план адаптації та короткий гайд виживання.', 'Онбординг, але у фентезі.', {beta:1.8,delta:1.1,elder:.7}],
      ['Візьму на тренування, бо практика краще за сто лекцій.', 'Мотивація через присідання і рев.', {gamma:1.9,hunter:1,youngling:.7}],
      ['Покажу, де сховатися, як слухати й на кого не палитись.', 'Школа тихого виживання.', {scout:1.8,rogue:1.1,sigma:.7}],
      ['Скажу: “будь собою, але ефектно”.', 'Порада сумнівна, але стильна.', {poserSigma:1.7,fakeAlpha:1.1,youngling:.8}]
    ]
  },
  {
    q:'Що найбільше дратує тебе в інших?',
    a:[
      ['Безвідповідальність і хаос без причини.', 'Ти любиш керований апокаліпсис.', {alpha:1.8,beta:1.2,delta:.8}],
      ['Жорстокість і холодність до слабших.', 'Серце все ще в мережі.', {omega:1.7,luna:1.2,healer:.9}],
      ['Коли ніхто не слухає інструкцій, а потім дивується наслідкам.', 'Класичний робочий біль.', {beta:1.8,delta:1.1,sentinel:.5}],
      ['Повільність. Давайте вже робити.', 'Нетерплячий режим.', {gamma:1.8,hunter:1,youngling:.6}],
      ['Фальш, позерство і показуха.', 'Хоча іноді це ще й смішно.', {sigma:1.8,rogue:1.1,scout:.7}],
      ['Коли хтось краде мій вайб та мій драматичний ракурс.', 'Творча конкуренція страшна річ.', {poserSigma:1.8,fakeAlpha:1.2,alpha:.4}]
    ]
  },
  {
    q:'Яку роль у фанфіку ти собі уявляєш?',
    a:[
      ['Головний лідер із трагічним тягарем влади.', 'Трон кличе.', {alpha:2,elder:.6}],
      ['Той, хто лікує, рятує й збирає всіх докупи.', 'Ти — емоційний медпункт.', {healer:1.9,luna:1.1,omega:.6}],
      ['Сірий кардинал із планами на три серії вперед.', 'Стратегія — твоя любовна мова.', {delta:2,beta:1.1,sigma:.4}],
      ['Мандрівник, що з’являється вчасно і з дуже дивною реплікою.', 'Гостьова зірка туману.', {rogue:1.9,sigma:1.1,scout:.5}],
      ['Милий хаос, який усі люблять, але не завжди контролюють.', 'Енергія цуценяти з ambitions.', {youngling:2,poserSigma:.7,gamma:.6}],
      ['Токсично харизматичний персонаж, якого обговорюють у коментах.', 'Червоний прапор, але cinematic.', {fakeAlpha:1.8,poserSigma:1,alpha:.7}]
    ]
  },
  {
    q:'Який у тебе стиль комунікації?',
    a:[
      ['Коротко, чітко, наказом, але по справі.', 'Лаконічна гроза.', {alpha:1.8,sentinel:.7,beta:.7}],
      ['Тепло, м’яко, але так, що мене слухають.', 'Комфортна влада.', {luna:1.8,healer:1,omega:.7}],
      ['Структуровано. Я люблю, коли думки ходять строєм.', 'Таблиця — це теж любов.', {beta:1.8,delta:1.1,elder:.5}],
      ['Голосно, прямо і без фільтрів.', 'Дипломатія? Ніколи не чув.', {gamma:1.7,hunter:1,fakeAlpha:1}],
      ['Мінімально. Сказав мало, але з aftertaste.', 'Економія слів, максимум аури.', {sigma:1.9,rogue:1,scout:.6}],
      ['Загадково, з паузами, ніби кожна фраза — тизер до дорами.', 'Естетика понад усе.', {poserSigma:1.9,fakeAlpha:.8,luna:.4}]
    ]
  },
  {
    q:'У повню контроль трохи пливе. Твоя реакція?',
    a:[
      ['Стисну зуби й втримую всіх у руках.', 'Ніхто не бачить, але ти вже в менеджерському пеклі.', {alpha:1.9,beta:.9,sentinel:.5}],
      ['Шукатиму спосіб усіх заземлити і стабілізувати.', 'Емоційна аптечка відкрита.', {luna:1.8,healer:1.1,omega:.7}],
      ['Перевірю, щоб був план безпеки та резервний план безпеки.', 'Кризовий менеджмент у хутрі.', {beta:1.8,delta:1.2,sentinel:.6}],
      ['Випущу пар десь у полі, пробіжусь і повернуся красивим.', 'Контроль через кардіо.', {gamma:1.8,hunter:1.1,rogue:.5}],
      ['Піду в темряву сам/сама, поки всі не втомляться від власного шуму.', 'Внутрішня печера вже відкрита.', {sigma:1.9,rogue:1.1,omega:.4}],
      ['Скажу: “це не зрив, це мій сезонний арк”.', 'Кожна криза — контент.', {poserSigma:1.7,fakeAlpha:1.2,youngling:.6}]
    ]
  },
  {
    q:'Твоя ідеальна superpower усередині зграї?',
    a:[
      ['Командний рев, після якого всі збираються за 2 секунди.', 'Лідерський siren call.', {alpha:2,beta:.8}],
      ['Зцілювати не лише тіло, а й нерви після крінжу.', 'Дар рідкісний і дуже потрібний.', {healer:1.8,luna:1.1,omega:.8}],
      ['Бачити всі слабкі місця в захисті наперед.', 'Тактичне рентген-бачення.', {delta:2,sentinel:.8,beta:.7}],
      ['Безшумно знаходити будь-яку ціль.', 'Сніф-снайперка.', {hunter:1.8,scout:1.1,rogue:.6}],
      ['Ставати невидимою легендою, яка все бачить.', 'Туманна преміум-підписка.', {sigma:1.8,scout:1.1,rogue:.7}],
      ['Входити в кадр так, що всі думають: “ого, персонаж”.', 'Суперсила драматичного монтажу.', {poserSigma:1.7,fakeAlpha:1.1,alpha:.6}]
    ]
  },
  {
    q:'Який мем про тебе був би найточнішим?',
    a:[
      ['“Не панікуй, я вже всіх призначив відповідальними”.', 'Корпоративний хорор.', {alpha:1.8,beta:1.1}],
      ['“Я принесла чай, але й правду теж принесла”.', 'Лікує і викриває.', {luna:1.8,healer:1,elder:.5}],
      ['“Я зробив таблицю для таблиці”.', 'Ти серйозно це зробив.', {beta:1.9,delta:1.1}],
      ['“Спочатку біжимо, потім думаємо, але краще швидко”.', 'Енергія вічного sprint.', {gamma:1.8,hunter:1,youngling:.6}],
      ['“Зник на 3 дні, повернувся з фактами”.', 'Класика таємничого фрілансера.', {rogue:1.8,sigma:1,scout:1}],
      ['“Я не крінж, я niche”.', 'І це справді сильна позиція.', {poserSigma:1.9,fakeAlpha:.9,youngling:.5}]
    ]
  },
  {
    q:'Що ти робиш, якщо хтось зграю зрадив?',
    a:[
      ['Розберуся жорстко і публічно.', 'Суд, вирок, драматичний світ.', {alpha:1.8,gamma:1,fakeAlpha:.6}],
      ['Спершу дізнаюся чому — не все чорно-біле.', 'Емпатія не відміняє наслідків.', {omega:1.9,luna:1.1,elder:.6}],
      ['Підніму всі факти, мотиви та ланцюг подій.', 'Слідство веде твоя внутрішня канцелярія.', {delta:1.9,beta:1.1,scout:.6}],
      ['Вийду на слід і не відчеплюсь, поки не знайду.', 'Персональна погоня почалась.', {hunter:1.8,scout:1.1,rogue:.5}],
      ['Можливо, це не мій клан, але я все одно перевірю тіні.', 'Звідкись із темряви чути сарказм.', {sigma:1.8,rogue:1.2,sentinel:.4}],
      ['Спершу скажу: “Я так і знав”, навіть якщо не знав.', 'Впевненість — окремий спорт.', {fakeAlpha:1.8,poserSigma:1,alpha:.5}]
    ]
  },
  {
    q:'Який у тебе внутрішній девіз?',
    a:[
      ['“Сила — це відповідальність”.', 'Серйозно, але красиво.', {alpha:1.8,luna:.6}],
      ['“Мʼякість — теж сила”.', 'І дуже недооцінена.', {omega:1.8,luna:1.1,healer:.8}],
      ['“Спочатку план, потім геройство”.', 'Іноді це звучить як атака на творчих людей.', {beta:1.8,delta:1.1,sentinel:.5}],
      ['“Хто не ризикує — той сидить без сюжету”.', 'Кардіо з філософією.', {gamma:1.8,hunter:1,youngling:.6}],
      ['“Я ні до чого не прив’язаний, крім власного кодексу”.', 'Незалежність з afterglow.', {sigma:1.8,rogue:1.1,elder:.4}],
      ['“Не всі готові до моєї енергії, але це не моя проблема”.', 'Та й правда.', {poserSigma:1.8,fakeAlpha:1.1,alpha:.4}]
    ]
  },
  {
    q:'На шкільному/робочому проєкті ти хто?',
    a:[
      ['Той, хто бере керування, бо інакше ніхто не здасть.', 'Народжений вести груповий чат.', {alpha:1.9,beta:1,delta:.5}],
      ['Той, хто підтримує всіх і рятує психіку команди.', 'HR місячного відділу.', {luna:1.8,healer:1.1,omega:.7}],
      ['Той, хто реально робить структуру й дедлайни.', 'Проєкт не горить, бо ти існуєш.', {beta:1.9,delta:1,elder:.2}],
      ['Той, хто тягне складну частину силою волі та без сну.', 'Героїчна катастрофа, але ефективна.', {gamma:1.8,hunter:.9,youngling:.6}],
      ['Той, хто зникає, а потім приносить найцінніший інсайт.', 'Міфічний contributor.', {scout:1.8,sigma:1,rogue:.8}],
      ['Той, хто робить презентацію занадто драматичною.', 'Ніхто не просив, але всі запамʼятали.', {poserSigma:1.8,fakeAlpha:1,alpha:.5}]
    ]
  },
  {
    q:'Що тобі найважливіше у стосунках?',
    a:[
      ['Вірність і повага до моєї сили.', 'Романтика з домішкою престижу.', {alpha:1.8,sentinel:.6}],
      ['Емоційна близькість, підтримка й чесність.', 'Серце просить адекватності.', {luna:1.7,omega:1.2,healer:.8}],
      ['Надійність і стабільність без цирку.', 'Ти не любиш сюжетні дірки.', {beta:1.8,delta:1,elder:.5}],
      ['Пристрасть, драйв і відчуття пригоди.', 'Нудьга для тебе — злочин.', {gamma:1.8,hunter:1,rogue:.6}],
      ['Свобода, повага до кордонів і простір дихати.', 'Не душити — вже любов.', {rogue:1.8,sigma:1.1,omega:.4}],
      ['Щоб ми виглядали культово навіть у сварці.', 'Парні образи важливі.', {poserSigma:1.8,fakeAlpha:1,youngling:.5}]
    ]
  },
  {
    q:'Як ти зазвичай відпочиваєш?',
    a:[
      ['Планую майбутнє і називаю це релаксом.', 'Деякі люди просто не вміють вимикатися.', {alpha:1.4,beta:1.4,delta:1}],
      ['Лежу, слухаю музику і лагідно відновлюю душу.', 'Режим емоційної зарядки.', {luna:1.7,healer:1.1,omega:.8}],
      ['Читаю щось корисне або вдосконалюю систему.', 'Так, тобі реально ок.', {delta:1.8,elder:1,beta:.9}],
      ['Тренуюсь, кудись їду або шукаю пригоду.', 'Твоє “відпочити” лякає інших.', {gamma:1.8,hunter:1,youngling:.7}],
      ['Зникаю наодинці і ніхто не знає, де я.', 'Цифровий та емоційний flight mode.', {sigma:1.8,rogue:1.2,scout:.5}],
      ['Роблю красиві фото себе, ніби я обкладинка дарк-фентезі.', 'І це чесний досуг.', {poserSigma:1.8,fakeAlpha:1.1,alpha:.3}]
    ]
  },
  {
    q:'Твій головний талант у кризі?',
    a:[
      ['Брати кермо без зайвих слів.', 'Капітан режим.', {alpha:1.9,beta:1}],
      ['Тримати людей ментально живими.', 'Психоемоційна аптечка №1.', {luna:1.8,healer:1.1,omega:.7}],
      ['Організувати хаос так, ніби він частина плану.', 'Ілюзія порядку? Ні, справжній порядок.', {beta:1.8,delta:1.1,sentinel:.5}],
      ['Прориватися крізь проблему прямо в лоб.', 'Іноді працює. Дратівливо добре.', {gamma:1.8,hunter:1,alpha:.6}],
      ['Побачити те, чого не бачать інші.', 'Тіньовий аналітик.', {scout:1.8,sigma:1,elder:.5}],
      ['Створити вигляд повного контролю, навіть якщо всередині трохи цирк.', 'Фальшивий, але красивий calm.', {fakeAlpha:1.8,poserSigma:1.1,youngling:.4}]
    ]
  },
  {
    q:'Тобі подарували магічний артефакт. Який?',
    a:[
      ['Корона, що посилює наказ і волю.', 'Very leadership-coded.', {alpha:1.9,fakeAlpha:.5}],
      ['Місячний амулет, який лікує серце й нервову систему.', 'Буквально терапевтичний loot.', {luna:1.8,healer:1.2,omega:.6}],
      ['Книга стратегій, яка шепоче правильні рішення.', 'Подарунок твоєї мрії, без жартів.', {delta:1.9,elder:1,beta:.8}],
      ['Спис/лук, який ніколи не промахується по цілі.', 'Енергія “вистежив і вирішив”.', {hunter:1.8,gamma:1,scout:.6}],
      ['Плащ тіней, що дає невидимість і ауру загадковості.', 'Так, ти будеш у ньому жити.', {sigma:1.8,rogue:1.2,scout:.5}],
      ['Дзеркало, у якому я завжди виглядаю як легенда.', 'Корисно, чесно кажучи.', {poserSigma:1.8,fakeAlpha:1.2,youngling:.4}]
    ]
  },
  {
    q:'Що про тебе найчастіше подумали б уперше?',
    a:[
      ['“Ого, тут точно хтось важливий”.', 'Аура входить раніше за тебе.', {alpha:1.8,luna:.4,fakeAlpha:.5}],
      ['“З цією людиною безпечно”.', 'Комфорт — це теж харизма.', {luna:1.7,healer:1,omega:.8}],
      ['“Вона/він зібраний і явно все контролює”.', 'Контрольована енергія.', {beta:1.8,delta:1,sentinel:.6}],
      ['“Обережно, цей персонаж точно за будь-який кипіш”.', 'Шум, рух, пригода.', {gamma:1.8,hunter:1,youngling:.7}],
      ['“Мовчить, але щось знає”.', 'Тіньовий authority.', {sigma:1.8,scout:1,elder:.5}],
      ['“У нього/неї дуже продуманий образ”.', 'Ніхто не сказав, що це погано.', {poserSigma:1.8,fakeAlpha:1,alpha:.4}]
    ]
  },
  {
    q:'Який твій червоний прапорець?',
    a:[
      ['Люблю командувати навіть тоді, коли мене не просили.', 'Іноді просили. Ти просто не дочекався.', {alpha:1.7,fakeAlpha:1, gamma:.4}],
      ['Рятую всіх, а себе лишаю “на потім”.', 'Класика мʼяких сильних людей.', {luna:1.7,healer:1.2,omega:.8}],
      ['Можу душнити логікою, бо вона справді хороша.', 'Ти правий, але це не всім полегшує життя.', {beta:1.8,delta:1.1,elder:.5}],
      ['Лізу в небезпеку, бо мені “цікаво перевірити”.', 'Слово “обережно” звучить для тебе декоративно.', {gamma:1.8,hunter:1.1,youngling:.7}],
      ['Зникаю без попередження, коли перевантажений.', 'Тихий режим втечі.', {rogue:1.8,sigma:1.1,scout:.5}],
      ['Іноді занадто люблю власний образ.', 'Не соромно, просто факт.', {poserSigma:1.9,fakeAlpha:1.1,alpha:.3}]
    ]
  },
  {
    q:'Який фінал історії тобі ближчий?',
    a:[
      ['Я стаю лідером і беру відповідальність за всіх.', 'Класичний throne ending.', {alpha:2,luna:.4}],
      ['Я рятую близьких і створюю дім після хаосу.', 'Теплий, але сильний фінал.', {luna:1.8,omega:1.1,healer:.9}],
      ['Я будую новий порядок, чесніший і розумніший.', 'Конституція, але with feelings.', {beta:1.8,delta:1.1,elder:.7}],
      ['Я виграю битву й стаю легендою поля.', 'Вибуховий фінал з саундтреком.', {gamma:1.8,hunter:1,alpha:.6}],
      ['Я йду в туман, але все одно лишаю сильний слід у світі.', 'Легенда, яку всі згадують із шоком.', {sigma:1.8,rogue:1.2,scout:.5}],
      ['Я стаю мемною іконою, яку цитують роками.', 'Високе мистецтво крінжу.', {poserSigma:1.8,fakeAlpha:1.1,youngling:.6}]
    ]
  },
  {
    q:'І останнє: що про тебе найбільш правда?',
    a:[
      ['Коли все розвалюється, я збираю це в кулак.', 'Авторитетний нервовий вузол.', {alpha:1.8,beta:1}],
      ['Я відчуваю людей сильніше, ніж показую.', 'Серце тихо, але глибоко.', {omega:1.8,luna:1.1,healer:.8}],
      ['Я сильний/сильна в системі, логіці та порядку.', 'Структура — це sexy.', {beta:1.8,delta:1.1,sentinel:.6}],
      ['У мені багато вогню, азарту і прямого руху.', 'Ти живеш швидко й голосно.', {gamma:1.8,hunter:1,youngling:.7}],
      ['Я окремий світ і не всіх туди пускаю.', 'Тиша як форма сили.', {sigma:1.8,rogue:1.2,elder:.5}],
      ['Я трохи крінж, зате незабутній/незабутня.', 'Самосвідомість + шоу = небезпечний мікс.', {poserSigma:1.9,fakeAlpha:1.1,youngling:.5}]
    ]
  }
];

let scores = {};
let index = 0;
let birthProfile = null;

function populateSelects(){
  updateAstroPreview();
  ['birthDate','birthTime','birthPlace'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateAstroPreview);
  });
}

function renderCharacters(){
  const grid = document.getElementById('characterGrid');
  grid.innerHTML = '';
  roleOrder.forEach(key => {
    const role = roles[key];
    const card = document.createElement('div');
    card.className = 'char';
    card.innerHTML = `
      <div class="char-media"><img src="${role.img}" alt="${role.title}"></div>
      <span>${role.title}</span>
    `;
    grid.appendChild(card);
  });
}

function scrollToBirth(){
  document.getElementById('birthCard').scrollIntoView({behavior:'smooth', block:'start'});
}

function getSunSignByDate(month, day){
  const ranges = [
    ['Козоріг',1,19],['Водолій',2,18],['Риби',3,20],['Овен',4,19],['Телець',5,20],
    ['Близнюки',6,20],['Рак',7,22],['Лев',8,22],['Діва',9,22],['Терези',10,22],
    ['Скорпіон',11,21],['Стрілець',12,21],['Козоріг',12,31]
  ];
  for(const [sign,endMonth,endDay] of ranges){
    if(month < endMonth || (month === endMonth && day <= endDay)) return sign;
  }
  return 'Козоріг';
}

function signByIndex(index){
  const zodiac = ['Овен','Телець','Близнюки','Рак','Лев','Діва','Терези','Скорпіон','Стрілець','Козоріг','Водолій','Риби'];
  return zodiac[((index % 12) + 12) % 12];
}

function placeSeed(place){
  return (place || '').split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
}

function getApproxMoonSign(year, month, day, timeValue){
  // Ігрове наближення: Місяць проходить знак приблизно за 2.46 доби.
  const hour = timeValue ? Number(timeValue.split(':')[0] || 0) : 12;
  const date = new Date(Date.UTC(year, month - 1, day, hour, 0));
  const base = new Date(Date.UTC(2000, 0, 6, 18, 14));
  const days = (date.getTime() - base.getTime()) / 86400000;
  return signByIndex(Math.floor(days / 2.46099));
}

function getApproxRisingSign(year, month, day, timeValue, placeValue){
  // Реальний асцендент потребує точного часу, координат і ефемерид.
  // Для цього тесту робимо стабільний авто-розрахунок: дата + час + легкий seed міста.
  const sun = getSunSignByDate(month, day);
  const sunIndex = signOptions.indexOf(sun) - 1;
  const hour = timeValue ? Number(timeValue.split(':')[0] || 0) : ((day + month + year) % 24);
  const cityShift = placeSeed(placeValue) % 12;
  return signByIndex(sunIndex + Math.floor(hour / 2) + cityShift);
}

function getAutoAstroFromInputs(){
  const dateValue = document.getElementById('birthDate')?.value;
  if(!dateValue) return null;
  const timeValue = document.getElementById('birthTime')?.value || '';
  const placeValue = document.getElementById('birthPlace')?.value.trim() || '';
  const [year, month, day] = dateValue.split('-').map(Number);
  return {
    year, month, day, dateValue, timeValue, placeValue,
    sun: getSunSignByDate(month, day),
    moon: getApproxMoonSign(year, month, day, timeValue),
    rising: getApproxRisingSign(year, month, day, timeValue, placeValue)
  };
}

function updateAstroPreview(){
  const auto = getAutoAstroFromInputs();
  const set = (id, value) => { const el = document.getElementById(id); if(el) el.textContent = value; };
  if(!auto){
    set('autoSun','—'); set('autoMoon','—'); set('autoRising','—');
    return;
  }
  set('autoSun', auto.sun);
  set('autoMoon', auto.moon);
  set('autoRising', auto.rising);
}

function digitSum(n){
  return String(n).split('').reduce((sum,d)=>sum + Number(d || 0), 0);
}

function lifePath(dateStr){
  let total = dateStr.replaceAll('-', '').split('').reduce((sum,d)=>sum + Number(d), 0);
  while(total > 9 && ![11,22].includes(total)) total = digitSum(total);
  return total;
}

function moonPhase(date){
  const knownNewMoon = new Date(Date.UTC(2000,0,6,18,14));
  const days = (date.getTime() - knownNewMoon.getTime()) / 86400000;
  const age = ((days % 29.53058867) + 29.53058867) % 29.53058867;
  if(age < 1.85 || age >= 27.68) return {name:'Молодик', roles:['sigma','rogue','omega']};
  if(age < 5.54) return {name:'Молодий серп', roles:['youngling','scout','healer']};
  if(age < 9.23) return {name:'Перша чверть', roles:['gamma','hunter','alpha']};
  if(age < 12.92) return {name:'Зростаючий місяць', roles:['beta','delta','sentinel']};
  if(age < 16.61) return {name:'Повня', roles:['alpha','luna','poserSigma','fakeAlpha']};
  if(age < 20.30) return {name:'Спадний місяць', roles:['elder','healer','omega']};
  if(age < 23.99) return {name:'Остання чверть', roles:['rogue','sigma','delta']};
  return {name:'Старий серп', roles:['elder','scout','luna']};
}

function resetScores(){
  scores = {};
  roleOrder.forEach(role => scores[role] = 0);
}

function addScore(role, amount){
  scores[role] = (scores[role] || 0) + amount;
}

function addMany(rolesList, amount){
  rolesList.forEach(role => addScore(role, amount));
}

function buildBirthProfile(){
  const auto = getAutoAstroFromInputs();
  const date = new Date(Date.UTC(auto.year, auto.month - 1, auto.day, 12, 0));
  return {
    ...auto,
    autoSun: auto.sun,
    path: lifePath(auto.dateValue),
    phase: moonPhase(date)
  };
}

function applyBirthBonuses(){
  const p = birthProfile;
  if(signData[p.sun]) addMany(signData[p.sun], 1.35);
  if(signData[p.moon]) addMany(signData[p.moon], 1.15);
  if(signData[p.rising]) addMany(signData[p.rising], 1.05);
  addMany(p.phase.roles, 1.2);

  const dayMap = {
    1:['alpha'],2:['luna'],3:['youngling','poserSigma'],4:['beta'],5:['hunter','rogue'],6:['healer'],7:['sigma','scout'],8:['gamma','alpha'],9:['omega','elder'],10:['fakeAlpha'],11:['luna','sigma'],12:['delta'],13:['rogue','omega'],14:['sentinel'],15:['hunter'],16:['healer','luna'],17:['scout'],18:['gamma'],19:['alpha','poserSigma'],20:['beta','elder'],21:['youngling'],22:['delta','sentinel'],23:['rogue','sigma'],24:['omega','healer'],25:['hunter','scout'],26:['luna','elder'],27:['poserSigma'],28:['fakeAlpha','alpha'],29:['youngling','luna'],30:['gamma','alpha'],31:['sigma','rogue']
  };
  addMany(dayMap[p.day] || ['omega'], 1.25);

  const pathMap = {
    1:['alpha','fakeAlpha'],2:['luna','omega'],3:['poserSigma','youngling'],4:['beta','sentinel'],5:['rogue','hunter'],6:['healer','luna'],7:['sigma','scout'],8:['gamma','alpha'],9:['elder','omega'],11:['luna','sigma'],22:['delta','elder']
  };
  addMany(pathMap[p.path] || ['scout'], 1.1);

  if(p.timeValue){
    const hour = Number(p.timeValue.split(':')[0]);
    if(hour >= 5 && hour < 10) addMany(['sentinel','beta','youngling'], .7);
    else if(hour >= 10 && hour < 16) addMany(['alpha','gamma','hunter'], .7);
    else if(hour >= 16 && hour < 22) addMany(['luna','healer','poserSigma'], .7);
    else addMany(['sigma','rogue','scout'], .7);
  }
}

function formatBirthMini(){
  const p = birthProfile;
  return `Дата: ${p.dateValue} · Сонце: ${p.sun} · Місяць: ${p.moon} · Асцендент: ${p.rising} · Фаза: ${p.phase.name}`;
}

function astroSummary(){
  const p = birthProfile;
  const place = p.placeValue ? `, місце: ${p.placeValue}` : '';
  const time = p.timeValue ? `, час: ${p.timeValue}` : ', час не вказано — асцендент взято авто-формулою';
  return `
    <b>Натальний слід:</b> дата ${p.dateValue}${time}${place}. Сонце: ${p.sun},
    Місяць: ${p.moon}, Асцендент: ${p.rising}, фаза Місяця: ${p.phase.name}, число шляху: ${p.path}.
    Тест сам порахував ці три знаки й підмішав їх у результат, як магічний соус до вовчого крінжу.
  `;
}

function startQuiz(event){
  if(event) event.preventDefault();
  const form = document.getElementById('birthForm');
  if(!form.reportValidity()) return;

  birthProfile = buildBirthProfile();
  index = 0;
  resetScores();
  applyBirthBonuses();

  document.getElementById('quiz').style.display = 'block';
  document.getElementById('result').style.display = 'none';
  document.getElementById('birthMini').textContent = formatBirthMini();
  renderQuestion();
  document.getElementById('quiz').scrollIntoView({behavior:'smooth', block:'start'});
}

function microHint(weights){
  const main = Object.keys(weights).sort((a,b)=>weights[b]-weights[a])[0];
  const hints = {
    alpha:'владний вайб', luna:'місячна терапія', beta:'адмін зграї', gamma:'режим атаки', delta:'тактичний мозок',
    sentinel:'вартовий режим', hunter:'взяв слід', scout:'детектив у кущах', healer:'чай і бинти', elder:'древня мудрість',
    youngling:'хаос на лапках', omega:'тиха сила', rogue:'вовк без GPS', sigma:'туманна аура', poserSigma:'естетичний крінж', fakeAlpha:'корона з фольги'
  };
  return hints[main] || 'місячний бонус';
}

function renderQuestion(){
  const item = questions[index];
  document.getElementById('qcount').textContent = `Питання ${index + 1} / ${questions.length}`;
  document.getElementById('bar').style.width = `${(index / questions.length) * 100}%`;
  document.getElementById('question').textContent = item.q;
  const answers = document.getElementById('answers');
  answers.innerHTML = '';

  item.a.forEach(([text, note, weights], idx) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.innerHTML = `
      <span class="answer-badge">${'ABCDEF'[idx]}</span>
      <span class="answer-copy">
        <span class="answer-main">${text}</span>
      </span>
    `;
    button.addEventListener('click', () => choose(weights));
    answers.appendChild(button);
  });
}

function choose(weights){
  Object.entries(weights).forEach(([role, points]) => addScore(role, points));
  index += 1;
  if(index >= questions.length){
    finishQuiz();
  } else {
    renderQuestion();
  }
}

function rankedRoles(){
  const seed = birthProfile ? (birthProfile.year + birthProfile.month * 31 + birthProfile.day * 7 + birthProfile.path) : 0;
  return [...roleOrder].sort((a,b) => {
    const diff = (scores[b] || 0) - (scores[a] || 0);
    if(Math.abs(diff) > 0.0001) return diff;
    return ((roleOrder.indexOf(a) + seed) % roleOrder.length) - ((roleOrder.indexOf(b) + seed) % roleOrder.length);
  });
}

function finishQuiz(){
  document.getElementById('bar').style.width = '100%';
  const sorted = rankedRoles();
  const winnerKey = sorted[0] || 'omega';
  const role = roles[winnerKey];

  document.getElementById('resultTag').textContent = role.tag;
  document.getElementById('resultTitle').textContent = role.title;
  document.getElementById('resultDesc').textContent = role.desc;
  document.getElementById('resultPower').textContent = role.power;
  document.getElementById('resultWeakness').textContent = role.weakness;
  document.getElementById('resultStory').textContent = role.story;
  document.getElementById('resultQuote').textContent = role.quote;
  document.getElementById('astroBox').innerHTML = astroSummary();

  const topCards = sorted.slice(0,3).map((key, i) => {
    const score = Math.round((scores[key] || 0) * 10) / 10;
    return `
      <div class="top-role">
        <span class="top-rank">${i + 1}</span>
        <span class="top-name">${roles[key].title}</span>
        <span class="top-score">${score} балів</span>
      </div>
    `;
  }).join('');
  document.getElementById('topThree').innerHTML = `
    <div class="top-title">Хто ще майже прорвався у фінал</div>
    <div class="top-list">${topCards}</div>
    <p class="top-note">Це не спойлер до відповідей — просто запасна зграя на випадок драматичного сюжетного повороту.</p>
  `;

  const img = document.getElementById('resultImg');
  img.src = role.img;
  img.alt = role.title;
  document.getElementById('resultBlur').style.backgroundImage = `url('${role.img}')`;

  document.getElementById('quiz').style.display = 'none';
  document.getElementById('result').style.display = 'block';
  document.getElementById('result').scrollIntoView({behavior:'smooth', block:'start'});
}

function restartQuiz(){
  if(!birthProfile){
    backToBirth();
    return;
  }
  index = 0;
  resetScores();
  applyBirthBonuses();
  document.getElementById('result').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';
  renderQuestion();
  document.getElementById('quiz').scrollIntoView({behavior:'smooth', block:'start'});
}

function backToBirth(){
  document.getElementById('quiz').style.display = 'none';
  document.getElementById('result').style.display = 'none';
  document.getElementById('birthCard').scrollIntoView({behavior:'smooth', block:'start'});
}

(function init(){
  populateSelects();
  renderCharacters();
})();

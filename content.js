/* ════════════════════════════════════════════════════════════
   ВСЕ ТЕКСТЫ САЙТА — здесь. en — английский (язык по умолчанию), ru — русский.
   Правь только текст в кавычках. &nbsp; — неразрывный пробел, <br> — перенос строки.
   ════════════════════════════════════════════════════════════ */

const PLAY_URL = 'https://myceliummmm-sketch.github.io/obitel/app/';

const CONTENT = {
  /* ─────────────── ENGLISH ─────────────── */
  en: {
    meta: {
      title: 'Obitel — a game where you discover yourself and find your people',
      desc: 'Obitel is a card journey game on your phone. Draw cards, answer through real-life objects, and seven guides turn your answers into insights for a book about you.',
    },
    nav: { about: 'About', island: 'Island', houses: 'Houses', play: 'Play' },
    island: {
      kicker: 'THE ISLAND',
      h2: 'Eight heroes.<br>One island.',
      lead: 'Every hero of Obitel lives in their own corner of the island — a garden, a rooftop, a shipyard, a workshop. Fly in and meet them.',
    },
    hero: {
      title: 'OBITEL',
      sub: 'DRAW A CARD · ANSWER THROUGH AN OBJECT · DISCOVER YOURSELF',
      cta: 'Play in browser',
      scroll: 'scroll',
    },
    about: {
      kicker: '01 &nbsp;—&nbsp; ABOUT',
      h2: 'A game where you discover yourself and find your people',
      lead: 'Obitel is a card journey game on your phone. You draw cards, answer questions through living objects, and seven guide heroes turn your answers into insights — pages pasted into a book about&nbsp;you.',
      stats: [
        ['42', 'cards in the deck'],
        ['7', 'houses and guide heroes'],
        ['6', 'rounds of 7 cards'],
        ['~10', 'min a day — every player sets their own pace'],
      ],
      essenceTitle: 'The essence',
      essence: [
        'It is not a test and not therapy. The questions about you are asked by the game itself: your answer is written on a note, carved into stone, developed on film. Talking about yourself through an object is easier and more honest than filling in a&nbsp;form.',
        'Behind every house stands a hero with their own character and question. They guide you, rate your answers and write a short review at the end. Your answers add up to a book of your path: not a diagnosis, but a portrait of what matters to&nbsp;you.',
      ],
    },
    start: {
      kicker: '02 &nbsp;—&nbsp; FIRST MINUTES',
      h2: 'Five steps to your first card',
      steps: [
        ['Why are you here', 'To understand yourself, find your people, start your own thing — or just out of curiosity.'],
        ['How much time you have', 'From “a minute” to “deep dive”. A slider with an hourglass.'],
        ['What is the weather inside', 'Seven states from “Clear” to “Storm”. The sky in the porthole changes with your choice.'],
        ['Constellation', 'Seven colours in a circle, each one a house. The player picks the one they relate to and gets a guide.'],
        ['A trial card', 'Your guide hands you the first card and right away writes your first small insight.'],
      ],
    },
    mech: {
      kicker: '03 &nbsp;—&nbsp; HOW IT WORKS',
      h2: 'Cards, insights<br>and a story',
      soon: 'soon',
      cards: {
        label: 'Mechanic 1',
        title: 'Cards',
        text: [
          'A deck of 42 cards, 6 for each house. The game goes in rounds of 7 cards with different houses mixed in, so in a single round the player hears every&nbsp;hero.',
          'Each card is a small story built around one object from real life: a wish note, a film of the day, a master’s stamp, a lucky ticket.',
        ],
        parts: [
          ['Card face', 'A title and a hand-drawn scene with the hero of the house.'],
          ['Steps', 'A question, answered in words or by choice. Some steps need no words: press and hold — the object trembles, grows and goes off with a flash.'],
          ['Result', 'Your answer appears right on the object. The hero rates it by their own measure (clarity, honesty, specificity) and adds a line.'],
          ['Stories', 'Three ready-made images to share: “mine”, “the gist” and “your turn” for a friend. The player decides whether their words are shown or only the object.'],
        ],
        note: 'Any card can be skipped. Heavy cards are marked and never shared without your consent.',
      },
      insights: {
        label: 'Mechanic 2',
        title: 'Insights',
        text: 'An insight is a page pasted into a hero’s book. Once a house has enough of your answers, its hero gathers them into a short conclusion about you and goes through each answer one by one.',
        list: [
          'The first insight of a house comes from your first three answers, the second from the rest of the house’s cards.',
          'Toxic does it differently: one answer — one insight.',
          'Each page is a card with a polaroid of the scene, a headline like “You know which day is yours — and you are already walking towards it”, and a summary.',
          'Pages are collected on a shelf of seven leather-bound books — one per hero.',
          'Opening an insight costs 1 crystal. Every player starts with 3 crystals.',
        ],
        note: 'For now, insight texts are written in advance. Later they will be written by AI on the server from the player’s answers, in the same format.',
        quote: '“You know which day is yours — and you are already walking towards it”',
      },
      story: {
        label: 'Mechanic 3',
        title: 'Story',
        text: 'The “Story” tab opens after the first completed round. It holds rooms: separate story spaces outside the main deck, where you can go deeper into a single theme.',
        list: [
          'A room opens with a key, one room — one key. Every player starts with 1 key.',
          'Right now the app has three locked rooms marked “soon”. Their content is in the works.',
        ],
      },
    },
    economy: {
      kicker: '04 &nbsp;—&nbsp; CURRENCY',
      h2: 'Crystals and keys',
      items: [
        ['crystal', 'Crystals', 'Open insights', '1 crystal — 1 insight. You start with 3.', false],
        ['key', 'Keys', 'Open rooms', '1 key — 1 room. You start with 1.', false],
        ['plus', 'Obitel+', 'Subscription', 'More crystals and keys.', true],
      ],
    },
    houses: {
      kicker: '05 &nbsp;—&nbsp; SEVEN HOUSES',
      h2: 'Seven heroes. 42 cards.<br>One book — about you.',
      lead: 'Every house has its own word, its own question and its own flower in the constellation.',
      house: 'House',
      views4: ['FRONT', 'PROFILE', 'PROFILE', 'BACK'],
      views3: ['FRONT', 'PROFILE', 'BACK'],
      drag: 'Drag to rotate',
      prev: 'Previous',
      next: 'Next',
      view: 'View',
    },
    who: {
      kicker: '06 &nbsp;—&nbsp; FOR WHOM',
      h2: 'Who it is for',
      items: [
        'For those who want to understand themselves better but are not ready for therapy or long tests.',
        'For those looking for their people: answers turn into stories, and “your turn” invites a friend to play the same card.',
        'For those starting their own thing who want to figure out what they want and how they act.',
      ],
    },
    final: {
      h2: 'It is not a test.<br>It is a game that makes you want to talk.',
      p: 'Your answers are yours. Stories show only what you decide to show.',
      cta: 'Play in browser',
      stores: 'App Store and Google Play — soon',
    },
    foot: { brand: 'O B I T E L' },
  },

  /* ─────────────── РУССКИЙ ─────────────── */
  ru: {
    meta: {
      title: 'Обитель — игра, в которой ты узнаёшь себя и находишь своих людей',
      desc: 'Обитель — карточная игра-путешествие на телефоне. Тянешь карты, отвечаешь через живые предметы, а семь героев-проводников собирают из ответов инсайты — вклейки в книгу о тебе.',
    },
    nav: { about: 'Об игре', island: 'Остров', houses: 'Дома', play: 'Играть' },
    island: {
      kicker: 'ОСТРОВ',
      h2: 'Восемь героев.<br>Один остров.',
      lead: 'У каждого героя Обители свой уголок острова — сад, крыша, верфь, мастерская. Подлети поближе и познакомься.',
    },
    hero: {
      title: 'ОБИТЕЛЬ',
      sub: 'ТЯНИ КАРТУ · ОТВЕЧАЙ ЧЕРЕЗ ВЕЩЬ · УЗНАВАЙ СЕБЯ',
      cta: 'Играть в браузере',
      scroll: 'листай',
    },
    about: {
      kicker: '01 &nbsp;—&nbsp; ОБ ИГРЕ',
      h2: 'Игра, в которой ты узнаёшь себя и находишь своих людей',
      lead: 'Обитель — карточная игра-путешествие на телефоне. Ты тянешь карты, отвечаешь на вопросы через живые предметы, а семь героев-проводников собирают из твоих ответов инсайты — вклейки в книгу о&nbsp;тебе.',
      stats: [
        ['42', 'карты в колоде'],
        ['7', 'домов и героев-проводников'],
        ['6', 'раундов по 7 карт'],
        ['~10', 'мин в день — свой ритм игрок выбирает сам'],
      ],
      essenceTitle: 'Суть',
      essence: [
        'Это не тест и не психотерапия. Вопросы о себе здесь задаются игрой: ответ пишется на записке, высекается на камне, проявляется на плёнке. Через предмет говорить о себе проще и честнее, чем в&nbsp;анкете.',
        'За каждым домом стоит герой со своим характером и вопросом. Он ведёт игрока, оценивает ответы и в конце пишет короткий разбор. Из ответов складывается книга пути: не диагноз, а портрет того, что для тебя&nbsp;важно.',
      ],
    },
    start: {
      kicker: '02 &nbsp;—&nbsp; ПЕРВЫЕ МИНУТЫ',
      h2: 'Пять шагов до первой карты',
      steps: [
        ['Зачем ты здесь', 'Понять себя, найти своих людей, запустить своё дело или просто любопытно.'],
        ['Сколько времени готов посвящать', 'От «минутки» до «погружения». Ползунок с песочными часами.'],
        ['Какая погода у тебя внутри', 'Семь состояний от «Ясно» до «Бури», небо в иллюминаторе меняется вместе с выбором.'],
        ['Созвездие', 'Семь цветов по кругу, каждый — дом. Игрок выбирает, с кем себя ассоциирует, и получает проводника.'],
        ['Пробная карта', 'Проводник даёт первую карту и сразу пишет первый маленький инсайт.'],
      ],
    },
    mech: {
      kicker: '03 &nbsp;—&nbsp; КАК УСТРОЕНО',
      h2: 'Карты, инсайты<br>и история',
      soon: 'скоро',
      cards: {
        label: 'Механика 1',
        title: 'Карты',
        text: [
          'Колода из 42 карт, по 6 на каждый дом. Игра идёт раундами по 7 карт: в раунде встречаются разные дома, так что за один раунд игрок слышит всех&nbsp;героев.',
          'Каждая карта — маленькая история с одним предметом из настоящей жизни: записка с желанием, плёнка дня, клеймо мастера, счастливый билет.',
        ],
        parts: [
          ['Лицо карты', 'Название и рисованная сцена с героем дома.'],
          ['Шаги', 'Вопрос, ответ словами или выбором. Есть шаги «без слов»: зажми и держи — предмет дрожит, растёт и срабатывает со вспышкой.'],
          ['Итог', 'Ответ появляется прямо на предмете, герой ставит оценку по своему критерию (ясность, честность, конкретность) и пишет реплику.'],
          ['Сторис', 'Три готовые картинки, чтобы поделиться: «моё», «цимус» и «твоя очередь» для друга. Игрок сам решает, видны ли в сторис его слова или только предмет.'],
        ],
        note: 'Любую карту можно пропустить. Тяжёлые карты помечены и не публикуются без согласия.',
      },
      insights: {
        label: 'Механика 2',
        title: 'Инсайты',
        text: 'Инсайт — это вклейка в книгу героя. Когда в доме набирается достаточно ответов, герой собирает их в короткий вывод о тебе и разбирает каждый ответ отдельно.',
        list: [
          'Первый инсайт дома — из первых трёх ответов, второй — из остальных карт дома.',
          'У Токсика иначе: один ответ — один инсайт.',
          'Каждая вклейка — карточка с полароидом сцены, заголовком вроде «Ты знаешь, какой день — твой, и уже идёшь к нему» и итогом.',
          'Вклейки собираются на полку из семи книг в кожаных переплётах — по одной на героя.',
          'Открыть инсайт стоит 1 кристалл. На старте у игрока 3 кристалла.',
        ],
        note: 'Сейчас тексты инсайтов написаны заранее. Дальше их будет писать ИИ на сервере по ответам игрока, формат тот же.',
        quote: '«Ты знаешь, какой день — твой, и уже идёшь к нему»',
      },
      story: {
        label: 'Механика 3',
        title: 'История',
        text: 'Вкладка «История» открывается после первого пройденного раунда. Это комнаты: отдельные сюжетные пространства вне основной колоды, где можно пройти глубже одну тему.',
        list: [
          'Комната открывается ключом, одна комната — один ключ. На старте у игрока 1 ключ.',
          'Сейчас в приложении три комнаты под замком с пометкой «скоро». Их содержание готовится.',
        ],
      },
    },
    economy: {
      kicker: '04 &nbsp;—&nbsp; ВАЛЮТА',
      h2: 'Кристаллы и ключи',
      items: [
        ['crystal', 'Кристаллы', 'Открывают инсайты', '1 кристалл — 1 инсайт. На старте 3.', false],
        ['key', 'Ключи', 'Открывают комнаты', '1 ключ — 1 комната. На старте 1.', false],
        ['plus', 'Обитель+', 'Подписка', 'Больше кристаллов и ключей.', true],
      ],
    },
    houses: {
      kicker: '05 &nbsp;—&nbsp; СЕМЬ ДОМОВ',
      h2: 'Семь героев. 42 карты.<br>Одна книга — о тебе.',
      lead: 'У каждого дома своё слово, свой вопрос и свой цветок в созвездии.',
      house: 'Дом',
      views4: ['СПЕРЕДИ', 'ПРОФИЛЬ', 'ПРОФИЛЬ', 'СЗАДИ'],
      views3: ['СПЕРЕДИ', 'ПРОФИЛЬ', 'СЗАДИ'],
      drag: 'Потяни, чтобы повернуть',
      prev: 'Предыдущий',
      next: 'Следующий',
      view: 'Ракурс',
    },
    who: {
      kicker: '06 &nbsp;—&nbsp; ДЛЯ КОГО',
      h2: 'Для кого',
      items: [
        'Тем, кто хочет лучше понять себя, но не готов к терапии или длинным тестам.',
        'Тем, кто ищет своих людей: ответы превращаются в сторис, а «твоя очередь» зовёт друга сыграть ту же карту.',
        'Тем, кто запускает своё дело и хочет разобраться, чего хочет и как действует.',
      ],
    },
    final: {
      h2: 'Это не тест.<br>Это игра, после которой хочется поговорить.',
      p: 'Твои ответы — твои. В сторис попадает только то, что ты решишь показать.',
      cta: 'Играть в браузере',
      stores: 'App Store и Google Play — скоро',
    },
    foot: { brand: 'О Б И Т Е Л Ь' },
  },
};

/* ── Семь домов и их герои (порядок — как в созвездии) ── */
const HEROES = [
  { slug: 'zen', name: 'Zen', c: '#e2cdb0', n: 4,
    word: { en: 'Stillness', ru: 'Тишина' }, q: { en: 'Who am I now?', ru: 'Кто я сейчас?' } },
  { slug: 'ever', name: 'Ever Green', c: '#9fc0ea', n: 4,
    word: { en: 'Dream', ru: 'Мечта' }, q: { en: 'What do I want?', ru: 'Чего я хочу?' } },
  { slug: 'prisma', name: 'Prisma', c: '#b493ee', n: 4,
    word: { en: 'Craft', ru: 'Дело' }, q: { en: 'What am I creating?', ru: 'Что я создаю?' } },
  { slug: 'techpriest', name: 'Tech Priest', c: '#d4dde6', n: 4,
    word: { en: 'System', ru: 'Система' }, q: { en: 'How do I act?', ru: 'Как я действую?' } },
  { slug: 'virgilia', name: 'Virgilia', c: '#e6b94f', n: 3,
    word: { en: 'Meaning', ru: 'Смысл' }, q: { en: 'How do I sound?', ru: 'Как я звучу?' } },
  { slug: 'phoenix', name: 'Phoenix', c: '#ffad5c', n: 4,
    word: { en: 'Fire', ru: 'Огонь' }, q: { en: 'How am I among people?', ru: 'Как я среди людей?' } },
  { slug: 'toxic', name: 'Toxic', c: '#3fe3e8', n: 4,
    word: { en: 'Truth', ru: 'Правда' }, q: { en: 'Where do I lie to myself?', ru: 'Где я себе вру?' } },
];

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
      desc: 'Obitel is an island of seven heroes and the Oracle. Three daily cards, story episodes and insights that add up to a book about you.',
    },
    nav: { about: 'About', houses: 'Houses', play: 'Play' },
    hero: {
      title: 'OBITEL',
      sub: 'An island of seven heroes and the Oracle. Three cards a day, story episodes — and a book about you.',
      cta: 'Play in browser',
      scroll: 'scroll',
    },
    about: {
      kicker: '01 &nbsp;—&nbsp; ABOUT',
      h2: 'A game where you discover yourself and find your people',
      lead: 'Obitel is an island where seven heroes and the Oracle live. Every day the Oracle draws you three cards, and the island’s big story unfolds episode by episode. The heroes turn your answers into insights — pages pasted into a book about&nbsp;you.',
      stats: [
        ['3', 'daily cards from the Oracle'],
        ['7', 'heroes — seven decks'],
        ['7', 'episodes in the first act'],
        ['2–3', 'minutes per card'],
      ],
      essenceTitle: 'The point',
      essence: [
        'It is not a test and not therapy. You talk about yourself through play: your answer appears on an object, a hero replies in their own voice, and in episodes you decide what to do. That makes it easier and more honest than a&nbsp;questionnaire.',
        'Every hero has a character, a deck and a question of their own. Your answers add up to a book of your path: not a diagnosis, but a portrait of what matters to you — and a double name built from your choices.',
      ],
    },
    start: {
      kicker: '02 &nbsp;—&nbsp; EPISODE 1',
      h2: '“Who am I?” — how it all begins',
      steps: [
        ['Sail to the island', 'The game makes three promises: you will learn which hero is like you, get your superpower and a unique double name.'],
        ['The bar and the Oracle', 'A man in a dark cloak sits down next to you. The island lighthouse has gone dark — that has never happened before.'],
        ['Seven houses', 'Each hero asks for help. You decide what to do — and get a skill card.'],
        ['Three skills of yours', 'Out of seven cards you pick the three that are most like you.'],
        ['The Obitel key', 'The key turns in the lock, and the lighthouse lights up in the colours of all seven houses.'],
      ],
    },
    mech: {
      kicker: '03 &nbsp;—&nbsp; HOW IT WORKS',
      h2: 'Daily cards, insights<br>and episodes',
      soon: 'soon',
      cards: {
        label: 'Mechanic 1',
        title: 'Daily cards',
        text: [
          'Every day the Oracle draws you three cards. A used card comes back in 8 hours, and you can get one more by watching an ad.',
          'Cards come from the heroes’ decks: one deck — one hero — one colour. No more than one card from each deck per day. The first decks are Virgilia’s “Cinema therapy”, Zen’s “Spiritual practices” and “Simple wisdom”.',
        ],
        parts: [
          ['Story', 'A small story with a real-life object and a question about you.'],
          ['Play + fact', 'A short game followed by a fun fact on the topic.'],
          ['Guess who', 'Guess a person from the clues — the caption is their profession.'],
          ['Truth or myth', 'A rare card: is what everyone says actually true?'],
          ['Recommendation', 'A film, a practice or a thought the hero picks just for you.'],
        ],
        note: 'One card takes two or three minutes, reading included. Any card can be skipped.',
      },
      insights: {
        label: 'Mechanic 2',
        title: 'Insights',
        text: 'An insight is a page pasted into a hero’s book. Answer three question cards from one deck, and the hero turns them into a short conclusion about you.',
        list: [
          'Insights are collectible: every hero has their own series of pages.',
          'Each page is a polaroid of the scene, a headline like “You know which day is yours, and you are already walking to it”, and a breakdown of your answers.',
          'Pages fill a shelf of seven leather-bound books — one per hero.',
        ],
        note: 'Your answers are yours. Only you decide whether to share them.',
        quote: '“You know which day is yours, and you are already walking to it”',
      },
      story: {
        label: 'Mechanic 3',
        title: 'Story',
        text: 'The island’s big story comes in episodes. Seven episodes make an act — the first season. Each episode takes one theme deeper than the cards do.',
        list: [
          'Episode 1 “Who am I?” — meet the island and its seven heroes. Finale: the Obitel key and your three skills.',
          'Episode 2 “Spirits of feelings” — a workshop where you learn to tell eight feelings apart, from joy to anticipation. Ever keeps the score, and Tech Priest’s android wakes up.',
          'Five more episodes of the first act follow, then act II.',
        ],
      },
    },
    economy: {
      kicker: '04 &nbsp;—&nbsp; ACCESS',
      h2: 'What is free<br>and what comes with a subscription',
      items: [
        ['card', 'Daily cards', 'Free', 'Three cards a day. Each comes back in 8 hours, one more for an ad.', false],
        ['key', 'Episodes', 'First one free', 'Episode 1 “Who am I?” is open to everyone. The rest open with a key.', false],
        ['plus', 'Obitel+', 'Subscription', 'All episodes, premium decks and any deck in full.', true],
      ],
    },
    houses: {
      kicker: '05 &nbsp;—&nbsp; SEVEN HOUSES',
      h2: 'Seven heroes. Seven decks.<br>One book — about you.',
      lead: 'Every house has its own word, its own question, its own deck and its own colour in the lighthouse.',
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
        'For those looking for their people: share a card or a finished episode and invite a friend to the island.',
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
      desc: 'Обитель — остров семи героев и Оракула. Три карты в день, истории-эпизоды и инсайты, из которых складывается книга о тебе.',
    },
    nav: { about: 'Об игре', houses: 'Дома', play: 'Играть' },
    hero: {
      title: 'ОБИТЕЛЬ',
      sub: 'Остров семи героев и Оракула. Три карты в день, истории-эпизоды — и книга о тебе.',
      cta: 'Играть в браузере',
      scroll: 'листай',
    },
    about: {
      kicker: '01 &nbsp;—&nbsp; ОБ ИГРЕ',
      h2: 'Игра, в которой ты узнаёшь себя и находишь своих людей',
      lead: 'Обитель — остров, где живут семь героев и Оракул. Каждый день Оракул тянет тебе три карты, а на острове идёт большая история — по эпизодам. Из твоих ответов герои собирают инсайты — вклейки в книгу о&nbsp;тебе.',
      stats: [
        ['3', 'карты дня от Оракула'],
        ['7', 'героев — семь колод'],
        ['7', 'эпизодов в первом акте'],
        ['2–3', 'минуты на одну карту'],
      ],
      essenceTitle: 'Суть',
      essence: [
        'Это не тест и не психотерапия. О себе здесь говоришь через игру: ответ появляется на предмете, герой отвечает своей репликой, а в эпизодах ты сам решаешь, как поступить. Так говорить о себе проще и честнее, чем в&nbsp;анкете.',
        'У каждого героя свой характер, своя колода и свой вопрос. Из ответов складывается книга пути: не диагноз, а портрет того, что для тебя важно, — и двойное имя, которое собирается из твоих поступков.',
      ],
    },
    start: {
      kicker: '02 &nbsp;—&nbsp; ЭПИЗОД 1',
      h2: '«Кто я?» — как всё начинается',
      steps: [
        ['Плывёшь на остров', 'Игра сразу обещает: ты узнаешь, кто из героев похож на тебя, получишь свою суперсилу и уникальное двойное имя.'],
        ['Бар и Оракул', 'Рядом садится человек в тёмном плаще. Маяк острова погас — такого не было никогда.'],
        ['Семь домов', 'Каждый герой просит о помощи. Ты решаешь, как поступить, — и получаешь карту навыка.'],
        ['Три навыка о тебе', 'Из семи карт выбираешь три, которые лучше всего про тебя.'],
        ['Ключ Обители', 'Ключ входит в скважину, маяк загорается цветами всех семи домов.'],
      ],
    },
    mech: {
      kicker: '03 &nbsp;—&nbsp; КАК УСТРОЕНО',
      h2: 'Карты дня, инсайты<br>и эпизоды',
      soon: 'скоро',
      cards: {
        label: 'Механика 1',
        title: 'Карты дня',
        text: [
          'Каждый день Оракул тянет тебе три карты. Использованная карта возвращается через 8 часов, а ещё одну можно получить за просмотр рекламы.',
          'Карты берутся из колод героев: одна колода — один герой — один цвет. За день не больше одной карты из каждой колоды. Первые колоды — «Кинотерапия» Вергилии, «Духовные практики» Зен и «Простая мудрость».',
        ],
        parts: [
          ['Сторис', 'Маленькая история с предметом из настоящей жизни и вопросом о тебе.'],
          ['Игра + факт', 'Короткая игра, после неё — интересный факт по теме.'],
          ['Угадай кто', 'Угадываешь человека по подсказкам, подпись — его профессия.'],
          ['Правда или миф', 'Редкая карта: верно ли то, что все повторяют?'],
          ['Рекомендация', 'Фильм, практика или мысль, которую герой советует именно тебе.'],
        ],
        note: 'Одна карта — две-три минуты вместе с чтением. Любую карту можно пропустить.',
      },
      insights: {
        label: 'Механика 2',
        title: 'Инсайты',
        text: 'Инсайт — это вклейка в книгу героя. Ответь на три карты-вопроса из одной колоды, и герой соберёт из них короткий вывод о тебе.',
        list: [
          'Инсайты коллекционируются: у каждого героя своя серия вклеек.',
          'Каждая вклейка — полароид сцены, заголовок вроде «Ты знаешь, какой день — твой, и уже идёшь к нему» и разбор твоих ответов.',
          'Вклейки собираются на полку из семи книг в кожаных переплётах — по одной на героя.',
        ],
        note: 'Твои ответы — твои. Делиться или нет, решаешь только ты.',
        quote: '«Ты знаешь, какой день — твой, и уже идёшь к нему»',
      },
      story: {
        label: 'Механика 3',
        title: 'История',
        text: 'Большая история острова идёт эпизодами. Семь эпизодов — это акт, первый сезон. В каждом эпизоде ты проходишь одну тему глубже, чем в картах.',
        list: [
          'Эпизод 1 «Кто я?» — знакомство с островом и семью героями. Финал: ключ Обители и твои три навыка.',
          'Эпизод 2 «Духи чувств» — мастерская, где учатся различать восемь чувств: от радости до ожидания. Эвер ведёт табло, а у Техножреца просыпается андроид.',
          'Дальше — ещё пять эпизодов первого акта, потом акт II.',
        ],
      },
    },
    economy: {
      kicker: '04 &nbsp;—&nbsp; ДОСТУП',
      h2: 'Что бесплатно,<br>а что с подпиской',
      items: [
        ['card', 'Карты дня', 'Бесплатно', 'Три карты в день. Каждая возвращается через 8 часов, ещё одна — за рекламу.', false],
        ['key', 'Эпизоды', 'Первый бесплатно', 'Эпизод 1 «Кто я?» открыт всем. Остальные открываются ключом.', false],
        ['plus', 'Обитель+', 'Подписка', 'Все эпизоды, премиальные колоды и любая колода целиком.', true],
      ],
    },
    houses: {
      kicker: '05 &nbsp;—&nbsp; СЕМЬ ДОМОВ',
      h2: 'Семь героев. Семь колод.<br>Одна книга — о тебе.',
      lead: 'У каждого дома своё слово, свой вопрос, своя колода и свой цвет на маяке.',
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
        'Тем, кто ищет своих людей: делишься картой или пройденным эпизодом и зовёшь друга на остров.',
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
  { slug: 'zen', name: 'Zen', c: '#eeb0bc', n: 4,
    word: { en: 'Stillness', ru: 'Тишина' }, q: { en: 'Who am I now?', ru: 'Кто я сейчас?' } },
  { slug: 'ever', name: 'Ever Green', c: '#1f6a3a', n: 4,
    word: { en: 'Dream', ru: 'Мечта' }, q: { en: 'What do I want?', ru: 'Чего я хочу?' } },
  { slug: 'prisma', name: 'Prisma', c: '#9cc4f0', n: 4,
    word: { en: 'Craft', ru: 'Дело' }, q: { en: 'What am I creating?', ru: 'Что я создаю?' } },
  { slug: 'techpriest', name: 'Tech Priest', c: '#a9b4c2', n: 4,
    word: { en: 'System', ru: 'Система' }, q: { en: 'How do I act?', ru: 'Как я действую?' } },
  { slug: 'virgilia', name: 'Virgilia', c: '#8a6ad8', n: 3,
    word: { en: 'Meaning', ru: 'Смысл' }, q: { en: 'How do I sound?', ru: 'Как я звучу?' } },
  { slug: 'phoenix', name: 'Phoenix', c: '#d8402e', n: 4,
    word: { en: 'Fire', ru: 'Огонь' }, q: { en: 'How am I among people?', ru: 'Как я среди людей?' } },
  { slug: 'toxic', name: 'Toxic', c: '#1f9a9a', n: 4,
    word: { en: 'Truth', ru: 'Правда' }, q: { en: 'Where do I lie to myself?', ru: 'Где я себе вру?' } },
];

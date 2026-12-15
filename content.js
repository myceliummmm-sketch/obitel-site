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
      desc: 'Obitel is a game about understanding yourself. Seven heroes of an island ask you questions through daily cards and story episodes, and your answers add up to a book about you.',
    },
    nav: { about: 'About', houses: 'Heroes', play: 'Play' },
    hero: {
      title: 'OBITEL',
      sub: 'A game about understanding yourself. Every day the heroes of the island give you three question cards — and your answers add up to a book about you.',
      cta: 'Play in browser',
      scroll: 'scroll',
    },
    about: {
      kicker: '01 &nbsp;—&nbsp; ABOUT',
      h2: 'A game where you discover yourself and find your people',
      lead: 'Obitel is a game for your phone and browser. It takes place on an island where seven heroes live, together with the Oracle — the guide who brought you there. The game has two modes: daily cards with questions about you, and the island’s big story in&nbsp;episodes.',
      stats: [
        ['3', 'question cards every day'],
        ['7', 'heroes, each with a theme'],
        ['7', 'story episodes in season one'],
        ['2–3', 'minutes per card'],
      ],
      modes: {
        cards: { tag: 'Every day · 2–3 minutes', title: 'Daily cards',
          text: 'The Oracle draws you three cards. Each has a short story and a question about you. You answer — and a hero turns it into a conclusion that goes into a book about you.',
          list: ['3 cards a day, a new one every 8 hours', 'Cards come from seven heroes, each with a theme', 'Any card can be skipped'] },
        story: { tag: 'Episodes · like a series', title: 'The story',
          text: 'The island’s lighthouse has gone dark, and only you can light it again. In episodes you help the heroes, make decisions — and find out who you are.',
          list: ['Episode 1 “Who am I?” — meet the island and its heroes', 'Episode 2 “Spirits of feelings” — learning to read your feelings', '7 episodes in season one'] },
      },
      essenceTitle: 'The point',
      essence: [
        'It is not a test and not therapy. You don’t fill in a questionnaire — you play: you pick an answer, a hero reacts to it, and in the story you decide what to do. Talking about yourself through play is easier and more&nbsp;honest.',
        'Each hero covers one theme: feelings, dreams, work, the way you act, self-expression, people, honesty with yourself. Your answers build a portrait of what matters to you — not a diagnosis or a label. Based on your choices, the game also gives you a personal two-word name.',
      ],
    },
    start: {
      kicker: '02 &nbsp;—&nbsp; EPISODE 1',
      h2: 'Episode 1 “Who am I?”: how the game begins',
      steps: [
        ['You sail to the island', 'At the start the game promises three things: you will find out which of the seven heroes you are like, discover your strength and get a personal two-word name.'],
        ['You meet the Oracle', 'In a bar a man in a dark cloak sits down next to you — the Oracle. He tells you the island’s lighthouse has gone dark. The only way to light it again is to help the people who live there.'],
        ['You help seven heroes', 'Each hero has a problem. You choose how to help, and your choice shows which skill is strongest in you. Every time you help, you get a skill card.'],
        ['You pick three skills', 'Out of the seven cards you keep the three that are most like you.'],
        ['The lighthouse shines again', 'You get the key to the island, and the lighthouse lights up in the colours of all seven heroes.'],
      ],
    },
    mech: {
      kicker: '02 &nbsp;—&nbsp; HOW IT WORKS',
      h2: 'Cards, conclusions about you<br>and the story',
      soon: 'soon',
      cards: {
        label: 'Part 1',
        title: 'Daily cards',
        text: [
          'Every day the Oracle gives you three cards. Each has a small story and a question about you. Once you answer, a new card arrives in 8 hours. You can get one more by watching an ad.',
          'Every card comes from one of the heroes. Each hero has their own set of cards (a deck) on their theme, and their own colour. The first decks are “Cinema therapy” (questions through films), “Spiritual practices” and “Simple wisdom”.',
        ],
        deckTitle: 'A few cards from the decks',
        deck: [
          ['03', 'zen', 'Zen', 'Touch', 'a book of fabric samples', 'Imagine your life right now by touch. What does it feel like?'],
          ['12', 'ever', 'Ever', 'The Lab', 'a flask with a question', 'If you could research anything at all — what would it be?'],
          ['15', 'prisma', 'Prisma', 'The Campfire', 'a box of matches', 'Evening, fire, a warm blanket. Who would you invite to your campfire?'],
          ['27', 'techpriest', 'Tech Priest', 'Sight', 'a frame in the viewfinder', 'If you shot your life right now in one frame — what would be in it?'],
          ['29', 'virgilia', 'Virgilia', 'Insight', 'a misted-up mirror', 'What did you realise recently that you can’t unsee anymore?'],
          ['41', 'phoenix', 'Phoenix', 'I am legend', 'a clapperboard', 'Camera, action. Describe a scene from a film about future you.'],
          ['13', 'toxic', 'Toxic', 'The Epitaph', 'what friends will write', 'What would you want your friends to write on your gravestone?'],
        ],
        parts: [
          ['Story', 'A short story about a real-life situation and a question: what would you do?'],
          ['Play + fact', 'A mini game followed by a fun fact on the topic.'],
          ['Guess who', 'Guess from the clues which person the card is about.'],
          ['Truth or myth', 'Check whether what everyone keeps saying is actually true.'],
          ['Advice', 'A film, a practice or a thought the hero recommends to you.'],
        ],
        note: 'Card types: story, mini game with a fact, guess who, truth or myth, advice. One card takes two or three minutes, any card can be skipped.',
      },
      insights: {
        label: 'Part 2',
        title: 'Conclusions about you',
        text: 'Every three cards you play bring an insight. You pick which of the seven heroes makes it — and the hero turns your answers into a short conclusion about you.',
        list: [
          'The rarity of an insight is decided by a roulette: from common to legendary.',
          'Every insight is a page you paste in: a frame from the card, the main line and a breakdown of your answers.',
          'The pages line up into a ribbon and fill your Book of insights. The more you answer, the sharper the portrait.',
        ],
        book: 'Book<br>of insights', ready: 'Insight ready', roulTitle: 'Rarity roulette',
        rar: [['Common', 40], ['Uncommon', 30], ['Rare', 20], ['Mythic', 7], ['Legendary', 3]],
        inserts: [
          ['03', 'zen', 'You know which day is <em>yours</em>, and you are already walking to it.', 'Rare · Zen · insight 1', 2],
          ['12', 'ever', 'You light up for what <em>grows</em>: ideas, people, work.', 'Uncommon · Ever · insight 1', 1],
          ['41', 'phoenix', 'You are the <em>first</em> to step out to people.', 'Legendary · Phoenix · insight 1', 4],
        ],
        note: 'Only you see your answers. You decide what to share.',
        quote: '“You know which day is yours, and you are already walking to it”',
      },
      story: {
        label: 'Part 3',
        title: 'The story',
        text: 'Besides the cards, the game has a big story about the island. It comes out in episodes, like a series: seven episodes make one season. In an episode you don’t just answer — you make decisions in the plot.',
        list: [
          'Episode 1 “Who am I?” — you get to know the island and its heroes, help each of them and find out your three main skills.',
          'Episode 2 “Spirits of feelings” — you learn to tell your feelings apart: the game shows eight basic ones, from joy to anticipation.',
          'Then five more episodes of season one, and after that season two.',
        ],
        path: { ep: 'episode', titles: ['Who am I?', 'Spirits of feelings', 'The Garden', 'Soon', 'Soon', 'Soon', 'Soon'], next: 'Season two' },
      },
    },
    economy: {
      kicker: '04 &nbsp;—&nbsp; ACCESS',
      h2: 'What is free<br>and what you pay for',
      items: [
        ['card', 'Daily cards', 'Free', 'Three cards a day. A new one arrives 8 hours after you answer, and one more for watching an ad.', false],
        ['key', 'Episodes', 'First one free', 'Episode 1 “Who am I?” is free for everyone. The following episodes are paid.', false],
        ['plus', 'Obitel+', 'Subscription', 'All episodes and all decks in full, premium ones included.', true],
      ],
    },
    houses: {
      kicker: '03 &nbsp;—&nbsp; SEVEN HEROES',
      h2: 'Seven heroes — seven themes<br>to discover yourself in',
      lead: 'Each hero lives in their own house on the island and covers one theme: their cards are questions about it. Use the arrows to meet them all.',
      house: 'Theme',
      views4: ['FRONT', 'PROFILE', 'PROFILE', 'BACK'],
      views3: ['FRONT', 'PROFILE', 'BACK'],
      drag: 'Drag to rotate',
      prev: 'Previous',
      next: 'Next',
      view: 'View',
    },
    who: {
      kicker: '04 &nbsp;—&nbsp; FOR WHOM',
      h2: 'Who it is for',
      items: [
        'For those who want to understand themselves better but are not ready for therapy or long tests.',
        'For those who love a good story: the island, seven heroes and the mystery of the lighthouse that went dark.',
        'For those starting their own thing who want to figure out what they want and how they act.',
      ],
    },
    final: {
      h2: 'The island’s lighthouse has gone dark.<br>Only you can light it again.',
      p: 'The Oracle is already waiting. Seven heroes need your help.',
      cta: 'Play in browser',
      stores: 'App Store and Google Play — soon',
    },
    foot: { brand: 'O B I T E L' },
  },

  /* ─────────────── РУССКИЙ ─────────────── */
  ru: {
    meta: {
      title: 'Обитель — игра, в которой ты узнаёшь себя и находишь своих людей',
      desc: 'Обитель — игра о том, как понять себя. Семь героев острова задают тебе вопросы через карты дня и сюжетные эпизоды, а из твоих ответов собирается книга о тебе.',
    },
    nav: { about: 'Об игре', houses: 'Герои', play: 'Играть' },
    hero: {
      title: 'ОБИТЕЛЬ',
      sub: 'Игра о том, как понять себя. Каждый день герои острова дают тебе три карты с вопросами — а из ответов собирается книга о тебе.',
      cta: 'Играть в браузере',
      scroll: 'листай',
    },
    about: {
      kicker: '01 &nbsp;—&nbsp; ОБ ИГРЕ',
      h2: 'Игра, в которой ты узнаёшь себя и находишь своих людей',
      lead: 'Обитель — игра для телефона и браузера. Действие идёт на острове, где живут семь героев и Оракул — проводник, который тебя туда привёз. В игре два режима: карты дня с вопросами о тебе и большая история острова по&nbsp;эпизодам.',
      stats: [
        ['3', 'карты с вопросами каждый день'],
        ['7', 'героев, у каждого своя тема'],
        ['7', 'сюжетных эпизодов в первом сезоне'],
        ['2–3', 'минуты на одну карту'],
      ],
      modes: {
        cards: { tag: 'Каждый день · 2–3 минуты', title: 'Карты дня',
          text: 'Оракул вытягивает тебе три карты. На каждой — короткая история и вопрос о тебе. Ты отвечаешь, а герой делает из ответа вывод, который вклеивается в книгу о тебе.',
          list: ['3 карты в день, новая — через 8 часов', 'Карты от семи героев, у каждого своя тема', 'Любую карту можно пропустить'] },
        story: { tag: 'Эпизоды · как сериал', title: 'Сюжет',
          text: 'Маяк острова погас, и зажечь его можешь только ты. В эпизодах ты помогаешь героям, принимаешь решения — и узнаёшь, какой ты.',
          list: ['Эпизод 1 «Кто я?» — знакомство с островом и героями', 'Эпизод 2 «Духи чувств» — учишься понимать свои чувства', '7 эпизодов в первом сезоне'] },
      },
      essenceTitle: 'Суть',
      essence: [
        'Это не тест и не психотерапия. Ты не заполняешь анкету, а играешь: выбираешь ответ, герой на него реагирует, а в сюжете ты сам решаешь, как поступить. Через игру говорить о себе проще и&nbsp;честнее.',
        'Каждый герой отвечает за свою тему: чувства, мечты, дело, поступки, самовыражение, общение, честность с собой. Из ответов складывается портрет того, что для тебя важно, — не диагноз и не ярлык. А по твоим выборам игра даёт тебе личное имя из двух слов.',
      ],
    },
    start: {
      kicker: '02 &nbsp;—&nbsp; ЭПИЗОД 1',
      h2: 'Эпизод 1 «Кто я?»: с чего начинается игра',
      steps: [
        ['Ты приплываешь на остров', 'В начале игра обещает: ты узнаешь, на кого из семи героев похож, найдёшь свою сильную сторону и получишь личное имя из двух слов.'],
        ['Встречаешь Оракула', 'В баре к тебе подсаживается человек в тёмном плаще — Оракул. Он рассказывает, что маяк острова погас. Зажечь его снова можно, только если помочь жителям.'],
        ['Помогаешь семи героям', 'У каждого героя своя проблема. Ты выбираешь, как помочь, и твой выбор показывает, какой навык у тебя сильнее. За каждую помощь — карта навыка.'],
        ['Выбираешь три навыка', 'Из семи полученных карт оставляешь три, которые больше всего похожи на тебя.'],
        ['Маяк загорается', 'Ты получаешь ключ от острова, и маяк снова светит — цветами всех семи героев.'],
      ],
    },
    mech: {
      kicker: '02 &nbsp;—&nbsp; КАК УСТРОЕНО',
      h2: 'Карты, выводы о тебе<br>и сюжет',
      soon: 'скоро',
      cards: {
        label: 'Часть 1',
        title: 'Карты дня',
        text: [
          'Каждый день Оракул выдаёт тебе три карты. На каждой — маленькая история и вопрос о тебе. Когда ответишь, новая карта придёт через 8 часов. Ещё одну можно получить за просмотр рекламы.',
          'Каждая карта — от одного из героев. У каждого героя свой набор карт (колода) на свою тему и свой цвет. Первые колоды: «Кинотерапия» (вопросы через фильмы), «Духовные практики» и «Простая мудрость».',
        ],
        deckTitle: 'Несколько карт из колод',
        deck: [
          ['03', 'zen', 'Зен', 'Осязание', 'книга образцов ткани', 'Представь свою жизнь сейчас на ощупь. Какое это ощущение?'],
          ['12', 'ever', 'Эвер', 'Лаба', 'колба с вопросом', 'Если бы можно было исследовать что угодно — что бы ты выбрал?'],
          ['15', 'prisma', 'Призма', 'Костёр', 'спичечный коробок', 'Вечер, огонь, тёплый плед. Кого ты позовёшь к своему костру?'],
          ['27', 'techpriest', 'Техножрец', 'Зрение', 'кадр в видоискателе', 'Если снять твою жизнь сейчас одним кадром — что в нём будет?'],
          ['29', 'virgilia', 'Вергилия', 'Инсайт', 'запотевшее зеркало', 'Что ты недавно понял — и теперь уже не можешь развидеть?'],
          ['41', 'phoenix', 'Феникс', 'Я легенда', 'хлопушка', 'Камера, мотор. Опиши сцену из фильма о тебе в будущем.'],
          ['13', 'toxic', 'Токсик', 'Надгробие', 'что напишут друзья', 'Что бы ты хотел прочитать на своём надгробии — от друзей?'],
        ],
        parts: [
          ['История', 'Короткая история о жизненной ситуации и вопрос: а как поступил бы ты?'],
          ['Игра + факт', 'Мини-игра, а после неё — интересный факт по теме.'],
          ['Угадай кто', 'По подсказкам угадываешь, о каком человеке речь.'],
          ['Правда или миф', 'Проверяешь, правда ли то, что все повторяют.'],
          ['Совет', 'Фильм, практика или мысль, которую герой советует именно тебе.'],
        ],
        note: 'Виды карт: история, мини-игра с фактом, угадай кто, правда или миф, совет. Одна карта — две-три минуты, любую можно пропустить.',
      },
      insights: {
        label: 'Часть 2',
        title: 'Выводы о тебе',
        text: 'Каждые три сыгранные карты дают инсайт. Ты сам выбираешь, кто из семи героев его сделает, — и герой собирает из твоих ответов короткий вывод о тебе.',
        list: [
          'Редкость инсайта выпадает в рулетке: от обычного до легендарного.',
          'Каждый инсайт — вклейка: кадр с карты, главная фраза и разбор твоих ответов.',
          'Вклейки складываются в ленту и в «Книгу инсайтов». Чем больше отвечаешь, тем точнее портрет.',
        ],
        book: 'Книга<br>инсайтов', ready: 'Инсайт готов', roulTitle: 'Рулетка редкости',
        rar: [['Обычный', 40], ['Необычный', 30], ['Редкий', 20], ['Мифический', 7], ['Легендарный', 3]],
        inserts: [
          ['03', 'zen', 'Ты знаешь, какой день — <em>твой</em>, и уже идёшь к нему.', 'Редкий · Зен · инсайт 1', 2],
          ['12', 'ever', 'Тебя зажигает то, что <em>растёт</em>: идеи, люди, дело.', 'Необычный · Эвер · инсайт 1', 1],
          ['41', 'phoenix', 'Ты выходишь к людям <em>первым</em>.', 'Легендарный · Феникс · инсайт 1', 4],
        ],
        note: 'Твои ответы видишь только ты. Чем поделиться, решаешь сам.',
        quote: '«Ты знаешь, какой день — твой, и уже идёшь к нему»',
      },
      story: {
        label: 'Часть 3',
        title: 'Сюжет',
        text: 'Кроме карт, в игре есть большая история острова. Она выходит эпизодами, как сериал: семь эпизодов — один сезон. В эпизоде ты не просто отвечаешь, а принимаешь решения по сюжету.',
        list: [
          'Эпизод 1 «Кто я?» — знакомишься с островом и героями, помогаешь каждому и узнаёшь свои три главных навыка.',
          'Эпизод 2 «Духи чувств» — учишься различать свои чувства: игра показывает восемь основных, от радости до ожидания.',
          'Дальше — ещё пять эпизодов первого сезона, потом второй сезон.',
        ],
        path: { ep: 'эпизод', titles: ['Кто я?', 'Духи чувств', 'Сад', 'Скоро', 'Скоро', 'Скоро', 'Скоро'], next: 'Второй сезон' },
      },
    },
    economy: {
      kicker: '04 &nbsp;—&nbsp; ДОСТУП',
      h2: 'Что бесплатно,<br>а что платно',
      items: [
        ['card', 'Карты дня', 'Бесплатно', 'Три карты в день. Новая приходит через 8 часов после ответа, ещё одна — за просмотр рекламы.', false],
        ['key', 'Эпизоды', 'Первый бесплатно', 'Эпизод 1 «Кто я?» бесплатный для всех. Следующие эпизоды — платные.', false],
        ['plus', 'Обитель+', 'Подписка', 'Все эпизоды и все колоды целиком, включая премиальные.', true],
      ],
    },
    houses: {
      kicker: '03 &nbsp;—&nbsp; СЕМЬ ГЕРОЕВ',
      h2: 'Семь героев — семь тем,<br>в которых ты узнаёшь себя',
      lead: 'Каждый герой живёт на острове в своём доме и отвечает за одну тему: его карты — вопросы о ней. Листай стрелками, чтобы познакомиться со всеми.',
      house: 'Тема',
      views4: ['СПЕРЕДИ', 'ПРОФИЛЬ', 'ПРОФИЛЬ', 'СЗАДИ'],
      views3: ['СПЕРЕДИ', 'ПРОФИЛЬ', 'СЗАДИ'],
      drag: 'Потяни, чтобы повернуть',
      prev: 'Предыдущий',
      next: 'Следующий',
      view: 'Ракурс',
    },
    who: {
      kicker: '04 &nbsp;—&nbsp; ДЛЯ КОГО',
      h2: 'Для кого',
      items: [
        'Тем, кто хочет лучше понять себя, но не готов к терапии или длинным тестам.',
        'Тем, кому интересна история Обители: остров, семь героев и тайна погасшего маяка.',
        'Тем, кто запускает своё дело и хочет разобраться, чего хочет и как действует.',
      ],
    },
    final: {
      h2: 'Маяк острова погас.<br>Зажечь его можешь только ты.',
      p: 'Оракул уже ждёт. Семь героев ждут твоей помощи.',
      cta: 'Играть в браузере',
      stores: 'App Store и Google Play — скоро',
    },
    foot: { brand: 'О Б И Т Е Л Ь' },
  },
};

/* ── Семь домов и их герои (порядок — как в созвездии) ── */
const HEROES = [
  { slug: 'zen', name: { en: 'Zen', ru: 'Зен' }, say: { en: 'Shh, don’t rush — nobody is ever late here. I’m Zen. I used to fire people for a living, now I bring them back together. I’ll help you stop for a moment and hear what you really feel.', ru: 'Тише, не спеши — здесь никто никуда не опаздывает. Я Зен. Раньше увольняла людей, а теперь свожу их обратно. Помогу тебе остановиться и услышать, что ты на самом деле чувствуешь.' }, about: { en: 'Keeper of the garden. Helps you slow down and notice what you feel.', ru: 'Хранительница сада. Помогает остановиться и заметить, что ты чувствуешь.' }, theme: { en: 'Cards about what you feel right now.', ru: 'Карты о том, что ты чувствуешь прямо сейчас.' }, c: '#eeb0bc', n: 4,
    word: { en: 'Stillness', ru: 'Тишина' }, q: { en: 'Who am I now?', ru: 'Кто я сейчас?' } },
  { slug: 'ever', name: { en: 'Ever Green', ru: 'Эвер' }, say: { en: 'Hi! I’m Ever — a dreamer and an entrepreneur. There are sixty-four ideas for the island on my wall already. I’ll help you figure out what you really want — and believe you can pull it off.', ru: 'Привет! Я Эвер — мечтатель и предприниматель. У меня на стене уже шестьдесят четыре идеи для острова. Помогу тебе понять, чего ты хочешь на самом деле, — и поверить, что это реально.' }, about: { en: 'The island’s dreamer. Imagines what the island will become and invites everyone to dream along.', ru: 'Мечтатель острова. Придумывает, каким станет остров, и зовёт мечтать вместе.' }, theme: { en: 'Cards about what you really want.', ru: 'Карты о том, чего ты на самом деле хочешь.' }, c: '#1f6a3a', n: 4,
    word: { en: 'Dream', ru: 'Мечта' }, q: { en: 'What do I want?', ru: 'Чего я хочу?' } },
  { slug: 'prisma', name: { en: 'Prisma', ru: 'Призма' }, say: { en: 'One sec, finishing a plan — twenty-third this week. I’m Prisma, the island’s product manager: I turn ideas into plans and gather people around them. I’ll help you see what you’re building and how to finish it.', ru: 'Секунду, допишу план — двадцать третий за неделю. Я Призма, продакт острова: превращаю идеи в планы и собираю под них людей. Помогу разобраться, что ты создаёшь и как довести это до конца.' }, about: { en: 'Turns ideas into plans and gathers people around them. Busy building the island’s first ship.', ru: 'Превращает идеи в планы и собирает под них людей. Сейчас строит первый корабль острова.' }, theme: { en: 'Cards about your work and what you create.', ru: 'Карты о твоём деле и о том, что ты создаёшь.' }, c: '#9cc4f0', n: 4,
    word: { en: 'Craft', ru: 'Дело' }, q: { en: 'What am I creating?', ru: 'Что я создаю?' } },
  { slug: 'techpriest', name: { en: 'Tech Priest', ru: 'Техножрец' }, say: { en: 'Quiet… someone here is waking up. I’m Tech Priest, an engineer. I build machines — and show them the off switch right away. I’ll help you understand how you act and make decisions.', ru: 'Тише… у меня тут кое-кто просыпается. Я Техножрец, инженер. Собираю машины — и сразу показываю им, где кнопка «выкл». Помогу понять, как ты действуешь и принимаешь решения.' }, about: { en: 'The inventor. Builds machines in his workshop and figures out how everything works — you included.', ru: 'Изобретатель. Собирает машины в мастерской и разбирается, как всё устроено, — в том числе ты.' }, theme: { en: 'Cards about how you act and make decisions.', ru: 'Карты о том, как ты действуешь и принимаешь решения.' }, c: '#a9b4c2', n: 4,
    word: { en: 'System', ru: 'Система' }, q: { en: 'How do I act?', ru: 'Как я действую?' } },
  { slug: 'virgilia', name: { en: 'Virgilia', ru: 'Вергилия' }, say: { en: 'I write down everything that happens here — in a hundred years someone will read it. I’m Virgilia, keeper of the island’s memory and a big film lover. I’ll help you hear what truly matters to you.', ru: 'Я записываю всё, что здесь происходит, — через сто лет это прочтут. Я Вергилия, хранительница памяти острова и большая любительница кино. Помогу услышать, что для тебя по-настоящему важно.' }, about: { en: 'Keeps the island’s memory: stories, films and words worth saving. Her deck is “Cinema therapy”.', ru: 'Хранит память острова: истории, фильмы и слова, которые стоит сберечь. Её колода — «Кинотерапия».' }, theme: { en: 'Cards about how you express yourself and what matters to you.', ru: 'Карты о том, как ты выражаешь себя и что для тебя важно.' }, c: '#8a6ad8', n: 3,
    word: { en: 'Meaning', ru: 'Смысл' }, q: { en: 'How do I sound?', ru: 'Как я звучу?' } },
  { slug: 'phoenix', name: { en: 'Phoenix', ru: 'Феникс' }, say: { en: 'Yo! I’m Phoenix, the island’s marketer. Big party tomorrow — a hundred invites already flew out, it’s gonna be epic! I’ll help you see who you are among people and how to find your crowd.', ru: 'Йо! Я Феникс, маркетолог острова. Завтра праздник — сто приглашений уже улетели, будет бомба! Помогу понять, какой ты среди людей и как найти своих.' }, about: { en: 'The life of the party. Throws the island’s festivals and knows how people find each other.', ru: 'Душа компании. Устраивает праздники острова и знает, как люди находят друг друга.' }, theme: { en: 'Cards about who you are among people.', ru: 'Карты о том, какой ты среди людей.' }, c: '#d8402e', n: 4,
    word: { en: 'Fire', ru: 'Огонь' }, q: { en: 'How am I among people?', ru: 'Как я среди людей?' } },
  { slug: 'toxic', name: { en: 'Toxic', ru: 'Токсик' }, say: { en: 'Don’t expect compliments. I’m Toxic — I say the truth when everyone else stays quiet. I’ll help you see where you lie to yourself. It won’t be pleasant. But it will be useful.', ru: 'Не жди комплиментов. Я Токсик — говорю правду, когда все молчат. Помогу увидеть, где ты сам себе врёшь. Будет неприятно. Зато полезно.' }, about: { en: 'Says the truth to your face, even the awkward kind. Helps you see what you hide from yourself.', ru: 'Говорит правду в лицо, даже неудобную. Помогает увидеть то, что ты от себя прячешь.' }, theme: { en: 'Cards about where you fool yourself.', ru: 'Карты о том, где ты сам себя обманываешь.' }, c: '#1f9a9a', n: 4,
    word: { en: 'Truth', ru: 'Правда' }, q: { en: 'Where do I lie to myself?', ru: 'Где я себе вру?' } },
];

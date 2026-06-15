const STORAGE_KEYS = {
  users: "zerocoder_insight_users",
  session: "zerocoder_insight_session",
  analyses: "zerocoder_insight_analyses"
};

const USER_ROLES = ["Куратор", "Методист", "Продажи", "Руководитель"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const categoryRules = [
  {
    name: "Формат сдачи домашнего задания",
    keywords: [
      "домашнее задание", "дз", "архив", "zip", "папка проекта",
      "что сдавать", "прикрепить", "скриншоты", "ссылка на результат"
    ]
  },
  {
    name: "Установка и настройка ПО",
    keywords: [
      "не устанавливается", "установка", "установить", "скачать", "windows",
      "mac", "ошибка установки", "smartscreen", "не запускается"
    ]
  },
  {
    name: "Инструменты разработки",
    keywords: [
      "opencode", "codex", "cursor", "claude code", "терминал",
      "main.py", "репозиторий"
    ]
  },
  {
    name: "API и токены",
    keywords: [
      "api", "токен", "ключ", "модель", "proxy api", "лимиты",
      "цены", "доступ"
    ]
  },
  {
    name: "Публикация сайта / хостинг",
    keywords: [
      "хостинг", "beget", "pythonanywhere", "flask", "сайт",
      "деплой", "публикация", "hello from flask"
    ]
  },
  {
    name: "WordPress",
    keywords: [
      "wordpress", "gutenberg", "блок", "хедер", "рубрика",
      "страница", "шаблон", "site title"
    ]
  },
  {
    name: "Ошибки в коде",
    keywords: [
      "ошибка", "traceback", "pip", "npm", "библиотека",
      "import", "module not found", "не работает код"
    ]
  }
];

const demoQuestions = [
  {
    icon: "ZIP",
    title: "ZIP-архив и папка проекта",
    topic: "Сдача домашнего задания",
    source: "Домашнее задание",
    question: "Подскажите, пожалуйста, что именно сдавать в домашнем задании: ZIP-архив со всей папкой проекта, отдельные файлы, скриншоты или ссылку на результат?"
  },
  {
    icon: "</>",
    title: "OpenCode или Codex",
    topic: "AI-инструменты для разработки",
    source: "Чат",
    question: "В уроке показывают OpenCode, но у меня установлен Codex. Можно ли выполнять задание в Codex и как открыть папку проекта через терминал?"
  },
  {
    icon: "WEB",
    title: "PythonAnywhere и Flask",
    topic: "Публикация Flask-приложения",
    source: "Техподдержка",
    question: "Загрузил проект на PythonAnywhere, но вместо моего сайта вижу только Hello from Flask. Что нужно изменить, чтобы опубликовалась моя версия?"
  },
  {
    icon: "API",
    title: "API-токен",
    topic: "Подключение модели по API",
    source: "Чат",
    question: "Где взять API-токен, куда его вставлять и безопасно ли отправлять ключ вместе с домашним заданием? Еще не понимаю, есть ли лимиты и сколько это стоит."
  },
  {
    icon: "WP",
    title: "WordPress",
    topic: "Создание сайта на WordPress",
    source: "Вебинар",
    question: "Не получается изменить хедер и site title в WordPress. В Gutenberg вижу блоки страницы, но не могу найти нужный шаблон."
  },
  {
    icon: "APP",
    title: "Установка программы",
    topic: "Подготовка рабочего окружения",
    source: "Техподдержка",
    question: "Программа не устанавливается на Windows: SmartScreen блокирует запуск, а после скачивания установщик не запускается. Что делать?"
  }
];

const contentLibrary = {
  "Формат сдачи домашнего задания": {
    summary: "Студент не понимает требования к формату сдачи и составу файлов домашнего задания.",
    answer: (topic) => `Здравствуйте! Для задания по теме «${topic}» подготовьте ZIP-архив со всей папкой проекта, если в самом задании не указан другой формат. Проверьте, что внутри есть рабочие файлы проекта, но нет временных папок и секретных ключей. Если результат опубликован, дополнительно приложите ссылку и 1–2 скриншота. Так куратор сможет проверить и код, и итоговую работу.`,
    gap: "В задании недостаточно явно перечислены обязательные артефакты: структура архива, ссылка, скриншоты и критерии готовности.",
    lesson: (topic) => `Как сдавать работу по теме «${topic}»\n\n1. Соберите все файлы проекта в одну папку.\n2. Удалите временные файлы, виртуальное окружение и секретные ключи.\n3. Создайте ZIP-архив папки проекта.\n4. Приложите архив к заданию.\n5. Если проект опубликован, добавьте рабочую ссылку.\n6. Добавьте скриншот итогового результата.\n\nПеред отправкой распакуйте архив в отдельную папку и убедитесь, что проект открывается.`,
    faq: [
      ["Нужно ли отправлять всю папку проекта?", "Да, если в задании не указан конкретный список файлов. Исключите временные и служебные папки."],
      ["Достаточно ли только скриншота?", "Нет. Скриншот показывает результат, но не позволяет проверить структуру и код."],
      ["Нужна ли ссылка на опубликованный проект?", "Да, если публикация входит в задание. Приложите ее вместе с архивом."]
    ],
    checklist: ["Проверить состав папки проекта", "Удалить секретные ключи и временные файлы", "Создать ZIP-архив", "Проверить архив после распаковки", "Добавить ссылку и скриншоты", "Отправить работу"],
    sales: {
      pain: "Студент боится потерять результат из-за формальной ошибки при сдаче.",
      objection: "«Я не технический человек и могу неправильно оформить работу».",
      phrase: "На курсе есть понятные шаблоны сдачи и обратная связь куратора, поэтому студент всегда знает, что отправить и как проверить себя.",
      content: "Карточка или короткое видео «Как сдать первый проект без стресса: архив, ссылка и чек-лист»."
    }
  },
  "Установка и настройка ПО": {
    summary: "Студент столкнулся с блокировкой или ошибкой при установке и запуске необходимой программы.",
    answer: (topic) => `Здравствуйте! Давайте проверим установку для темы «${topic}». Скачайте программу только с официального сайта и убедитесь, что выбрана версия для вашей операционной системы. На Windows при предупреждении SmartScreen нажмите «Подробнее» и проверьте имя издателя перед запуском. Затем запустите установщик от имени пользователя с правами установки. Если ошибка останется, пришлите скриншот окна, версию ОС и название установочного файла.`,
    gap: "В уроке не хватает отдельных инструкций для Windows и macOS, разбора системных предупреждений и сценария диагностики неудачной установки.",
    lesson: (topic) => `Установка программы для темы «${topic}»\n\nСкачивайте установочный файл только по ссылке из урока или с официального сайта. Выберите версию под свою операционную систему. Если Windows показывает SmartScreen, сначала проверьте издателя файла. На macOS при блокировке откройте «Системные настройки → Конфиденциальность и безопасность» и разрешите запуск доверенного приложения.\n\nЕсли программа не запускается, зафиксируйте текст ошибки, версию ОС и этап, на котором возникла проблема.`,
    faq: [
      ["Почему система блокирует установщик?", "Операционная система дополнительно проверяет приложения, загруженные из интернета."],
      ["Можно ли скачать программу с другого сайта?", "Не рекомендуется. Используйте официальный источник из урока."],
      ["Что отправить куратору при ошибке?", "Скриншот, версию ОС, название файла и описание шага, на котором возникла ошибка."]
    ],
    checklist: ["Проверить версию операционной системы", "Скачать установщик с официального сайта", "Выбрать правильную версию", "Проверить предупреждение безопасности", "Перезапустить программу", "Сохранить скриншот ошибки"],
    sales: {
      pain: "Технический старт кажется сложным еще до первого практического задания.",
      objection: "«Я не смогу установить программы и застряну в самом начале».",
      phrase: "Мы проводим через настройку рабочего места пошагово, а куратор помогает разобрать ошибки на конкретном устройстве.",
      content: "Гайд «Подготовка компьютера к обучению за 20 минут» с версиями для Windows и macOS."
    }
  },
  "Инструменты разработки": {
    summary: "Студенту непонятно, можно ли заменить показанный в уроке инструмент и как начать работу с проектом.",
    answer: (topic) => `Здравствуйте! В теме «${topic}» можно использовать Codex вместо OpenCode, если инструмент позволяет открыть папку проекта, работать с файлами и выполнять команды в терминале. Главное — получить тот же результат, который требуется в задании. Откройте терминал в папке проекта, проверьте текущий путь и только после этого запускайте команды. Если интерфейс отличается от урока, ориентируйтесь на цель шага, а не на расположение кнопок.`,
    gap: "Урок привязан к интерфейсу одного AI-инструмента и недостаточно объясняет общие принципы: рабочая папка, терминал, файлы проекта и проверка результата.",
    lesson: (topic) => `Выбор инструмента для темы «${topic}»\n\nВы можете использовать OpenCode, Codex, Cursor или другой совместимый инструмент. Названия кнопок могут отличаться, но рабочий процесс остается одинаковым:\n\n1. Откройте папку проекта.\n2. Убедитесь, что терминал запущен в этой папке.\n3. Сформулируйте задачу и проверьте предложенные изменения.\n4. Запустите проект и оцените результат.\n5. Не добавляйте секретные ключи в репозиторий.`,
    faq: [
      ["Обязательно ли использовать инструмент из видео?", "Нет, если другой инструмент поддерживает нужный рабочий процесс и позволяет выполнить задание."],
      ["Почему команда не видит main.py?", "Чаще всего терминал открыт не в папке проекта."],
      ["Можно ли принимать изменения AI автоматически?", "Сначала просмотрите изменения и запустите проект локально."]
    ],
    checklist: ["Открыть нужную папку проекта", "Проверить путь в терминале", "Найти главный файл проекта", "Дать инструменту конкретную задачу", "Просмотреть изменения", "Запустить и проверить проект"],
    sales: {
      pain: "Быстрая смена AI-инструментов вызывает ощущение, что уроки устаревают.",
      objection: "«Пока я учусь, появится новый сервис и знания станут неактуальны».",
      phrase: "Курс учит не интерфейсу одного сервиса, а устойчивому процессу разработки с AI, который переносится между инструментами.",
      content: "Сравнение «OpenCode, Codex и Cursor: что меняется, а что остается неизменным»."
    }
  },
  "API и токены": {
    summary: "Студенту непонятно, где получить API-токен, как безопасно его подключить и какие ограничения действуют.",
    answer: (topic) => `Здравствуйте! Для темы «${topic}» создайте API-токен в личном кабинете выбранного провайдера. Не отправляйте токен в чат, домашнее задание или репозиторий. Сохраните его в переменной окружения или локальном файле .env, а сам .env добавьте в .gitignore. Перед запуском проверьте доступную модель, баланс и лимиты аккаунта. Если запрос не проходит, пришлите текст ошибки без значения токена.`,
    gap: "В материале недостаточно раскрыты безопасность токенов, хранение в переменных окружения, лимиты, тарификация и диагностика ошибок доступа.",
    lesson: (topic) => `Безопасное подключение API в теме «${topic}»\n\nAPI-токен — это секретный ключ доступа к сервису. Создайте его в личном кабинете провайдера и храните только локально. Добавьте токен в файл .env или переменную окружения. Никогда не вставляйте реальный токен в код, скриншоты, чат или публичный репозиторий.\n\nПеред работой проверьте выбранную модель, остаток баланса, лимиты запросов и актуальные цены на сайте провайдера.`,
    faq: [
      ["Можно ли отправить токен куратору?", "Нет. Для диагностики достаточно текста ошибки и фрагмента кода без секрета."],
      ["Почему API отвечает ошибкой доступа?", "Проверьте токен, доступность модели, баланс и ограничения аккаунта."],
      ["Где хранить ключ?", "В переменной окружения или файле .env, исключенном из Git."]
    ],
    checklist: ["Создать токен в кабинете провайдера", "Скопировать его в безопасное место", "Добавить ключ в .env", "Добавить .env в .gitignore", "Проверить модель и лимиты", "Выполнить тестовый запрос"],
    sales: {
      pain: "Студент боится неожиданных списаний и утечки платежного API-ключа.",
      objection: "«Для обучения придется постоянно платить за дополнительные сервисы».",
      phrase: "Мы заранее объясняем лимиты и безопасную работу с API, чтобы расходы оставались контролируемыми.",
      content: "Калькулятор или памятка «Сколько стоит практика с AI API и как не выйти за лимит»."
    }
  },
  "Публикация сайта / хостинг": {
    summary: "После публикации студент видит стандартную страницу хостинга вместо своего приложения.",
    answer: (topic) => `Здравствуйте! Сообщение «Hello from Flask» означает, что PythonAnywhere запускает стандартное тестовое приложение, а не код вашего проекта по теме «${topic}». Откройте настройки Web-приложения, проверьте путь к проекту и WSGI-файл. В нем должен импортироваться объект Flask из вашего основного файла. После изменения нажмите Reload. Если страница не обновится, проверьте журнал ошибок и пришлите его фрагмент без паролей и ключей.`,
    gap: "В уроке недостаточно наглядно показана связь между файлами проекта, WSGI-конфигурацией, путями на хостинге и перезапуском приложения.",
    lesson: (topic) => `Проверка публикации проекта «${topic}»\n\nЕсли после создания Web-приложения вы видите «Hello from Flask», хостинг пока использует демонстрационный код. Укажите путь к папке проекта, настройте WSGI-файл так, чтобы он импортировал объект Flask из вашего приложения, и проверьте рабочую директорию. После каждого изменения нажимайте Reload.\n\nПри ошибке откройте журналы сервера: они покажут неверный путь, отсутствующую библиотеку или ошибку импорта.`,
    faq: [
      ["Почему отображается Hello from Flask?", "Запускается стандартный пример, а WSGI-файл еще не связан с вашим проектом."],
      ["Почему изменения не видны?", "После редактирования конфигурации приложение нужно перезагрузить."],
      ["Где искать причину белого экрана?", "В error log на панели хостинга."]
    ],
    checklist: ["Загрузить все файлы проекта", "Проверить путь к папке", "Настроить WSGI-файл", "Установить зависимости", "Нажать Reload", "Открыть сайт и проверить error log"],
    sales: {
      pain: "Локально проект работает, но публикация превращается в набор непонятных настроек.",
      objection: "«Я сделаю сайт, но не смогу показать его клиенту».",
      phrase: "Обучение доводит проект до рабочей ссылки, а не останавливается на коде на компьютере.",
      content: "Кейс «От локального Flask-проекта до публичной ссылки: шесть контрольных точек»."
    }
  },
  "WordPress": {
    summary: "Студент не различает редактирование содержимого страницы и глобального шаблона WordPress.",
    answer: (topic) => `Здравствуйте! В теме «${topic}» хедер и Site Title могут находиться не в содержимом страницы, а в редакторе сайта. Откройте «Внешний вид → Редактор», затем выберите шаблон или часть шаблона «Заголовок». Если такого пункта нет, тема может использовать настройщик: «Внешний вид → Настроить». Перед изменениями уточните активную тему и сделайте резервную копию.`,
    gap: "В уроке смешиваются редактор записи, редактор сайта, шаблоны и настройки темы. Не хватает карты интерфейса для разных типов тем.",
    lesson: (topic) => `Где редактировать элементы WordPress в теме «${topic}»\n\nСодержимое конкретной страницы меняется в редакторе страницы. Повторяющиеся элементы — хедер, футер и общая структура — обычно находятся в «Внешний вид → Редактор → Шаблоны» или «Части шаблона». В классических темах эти настройки могут быть в разделе «Внешний вид → Настроить».\n\nЕсли нужного пункта нет, сначала проверьте название и тип активной темы.`,
    faq: [
      ["Почему хедер не виден в редакторе страницы?", "Он относится к шаблону сайта и редактируется отдельно."],
      ["Где изменить Site Title?", "В настройках сайта, редакторе хедера или настройщике темы."],
      ["Почему интерфейс отличается от урока?", "Он зависит от версии WordPress и активной темы."]
    ],
    checklist: ["Проверить активную тему", "Определить: контент или шаблон", "Открыть редактор сайта", "Выбрать нужную часть шаблона", "Сохранить изменения", "Проверить страницу в новой вкладке"],
    sales: {
      pain: "WordPress кажется простым, но разные темы показывают разные интерфейсы.",
      objection: "«У меня будет другая версия, и я не найду кнопки из урока».",
      phrase: "Мы объясняем логику WordPress и помогаем ориентироваться в разных темах, а не просто повторять клики.",
      content: "Интерактивная схема «Страница, шаблон или тема: где менять элемент WordPress»."
    }
  },
  "Ошибки в коде": {
    summary: "Студент столкнулся с технической ошибкой и нуждается в последовательной диагностике кода или окружения.",
    answer: (topic) => `Здравствуйте! Чтобы найти причину ошибки в теме «${topic}», пришлите полный текст сообщения или traceback и укажите команду, после которой оно появилось. Сначала проверьте, что терминал открыт в папке проекта и активировано нужное окружение. Затем найдите первую содержательную строку ошибки, проверьте имя модуля и установленные зависимости. Не отправляйте секретные ключи и пароли.`,
    gap: "В уроке не хватает универсального алгоритма чтения ошибок: контекст запуска, первая причина в traceback, зависимости и минимальный пример.",
    lesson: (topic) => `Как разбирать ошибку в теме «${topic}»\n\n1. Зафиксируйте команду запуска.\n2. Скопируйте сообщение об ошибке целиком.\n3. Проверьте текущую папку и активное окружение.\n4. Найдите в traceback строку вашего файла и первую причину сбоя.\n5. Проверьте названия модулей и зависимости.\n6. После одного изменения повторите запуск.\n\nТакой порядок помогает не маскировать исходную проблему случайными исправлениями.`,
    faq: [
      ["Какую часть traceback отправлять?", "Лучше весь текст от команды запуска до последней строки ошибки."],
      ["Что значит ModuleNotFoundError?", "Интерпретатор не нашел модуль: он не установлен или выбрано другое окружение."],
      ["Почему pip установил пакет, а import не работает?", "pip и Python могут относиться к разным окружениям."]
    ],
    checklist: ["Скопировать полный текст ошибки", "Записать команду запуска", "Проверить папку проекта", "Проверить окружение", "Найти первую причину", "Внести одно изменение и повторить запуск"],
    sales: {
      pain: "Одна непонятная ошибка останавливает практику и снижает уверенность.",
      objection: "«Если код сломается, я не пойму, что делать дальше».",
      phrase: "Кураторы учат читать ошибки и находить причину, поэтому студент постепенно становится самостоятельнее.",
      content: "Разбор «Пять частых ошибок новичка и как читать traceback без паники»."
    }
  },
  "Организационный вопрос": {
    summary: "Вопрос не относится к техническим категориям и требует уточнения учебного процесса или условий задания.",
    answer: (topic) => `Здравствуйте! Спасибо за вопрос по теме «${topic}». Чтобы дать точный ответ, уточните, пожалуйста, на каком шаге вы находитесь, какой результат ожидали и что именно сейчас мешает продолжить. Если вопрос касается сроков, проверки или формата работы, приложите ссылку на соответствующее задание. Мы сверим условия и подскажем следующий шаг.`,
    gap: "Формулировка урока или организационные условия допускают несколько трактовок и не подсказывают студенту, куда обращаться за уточнением.",
    lesson: (topic) => `Если у вас появился вопрос по теме «${topic}», укажите в сообщении:\n\n• название урока и номер шага;\n• что вы уже сделали;\n• какой результат ожидали;\n• что получилось фактически;\n• скриншот или ссылку, если они помогают понять ситуацию.\n\nТак куратор быстрее восстановит контекст и даст точный ответ.`,
    faq: [
      ["Куда задавать вопрос по уроку?", "Используйте канал, указанный в программе курса, и добавьте название урока."],
      ["Что приложить к вопросу?", "Описание шагов, ожидаемый результат и скриншот без личных данных."],
      ["Когда нужна техподдержка?", "Когда проблема связана с доступом, оплатой или работой платформы."]
    ],
    checklist: ["Указать урок и шаг", "Описать выполненные действия", "Сформулировать ожидаемый результат", "Добавить фактический результат", "Приложить безопасный скриншот", "Отправить вопрос в нужный канал"],
    sales: {
      pain: "Студент не понимает, к кому и с каким контекстом обращаться за помощью.",
      objection: "«На онлайн-курсе я останусь один на один со своими вопросами».",
      phrase: "У студента есть понятный маршрут помощи и команда, которая видит контекст его обучения.",
      content: "Пост «Как устроена поддержка на курсе: кто помогает с кодом, платформой и учебным планом»."
    }
  }
};

const urgencyRules = {
  escalation: ["списали деньги", "утечка", "взлом", "потерял доступ", "не могу войти", "персональные данные", "оплата"],
  high: ["не могу продолжить", "срочно", "дедлайн", "все сломалось", "не работает", "блокирует", "ошибка", "traceback", "не запускается"],
  low: ["можно ли", "подскажите", "уточните", "где найти", "что выбрать"]
};

const authScreen = document.getElementById("authScreen");
const appScreen = document.getElementById("appScreen");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const analysisForm = document.getElementById("analysisForm");
const resultsSection = document.getElementById("resultsSection");
const studentQuestion = document.getElementById("studentQuestion");
const lessonTopic = document.getElementById("lessonTopic");
const questionSource = document.getElementById("questionSource");
const toast = document.getElementById("toast");
const confirmModal = document.getElementById("confirmModal");

let currentUser = null;
let toastTimer = null;

function getStoredData(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch (error) {
    console.warn(`Не удалось прочитать ${key}:`, error);
    return fallback;
  }
}

function setStoredData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Не удалось сохранить ${key}:`, error);
    return false;
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function createPasswordHash(value) {
  let hash = 5381;
  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) + hash) ^ value.charCodeAt(index);
  }
  return (hash >>> 0).toString(36);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showMessage(element, message, isSuccess = false) {
  element.textContent = message;
  element.classList.toggle("success", isSuccess);
}

function clearFormState(form, messageElement) {
  form.querySelectorAll(".invalid").forEach((field) => {
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
  });
  showMessage(messageElement, "");
}

function markInvalid(field) {
  field.classList.add("invalid");
  field.setAttribute("aria-invalid", "true");
  field.focus();
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}

function switchAuthTab(tabName) {
  document.querySelectorAll(".auth-tab").forEach((button) => {
    const isActive = button.dataset.authTab === tabName;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
  loginForm.classList.toggle("active", tabName === "login");
  registerForm.classList.toggle("active", tabName === "register");
  document.getElementById("authPanelTitle").textContent = tabName === "login"
    ? "Войдите в рабочее пространство"
    : "Создайте локальный аккаунт";
  document.getElementById("authPanelDescription").textContent = tabName === "login"
    ? "Продолжите работу с вопросами студентов."
    : "Аккаунт и данные сохранятся только в этом браузере.";
  clearFormState(loginForm, document.getElementById("loginMessage"));
  clearFormState(registerForm, document.getElementById("registerMessage"));
  document.querySelectorAll("[data-password-target]").forEach((button) => {
    const field = document.getElementById(button.dataset.passwordTarget);
    field.type = "password";
    button.textContent = "Показать";
    button.setAttribute("aria-label", "Показать пароль");
  });
}

function seedDemoUser() {
  const users = getStoredData(STORAGE_KEYS.users);
  const demoEmail = "demo@zerocoder.ru";
  if (!users.some((user) => user.email === demoEmail)) {
    users.push({
      id: "demo-user",
      name: "Анна",
      role: "Куратор",
      email: demoEmail,
      passwordHash: createPasswordHash("demo123"),
      createdAt: new Date().toISOString()
    });
    setStoredData(STORAGE_KEYS.users, users);
  }
}

function startSession(user) {
  currentUser = {
    id: user.id,
    name: user.name,
    role: user.role,
    email: user.email
  };
  if (!setStoredData(STORAGE_KEYS.session, currentUser)) {
    showToast("Браузер запретил сохранить сессию");
  }
  renderApp();
}

function endSession() {
  currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.session);
  appScreen.classList.add("hidden");
  authScreen.classList.remove("hidden");
  loginForm.reset();
  registerForm.reset();
  switchAuthTab("login");
  resultsSection.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderApp() {
  if (!currentUser) return;
  const firstName = currentUser.name.trim().split(/\s+/)[0];
  document.getElementById("welcomeTitle").textContent = `Добрый день, ${firstName}!`;
  document.getElementById("sidebarUserName").textContent = currentUser.name;
  document.getElementById("sidebarUserRole").textContent = currentUser.role;
  document.getElementById("sidebarAvatar").textContent = firstName.charAt(0).toUpperCase();
  authScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");
  updateStatistics();
}

function renderDemoQuestions() {
  const demoList = document.getElementById("demoList");
  demoList.innerHTML = demoQuestions.map((demo, index) => `
    <button class="demo-item" type="button" data-demo-index="${index}">
      <span class="demo-item-icon">${escapeHtml(demo.icon)}</span>
      <div>
        <strong>${escapeHtml(demo.title)}</strong>
        <span>${escapeHtml(demo.topic)}</span>
      </div>
    </button>
  `).join("");
}

function fillDemo(index) {
  const demo = demoQuestions[index];
  if (!demo) return;
  studentQuestion.value = demo.question;
  lessonTopic.value = demo.topic;
  questionSource.value = demo.source;
  updateQuestionCounter();
  studentQuestion.focus();
  showToast("Демо-вопрос подставлен");
}

function updateQuestionCounter() {
  document.getElementById("questionCounter").textContent = studentQuestion.value.length;
}

function detectCategory(question) {
  const normalized = question.toLowerCase();
  const ranked = categoryRules.map((rule, ruleIndex) => {
    const matches = rule.keywords.filter((keyword) => normalized.includes(keyword.toLowerCase()));
    const score = matches.reduce((total, keyword) => total + (keyword.includes(" ") ? 3 : 1), 0);
    return { name: rule.name, score, ruleIndex };
  }).filter((item) => item.score > 0);

  if (!ranked.length) return "Организационный вопрос";
  ranked.sort((a, b) => b.score - a.score || a.ruleIndex - b.ruleIndex);
  return ranked[0].name;
}

function detectUrgency(question) {
  const normalized = question.toLowerCase();
  if (urgencyRules.escalation.some((keyword) => normalized.includes(keyword))) {
    return "Требует эскалации";
  }
  if (urgencyRules.high.some((keyword) => normalized.includes(keyword))) {
    return "Высокая";
  }
  if (urgencyRules.low.some((keyword) => normalized.includes(keyword))) {
    return "Низкая";
  }
  return "Средняя";
}

function formatParagraphs(text) {
  return text
    .split("\n")
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderList(items, ordered = false) {
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
}

function renderAnalysis(result) {
  const urgencyClass = {
    "Низкая": "urgency-low",
    "Средняя": "urgency-medium",
    "Высокая": "urgency-high",
    "Требует эскалации": "urgency-escalation"
  }[result.urgency];

  document.getElementById("summaryResult").textContent = result.summary;
  document.getElementById("categoryResult").textContent = result.category;
  const urgencyElement = document.getElementById("urgencyResult");
  urgencyElement.textContent = result.urgency;
  urgencyElement.className = `urgency-badge ${urgencyClass}`;
  document.getElementById("resultMeta").textContent = `${result.category} · Источник: ${result.source} · ${formatDate(result.date)}`;
  document.getElementById("studentAnswer").innerHTML = formatParagraphs(result.answer);
  document.getElementById("methodGap").innerHTML = `<p>${escapeHtml(result.gap)}</p>`;
  document.getElementById("lessonText").innerHTML = formatParagraphs(result.lesson);
  document.getElementById("faqBlock").innerHTML = result.faq.map(([question, answer]) => (
    `<p><strong>${escapeHtml(question)}</strong><br>${escapeHtml(answer)}</p>`
  )).join("");
  document.getElementById("studentChecklist").innerHTML = renderList(result.checklist);
  document.getElementById("salesMaterial").innerHTML = `
    <div class="sales-insight"><span>Боль студента</span><p>${escapeHtml(result.sales.pain)}</p></div>
    <div class="sales-insight"><span>Возможное возражение</span><p>${escapeHtml(result.sales.objection)}</p></div>
    <div class="sales-insight"><span>Формулировка для продаж</span><p>${escapeHtml(result.sales.phrase)}</p></div>
    <div class="sales-insight"><span>Идея для контента</span><p>${escapeHtml(result.sales.content)}</p></div>
  `;

  resultsSection.classList.remove("hidden");
  setTimeout(() => resultsSection.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
}

function analyzeQuestion(question, topic, source) {
  const category = detectCategory(question);
  const urgency = detectUrgency(question);
  const content = contentLibrary[category];
  const safeTopic = topic.trim();

  return {
    id: `analysis-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date: new Date().toISOString(),
    userName: currentUser.name,
    userRole: currentUser.role,
    question: question.trim(),
    topic: safeTopic,
    source,
    category,
    urgency,
    summary: content.summary,
    answer: content.answer(safeTopic),
    gap: content.gap,
    lesson: content.lesson(safeTopic),
    faq: content.faq,
    checklist: content.checklist,
    sales: content.sales
  };
}

function saveAnalysis(result) {
  const analyses = getStoredData(STORAGE_KEYS.analyses);
  analyses.push({
    id: result.id,
    date: result.date,
    userName: result.userName,
    userRole: result.userRole,
    question: result.question,
    topic: result.topic,
    source: result.source,
    category: result.category,
    urgency: result.urgency,
    methodImprovementGenerated: true,
    salesInsightGenerated: true
  });
  setStoredData(STORAGE_KEYS.analyses, analyses);
}

function getMostFrequent(items) {
  if (!items.length) return null;
  const counts = items.reduce((accumulator, item) => {
    accumulator[item] = (accumulator[item] || 0) + 1;
    return accumulator;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function updateStatistics() {
  const analyses = getStoredData(STORAGE_KEYS.analyses);
  document.getElementById("totalQuestions").textContent = analyses.length;
  document.getElementById("topCategory").textContent = getMostFrequent(analyses.map((item) => item.category)) || "Нет данных";
  document.getElementById("highUrgencyCount").textContent = analyses.filter(
    (item) => item.urgency === "Высокая" || item.urgency === "Требует эскалации"
  ).length;
  document.getElementById("methodImprovements").textContent = analyses.filter(
    (item) => item.methodImprovementGenerated
  ).length;
  document.getElementById("salesInsights").textContent = analyses.filter(
    (item) => item.salesInsightGenerated
  ).length;

  const lessonCounts = analyses.reduce((accumulator, item) => {
    const topic = item.topic || "Без темы";
    accumulator[topic] = (accumulator[topic] || 0) + 1;
    return accumulator;
  }, {});
  const topLessons = Object.entries(lessonCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  document.getElementById("topLessons").innerHTML = topLessons.length
    ? topLessons.map(([topic, count]) => `<li><span>${escapeHtml(topic)}</span><b>${count}</b></li>`).join("")
    : "<li><span>Пока нет данных</span><b>0</b></li>";
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(dateString));
}

async function copyResult(targetId, button) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const text = target.innerText.trim();

  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  const originalText = button.textContent;
  button.textContent = "Скопировано";
  showToast("Текст скопирован в буфер обмена");
  setTimeout(() => {
    button.textContent = originalText;
  }, 1800);
}

document.querySelectorAll(".auth-tab").forEach((button) => {
  button.addEventListener("click", () => switchAuthTab(button.dataset.authTab));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailField = document.getElementById("loginEmail");
  const passwordField = document.getElementById("loginPassword");
  const email = normalizeEmail(emailField.value);
  const password = passwordField.value;
  const message = document.getElementById("loginMessage");
  clearFormState(loginForm, message);

  if (!email) {
    showMessage(message, "Введите email.");
    markInvalid(emailField);
    return;
  }
  if (!EMAIL_PATTERN.test(email)) {
    showMessage(message, "Введите корректный email, например name@zerocoder.ru.");
    markInvalid(emailField);
    return;
  }
  if (!password) {
    showMessage(message, "Введите пароль.");
    markInvalid(passwordField);
    return;
  }

  const user = getStoredData(STORAGE_KEYS.users).find((item) => item.email === email);
  if (!user) {
    showMessage(message, "Аккаунт с таким email не найден.");
    markInvalid(emailField);
    return;
  }
  if (user.passwordHash !== createPasswordHash(password)) {
    showMessage(message, "Неверный пароль. Проверьте раскладку и попробуйте снова.");
    markInvalid(passwordField);
    return;
  }

  showMessage(message, "");
  startSession(user);
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameField = document.getElementById("registerName");
  const roleField = document.getElementById("registerRole");
  const emailField = document.getElementById("registerEmail");
  const passwordField = document.getElementById("registerPassword");
  const confirmationField = document.getElementById("registerConfirmPassword");
  const name = nameField.value.trim();
  const role = roleField.value;
  const email = normalizeEmail(emailField.value);
  const password = passwordField.value;
  const confirmation = confirmationField.value;
  const message = document.getElementById("registerMessage");
  clearFormState(registerForm, message);

  if (!name) {
    showMessage(message, "Введите имя.");
    markInvalid(nameField);
    return;
  }
  if (name.length < 2) {
    showMessage(message, "Укажите имя длиной не менее 2 символов.");
    markInvalid(nameField);
    return;
  }
  if (!USER_ROLES.includes(role)) {
    showMessage(message, "Выберите роль пользователя.");
    markInvalid(roleField);
    return;
  }
  if (!email) {
    showMessage(message, "Введите email.");
    markInvalid(emailField);
    return;
  }
  if (!EMAIL_PATTERN.test(email)) {
    showMessage(message, "Введите корректный email, например name@zerocoder.ru.");
    markInvalid(emailField);
    return;
  }
  if (!password) {
    showMessage(message, "Введите пароль.");
    markInvalid(passwordField);
    return;
  }
  if (password.length < 6) {
    showMessage(message, "Пароль должен содержать не менее 6 символов.");
    markInvalid(passwordField);
    return;
  }
  if (!confirmation) {
    showMessage(message, "Повторите пароль.");
    markInvalid(confirmationField);
    return;
  }
  if (password !== confirmation) {
    showMessage(message, "Пароли не совпадают.");
    markInvalid(confirmationField);
    return;
  }

  const users = getStoredData(STORAGE_KEYS.users);
  if (users.some((user) => normalizeEmail(user.email) === email)) {
    showMessage(message, "Пользователь с таким email уже зарегистрирован.");
    markInvalid(emailField);
    return;
  }

  const user = {
    id: `user-${Date.now()}`,
    name,
    role,
    email,
    passwordHash: createPasswordHash(password),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  if (!setStoredData(STORAGE_KEYS.users, users)) {
    showMessage(message, "Не удалось сохранить аккаунт. Проверьте настройки браузера.");
    return;
  }
  registerForm.reset();
  showMessage(message, "");
  startSession(user);
  showToast("Аккаунт создан");
});

document.getElementById("demoLoginButton").addEventListener("click", () => {
  seedDemoUser();
  const demoUser = getStoredData(STORAGE_KEYS.users).find((user) => user.email === "demo@zerocoder.ru");
  startSession(demoUser);
});

document.getElementById("logoutButton").addEventListener("click", endSession);

document.querySelectorAll("[data-password-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const field = document.getElementById(button.dataset.passwordTarget);
    const shouldShow = field.type === "password";
    field.type = shouldShow ? "text" : "password";
    button.textContent = shouldShow ? "Скрыть" : "Показать";
    button.setAttribute("aria-label", shouldShow ? "Скрыть пароль" : "Показать пароль");
  });
});

document.querySelectorAll(".auth-form input, .auth-form select").forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
  });
});

analysisForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = studentQuestion.value.trim();
  const topic = lessonTopic.value.trim();
  const message = document.getElementById("analysisMessage");

  if (question.length < 10) {
    showMessage(message, "Добавьте более подробный вопрос студента.");
    studentQuestion.focus();
    return;
  }
  if (!topic) {
    showMessage(message, "Укажите урок или тему.");
    lessonTopic.focus();
    return;
  }

  showMessage(message, "");
  const result = analyzeQuestion(question, topic, questionSource.value);
  saveAnalysis(result);
  renderAnalysis(result);
  updateStatistics();
  showToast("Анализ завершен и сохранен");
});

document.getElementById("clearButton").addEventListener("click", () => {
  analysisForm.reset();
  resultsSection.classList.add("hidden");
  showMessage(document.getElementById("analysisMessage"), "");
  updateQuestionCounter();
  studentQuestion.focus();
});

document.getElementById("demoList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-demo-index]");
  if (button) fillDemo(Number(button.dataset.demoIndex));
});

studentQuestion.addEventListener("input", updateQuestionCounter);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => copyResult(button.dataset.copyTarget, button));
});

document.getElementById("scrollToFormButton").addEventListener("click", () => {
  document.getElementById("workspace").scrollIntoView({ behavior: "smooth" });
  studentQuestion.focus({ preventScroll: true });
});

document.getElementById("resetStatsButton").addEventListener("click", () => {
  confirmModal.classList.remove("hidden");
});

document.getElementById("cancelResetButton").addEventListener("click", () => {
  confirmModal.classList.add("hidden");
});

document.getElementById("confirmResetButton").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.analyses);
  updateStatistics();
  confirmModal.classList.add("hidden");
  showToast("Статистика сброшена");
});

confirmModal.addEventListener("click", (event) => {
  if (event.target === confirmModal) confirmModal.classList.add("hidden");
});

const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("visible");
}

document.getElementById("menuButton").addEventListener("click", () => {
  sidebar.classList.toggle("open");
  sidebarOverlay.classList.toggle("visible");
});

sidebarOverlay.addEventListener("click", closeSidebar);
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    closeSidebar();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    confirmModal.classList.add("hidden");
    closeSidebar();
  }
});

function initialize() {
  seedDemoUser();
  renderDemoQuestions();
  updateQuestionCounter();
  const savedSession = getStoredData(STORAGE_KEYS.session, null);
  const users = getStoredData(STORAGE_KEYS.users);
  const sessionUser = savedSession
    ? users.find((user) => user.id === savedSession.id && user.email === savedSession.email)
    : null;

  if (sessionUser) {
    startSession(sessionUser);
  } else {
    currentUser = null;
    localStorage.removeItem(STORAGE_KEYS.session);
    authScreen.classList.remove("hidden");
    appScreen.classList.add("hidden");
    switchAuthTab("login");
  }
}

initialize();

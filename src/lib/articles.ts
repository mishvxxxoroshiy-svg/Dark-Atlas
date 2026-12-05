import type { Article } from "./types";

/**
 * Editorial archive: substantive guides and case studies with checkable sources.
 * Cover photographs are illustrative and are explicitly labelled as such.
 */
export const ARTICLES: Article[] = [
  {
    id: "art-verification",
    slug: "how-to-verify-a-historical-claim",
    category: "human-mind",
    date: "2024-11-02",
    readMinutes: 9,
    coverImage: { src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Рабочие записи и документы исследователя", en: "Research notes and source documents" }, credit: "Иллюстративное фото · Unsplash" },
    tags: ["методология", "источники", "скепсис"],
    title: {
      ru: "Как проверять историческое утверждение: протокол из шести шагов",
      en: "How to verify a historical claim: a six-step protocol",
    },
    excerpt: {
      ru: "Прежде чем назвать событие загадкой, нужно доказать, что оно произошло. Практический протокол проверки утверждений — от первоисточника до независимой репликации.",
      en: "Before calling an event a mystery, prove it happened. A practical verification protocol, from primary source to independent replication.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Почему большинство «загадок» умирает на первом шаге", en: "Why most 'mysteries' die at step one" },
      },
      {
        kind: "p",
        text: {
          ru: "Исследовательская практика показывает: значительная часть громких необъяснённых случаев не проходит базовую проверку существования. Событие пересказывается десятками изданий, но первоисточник — рапорт, протокол, запись прибора — либо отсутствует, либо говорит о другом. Поэтому первый шаг протокола всегда один: найти документ, а не пересказ.",
          en: "Practice shows many celebrated unexplained cases fail the existence test. An event is retold by dozens of outlets while the primary source — a report, protocol, instrument log — is missing or says something else. Step one is always the same: find the document, not the retelling.",
        },
      },
      {
        kind: "h",
        text: { ru: "Шесть шагов", en: "The six steps" },
      },
      {
        kind: "p",
        text: {
          ru: "1. Первоисточник. Найдите документ максимальной близости к событию: рапорт, протокол вскрытия, журнал приборов. 2. Цепочка владения. Кто и где хранил документ; были ли перерывы, копии, реставрации. 3. Независимость. Подтверждает ли событие источник, не связанный с первым. 4. Репликация. Если claim физический — можно ли его воспроизвести или наблюдать снова. 5. Альтернативы. Какое скучное объяснение покрывает те же факты. 6. Статус. Присвойте уровень: подтверждено, документально, спорно, не проверено — и не поднимайте его без новых данных.",
          en: "1. Primary source. Find the document closest to the event: a report, autopsy protocol, instrument log. 2. Chain of custody. Who kept it; were there gaps, copies, restorations. 3. Independence. Does an unrelated source confirm it. 4. Replication. For physical claims, can it be reproduced or observed again. 5. Alternatives. Which boring explanation covers the same facts. 6. Status. Assign a level: confirmed, documented, disputed, unverified — and never raise it without new data.",
        },
      },
      {
        kind: "h",
        text: { ru: "Кейс: карта Винланда", en: "Case: the Vinland Map" },
      },
      {
        kind: "p",
        text: {
          ru: "Полвека карта «предшествовала Колумбу» в каталоге Йельского университета. Анализ чернил 2021 года показал анатаз-пигмент XX века — и библиотека официально признала подделку. Урок: статус артефакта определяется химией и цепочкой владения, а не авторитетом хранителя.",
          en: "For half a century the map 'predated Columbus' in Yale's catalogue. A 2021 ink analysis found a 20th-century anatase pigment, and the library officially declared it fake. The lesson: an artifact's status is set by chemistry and custody, not by the keeper's authority.",
        },
      },
    ],
    confidence: "documented",
    locationIds: ["loc-vinland-map"],
    sources: [
      {
        label: "Yale News — Vinland Map analysis conclusion (2021)",
        url: "https://news.yale.edu/2021/09/01/analysis-unlocks-vinland-map-mystery",
      },
    ],
  },
  {
    id: "art-tunguska",
    slug: "tunguska-a-century-of-hypotheses",
    category: "unknown",
    date: "2024-11-16",
    readMinutes: 11,
    coverImage: { src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Густой сибирский лес", en: "Dense Siberian forest" }, credit: "Иллюстративное фото · Unsplash" },
    tags: ["Тунгуска", "астроблемы", "научный метод"],
    title: {
      ru: "Тунгуска: столетие гипотез без кратера",
      en: "Tunguska: a century of hypotheses without a crater",
    },
    excerpt: {
      ru: "Взрыв 1908 года повалил лес на площади Большого Лондона, но не оставил воронки. Что известно документально и почему версии — от кометы до инопланетян — так неравноценны.",
      en: "The 1908 blast flattened forest the size of London but left no crater. What is documented, and why hypotheses from comet to aliens are not equal.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Что зафиксировано", en: "What is recorded" },
      },
      {
        kind: "p",
        text: {
          ru: "30 июня 1908 года в бассейне Подкаменной Тунгуски произошёл воздушный взрыв мощностью, по современным оценкам, 3–15 мегатонн. Сейсмографы по всему миру записали колебания; барографы зафиксировали волну, дважды обогнувшую планету. Эпицентр выжег и повалил около 80 млн деревьев веером от центра. Люди под наблюдением учёных не пострадали — регион был почти необитаем.",
          en: "On 30 June 1908 an air burst of 3–15 megatons (modern estimates) occurred over the Podkamennaya Tunguska basin. Seismographs worldwide recorded tremors; barographs traced a wave circling the planet twice. Some 80 million trees were flattened radially. Instrumented casualties: none — the region was near-uninhabited.",
        },
      },
      {
        kind: "h",
        text: { ru: "Почему нет кратера", en: "Why there is no crater" },
      },
      {
        kind: "p",
        text: {
          ru: "Современные модели входят в противоречие с ожиданием кратера только на первый взгляд: для каменного тела диаметром 50–80 м характерен воздушный взрыв на высоте 5–10 км. Расчёты (Boslough & Crawford, Sandia, 1997–2008) воспроизвели вывал леса без удара о землю. Это не «загадка без решения», а редкий класс событий, для которых кратер не ожидается.",
          en: "Modern models resolve the apparent paradox: a 50–80 m stony body airbursts at 5–10 km altitude. Sandia supercomputer runs (Boslough & Crawford) reproduced the tree fall without ground impact. It is not an unsolved mystery but a rare event class where no crater is expected.",
        },
      },
      {
        kind: "h",
        text: { ru: "Иерархия версий", en: "Ranking the theories" },
      },
      {
        kind: "p",
        text: {
          ru: "Метеороид или фрагмент кометы — документировано моделированием и физикой. Геомагнитная интерпретация (Козырев и др.) — не подтверждена. Техногенная катастрофа НЛО — не имеет ни одного первоисточника. Платформа хранит такие различия явно: уровень достоверности указан у каждой версии, а не «в среднем по легенде».",
          en: "Meteoroid or comet fragment: supported by modelling and physics. Geomagnetic interpretations: unconfirmed. UFO engineering: no primary source at all. The platform stores these differences explicitly — each theory carries its own confidence level.",
        },
      },
    ],
    confidence: "documented",
    locationIds: ["loc-tunguska"],
    sources: [
      {
        label: "OpenAlex — Tunguska airburst modelling",
        url: "https://api.openalex.org/works?search=tunguska%20airburst%20modeling",
      },
    ],
  },
  {
    id: "art-cult-control",
    slug: "anatomy-of-information-control",
    category: "human-mind",
    date: "2024-12-01",
    readMinutes: 8,
    coverImage: { src: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Архивные стеллажи с документами", en: "Archive shelves with historical records" }, credit: "Иллюстративное фото · Unsplash" },
    tags: ["психология", "культив", "Джонстаун"],
    title: {
      ru: "Анатомия контроля информации: что общего у культов и замкнутых групп",
      en: "The anatomy of information control: cults and closed groups",
    },
    excerpt: {
      ru: "Джонстаун, «Третья волна» и другие задокументированные случаи показывают механику: изоляция, усталость, язык группы. Разбор по пунктам — без мистики о «злом гении».",
      en: "Jonestown, the Third Wave and other documented cases share mechanics: isolation, fatigue, in-group language. A breakdown without mysticism.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Не «слабые люди», а условия", en: "Not 'weak people' but conditions" },
      },
      {
        kind: "p",
        text: {
          ru: "Анализ документированных случаев показывает устойчивый набор условий: физическая изоляция от внешних источников информации, хроническая усталость и недосып, унифицированный язык с терминами «свой/чужой», постоянный дефицит времени на решение и публичные обязательства. Каждый элемент по отдельности переносим; вместе они устойчиво воспроизводят конформность — что и показали контролируемые эксперименты эпохи Милгрэма и Аша.",
          en: "Documented cases share a stable set: physical isolation from outside information, chronic fatigue and sleep loss, in-group language, constant time pressure and public commitment. Each element is survivable alone; together they reliably produce conformity, as Milgram- and Asch-era experiments showed.",
        },
      },
      {
        kind: "h",
        text: { ru: "Кейс Джонстауна", en: "Case: Jonestown" },
      },
      {
        kind: "p",
        text: {
          ru: "Поселение в Гайане отрезало участников от семьи, денег и прессы; аудиозапись последнего дня фиксирует, как административный порядок и страх перед внешней «травлей» подавляли сомнения большинства. Материалы Конгресса США и архив SDSU позволяют восстановить последовательность решений — это редкий случай, когда культовое событие задокументировано звуком и бумагой, а не пересказом.",
          en: "The Guyana settlement cut members off from family, money and press; the last-day tape records administrative order and fear of outside persecution overriding doubt. US congressional materials and the SDSU archive reconstruct the decision sequence — a rare cult case documented by sound and paper.",
        },
      },
    ],
    confidence: "confirmed",
    locationIds: ["loc-jonestown", "loc-third-wave"],
    sources: [
      {
        label: "Alternative Considerations of Jonestown (SDSU library)",
        url: "https://jonestown.sdsu.edu/",
      },
      {
        label: "OpenAlex — conformity and obedience research",
        url: "https://api.openalex.org/works?search=conformity%20obedience%20information%20control",
      },
    ],
  },
  {
    id: "art-nomad-archive",
    slug: "archives-of-the-steppe",
    category: "dark-history",
    date: "2024-12-14",
    readMinutes: 10,
    coverImage: { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Широкий степной пейзаж", en: "Wide open steppe landscape" }, credit: "Иллюстративное фото · Unsplash" },
    tags: ["Казахстан", "архивы", "историография"],
    title: {
      ru: "Архивы Степи: как реконструируют демографию кочевых обществ",
      en: "Archives of the Steppe: reconstructing nomad demography",
    },
    excerpt: {
      ru: "Кочевые общества оставили мало переписей — и много ведомственных отчётов. Как историки восстанавливают численность и потери на примере Казахстана начала XX века.",
      en: "Nomadic societies left few censuses and many departmental reports. How historians reconstruct numbers, using early-20th-century Kazakhstan.",
    },
    blocks: [
      {
        kind: "h",
        text: { ru: "Проблема источников", en: "The source problem" },
      },
      {
        kind: "p",
        text: {
          ru: "Кочевое население слабо охватывалось имперскими переписями: маршруты сезонных перекочёвок не совпадали с административными границами, а скотоводы уклонялись от учёта как от фискального инструмента. Поэтому базовыми источниками становятся не только переписи 1897/1926/1937/1939 гг., но и отчёты переселенческих управлений, военно-учётные книги и церковные метрики в оседлых анклавах.",
          en: "Nomadic populations were poorly covered by imperial censuses: seasonal migration routes ignored administrative borders, and herders avoided enumeration as a fiscal tool. So the base sources include not only the 1897/1926/1937/1939 censuses but also resettlement-office reports, military registers and parish books in settled enclaves.",
        },
      },
      {
        kind: "h",
        text: { ru: "Метод обратных проекций", en: "Inverse projection" },
      },
      {
        kind: "p",
        text: {
          ru: "Демографы восстанавливают потери через сравнение «ожидаемой» кривой роста (по переписи 1926 г. и рождаемости) с фактической переписью 1937–1939 гг. Расхождения между реконструкциями (от 1,1 до 1,5 млн прямых потерь) связаны с допущениями о миграции: сколько людей ушло в Китай, Монголию и Среднюю Азию и вернулось. Каждая оценка — это модель с опубликованными допущениями, которые можно и нужно проверять.",
          en: "Demographers compare an 'expected' growth curve (1926 census and fertility) with the 1937–1939 reality. Estimate ranges (1.1–1.5 million direct losses) turn on migration assumptions: how many left for China, Mongolia and Central Asia, and returned. Each figure is a model with published assumptions you can — and should — check.",
        },
      },
      {
        kind: "h",
        text: { ru: "Что это даёт атласу", en: "What this gives the atlas" },
      },
      {
        kind: "p",
        text: {
          ru: "Для DARK ATLAS это образец класса задач, где «загадка» — не событие, а отсутствие данных. Карточка Ашаршылыка на карте ведёт к досье, где противоречия оценок разобраны явно — так работает честная историческая наука.",
          en: "For DARK ATLAS this is a model case where the 'mystery' is not an event but missing data. The map's Asharshylyk marker leads to a dossier where conflicting estimates are laid out openly — honest history at work.",
        },
      },
    ],
    confidence: "documented",
    locationIds: ["loc-almaty-famine"],
    investigationId: "inv-asharshylyk",
    sources: [
      {
        label: "Cameron, The Hungry Steppe (SUNY Press, 2018)",
        url: "https://sunypress.edu/Books/T/The-Hungry-Steppe",
      },
      {
        label: "OpenAlex — Kazakh famine demography",
        url: "https://api.openalex.org/works?search=kazakhstan%20famine%20demography",
      },
    ],
  },

  {
    id: "art-uap-evidence",
    slug: "uap-how-to-read-the-evidence",
    category: "unknown",
    date: "2026-12-05",
    readMinutes: 10,
    coverImage: { src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Звёздное небо над горизонтом", en: "Starry sky above the horizon" }, credit: "Illustrative image · Unsplash" },
    tags: ["UFO", "UAP", "NASA", "методология"],
    title: { ru: "UAP: как отличать наблюдение от объяснения", en: "UAP: separating an observation from an explanation" },
    excerpt: { ru: "Неопознанное явление — это статус наблюдения, а не доказательство внеземного происхождения. Разбираем, какие данные нужны для проверки.", en: "An unidentified phenomenon is the status of an observation, not proof of extraterrestrial origin. What data are needed to investigate it?" },
    blocks: [
      { kind: "h", text: { ru: "Что означает UAP", en: "What UAP means" } },
      { kind: "p", text: { ru: "UAP — обозначение наблюдаемого явления, которое пока не удалось уверенно отнести к известному объекту или процессу. Термин не объясняет происхождение объекта. Он фиксирует границу текущего знания: наблюдение есть, идентификация пока отсутствует.", en: "UAP describes an observation that has not yet been confidently identified as a known object or process. The term does not explain an object's origin. It marks the boundary of current knowledge: an observation exists, identification does not." } },
      { kind: "h", text: { ru: "Почему одного видео недостаточно", en: "Why a video alone is not enough" } },
      { kind: "p", text: { ru: "Для анализа нужны исходный файл, дата и точное время, координаты, сведения о сенсоре, параметры съёмки, калибровка, погода и независимые наблюдения. Без метаданных перспектива, движение камеры, блики, компрессия и дальность могут быть ошибочно приняты за свойства самого объекта.", en: "Analysis needs the original file, date and time, coordinates, sensor details, capture settings, calibration, weather and independent observations. Without metadata, perspective, camera motion, glare, compression and distance can be mistaken for properties of the object." } },
      { kind: "h", text: { ru: "Что рекомендует NASA", en: "What NASA recommends" } },
      { kind: "p", text: { ru: "Независимая группа NASA в итоговом отчёте 2023 года указала на дефицит качественных, согласованно собранных данных и важность улучшения наблюдательных методов. Это не вывод о внеземной природе явлений, а программа повышения качества научного анализа.", en: "NASA's independent study team noted in its 2023 final report that high-quality, consistently collected data are scarce and that observation methods need improvement. This is not a conclusion about extraterrestrial origin; it is a programme for improving scientific analysis." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "NASA — UAP Independent Study", url: "https://science.nasa.gov/uap/" },
      { label: "NASA — UAP Independent Study Team Final Report (2023)", url: "https://www.nasa.gov/wp-content/uploads/2023/09/uap-independent-study-team-final-report-0.pdf" }
    ]
  },
  {
    id: "art-crime-evidence",
    slug: "criminal-case-file-evidence-chain",
    category: "human-monsters",
    date: "2026-12-05",
    readMinutes: 12,
    coverImage: { src: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Документы и папка на рабочем столе", en: "Documents and a folder on a desk" }, credit: "Illustrative image · Unsplash" },
    tags: ["true crime", "документы", "доказательства"],
    title: { ru: "Как читать материалы уголовного дела: документ, версия и доказательство", en: "Reading a criminal case file: document, theory and evidence" },
    excerpt: { ru: "Практический способ разложить материалы дела, не превращая пересказ, подозрение или газетную публикацию в установленный факт.", en: "A practical way to organize case materials without turning a retelling, suspicion or news report into an established fact." },
    blocks: [
      { kind: "h", text: { ru: "Начинайте с происхождения документа", en: "Start with document provenance" } },
      { kind: "p", text: { ru: "Для каждого документа важно знать, кто его создал, когда, в рамках какой процедуры, где находится оригинал и является ли загруженный файл копией. Отдельно отмечаются неполные страницы, поздние пересказы, неофициальные транскрипции и материалы с неизвестным происхождением.", en: "For each document, record who created it, when, under what procedure, where the original is held and whether the uploaded file is a copy. Mark incomplete pages, later retellings, unofficial transcripts and material of unknown origin separately." } },
      { kind: "h", text: { ru: "Не смешивайте четыре уровня", en: "Keep four layers separate" } },
      { kind: "p", text: { ru: "Первый уровень — сам документ или предмет. Второй — точное содержание, которое он подтверждает. Третий — интерпретация следователя, журналиста или автора. Четвёртый — гипотеза о том, что могло произойти. Эти уровни могут быть связаны, но не являются взаимозаменяемыми.", en: "Layer one is the document or item itself. Layer two is the precise content it supports. Layer three is an investigator's, journalist's or author's interpretation. Layer four is a hypothesis about what may have happened. They can be connected, but are not interchangeable." } },
      { kind: "h", text: { ru: "Цепочка сохранности", en: "Chain of custody" } },
      { kind: "p", text: { ru: "Руководство National Institute of Justice описывает документирование обнаружения, сбора, упаковки, передачи и хранения доказательств. Для исследовательского досье полезно фиксировать источник копии, дату получения, лицо или учреждение, передавшее материал, контрольную сумму цифрового файла и любые преобразования.", en: "The National Institute of Justice guide describes documenting the discovery, collection, packaging, transfer and storage of evidence. A research dossier should record the copy's source, date received, person or institution that supplied it, digital file checksum and any transformations." } },
      { kind: "p", text: { ru: "DARK ATLAS помогает упорядочивать документы и задавать вопросы к их происхождению. Это не юридическая консультация и не замена адвокату или следствию. Не публикуйте персональные данные и не делайте публичных обвинений на основании непроверенной версии.", en: "DARK ATLAS helps organize documents and ask questions about their provenance. It is not legal advice and does not replace counsel or investigators. Do not publish personal data or make public accusations based on an unverified theory." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "National Institute of Justice — Crime Scene Investigation: A Guide for Law Enforcement (2013)", url: "https://nij.ojp.gov/library/publications/crime-scene-investigation-guide-law-enforcement" },
      { label: "National Institute of Justice — Crime Scene Investigation Guides", url: "https://nij.ojp.gov/topics/articles/crime-scene-investigation-guides-law-enforcement" }
    ]
  },
  {
    id: "art-declassified-docs",
    slug: "how-to-read-declassified-documents",
    category: "secret-files",
    date: "2026-12-05",
    readMinutes: 9,
    coverImage: { src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Архивные заметки и бумаги", en: "Archive notes and papers" }, credit: "Illustrative image · Unsplash" },
    tags: ["рассекречено", "архив", "FOIA"],
    title: { ru: "Рассекреченный документ: что он доказывает — и чего не доказывает", en: "A declassified document: what it proves — and what it does not" },
    excerpt: { ru: "Гриф снят — но это не делает каждую строку истиной. Учимся читать архивные документы с учётом контекста, автора, адресата и ограничений публикации.", en: "Declassification does not make every line true. Learn to read archival records in context: author, audience, purpose and release limitations." },
    blocks: [
      { kind: "h", text: { ru: "Рассекречивание — это режим доступа", en: "Declassification is an access status" } },
      { kind: "p", text: { ru: "Публикация документа означает, что его содержание стало доступно по определённой процедуре. Она сама по себе не подтверждает истинность каждого утверждения внутри. Служебная записка может пересказывать чужие слова, фиксировать неподтверждённый сигнал или отражать оценку автора на конкретную дату.", en: "A released document means its contents became accessible through a particular process. That alone does not verify every statement inside. A memo may repeat hearsay, record an unconfirmed report or reflect an author's assessment at a specific date." } },
      { kind: "h", text: { ru: "Пять вопросов к архивному листу", en: "Five questions for an archival page" } },
      { kind: "p", text: { ru: "Кто автор и кому адресован документ? Какова была его задача? Откуда автор получил сведения? Какие части закрыты или отсутствуют? Есть ли более поздняя проверка, исправление или документ, который меняет контекст? Ответы часто важнее громкого заголовка.", en: "Who wrote it and who was meant to read it? What was its purpose? Where did the author get the information? Which parts are redacted or missing? Is there a later review, correction or document that changes the context? These answers often matter more than a dramatic headline." } },
      { kind: "h", text: { ru: "Где искать", en: "Where to search" } },
      { kind: "p", text: { ru: "Официальный электронный читальный зал CIA FOIA содержит документы, опубликованные в рамках FOIA и других программ раскрытия. DARK ATLAS должен сохранять прямую ссылку на оригинальную запись и указывать, когда копия была получена, а не выдавать архивный пересказ за первоисточник.", en: "The CIA FOIA Electronic Reading Room hosts records released through FOIA and other disclosure programmes. DARK ATLAS should preserve the direct record URL and the retrieval date instead of presenting an archival retelling as the primary source." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "CIA — FOIA Electronic Reading Room", url: "https://www.cia.gov/readingroom/" },
      { label: "Library of Congress — Finding Declassified Government Documents", url: "https://guides.loc.gov/finding-government-documents/declassified-documents" }
    ]
  },
  {
    id: "art-antikythera",
    slug: "antikythera-mechanism-evidence-and-unknowns",
    category: "forgotten-mysteries",
    date: "2026-12-05",
    readMinutes: 11,
    coverImage: { src: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Звёздная карта и древняя астрономия", en: "Star chart and ancient astronomy" }, credit: "Illustrative image · Unsplash" },
    tags: ["археология", "древняя техника", "астрономия"],
    title: { ru: "Антикитерский механизм: древняя машина и современные методы", en: "The Antikythera mechanism: an ancient machine, modern methods" },
    excerpt: { ru: "Фрагменты бронзового устройства показали, как рентгеновская томография и анализ надписей помогают восстановить сложный механизм — и где остаются неизвестные.", en: "Fragments of a bronze device show how X-ray tomography and inscription analysis can reconstruct a complex machine — and where uncertainties remain." },
    blocks: [
      { kind: "h", text: { ru: "Находка, которая изменила вопрос", en: "A discovery that changed the question" } },
      { kind: "p", text: { ru: "Механизм нашли среди обломков античного кораблекрушения у острова Антикитера в 1900–1901 годах. После распознавания зубчатых колёс и надписей исследователи поняли, что перед ними не обычный предмет быта, а сложный прибор для отображения календарных и астрономических циклов.", en: "The mechanism was recovered among the remains of an ancient shipwreck near Antikythera in 1900–1901. Once its gears and inscriptions were recognized, researchers understood it was not an ordinary household object but a complex device for displaying calendar and astronomical cycles." } },
      { kind: "h", text: { ru: "Что удалось восстановить", en: "What researchers reconstructed" } },
      { kind: "p", text: { ru: "Исследования с применением рентгеновской томографии и высокоточной съёмки позволили прочитать дополнительные надписи и реконструировать часть зубчатых передач. Научные публикации связывают механизм с лунно-солнечными циклами, календарями и предсказанием затмений.", en: "X-ray tomography and high-resolution imaging revealed additional inscriptions and helped reconstruct parts of the gear trains. Research papers connect the mechanism with luni-solar cycles, calendars and eclipse prediction." } },
      { kind: "p", text: { ru: "Фрагментарность устройства ограничивает уверенность в отдельных функциях, первоначальном виде и точном контексте изготовления. Хорошее исследование должно ясно показать, какие выводы опираются на сохранившиеся детали, а какие остаются реконструкцией.", en: "The fragmentary condition limits certainty about some functions, the original appearance and the exact production context. Good research must show which conclusions rest on surviving parts and which remain reconstruction." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "Nature — Decoding the ancient Greek astronomical calculator (2006)", url: "https://www.nature.com/articles/nature05357" },
      { label: "Nature Astronomy — Our current knowledge of the Antikythera Mechanism (2018)", url: "https://www.nature.com/articles/s41550-017-0347-2" },
      { label: "National Archaeological Museum — Antikythera Mechanism research phases", url: "https://antikythera-mechanism.namuseum.gr/en/science-historian/" }
    ]
  },
  {
    id: "art-paranormal-testimony",
    slug: "extraordinary-testimony-how-to-test",
    category: "paranormal",
    date: "2026-12-05",
    readMinutes: 10,
    coverImage: { src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Туманный пейзаж на рассвете", en: "Misty landscape at dawn" }, credit: "Illustrative image · Unsplash" },
    tags: ["паранормальное", "свидетельства", "психология"],
    title: { ru: "Необычное свидетельство: как исследовать рассказ, не обесценивая очевидца", en: "An extraordinary account: examining testimony without dismissing the witness" },
    excerpt: { ru: "Уважать рассказ человека — не значит заранее принимать его объяснение. Протокол отделяет наблюдение, память, интерпретацию и проверяемые следы.", en: "Respecting a person's account does not mean accepting its explanation in advance. Separate observation, memory, interpretation and testable traces." },
    blocks: [
      { kind: "h", text: { ru: "Сначала зафиксировать рассказ", en: "Record the account first" } },
      { kind: "p", text: { ru: "Записывайте слова очевидца максимально близко к оригиналу, указывайте дату рассказа, обстоятельства беседы и какие вопросы задавались. Не подменяйте исходный рассказ позднейшей отредактированной версией. Отдельно сохраняйте детали, в которых человек уверен, и то, что он не помнит.", en: "Record the witness's words as close to the original as possible, noting when the account was given, the interview context and the questions asked. Do not replace the original account with a later edited version. Preserve separately what the person is certain about and what they do not remember." } },
      { kind: "h", text: { ru: "Наблюдение — не объяснение", en: "Observation is not explanation" } },
      { kind: "p", text: { ru: "«Я увидел свет над полем» — описание наблюдения. «Это был неизвестный аппарат» — интерпретация. «Это было сверхъестественное существо» — гипотеза о природе явления. В досье эти фразы должны находиться в разных полях и иметь разный статус.", en: "'I saw a light above the field' describes an observation. 'It was an unknown craft' is an interpretation. 'It was a supernatural being' is a hypothesis about the phenomenon. A dossier should keep these statements in separate fields with separate statuses." } },
      { kind: "p", text: { ru: "Исследования National Academies показывают, что восприятие и память могут зависеть от освещения, длительности наблюдения, стресса, ожиданий и последующих разговоров. Это не доказывает, что очевидец лжёт. Это означает, что уверенность человека и точность воспоминания — разные параметры.", en: "National Academies research explains that perception and memory can be affected by lighting, viewing duration, stress, expectations and later conversations. This does not prove a witness is lying. It means personal confidence and memory accuracy are different things." } },
      { kind: "p", text: { ru: "Проверяйте время, погоду, расположение источников света, доступные записи камер, независимые сообщения и физические следы. Если данных недостаточно, корректный вывод — «не установлено».", en: "Check time, weather, light sources, available camera records, independent reports and physical traces. If data are insufficient, the correct conclusion is 'not established'." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "National Academies — Identifying the Culprit: Assessing Eyewitness Identification (2014)", url: "https://www.nationalacademies.org/read/18891/chapter/6" },
      { label: "National Park Service — Historical Documentation Guidelines", url: "https://home.nps.gov/articles/secretary-s-stds-historical-documentation-guidelines.htm" }
    ]
  },
  {
    id: "art-unsolved-disappearance",
    slug: "how-to-research-a-disappearance",
    category: "unsolved",
    date: "2026-12-05",
    readMinutes: 9,
    coverImage: { src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85", alt: { ru: "Дорога через горный ландшафт", en: "A road through a mountain landscape" }, credit: "Illustrative image · Unsplash" },
    tags: ["исчезновения", "хронология", "открытые дела"],
    title: { ru: "Исчезновение без ответа: как построить проверяемую хронологию", en: "An unresolved disappearance: building a verifiable timeline" },
    excerpt: { ru: "Когда сведения фрагментарны, хронология помогает увидеть пробелы, противоречия и точки, где нужны независимые источники.", en: "When information is fragmented, a timeline reveals gaps, contradictions and points that need independent sources." },
    blocks: [
      { kind: "h", text: { ru: "Не заполняйте пробелы догадками", en: "Do not fill gaps with guesses" } },
      { kind: "p", text: { ru: "В открытом деле часто известны несколько опорных дат, а промежутки между ними заполнены пересказами. Вносите каждое событие отдельно: кто сообщил, когда сообщил, откуда получил сведения и насколько точна дата. Если дата неизвестна — так и укажите.", en: "An open case may have a few anchor dates while the gaps are filled by retellings. Record each event separately: who reported it, when the report was made, where the information came from and how precise the date is. If the date is unknown, say so." } },
      { kind: "h", text: { ru: "Разделяйте последнюю подтверждённую точку и сообщения", en: "Separate the last confirmed point from reports" } },
      { kind: "p", text: { ru: "Последнее документированное появление, слова знакомого, сообщение в сети и поздняя публикация — четыре разных типа записи. Они могут быть полезны, но не имеют одинаковой доказательной силы. Сохраняйте оригиналы и не объединяйте несколько пересказов в один «независимый источник».", en: "A last documented sighting, a friend's account, an online post and a later article are four different record types. They may all be useful, but they do not have equal evidential weight. Preserve originals and do not count several retellings as independent sources." } },
      { kind: "p", text: { ru: "Если два источника называют разное время, не выбирайте удобное. Создайте отдельную запись противоречия и укажите, какие документы могли бы его разрешить. Не публикуйте неподтверждённые обвинения в адрес конкретных людей.", en: "If two sources give different times, do not choose the convenient one. Create a contradiction record and note what documents could resolve it. Do not publish unverified accusations against identifiable people." } },
      { kind: "p", text: { ru: "Частное досье помогает семье или исследователю организовать сведения, но не заменяет обращение в компетентные органы. При непосредственной угрозе жизни или недавнем исчезновении нужно обращаться в местные экстренные службы и полицию, а не ждать ответа AI.", en: "A private dossier can help a family or researcher organize information, but it does not replace contacting competent authorities. In immediate danger or a recent disappearance, contact local emergency services and police rather than waiting for an AI response." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "National Park Service — Historical Documentation Guidelines", url: "https://home.nps.gov/articles/secretary-s-stds-historical-documentation-guidelines.htm" },
      { label: "National Academies — Identifying the Culprit: Assessing Eyewitness Identification", url: "https://www.nationalacademies.org/projects/PGA-STL-13-02/publication/18891" }
    ]
  },

];

export const ARTICLE_BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));

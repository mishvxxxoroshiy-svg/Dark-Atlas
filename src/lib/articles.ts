import type { Article } from "./types";

/**
 * Starter archive: substantive essays on real research topics.
 * Facts are sourced; demo/sample entries would be marked with a demo tag
 * (none are needed yet — all four are real, sourced topics).
 */
export const ARTICLES: Article[] = [
  {
    id: "art-verification",
    slug: "how-to-verify-a-historical-claim",
    category: "human-mind",
    date: "2024-11-02",
    readMinutes: 9,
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
    id: "art-yakovenko-shalgai",
    slug: "yakovenko-shalgai-2016",
    image: "/images/yakovenko-file.svg",
    category: "unsolved",
    date: "2026-12-06",
    readMinutes: 8,
    tags: ["ЗКО", "Шалгай", "криминальная хроника", "архив"],
    title: { ru: "Дело Виктора Яковенко: смерть в Шалгае и вопросы без ответа", en: "The Viktor Yakovenko case: a death in Shalgai and unanswered questions" },
    excerpt: { ru: "В декабре 2016 года в собственном доме нашли 22-летнего водителя сельского акима. Публикации того времени описывали признаки насильственной смерти; позднее стало известно о прекращении дела. Восстанавливаем хронологию по открытым источникам.", en: "In December 2016, a 22-year-old village akim's driver was found dead at home. Contemporary reports described signs of violence; later reports said the case had been discontinued. Reconstructing the timeline from public sources." },
    blocks: [
      { kind: "h", text: { ru: "Утро, когда водитель не вышел на работу", en: "The morning the driver did not report to work" } },
      { kind: "p", text: { ru: "Виктор Яковенко работал водителем в сельском акимате Шалгая. 2 декабря 2016 года он не появился на работе. Сотрудники акимата пришли к его дому; позже родственник смог попасть внутрь и обнаружил тело. По сообщениям СМИ, накануне отец Виктора уехал в командировку, и молодой человек оставался дома один. Эти сведения опубликованы журналистами со ссылкой на местных собеседников и не заменяют материалы уголовного дела.", en: "Viktor Yakovenko worked as a driver for the Shalgai rural akimat. On 2 December 2016 he did not report for work. Akimat staff went to his home; a relative later entered and found him. Media reports said his father had left on a work trip and Viktor was alone. These details come from contemporary reporting and are not a substitute for the criminal case file." } },
      { kind: "h", text: { ru: "Что сообщали журналисты", en: "What journalists reported" } },
      { kind: "p", text: { ru: "В публикации Tengrinews от 7 декабря 2016 года со ссылкой на соседа, участвовавшего в осмотре как понятой, описывались связанные руки и необычные обстоятельства обнаружения тела. Редакция Dark Atlas сознательно не превращает эти детали в сенсационный пересказ: они важны только как часть опубликованного свидетельства, достоверность и полноту которого необходимо сверять с официальными документами.", en: "A 7 December 2016 Tengrinews report, quoting a neighbour who attended the scene as a witness, described bound hands and unusual circumstances. Dark Atlas does not sensationalize these details: they remain a published witness account that should be checked against official records." } },
      { kind: "h", text: { ru: "Хронология расследования и противоречие статусов", en: "Investigation timeline and conflicting status reports" } },
      { kind: "p", text: { ru: "В декабре 2016 года полиция сообщала, что дело не раскрыто. В январе 2017 года прокуратура подтверждала досудебное расследование по статье об убийстве. В апреле 2017 года Tengrinews передал сообщение о прекращении дела: следствие не усмотрело состава преступления. В той же публикации приводилась критика этого решения и обещание прокуратуры проверить его законность. В открытых источниках, найденных для этой публикации, нет доступного итогового постановления проверки или полного процессуального документа.", en: "In December 2016 police said the case was unsolved. In January 2017 the prosecutor's office confirmed a pre-trial investigation under the murder statute. In April 2017 Tengrinews reported that the case had been discontinued because investigators found no corpus delicti. The same report quoted criticism and a promise of prosecutorial review. The public sources located for this article do not include the final review decision or complete procedural documents." } },
      { kind: "h", text: { ru: "Что ещё требуется проверить", en: "What still needs verification" } },
      { kind: "p", text: { ru: "Ключевые вопросы для дальнейшей работы: почему публикации указывают разные даты обнаружения — 1 и 2 декабря; заключение судебно-медицинской экспертизы; процессуальное основание прекращения дела; проводилась ли прокурорская проверка и чем она завершилась; сохранились ли дополнительные публикации местной газеты «Надежда». Мы не называем конкретных подозреваемых и не строим версии о личной жизни погибшего: открытых доказательств для этого недостаточно.", en: "Key research questions: the exact discovery date; the forensic conclusion; the legal grounds for discontinuance; whether the promised prosecutorial review took place and its outcome; and whether further reports survive in the local Nadezhda newspaper. We name no suspects and speculate neither about the victim's private life nor motives: public evidence is insufficient." } }
    ],
    confidence: "documented",
    locationIds: [],
    investigationId: "inv-yakovenko-shalgai",
    sources: [
      { label: "Tengrinews — new details in the death of the akim's driver (7 Dec 2016)", url: "https://tengrinews.kz/crime/stali-izvestny-novye-detali-zagadocnoi-smerti-voditelia-307686/" },
      { label: "MGorod — the murder of the rural akim's driver remains unsolved (23 Dec 2016)", url: "https://mgorod.kz/news/ubijstvo-voditelya-selskogo-akima-v-zko-ostaetsya-neraskrytym" },
      { label: "MGorod — prosecutor's office statement on the investigation (11 Jan 2017)", url: "https://mgorod.kz/news/zhitel-zko-izbezhal-nakazaniya-za-razglashenie-podrobnostej-ubijstva-v-svyazi-s-amnestiej" },
      { label: "Tengrinews — case discontinued; questions raised (15 Apr 2017)", url: "https://tengrinews.kz/crime/zagadocnaia-smert-22-letnego-voditelia-akima-delo-zaslo-316160/" }
    ]
  },
  {
    id: "art-talovaya-burial-mounds",
    slug: "talovaya-three-ancient-necropolises",
    image: "/images/talovaya-field.svg",
    category: "dark-history",
    date: "2026-12-06",
    readMinutes: 6,
    tags: ["Таловая", "археология", "ранний железный век", "ЗКО"],
    title: { ru: "Таловая: три древних могильника на краю степи", en: "Talovaya: three ancient burial grounds on the steppe edge" },
    excerpt: { ru: "Рядом с небольшим селом в Западно-Казахстанской области официально учтены три археологических могильника эпохи раннего железного века. Что известно о них — и чего пока нельзя утверждать.", en: "Three Early Iron Age burial grounds are officially listed near a small village in West Kazakhstan. What is known about them — and what cannot yet be claimed." },
    blocks: [
      { kind: "h", text: { ru: "Село с долгой историей", en: "A village with a long history" } },
      { kind: "p", text: { ru: "Таловая входит в Шалгайский сельский округ Западно-Казахстанской области. Исторические справочные сведения относят основание хутора Таловый к 1837 году; поселение находилось на старом торговом тракте и у реки Таловой, притока Камелика. Это пограничная степная территория, чья история значительно старше современных административных границ.", en: "Talovaya belongs to the Shalgai rural district in West Kazakhstan. Historical reference material dates the Talovy hamlet to 1837; the settlement stood on an old trade route by the Talovaya River, a tributary of the Kamelik. Its history predates modern administrative borders." } },
      { kind: "h", text: { ru: "Три объекта в государственном перечне", en: "Three sites in the state register" } },
      { kind: "p", text: { ru: "В государственном списке памятников истории и культуры местного значения ЗКО перечислены могильники Таловая I, II и III, отнесённые к эпохе раннего железного века. В документе указаны ориентировочные расстояния: 1,5 км, 4 км и 5,5 км к юго-востоку от села соответственно. Это археологические памятники, а не подтверждение недавних тайных захоронений или криминальных эпизодов.", en: "The West Kazakhstan state register of local historical and cultural monuments lists Talovaya I, II and III as Early Iron Age burial grounds. The document gives approximate distances of 1.5 km, 4 km and 5.5 km southeast of the village. These are archaeological sites, not evidence of recent secret burials or criminal incidents." } },
      { kind: "h", text: { ru: "Легенды и проверяемые следы", en: "Legends and verifiable traces" } },
      { kind: "p", text: { ru: "В доступных открытых источниках пока не обнаружены надёжно подтверждённые сообщения о НЛО, призраках или чупакабре именно в Таловой и соседнем Партизане. Поэтому материал открывает исследовательское направление, а не выдаёт фольклор за установленный факт. Для продолжения нужны местные устные свидетельства с датами, точными местами и независимыми подтверждениями, а также археологические паспорта объектов.", en: "The open sources located so far contain no reliably corroborated reports of UFOs, ghosts or chupacabras specifically in Talovaya or nearby Partizan. This article therefore opens a research lead rather than presenting folklore as fact. Further work needs dated local testimony, precise locations, independent corroboration and the archaeological site records." } }
    ],
      { kind: "h", text: { ru: "Что скрывается за названием «Партизан»", en: "What lies behind the name 'Partizan'" } },
      { kind: "p", text: { ru: "В окрестной географии есть ещё один исторический след: в справочных материалах соседние Карпово (ныне Тындала) и Белоглинка фигурируют под прежними названиями, связанными с совхозом «Красный Партизан» и его фермой № 2. Это помогает объяснить, почему местные жители могут называть разные точки одним старым именем «Партизан». Белоглинка была упразднена в 2011 году. Пока это подтверждённая историко-географическая зацепка, а не свидетельство отдельного криминального или паранормального события.", en: "There is another historical trace in the surrounding geography: reference material records nearby Karpovo (now Tyndala) and Beloglinka under former names associated with the Krasny Partizan state farm and its Farm No. 2. This may explain why locals use the old name 'Partizan' for more than one place. Beloglinka was abolished as a settlement in 2011. This is a documented historical-geographic lead, not evidence of a criminal or paranormal event." } }
    ],
    confidence: "documented",
    locationIds: [],
    sources: [
      { label: "Әділет — State list of local historical and cultural monuments of West Kazakhstan Region (entries 819–821)", url: "https://insecure.zan.kz/rus/docs/V20Z0006567" },
      { label: "Talovaya, West Kazakhstan — historical and geographic reference", url: "https://ru.wikipedia.org/wiki/Таловая_(Западно-Казахстанская_область)" },
      { label: "Beloglinka — former Farm No. 2 of Krasny Partizan; Karpovo/Tyndala — former sovkhoz name", url: "https://ru.wikipedia.org/wiki/Белоглинка_(Западно-Казахстанская_область)" }
    ]
  },
];

export const ARTICLE_BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));

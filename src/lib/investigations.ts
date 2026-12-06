import type { Investigation } from "./types";

/**
 * Starter investigations. Facts and evidence are kept separate from theories;
 * each theory carries its own confidence. Sources are real and checkable.
 */
export const INVESTIGATIONS: Investigation[] = [
  {
    id: "inv-dyatlov",
    slug: "dyatlov-pass-1959",
    category: "unsolved",
    status: "active",
    period: "1959 — настоящее время",
    title: {
      ru: "Перевал Дятлова: хроника и версии",
      en: "Dyatlov Pass: chronology and theories",
    },
    summary: {
      ru: "В ночь на 2 февраля 1959 года группа Игоря Дятлова покинула палатку на склоне Холат-Сяхыл и погибла. Разбираем документированную хронологию, вещественные данные и основные версии.",
      en: "On the night of 1–2 February 1959, Igor Dyatlov's group left their tent on Kholat Syakhl and died. We lay out the documented timeline, evidence and main theories.",
    },
    facts: [
      {
        ru: "Группа из 9 туристов УПИ вышла на маршрут 23 января 1959 г.; последний дневник датирован 31 января.",
        en: "Nine UPI hikers started the route on 23 January 1959; the last diary entry is dated 31 January.",
      },
      {
        ru: "Палатка была найдена разрезанной изнутри; обувь и верхняя одежда частично остались в ней.",
        en: "The tent was found cut open from inside; boots and some outer clothing remained in it.",
      },
      {
        ru: "Следы группы вели вниз по склону к лесу в примерно 1,5 км; следов борьбы и чужих людей следствие не зафиксировало.",
        en: "Tracks led downhill to the forest about 1.5 km away; the inquiry recorded no signs of struggle or third parties.",
      },
      {
        ru: "Причины смерти: шестеро — переохлаждение; Дубинина, Золотарёв и Тибо-Бриньоль — тяжёлые травмы без внешних повреждений кожи.",
        en: "Cause of death: six from hypothermia; Dubinina, Zolotaryov and Thibault-Brignolles from severe internal injuries without external wounds.",
      },
      {
        ru: "1959 г. следствие прекратило дело «за отсутствием состава», назвав причиной стихийную силу.",
        en: "In 1959 the inquiry closed the case citing a 'compelling natural force'.",
      },
      {
        ru: "2021 г. — публикация модели лавины (Gaume & Puzrin, Communications Earth & Environment); 2020 г. — выводы prosecutors.ru о лавине.",
        en: "2021: an avalanche-slab model (Gaume & Puzrin); 2020: the Russian prosecutor's office concluded avalanche.",
      },
    ],
    evidence: [
      {
        ru: "Уголовное дело № 15 (частично рассекречено в 1990-х, оригинал — в архиве Генпрокуратуры).",
        en: "Criminal case No. 15 (partially declassified in the 1990s, held by the Prosecutor General's archive).",
      },
      {
        ru: "Дневники участников и фотоплёнка последнего дня, найденные с телами.",
        en: "Hikers' diaries and the final roll of film found with the bodies.",
      },
      {
        ru: "Судебно-медицинские акты Вожакова и Возрождённого с описанием травм.",
        en: "Forensic reports by Vozhakov and Vozrozhdenny describing the injuries.",
      },
    ],
    versions: [
      {
        title: { ru: "Снежная доска / лавина", en: "Snow slab / avalanche" },
        body: {
          ru: "Задержанная снежная плита сошла на склоне ~23°, где лавины формально «не ожидались». Объясняет разрез палатки (спешная эвакуация без обуви) и часть травм; критикуется за слабость следовой картины и низкий угол.",
          en: "A delayed snow slab released on a ~23° slope where avalanches were 'not expected'. Explains the cut tent and some injuries; criticized over the sparse track picture.",
        },
        confidence: "documented",
      },
      {
        title: { ru: "Katabatic wind («горная торнадо»)", en: "Katabatic wind" },
        body: {
          ru: "Гипотеза о мощном локальном ветре, заставившем группу покинуть палатку. Объясняет эвакуацию, но не объясняет тяжёлые травмы троих.",
          en: "A violent katabatic wind forced the group out; explains evacuation but not the severe injuries.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Преступление / силовое воздействие", en: "Third-party violence" },
        body: {
          ru: "Долго бытовавшая версия, не подтверждённая следствием: следов чужих людей, борьбы и изъятых ценностей не зафиксировано. Остается в списке для полноты картины, статус — не подтверждено.",
          en: "A long-standing theory not supported by the inquiry: no third-party tracks or robbery. Listed for completeness; unverified.",
        },
        confidence: "unverified",
      },
      {
        title: { ru: "Инфразвук / паника", en: "Infrasound / panic" },
        body: {
          ru: "Модель штормового ветра над гребнем, порождающего инфразвук и ощущение беспричинной тревоги (Kontorovich, 2019). Ни одной задокументированной проверке не поддаётся.",
          en: "Storm wind over the ridge generating infrasound and dread (Kontorovich, 2019); cannot be tested against records.",
        },
        confidence: "disputed",
      },
    ],
    contradictions: [
      {
        ru: "Угол склона в районе палатки в актах указан от 12° до 30° в разных источниках — это критично для лавинной версии.",
        en: "The slope angle at the tent varies from 12° to 30° across documents — critical for the avalanche theory.",
      },
      {
        ru: "Часть травм (переломы без повреждений кожи) в 1959 г. объясняли по-разному; современные биомеханики спорят о типе воздействия.",
        en: "The 1959 reports explain the closed fractures inconsistently; biomechanics still debate the mechanism.",
      },
    ],
    timeline: [
      { date: "1959-01-23", text: { ru: "Старт маршрута из Ивделя.", en: "Route start from Ivdel." }, kind: "event" },
      { date: "1959-02-01", text: { ru: "Последняя ночёвка на склоне; группа покидает палатку.", en: "Final camp on the slope; the group leaves the tent." }, kind: "event" },
      { date: "1959-02-26", text: { ru: "Найдены палатка и первые тела.", en: "Tent and first bodies discovered." }, kind: "evidence" },
      { date: "1959-05", text: { ru: "Найдены останки в овраге под насыпью снега.", en: "Remains found in a ravine under snow." }, kind: "evidence" },
      { date: "1959-05-28", text: { ru: "Дело прекращено «за отсутствием состава».", en: "Case closed for lack of corpus delicti." }, kind: "decision" },
      { date: "2019", text: { ru: "Возобновление проверки Генпрокуратурой.", en: "New prosecutorial review opened." }, kind: "decision" },
      { date: "2020", text: { ru: "Официальный вывод: лавина.", en: "Official conclusion: avalanche." }, kind: "decision" },
      { date: "2021", text: { ru: "Модель задержанной лавины в Communications Earth & Environment.", en: "Delayed-avalanche model in Communications Earth & Environment." }, kind: "evidence" },
    ],
    locationIds: ["loc-dyatlov"],
    entityIds: ["ent-dyatlov-igor", "ent-upi", "ent-sverdlovsk-region"],
    sources: [
      {
        label: "Communications Earth & Environment — Gaume & Puzrin (2021)",
        url: "https://www.nature.com/articles/s43247-020-00081-8",
      },
      {
        label: "Генпрокуратура РФ — материалы проверки (2020)",
        url: "https://epp.genproc.gov.ru/web/proc-74/activity/smi/news/press-release-56747",
      },
      {
        label: "OpenAlex — Dyatlov Pass research",
        url: "https://api.openalex.org/works?search=dyatlov%20pass",
      },
    ],
  },
  {
    id: "inv-asharshylyk",
    slug: "asharshylyk-kazakhstan",
    category: "dark-history",
    status: "active",
    period: "1929–1934",
    title: {
      ru: "Ашаршылык: голод в Казахстане",
      en: "Asharshylyk: the Kazakhstan famine",
    },
    summary: {
      ru: "Одна из самых тяжёлых демографических катастроф XX века и центральная тема современной казахстанской исторической памяти. Разделение фактов (переписи, отчёты) и оценок (юридическая квалификация).",
      en: "One of the 20th century's worst demographic catastrophes and a central theme of Kazakh historical memory. Facts from censuses are kept apart from legal assessments.",
    },
    facts: [
      {
        ru: "Перепись 1926 г. фиксировала в Казахской АССР ~6,2 млн человек; перепись 1937 г. — резкое сокращение.",
        en: "The 1926 census recorded ~6.2 million in the Kazakh ASSR; the 1937 census shows a sharp drop.",
      },
      {
        ru: "1929–1933 гг. — насильственная коллективизация и «малый Октябрь»: конфискация скота у кочевников (акт 1928 г.).",
        en: "1929–1933: forced collectivization and the 'Little October'; cattle confiscation decree of 1928.",
      },
      {
        ru: "Оценки демографов: прямые потери порядка 1,2–1,5 млн казахов; сотни тысяч мигрировали за пределы республики.",
        en: "Demographers estimate 1.2–1.5 million direct Kazakh losses plus mass migration.",
      },
      {
        ru: "В 2021 г. парламент Казахстана принял заявление о геноциде; официальные архивы частично рассекречены.",
        en: "In 2021 Kazakhstan's parliament declared it a genocide; archives are partially declassified.",
      },
    ],
    evidence: [
      {
        ru: "Материалы переписей 1926/1937/1939 гг. и фонда ЦСУ.",
        en: "1926/1937/1939 census materials of the Central Statistical Office.",
      },
      {
        ru: "Депеши и отчёты края в Москву (ГА РК, фонд 1137).",
        en: "Cable traffic between the region and Moscow (State Archive of Kazakhstan, fond 1137).",
      },
      {
        ru: "Публикации Cameron (SUNY Press, 2018) и Ohayon (CNRS) на материалах архивов.",
        en: "Cameron (SUNY Press, 2018) and Ohayon (CNRS) archive-based studies.",
      },
    ],
    versions: [
      {
        title: { ru: "Преднамеренная политика", en: "Deliberate policy" },
        body: {
          ru: "Позиция казахстанских историков и парламента: конфискация и запрет откочёвки были целенаправленными. Юридический статус — политическая оценка, продолжается работа исследователей.",
          en: "The position of Kazakh historians and parliament: confiscation and migration bans were intentional. Legally a political assessment.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Системный сбой сталинской модели", en: "Systemic Stalinist failure" },
        body: {
          ru: "Часть западных историков рассматривает голод как результат коллективизации в целом, без этнического намерения. Спор идёт вокруг документированных решений по кочевым регионам.",
          en: "Some Western historians see it as a byproduct of collectivization at large; the debate turns on documented regional decisions.",
        },
        confidence: "disputed",
      },
    ],
    contradictions: [
      {
        ru: "Расхождения в подсчётах потерь между переписью 1937 г. (засекреченной) и демографическими реконструкциями.",
        en: "Loss estimates diverge between the (once-secret) 1937 census and demographic reconstructions.",
      },
      {
        ru: "Часть архивов по кочевым маршрутам и беженцам остаётся недоступной или рассекречена фрагментарно.",
        en: "Some archives on nomad routes and refugees remain closed or partially declassified.",
      },
    ],
    timeline: [
      { date: "1928", text: { ru: "Конфискация имущества крупных баев.", en: "Confiscation of large cattle-holders' property." }, kind: "decision" },
      { date: "1929", text: { ru: "Начало сплошной коллективизации.", en: "Forced collectivization begins." }, kind: "decision" },
      { date: "1931", text: { ru: "Пик голода и массовая откочёвка.", en: "Famine peak and mass migration." }, kind: "event" },
      { date: "1933", text: { ru: "Продовольственная помощь и стабилизация.", en: "Food relief and stabilization." }, kind: "event" },
      { date: "1937", text: { ru: "Перепись фиксирует демографический провал.", en: "The census records the demographic collapse." }, kind: "evidence" },
      { date: "2021-05", text: { ru: "Заявление парламента РК о геноциде.", en: "Parliament's genocide declaration." }, kind: "decision" },
    ],
    locationIds: ["loc-almaty-famine", "loc-kgb-archive"],
    entityIds: ["ent-goloshchekin", "ent-kazakh-assr"],
    sources: [
      {
        label: "Cameron, The Hungry Steppe (SUNY Press, 2018)",
        url: "https://sunypress.edu/Books/T/The-Hungry-Steppe",
      },
      {
        label: "OpenAlex — Kazakh famine demography",
        url: "https://api.openalex.org/works?search=kazakhstan%20famine%20asharshylyk",
      },
      {
        label: "Wikipedia — Kazakh famine of 1930–1933",
        url: "https://en.wikipedia.org/wiki/Kazakh_famine_of_1930%E2%80%931933",
      },
    ],
  },
  {
    id: "inv-enfield",
    slug: "enfield-poltergeist",
    category: "paranormal",
    status: "cold",
    period: "1977–1979",
    title: {
      ru: "Энфилд: полтергейст под наблюдением",
      en: "Enfield: a poltergeist under observation",
    },
    summary: {
      ru: "Кейс, ставший полигоном для методологии: как отличить наблюдаемое событие от его интерпретации. Составляли протоколы, аудио, свидетельства — и часть из них оказалась мистификацией.",
      en: "A case that became a methodology drill: separating observed events from interpretation. Protocols and tape exist — and part of it was admitted hoaxing.",
    },
    facts: [
      {
        ru: "События в доме Ходжсонов (Энфилд, Лондон) с августа 1977 по 1979 г.; зафиксированы визиты полиции и прессы.",
        en: "Events at the Hodgson house (Enfield, London) from August 1977 to 1979; police and press visits are documented.",
      },
      {
        ru: "СПР (Society for Psychical Research) направила Maurice Grosse и Guy Lyon Playfair, вели дневники наблюдений.",
        en: "The SPR sent Maurice Grosse and Guy Lyon Playfair, who kept observation diaries.",
      },
      {
        ru: "Около 30–40 часов аудиозаписей; часть голосов связана с дочерью Джанет.",
        en: "Some 30–40 hours of tape; several 'voices' were traced to daughter Janet.",
      },
      {
        ru: "Джанет и Маргарет позже признали часть эпизодов инсценировкой; другие свидетели это отвергают.",
        en: "Janet and Margaret later admitted some episodes were staged; other witnesses dispute it.",
      },
    ],
    evidence: [
      {
        ru: "Аудиозаписи и дневники SPR (архив Кембриджа).",
        en: "SPR tapes and diaries (Cambridge archive).",
      },
      {
        ru: "Фотографии и репортажи Daily Mirror 1977–78 гг.",
        en: "Daily Mirror photographs and reports, 1977–78.",
      },
      {
        ru: "Отчёты полиции о посещениях дома.",
        en: "Police visit reports.",
      },
    ],
    versions: [
      {
        title: { ru: "Мистификация + групповая динамика", en: "Hoax plus family dynamics" },
        body: {
          ru: "Часть эпизодов инсценирована детьми в стрессовой семейной ситуации; объясняет признания и артефакты записи.",
          en: "Some episodes staged by children under family stress; matches the admissions and tape artifacts.",
        },
        confidence: "documented",
      },
      {
        title: { ru: "Наблюдаемые события без объяснения", en: "Unexplained residual events" },
        body: {
          ru: "Меньшая часть наблюдений (по свидетельствам сторонних очевидцев) не получила объяснения — статус остаётся спорным.",
          en: "A minority of third-party observations remain unexplained; still disputed.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Паранормальное явление", en: "A genuine paranormal event" },
        body: {
          ru: "Позиция части SPR-исследователей. Не имеет воспроизводимых подтверждений, поэтому в платформе классифицируется как неподтверждённое.",
          en: "Held by some SPR researchers; no reproducible confirmation, classified unverified.",
        },
        confidence: "unverified",
      },
    ],
    contradictions: [
      {
        ru: "Показания соседей и полицейских расходятся: одни видели перемещения предметов, другие — только семейные ссоры.",
        en: "Neighbour and police accounts diverge: some saw objects moving, others only quarrels.",
      },
      {
        ru: "Признания Джанет относятся к конкретным эпизодам и не охватывают весь период наблюдений.",
        en: "Janet's admissions cover specific episodes, not the whole period.",
      },
    ],
    timeline: [
      { date: "1977-08", text: { ru: "Первые звонки в полицию и прессу.", en: "First calls to police and press." }, kind: "event" },
      { date: "1977-09", text: { ru: "SPR начинает постоянное наблюдение.", en: "SPR begins continuous observation." }, kind: "search" },
      { date: "1977-12", text: { ru: "Пик публичности, Daily Mirror.", en: "Publicity peak, Daily Mirror." }, kind: "event" },
      { date: "1979", text: { ru: "Затухание событий; SPR публикует сводку.", en: "Events fade; SPR publishes a summary." }, kind: "decision" },
      { date: "2015+", text: { ru: "Признания участниц в интервью (Channel 4 и др.).", en: "Participants' admissions in interviews." }, kind: "evidence" },
    ],
    locationIds: ["loc-enfield"],
    entityIds: ["ent-spr"],
    sources: [
      {
        label: "BBC Archive — Enfield reporting",
        url: "https://www.bbc.co.uk/archive/enfield-poltergeist/zh7rd6f",
      },
      {
        label: "OpenAlex — Enfield poltergeist case studies",
        url: "https://api.openalex.org/works?search=enfield%20poltergeist",
      },
    ],
  },
  {
    id: "inv-ripper",
    slug: "whitechapel-1888",
    category: "human-monsters",
    status: "cold",
    period: "1888–1891",
    title: {
      ru: "Уайтчепл: анатомия дела «Джека-потрошителя»",
      en: "Whitechapel: anatomy of the Ripper file",
    },
    summary: {
      ru: "Классическое нераскрытое дело: 11 жертв в файлах Скотленд-Ярда, сотни версий и ни одного доказательства личности преступника. Учебное досье о том, как работают и ломаются исторические доказательства.",
      en: "The classic open case: 11 victims in Scotland Yard's files, hundreds of theories, no proof of identity. A study in how historical evidence works and fails.",
    },
    facts: [
      {
        ru: "В файлах полиции (MEPO 3/140) значатся 11 жертв «Whitechapel murders»; канонические пять — с августа по ноябрь 1888 г.",
        en: "Police files (MEPO 3/140) list 11 'Whitechapel murders' victims; the canonical five fall between August and November 1888.",
      },
      {
        ru: "Письмо «Dear Boss» (сентябрь 1888) дало прессе имя «Джек-потрошитель»; авторство письма не установлено.",
        en: "The 'Dear Boss' letter (September 1888) gave the press the name; its authorship is unknown.",
      },
      {
        ru: "Врачи-судмедэксперты того времени оставили противоречащие друг другу описания, что до сих пор мешает связать все случаи.",
        en: "Period forensic doctors left contradictory descriptions, still blocking case linkage.",
      },
      {
        ru: "Ни один подозреваемый не был предан суду; дело официально не закрыто.",
        en: "No suspect was ever tried; the case was never formally closed.",
      },
    ],
    evidence: [
      {
        ru: "Архив UK National Archives: MEPO 3/140, H Division papers.",
        en: "UK National Archives: MEPO 3/140, H Division papers.",
      },
      {
        ru: "Отчёты коронеров и газетные протоколы (Casebook archive).",
        en: "Coroners' reports and newspaper transcriptions (Casebook archive).",
      },
      {
        ru: "«Шаль Шоука» с предполагаемыми биопятнами — статус спорный, независимая проверка не завершена.",
        en: "The 'Shawl' with claimed bio-stains — disputed, no completed independent test.",
      },
    ],
    versions: [
      {
        title: { ru: "Местный житель с медицинскими навыками", en: "Local with medical skill" },
        body: {
          ru: "Историческая рабочая версия следствия; опирается на характер ран, но не подтверждается другими данными.",
          en: "The period working theory, based on wound character; unsupported by other data.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Аарон Косминский", en: "Aaron Kosminski" },
        body: {
          ru: "Подозреваемый полиции; в 2014–2019 гг. заявляли о ДНК-совпадении по шали. Методология и цепочка владения образцом оспорены журналом Nature и независимыми генетиками.",
          en: "A police suspect; 2014–2019 claims of DNA match via the shawl were contested in Nature and by independent geneticists.",
        },
        confidence: "disputed",
      },
      {
        title: { ru: "Другие кандидаты (Мэйбрик, Чепмен и др.)", en: "Other candidates (Maybrick, Chapman...)" },
        body: {
          ru: "Сотни версий без доказательств; каждая опровергается хронологией или качеством источников.",
          en: "Hundreds of theories without evidence, refuted by chronology or source quality.",
        },
        confidence: "unverified",
      },
    ],
    contradictions: [
      {
        ru: "Судмедэксперты Браун и Филлипс расходятся в описании орудия и порядка ранений.",
        en: "Drs. Brown and Phillips disagree on the instrument and wound order.",
      },
      {
        ru: "ДНК-исследование шали не воспроизведено; происхождение образца нельзя проследить до 1888 г.",
        en: "The shawl DNA study is unreproduced; the artifact's chain of custody stops far from 1888.",
      },
    ],
    timeline: [
      { date: "1888-08-31", text: { ru: "Первое каноническое убийство (Мэри Энн Николс).", en: "First canonical murder (Mary Ann Nichols)." }, kind: "event" },
      { date: "1888-09-27", text: { ru: "Получено письмо «Dear Boss».", en: "'Dear Boss' letter received." }, kind: "evidence" },
      { date: "1888-09-30", text: { ru: "Двойное событие; записка на стене «Goulston St.».", en: "Double event; Goulston Street graffito." }, kind: "evidence" },
      { date: "1888-11-09", text: { ru: "Убийство Мэри Джейн Келли.", en: "Mary Jane Kelly murder." }, kind: "event" },
      { date: "1892", text: { ru: "Официальное прекращение активного расследования.", en: "Active investigation formally wound down." }, kind: "decision" },
    ],
    locationIds: ["loc-whitechapel"],
    entityIds: ["ent-metpolice", "ent-swinburn"],
    sources: [
      {
        label: "UK National Archives — MEPO 3/140",
        url: "https://discovery.nationalarchives.gov.uk/details/r/C11728",
      },
      {
        label: "Casebook: Jack the Ripper",
        url: "https://www.casebook.org/",
      },
      {
        label: "Nature — critique of shawl DNA claims",
        url: "https://www.nature.com/articles/d41586-019-00545-z",
      },
    ],
  },
  {
    id: "inv-yakovenko-shalgai",
    slug: "yakovenko-shalgai-2016",
    image: "/images/yakovenko-file.svg",
    category: "unsolved",
    status: "cold",
    period: "2016–2017 / public record review",
    title: { ru: "Виктор Яковенко: дело из Шалгай", en: "Viktor Yakovenko: the Shalgai case" },
    summary: { ru: "22-летний водитель сельского акима был найден мёртвым в собственном доме в декабре 2016 года. Публичные сообщения о ходе дела противоречат друг другу: сначала оно числилось нераскрытым, затем сообщалось о прекращении расследования за отсутствием состава преступления. Досье собирает только проверяемые публикации и вопросы, требующие документов.", en: "A 22-year-old rural akim's driver was found dead at home in December 2016. Public reports conflict: first the case was described as unsolved, later as discontinued for lack of corpus delicti. This dossier collects verifiable reporting and questions that still require documents." },
    facts: [
      { ru: "Виктор Яковенко, 22 года, работал водителем в сельском акимате посёлка Шалгай Зеленовского района ЗКО.", en: "Viktor Yakovenko, 22, worked as a driver for the rural akimat in Shalgai, West Kazakhstan." },
      { ru: "Тело обнаружили в его собственном доме в начале декабря 2016 года; в публикациях встречаются даты 1 и 2 декабря.", en: "His body was found at home on 2 December 2016 after he failed to report for work." },
      { ru: "В декабре 2016 года полиция сообщала, что дело о смерти молодого человека остаётся нераскрытым.", en: "In December 2016 police said the case remained unsolved." },
      { ru: "В январе 2017 года прокуратура подтверждала досудебное расследование по статье 99 УК РК; отдельно расследовалось разглашение данных следствия.", en: "In January 2017 the prosecutor's office confirmed a pre-trial investigation under Article 99; a separate inquiry concerned disclosure of investigative details." },
      { ru: "В апреле 2017 года Tengrinews сообщил о прекращении дела, поскольку следствие не усмотрело состава преступления.", en: "In April 2017 Tengrinews reported that the case had been discontinued because investigators found no corpus delicti." }
    ],
    evidence: [
      { ru: "Публикация Tengrinews от 7 декабря 2016 года с пересказом показаний соседа, присутствовавшего при осмотре как понятой.", en: "Tengrinews report of 7 December 2016 quoting a neighbour who attended the scene as a witness." },
      { ru: "Сообщение MGorod от 23 декабря 2016 года: полиция называла дело нераскрытым.", en: "MGorod report of 23 December 2016 stating police considered the case unsolved." },
      { ru: "Публикация MGorod от 11 января 2017 года со ссылкой на прокуратуру о расследовании по статье 99 УК РК.", en: "MGorod report of 11 January 2017 quoting the prosecutor's office on the Article 99 investigation." },
      { ru: "Публикация Tengrinews от 15 апреля 2017 года о прекращении дела и критике этого решения.", en: "Tengrinews report of 15 April 2017 on discontinuance and criticism of that decision." }
    ],
    versions: [
      { title: { ru: "Официальное процессуальное решение: прекращение дела", en: "Official procedural outcome: discontinuance" }, body: { ru: "В апреле 2017 года СМИ сообщили, что следствие не усмотрело состава преступления. Для точной оценки необходим сам процессуальный документ и результат обещанной прокурорской проверки.", en: "Media reported in April 2017 that investigators found no corpus delicti. The actual procedural decision and outcome of the promised prosecutorial review are needed to assess this." }, confidence: "documented" },
      { title: { ru: "Версия о насильственной смерти", en: "Violent-death account" }, body: { ru: "Ранние публикации передавали сведения о признаках удушения и обстоятельствах обнаружения тела. Это журналистские сообщения и свидетельские слова, а не доступное платформе судебно-медицинское заключение.", en: "Early reports described signs of strangulation and the circumstances of discovery. These are media accounts and witness statements, not a forensic report available to this platform." }, confidence: "disputed" },
      { title: { ru: "Самоубийство или несчастный случай", en: "Suicide or accident" }, body: { ru: "В доступных публикациях нет достаточных материалов, чтобы подтвердить или исключить эти объяснения. Не следует объявлять их установленными версиями следствия без первичного документа.", en: "Available reporting does not provide enough material to confirm or exclude these explanations. They should not be presented as established investigative theories without primary documentation." }, confidence: "unverified" }
    ],
    contradictions: [
      { ru: "В декабре 2016 года дело называли нераскрытым, в январе 2017-го прокуратура говорила о продолжающемся расследовании, а в апреле сообщалось о прекращении дела.", en: "In December 2016 the case was described as unsolved; in January 2017 prosecutors said it was ongoing; in April reports said it had been discontinued." },
      { ru: "Публичная формулировка «не усмотрели состава преступления» сама по себе не объясняет медицинскую причину смерти и не заменяет постановление о прекращении.", en: "The public phrase 'no corpus delicti' does not by itself explain the medical cause of death or replace the discontinuance order." }
    ],
    timeline: [
      { date: "2016-12-01/02", text: { ru: "Обнаружено тело Виктора Яковенко; начато досудебное расследование.", en: "Viktor Yakovenko's body is found; pre-trial investigation begins." }, kind: "event" },
      { date: "2016-12-07", text: { ru: "Tengrinews публикует материал с рассказом свидетеля осмотра.", en: "Tengrinews publishes an account from a scene witness." }, kind: "evidence" },
      { date: "2016-12-23", text: { ru: "MGorod сообщает, что дело остаётся нераскрытым.", en: "MGorod reports that the case remains unsolved." }, kind: "evidence" },
      { date: "2017-01-11", text: { ru: "Прокуратура подтверждает расследование по статье 99 УК РК.", en: "Prosecutors confirm an investigation under Article 99." }, kind: "evidence" },
      { date: "2017-04-15", text: { ru: "Сообщается о прекращении дела; публично обсуждается законность решения.", en: "Discontinuance is reported; the legality of the decision is publicly questioned." }, kind: "decision" }
    ],
    locationIds: [],
    entityIds: [],
    sources: [
      { label: "Tengrinews — 7 December 2016", url: "https://tengrinews.kz/crime/stali-izvestny-novye-detali-zagadocnoi-smerti-voditelia-307686/" },
      { label: "MGorod — 23 December 2016", url: "https://mgorod.kz/news/ubijstvo-voditelya-selskogo-akima-v-zko-ostaetsya-neraskrytym" },
      { label: "MGorod — 11 January 2017", url: "https://mgorod.kz/news/zhitel-zko-izbezhal-nakazaniya-za-razglashenie-podrobnostej-ubijstva-v-svyazi-s-amnestiej" },
      { label: "Tengrinews — 15 April 2017", url: "https://tengrinews.kz/crime/zagadocnaia-smert-22-letnego-voditelia-akima-delo-zaslo-316160/" }
    ]
  },
];

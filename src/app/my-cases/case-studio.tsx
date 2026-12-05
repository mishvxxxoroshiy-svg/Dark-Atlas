"use client";

import { useState } from "react";
import {
  Archive,
  AudioLines,
  BookOpen,
  ChevronRight,
  Clock3,
  FileSearch,
  Fingerprint,
  FolderLock,
  GitBranch,
  Image as ImageIcon,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useLocale } from "@/lib/locale-context";

type Tab = "overview" | "timeline" | "evidence" | "hypotheses" | "sources" | "ai";

const copy = {
  ru: {
    eyebrow: "PRIVATE RESEARCH / CASE STUDIO",
    title: "Личное дело",
    lead: "Отдельное защищённое пространство для исследования личных вопросов, документов, хронологии и версий.",
    demo: "ДЕМОНСТРАЦИОННЫЙ МАКЕТ",
    demoTitle: "Вымышленный пример. Не содержит реальных людей или уголовных обвинений.",
    lock: "Реальный приём персональных материалов пока закрыт: сначала должны быть подключены постоянная база данных, шифрование и проверенная изоляция аккаунтов.",
    newCase: "Создать личное дело",
    blocked: "Станет доступно после запуска защищённого хранилища",
    tabs: ["Обзор", "Хронология", "Материалы", "Гипотезы", "Источники", "AI-исследование"],
    caseId: "ДЕЛО / DEMO-001",
    caseTitle: "Пример исследовательского досье",
    caseDesc: "Демонстрационная структура: пользовательский вопрос, список проверяемых утверждений и документы с установленным происхождением.",
    private: "Приватное по умолчанию",
    noPublic: "Не публикуется в атласе и сообществе",
    owner: "Доступ только владельцу",
    progress: "СОСТОЯНИЕ ДЕЛА",
    active: "Черновик исследования",
    next: "Следующий разумный шаг",
    nextText: "Сформулировать проверяемый вопрос и отделить известные факты от предположений.",
    facts: "Проверяемые сведения",
    evidence: "Материалы",
    hypotheses: "Версии",
    sources: "Источники",
    timeline: "Хронология",
    timelineText: "События добавляются с датой, точностью даты и ссылкой на источник. Неизвестная дата остаётся неизвестной.",
    evidenceText: "Документы, фото, аудио, видео и сообщения хранятся отдельно от выводов. Оригиналы не переписываются.",
    hypothesesText: "Каждая версия имеет историю изменений и показывает, какие сведения её поддерживают или опровергают.",
    sourcesText: "Для каждого источника сохраняются исходный адрес, дата получения, авторство и контекст.",
    aiTitle: "Исследовательский движок",
    aiText: "AI сможет проверять последовательность событий, сопоставлять источники, искать противоречия и сравнивать гипотезы. Он не устанавливает виновность и не заменяет следствие.",
    aiGuard: "Перед отправкой любых личных материалов внешней AI-модели потребуется отдельное согласие. Будут доступны минимизация и обезличивание данных.",
    notConnected: "AI-исследование не подключено",
    noSend: "В этом макете ничего не отправляется и не сохраняется.",
    rules: "Правила доказательности",
    rule1: "Заявление пользователя — это заявление, а не подтверждённый факт.",
    rule2: "Источник не становится доказательством автоматически.",
    rule3: "Противоречия сохраняются, а не скрываются AI.",
    rule4: "Частные материалы никогда не попадают в публичный архив или общую память VANTA.",
    people: "Участники и связи",
    map: "География и места",
    workspace: "РАБОЧАЯ СРЕДА",
    secure: "ЗАЩИЩЁННОЕ ХРАНИЛИЩЕ ЕЩЁ НЕ ПОДКЛЮЧЕНО",
  },
  en: {
    eyebrow: "PRIVATE RESEARCH / CASE STUDIO",
    title: "Private case",
    lead: "A separate protected workspace for personal research, documents, timelines and competing explanations.",
    demo: "DEMO MOCKUP",
    demoTitle: "Fictional example. Contains no real people or criminal allegations.",
    lock: "Real personal-data intake is disabled until persistent storage, encryption and verified account isolation are deployed.",
    newCase: "Create private case",
    blocked: "Available after secure storage is launched",
    tabs: ["Overview", "Timeline", "Evidence", "Hypotheses", "Sources", "AI research"],
    caseId: "CASE / DEMO-001",
    caseTitle: "Example research dossier",
    caseDesc: "A demonstration structure: user question, testable claims and documents with known provenance.",
    private: "Private by default",
    noPublic: "Never published to the atlas or community",
    owner: "Owner-only access",
    progress: "CASE STATUS",
    active: "Research draft",
    next: "Next useful step",
    nextText: "Formulate a testable question and separate known facts from assumptions.",
    facts: "Testable claims",
    evidence: "Evidence",
    hypotheses: "Hypotheses",
    sources: "Sources",
    timeline: "Timeline",
    timelineText: "Events carry a date, date precision and source reference. Unknown dates remain unknown.",
    evidenceText: "Documents, photos, audio, video and messages are kept separate from conclusions. Originals are preserved.",
    hypothesesText: "Each explanation has revision history and shows which records support or challenge it.",
    sourcesText: "Each source retains its original URL, retrieval time, attribution and context.",
    aiTitle: "Research engine",
    aiText: "AI will be able to review chronology, compare sources, detect contradictions and compare hypotheses. It does not determine guilt or replace an investigation.",
    aiGuard: "Explicit consent will be required before any private material is sent to an external AI model. Data minimization and redaction will be available.",
    notConnected: "AI research is not connected",
    noSend: "Nothing is sent or saved in this mockup.",
    rules: "Evidence rules",
    rule1: "A user statement is a statement, not a verified fact.",
    rule2: "A source does not automatically become evidence.",
    rule3: "Contradictions are preserved, not hidden by AI.",
    rule4: "Private material never enters the public archive or VANTA shared memory.",
    people: "People and connections",
    map: "Places and geography",
    workspace: "WORKSPACE",
    secure: "SECURE STORAGE NOT CONNECTED",
  },
  kk: {
    eyebrow: "PRIVATE RESEARCH / CASE STUDIO",
    title: "Жеке іс",
    lead: "Жеке зерттеу, құжаттар, оқиғалар хронологиясы мен болжамдарға арналған бөлек қорғалған кеңістік.",
    demo: "ДЕМО НҰСҚАСЫ",
    demoTitle: "Ойдан шығарылған мысал. Нақты адамдар мен қылмыстық айыптаулар жоқ.",
    lock: "Тұрақты дерекқор, шифрлау және аккаунттарды оқшаулау тексерілмейінше жеке деректерді енгізу жабық.",
    newCase: "Жеке іс ашу",
    blocked: "Қорғалған сақтау жүйесі іске қосылғаннан кейін қолжетімді",
    tabs: ["Шолу", "Хронология", "Материалдар", "Болжамдар", "Дереккөздер", "AI зерттеуі"],
    caseId: "ІС / DEMO-001",
    caseTitle: "Зерттеу досьесінің үлгісі",
    caseDesc: "Демо құрылымы: сұрақ, тексерілетін тұжырымдар және шығу тегі белгілі құжаттар.",
    private: "Әдепкіде құпия",
    noPublic: "Атлас пен қауымдастықта жарияланбайды",
    owner: "Тек иесіне қолжетімді",
    progress: "ІСТІҢ КҮЙІ",
    active: "Зерттеу жобасы",
    next: "Келесі қадам",
    nextText: "Тексерілетін сұрақты анықтап, белгілі фактілерді болжамдардан бөлу.",
    facts: "Тексерілетін деректер",
    evidence: "Материалдар",
    hypotheses: "Болжамдар",
    sources: "Дереккөздер",
    timeline: "Хронология",
    timelineText: "Оқиғалар күні, күн дәлдігі және дереккөз сілтемесімен енгізіледі.",
    evidenceText: "Құжаттар, фотолар, аудио, видео және хабарламалар қорытындылардан бөлек сақталады.",
    hypothesesText: "Әр болжамның өзгерістер тарихы және оны растайтын не теріске шығаратын деректері болады.",
    sourcesText: "Әр дереккөздің бастапқы мекенжайы, алынған күні және авторлығы сақталады.",
    aiTitle: "Зерттеу қозғалтқышы",
    aiText: "AI хронологияны тексеріп, дереккөздерді салыстырып, қайшылықтар мен болжамдарды талдай алады. Ол кінәні анықтамайды және тергеуді алмастырмайды.",
    aiGuard: "Жеке материалдарды сыртқы AI моделіне жіберу үшін бөлек келісім қажет. Деректерді азайту және иесіздендіру қарастырылады.",
    notConnected: "AI зерттеуі қосылмаған",
    noSend: "Бұл демо-нұсқада ештеңе жіберілмейді немесе сақталмайды.",
    rules: "Дәлелдеу қағидалары",
    rule1: "Пайдаланушының мәлімдемесі — расталған факт емес.",
    rule2: "Дереккөз автоматты түрде дәлелге айналмайды.",
    rule3: "Қайшылықтар AI тарапынан жасырылмайды.",
    rule4: "Жеке материалдар ашық архивке немесе VANTA ортақ жадына түспейді.",
    people: "Адамдар мен байланыстар",
    map: "Орындар мен география",
    workspace: "ЖҰМЫС КЕҢІСТІГІ",
    secure: "ҚОРҒАЛҒАН САҚТАУ ЖҮЙЕСІ ҚОСЫЛМАҒАН",
  },
} as const;

const tabIcons = [BookOpen, Clock3, Archive, GitBranch, FileSearch, Sparkles];

export function CaseStudio() {
  const { locale } = useLocale();
  const t = copy[locale] ?? copy.ru;
  const [tab, setTab] = useState<Tab>("overview");
  const tabs: Tab[] = ["overview", "timeline", "evidence", "hypotheses", "sources", "ai"];
  const activeIndex = tabs.indexOf(tab);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="atlas-kicker text-primary">{t.eyebrow}</p>
        <span className="border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-primary">{t.demo}</span>
      </div>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-wide sm:text-5xl">{t.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{t.lead}</p>
        </div>
        <div className="border border-primary/25 bg-primary/[0.06] p-4">
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-primary"><LockKeyhole className="h-3.5 w-3.5" />{t.secure}</div>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">{t.lock}</p>
          <button type="button" disabled title={t.blocked} className="mt-4 flex h-10 w-full items-center justify-between border border-border bg-card/50 px-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground opacity-60">
            {t.newCase}<ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-8 border border-sky-300/20 bg-sky-300/[0.035] p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-200/80" />
          <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-sky-100/90">{t.demoTitle}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{t.noSend}</p></div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-[260px_1fr]">
        <aside className="space-y-3">
          <div className="border border-border/70 bg-card/20 p-4">
            <div className="font-mono text-[9px] tracking-[0.18em] text-muted-foreground">{t.caseId}</div>
            <h2 className="mt-3 font-display text-lg font-medium leading-snug">{t.caseTitle}</h2>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">{t.caseDesc}</p>
            <div className="mt-4 space-y-2 border-t border-border/60 pt-3">
              {[t.private, t.noPublic, t.owner].map((label) => <div key={label} className="flex items-center gap-2 text-[10px] text-muted-foreground"><FolderLock className="h-3 w-3 text-primary/80" />{label}</div>)}
            </div>
          </div>
          <div className="border border-border/70 bg-card/20 p-4">
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{t.progress}</div>
            <p className="mt-2 text-sm text-foreground">{t.active}</p>
            <div className="mt-4 h-px bg-border"><div className="h-px w-1/3 bg-primary" /></div>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">{t.next}</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{t.nextText}</p>
          </div>
        </aside>

        <section className="min-w-0 border border-border/70 bg-card/[0.12]">
          <div className="flex gap-1 overflow-x-auto border-b border-border/70 p-2">
            {tabs.map((key, index) => {
              const Icon = tabIcons[index];
              return <button key={key} type="button" onClick={() => setTab(key)} aria-pressed={tab === key} className={`flex shrink-0 items-center gap-2 px-3 py-3 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${tab === key ? "border border-primary/35 bg-primary/10 text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"}`}><Icon className="h-3.5 w-3.5" />{t.tabs[index]}</button>;
            })}
          </div>
          <div className="p-5 sm:p-7">
            {tab === "overview" && <div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[{ label: t.facts, value: "06", Icon: FileSearch }, { label: t.evidence, value: "03", Icon: Archive }, { label: t.hypotheses, value: "02", Icon: GitBranch }, { label: t.sources, value: "04", Icon: BookOpen }].map(({ label, value, Icon }) => <div key={label} className="border border-border/60 bg-background/50 p-4"><div className="flex items-center justify-between text-muted-foreground"><span className="font-mono text-[9px] uppercase tracking-[0.12em]">{label}</span><Icon className="h-3.5 w-3.5" /></div><div className="mt-3 font-display text-2xl">{value}</div></div>)}
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="border border-border/60 p-4"><h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{t.timeline}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{t.timelineText}</p></div>
                <div className="border border-border/60 p-4"><h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{t.evidence}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{t.evidenceText}</p></div>
                <div className="border border-border/60 p-4"><h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{t.hypotheses}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{t.hypothesesText}</p></div>
                <div className="border border-border/60 p-4"><h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{t.sources}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{t.sourcesText}</p></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2"><span className="inline-flex items-center gap-1.5 border border-border/60 px-3 py-2 text-[10px] text-muted-foreground"><Users className="h-3 w-3" />{t.people}</span><span className="inline-flex items-center gap-1.5 border border-border/60 px-3 py-2 text-[10px] text-muted-foreground"><MapPin className="h-3 w-3" />{t.map}</span></div>
            </div>}
            {tab === "timeline" && <div><h3 className="font-display text-xl">{t.timeline}</h3><p className="mt-2 max-w-2xl text-xs leading-6 text-muted-foreground">{t.timelineText}</p><div className="mt-6 space-y-4 border-l border-primary/30 pl-5"><div><span className="font-mono text-[9px] text-primary">DATE UNKNOWN</span><p className="mt-1 text-sm">A source record is added to the fictional demo case.</p></div><div><span className="font-mono text-[9px] text-primary">APPROXIMATE DATE</span><p className="mt-1 text-sm">Two accounts are compared; the discrepancy remains unresolved.</p></div><div><span className="font-mono text-[9px] text-primary">UNDER REVIEW</span><p className="mt-1 text-sm">A new document is awaiting provenance verification.</p></div></div></div>}
            {tab === "evidence" && <div><h3 className="font-display text-xl">{t.evidence}</h3><p className="mt-2 max-w-2xl text-xs leading-6 text-muted-foreground">{t.evidenceText}</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="flex items-center gap-3 border border-border/60 p-4"><FileSearch className="h-5 w-5 text-primary" /><div><p className="text-sm">Document / DEMO-01</p><p className="text-[10px] text-muted-foreground">Origin not verified</p></div></div><div className="flex items-center gap-3 border border-border/60 p-4"><ImageIcon className="h-5 w-5 text-primary" /><div><p className="text-sm">Photograph / DEMO-02</p><p className="text-[10px] text-muted-foreground">Illustrative only</p></div></div><div className="flex items-center gap-3 border border-border/60 p-4"><AudioLines className="h-5 w-5 text-primary" /><div><p className="text-sm">Audio / DEMO-03</p><p className="text-[10px] text-muted-foreground">No real recording attached</p></div></div></div></div>}
            {tab === "hypotheses" && <div><h3 className="font-display text-xl">{t.hypotheses}</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">{t.hypothesesText}</p><div className="mt-6 grid gap-3 md:grid-cols-2"><div className="border border-border/60 p-4"><span className="font-mono text-[9px] text-primary">HYPOTHESIS A / UNVERIFIED</span><p className="mt-2 text-sm">The available records may refer to different events.</p><p className="mt-3 text-[10px] text-muted-foreground">Needs independent source confirmation.</p></div><div className="border border-border/60 p-4"><span className="font-mono text-[9px] text-primary">HYPOTHESIS B / UNVERIFIED</span><p className="mt-2 text-sm">The timeline may contain an incomplete date range.</p><p className="mt-3 text-[10px] text-muted-foreground">Competing explanation retained.</p></div></div></div>}
            {tab === "sources" && <div><h3 className="font-display text-xl">{t.sources}</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">{t.sourcesText}</p><div className="mt-6 space-y-3">{["Official record / fictional example","Public archive / fictional example","Media report / fictional example"].map((x,i)=><div key={x} className="flex items-center justify-between gap-3 border border-border/60 p-4"><div><p className="text-sm">{x}</p><p className="mt-1 text-[10px] text-muted-foreground">Provenance pending review</p></div><span className="font-mono text-[9px] text-muted-foreground">SRC-0{i+1}</span></div>)}</div></div>}
            {tab === "ai" && <div><div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><h3 className="font-display text-xl">{t.aiTitle}</h3></div><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{t.aiText}</p><div className="mt-5 border border-primary/25 bg-primary/[0.045] p-4"><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-primary"><LockKeyhole className="h-3.5 w-3.5" />{t.aiGuard}</div></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-border/60 p-4"><div><p className="text-sm">{t.notConnected}</p><p className="mt-1 text-[10px] text-muted-foreground">{t.noSend}</p></div><button type="button" disabled className="h-9 border border-border px-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground opacity-50">AI / OFFLINE</button></div></div>}
          </div>
        </section>
      </div>

      <section className="mt-8 border border-border/60 bg-card/[0.1] p-5 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary"><ShieldCheck className="h-4 w-4" />{t.rules}</div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[t.rule1,t.rule2,t.rule3,t.rule4].map((rule,i)=><div key={rule} className="flex gap-3 border-t border-border/60 pt-3"><span className="font-mono text-[10px] text-primary">0{i+1}</span><p className="text-xs leading-5 text-muted-foreground">{rule}</p></div>)}
        </div>
      </section>
    </div>
  );
}

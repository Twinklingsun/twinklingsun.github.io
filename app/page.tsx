// Контакты: впишите свои ссылки и почту.
const MAX_URL = "https://max.ru/u/f9LHodD0cOIIBXUQCNZIYXVsx_jWTqsKaxxGWKjrNiJ3xR8pOg12ihwFSFk";
const TELEGRAM_URL = "https://t.me/tavernarusgersa";
const EMAIL = "twinkling18.10@gmail.com";

import type { ReactNode } from "react";
import { Architecture } from "@/components/architecture";
import { asset } from "@/components/asset";
import { BrandLogo } from "@/components/brand-logo";
import { CopyEmail } from "@/components/copy-email";
import { Gallery, type GalleryItem } from "@/components/gallery";
import { RevealObserver } from "@/components/reveal-observer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/components/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { VideoPlayer } from "@/components/video-player";

const nav = [
  { href: "#case", label: "Проект" },
  { href: "#services", label: "Услуги" },
  { href: "#process", label: "Формат работы" },
  { href: "#contacts", label: "Контакты" },
];

const facts = [
  "Полный цикл с сервером и SSL",
  "Боевые интеграции: Точка Банк, СДЭК",
  "Официально: договор и акты (самозанятый)",
];

const gallery: GalleryItem[] = [
  {
    src: asset("/case1/01-admin-list.png"),
    width: 3071,
    height: 1920,
    title: "Заказы и воронка продаж",
    caption: "Конверсия по шагам бота, поиск по номеру, ФИО и ПВЗ, фильтр по статусам оплаты.",
    layout: { cell: "sm:col-span-2", frame: "aspect-[16/10]" },
  },
  {
    src: asset("/case1/02-admin-order.png"),
    width: 3071,
    height: 1920,
    title: "Карточка заказа",
    caption: "Детали клиента и доставки, готовые файлы для цеха: схема, легенда, превью, штрихкод СДЭК.",
    layout: { cell: "sm:col-span-2", frame: "aspect-[16/10]" },
  },
  {
    src: asset("/case1/03-admin-settings.png"),
    width: 3071,
    height: 1920,
    title: "Настройки бота",
    caption: "Тексты, FAQ и цены по размерам холста меняются из админки без деплоя.",
    layout: { cell: "sm:col-span-2", frame: "aspect-[16/10]" },
  },
  {
    src: asset("/case1/04-schema-zoom.webp"),
    width: 1920,
    height: 1035,
    title: "Схема для печати",
    caption: "Контуры и номера цветов, которые OpenCV строит из фото клиента. Фрагмент крупным планом.",
    layout: { cell: "sm:col-span-4", frame: "aspect-[1920/1035]" },
  },
  {
    src: asset("/case1/05-legend-a4.jpg"),
    width: 1240,
    height: 1754,
    title: "Легенда красок, A4",
    caption: "Номер, код краски, площадь и расход в мл на каждый цвет.",
    layout: { cell: "sm:col-span-2", frame: "aspect-[16/10] sm:aspect-auto sm:flex-1" },
  },
];

const stack = [
  "Python",
  "MAX Bot API",
  "FastAPI",
  "PostgreSQL",
  "OpenCV",
  "СДЭК",
  "Точка Банк",
  "VPS",
];

const services = [
  {
    title: "Боты для MAX и Telegram",
    text: "На коде, а не на конструкторе: приём оплат, доставка через СДЭК, воронки продаж, генерация PDF и схем.",
  },
  {
    title: "Веб-сервисы и админ-панели",
    text: "Личные кабинеты, внутренние панели для сотрудников и интеграции. Next.js, FastAPI, PostgreSQL.",
  },
  {
    title: "Перенос с конструкторов на свой VPS",
    text: "Бот переезжает на ваш сервер: без ежемесячных тарифов, лимитов на сообщения и привязки к платформе.",
  },
  {
    title: "Аудит и починка проектов",
    text: "Разбираюсь в коде после предыдущих подрядчиков, нахожу причины сбоев и довожу проект до рабочего состояния.",
  },
];

const workSteps = [
  {
    title: "Работа напрямую",
    text: "Вы обсуждаете задачу напрямую со мной, без посредников и лишних согласований — все технические решения принимаются быстро и прозрачно.",
  },
  {
    title: "Чистый код и контроль архитектуры",
    text: "Продумываю архитектуру, базу данных и защиту платежей под конкретную задачу. Проверенные наработки для типовых модулей ускоряют запуск без компромиссов по стабильности и безопасности.",
  },
  {
    title: "Поэтапная оплата по договору",
    text: "Работаю как самозанятый (НПД): договор, акты и чеки. Оплата по этапам — вы платите за принятый результат.",
  },
  {
    title: "Поддержка после запуска",
    text: "По желанию — ежемесячная поддержка: мониторинг, обновления, небольшие доработки и помощь при сбоях.",
  },
];

const container = "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8";

const buttonBase =
  "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg active:scale-[0.98]";
const buttonPrimary = `${buttonBase} bg-primary text-primary-fg hover:bg-primary-hover`;
const buttonSecondary = `${buttonBase} border border-line-btn bg-surface text-fg hover:border-line-strong hover:bg-surface-3`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/case1/01-admin-list.png`,
      description: SITE_DESCRIPTION,
      email: EMAIL,
      areaServed: { "@type": "Country", name: "Россия" },
      availableLanguage: "ru",
      sameAs: [TELEGRAM_URL, MAX_URL],
      founder: { "@id": `${SITE_URL}/#person` },
      knowsAbout: ["MAX Bot API", "Telegram Bot API", "Next.js", "FastAPI", "PostgreSQL", "OpenCV", "СДЭК API", "Точка Банк API"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Услуги",
        itemListElement: [
          "Разработка ботов для MAX и Telegram с оплатами и доставкой",
          "Веб-сервисы и админ-панели на Next.js и FastAPI",
          "Интеграции СДЭК и Точка Банк",
          "Перенос ботов с конструкторов на собственный VPS",
          "Аудит и доработка проектов после других подрядчиков",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Артём",
      jobTitle: "Разработчик ботов и веб-сервисов",
      worksFor: { "@id": `${SITE_URL}/#service` },
      sameAs: [TELEGRAM_URL, MAX_URL],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <RevealObserver />
      <Header />
      <main>
        <Hero />
        <Case />
        <Services />
        <Process />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className={`${container} flex h-14 items-center justify-between gap-6`}>
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-fg"
        >
          <BrandLogo size={24} />
          <span>
            Twinkling <span className="font-normal text-subtle">· Разработка</span>
          </span>
        </a>
        <nav aria-label="Разделы" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_top,var(--hero-glow),transparent_65%)]"
      />
      <div className={`${container} py-20 sm:py-28`}>
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.1]">
            Веб-сервисы и боты для MAX и Telegram под ключ
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            Автоматизирую продажи, приём оплат и логистику на чистом коде — от базы данных до
            боевого VPS. Решения для MAX работают в РФ стабильно без VPN.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contacts" className={buttonPrimary}>
              Обсудить задачу
            </a>
            <a href="#case" className={buttonSecondary}>
              Смотреть проект
            </a>
          </div>
        </div>

        <ul className="mt-16 grid overflow-hidden rounded-lg border border-line sm:grid-cols-3">
          {facts.map((fact) => (
            <li
              key={fact}
              className="flex items-center gap-3 border-line bg-surface px-5 py-4 text-sm text-fg not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l"
            >
              <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 text-subtle" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div data-reveal className="max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm font-medium text-subtle">{eyebrow}</p>
        {aside}
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        {title}
      </h2>
      {children && <div className="mt-4 text-base leading-relaxed text-muted">{children}</div>}
    </div>
  );
}

function Case() {
  return (
    <section id="case" className="border-b border-line">
      <div className={`${container} py-20 sm:py-24`}>
        <SectionHeading
          eyebrow="Пример работы"
          title="Автоматизация производства картин по номерам: MAX-бот + веб-админка + СДЭК + Точка Банк"
          aside={
            <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-ok-line bg-ok-bg px-2.5 text-xs font-medium text-ok">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-ok" />
              В работе у клиента
            </span>
          }
        />

        <figure data-reveal className="mt-10">
          <div className="overflow-hidden rounded-xl border border-line bg-surface p-1.5">
            <VideoPlayer
              src={asset("/case1/demo-raw.mp4")}
              label="Демо системы: от заказа в MAX до готовых файлов в админке цеха"
            />
          </div>
          <figcaption className="mt-3 text-sm text-subtle">
            Демо системы: от заказа в MAX до готовых файлов в админке цеха.{" "}
            <span className="tabular-nums">0:29</span>
          </figcaption>
        </figure>

        <div data-reveal className="mt-12">
          <Gallery items={gallery} />
        </div>

        <div data-reveal className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-base font-semibold tracking-tight text-fg">Как работает система</h3>
            <p className="text-sm text-subtle">Путь заказа от сообщения в MAX до цеха</p>
          </div>
          <div className="mt-5">
            <Architecture />
          </div>
        </div>

        <dl className="mt-16 border-t border-line">
          <CaseRow index="01" title="Задача бизнеса">
            <p>
              Мастерская делает картины по номерам по фотографиям клиентов. Заказы шли через
              переписку, схемы для печати готовились вручную, оплаты сверялись по выписке, а
              накладные СДЭК оформлялись руками. Нужно было, чтобы клиент сам оформлял и оплачивал
              заказ, а цех получал готовые к печати файлы.
            </p>
          </CaseRow>
          <CaseRow index="02" title="Клиентский путь в MAX">
            <ol className="space-y-2">
              {[
                "Выбирает размер холста и уровень детализации — цены подтягиваются из админки.",
                "Загружает фото и получает превью будущей картины.",
                "Указывает пункт выдачи СДЭК.",
                "Оплачивает заказ через Точка Банк, не выходя из мессенджера.",
                "Получает уведомления о статусе заказа.",
              ].map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="w-4 shrink-0 text-subtle tabular-nums">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </CaseRow>
          <CaseRow index="03" title="Веб-админка для цеха">
            <ul className="space-y-2">
              <Bullet>Воронка заказов с конверсией по каждому шагу бота за выбранный период.</Bullet>
              <Bullet>Таблица заказов с поиском по номеру, ФИО и ПВЗ и фильтром по статусам.</Bullet>
              <Bullet>
                В карточке заказа — всё для производства: PNG-схема для печати, легенда красок A4,
                превью, исходное фото и штрихкод СДЭК.
              </Bullet>
              <Bullet>
                Тексты бота, FAQ и цены по размерам меняются из интерфейса без участия разработчика.
              </Bullet>
            </ul>
          </CaseRow>
          <CaseRow index="04" title="Инженерная надёжность">
            <ul className="space-y-4">
              <li>
                <p className="font-medium text-fg">Отдельный процесс ОС для OpenCV</p>
                <p className="mt-1">
                  Тяжёлая обработка фото вынесена из основного приложения. Генерация схемы не
                  тормозит бота и админку, а сбой при обработке не роняет сервис.
                </p>
              </li>
              <li>
                <p className="font-medium text-fg">Двойная защита оплат: JWT + reconcile</p>
                <p className="mt-1">
                  Уведомления от банка проверяются по подписи JWT, поэтому поддельный запрос не
                  отметит заказ оплаченным. Фоновая сверка статусов платежей подхватывает оплаты,
                  уведомление о которых не дошло — ни один заказ не теряется.
                </p>
              </li>
            </ul>
          </CaseRow>
          <CaseRow index="05" title="Стек">
            <ul className="flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex h-7 items-center rounded-md border border-line bg-surface px-2.5 text-sm text-fg"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </CaseRow>
        </dl>
      </div>
    </section>
  );
}

function CaseRow({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <div data-reveal className="grid gap-3 border-b border-line py-8 md:grid-cols-[240px_1fr] md:gap-8">
      <dt className="flex gap-3 text-sm font-medium text-fg">
        <span className="text-subtle tabular-nums">{index}</span>
        {title}
      </dt>
      <dd className="max-w-3xl text-base leading-relaxed text-muted">{children}</dd>
    </div>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
      <span>{children}</span>
    </li>
  );
}

function Services() {
  return (
    <section id="services" className="border-b border-line">
      <div className={`${container} py-20 sm:py-24`}>
        <SectionHeading eyebrow="Услуги" title="Чем помогаю бизнесу" />
        <ul data-reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="flex flex-col rounded-lg border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong hover:bg-surface-2"
            >
              <span className="text-sm text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-base font-semibold tracking-tight text-fg">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="border-b border-line">
      <div className={`${container} py-20 sm:py-24`}>
        <SectionHeading eyebrow="Формат работы" title="Как строится работа" />
        <ul data-reveal className="mt-10 grid overflow-hidden rounded-lg border border-line md:grid-cols-2">
          {workSteps.map((item, i) => (
            <li
              key={item.title}
              className={`border-line p-6 transition-colors duration-200 hover:bg-surface sm:p-8 ${i > 0 ? "border-t" : ""} ${
                i === 1 ? "md:border-t-0" : ""
              } ${i % 2 === 1 ? "md:border-l" : ""}`}
            >
              <h3 className="text-base font-semibold tracking-tight text-fg">{item.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section id="contacts">
      <div className={`${container} py-20 sm:py-24`}>
        <div className="rounded-xl border border-line bg-surface p-8 sm:p-12">
          <SectionHeading eyebrow="Контакты" title="Обсудим вашу задачу">
            <p>
              Опишите в паре предложений, что нужно автоматизировать. Задам уточняющие вопросы и
              назову сроки и стоимость — бесплатно и без обязательств.
            </p>
          </SectionHeading>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
            <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
              Написать в MAX
              <ExternalIcon />
            </a>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              Написать в Telegram
              <ExternalIcon />
            </a>
            <CopyEmail email={EMAIL} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ExternalIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5.5 10.5l5-5M6 5.5h4.5V10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-2 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between`}>
        <p>Twinkling · Разработка</p>
        <p>Работаю как самозанятый: договор, акты и чеки</p>
      </div>
    </footer>
  );
}

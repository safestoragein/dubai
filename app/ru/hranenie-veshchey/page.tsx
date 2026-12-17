import type { Metadata } from "next"
import Image from "next/image"
import { Award, Barcode, Bike, Boxes, Bug, Building2, CalendarDays, Camera, Check, Clock, Droplet, Droplets, FileText, Home, Lock, MapPin, Package, ShieldCheck, Snowflake, Star, Truck, User, UserCheck, UserRound, Users, Video, Warehouse, Wind, X, Zap } from "lucide-react"
import { manropeRu as manrope, headingRu as sora } from "@/components/landing/fonts-ru"
import StorageQuoteForm from "@/components/landing/storage-quote-form"
import FacilityReel from "@/components/landing/facility-reel"
import QuoteLinkIntercept from "@/components/landing/quote-link-intercept"
import { WHY_ART } from "@/components/landing/why-art"
import { LandingReviews } from "@/components/landing/landing-reviews"
import FaqAccordion from "@/components/landing/faq-accordion"
import { env } from "@/lib/env"
import s from "@/components/landing/landing.module.css"
import { LandingSteps } from "@/components/landing/landing-services"
import q from "@/components/landing/storage-quote.module.css"

// Russian twin of /storage-quote (same design, same modules), landing page for the Russian
// Google Ads group. It is the ONE page for the whole Russian "storage of belongings / rent a
// storage unit / storeroom / container / locker" cluster: do not add a page per synonym.
// noindex like the English original; delete `robots` and add it to the sitemap to rank it.
// No public pricing anywhere on this page (owner decision 2026-09-17).
export const metadata: Metadata = {
  title: { absolute: "Хранение вещей в Дубае с вывозом от двери | SafeStorage" },
  description:
    "Аренда места для хранения вещей в Дубае: заберём от двери, сохраним на складе под видеонаблюдением и привезём обратно. Бесплатный расчёт.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://safestorage.ae/ru/hranenie-veshchey" },
}

const CHIPS = [
  { Icon: Truck, t: "Вывоз от двери" },
  { Icon: ShieldCheck, t: "Под камерами" },
  { Icon: CalendarDays, t: "Без долгих договоров" },
  { Icon: Zap, t: "Расчёт за 2 минуты" },
]

const FACTS = [
  { Icon: Star, v: "4.9 / 5", l: "Рейтинг Google по миру", s: "10,000+ отзывов" },
  { Icon: Users, v: "100,000+", l: "Довольных клиентов", s: "Дома и компании по всему миру" },
  { Icon: Award, v: "10+ лет", l: "Опыта", s: "Работаем с 2015 года" },
  { Icon: Clock, v: "15 мин", l: "Средний ответ", s: "Быстрая поддержка" },
]


// "Why SafeStorage" cards — same eight as safestorage.in/storage-quote, same order, with the
// illustration for each from components/landing/why-art.ts (index-matched).
const WHY = [
  { Icon: Video, t: "Видеонаблюдение", d: "Круглосуточно на наших складах" },
  { Icon: Bug, t: "Защита от вредителей", d: "Регулярная профессиональная обработка" },
  { Icon: Droplet, t: "Чисто и сухо", d: "Помещения без сырости, за которыми следят" },
  { Icon: Lock, t: "Контроль доступа", d: "Вход только для уполномоченных" },
  { Icon: Package, t: "Упаковка", d: "Прочные коробки, плёнка и другое" },
  { Icon: Truck, t: "Вывоз и доставка", d: "Заберём и привезём обратно" },
  { Icon: CalendarDays, t: "Гибкие сроки", d: "Хранение от одного месяца" },
  { Icon: UserRound, t: "Личный менеджер", d: "Один контакт на всё время хранения" },
]

const SHOTS = [
  { src: "/landing/facility-1.webp", t: "Многоярусные стеллажи", alt: "Многоярусные стеллажи на складе SafeStorage, внизу упакованная мебель и коробки" },
  { src: "/landing/facility-2.webp", t: "Упаковано на паллетах", alt: "Мебель в плёнке на паллетах вдоль чистого прохода склада" },
  { src: "/landing/facility-3.webp", t: "Мебель под защитой", alt: "Диваны и матрасы, упакованные для хранения на стеллажах" },
  { src: "/landing/facility-4.webp", t: "Складская техника", alt: "Высокие стеллажи, гидравлическая тележка, лестница и упакованные вещи" },
]

const SERVICES = [
  { Icon: Home, t: "Домашние вещи", d: "Переезд и хранение вещей из квартиры или виллы.", img: "/landing/household-hero-v2.webp", pos: "60% center" },
  { Icon: Warehouse, t: "Личное место", d: "Помещение для хранения вещей, когда дома нет кладовки.", img: "/landing/svc-self-hero.webp", pos: "center 35%" },
  { Icon: Bike, t: "Хранение мотоциклов", d: "Под чехлом и под видеонаблюдением.", img: "/landing/motorbike-storage-hero.webp", pos: "35% center" },
  { Icon: FileText, t: "Хранение документов", d: "Архивы по порядку, легко получить обратно.", img: "/landing/svc-document.webp", pos: "center 40%" },
  { Icon: Building2, t: "Для бизнеса", d: "Товары, файлы и офисное имущество.", img: "/landing/svc-business-hero.webp", pos: "55% center" },
]

const COMPARE = [
  { Icon: Lock, t: "Охрана", us: "Камеры 24/7 + биометрия + штрихкоды", them: "Только замок и ключ" },
  { Icon: Bug, t: "Вредители", us: "Регулярная обработка включена", them: "Делают редко" },
  { Icon: Truck, t: "Перевозка", us: "От двери до двери без хлопот", them: "Везёте сами" },
  { Icon: CalendarDays, t: "Мин. срок", us: "1 месяц (гибко)", them: "Договор на 6–12 месяцев" },
  { Icon: Package, t: "Учёт вещей", us: "Штрихкод на каждую вещь", them: "Учёта нет" },
  { Icon: ShieldCheck, t: "Страховка", us: "Доступна (бесплатно)", them: "Предлагают редко" },
]

const FAC_POINTS = [
  { Icon: Video, t: "Под видеонаблюдением" },
  { Icon: Boxes, t: "Чистый и упорядоченный склад" },
  { Icon: Truck, t: "Перевозит наша команда" },
]

const FAQS = [
  {
    q: "Можно ли снять бокс, кладовку или ячейку для вещей?",
    a: "Вы получаете место для хранения вещей на нашем крытом складе и платите только за занимаемый объём. Это не контейнер и не двор. Посещение склада — по предварительной записи, а любую вещь можем привезти к вашей двери.",
  },
  {
    q: "Что будет после отправки формы?",
    a: "Наш сотрудник позвонит вам, в рабочее время обычно в течение 15 минут. Уточним, что нужно хранить и как подъехать, затем пришлём письменный расчёт. Это ни к чему не обязывает.",
  },
  {
    q: "Нужен ли долгосрочный договор?",
    a: "Нет. Оплата помесячная: можно продлить хранение, добавить вещи или забрать всё, когда удобно.",
  },
  {
    q: "Вы забираете вещи из дома или офиса?",
    a: "Да, мы забираем и доставляем вещи от двери до двери в Дубае. Если вы в другом эмирате, выберите его в форме, и мы подтвердим возможность по телефону.",
  },
  {
    q: "Можно ли забрать только одну вещь?",
    a: "Да. Каждая вещь внесена в опись, поэтому можно попросить одну коробку или один предмет мебели, и мы привезём его к вашей двери, не трогая остальное.",
  },
  {
    q: "Можно ли хранить вещи всего несколько недель?",
    a: "Да. Оплата помесячная, без долгих договоров, поэтому можно хранить несколько недель, а затем забрать всё. Укажите сроки в форме, и мы подтвердим их в расчёте.",
  },
  {
    q: "От чего зависит стоимость хранения?",
    a: "От занимаемого объёма, срока хранения и дополнительных услуг, например упаковки и перевозки. Всё это указано в подробном расчёте до того, как вы примете решение.",
  },
  {
    q: "Какие вещи нельзя сдавать на хранение?",
    a: "Мы не принимаем опасные, легковоспламеняющиеся и скоропортящиеся вещи, а также некоторые другие. Если сомневаетесь, спросите нас.",
  },
  {
    q: "Как вы заботитесь о моих вещах?",
    a: "По прибытии на склад вещи вносятся в опись со штрихкодами и хранятся в чистых помещениях с климат-контролем, под видеонаблюдением и с контролем доступа.",
  },
]

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  )
}

export default function RussianStoragePage() {
  return (
    <div className={`${s.page} ${q.root} ${sora.variable} ${manrope.variable}`}>
      {/* Storo/Leo chat launcher is not wanted on this lead-form page. Its host node is appended to <body>
          by the widget bundle, so hide it by id (the loader also skips the script where it can). */}
      <QuoteLinkIntercept />
      <style>{"@media (max-width:520px){#compare table{table-layout:fixed;width:100%!important;min-width:0!important}#compare table th,#compare table td{padding:10px 6px!important;font-size:11.5px!important;letter-spacing:0!important}#compare table tr>*:first-child{width:30%}#compare table th span,#compare table td span:first-child:empty{display:none}#compare table td svg{width:10px;height:10px}#compare table td>div{flex-direction:column!important;align-items:flex-start!important;gap:4px!important}}"}</style>
      <style>{"#safestorage-leo-root,[data-floating-toast],[data-sticky-cta] a[href='/get-quote']{display:none!important}[data-sticky-cta]{padding-left:0!important;padding-right:14px!important;padding-bottom:calc(16px + env(safe-area-inset-bottom))!important}[data-sticky-cta]>div{margin:0 0 0 auto!important;width:fit-content!important;max-width:none!important;align-items:flex-end!important;flex-direction:column!important;gap:10px!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}[data-sticky-cta] a{width:48px!important;height:48px!important;box-shadow:0 8px 20px rgba(10,36,99,.3)!important}"}</style>
      <section className={q.hero} id="top">
        <div className={`${q.wide} ${q.heroRow}`}>
          <div className={q.left}>
            <div className={q.kicker}>Хранить вещи — просто</div>
            <h1>
              <em>Хранение вещей</em> в Дубае и ОАЭ
            </h1>
            <p className={q.lede}>
              Сервис хранения вещей: аренда места на складе вместо кладовки или бокса. Заберём вещи, сохраним и привезём
              обратно. Временное хранение без долгих договоров.
            </p>

            <a className={q.heroCta} href="#quote">
              Бесплатный расчёт <span aria-hidden="true">→</span>
            </a>

            <div className={q.chipRow}>
              {CHIPS.map(({ Icon, t }) => (
                <div className={q.chip} key={t}>
                  <Icon aria-hidden="true" />
                  <span>{t}</span>
                </div>
              ))}
            </div>

            <figure className={q.quote}>
              <div className={q.stars} aria-label="5 из 5 звёзд">★★★★★</div>
              <blockquote>
                Хранил здесь всю мебель с виллы 6 месяцев на время ремонта. Всё вернулось в отличном состоянии
                благодаря аккуратному обращению и чистым помещениям.
              </blockquote>
              <figcaption>
                <span className={q.av}>AH</span>
                <span>
                  <b>Ahmed Hassan</b>
                  <small>Владелец виллы, Dubai Marina · перевод с английского</small>
                </span>
              </figcaption>
            </figure>

            <div className={q.proof}>
              <div className={q.score}>
                <strong>4.9</strong>
                <span className={q.stars} aria-hidden="true">★</span>
                <small>
                  рейтинг Google{" "}
                  <br />
                  по миру
                </small>
              </div>
              <span className={q.vr} aria-hidden="true" />
              <div className={q.count}>
                <GoogleG />
                <span>
                  <strong>10,000+</strong>
                  <small>отзывов в Google</small>
                </span>
              </div>
            </div>
          </div>

          <StorageQuoteForm lang="ru" />
        </div>
      </section>

      <div className={q.facts}>
        <div className={`${q.wide} ${q.factsGrid}`}>
          {FACTS.map(({ Icon, v, l, s: sub }) => (
            <div className={q.fact} key={l}>
              <span className={q.factIcon}>
                <Icon aria-hidden="true" />
              </span>
              <div>
                <strong>{v}</strong>
                <b>{l}</b>
                <span>{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The homepage's animated van journey, unchanged; only its button is pointed at the form here. */}
      <div className={`${q.wide} ${q.journey}`}>
        <LandingSteps ctaHref="#quote" showMore={false} lang="ru" />
      </div>

      <section className={`${q.wide} ${q.sec}`} id="services">
        <div className={q.secHead}>
          <span className={s.howEyebrow}>Наши услуги</span>
          <h2>Что можно сдать на хранение</h2>
          <p>Гибкое, надёжное и удобное хранение для любых задач.</p>
        </div>

        <div className={q.svcGrid}>
          {SERVICES.map(({ Icon, t, d, img, pos }) => (
            <article className={q.svc} key={t}>
              <div className={q.svcImg}>
                <Image src={img} alt={`${t} в Дубае`} fill loading="eager" sizes="(max-width: 680px) 240px, (max-width: 1100px) 33vw, 20vw" style={{ objectPosition: pos }} />
                <span className={q.svcIcon}>
                  <Icon aria-hidden="true" />
                </span>
              </div>
              <div className={q.svcBody}>
                <h3>{t}</h3>
                <p>{d}</p>
                <a className={q.svcCta} href="#quote">
                  Узнать цену <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${q.wide} ${q.sec}`}>
        <div className={q.secHead}>
          <span className={s.howEyebrow}>Наш склад</span>
          <h2>Загляните внутрь</h2>
          <p>Где мы принимаем и храним ваши вещи.</p>
        </div>

        <div className={q.reelRow}>
          <figure className={`${q.tileImg} ${q.reelTile}`}>
            <FacilityReel
              className={q.reelBox}
              src="/landing/facility-reel.mp4"
              poster="/landing/facility-reel-poster.webp"
              label="Видео склада SafeStorage в Дубае"
            />
            <figcaption>Внутри SafeStorage</figcaption>
          </figure>
          <figure className={`${q.tileImg} ${q.reelTile}`}>
            <FacilityReel
              className={q.reelBox}
              src="/landing/facility-ad.mp4"
              poster="/landing/facility-ad-poster.webp"
              label="Склад SafeStorage в Дубае под охраной 24/7"
            />
            <figcaption>Наш склад в Дубае</figcaption>
          </figure>
          {SHOTS.map((x) => (
            <figure className={q.tileImg} key={x.src}>
              <Image src={x.src} alt={x.alt} fill sizes="(max-width: 680px) 62vw, (max-width: 1100px) 30vw, 19vw" />
              <figcaption>{x.t}</figcaption>
            </figure>
          ))}
        </div>

        <ul className={q.facPoints}>
          {FAC_POINTS.map(({ Icon, t }) => (
            <li key={t}>
              <Icon strokeWidth={1.6} aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${q.wide} ${q.sec} ${q.whySec}`}>
        <div className={q.whyHead}>
          <div className={q.eyeWrap}>
            <i className={q.ln} />
            <span className={q.eyePill}>
              <Package aria-hidden="true" /> ПОЧЕМУ SAFESTORAGE
            </span>
            <i className={`${q.ln} ${q.lnr}`} />
          </div>
          <h2>Всё для сохранности ваших вещей</h2>
          <p>Одинаково высокий стандарт для пары коробок и для целого дома.</p>
        </div>

        <ul className={q.wGrid}>
          {WHY.map(({ Icon, t, d }, i) => (
            <li className={q.wCard} key={t}>
              <div className={q.wText}>
                <span className={q.wIcon}>
                  <Icon aria-hidden="true" />
                </span>
                <b>{t}</b>
                <small>{d}</small>
              </div>
              <div className={q.wArt} aria-hidden="true" dangerouslySetInnerHTML={{ __html: WHY_ART[i] }} />
            </li>
          ))}
        </ul>

        <div className={q.wStats}>
          <div>
            <Star aria-hidden="true" />
            <span><b>4.9</b>Рейтинг Google по миру</span>
          </div>
          <div>
            <User aria-hidden="true" />
            <span><b>10,000+</b>Отзывов в Google</span>
          </div>
          <div>
            <MapPin aria-hidden="true" />
            <span><b>ОАЭ</b>Вывоз и доставка по всем ОАЭ</span>
          </div>
        </div>
      </section>

      <section className={`${q.wide} ${q.sec}`} id="compare">
        <div className={q.whyHead}>
          <span className={s.howEyebrow}>Сравнение</span>
          <h2>Почему SafeStorage</h2>
          <p>SafeStorage и обычный склад.</p>
        </div>
        <div className={q.cxScroll}>
          <table className={q.cx}>
            <thead>
              <tr>
                <th scope="col"><span className={q.vh}>Параметр</span></th>
                <th scope="col" className={q.cxh}>SafeStorage <em>Выгоднее</em></th>
                <th scope="col" className={q.cxh2}>Обычный склад</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(({ Icon, t, us, them }) => (
                <tr key={t}>
                  <th scope="row"><span className={q.cxt}><Icon aria-hidden="true" /></span>{t}</th>
                  <td><div className={q.cxc}><span className={`${q.cxi} ${q.cxy}`}><Check aria-hidden="true" /></span><span>{us}</span></div></td>
                  <td><div className={q.cxc}><span className={`${q.cxi} ${q.cxn}`}><X aria-hidden="true" /></span><span>{them}</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <LandingReviews padTop={72} reviewCount="10,000+" lang="ru" />

      <section className={`${q.wide} ${q.faqSec}`}>
        <div className={q.secHead}>
          <span className={q.eyebrow}>Полезно знать</span>
          <h2>Частые вопросы</h2>
        </div>
        <FaqAccordion items={FAQS} />

        <div className={q.endBand}>
          <Package className={q.endIcon} strokeWidth={1.7} aria-hidden="true" />
          <div className={q.endText}>
            <span>Освободим место</span>
            <h2>Хотите оставить вещи на хранение?</h2>
            <p>Запросите бесплатный расчёт, мы скоро свяжемся.</p>
          </div>
          <a className={q.endBtn} href="#quote">Получить расчёт →</a>
        </div>
      </section>
    </div>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import { Award, Barcode, Bike, Boxes, Bug, Building2, CalendarDays, Camera, Check, Clock, Droplet, Droplets, FileText, Home, Lock, MapPin, Package, ShieldCheck, Snowflake, Star, Truck, User, UserCheck, UserRound, Users, Video, Warehouse, Wind, X, Zap } from "lucide-react"
import { manropeAr as manrope, headingAr as sora } from "@/components/landing/fonts-ar"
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

// Arabic twin of /storage-quote, landing page for the Arabic Google Ads group (right-to-left via
// app/ar/layout). noindex and not in the sitemap ON PURPOSE: /ar/locations/dubai owns "تخزين أثاث في دبي"
// and /ar/moving-storage owns "نقل وتخزين" in organic search; this page must not compete with them.
// No public pricing anywhere on this page (owner decision 2026-09-17).
export const metadata: Metadata = {
  title: { absolute: "تخزين أثاث وعفش في دبي | استلام من الباب | سيف ستوريج" },
  description:
    "مخازن لتخزين الأثاث والأغراض في دبي: نستلم من باب منزلك ونحفظها في مستودع مراقب بالكاميرات ونعيدها عند الطلب. عرض سعر مجاني.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://safestorage.ae/ar/storage-quote" },
}

const CHIPS = [
  { Icon: Truck, t: "استلام من الباب" },
  { Icon: ShieldCheck, t: "مراقبة بالكاميرات" },
  { Icon: CalendarDays, t: "بدون عقود طويلة" },
  { Icon: Zap, t: "عرض سعر بدقيقتين" },
]

const FACTS = [
  { Icon: Star, v: "⁦4.9 / 5⁩", l: "تقييم Google عالمياً", s: "أكثر من 10,000 تقييم" },
  { Icon: Users, v: "⁦100,000+⁩", l: "عميل سعيد", s: "منازل وشركات حول العالم" },
  { Icon: Award, v: "⁦10+⁩ سنوات", l: "من الخبرة", s: "نخدم العملاء منذ 2015" },
  { Icon: Clock, v: "15 دقيقة", l: "متوسط الرد", s: "دعم سريع" },
]


// "Why SafeStorage" cards — same eight as safestorage.in/storage-quote, same order, with the
// illustration for each from components/landing/why-art.ts (index-matched).
const WHY = [
  { Icon: Video, t: "مراقبة بالكاميرات", d: "على مدار الساعة في مستودعاتنا" },
  { Icon: Bug, t: "مكافحة الحشرات", d: "معالجة دورية واحترافية" },
  { Icon: Droplet, t: "مخازن نظيفة وجافة", d: "مساحات خالية من الرطوبة" },
  { Icon: Lock, t: "دخول آمن", d: "للأشخاص المصرح لهم فقط" },
  { Icon: Package, t: "مواد التغليف", d: "كراتين وأغلفة عالية الجودة" },
  { Icon: Truck, t: "نقل وتخزين", d: "نستلم أغراضك ونعيدها إليك" },
  { Icon: CalendarDays, t: "خطط مرنة", d: "التخزين من شهر واحد" },
  { Icon: UserRound, t: "مدير مخصص", d: "جهة اتصال واحدة طوال الخدمة" },
]

const SHOTS = [
  { src: "/landing/facility-1.webp", t: "رفوف متعددة المستويات", alt: "رفوف متعددة المستويات داخل مستودع سيف ستوريج مع أثاث مغلف وكراتين" },
  { src: "/landing/facility-2.webp", t: "تغليف على منصات", alt: "أثاث مغلف على منصات تخزين في ممر نظيف" },
  { src: "/landing/facility-3.webp", t: "أثاث محمي", alt: "كنب ومراتب مغلفة للتخزين على الرفوف" },
  { src: "/landing/facility-4.webp", t: "معدات مناولة", alt: "رفوف عالية مع رافعة منصات وسلم وأغراض مغلفة" },
]

const SERVICES = [
  { Icon: Home, t: "تخزين عفش المنزل", d: "الأثاث والأجهزة وكامل محتويات المنزل.", img: "/landing/household-hero-v2.webp", pos: "60% center" },
  { Icon: Warehouse, t: "تخزين الأغراض", d: "مساحة لأغراضك عندما يضيق بها المنزل.", img: "/landing/svc-self-hero.webp", pos: "center 35%" },
  { Icon: Bike, t: "تخزين الدراجات", d: "دراجات نارية مغطاة وتحت المراقبة.", img: "/landing/motorbike-storage-hero.webp", pos: "35% center" },
  { Icon: FileText, t: "تخزين المستندات", d: "أرشيف منظم يسهل استرجاعه.", img: "/landing/svc-document.webp", pos: "center 40%" },
  { Icon: Building2, t: "تخزين للشركات", d: "البضائع والملفات وأثاث المكاتب.", img: "/landing/svc-business-hero.webp", pos: "55% center" },
]

const COMPARE = [
  { Icon: Lock, t: "الأمان", us: "كاميرات 24/7 + بصمة + باركود", them: "قفل ومفتاح فقط" },
  { Icon: Bug, t: "مكافحة الحشرات", us: "تبخير دوري مشمول", them: "نادراً" },
  { Icon: Truck, t: "النقل", us: "من الباب إلى الباب", them: "تنقل بنفسك" },
  { Icon: CalendarDays, t: "أقل مدة", us: "شهر واحد (مرنة)", them: "عقد 6 إلى 12 شهراً" },
  { Icon: Package, t: "تتبع الأغراض", us: "باركود لكل قطعة", them: "لا يوجد تتبع" },
  { Icon: ShieldCheck, t: "التأمين", us: "متاح (مجاناً)", them: "نادراً" },
]

const FAC_POINTS = [
  { Icon: Video, t: "مراقبة بالكاميرات" },
  { Icon: Boxes, t: "مستودع نظيف ومنظم" },
  { Icon: Truck, t: "فريقنا يتولى النقل" },
]

const FAQS = [
  {
    q: "هل يمكنني استئجار مخزن صغير في دبي؟",
    a: "تحصل على مساحة لأغراضك داخل مستودعنا المغطى وتدفع مقابل المساحة التي تستخدمها فقط. ليست حاوية ولا ساحة مكشوفة. زيارة المستودع بموعد مسبق، ويمكننا توصيل أي قطعة إلى بابك.",
  },
  {
    q: "كم سعر تخزين الأثاث؟",
    a: "يعتمد السعر على حجم الأثاث ومدة التخزين وموقع الاستلام. أرسل النموذج وسنعطيك عرض سعر مكتوباً مجاناً دون أي التزام.",
  },
  {
    q: "ماذا يحدث بعد إرسال النموذج؟",
    a: "يتصل بك أحد أفراد فريقنا، عادةً خلال 15 دقيقة في أوقات العمل. نسألك عما تريد تخزينه وعن الوصول إلى عنوانك، ثم نرسل لك عرض السعر.",
  },
  {
    q: "هل تستلمون من المنزل أو المكتب؟",
    a: "نعم، نوفر خدمة النقل والتخزين من الباب إلى الباب في دبي. إذا كنت في إمارة أخرى فاخترها في النموذج وسنؤكد التغطية عند الاتصال.",
  },
  {
    q: "هل أستطيع استرجاع قطعة واحدة فقط؟",
    a: "نعم. تُسجَّل كل قطعة في قائمة الجرد، فيمكنك طلب صندوق واحد أو قطعة أثاث واحدة ونوصلها إلى بابك دون المساس ببقية أغراضك.",
  },
  {
    q: "هل التخزين لفترة قصيرة متاح؟",
    a: "نعم. الدفع شهري دون عقود طويلة، فيمكنك التخزين لبضعة أسابيع ثم طلب أغراضك كلها. اذكر موعدك عند إرسال النموذج وسنؤكده في عرض السعر.",
  },
  {
    q: "ما الذي يحدد تكلفة التخزين؟",
    a: "المساحة التي تشغلها أغراضك ومدة التخزين وخدمات إضافية مثل التغليف والنقل. تجد كل ذلك في عرض سعر مفصّل قبل أن تقرر.",
  },
  {
    q: "ما الأغراض التي لا يمكن تخزينها؟",
    a: "لا نقبل المواد الخطرة أو القابلة للاشتعال أو سريعة التلف، وغيرها. اسألنا إذا لم تكن متأكداً من غرض معين.",
  },
  {
    q: "كيف تعتنون بأغراضي؟",
    a: "تُسجَّل أغراضك في قائمة جرد بالباركود عند وصولها، وتُحفظ في أماكن نظيفة مع التحكم في المناخ ومراقبة بالكاميرات ودخول مضبوط.",
  },
]

const AR_CSS = "[data-sq-ar] *{letter-spacing:0!important}[data-sq-ar] #quote select+svg{right:auto!important;left:14px}[data-sq-ar] #compare th,[data-sq-ar] #compare td{text-align:right}[data-ar-journey]{transform:scaleX(-1)}[data-ar-journey] h3,[data-ar-journey] li p,[data-ar-journey] li>span:not([aria-hidden]){scale:-1 1;direction:rtl}[data-sq-ar] #reviews>div:nth-of-type(2){direction:ltr}@media (max-width:520px){[data-sq-ar] #compare table{table-layout:fixed;width:100%!important;min-width:0!important}[data-sq-ar] #compare th,[data-sq-ar] #compare td{padding:10px 6px!important;font-size:12px!important}[data-sq-ar] #compare tr>*:first-child{width:30%}[data-sq-ar] #compare th span{display:none}[data-sq-ar] #compare td>div{flex-direction:column!important;align-items:flex-start!important;gap:4px!important}}[data-sq-ar] li>div[aria-hidden]:last-child{right:auto;left:12px}@media (max-width:760px){[data-ar-journey] h3,[data-ar-journey] li p{text-align:right!important}}[data-sq-ar] #quote div:has(>input)>svg:first-child,[data-sq-ar] #quote div:has(>select)>svg:first-child{left:auto;right:14px}[data-sq-ar] #quote svg:first-child~input,[data-sq-ar] #quote svg:first-child~select{padding-right:44px!important;padding-left:40px!important}[data-sq-ar] #quote div:has(>#sq-mobile){direction:ltr}[data-sq-ar] #quote div:has(>#sq-mobile)>svg:first-child{right:auto;left:14px}[data-sq-ar] #quote span~#sq-mobile{padding:0 14px 0 86px!important}"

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

export default function ArabicStorageQuotePage() {
  return (
    <div data-sq-ar className={`${s.page} ${q.root} ${sora.variable} ${manrope.variable}`}>
      <style>{AR_CSS}</style>
      {/* Storo/Leo chat launcher is not wanted on this lead-form page. Its host node is appended to <body>
          by the widget bundle, so hide it by id (the loader also skips the script where it can). */}
      <QuoteLinkIntercept />
      <style>{"#safestorage-leo-root,[data-floating-toast],[data-sticky-cta] a[href='/get-quote']{display:none!important}[data-sticky-cta]{padding-left:0!important;padding-right:14px!important;padding-bottom:calc(16px + env(safe-area-inset-bottom))!important}[data-sticky-cta]>div{margin:0 0 0 auto!important;width:fit-content!important;max-width:none!important;align-items:flex-end!important;flex-direction:column!important;gap:10px!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}[data-sticky-cta] a{width:48px!important;height:48px!important;box-shadow:0 8px 20px rgba(10,36,99,.3)!important}"}</style>
      <section className={q.hero} id="top">
        <div className={`${q.wide} ${q.heroRow}`}>
          <div className={q.left}>
            <div className={q.kicker}>التخزين أسهل</div>
            <h1>
              <em>تخزين أثاث</em> وعفش في دبي
            </h1>
            <p className={q.lede}>
              شركة تخزين أثاث وأغراض: مخازن للإيجار الشهري مع خدمة الاستلام من الباب. ننقل عفشك ونخزّنه ونعيده إليك عند
              الطلب، بدون عقود طويلة.
            </p>

            <a className={q.heroCta} href="#quote">
              احصل على عرض سعر <span aria-hidden="true">←</span>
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
              <div className={q.stars} aria-label="5 من 5 نجوم">★★★★★</div>
              <blockquote>
                خزّنت كامل أثاث الفيلا لمدة 6 أشهر أثناء التجديد، وعاد كل شيء بحالة ممتازة بفضل العناية في المناولة
                ونظافة المخازن.
              </blockquote>
              <figcaption>
                <span className={q.av}>AH</span>
                <span>
                  <b>Ahmed Hassan</b>
                  <small>مالك فيلا، دبي مارينا · مترجم من الإنجليزية</small>
                </span>
              </figcaption>
            </figure>

            <div className={q.proof}>
              <div className={q.score}>
                <strong>4.9</strong>
                <span className={q.stars} aria-hidden="true">★</span>
                <small>
                  تقييم Google{" "}
                  <br />
                  عالمياً
                </small>
              </div>
              <span className={q.vr} aria-hidden="true" />
              <div className={q.count}>
                <GoogleG />
                <span>
                  <strong dir="ltr">10,000+</strong>
                  <small>تقييم على Google</small>
                </span>
              </div>
            </div>
          </div>

          <StorageQuoteForm lang="ar" />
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
        <LandingSteps ctaHref="#quote" showMore={false} lang="ar" />
      </div>

      <section className={`${q.wide} ${q.sec}`} id="services">
        <div className={q.secHead}>
          <span className={s.howEyebrow}>خدماتنا</span>
          <h2>ماذا يمكنك أن تخزّن</h2>
          <p>تخزين مرن وآمن ومريح لكل احتياج.</p>
        </div>

        <div className={q.svcGrid}>
          {SERVICES.map(({ Icon, t, d, img, pos }) => (
            <article className={q.svc} key={t}>
              <div className={q.svcImg}>
                <Image src={img} alt={`${t} في دبي`} fill loading="eager" sizes="(max-width: 680px) 240px, (max-width: 1100px) 33vw, 20vw" style={{ objectPosition: pos }} />
                <span className={q.svcIcon}>
                  <Icon aria-hidden="true" />
                </span>
              </div>
              <div className={q.svcBody}>
                <h3>{t}</h3>
                <p>{d}</p>
                <a className={q.svcCta} href="#quote">
                  اطلب السعر <span aria-hidden="true">←</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${q.wide} ${q.sec}`}>
        <div className={q.secHead}>
          <span className={s.howEyebrow}>مستودعاتنا</span>
          <h2>أماكن تخزين الأثاث من الداخل</h2>
          <p>نظرة على المكان الذي نستقبل ونحفظ فيه أغراضك.</p>
        </div>

        <div className={q.reelRow}>
          <figure className={`${q.tileImg} ${q.reelTile}`}>
            <FacilityReel
              className={q.reelBox}
              src="/landing/facility-reel.mp4"
              poster="/landing/facility-reel-poster.webp"
              label="فيديو من داخل مستودع سيف ستوريج في دبي"
            />
            <figcaption>داخل سيف ستوريج</figcaption>
          </figure>
          <figure className={`${q.tileImg} ${q.reelTile}`}>
            <FacilityReel
              className={q.reelBox}
              src="/landing/facility-ad.mp4"
              poster="/landing/facility-ad-poster.webp"
              label="مستودع سيف ستوريج في دبي بحماية على مدار الساعة"
            />
            <figcaption>مخازننا في دبي</figcaption>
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
              <Package aria-hidden="true" /> لماذا سيف ستوريج
            </span>
            <i className={`${q.ln} ${q.lnr}`} />
          </div>
          <h2>مصمم لحماية أغراضك</h2>
          <p>نفس المعايير العالية سواء كانت بضع كراتين أو منزلاً كاملاً.</p>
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
            <span><b>4.9</b>تقييم Google عالمياً</span>
          </div>
          <div>
            <User aria-hidden="true" />
            <span><b dir="ltr">10,000+</b>تقييم على Google</span>
          </div>
          <div>
            <MapPin aria-hidden="true" />
            <span><b>الإمارات</b>استلام وتوصيل في كل الإمارات</span>
          </div>
        </div>
      </section>

      <section className={`${q.wide} ${q.sec}`} id="compare">
        <div className={q.whyHead}>
          <span className={s.howEyebrow}>المقارنة</span>
          <h2>لماذا نحن</h2>
          <p>سيف ستوريج مقارنة بالمستودع التقليدي.</p>
        </div>
        <div className={q.cxScroll}>
          <table className={q.cx}>
            <thead>
              <tr>
                <th scope="col"><span className={q.vh}>الميزة</span></th>
                <th scope="col" className={q.cxh}>SafeStorage <em>الأفضل</em></th>
                <th scope="col" className={q.cxh2}>مستودع تقليدي</th>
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

      <LandingReviews padTop={72} reviewCount="10,000+" lang="ar" />

      <section className={`${q.wide} ${q.faqSec}`}>
        <div className={q.secHead}>
          <span className={q.eyebrow}>معلومات مفيدة</span>
          <h2>أسئلة شائعة</h2>
        </div>
        <FaqAccordion items={FAQS} />

        <div className={q.endBand}>
          <Package className={q.endIcon} strokeWidth={1.7} aria-hidden="true" />
          <div className={q.endText}>
            <span>وفّر مساحة في منزلك</span>
            <h2>تحتاج مخازن لتخزين العفش؟</h2>
            <p>اطلب عرض سعر مجاني وسيتواصل معك فريقنا قريباً.</p>
          </div>
          <a className={q.endBtn} href="#quote">احصل على عرض السعر ←</a>
        </div>
      </section>
    </div>
  )
}

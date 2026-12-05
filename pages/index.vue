<script setup lang="ts">
const WA = "201093448550";
const P: string[][] = [
  [
    "Dior Sauvage",
    "سوفاج ديور",
    "m",
    "من تشكيلة Sauvage: تركيبة فاخرة ومميزة.",
    "Premium Fragrance",
  ],
  [
    "Sauvage Elixir",
    "سوفاج إليكسير",
    "m",
    "من تشكيلة Sauvage: تركيبة فاخرة ومميزة.",
    "Premium Fragrance",
  ],
  [
    "Strong With You Intensely",
    "سترونجر ويذ يو",
    "m",
    "حضور بيتحس قبل ما تتكلم. فخامة ودفء وجاذبية، يناسب السهرات والمناسبات.",
    "ثبات لساعات",
  ],
  [
    "Sculpture",
    "سكالبشر",
    "m",
    "عطر رجالي فخم يجمع القوة والجاذبية والأناقة.",
    "حضور واضح",
  ],
  [
    "Madawi",
    "مضاوي",
    "m",
    "فخامة خليجية بروح شبابية. عطر راقي وقوي لمحبي الحضور والتميز.",
    "خليجي",
  ],
  [
    "Tom Ford",
    "توم فورد",
    "m",
    "عطر شبابي فخم، مناسب من 15 لـ 35 سنة. ثبات وانتشار قوي.",
    "15 - 35 سنة",
  ],
  [
    "Oud Bouquet",
    "عود بوكيه",
    "m",
    "لمحبي العود: عود وزهور وتوابل في تركيبة شرقية متوازنة.",
    "شرقي",
  ],
  [
    "Voyage",
    "فوياج",
    "m",
    "تركيبة متوازنة بين الانتعاش والفخامة. ثبات وانتشار لساعات.",
    "للخروجات واليوم العادي",
  ],
  [
    "Charisma",
    "كاريزما",
    "m",
    "البداية: برغموت وليمون وفلفل وردي. القلب: لافندر وزهر البرتقال. القاعدة: خشب الأرز وعنبر ومسك وباتشولي.",
    "انتشار قوي",
  ],
  [
    "Versace",
    "فرزاتشي",
    "m",
    "محضّر بعناية وبخامات نهتم بجودتها. شكل شيك يليق بيك.",
    "على ذوقك",
  ],
  [
    "Imperial Valley",
    "إمبريال فالي",
    "m",
    "المقدمة: حمضيات ونعناع. القاعدة: أخشاب وعنبر. فخامة ورجولة في كل رشة.",
    "منعش",
  ],
  [
    "Ana Al Abyad",
    "أنا الأبيض",
    "m",
    "عطر راقي ونظيف بإحساس هادي وفخم، انتعاش ونعومة وجاذبية.",
    "للشياكة",
  ],
  [
    "Zar Gold",
    "زار جولد",
    "m",
    "منعش في البداية، زهري ناعم في القلب، وقاعدة من العود والعنبر والفانيليا والمسك.",
    "فخامة",
  ],
  [
    "Bleu de Chanel",
    "بلو دو شانيل",
    "m",
    "أناقة هادئة وحضور لا يُنسى. مستوحى من العطر الأصلي بثبات وفوحان مميزين.",
    "متوفر الآن",
  ],
  [
    "Fantasia",
    "فانتازيا",
    "f",
    "نفحات فاكهية وزهرية حلوة، لمسة أنوثة من أول رشة.",
    "فاكهي زهري",
  ],
  [
    "Bianco Latte",
    "بيانكولاتيه",
    "f",
    "شوكولاتة وحليب ولوز، مع فانيليا وزهور بيضاء ومسك. ناعم ومش تقيل.",
    "للخروجات واليومي",
  ],
  [
    "212 Sexy",
    "212 سكسي",
    "f",
    "البداية: برغموت وفلفل وردي. القلب: ورد وجاردينيا. القاعدة: فانيليا ومسك وصندل.",
    "50 مل",
  ],
  [
    "Si Passione",
    "سي باشون",
    "f",
    "تركيبة أنثوية ناعمة وأنيقة: نفحات منعشة ثم ورد وقاعدة دافئة.",
    "أنيق وملفت",
  ],
  [
    "Yara",
    "يارا",
    "f",
    "ريحة ناعمة وحلوة وأنثوية، تناسب الخروجات واليوم والمناسبات.",
    "انتعاش وأنوثة",
  ],
  [
    "Yara Candy",
    "يارا كاندي",
    "f",
    "حلاوة وفخامة ولمسة مميزة.",
    "كولكشن البنات",
  ],
  ["Khamra", "خُمرة الحريمي", "f", "دفء وجاذبية وثبات.", "كولكشن البنات"],
  [
    "The Haveli",
    "ذا هافلي",
    "f",
    "تركيبة مميزة بطابع أنيق وجذاب، مناسب من 14 لـ 25 سنة.",
    "14 - 25 سنة",
  ],
  [
    "Erba Pura",
    "إربا بيورا",
    "u",
    "مزيج منعش من الفواكه والحمضيات مع لمسات دافئة. فخامة من أول رشة.",
    "للجنسين",
  ],
  [
    "Baccarat Rouge 540",
    "باكارا روج 540",
    "u",
    "رجالي / نسائي. حضور يُلاحظ وأثر لا يُنسى.",
    "للجنسين",
  ],
];
const CAT: Record<string, string> = { m: "رجالي", f: "حريمي", u: "للجنسين" };
const faq: string[][] = [
  [
    "فين محل أثر للعطور؟",
    "محل أثر في عزبة خيزة، امتداد أحمد عرابي، شارع صلاح حبيب، بجوار عصير مطاوع.",
  ],
  [
    "إزاي أطلب من أثر؟",
    "ابعت رسالة على واتساب على الرقم 01093448550 واكتب اسم العطر اللي عايزه، أو اسأل وإحنا نرشحلك الأنسب لذوقك.",
  ],
  [
    "إيه هو بوكس التوفير 30 مل من أثر؟",
    "مجموعة من 6 روائح مسك مميزة في بوكس واحد، بسعر 770 جنيه بدلاً من 1100 جنيه.",
  ],
  [
    "هل عطور أثر أصلية؟",
    "أثر بتقول إن منتجاتها أصلية وجودتها مضمونة، وبتهتم بخامات التركيبات وتفاصيلها.",
  ],
  [
    "عندكم عطور حريمي؟",
    "أيوه. من العطور الحريمي عند أثر: 212 سكسي (50 مل)، يارا، يارا كاندي، خُمرة الحريمي، بيانكولاتيه، فانتازيا، سي باشون، وذا هافلي.",
  ],
  ["عندكم عطور للجنسين؟", "أيوه. إربا بيورا وباكارا روج 540 مناسبين للجنسين."],
  [
    "إيه العطور الرجالي عند أثر؟",
    "منها توم فورد، سوفاج ديور، سوفاج إليكسير، سترونجر ويذ يو، بلو دو شانيل، كاريزما، فوياج، إمبريال فالي، مضاوي، زار جولد، عود بوكيه، سكالبشر، فرزاتشي، وأنا الأبيض.",
  ],
  [
    "أتابع أثر فين؟",
    "على تيك توك: @athar.perfumes16 (https://www.tiktok.com/@athar.perfumes16).",
  ],
];
const filters = [
  { k: "all", t: "الكل" },
  { k: "m", t: "رجالي" },
  { k: "f", t: "حريمي" },
  { k: "u", t: "للجنسين" },
];
const filter = ref("all");
const shown = computed(() =>
  P.filter((p) => filter.value === "all" || p[2] === filter.value),
);
function setFilter(k: string) {
  filter.value = k;
}
const D = "٠١٢٣٤٥٦٧٨٩";
function num(i: number) {
  return String(i + 1)
    .padStart(2, "0")
    .replace(/\d/g, (d) => D[Number(d)]);
}
const wa = (t: string) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const waLink = wa("أهلاً أثر، عايز أستفسر عن العطور");
const boxLink = wa("عايز أطلب بوكس التوفير 30 مل (770 جنيه)");
const orderLink = (n: string) => wa("عايز أطلب " + n);
const ld = [
  {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": "https://athar-ivory.vercel.app/#store",
    name: "أثر للعطور",
    alternateName: "ATHAR PERFUME",
    slogan: "أَثَرٌ يَبقَى",
    description:
      "أثر للعطور: محل عطور في عزبة خيزة، عطور رجالي وحريمي وللجنسين وبوكس توفير 30 مل.",
    url: "https://athar-ivory.vercel.app/",
    telephone: "+201093448550",
    inLanguage: "ar",
    address: {
      "@type": "PostalAddress",
      streetAddress: "امتداد أحمد عرابي، شارع صلاح حبيب، بجوار عصير مطاوع",
      addressLocality: "عزبة خيزة",
      addressCountry: "EG",
    },
    founder: { "@type": "Person", name: "مصطفى عماد" },
    sameAs: ["https://www.tiktok.com/@athar.perfumes16"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://athar-ivory.vercel.app/#website",
    url: "https://athar-ivory.vercel.app/",
    name: "أثر للعطور",
    inLanguage: "ar",
    publisher: { "@id": "https://athar-ivory.vercel.app/#store" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "بوكس التوفير 30 مل من أثر",
    description:
      "بوكس التوفير 30 مل: مجموعة من 6 روائح مسك مميزة في بوكس واحد.",
    image: "https://athar-ivory.vercel.app/assets/logo.jpg",
    brand: { "@type": "Brand", name: "ATHAR PERFUME" },
    offers: {
      "@type": "Offer",
      price: "770",
      priceCurrency: "EGP",
      url: "https://athar-ivory.vercel.app/#box",
      seller: { "@id": "https://athar-ivory.vercel.app/#store" },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "770",
        priceCurrency: "EGP",
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "عطور أثر",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Dior Sauvage - سوفاج ديور" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sauvage Elixir - سوفاج إليكسير",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Strong With You Intensely - سترونجر ويذ يو",
      },
      { "@type": "ListItem", position: 4, name: "Sculpture - سكالبشر" },
      { "@type": "ListItem", position: 5, name: "Madawi - مضاوي" },
      { "@type": "ListItem", position: 6, name: "Tom Ford - توم فورد" },
      { "@type": "ListItem", position: 7, name: "Oud Bouquet - عود بوكيه" },
      { "@type": "ListItem", position: 8, name: "Voyage - فوياج" },
      { "@type": "ListItem", position: 9, name: "Charisma - كاريزما" },
      { "@type": "ListItem", position: 10, name: "Versace - فرزاتشي" },
      {
        "@type": "ListItem",
        position: 11,
        name: "Imperial Valley - إمبريال فالي",
      },
      { "@type": "ListItem", position: 12, name: "Ana Al Abyad - أنا الأبيض" },
      { "@type": "ListItem", position: 13, name: "Zar Gold - زار جولد" },
      {
        "@type": "ListItem",
        position: 14,
        name: "Bleu de Chanel - بلو دو شانيل",
      },
      { "@type": "ListItem", position: 15, name: "Fantasia - فانتازيا" },
      { "@type": "ListItem", position: 16, name: "Bianco Latte - بيانكولاتيه" },
      { "@type": "ListItem", position: 17, name: "212 Sexy - 212 سكسي" },
      { "@type": "ListItem", position: 18, name: "Si Passione - سي باشون" },
      { "@type": "ListItem", position: 19, name: "Yara - يارا" },
      { "@type": "ListItem", position: 20, name: "Yara Candy - يارا كاندي" },
      { "@type": "ListItem", position: 21, name: "Khamra - خُمرة الحريمي" },
      { "@type": "ListItem", position: 22, name: "The Haveli - ذا هافلي" },
      { "@type": "ListItem", position: 23, name: "Erba Pura - إربا بيورا" },
      {
        "@type": "ListItem",
        position: 24,
        name: "Baccarat Rouge 540 - باكارا روج 540",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "ar",
    mainEntity: [
      {
        "@type": "Question",
        name: "فين محل أثر للعطور؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "محل أثر في عزبة خيزة، امتداد أحمد عرابي، شارع صلاح حبيب، بجوار عصير مطاوع.",
        },
      },
      {
        "@type": "Question",
        name: "إزاي أطلب من أثر؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ابعت رسالة على واتساب على الرقم 01093448550 واكتب اسم العطر اللي عايزه، أو اسأل وإحنا نرشحلك الأنسب لذوقك.",
        },
      },
      {
        "@type": "Question",
        name: "إيه هو بوكس التوفير 30 مل من أثر؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "مجموعة من 6 روائح مسك مميزة في بوكس واحد، بسعر 770 جنيه بدلاً من 1100 جنيه.",
        },
      },
      {
        "@type": "Question",
        name: "هل عطور أثر أصلية؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "أثر بتقول إن منتجاتها أصلية وجودتها مضمونة، وبتهتم بخامات التركيبات وتفاصيلها.",
        },
      },
      {
        "@type": "Question",
        name: "عندكم عطور حريمي؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "أيوه. من العطور الحريمي عند أثر: 212 سكسي (50 مل)، يارا، يارا كاندي، خُمرة الحريمي، بيانكولاتيه، فانتازيا، سي باشون، وذا هافلي.",
        },
      },
      {
        "@type": "Question",
        name: "عندكم عطور للجنسين؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "أيوه. عطر إربا بيورا وعطر باكارا روج 540 مناسبين للجنسين.",
        },
      },
      {
        "@type": "Question",
        name: "إيه العطور الرجالي عند أثر؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "منها توم فورد، سوفاج ديور، سوفاج إليكسير، سترونجر ويذ يو، بلو دو شانيل، كاريزما، فوياج، إمبريال فالي، مضاوي، زار جولد، عود بوكيه، سكالبشر، فرزاتشي، وأنا الأبيض.",
        },
      },
      {
        "@type": "Question",
        name: "أتابع أثر فين؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "على تيك توك: @athar.perfumes16 (https://www.tiktok.com/@athar.perfumes16).",
        },
      },
    ],
  },
];
const title = "أثر للعطور | ATHAR PERFUME - أَثَرٌ يَبقَى";
const description =
  "أثر للعطور في عزبة خيزة: عطور رجالي وحريمي وللجنسين، وبوكس توفير 30 مل بـ 770 جنيه بدلاً من 1100. اطلب على واتساب 01093448550.";
const site = "https://athar-ivory.vercel.app";
useHead({
  title,
  htmlAttrs: { lang: "ar", dir: "rtl" },
  meta: [
    {
      name: "google-site-verification",
      content: "pNetRrrHcBTW9q0N_RYLs1viyo3bSdQAzoIRxm3bJ_4",
    },
  ],
  link: [
    {
      rel: "preload",
      href: "/fonts/amiri-700.woff2",
      as: "font",
      type: "font/woff2",
      crossorigin: "",
    },
    {
      rel: "preload",
      href: "/fonts/ibmplexsansarabic-400.woff2",
      as: "font",
      type: "font/woff2",
      crossorigin: "",
    },
    {
      rel: "preload",
      href: "/fonts/arefruqaa-700.woff2",
      as: "font",
      type: "font/woff2",
      crossorigin: "",
    },
    {
      rel: "preload",
      href: "/assets/logo-560.webp",
      as: "image",
      type: "image/webp",
      fetchpriority: "high",
    },
    { rel: "canonical", href: site + "/" },
    { rel: "icon", type: "image/webp", href: "/assets/logo-96.webp" },
  ],
  script: ld.map((x) => ({
    type: "application/ld+json",
    textContent: JSON.stringify(x),
  })),
});
useSeoMeta({
  title,
  description,
  robots: "index,follow,max-image-preview:large",
  themeColor: "#0d0a08",
  ogType: "website",
  ogLocale: "ar_EG",
  ogSiteName: "أثر للعطور",
  ogTitle: title,
  ogDescription: description,
  ogUrl: site + "/",
  ogImage: site + "/assets/logo.jpg",
  twitterCard: "summary",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: site + "/assets/logo.jpg",
  twitterImageAlt: "شعار أثر للعطور - ATHAR PERFUME",
});
</script>

<template>
  <div>
    <svg width="0" height="0" style="position: absolute">
      <defs>
        <symbol id="wa" viewBox="0 0 24 24">
          <path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 19z" />
          <path
            d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-.9-.8.6a4 4 0 0 1-1.6-1.6l.6-.8-.9-1.8z"
          />
        </symbol>
        <symbol id="pin" viewBox="0 0 24 24">
          <path d="M12 21s6-5.5 6-10.5a6 6 0 0 0-12 0C6 15.5 12 21 12 21z" />
          <circle cx="12" cy="10.5" r="2" />
        </symbol>
        <symbol id="tt" viewBox="0 0 24 24">
          <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
          <path d="M14 4c.5 2.5 2 4 5 4.2" />
        </symbol>
        <symbol id="ar" viewBox="0 0 24 24">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </symbol>
      </defs>
    </svg>
    <div class="top">
      <div class="wrap">
        <a class="brand" href="#"
          ><img
            src="/assets/logo-96.webp"
            width="42"
            height="42"
            alt=""
          />أثر</a
        >
        <nav>
          <a href="#box">بوكس التوفير</a><a href="#list">العطور</a
          ><a href="#visit">المحل</a>
        </nav>
      </div>
    </div>
    <header class="hero">
      <div class="wrap">
        <div>
          <span class="eyebrow">ATHAR PERFUME</span>
          <h1>
            <span>اختار عطرك…</span><span>وخلي <em>أثرك</em> يتكلم عنك.</span>
          </h1>
          <p class="tagline">أَثَرٌ يَبقَى</p>
          <div class="hero-actions">
            <a class="cta" :href="waLink"
              ><svg class="i"><use href="#wa" /></svg>اطلب على واتساب</a
            ><a class="cta l" href="#list">شوف العطور</a>
          </div>
          <div class="hero-note">
            <div>
              <b>أثر للعطور</b>مش بنبيعك برفان وخلاص. هدفنا إنك تجرب، تثق، وترجع
              لنا وإنت مطمّن.
            </div>
          </div>
        </div>
        <div class="logo-wrap">
          <img
            src="/assets/logo-560.webp"
            width="560"
            height="560"
            alt="شعار أثر للعطور ATHAR PERFUME"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </div>
    </header>
    <main>
      <section class="sec box" id="box">
        <div class="wrap grid">
          <div>
            <span class="eyebrow">عرض خاص</span>
            <h2 class="sec-title">بوكس التوفير 30 مل من <em>أثر</em></h2>
            <p>
              مجموعة من روائح المسك المميزة في بوكس واحد، عشان كل يوم يكون له
              إحساسه الخاص. 6 اختيارات… وشخصية واحدة: شخصيتك.
            </p>
            <ul>
              <li>فوحان يلفت الانتباه</li>
              <li>ثبات يدوم لساعات</li>
              <li>روائح شرقية فاخرة</li>
              <li>منتجات أصلية وجودة مضمونة</li>
            </ul>
            <a class="cta" :href="boxLink"
              ><svg class="i"><use href="#wa" /></svg>اطلب بوكسك الآن</a
            >
          </div>
          <div class="price">
            <small>1100 جنيه</small><b>770</b><span>جنيه بدل 1100</span>
          </div>
        </div>
      </section>
      <section class="sec" id="list">
        <div class="wrap list">
          <aside>
            <h2 class="sec-title">العطور <em>اللي عندنا</em></h2>
            <div class="fl">
              <button
                v-for="f in filters"
                :key="f.k"
                :class="{ on: filter === f.k }"
                @click="setFilter(f.k)"
              >
                {{ f.t }}
              </button>
            </div>
            <p class="aside-note">للأسعار والطلب ابعتلنا على واتساب.</p>
          </aside>
          <div>
            <div class="row" v-for="(p, i) in shown" :key="p[0]">
              <span class="n">{{ num(i) }}</span>
              <div>
                <h3>
                  {{ p[1] }}<span>{{ p[0].toUpperCase() }}</span>
                </h3>
                <p>{{ p[3] }}</p>
                <span class="t">{{ CAT[p[2]] }} · {{ p[4] }}</span>
              </div>
              <a class="o" :href="orderLink(p[1])">اطلب</a>
            </div>
          </div>
        </div>
      </section>
      <section class="voice">
        <div class="wrap">
          <q>أثر يبقى… <em>والثقة هي البداية.</em></q
          ><span>من كلام مصطفى عماد، صاحب أثر</span>
        </div>
      </section>
      <section class="wrap faq" id="faq">
        <h2 class="sec-title">أسئلة بيسألوها لنا</h2>
        <details v-for="f in faq" :key="f[0]">
          <summary>{{ f[0] }}</summary>
          <p>{{ f[1] }}</p>
        </details>
      </section>
      <section class="sec visit" id="visit">
        <div class="wrap grid">
          <div>
            <span class="eyebrow">VISIT</span>
            <h2 class="sec-title">مستنيينكم في <em>محل أثر</em></h2>
            <div class="addr">
              عزبة خيزة<br />امتداد أحمد عرابي، شارع صلاح حبيب<small
                >بجوار عصير مطاوع</small
              >
            </div>
            <p class="draft">
              نسخة مبدئية: اللوجو والألوان هنا تصميم مؤقت، وهيتبدلوا بمواد
              البراند الأصلية وصور الإزايز.
            </p>
          </div>
          <div class="ct">
            <a
              href="https://www.google.com/maps/search/?api=1&query=%D8%B9%D8%B2%D8%A8%D8%A9+%D8%AE%D9%8A%D8%B2%D8%A9+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%B5%D9%84%D8%A7%D8%AD+%D8%AD%D8%A8%D9%8A%D8%A8"
              target="_blank"
              rel="noopener"
              ><svg class="i"><use href="#pin" /></svg>افتح على الخريطة<bdi
                >Maps</bdi
              ></a
            >
            <a :href="waLink"
              ><svg class="i"><use href="#wa" /></svg>واتساب<bdi
                >01093448550</bdi
              ></a
            >
            <a
              href="https://www.tiktok.com/@athar.perfumes16"
              target="_blank"
              rel="noopener"
              ><svg class="i"><use href="#tt" /></svg>تيك توك<bdi
                >@athar.perfumes16</bdi
              ></a
            >
          </div>
        </div>
      </section>
    </main>
    <footer>
      <div class="wrap">
        <span>أثر للعطور | ATHAR PERFUME</span
        ><span class="tg">أَثَرٌ يَبقَى</span
        ><span class="credit"
          >معمول بواسطة
          <a
            href="https://mahmoudabdalrhmanmohamed.github.io/Portfolio/"
            target="_blank"
            rel="noopener"
            >محمود عبدالرحمن</a
          ></span
        >
      </div>
    </footer>
    <a class="fab" :href="waLink" aria-label="واتساب"
      ><svg class="i"><use href="#wa" /></svg
    ></a>
  </div>
</template>

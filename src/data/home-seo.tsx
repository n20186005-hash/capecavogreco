import type { Metadata } from 'next';
import { getMessages } from 'next-intl/server';

const DOMAIN_NAME = 'www.capecavogreco.com';
const BASE_URL = `https://${DOMAIN_NAME}`;
const HERO_IMAGE = `${BASE_URL}/gallery/cape-cavo-greco%20(1).jpg`;
const MAPS_SHARE_URL = 'https://maps.app.goo.gl/FigeLZdG7kd1iPYcA';
const GOVT_TOURISM_URL = 'https://www.visitcyprus.com/discover-cyprus/nature/excursions/cape-gkreko-national-forest-park/';
const LATITUDE = 34.9608713;
const LONGITUDE = 34.0787873;
const POSTAL_CODE = '5330';
const COUNTRY_CODE_2LETTER = 'CY';

export const localeData: Record<string, {
  ogLocale: string;
  htmlLang: string;
  fullName: string;
  shortName: string;
  cityName: string;
  stateProvince: string;
  countryName: string;
  nearby1: string;
  nearby2: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  imageAlt: string;
}> = {
  el: {
    ogLocale: 'el_GR',
    htmlLang: 'el-GR',
    fullName: 'Ακρωτήριο Κάβο Γκρέκο',
    shortName: 'Cape Cavo Greco',
    cityName: 'Αγία Νάπα',
    stateProvince: 'Αμμόχωστος',
    countryName: 'Κύπρος',
    nearby1: 'Μοναστήρι Αγίας Νάπας',
    nearby2: 'Κόλπος Συκιάς (Fig Tree Bay)',
    title: 'Κάβο Γκρέκο (Cape Greco) - Ο Απόλυτος Οδηγός & Αξιοθέατα',
    description: 'Ανακαλύψτε το Εθνικό Πάρκο Κάβο Γκρέκο στην Κύπρο. Πληροφορίες για θαλάσσιες σπηλιές, μονοπάτια, πρόσβαση & χάρτη.',
    ogTitle: 'Κάβο Γκρέκο (Cape Greco) - Ο Απόλυτος Οδηγός & Αξιοθέατα',
    ogDescription: 'Ανακαλύψτε το Εθνικό Πάρκο Κάβο Γκρέκο στην Κύπρο – θαλάσσιες σπηλιές, Γέφυρα της Αγάπης, μονοπάτια και χάρτης.',
    imageAlt: 'Ακρωτήριο Κάβο Γκρέκο - Κύρια θέα στην Αγία Νάπα, Κύπρος',
  },
  en: {
    ogLocale: 'en_US',
    htmlLang: 'en',
    fullName: 'Cape Cavo Greco',
    shortName: 'Cape Cavo Greco',
    cityName: 'Ayia Napa',
    stateProvince: 'Famagusta',
    countryName: 'Cyprus',
    nearby1: 'Ayia Napa Monastery',
    nearby2: 'Fig Tree Bay, Protaras',
    title: 'Cape Greco Cyprus: Ultimate Visitor Guide & Must-See Spots',
    description: 'Plan your visit to Cape Greco (Cavo Greco) National Park in Cyprus. Discover the famous Sea Caves, Kamara Tou Koraka bridge, hiking trails, bus routes & sunset spots. Free entry!',
    ogTitle: 'Cape Greco Cyprus: Ultimate Visitor Guide & Must-See Spots',
    ogDescription: 'Plan your visit to Cape Greco National Park in Cyprus – Sea Caves, Lovers\' Bridge, hiking trails, bus routes & sunset spots. Free entry.',
    imageAlt: 'Cape Cavo Greco - Main view in Ayia Napa, Cyprus',
  },
  zh: {
    ogLocale: 'zh_CN',
    htmlLang: 'zh-CN',
    fullName: '卡沃格雷科角 (Cape Cavo Greco)',
    shortName: '卡沃格雷科角',
    cityName: '阿依纳帕',
    stateProvince: '法马古斯塔',
    countryName: '塞浦路斯',
    nearby1: '阿依纳帕修道院',
    nearby2: '无花果树湾 (Fig Tree Bay)',
    title: '卡沃格雷科角 (Cape Greco) 塞浦路斯终极指南 - 海蚀洞与必看景点',
    description: '探索塞浦路斯阿依纳帕的卡沃格雷科角（Cape Greco / Cavo Greco）国家森林公园。了解著名海蚀洞、卡马拉托科拉卡桥、徒步路线、公交线路与日落观赏点。免费入园！',
    ogTitle: '卡沃格雷科角 (Cape Greco) 塞浦路斯终极指南 - 海蚀洞与必看景点',
    ogDescription: '探索塞浦路斯卡沃格雷科角国家公园：海蚀洞、情人桥、徒步路线与公交线路。免费入园！',
    imageAlt: '卡沃格雷科角 - 塞浦路斯阿依纳帕主景',
  },
  tr: {
    ogLocale: 'tr_TR',
    htmlLang: 'tr-TR',
    fullName: 'Cape Cavo Greco',
    shortName: 'Cape Cavo Greco',
    cityName: 'Ayia Napa',
    stateProvince: 'Gazimağusa',
    countryName: 'Kıbrıs',
    nearby1: 'Ayia Napa Manastırı',
    nearby2: 'Fig Tree Bay, Protaras',
    title: 'Cape Greco Kıbrıs: Nihai Ziyaretçi Rehberi & Görülecek Yerler',
    description: 'Kıbrıs\'taki Cape Greco (Cavo Greco) Milli Parkı ziyaretinizi planlayın. Ünlü Deniz Mağaraları, Kamara Tou Koraka köprüsü, yürüyüş parkurları, otobüs güzergahları ve gün batımı noktalarını keşfedin. Ücretsiz giriş!',
    ogTitle: 'Cape Greco Kıbrıs: Nihai Ziyaretçi Rehberi & Görülecek Yerler',
    ogDescription: 'Kıbrıs\'taki Cape Greco Milli Parkı\'nı keşfedin – Deniz Mağaraları, Aşıklar Köprüsü, yürüyüş parkurları ve gün batımı noktaları. Ücretsiz giriş!',
    imageAlt: 'Cape Cavo Greco - Ayia Napa, Kıbrıs ana görünüm',
  },
  de: {
    ogLocale: 'de_DE',
    htmlLang: 'de',
    fullName: 'Cape Cavo Greco',
    shortName: 'Cape Cavo Greco',
    cityName: 'Agia Napa',
    stateProvince: 'Famagusta',
    countryName: 'Zypern',
    nearby1: 'Agia-Napa-Kloster',
    nearby2: 'Feigenbaum-Bucht (Fig Tree Bay), Protaras',
    title: 'Cape Greco Zypern: Der ultimative Besucherführer & Sehenswürdigkeiten',
    description: 'Planen Sie Ihren Besuch im Nationalpark Cape Greco (Cavo Greco) auf Zypern. Entdecken Sie die berühmten Meeresgrotten, die Kamara-Tou-Koraka-Brücke, Wanderwege, Busverbindungen & Sonnenuntergangsplätze. Freier Eintritt!',
    ogTitle: 'Cape Greco Zypern: Der ultimative Besucherführer & Sehenswürdigkeiten',
    ogDescription: 'Planen Sie Ihren Besuch im Nationalpark Cape Greco auf Zypern – Meeresgrotten, Brücke der Liebenden, Wanderwege & Sonnenuntergangsplätze. Freier Eintritt.',
    imageAlt: 'Cape Cavo Greco – Hauptansicht in Agia Napa, Zypern',
  },
  pl: {
    ogLocale: 'pl_PL',
    htmlLang: 'pl-PL',
    fullName: 'Cape Cavo Greco',
    shortName: 'Cape Cavo Greco',
    cityName: 'Ayia Napa',
    stateProvince: 'Famagusta',
    countryName: 'Cypr',
    nearby1: 'Klasztor Ayia Napa',
    nearby2: 'Zatoka Figowa, Protaras',
    title: 'Cape Greco na Cyprze: Ostateczny przewodnik i najlepsze atrakcje',
    description: 'Zaplanuj wizytę w parku narodowym Cape Greco (Cavo Greco) na Cyprze. Odkryj słynne Jaskinie Morskie, most Kamara Tou Koraka, szlaki piesze, linie autobusowe i punkty zachodu słońca. Bezpłatne wejście!',
    ogTitle: 'Cape Greco na Cyprze: Ostateczny przewodnik i najlepsze atrakcje',
    ogDescription: 'Zaplanuj wizytę w parku narodowym Cape Greco na Cyprze – Jaskinie Morskie, Most Zakochanych, szlaki piesze i punkty zachodu słońca. Bezpłatne wejście!',
    imageAlt: 'Cape Cavo Greco – główny widok w Ayia Napa, Cypr',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const data = localeData[locale as keyof typeof localeData] || localeData.en;

  const selfUrl = `${BASE_URL}/${locale}`;
  const elUrl = `${BASE_URL}/el`;
  const enUrl = `${BASE_URL}/en`;
  const zhUrl = `${BASE_URL}/zh`;
  const trUrl = `${BASE_URL}/tr`;
  const deUrl = `${BASE_URL}/de`;
  const plUrl = `${BASE_URL}/pl`;

  return {
    metadataBase: new URL(BASE_URL),
    title: data.title,
    description: data.description,
    keywords: [
      data.fullName,
      data.shortName,
      data.cityName,
      data.stateProvince,
      data.countryName,
      'Nature Reserve',
      'National Forest Park',
      'Sea Caves',
      data.nearby1,
      data.nearby2,
    ],
    alternates: {
      canonical: selfUrl,
      languages: {
        'el': elUrl,
        'en': enUrl,
        'zh': zhUrl,
        'tr': trUrl,
        'de': deUrl,
        'pl': plUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: data.ogTitle,
      description: data.ogDescription,
      url: selfUrl,
      siteName: data.fullName,
      locale: data.ogLocale,
      type: 'website',
      images: [
        {
          url: HERO_IMAGE,
          width: 1200,
          height: 630,
          alt: data.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.ogTitle,
      description: data.ogDescription,
      images: [HERO_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export async function HomeSchema({ locale }: { locale: string }) {
  const data = localeData[locale] || localeData.en;
  const touristAttractionSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${BASE_URL}/#attraction`,
    name: data.fullName,
    alternateName: [data.shortName, `${data.cityName} ${data.fullName}`],
    description: data.description,
    url: `${BASE_URL}/${locale}`,
    image: [HERO_IMAGE],
    isAccessibleForFree: true,
    publicAccess: true,
    touristType: ['Hikers', 'Nature Lovers', 'Photographers', 'Families'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.fullName,
      addressLocality: data.cityName,
      addressRegion: data.stateProvince,
      postalCode: POSTAL_CODE,
      addressCountry: COUNTRY_CODE_2LETTER,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: LATITUDE,
      longitude: LONGITUDE,
    },
    hasMap: MAPS_SHARE_URL,
    containedInPlace: {
      '@type': 'City',
      name: data.cityName,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: data.stateProvince,
        containedInPlace: {
          '@type': 'Country',
          name: data.countryName,
        },
      },
    },
    sameAs: [
      MAPS_SHARE_URL,
      GOVT_TOURISM_URL,
    ],
  };

  const messages = await getMessages();
  const faqItems = (messages.faq as { items: Array<{ question: string; answer: string }> }).items;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: data.fullName,
        item: `${BASE_URL}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: data.cityName,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: data.stateProvince,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: data.countryName,
      },
    ],
  };

  return [touristAttractionSchema, faqSchema, breadcrumbSchema].map(entry => (
    <script key={entry['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }} />
  ));
}

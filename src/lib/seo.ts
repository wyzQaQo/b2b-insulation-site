import type { Metadata } from 'next';
import {
  CONTACT_EMAIL,
  LOCALE_META,
  SITE_URL,
  WHATSAPP_DISPLAY,
  absoluteUrl,
  type Locale,
} from './i18n';

export type PageKey = 'home' | 'products' | 'industries' | 'solutions' | 'about' | 'contact';

const PAGE_PATHS: Record<PageKey, string> = {
  home: '',
  products: '/products',
  industries: '/industries',
  solutions: '/solutions',
  about: '/about',
  contact: '/contact',
};

/**
 * 按 everyinfra/seo-skills markets.json 阈值校验后的各市场页面元数据：
 * - en: title <= 60, desc 77–155
 * - de: title 55–65, desc 75–150（商务 Sie）
 * - fr: title <= 60, desc 77–155（商务 vous + 窄不换行空格 \u202F）
 * - nl: title <= 60, desc 77–155（nl-NL 统一 je）
 */
const PAGE_SEO: Record<Locale, Record<PageKey, { title: string; description: string }>> = {
  en: {
    home: {
      title: 'Aerogel, Cryogenic & Thermal Insulation | ThermaCore',
      description:
        'Factory-direct hydrophobic aerogel blankets, VIP panels, cryogenic pipe insulation and ETICS systems with CE/EN 13163 documentation. MOQ from 50 m².',
    },
    products: {
      title: 'Industrial Aerogel, Cryogenic & VIP Range | ThermaCore',
      description:
        'Compare 9 thermal insulation systems: hydrophobic cryogenic aerogel, data center anti-condensation mats, VIPs, hemp, cork and SEPS with TDS and CE docs.',
    },
    industries: {
      title: 'Cryogenic, Data Center & Building Sectors | ThermaCore',
      description:
        'Engineered thermal insulation for LNG cryogenic piping, AI data center chilled-water lines, historic retrofits, cold chain, petrochemical and EV packs.',
    },
    solutions: {
      title: 'Engineering Scenarios & ROI Calculator | ThermaCore',
      description:
        'Review thermal U-value studies, cryogenic condensation prevention specs and model annual heating energy savings with our interactive ROI calculator.',
    },
    about: {
      title: 'About ThermaCore — Direct Insulation Manufacturer',
      description:
        'Factory-direct industrial insulation supplier offering aerogel blankets, VIP panels and ETICS systems with EN 12667 test data, CE marking and DDP shipping.',
    },
    contact: {
      title: 'Contact & RFQ — Catalog & Free Samples | ThermaCore',
      description:
        'Request engineering quotations, CE declarations, TDS/SDS sheets and A4 sample kits. Direct sales desk via sales@100thermal.com and WhatsApp.',
    },
  },
  de: {
    home: {
      title: 'Aerogel-, Kryogen- & Wärmedämmsysteme ab Werk | ThermaCore',
      description:
        'Hydrophobe Aerogel-Dämmmatten für Kryogenik & Rechenzentren, VIP-Paneele und WDVS ab Werk mit CE/EN-Nachweisen. Mindestmenge ab 50 m², CIF/DDP.',
    },
    products: {
      title: 'Aerogel-Matten, Kryogenik, VIP & Dämmstoffe | ThermaCore',
      description:
        'Vergleichen Sie 9 Dämmsysteme nach λ-Wert, Brandklasse und Temperaturbereich: Kryogen-Aerogel, Tauwasserschutz, VIP, Hanf, Kork und Graphit-EPS.',
    },
    industries: {
      title: 'Branchen: Kryogenik, Rechenzentren & Bestand | ThermaCore',
      description:
        'Technische Wärmedämmung für LNG-Kryogenleitungen, Rechenzentrums-Kaltwasser, Denkmalschutz, Kühlketten, Petrochemie und Batteriesysteme.',
    },
    solutions: {
      title: 'Praxisbeispiele & U-Wert-ROI-Rechner für Dämmung | ThermaCore',
      description:
        'Prüfen Sie technische U-Wert-Auslegungen, Tauwasserschutz-Szenarien und berechnen Sie Ihre jährliche Heizenergie-Einsparung im ROI-Rechner.',
    },
    about: {
      title: 'Über ThermaCore — Direkthersteller für Industriedämmung',
      description:
        'Direktlieferant für hydrophobe Aerogel-Matten, VIP-Paneele und WDVS mit EN-12667-Prüfdaten, CE-Leistungserklärung und EU-Lieferung ab 50 m².',
    },
    contact: {
      title: 'Kontakt & Angebotsanfrage — Katalog & Muster | ThermaCore',
      description:
        'Fordern Sie Datenblätter, CE-Nachweise, Musterpakete und CIF/DDP-Angebote an. Direkte Ingenieurberatung über sales@100thermal.com und WhatsApp.',
    },
  },
  fr: {
    home: {
      title: 'Aérogel, isolation cryogénique et thermique | ThermaCore',
      description:
        'Matelas aérogel hydrophobes pour conduites cryogéniques et data centers, panneaux VIP et systèmes ITE avec certificats CE/EN. Commande dès 50 m².',
    },
    products: {
      title: 'Gamme aérogel cryogénique, VIP et isolants | ThermaCore',
      description:
        'Comparez 9 systèmes d’isolation selon le lambda et la tenue au feu\u202F: aérogel hydrophobe, anti-condensation, VIP, chanvre, liège et PSE graphité.',
    },
    industries: {
      title: 'Secteurs\u202F: cryogénie, data centers, industrie | ThermaCore',
      description:
        'Isolation thermique technique pour conduites GNL, eau glacée en data center, patrimoine bâti, chaîne du froid, pétrochimie et batteries électriques.',
    },
    solutions: {
      title: 'Études thermiques et calculateur ROI | ThermaCore',
      description:
        'Consultez nos études techniques de coefficient U et anti-condensation, puis estimez vos économies d’énergie annuelles grâce à notre calculateur ROI.',
    },
    about: {
      title: 'À propos de ThermaCore — Fabricant d’isolants',
      description:
        'Fabricant direct de matelas aérogel, panneaux VIP et systèmes ITE certifiés CE et ISO 9001. Support d’ingénierie et expéditions CIF ou DDP en Europe.',
    },
    contact: {
      title: 'Contact et devis — Catalogue et échantillons | ThermaCore',
      description:
        'Demandez votre catalogue technique, fiches FDS/FT, certificats CE et échantillons A4 via sales@100thermal.com ou WhatsApp. Réponse sous 24 heures.',
    },
  },
  nl: {
    home: {
      title: 'Aerogel, cryogene & thermische isolatie | ThermaCore',
      description:
        'Hydrofobe aerogel-isolatiedekens voor cryogene leidingen en datacenters, VIP-panelen en buitengevelsystemen met CE/EN-documentatie vanaf 50 m².',
    },
    products: {
      title: 'Assortiment aerogel, cryogeen & VIP-isolatie | ThermaCore',
      description:
        'Vergelijk 9 isolatiesystemen op λ-waarde, brandklasse en temperatuurbereik: hydrofobe aerogel, anticondensmatten, VIP, hennep, kurk en grafiet-EPS.',
    },
    industries: {
      title: 'Sectoren: cryogeen, datacenters & industrie | ThermaCore',
      description:
        'Technische isolatieoplossingen voor LNG-leidingen, gekoeld water in datacenters, monumenten, koelhuizen, petrochemie en EV-batterijpakketten.',
    },
    solutions: {
      title: 'Technische casussen & ROI-calculator | ThermaCore',
      description:
        'Bekijk technische U-waarde-analyses en anticondensberekeningen, en bereken direct je jaarlijkse energiebesparing met onze interactieve ROI-calculator.',
    },
    about: {
      title: 'Over ThermaCore — Directe isolatiefabrikant',
      description:
        'Directe leverancier van aerogeldekens, VIP-panelen en isolatiesystemen met CE-markering, EN 12667-testrapporten en CIF Rotterdam- of DDP-levering.',
    },
    contact: {
      title: 'Contact & offerte — Catalogus & monsters | ThermaCore',
      description:
        'Vraag direct een technische offerte, CE-verklaringen, TDS/SDS-bladen en A4-monsters aan via sales@100thermal.com of WhatsApp. Reactie binnen 24 uur.',
    },
  },
};

/**
 * 构建单载体服务端 HTML alternates（绝对 HTTPS canonical + 100% 双向互指 hreflang + x-default）。
 */
export function buildPageMetadata(locale: Locale, pageKey: PageKey): Metadata {
  const path = PAGE_PATHS[pageKey];
  const seo = PAGE_SEO[locale][pageKey];
  const canonical = absoluteUrl(locale, path);

  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        en: absoluteUrl('en', path),
        de: absoluteUrl('de', path),
        fr: absoluteUrl('fr', path),
        nl: absoluteUrl('nl', path),
        'x-default': absoluteUrl('en', path),
      },
    },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      shortcut: '/icon.svg',
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: 'ThermaCore Solutions',
      locale: LOCALE_META[locale].ogLocale,
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/og-100thermal.jpg`,
          width: 1200,
          height: 630,
          alt: 'ThermaCore industrial aerogel and cryogenic thermal pipe insulation systems',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [`${SITE_URL}/images/og-100thermal.jpg`],
    },
  };
}

/**
 * 构建全站 Organization + WebSite JSON-LD，统一联系邮箱与 WhatsApp 号码。
 */
export function buildOrganizationJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'ThermaCore Solutions',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.svg`,
        email: CONTACT_EMAIL,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: CONTACT_EMAIL,
            telephone: WHATSAPP_DISPLAY,
            availableLanguage: ['English', 'German', 'French', 'Dutch'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'ThermaCore Solutions',
        inLanguage: locale,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

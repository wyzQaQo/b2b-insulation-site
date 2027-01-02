import type { Locale } from '@/lib/i18n';
import { getProductBySlug } from './products';

export type StatItem = {
  value: string;
  count?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type PainPoint = {
  icon: string;
  iconClass: 'tech' | 'eco' | 'cost';
  label: string;
  labelClass: string;
  title: string;
  body: string;
  cta: string;
  linkColor: string;
  href: string;
  link?: { slug: string; anchor: string };
};

export type ApplicationItem = {
  tab: string;
  label: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  specs: { k: string; v: string }[];
};

export type IndustryItem = {
  slug: string;
  name: string;
  headline: string;
  body: string;
  image: string;
  imageAlt: string;
  productSlugs: string[];
  specs: { k: string; v: string }[];
  link?: { slug: string; anchor: string };
};

export type CaseStudyItem = {
  tag: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
  link?: { slug: string; anchor: string };
};

export type CertItem = {
  badge: string;
  name: string;
  desc: string;
  tone?: 'tech' | 'eco' | 'warm' | 'danger';
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SiteDictionary = {
  nav: {
    products: string;
    industries: string;
    solutions: string;
    about: string;
    contact: string;
    cta: string;
    menuLabel: string;
    langLabel: string;
  };
  hero: {
    badge: string;
    line1: string;
    phrases: string[];
    sub: string;
    link?: { slug: string; anchor: string };
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    caption: string;
  };
  ticker: { strong: string; rest: string }[];
  stats: StatItem[];
  painSection: {
    label: string;
    title: string;
    body: string;
    link?: { slug: string; anchor: string };
    items: PainPoint[];
  };
  techCompare: {
    label: string;
    title: string;
    body: string;
    link?: { slug: string; anchor: string };
    colProduct: string;
    colLambda: string;
    colThickness: string;
    colFire: string;
    colCategory: string;
    footnote: string;
  };
  productsSection: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    body: string;
    link?: { slug: string; anchor: string };
    moqLabel: string;
    leadLabel: string;
    fireLabel: string;
    cta: string;
    filterAll: string;
    filterCryo: string;
    filterUltra: string;
    filterEco: string;
    filterEconomy: string;
  };
  applicationsSection: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    tablistLabel: string;
    showingPrefix: string;
    items: ApplicationItem[];
  };
  certsSection: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    body: string;
    ctaPrefix: string;
    ctaLink: string;
    items: CertItem[];
  };
  casesSection: {
    label: string;
    title: string;
    body: string;
    link?: { slug: string; anchor: string };
    items: CaseStudyItem[];
  };
  faqSection: {
    label: string;
    title: string;
    body: string;
    items: FaqItem[];
  };
  roi: {
    label: string;
    title: string;
    body: string;
    formTitle: string;
    systemLabel: string;
    thicknessLabel: string;
    areaLabel: string;
    priceLabel: string;
    hddLabel: string;
    hddOptions: { value: number; label: string }[];
    calcBtn: string;
    resultTitle: string;
    baselineText: string;
    annualSavings: string;
    annualPenalty: string;
    paybackLabel: string;
    paybackUnit: string;
    materialCostLabel: string;
    volumeSaved: string;
    volumeAdded: string;
    underperformTitle: string;
    underperformBody: string;
    disclaimer: string;
    placeholder: string;
  };
  rfq: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    body: string;
    steps: string[];
    step1Title: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    companyLabel: string;
    companyPlaceholder: string;
    companyError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    countryLabel: string;
    countries: string[];
    nextProject: string;
    step2Title: string;
    projectTypeLabel: string;
    projectTypes: string[];
    areaLabel: string;
    areaPlaceholder: string;
    uvalueLabel: string;
    uvaluePlaceholder: string;
    maxThickLabel: string;
    maxThickPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    backBtn: string;
    nextProducts: string;
    step3Title: string;
    selectAll: string;
    productChoices: string[];
    shippingLabel: string;
    shippingChoices: string[];
    docsLabel: string;
    docChoices: string[];
    submitBtn: string;
    successTitle: string;
    successIntro: string;
    successBullets: string;
    successDirect: string;
    anotherBtn: string;
  };
  popover: {
    triggerLabel: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    whatsappLabel: string;
    rfqLinkLabel: string;
    closeLabel: string;
  };
  footer: {
    desc: string;
    productsTitle: string;
    companyTitle: string;
    tradeTitle: string;
    contactTitle: string;
    tradeItems: string[];
    copy: string;
    imprintNote: string;
  };
  pages: {
    products: {
      headerLabel: string;
      headerTitle1: string;
      headerTitle2: string;
      headerLede: string;
      link?: { slug: string; anchor: string };
      portfolioLabel: string;
      portfolioTitle: string;
      portfolioBody: string;
      sheetsLabel: string;
      sheetsTitle: string;
      sheetsBody: string;
      cellThickness: string;
      cellFire: string;
      cellDensity: string;
      cellTemp: string;
      cellMoq: string;
      cellLead: string;
      colProps: string;
      colApps: string;
      colCerts: string;
      quoteBtn: string;
    };
    industries: {
      headerLabel: string;
      headerTitle1: string;
      headerTitle2: string;
      headerLede: string;
      link?: { slug: string; anchor: string };
      recommendedLabel: string;
      discussBtn: string;
      items: IndustryItem[];
    };
    solutions: {
      headerLabel: string;
      headerTitle1: string;
      headerTitle2: string;
      headerLede: string;
      link?: { slug: string; anchor: string };
    };
    about: {
      headerLabel: string;
      headerTitle1: string;
      headerTitle2: string;
      headerLede: string;
      link?: { slug: string; anchor: string };
      whatLabel: string;
      whatTitle: string;
      whatBody: string;
      whatBodyLink?: { slug: string; anchor: string };
      capabilities: { icon: string; title: string; body: string }[];
      timelineLabel: string;
      timelineTitle: string;
      timelineBody: string;
      milestones: { year: string; title: string; body: string }[];
      termsLabel: string;
      termsTitle: string;
      termsBody: string;
      terms: { k: string; v: string }[];
      ctaBtn: string;
    };
    contact: {
      headerLabel: string;
      headerTitle1: string;
      headerTitle2: string;
      headerLede: string;
      link?: { slug: string; anchor: string };
      channels: { icon: string; label: string; value: string; href?: string; note: string }[];
      promises: { icon: string; title: string; body: string; link?: { slug: string; anchor: string } }[];
      imprintTitle: string;
      imprintBody: string;
    };
  };
};

export const DICTIONARY: Record<Locale, SiteDictionary> = {
  en: {
    nav: {
      products: 'Products',
      industries: 'Industries',
      solutions: 'Solutions & ROI',
      about: 'About',
      contact: 'Contact',
      cta: 'Request Catalog',
      menuLabel: 'Toggle navigation menu',
      langLabel: 'Language selector',
    },
    hero: {
      badge: 'CE Marked · ISO 9001 · Hydrophobic Cryogenic & Building Insulation',
      line1: 'Engineered Thermal',
      phrases: [
        'Cryogenic Aerogel Systems',
        'Data Center Anti-Condensation',
        'Ultra-Thin VIP Panels',
        'High-Temp Pipe Blankets',
        'Bio-Based Building Envelopes',
      ],
      sub: 'Factory-direct hydrophobic silica aerogel blankets for LNG cryogenic piping and AI data center chilled-water lines, alongside vacuum insulation panels, bio-based boards and ETICS systems with full EN/CE documentation.',
        link: { slug: 'vacuum-insulation-panel-vip-25', anchor: 'insulation panel' },
      primaryCta: 'Request Tech Catalog',
      secondaryCta: 'Explore 9 Systems →',
      imageAlt:
        'Aluminum-jacketed industrial cryogenic and process thermal insulation pipelines in a plant corridor',
      caption: 'Cryogenic LNG & Data Center Chilled-Water Spec · λ down to 0.004–0.015 W/(m·K)',
    },
    ticker: [
      { strong: 'CryoGel TC-CG10', rest: 'Hydrophobic −200 °C LNG Blanket' },
      { strong: 'TC-DC12 Mat', rest: 'Data Center Anti-Condensation (85% RH)' },
      { strong: 'TC-CJ20 Jacket', rest: 'Reusable Cryogenic Valve Cover' },
      { strong: 'VIP 0.004 W/(m·K)', rest: 'EN 17140 Vacuum Insulation Panel' },
      { strong: 'CE / EN 13501-1', rest: 'A1 / A2-s1,d0 Fire Rated Options' },
      { strong: 'MOQ from 50 m²', rest: 'Pilot & Container Shipments' },
      { strong: 'CIF Rotterdam / Hamburg', rest: 'DDP Delivery Available' },
    ],
    stats: [
      { value: '0.015', label: 'Aerogel λ-Value [W/(m·K)]' },
      { value: '−200 °C', label: 'Cryogenic Min. Operating Temp' },
      { value: '50 m²', count: 50, suffix: ' m²', label: 'Minimum Order Quantity' },
      { value: '24 h', count: 24, suffix: ' h', label: 'Engineering Quote Response' },
    ],
    painSection: {
      label: 'Engineering Pathways',
      title: 'Which thermal constraint are you solving?',
      body: 'Every material line is matched to a specific heat-transfer, condensation or envelope-depth constraint — from −200 °C LNG pipe racks to slim heritage façades.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'condensation' },
      items: [
        {
          icon: '❄️',
          iconClass: 'tech',
          label: 'Cryogenic & Data Center',
          labelClass: '',
          title: 'LNG frost, CUI corrosion or chilled-water sweating?',
          body: 'Hydrophobic silica aerogel blankets (TC-CG10 / TC-DC12) and removable valve jackets stop condensation up to 85% RH and protect pipes down to −200 °C in 10–20 mm.',
          cta: 'Explore Cryogenic & DC Series →',
          linkColor: '#06B6D4',
          href: '/products#cryogel-hydrophobic-blanket-tc-cg10',
        },
        {
          icon: '🔬',
          iconClass: 'eco',
          label: 'Ultra-Thin & Bio-Based',
          labelClass: 'label-eco',
          title: 'Space-constrained retrofit or carbon target?',
          body: 'Vacuum panels (λ=0.004) and silica aerogel reclaim floor area in tight walls, while hemp fibre and expanded cork deliver zero-VOC, bio-based hygrothermal envelopes.',
          cta: 'Explore VIP, Hemp & Cork →',
          linkColor: 'var(--c-eco)',
          href: '/products#vacuum-insulation-panel-vip-25',
        },
        {
          icon: '⚡',
          iconClass: 'cost',
          label: 'Cost-Effective Systems',
          labelClass: '',
          title: 'Large-scale ETICS or radiant floor heating?',
          body: 'SEPS graphite EPS reduces façade thickness by ~20% vs. white EPS, paired with high-load XPS underfloor heating panels and full fixing kits in one consolidated shipment.',
          cta: 'Explore SEPS & UFH Kits →',
          linkColor: 'var(--c-warm)',
          href: '/products#seps-graphite-eps-se-031',
        },
      ],
    },
    techCompare: {
      label: 'Performance Data',
      title: 'Thermal conductivity compared side by side.',
      body: 'Lower thermal conductivity (λ) directly reduces required insulation thickness. For cryogenic pipe racks, data center plenums and heritage walls, cutting thickness by 60–75% eliminates structural rework.',
      link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'data center' },
      colProduct: 'Product System',
      colLambda: 'λ-Value [W/(m·K)]',
      colThickness: 'Equiv. Thickness*',
      colFire: 'Fire Class',
      colCategory: 'Series',
      footnote:
        '* Indicative thickness for R = 2.5 m²K/W at 20 °C mean temperature per EN 12667 manufacturer TDS.',
    },
    productsSection: {
      label: 'Product Portfolio',
      titleLine1: 'Nine engineered systems.',
      titleLine2: 'Factory-direct documentation.',
      body: 'Filter by application class. Every SKU ships with EN 12667 / ASTM test sheets, SDS and CE compliance files.',
      moqLabel: 'MOQ',
      leadLabel: 'Lead Time',
      fireLabel: 'Fire',
      cta: 'View Spec Sheet / Request Quote',
      filterAll: 'All Systems (9)',
      filterCryo: 'Cryogenic & Data Center (3)',
      filterUltra: 'Ultra-Thin (2)',
      filterEco: 'Bio-Based (2)',
      filterEconomy: 'Economy Systems (2)',
    },
    applicationsSection: {
      label: 'Application Scenarios',
      titleLine1: 'Matched to real thermal physics,',
      titleLine2: 'not generic catalog claims.',
      tablistLabel: 'Engineering application scenarios',
      showingPrefix: 'Showing scenario',
      items: [
        {
          tab: 'Cryogenic LNG Piping',
          label: 'Cryogenic & LNG Pipelines',
          title: 'Thin hydrophobic protection down to −200 °C without CUI.',
          body: 'Conventional cellular glass requires rigid shells and contraction joints that crack under thermal cycling. CryoGel TC-CG10 wraps straight runs and bends at 10–20 mm, repelling liquid moisture while allowing trapped vapour to escape.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Cryogenic LNG insulated stainless steel pipeline facility',
          specs: [
            { k: 'Primary Products', v: 'TC-CG10 + TC-CJ20 Jacket' },
            { k: 'Service Temp', v: '−200 °C to +90 °C' },
            { k: 'Hydrophobicity', v: '≥ 99.5% (ASTM C1763)' },
            { k: 'Fire Rating', v: 'EN 13501-1 A2-s1,d0' },
          ],
        },
        {
          tab: 'AI Data Center Cooling',
          label: 'Data Center Anti-Condensation',
          title: 'Zero pipe sweating above high-density server racks.',
          body: 'Liquid-cooling CDU headers and 6–12 °C chilled-water manifolds run inside tight overhead trays and raised floors where dripping condensate causes severe downtime. Foil-faced TC-DC12 prevents dew-point condensation at 10–12 mm.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Aluminum-clad chilled-water cooling pipe network inside a data center mechanical room',
          specs: [
            { k: 'Primary Product', v: 'TC-DC12 Foil-Faced Mat' },
            { k: 'Dew-Point Protection', v: 'Up to 85% RH @ 10–12 mm' },
            { k: 'Vapor Retarder', v: 'WVTR < 0.02 g/m²·24h' },
            { k: 'Smoke / Halogen', v: 'Low-smoke halogen-free A2' },
          ],
        },
        {
          tab: 'Industrial Process Piping',
          label: 'Petrochemical & District Heating',
          title: 'High-temperature thermal retention up to 650 °C.',
          body: 'Steam mains, refinery headers and district heating lines lose significant energy at uninsulated flanges and valves. Combine TC-AG15 blankets with removable TC-CJ20 valve jackets for repeatable inspection access.',
          image: '/images/industries/industrial-refinery-piping.webp',
          imageAlt: 'Aluminum-clad insulated petrochemical process pipelines outdoors',
          specs: [
            { k: 'Primary Products', v: 'TC-AG15 + TC-CJ20' },
            { k: 'Max Service Temp', v: '650 °C (TC-AG15)' },
            { k: 'Form Factor', v: 'Flexible roll & valve cover' },
            { k: 'Standards', v: 'ASTM C592 / EN 14304' },
          ],
        },
        {
          tab: 'Historic & ETICS Façades',
          label: 'Architectural Wall Retrofits',
          title: 'Meet strict U-value targets with minimal depth.',
          body: 'Listed heritage walls cannot carry 140 mm external wool without altering reveals. Aerogel TC-AG15 at 20–25 mm or VIP-25 panels hit slim retrofit U-values, while SEPS graphite EPS delivers economical new-build ETICS.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'External thermal insulation facade boards installed on a European building exterior',
          specs: [
            { k: 'Primary Products', v: 'TC-AG15 / VIP-25 / SE-031' },
            { k: 'Typical Thickness', v: '20–25 mm (Aerogel/VIP)' },
            { k: 'Bio-Based Option', v: 'HF-50 Hemp / CC-30 Cork' },
            { k: 'Compliance', v: 'CE / EN 13163 / EN 17140' },
          ],
        },
        {
          tab: 'Cold Chain & Storage',
          label: 'Cold Rooms & Refrigeration',
          title: 'Maximise pallet volume inside −25 °C envelopes.',
          body: 'In space-limited cold rooms and refrigerated logistics containers, VIP-25 vacuum panels with A1 non-combustible cores cut wall thickness dramatically while maintaining stable sub-zero thermal performance.',
          image: '/images/industries/cold-chain-storage.webp',
          imageAlt: 'Insulated industrial cold storage warehouse interior with high-efficiency thermal panels',
          specs: [
            { k: 'Primary Products', v: 'VIP-25 + CC-30 Cork' },
            { k: 'Thermal Conductivity', v: 'λ = 0.004 W/(m·K)' },
            { k: 'Fire Class', v: 'EN 13501-1 A1 Core' },
            { k: 'MOQ', v: 'From 100 m²' },
          ],
        },
      ],
    },
    certsSection: {
      label: 'Compliance & Test Standards',
      titleLine1: 'Technical documentation ready',
      titleLine2: 'for European procurement audits.',
      body: 'Every shipment is accompanied by Declaration of Performance (DoP), EN 12667 thermal test data, fire classification reports and SDS.',
      ctaPrefix: 'Need a specific EN / ASTM test report before specification?',
      ctaLink: 'Request full compliance pack →',
      items: [
        { badge: 'CE', name: 'CE Marking', desc: 'EU Declaration of Performance' },
        { badge: 'ASTM', name: 'ASTM C1763', desc: 'Hydrophobic Aerogel Blanket' },
        { badge: 'EN', name: 'EN 13501-1', desc: 'Fire Class A1 / A2-s1,d0 / B1', tone: 'danger' },
        { badge: 'ISO', name: 'ISO 9001', desc: 'Quality Management System' },
        { badge: 'REACH', name: 'REACH', desc: 'EU Chemical Compliance', tone: 'eco' },
        { badge: 'RoHS', name: 'RoHS 3', desc: 'Halogen-Free / Restricted Check', tone: 'warm' },
      ],
    },
    casesSection: {
      label: 'Engineering Reference Studies',
      title: 'Calculated thermal performance across four sectors.',
      body: 'Representative engineering specifications modeled with EN ISO 6946 heat-transfer and dew-point condensation calculations to guide material selection.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'condensation' },
      items: [
        {
          tag: 'Cryogenic Pipework · LNG & Liquid N₂',
          title: '20 mm Hydrophobic CryoGel TC-CG10 replaces 75 mm rigid cellular glass on congested pipe rack',
          body: 'For a DN150 cryogenic transfer header operating at −160 °C inside an existing rack with only 35 mm radial clearance, dual-layer TC-CG10 (2 × 10 mm) with staggered seams and vapor-retarder jacketing maintains surface temperature above ambient dew point without relocating structural pipe hangers.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Insulated cryogenic pipeline corridor with hydrophobic aerogel thermal protection',
          metrics: [
            { value: '20 mm', label: 'Installed Wall' },
            { value: '−160 °C', label: 'Process Fluid' },
            { value: '≥99.5%', label: 'Hydrophobicity' },
          ],
        },
        {
          tag: 'AI Data Center · Chilled Water & CDU',
          title: '12 mm Foil-Faced TC-DC12 eliminates condensation on 7 °C liquid-cooling headers at 80% RH',
          body: 'Inside a high-density server hall (26 °C ambient, 80% relative humidity, dew point 22.3 °C), 12 mm foil-faced TC-DC12 keeps outer aluminum jacketing above 23.8 °C on DN100 chilled-water pipes — saving 50% radial clearance compared with 25 mm elastomeric foam while meeting A2-s1,d0 low-smoke codes.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Chilled water mechanical piping insulated with aluminum-faced aerogel mat inside a data center',
          metrics: [
            { value: '12 mm', label: 'Slim Profile' },
            { value: '85% RH', label: 'Condensation Limit' },
            { value: 'A2-s1,d0', label: 'Low-Smoke Class' },
          ],
        },
        {
          tag: 'Heritage Retrofit · Historic Masonry',
          title: '22 mm Aerogel TC-AG15 internal lining upgrades solid sandstone walls without altering reveals',
          body: 'Where monument protection rules prohibit exterior cladding, 22 mm capillary-compatible aerogel blanket bonded with mineral lime plaster cuts wall U-value from 1.45 W/m²K down to ~0.48 W/m²K (or 0.25 W/m²K at 40 mm) while preserving interior floor space and original sandstone architecture.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Building wall thermal insulation installation for European architectural retrofit',
          metrics: [
            { value: '22 mm', label: 'Total Depth' },
            { value: '0.015', label: 'λ W/(m·K)' },
            { value: 'EN 13167', label: 'Test Basis' },
          ],
        },
        {
          tag: 'Industrial Steam & Valves · Maintenance Access',
          title: 'Reusable TC-CJ20 aerogel valve jackets cut flange heat loss and shorten NDT turnaround',
          body: 'Uninsulated DN100–DN250 steam valves at 220 °C radiate substantial waste heat and create burn hazards. Custom PTFE-faced TC-CJ20 covers with 316L straps drop outer touch temperature below 50 °C and unclip in under five minutes for scheduled ultrasonic inspection.',
          image: '/images/products/cryo-valve-jacket-tc-cj20.webp',
          imageAlt: 'Removable PTFE-faced aerogel thermal jacket installed over industrial valve body',
          metrics: [
            { value: '< 50 °C', label: 'Touch Temp' },
            { value: '< 5 min', label: 'NDT Removal' },
            { value: '260 °C', label: 'Jacket Max Temp' },
          ],
        },
      ],
    },
    faqSection: {
      label: 'Engineering Selection Guide',
      title: 'Technical procurement FAQ',
      body: 'Expand each specification note below for dew-point sizing, CUI moisture control, documentation and export terms.',
      items: [
        {
          question: 'How does hydrophobic aerogel prevent Corrosion Under Insulation (CUI) on cryogenic pipes?',
          answer:
            'TC-CG10 is hydrophobically treated throughout the silica pore matrix (≥99.5% water repellency per ASTM C1763), preventing liquid water ingress from rain or washdowns while remaining vapor-permeable so incidental moisture dries outward instead of pooling on carbon or stainless pipe walls.',
        },
        {
          question: 'Why specify TC-DC12 aerogel mat instead of elastomeric foam in AI data center chilled-water halls?',
          answer:
            'High-density liquid-cooling rows pack chilled-water headers tightly inside raised floors and ceiling racks. TC-DC12 achieves dew-point anti-condensation protection at roughly half the thickness of elastomeric foam, carries EN 13501-1 A2-s1,d0 low-smoke halogen-free fire performance, and ships with factory-sealed foil vapor barriers.',
        },
        {
          question: 'Can removable TC-CJ20 valve jackets be fabricated from our valve CAD or pipe isometric drawings?',
          answer:
            'Yes. Send your DN size, pressure class (PN/ANSI), valve type or STEP/PDF drawing to sales@100thermal.com. We cut, stitch and tag each jacket by line number with 316L stainless steel straps, starting from a 10-piece pilot MOQ.',
        },
        {
          question: 'What Incoterms, lead times and sample policies apply for EU & North American buyers?',
          answer:
            'Standard aerogel blankets and VIP panels ship EXW, FOB Qingdao, CIF Rotterdam/Hamburg or DDP door-to-door in 10–15 working days (MOQ from 50 m² for blankets). A4 engineering sample swatches are supplied free of charge; buyers cover courier freight.',
        },
      ],
    },
    roi: {
      label: 'ROI Calculator',
      title: 'Model your insulation thickness and annual energy delta',
      body: 'Select an insulation system and installed thickness to compare steady-state heat loss against a 100 mm mineral wool reference (U = 0.40 W/m²K).',
      formTitle: 'Project Parameters',
      systemLabel: 'Insulation System',
      thicknessLabel: 'Installed Thickness',
      areaLabel: 'Insulated Surface Area (m²)',
      priceLabel: 'Energy Tariff (€/kWh)',
      hddLabel: 'Climate Zone (Heating Degree Days)',
      hddOptions: [
        { value: 1800, label: 'Mild / Maritime (1,800 HDD)' },
        { value: 2800, label: 'Central Europe / Benelux (2,800 HDD)' },
        { value: 3800, label: 'Alpine / Northern Europe (3,800 HDD)' },
        { value: 4800, label: 'Nordic / Sub-Arctic (4,800 HDD)' },
      ],
      calcBtn: 'Calculate Thermal Delta →',
      resultTitle: 'Modeled Engineering Output',
      baselineText: 'Reference baseline: 100 mm mineral wool, U = 0.40 W/m²K',
      annualSavings: 'Est. Annual Energy Savings',
      annualPenalty: 'Annual Energy Difference',
      paybackLabel: 'Simple Material Payback',
      paybackUnit: 'yrs',
      materialCostLabel: 'Est. Material Budget',
      volumeSaved: 'Envelope Volume Saved',
      volumeAdded: 'Additional Depth Needed',
      underperformTitle: 'At this slim thickness, U-value is higher than 100 mm mineral wool.',
      underperformBody:
        'Ultra-thin aerogel and VIPs are often chosen when clearance or condensation — not equal-U mineral wool replacement — governs the design. Increase thickness to reach U ≤ 0.40 W/m²K or request a full EN ISO 6946 / dew-point calculation.',
      disclaimer:
        '* Indicative steady-state estimate based on heating degree days; excludes thermal bridges, air infiltration and chilled-water cooling COP. Request a stamped project calculation via sales@100thermal.com.',
      placeholder: 'Adjust parameters and click Calculate to view modeled U-value, energy delta and space recovery.',
    },
    rfq: {
      label: 'Direct Inquiry / RFQ',
      titleLine1: 'Request technical datasheets,',
      titleLine2: 'samples and a CIF / DDP quote.',
      body: 'Share your operating temperature, clearance and target volume. Our engineers reply within 24 business hours via sales@100thermal.com.',
      steps: ['1 · Contact', '2 · Project', '3 · Systems'],
      step1Title: 'Your Contact Details',
      nameLabel: 'Full Name *',
      namePlaceholder: 'Alex Weber',
      nameError: 'Please enter your full name.',
      companyLabel: 'Company / Organization *',
      companyPlaceholder: 'Nordic Cryo Engineering B.V.',
      companyError: 'Please enter your company name.',
      emailLabel: 'Business Email *',
      emailPlaceholder: 'procurement@organization.eu',
      emailError: 'Please enter a valid business email address.',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+1 (786) 408-2951',
      countryLabel: 'Destination Market',
      countries: ['Germany', 'Netherlands', 'France', 'Belgium', 'Austria', 'United Kingdom', 'United States', 'Other'],
      nextProject: 'Next: Project Parameters →',
      step2Title: 'Thermal & Project Parameters',
      projectTypeLabel: 'Application Sector',
      projectTypes: [
        'Cryogenic / LNG Piping',
        'Data Center Chilled-Water / CDU',
        'Industrial Steam / Valves',
        'Historic / Architectural Retrofit',
        'Cold Chain / Refrigeration',
        'New Build ETICS / UFH',
      ],
      areaLabel: 'Estimated Quantity (m² or pcs)',
      areaPlaceholder: 'e.g. 500',
      uvalueLabel: 'Operating Temp / Target U-Value',
      uvaluePlaceholder: 'e.g. −160 °C or U ≤ 0.20',
      maxThickLabel: 'Max Clearance / Thickness',
      maxThickPlaceholder: 'e.g. 12 mm or 25 mm',
      notesLabel: 'Engineering Notes & Pipe Sizes',
      notesPlaceholder: 'Share pipe DN sizes, ambient RH%, required EN/ASTM standards or drawing references…',
      backBtn: '← Back',
      nextProducts: 'Next: Select Systems →',
      step3Title: 'Systems & Documentation',
      selectAll: 'Select products of interest',
      productChoices: [
        'CryoGel Blanket TC-CG10',
        'Data Center Mat TC-DC12',
        'Valve Jacket TC-CJ20',
        'Aerogel Blanket TC-AG15',
        'Vacuum Panel VIP-25',
        'Hemp Board HF-50',
        'Cork Board CC-30',
        'SEPS Graphite EPS SE-031',
        'UFH XPS Board MB-20',
      ],
      shippingLabel: 'Preferred Incoterms',
      shippingChoices: ['FOB Qingdao', 'CIF Rotterdam / Hamburg', 'DDP Door-to-Door', 'Free A4 Sample Kit First'],
      docsLabel: 'Required Documentation',
      docChoices: ['CE Declaration (DoP)', 'ASTM C1763 / EN 12667 TDS', 'EN 13501-1 Fire Report', 'ISO 9001 & SDS'],
      submitBtn: 'Submit RFQ Brief ✓',
      successTitle: 'Engineering Brief Prepared',
      successIntro: 'Your specification summary is ready. For immediate engineering review within 24 business hours, send or follow up directly:',
      successBullets: '· CE DoP & TDS/SDS · Dew-point / U-value sizing · CIF/DDP pricing · Free A4 sample dispatch',
      successDirect: 'Direct sales desk: sales@100thermal.com · WhatsApp: +1 (786) 408-2951',
      anotherBtn: '← Prepare another inquiry',
    },
    popover: {
      triggerLabel: 'Quick Quote',
      title: 'Direct Engineering Desk',
      subtitle: 'Get TDS/SDS sheets, cryogenic sizing or a CIF/DDP quote in 24 h.',
      emailLabel: 'Email sales@100thermal.com',
      whatsappLabel: 'WhatsApp +1 (786) 408-2951',
      rfqLinkLabel: 'Open Full 3-Step RFQ Form →',
      closeLabel: 'Close quick quote panel',
    },
    footer: {
      desc: 'Manufacturer-direct hydrophobic aerogel blankets, cryogenic pipe & valve jackets, VIP panels and ETICS insulation systems for European and global industrial projects.',
      productsTitle: 'Key Systems',
      companyTitle: 'Navigation',
      tradeTitle: 'Trade & Logistics',
      contactTitle: 'Direct Sales',
      tradeItems: [
        'MOQ from 50 m² (10 pcs jackets)',
        'FOB Qingdao / CIF Rotterdam',
        'CIF Hamburg / DDP Europe',
        'EN 12667 & ASTM C1763 TDS',
        'Free A4 Engineering Samples',
      ],
      copy: '© 2026 ThermaCore Solutions (100thermal.com). All technical values per manufacturer TDS.',
      imprintNote: 'Direct inquiries: sales@100thermal.com · WhatsApp: +1 (786) 408-2951',
    },
    pages: {
      products: {
        headerLabel: 'Technical Product Range',
        headerTitle1: 'Nine thermal systems.',
        headerTitle2: 'Cryogenic to architectural.',
        headerLede:
          'From hydrophobic cryogenic aerogel blankets (−200 °C) and data center anti-condensation mats to VIP panels, bio-based boards and ETICS kits — MOQ from 50 m² with full CE/EN documentation.',
        link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'hydrophobic' },
        portfolioLabel: 'Filterable Catalog',
        portfolioTitle: 'Compare specifications by series',
        portfolioBody: 'Filter between our Cryogenic & Data Center hydrophobic aerogel series, Ultra-Thin, Bio-Based and Economy lines.',
        sheetsLabel: 'Engineering Data Sheets',
        sheetsTitle: 'Detailed specification matrix',
        sheetsBody: 'Tested per EN 12667, ASTM C1763 and EN 13501-1. Full TDS/SDS PDFs issue with every quotation.',
        cellThickness: 'Thickness Range',
        cellFire: 'Fire Classification',
        cellDensity: 'Nominal Density',
        cellTemp: 'Service Temperature',
        cellMoq: 'MOQ',
        cellLead: 'Lead Time',
        colProps: 'Key Properties',
        colApps: 'Typical Applications',
        colCerts: 'Standards & Compliance',
        quoteBtn: 'Request TDS & Quote',
      },
      industries: {
        headerLabel: 'Industry Sectors',
        headerTitle1: 'Six sectors.',
        headerTitle2: 'Purpose-built thermal specs.',
        headerLede:
          'Cryogenic LNG piping, hyperscale AI data center chilled-water halls, petrochemical steam racks, historic façades and cold storage each solve a different heat-transfer problem.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'chilled-water' },
        recommendedLabel: 'Recommended Systems',
        discussBtn: 'Discuss Specifications With an Engineer →',
        items: [
          {
            slug: 'cryogenic-lng',
            name: 'Cryogenic & LNG Piping',
            headline: 'Sub-zero hydrophobic protection down to −200 °C',
            body: 'LNG terminals, liquid-nitrogen distribution and industrial gas skids face severe CUI corrosion and brittle foam cracking during cool-down cycles. Hydrophobic CryoGel TC-CG10 wraps straight lines and elbows without contraction joints, paired with removable TC-CJ20 jackets on valves.',
        link: { slug: 'cryo-valve-jacket-tc-cj20', anchor: 'jacket' },
            image: '/images/industries/cryogenic-lng-piping.webp',
            imageAlt: 'Insulated LNG cryogenic stainless steel piping rack at an industrial gas terminal',
            productSlugs: ['cryogel-hydrophobic-blanket-tc-cg10', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Operating Range', v: '−200 °C to +90 °C' },
              { k: 'Water Repellency', v: '≥ 99.5% (ASTM C1763)' },
              { k: 'Fire Class', v: 'EN 13501-1 A2-s1,d0' },
              { k: 'MOQ', v: '50 m² rolls / 10 pcs jackets' },
            ],
          },
          {
            slug: 'data-center-cooling',
            name: 'AI Data Center Liquid & Chilled-Water Cooling',
            headline: 'Eliminate pipe sweating in congested server halls',
            body: 'High-density AI clusters route 6–12 °C chilled-water headers and CDU manifolds directly above or beneath mission-critical racks. Foil-faced TC-DC12 delivers dew-point anti-condensation control up to 85% RH at 10–12 mm with halogen-free A2-s1,d0 low-smoke safety.',
            image: '/images/industries/datacenter-chilled-water.webp',
            imageAlt: 'Data center chilled-water mechanical room with foil-clad thermal pipe insulation',
            productSlugs: ['datacenter-anticondensation-mat-tc-dc12', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Recommended Spec', v: 'TC-DC12 @ 10–12 mm' },
              { k: 'Vapor Retarder', v: 'WVTR < 0.02 g/m²·24h' },
              { k: 'Condensation Safety', v: 'Up to 85% RH' },
              { k: 'Edge Finish', v: 'Cleanroom dust-encapsulated' },
            ],
          },
          {
            slug: 'industrial-petrochemical',
            name: 'Industrial & Petrochemical Piping',
            headline: 'Cut energy loss across high-temp lines and valves',
            body: 'Steam headers, process vessels and district-heating lines lose major thermal energy at flanges and valve bonnets. Aerogel TC-AG15 tolerates up to 650 °C while removable TC-CJ20 covers protect maintenance points without sacrificial metal cladding removal.',
            image: '/images/industries/industrial-refinery-piping.webp',
            imageAlt: 'Aluminum-jacketed high-temperature industrial refinery process pipelines',
            productSlugs: ['aerogel-blanket-tc-ag15', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Max Service Temp', v: '650 °C (TC-AG15)' },
              { k: 'Valve Maintenance', v: '< 5 min NDT removal' },
              { k: 'Thermal Conductivity', v: 'λ = 0.015 W/(m·K)' },
              { k: 'Standards', v: 'ASTM C592 / EN 14304' },
            ],
          },
          {
            slug: 'historic-restoration',
            name: 'Historic & Architectural Retrofits',
            headline: 'Upgrade heritage façades without losing interior space',
            body: 'Monument authorities across Germany, France and the Netherlands prohibit exterior changes to listed façades. Ultra-thin TC-AG15 (20–25 mm) or VIP-25 panels hit strict renovation U-values internally without encroaching on window reveals or floor area.',
            image: '/images/industries/facade-insulation.webp',
            imageAlt: 'External wall thermal insulation boards fitted on European masonry facade',
            productSlugs: ['aerogel-blanket-tc-ag15', 'vacuum-insulation-panel-vip-25'],
            specs: [
              { k: 'Typical Depth', v: '20–25 mm' },
              { k: 'Thermal Conductivity', v: '0.004 – 0.015 W/(m·K)' },
              { k: 'Vapor Behavior', v: 'Breathable aerogel option' },
              { k: 'Compliance', v: 'CE / EN 13167 / EN 17140' },
            ],
          },
          {
            slug: 'cold-chain-logistics',
            name: 'Cold Chain & Refrigerated Warehouses',
            headline: 'Slim A1 thermal envelopes for sub-zero storage',
            body: 'Every centimeter saved in cold-room wall thickness expands usable pallet capacity. VIP-25 vacuum insulation panels with non-combustible A1 cores reach high R-values in 25–30 mm, complemented by moisture-stable CC-30 expanded cork.',
            image: '/images/industries/cold-chain-storage.webp',
            imageAlt: 'Cold storage warehouse interior lined with high-efficiency insulated panels',
            productSlugs: ['vacuum-insulation-panel-vip-25', 'carbonised-cork-board-cc-30'],
            specs: [
              { k: 'Typical Spec', v: 'VIP-25 @ 25–30 mm' },
              { k: 'Thermal Conductivity', v: 'λ = 0.004 W/(m·K)' },
              { k: 'Fire Class', v: 'EN 13501-1 A1 Core' },
              { k: 'Panel Formats', v: 'Cut-to-drawing layouts' },
            ],
          },
          {
            slug: 'new-build-sustainable',
            name: 'Bio-Based & High-Efficiency New Builds',
            headline: 'Balance low-carbon envelopes and ETICS project budgets',
            body: 'Combine zero-VOC hemp fiber (HF-50) and cork (CC-30) for timber-frame and LEED/BREEAM builds, or specify SEPS graphite EPS (SE-031) and high-load UFH boards (MB-20) for economical multi-family developments.',
            image: '/images/products/seps-graphite-eps-se-031.webp',
            imageAlt: 'Graphite-enhanced EPS thermal insulation boards stacked for ETICS facade installation',
            productSlugs: ['hemp-fiber-board-hf-50', 'carbonised-cork-board-cc-30', 'seps-graphite-eps-se-031', 'ufh-mushroom-board-mb-20'],
            specs: [
              { k: 'Bio-Based λ', v: '0.038 – 0.040 W/(m·K)' },
              { k: 'Graphite EPS λ', v: '0.031 W/(m·K)' },
              { k: 'UFH Compressive', v: '≥ 300 kPa' },
              { k: 'Packaging', v: 'Consolidated container kits' },
            ],
          },
        ],
      },
      solutions: {
        headerLabel: 'Solutions & ROI Modeling',
        headerTitle1: 'Engineering studies.',
        headerTitle2: 'Transparent calculations.',
        headerLede:
          'Review cryogenic CUI control, data center dew-point sizing and heritage U-value studies — then model your own wall or roof assembly in the calculator below.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'data center' },
      },
      about: {
        headerLabel: 'About ThermaCore',
        headerTitle1: 'Factory-direct insulation.',
        headerTitle2: 'Engineered for export specs.',
        headerLede:
          'ThermaCore Solutions (100thermal.com) supplies hydrophobic aerogel blankets, cryogenic valve jackets, VIP panels, bio-based boards and ETICS systems directly to European and global industrial contractors.',
        link: { slug: 'hemp-fiber-board-hf-50', anchor: 'bio-based' },
        whatLabel: 'Operating Model',
        whatTitle: 'Technical specifications backed by test reports.',
        whatBody:
          'We focus on verifiable thermal physics: hydrophobic aerogel blanketing for sub-zero and data center condensation control, evacuated silica VIP panels, bio-based boards and matched ETICS assemblies — supported by responsive engineering review.',
        whatBodyLink: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogel' },
        capabilities: [
          {
            icon: '❄️',
            title: 'Cryogenic & condensation expertise',
            body: 'Dedicated hydrophobic silica aerogel formulations (TC-CG10 / TC-DC12) engineered specifically for CUI resistance and high-humidity chilled-water piping.',
          },
          {
            icon: '📐',
            title: 'Sizing & CAD support',
            body: 'Share pipe DN diameters, fluid temperatures and ambient humidity — our engineering desk provides thickness guidance and cut-to-drawing jacket patterns.',
          },
          {
            icon: '📋',
            title: 'Complete compliance dossiers',
            body: 'CE Declaration of Performance, EN 12667 / ASTM C1763 test sheets, EN 13501-1 fire classification and SDS accompany every quotation.',
          },
          {
            icon: '📦',
            title: 'Flexible pilot MOQs',
            body: 'Start from 50 m² on aerogel blankets or 10 custom valve jackets for mockup validation before full container schedules.',
          },
          {
            icon: '🚢',
            title: 'CIF & DDP European logistics',
            body: 'Consolidated sea freight to Rotterdam and Hamburg, urgent air express for valve covers, or landed DDP delivery without customs surprises.',
          },
          {
            icon: '🧪',
            title: 'A4 sample verification',
            body: 'Inspect hydrophobicity, foil adhesion and board density hands-on before committing to production quantities.',
          },
        ],
        timelineLabel: 'Product Evolution',
        timelineTitle: 'Built around demanding thermal environments.',
        timelineBody: 'Each product family was expanded to solve narrower clearances, tougher moisture environments and stricter fire ratings.',
        milestones: [
          {
            year: 'Phase 1',
            title: 'EPS, Graphite SEPS & UFH Floor Systems',
            body: 'Established EN 13163 and EN 13164 production lines delivering complete ETICS façade and high-load hydronic heating packages.',
          },
          {
            year: 'Phase 2',
            title: 'Silica Aerogel Blankets & VIP Panels',
            body: 'Introduced ultra-low-λ aerogel blankets (0.015 W/m·K) and evacuated fumed-silica VIP-25 panels (0.004 W/m·K) for slim architectural and industrial retrofits.',
          },
          {
            year: 'Phase 3',
            title: 'Bio-Based Hemp & Carbonised Cork',
            body: 'Added REACH-compliant, zero-VOC hemp fiber and steam-expanded cork boards for low-carbon timber and Passivhaus specifications.',
          },
          {
            year: 'Phase 4',
            title: 'Hydrophobic Cryogenic & AI Data Center Series',
            body: 'Launched TC-CG10 (−200 °C LNG/CUI blanket), foil-faced TC-DC12 anti-condensation mat and reusable PTFE-shell TC-CJ20 valve jackets.',
          },
        ],
        termsLabel: 'Trade Terms',
        termsTitle: 'Clear Incoterms on every quote.',
        termsBody: 'Every quotation lists unit pricing, packing dimensions and delivery terms upfront.',
        terms: [
          { k: 'EXW / FOB Qingdao', v: 'Direct factory release or export-cleared vessel loading at Qingdao port' },
          { k: 'CIF Rotterdam', v: 'Ocean freight and marine insurance direct to Benelux / Northern EU hub' },
          { k: 'CIF Hamburg', v: 'Sea freight coverage tailored for DACH industrial and building projects' },
          { k: 'DDP Door-to-Door', v: 'Delivered duty paid with import clearance handled to your jobsite or warehouse' },
          { k: 'Air Express (Jackets)', v: 'Fast air dispatch for urgent TC-CJ20 valve covers and A4 sample kits' },
          { k: 'Consolidated Multi-SKU', v: 'Mix aerogel rolls, VIP panels and accessories inside one container order' },
        ],
        ctaBtn: 'Browse All 9 Thermal Systems →',
      },
      contact: {
        headerLabel: 'Direct Engineering Desk',
        headerTitle1: 'Get your catalog, TDS pack',
        headerTitle2: 'and sample kit within 24 h.',
        headerLede:
          'Contact our export engineering desk directly via email or WhatsApp, or complete the 3-step RFQ brief below for CIF/DDP pricing — for aerogel blankets, VIP panels or cryogenic valve jackets.',
        link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogel blankets' },
        channels: [
          {
            icon: '✉️',
            label: 'Technical Sales & RFQ',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com',
            note: 'Quotations, TDS/SDS, CAD valve jacket drawings',
          },
          {
            icon: '💬',
            label: 'WhatsApp / Direct Line',
            value: '+1 (786) 408-2951',
            href: 'https://wa.me/17864082951',
            note: 'Instant engineering desk & shipment updates',
          },
          {
            icon: '📐',
            label: 'Thermal Sizing Support',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com?subject=Thermal%20Sizing%20Request',
            note: 'Dew-point thickness & U-value verification',
          },
          {
            icon: '🚢',
            label: 'EU / Global Logistics',
            value: 'CIF Rotterdam · Hamburg · DDP',
            note: 'MOQ from 50 m² · Free A4 sample dispatch',
          },
        ],
        promises: [
          { icon: '🔁', title: 'Pilot-friendly MOQ', body: 'Start with 50 m² of aerogel blanket or 10 valve jackets before full rollout.', link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogel blanket' } },
          { icon: '⚡', title: '24-hour response', body: 'Every inquiry receives an engineering reply within one business day.' },
          { icon: '📄', title: 'Full compliance pack', body: 'CE DoP, EN 12667 / ASTM C1763 data sheets and fire test summaries included.' },
          { icon: '🎁', title: 'Free A4 sample swatches', body: 'Inspect hydrophobicity, foil finish and board compression firsthand (freight on buyer).' },
        ],
        imprintTitle: 'Supplier Identification & Communication',
        imprintBody:
          'ThermaCore Solutions (https://100thermal.com) — Technical Sales & Compliance Contact: sales@100thermal.com | Telephone / WhatsApp: +1 (786) 408-2951. All quotations specify formal Incoterms 2020 and governing CE/EN test standards.',
      },
    },
  },

  de: {
    nav: {
      products: 'Produkte',
      industries: 'Branchen',
      solutions: 'Lösungen & ROI',
      about: 'Über uns',
      contact: 'Kontakt',
      cta: 'Katalog anfordern',
      menuLabel: 'Navigationsmenü umschalten',
      langLabel: 'Sprachauswahl',
    },
    hero: {
      badge: 'CE-gekennzeichnet · ISO 9001 · Hydrophobe Kryogen- & Gebäudedämmung',
      line1: 'Technische',
      phrases: [
        'Kryogen-Aerogel-Systeme',
        'RZ-Tauwasserschutzmatten',
        'Ultradünne VIP-Paneele',
        'Hochtemperatur-Dämmmatten',
        'Ökologische Gebäudehüllen',
      ],
      sub: 'Hydrophobe Kieselsäure-Aerogel-Dämmmatten ab Werk für tiefkalte LNG-Rohrleitungen und Kaltwassertrassen in Rechenzentren sowie Vakuumdämmpaneele, Naturdämmstoffe und WDVS mit vollständigen CE-/EN-Nachweisen.',
        link: { slug: 'vacuum-insulation-panel-vip-25', anchor: 'Vakuumdämmpaneel' },
      primaryCta: 'Technikkatalog anfordern',
      secondaryCta: 'Alle 9 Systeme entdecken →',
      imageAlt:
        'Aluminiumummantelte industrielle Kryogen- und Prozessrohrleitungen mit Hochleistungs-Wärmedämmung',
      caption: 'Kryogene LNG- & Rechenzentrums-Kaltwasserdämmung · λ bis 0,004–0,015 W/(m·K)',
    },
    ticker: [
      { strong: 'CryoGel TC-CG10', rest: 'Hydrophobe −200 °C LNG-Matte' },
      { strong: 'TC-DC12 Matte', rest: 'Rechenzentrum-Tauwasserschutz (85 % r. F.)' },
      { strong: 'TC-CJ20 Haube', rest: 'Abnehmbare Kryogen-Armaturenhaube' },
      { strong: 'VIP 0,004 W/(m·K)', rest: 'EN 17140 Vakuumdämmpaneel' },
      { strong: 'CE / EN 13501-1', rest: 'Brandklassen A1 / A2-s1,d0' },
      { strong: 'Ab 50 m² MOQ', rest: 'Pilot- & Containerlieferungen' },
      { strong: 'CIF Hamburg / Rotterdam', rest: 'DDP-Lieferung möglich' },
    ],
    stats: [
      { value: '0,015', label: 'Aerogel λ-Wert [W/(m·K)]' },
      { value: '−200 °C', label: 'Min. Kryogen-Einsatztemperatur' },
      { value: '50 m²', count: 50, suffix: ' m²', label: 'Mindestbestellmenge (MOQ)' },
      { value: '24 h', count: 24, suffix: ' h', label: 'Antwortzeit Ingenieurberatung' },
    ],
    painSection: {
      label: 'Auswahl nach Anforderung',
      title: 'Welche thermische Aufgabe möchten Sie lösen?',
      body: 'Jede Produktlinie ist auf eine klare bauphysikalische oder anlagentechnische Anforderung ausgelegt — von −200 °C LNG-Rohrbrücken bis zur schlanken Denkmal-Fassade.',
        link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'LNG' },
      items: [
        {
          icon: '❄️',
          iconClass: 'tech',
          label: 'Kryogenik & Rechenzentren',
          labelClass: '',
          title: 'LNG-Vereisung, CUI-Korrosion oder Tauwasser an Kaltwasserrohren?',
          body: 'Hydrophobe Aerogel-Dämmmatten (TC-CG10 / TC-DC12) und abnehmbare Armaturenhauben verhindern Kondensat bis 85 % r. F. und dämmen bis −200 °C bei nur 10–20 mm Dicke.',
          cta: 'Kryogen- & RZ-Serie ansehen →',
          linkColor: '#06B6D4',
          href: '/products#cryogel-hydrophobic-blanket-tc-cg10',
        },
        {
          icon: '🔬',
          iconClass: 'eco',
          label: 'Ultradünn & Ökologisch',
          labelClass: 'label-eco',
          title: 'Begrenzter Bauraum oder CO₂-arme Bauweise?',
          body: 'Vakuumpaneele (λ = 0,004) und Aerogel bewahren Nutzfläche in engen Bestandsbauten, während Hanffaser und Naturkork VOC-freie, feuchteregulierende Hüllen bieten.',
          cta: 'VIP, Hanf & Kork vergleichen →',
          linkColor: 'var(--c-eco)',
          href: '/products#vacuum-insulation-panel-vip-25',
        },
        {
          icon: '⚡',
          iconClass: 'cost',
          label: 'Wirtschaftliche Systeme',
          labelClass: '',
          title: 'Großflächige WDVS-Fassaden oder Fußbodenheizung?',
          body: 'SEPS Graphit-EPS reduziert die Dämmstärke um ca. 20 % gegenüber weißem EPS — kombiniert mit druckfesten XPS-Fußbodenheizungsplatten als abgestimmtes Systempaket.',
          cta: 'SEPS & FBH-Systeme entdecken →',
          linkColor: 'var(--c-warm)',
          href: '/products#seps-graphite-eps-se-031',
        },
      ],
    },
    techCompare: {
      label: 'Leistungskennwerte',
      title: 'Wärmeleitfähigkeit im direkten Vergleich.',
      body: 'Je niedriger der λ-Wert, desto geringer die erforderliche Dämmdicke. In engen Rohrtrassen, Doppelböden von Rechenzentren und historischen Gebäuden entfallen dadurch kostspielige Umbauten.',
      link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'Rechenzentren' },
      colProduct: 'Dämmsystem',
      colLambda: 'λ-Wert [W/(m·K)]',
      colThickness: 'Äquiv. Dicke*',
      colFire: 'Brandklasse',
      colCategory: 'Serie',
      footnote:
        '* Richtwert für R = 2,5 m²K/W bei 20 °C Mitteltemperatur gemäß Hersteller-Datenblatt nach EN 12667.',
    },
    productsSection: {
      label: 'Produktprogramm',
      titleLine1: 'Neun technische Dämmsysteme.',
      titleLine2: 'Direkt ab Werk dokumentiert.',
      body: 'Filtern Sie nach Anwendungsbereich. Jede Artikelnummer wird mit EN-12667-/ASTM-Prüfwerten, SDB und CE-Unterlagen geliefert.',
      moqLabel: 'MOQ',
      leadLabel: 'Lieferzeit',
      fireLabel: 'Brandklasse',
      cta: 'Datenblatt & Angebot anfordern',
      filterAll: 'Alle Systeme (9)',
      filterCryo: 'Kryogenik & RZ (3)',
      filterUltra: 'Ultradünn (2)',
      filterEco: 'Öko-Serie (2)',
      filterEconomy: 'Wirtschaftlich (2)',
    },
    applicationsSection: {
      label: 'Anwendungsszenarien',
      titleLine1: 'Ausgelegt auf reale Bauphysik,',
      titleLine2: 'nicht auf pauschale Versprechen.',
      tablistLabel: 'Technische Anwendungsszenarien',
      showingPrefix: 'Aktives Szenario',
      items: [
        {
          tab: 'Kryogene LNG-Leitungen',
          label: 'Kryogenik & LNG-Rohrleitungen',
          title: 'Schlanker hydrophober Kälteschutz bis −200 °C gegen CUI.',
          body: 'Starre Schaumglas-Schalen neigen bei Temperaturwechseln zu Fugenrissen. CryoGel TC-CG10 umhüllt gerade Rohre und Bögen fugenarm in 10–20 mm, weist Flüssigwasser ab und beugt Korrosion unter der Dämmung wirksam vor.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Isolierte kryogene LNG-Edelstahlrohrleitungen in einer Industrieanlage',
          specs: [
            { k: 'Empfohlene Systeme', v: 'TC-CG10 + TC-CJ20 Haube' },
            { k: 'Temperaturbereich', v: '−200 °C bis +90 °C' },
            { k: 'Hydrophobie', v: '≥ 99,5 % (ASTM C1763)' },
            { k: 'Brandklasse', v: 'EN 13501-1 A2-s1,d0' },
          ],
        },
        {
          tab: 'Rechenzentrum-Kühlung',
          label: 'Rechenzentrums-Tauwasserschutz',
          title: 'Sicherer Kondensatschutz über hochdichten Server-Racks.',
          body: 'Liquid-Cooling-CDU-Verteiler und 6–12 °C Kaltwasserstränge verlaufen in engen Decken- und Doppelbodenzonen. Die alukaschierte Matte TC-DC12 verhindert Tropfwasser bis 85 % r. F. bei 10–12 mm Aufbauhöhe und halogenfreier A2-s1,d0-Klassifizierung.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Aluminiumummantelte Kaltwasserleitungen in der Technikzentrale eines Rechenzentrums',
          specs: [
            { k: 'Empfohlenes Produkt', v: 'TC-DC12 Alukaschiert' },
            { k: 'Tauwasserschutz', v: 'Bis 85 % r. F. bei 10–12 mm' },
            { k: 'Dampfbremse', v: 'WVTR < 0,02 g/m²·24h' },
            { k: 'Brandschutz', v: 'Halogenfrei & raucharm A2' },
          ],
        },
        {
          tab: 'Industrie-Prozessrohre',
          label: 'Petrochemie & Fernwärme',
          title: 'Hohe Temperaturbeständigkeit bis 650 °C.',
          body: 'Dampf- und Fernwärmenetze verlieren an ungedämmten Flanschen und Ventilen erhebliche Wärme. Kombinieren Sie TC-AG15-Rollenware mit wiederverwendbaren TC-CJ20-Armaturenhauben für schnelle Wartungsprüfungen.',
          image: '/images/industries/industrial-refinery-piping.webp',
          imageAlt: 'Blechummantelte gedämmte Prozessrohrleitungen einer petrochemischen Industrieanlage',
          specs: [
            { k: 'Empfohlene Systeme', v: 'TC-AG15 + TC-CJ20' },
            { k: 'Max. Temperatur', v: '650 °C (TC-AG15)' },
            { k: 'Lieferform', v: 'Flexible Rolle & Ventilhaube' },
            { k: 'Normen', v: 'ASTM C592 / EN 14304' },
          ],
        },
        {
          tab: 'Denkmal & Fassade',
          label: 'Bestands- & WDVS-Fassaden',
          title: 'Strenge U-Wert-Vorgaben bei minimaler Aufbauhöhe.',
          body: 'Denkmalgeschützte Sandstein- und Klinkerfassaden lassen keine dicke Außendämmung zu. Aerogel TC-AG15 (20–25 mm) und VIP-25 erzielen schlanke Innendämmungen, während SEPS SE-031 wirtschaftliche Neubau-WDVS abdeckt.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Wärmedämmverbundsystem-Fassadenplatten bei der Montage an einem europäischen Gebäude',
          specs: [
            { k: 'Empfohlene Systeme', v: 'TC-AG15 / VIP-25 / SE-031' },
            { k: 'Typische Dicke', v: '20–25 mm (Aerogel/VIP)' },
            { k: 'Öko-Alternative', v: 'HF-50 Hanf / CC-30 Kork' },
            { k: 'Konformität', v: 'CE / EN 13163 / EN 17140' },
          ],
        },
        {
          tab: 'Kühlkette & Tiefkühlung',
          label: 'Kühlräume & Tiefkühllogistik',
          title: 'Mehr Palettenvolumen in −25 °C Kühlzellen.',
          body: 'Bei begrenzter Gebäudegrundfläche reduzieren VIP-25-Vakuumpaneele mit nichtbrennbarem A1-Kern die Wandstärke deutlich und sichern langfristig geringe Kälteverluste.',
          image: '/images/industries/cold-chain-storage.webp',
          imageAlt: 'Innenansicht eines gedämmten industriellen Kühl- und Tiefkühllagers',
          specs: [
            { k: 'Empfohlene Systeme', v: 'VIP-25 + CC-30 Kork' },
            { k: 'Wärmeleitfähigkeit', v: 'λ = 0,004 W/(m·K)' },
            { k: 'Brandklasse', v: 'EN 13501-1 A1-Kern' },
            { k: 'Mindestmenge', v: 'Ab 100 m²' },
          ],
        },
      ],
    },
    certsSection: {
      label: 'Normen & Konformität',
      titleLine1: 'Prüfdokumentation bereit',
      titleLine2: 'für europäische Ausschreibungen.',
      body: 'Jede Lieferung umfasst Leistungserklärung (DoP), EN-12667-Wärmeleitfähigkeitswerte, Brandklassifizierungsnachweise und Sicherheitsdatenblätter.',
      ctaPrefix: 'Benötigen Sie spezifische EN- oder ASTM-Prüfberichte für Ihre Ausschreibung?',
      ctaLink: 'Vollständiges Nachweispaket anfordern →',
      items: [
        { badge: 'CE', name: 'CE-Kennzeichnung', desc: 'EU-Leistungserklärung (DoP)' },
        { badge: 'ASTM', name: 'ASTM C1763', desc: 'Hydrophobe Aerogel-Matte' },
        { badge: 'EN', name: 'EN 13501-1', desc: 'Brandklasse A1 / A2-s1,d0 / B1', tone: 'danger' },
        { badge: 'ISO', name: 'ISO 9001', desc: 'Qualitätsmanagementsystem' },
        { badge: 'REACH', name: 'REACH', desc: 'EU-Stoffkonformität', tone: 'eco' },
        { badge: 'RoHS', name: 'RoHS 3', desc: 'Schadstoff- & Halogenprüfung', tone: 'warm' },
      ],
    },
    casesSection: {
      label: 'Technische Referenzszenarien',
      title: 'Berechnete Dämmleistungen in vier Einsatzfeldern.',
      body: 'Praxisnahe Auslegungsbeispiele auf Basis von EN ISO 6946 und Taupunktberechnungen zur Unterstützung Ihrer Materialwahl.',
      link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'Taupunktberechnungen' },
      items: [
        {
          tag: 'Kryogen-Rohrbau · LNG & Flüssig-N₂',
          title: '20 mm hydrophobes CryoGel TC-CG10 ersetzt 75 mm Schaumglas auf enger Rohrbrücke',
          body: 'Auf einer DN150-Kryogenleitung bei −160 °C mit lediglich 35 mm radialem Freiraum verhindert zweilagiges TC-CG10 (2 × 10 mm, versetzte Stöße) mit Dampfsperrmantel eine Unterschreitung des Taupunkts — ohne aufwendigen Umbau der Rohrunterstützungen.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Gedämmte Kryogen-Rohrleitungstrasse mit hydrophobem Aerogel-Kälteschutz',
          metrics: [
            { value: '20 mm', label: 'Dämmstärke' },
            { value: '−160 °C', label: 'Mediumtemp.' },
            { value: '≥99,5 %', label: 'Hydrophobie' },
          ],
        },
        {
          tag: 'KI-Rechenzentrum · Kaltwasser & CDU',
          title: '12 mm alukaschiertes TC-DC12 vermeidet Kondensat an 7 °C-Leitungen bis 80 % r. F.',
          body: 'Bei 26 °C Raumtemperatur und 80 % relativer Luftfeuchte (Taupunkt 22,3 °C) hält 12 mm TC-DC12 die Oberflächentemperatur auf DN100-Kaltwassersträngen über 23,8 °C und spart rund 50 % Einbauplatz gegenüber 25 mm Elastomerschaum.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Kaltwasserverteilung im Rechenzentrum mit alukaschierter Aerogel-Tauwasserschutzmatte',
          metrics: [
            { value: '12 mm', label: 'Schlanker Aufbau' },
            { value: '85 % r. F.', label: 'Schutzgrenze' },
            { value: 'A2-s1,d0', label: 'Raucharm' },
          ],
        },
        {
          tag: 'Denkmalschutz · Historisches Mauerwerk',
          title: '22 mm Aerogel TC-AG15 verbessert den U-Wert ohne Veränderung der Fassadenansicht',
          body: 'Wo Denkmalschutzauflagen eine Außendämmung ausschließen, senkt eine 22 mm starke Aerogel-Innendämmung im mineralischen Putzverbund den Wand-U-Wert von 1,45 auf ca. 0,48 W/m²K (bei 40 mm auf 0,25 W/m²K) bei minimalem Raumverlust.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Wärmedämmung an historischer und moderner Gebäudefassade',
          metrics: [
            { value: '22 mm', label: 'Aufbauhöhe' },
            { value: '0,015', label: 'λ W/(m·K)' },
            { value: 'EN 13167', label: 'Prüfnorm' },
          ],
        },
        {
          tag: 'Industriedampf & Armaturen · Wartung',
          title: 'Abnehmbare TC-CJ20-Ventilhauben senken Flanschverluste und verkürzen ZfP-Stillstände',
          body: 'Ungedämmte DN100–DN250-Dampfarmaturen bei 220 °C verursachen hohe Abstrahlverluste und Berührungsgefahren. Maßgefertigte PTFE-Hauben TC-CJ20 senken die Oberflächentemperatur unter 50 °C und lassen sich in unter fünf Minuten abnehmen.',
          image: '/images/products/cryo-valve-jacket-tc-cj20.webp',
          imageAlt: 'Abnehmbare PTFE-beschichtete Aerogel-Isolierhaube auf einem Industrieventil',
          metrics: [
            { value: '< 50 °C', label: 'Berührtemp.' },
            { value: '< 5 Min.', label: 'Demontage' },
            { value: '260 °C', label: 'Max. Haube' },
          ],
        },
      ],
    },
    faqSection: {
      label: 'Auslegungshilfe',
      title: 'Häufige technische Beschaffungsfragen',
      body: 'Klappen Sie die folgenden Fachhinweise zu Taupunkt-Dimensionierung, CUI-Korrosionsschutz, Prüfzeugnissen und Lieferkonditionen auf.',
      items: [
        {
          question: 'Wie schützt hydrophobes Aerogel Kryogenleitungen vor Korrosion unter Dämmung (CUI)?',
          answer:
            'TC-CG10 ist in der gesamten Kieselsäure-Porenstruktur hydrophob ausgerüstet (≥99,5 % Wasserabweisung nach ASTM C1763). Flüssiges Wasser wird abgewiesen, während Restfeuchte diffusionsoffen entweichen kann — statt sich an der Rohrwand zu sammeln.',
        },
        {
          question: 'Warum eignet sich TC-DC12 besser als Elastomerschaum in KI-Rechenzentren?',
          answer:
            'In hochverdichteten Liquid-Cooling-Korridoren fehlt der Bauraum für dicke Schläuche. TC-DC12 erreicht den Taupunktschutz bei etwa halber Dämmdicke, bietet halogenfreie A2-s1,d0-Brandsicherheit und besitzt eine werkseitig versiegelte Alu-Dampfsperre.',
        },
        {
          question: 'Fertigen Sie abnehmbare TC-CJ20-Hauben nach unseren Ventil-CAD-Daten oder Isometrien?',
          answer:
            'Ja. Senden Sie uns Nennweite (DN), Druckstufe (PN/ANSI), Armaturentyp oder STEP-/PDF-Zeichnungen an sales@100thermal.com. Wir fertigen passgenaue, gekennzeichnete Hauben mit 316L-Spannbändern bereits ab 10 Stück.',
        },
        {
          question: 'Welche Incoterms, Lieferzeiten und Musterbedingungen gelten für die DACH-Region?',
          answer:
            'Standard-Aerogelmatten und VIP-Paneele liefern wir EXW, FOB Qingdao, CIF Hamburg/Rotterdam oder verzollt DDP innerhalb von 10–15 Werktagen (MOQ ab 50 m²). A4-Materialmuster stellen wir kostenfrei zur Verfügung; Sie tragen lediglich die Kurierfracht.',
        },
      ],
    },
    roi: {
      label: 'ROI-Rechner',
      title: 'Berechnen Sie U-Wert und Energieeinsparung für Ihr Projekt',
      body: 'Wählen Sie ein Dämmsystem und die Einbaudicke. Der Rechner vergleicht den stationären Wärmeverlust mit einer 100-mm-Mineralwolle-Referenz (U = 0,40 W/m²K).',
      formTitle: 'Projektparameter',
      systemLabel: 'Dämmsystem',
      thicknessLabel: 'Einbaudicke',
      areaLabel: 'Dämmfläche (m²)',
      priceLabel: 'Energiepreis (€/kWh)',
      hddLabel: 'Klimaregion (Heizgradtage HGT)',
      hddOptions: [
        { value: 1800, label: 'Mild / Maritim (1.800 HGT)' },
        { value: 2800, label: 'Mitteleuropa / Deutschland (2.800 HGT)' },
        { value: 3800, label: 'Alpenraum / Nordeuropa (3.800 HGT)' },
        { value: 4800, label: 'Skandinavien (4.800 HGT)' },
      ],
      calcBtn: 'Einsparung berechnen →',
      resultTitle: 'Berechnetes Ergebnis',
      baselineText: 'Referenzaufbau: 100 mm Mineralwolle, U = 0,40 W/m²K',
      annualSavings: 'Gesch. Energieeinsparung / Jahr',
      annualPenalty: 'Jährliche Energiedifferenz',
      paybackLabel: 'Einfache Amortisation',
      paybackUnit: 'Jahre',
      materialCostLabel: 'Gesch. Materialbudget',
      volumeSaved: 'Eingespartes Wandvolumen',
      volumeAdded: 'Zusätzlicher Platzbedarf',
      underperformTitle: 'Bei dieser geringen Dicke liegt der U-Wert über der 100-mm-Referenz.',
      underperformBody:
        'Ultradünne Aerogel- und VIP-Systeme werden häufig wegen knapper Einbautiefe oder Tauwasserschutz gewählt — nicht zum reinen Dickenvergleich mit Mineralwolle. Erhöhen Sie die Stärke oder fordern Sie eine EN-ISO-6946-Berechnung an.',
      disclaimer:
        '* Richtwert auf Basis stationärer Heizgradtage ohne Wärmebrücken, Lüftungsverluste oder Kältemaschinen-COP. Für eine projektbezogene Berechnung kontaktieren Sie bitte sales@100thermal.com.',
      placeholder: 'Parameter einstellen und auf Berechnen klicken, um U-Wert, Energiedifferenz und Raumgewinn zu sehen.',
    },
    rfq: {
      label: 'Direkte Angebotsanfrage (RFQ)',
      titleLine1: 'Datenblätter, Musterpaket',
      titleLine2: 'und CIF-/DDP-Angebot anfordern.',
      body: 'Teilen Sie uns Temperaturbereich, Platzverhältnisse und Bedarf mit. Unser Ingenieurteam antwortet Ihnen binnen 24 Werktagsstunden über sales@100thermal.com.',
      steps: ['1 · Kontakt', '2 · Projekt', '3 · Systeme'],
      step1Title: 'Ihre Kontaktdaten',
      nameLabel: 'Vor- und Nachname *',
      namePlaceholder: 'Dr. Markus Lindner',
      nameError: 'Bitte geben Sie Ihren vollständigen Namen an.',
      companyLabel: 'Unternehmen *',
      companyPlaceholder: 'Rhein-Kryo Anlagentechnik GmbH',
      companyError: 'Bitte geben Sie Ihren Firmennamen an.',
      emailLabel: 'Geschäftliche E-Mail *',
      emailPlaceholder: 'einkauf@unternehmen.de',
      emailError: 'Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse ein.',
      phoneLabel: 'Telefon / WhatsApp',
      phonePlaceholder: '+1 (786) 408-2951',
      countryLabel: 'Zielland',
      countries: ['Deutschland', 'Österreich', 'Schweiz', 'Niederlande', 'Frankreich', 'Belgien', 'Anderes EU-Land'],
      nextProject: 'Weiter: Projektparameter →',
      step2Title: 'Thermische & bauliche Parameter',
      projectTypeLabel: 'Einsatzbereich',
      projectTypes: [
        'Kryogene LNG-/Gas-Rohrleitungen',
        'Rechenzentrum-Kaltwasser / CDU',
        'Industriedampf & Armaturen',
        'Denkmal- / Bestandssanierung',
        'Kühlkette & Tiefkühlbau',
        'Neubau WDVS / Fußbodenheizung',
      ],
      areaLabel: 'Geschätzte Menge (m² oder Stück)',
      areaPlaceholder: 'z. B. 500',
      uvalueLabel: 'Betriebstemp. / Ziel-U-Wert',
      uvaluePlaceholder: 'z. B. −160 °C oder U ≤ 0,20',
      maxThickLabel: 'Max. Einbaudicke',
      maxThickPlaceholder: 'z. B. 12 mm oder 25 mm',
      notesLabel: 'Technische Hinweise & Nennweiten',
      notesPlaceholder: 'Nennen Sie Rohrnennweiten (DN), relative Luftfeuchte, gewünschte EN-/ASTM-Normen oder Zeichnungen…',
      backBtn: '← Zurück',
      nextProducts: 'Weiter: Systeme wählen →',
      step3Title: 'Gewünschte Systeme & Nachweise',
      selectAll: 'Zutreffende Produkte auswählen',
      productChoices: [
        'CryoGel Matte TC-CG10',
        'RZ-Matte TC-DC12',
        'Armaturenhaube TC-CJ20',
        'Aerogel-Matte TC-AG15',
        'Vakuumpaneel VIP-25',
        'Hanffaserplatte HF-50',
        'Naturkorkplatte CC-30',
        'SEPS Graphit-EPS SE-031',
        'FBH XPS-Platte MB-20',
      ],
      shippingLabel: 'Bevorzugte Lieferbedingungen',
      shippingChoices: ['FOB Qingdao', 'CIF Hamburg / Rotterdam', 'DDP verzollt frei Haus', 'Zuerst A4-Musterpaket'],
      docsLabel: 'Benötigte Dokumente',
      docChoices: ['CE-Leistungserklärung (DoP)', 'ASTM C1763 / EN 12667 TDS', 'EN 13501-1 Brandbericht', 'ISO 9001 & SDB'],
      submitBtn: 'Anfrage vorbereiten ✓',
      successTitle: 'Projektanfrage erfasst',
      successIntro: 'Ihre Angaben wurden zusammengestellt. Für eine direkte technische Prüfung binnen 24 Werktagsstunden erreichen Sie unser Team unter:',
      successBullets: '· CE-DoP & Datenblätter · Taupunkt- / U-Wert-Prüfung · CIF-/DDP-Angebot · Kostenfreie A4-Muster',
      successDirect: 'Direktvertrieb: sales@100thermal.com · WhatsApp: +1 (786) 408-2951',
      anotherBtn: '← Weitere Anfrage erstellen',
    },
    popover: {
      triggerLabel: 'Schnellanfrage',
      title: 'Technischer Direktvertrieb',
      subtitle: 'Datenblätter, Taupunktauslegung und CIF-/DDP-Angebote binnen 24 h.',
      emailLabel: 'E-Mail an sales@100thermal.com',
      whatsappLabel: 'WhatsApp +1 (786) 408-2951',
      rfqLinkLabel: 'Zum 3-Schritte-Anfrageformular →',
      closeLabel: 'Schnellanfrage schließen',
    },
    footer: {
      desc: 'Direktlieferant für hydrophobe Aerogel-Dämmmatten, Kryogen-Armaturenhauben, Vakuumdämmpaneele und WDVS-Systeme für Industrie- und Bauprojekte in Europa.',
      productsTitle: 'Kernsysteme',
      companyTitle: 'Navigation',
      tradeTitle: 'Lieferkonditionen',
      contactTitle: 'Direktkontakt & Impressum',
      tradeItems: [
        'MOQ ab 50 m² (10 Stk. Hauben)',
        'FOB Qingdao / CIF Hamburg',
        'CIF Rotterdam / DDP Europa',
        'EN 12667 & ASTM C1763 TDS',
        'Kostenfreie A4-Handmuster',
      ],
      copy: '© 2026 ThermaCore Solutions (100thermal.com). Alle Kennwerte gemäß Hersteller-TDS.',
      imprintNote: 'Anbieterkennzeichnung (§ 5 DDG): ThermaCore Solutions · E-Mail: sales@100thermal.com · Tel./WhatsApp: +1 (786) 408-2951',
    },
    pages: {
      products: {
        headerLabel: 'Technisches Produktprogramm',
        headerTitle1: 'Neun Dämmsysteme.',
        headerTitle2: 'Von Kryogenik bis Fassade.',
        headerLede:
          'Von hydrophoben Kryogen-Aerogelmatten (−200 °C) und Rechenzentrums-Tauwasserschutz bis zu VIP-Paneelen, Naturdämmstoffen und WDVS — ab 50 m² MOQ mit vollständigen CE-/EN-Unterlagen.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'Rechenzentrums' },
        portfolioLabel: 'Filterbarer Katalog',
        portfolioTitle: 'Systeme nach Produktreihe vergleichen',
        portfolioBody: 'Wählen Sie zwischen Kryogenik & Rechenzentren, Ultradünn, Öko-Serie und wirtschaftlichen Systemen.',
        sheetsLabel: 'Technische Datenblätter',
        sheetsTitle: 'Detaillierte Spezifikationsmatrix',
        sheetsBody: 'Geprüft nach EN 12667, ASTM C1763 und EN 13501-1. Vollständige TDS-/SDB-PDFs erhalten Sie mit jedem Angebot.',
        cellThickness: 'Dickenbereich',
        cellFire: 'Brandklasse',
        cellDensity: 'Rohdichte',
        cellTemp: 'Temperaturbereich',
        cellMoq: 'Mindestmenge',
        cellLead: 'Lieferzeit',
        colProps: 'Haupteigenschaften',
        colApps: 'Typische Einsatzbereiche',
        colCerts: 'Normen & Nachweise',
        quoteBtn: 'Datenblatt & Preis anfordern',
      },
      industries: {
        headerLabel: 'Branchenlösungen',
        headerTitle1: 'Sechs Branchen.',
        headerTitle2: 'Präzise thermische Auslegung.',
        headerLede:
          'LNG-Kryogenleitungen, KI-Rechenzentrums-Kaltwasser, petrochemische Dampfleitungen, Baudenkmäler und Tiefkühllager stellen jeweils eigene physikalische Anforderungen.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'Rechenzentrums' },
        recommendedLabel: 'Empfohlene Systeme',
        discussBtn: 'Projekt mit einem Ingenieur besprechen →',
        items: [
          {
            slug: 'cryogenic-lng',
            name: 'Kryogenik & LNG-Rohrleitungen',
            headline: 'Hydrophober Tiefkälteschutz bis −200 °C',
            body: 'LNG-Terminals, Flüssigstickstoff-Verteilnetze und Industriegas-Anlagen sind stark durch CUI-Korrosion und Rissbildung bei Kältezyklen gefährdet. Hydrophobes CryoGel TC-CG10 ummantelt Leitungen ohne starre Dehnungsfugen — ergänzt durch abnehmbare TC-CJ20-Ventilhauben.',
        link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'Hydrophobe' },
            image: '/images/industries/cryogenic-lng-piping.webp',
            imageAlt: 'Gedämmte kryogene LNG-Edelstahlrohrleitungen in einer Industrieanlage',
            productSlugs: ['cryogel-hydrophobic-blanket-tc-cg10', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Einsatzbereich', v: '−200 °C bis +90 °C' },
              { k: 'Wasserabweisung', v: '≥ 99,5 % (ASTM C1763)' },
              { k: 'Brandklasse', v: 'EN 13501-1 A2-s1,d0' },
              { k: 'MOQ', v: '50 m² Rollen / 10 Stk. Hauben' },
            ],
          },
          {
            slug: 'data-center-cooling',
            name: 'KI-Rechenzentren & Kaltwasserverteilung',
            headline: 'Zuverlässiger Tauwasserschutz auf engstem Raum',
            body: 'Hochdichte KI-Cluster führen 6–12 °C Kaltwasser- und CDU-Leitungen direkt über oder unter Server-Racks. Alukaschiertes TC-DC12 verhindert Kondensat bis 85 % r. F. bei 10–12 mm Stärke und erfüllt halogenfreie A2-s1,d0-Brandschutzvorgaben.',
            image: '/images/industries/datacenter-chilled-water.webp',
            imageAlt: 'Kaltwasser-Technikraum eines Rechenzentrums mit alukaschierter Rohrdämmung',
            productSlugs: ['datacenter-anticondensation-mat-tc-dc12', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Empfohlene Auslegung', v: 'TC-DC12 mit 10–12 mm' },
              { k: 'Dampfsperre', v: 'WVTR < 0,02 g/m²·24h' },
              { k: 'Kondensatschutz', v: 'Bis 85 % r. F.' },
              { k: 'Kantenausführung', v: 'Staubarm gekapselt' },
            ],
          },
          {
            slug: 'industrial-petrochemical',
            name: 'Industrie & Petrochemie',
            headline: 'Wärmeverluste an Heißleitungen und Ventilen minimieren',
            body: 'Dampf- und Prozessleitungen verlieren über ungedämmte Armaturen erhebliche Energie. Aerogel TC-AG15 widersteht bis 650 °C, während abnehmbare TC-CJ20-Hauben Inspektionspunkte ohne Blechdemontage schützen.',
            image: '/images/industries/industrial-refinery-piping.webp',
            imageAlt: 'Aluminiumummantelte industrielle Hochtemperatur-Rohrleitungen in einer Raffinerie',
            productSlugs: ['aerogel-blanket-tc-ag15', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Max. Betriebstemp.', v: '650 °C (TC-AG15)' },
              { k: 'Wartungszugang', v: '< 5 Min. ZfP-Demontage' },
              { k: 'Wärmeleitfähigkeit', v: 'λ = 0,015 W/(m·K)' },
              { k: 'Normen', v: 'ASTM C592 / EN 14304' },
            ],
          },
          {
            slug: 'historic-restoration',
            name: 'Denkmalschutz & Bestandssanierung',
            headline: 'Fassaden energetisch ertüchtigen ohne Flächenverlust',
            body: 'Denkmalschutzbehörden untersagen Eingriffe in historische Fassadenprofile. Mit 20–25 mm TC-AG15 oder VIP-25 erreichen Sie niedrige U-Werte von innen bei vollständigem Erhalt von Laibungen und Wohnfläche.',
            image: '/images/industries/facade-insulation.webp',
            imageAlt: 'Fassadendämmung bei der energetischen Sanierung eines europäischen Gebäudes',
            productSlugs: ['aerogel-blanket-tc-ag15', 'vacuum-insulation-panel-vip-25'],
            specs: [
              { k: 'Typische Stärke', v: '20–25 mm' },
              { k: 'Wärmeleitfähigkeit', v: '0,004 – 0,015 W/(m·K)' },
              { k: 'Feuchteverhalten', v: 'Diffusionsoffenes Aerogel' },
              { k: 'Nachweise', v: 'CE / EN 13167 / EN 17140' },
            ],
          },
          {
            slug: 'cold-chain-logistics',
            name: 'Kühlkette & Tiefkühllager',
            headline: 'Schlanke A1-Kühlraumhüllen für maximale Lagerfläche',
            body: 'Jeder eingesparte Zentimeter Wandstärke schafft zusätzliches Palettenvolumen. VIP-25-Paneele mit nichtbrennbarem A1-Kern liefern hohe Dämmwirkung in 25–30 mm, ergänzt durch feuchtebeständigen Naturkork CC-30.',
            image: '/images/industries/cold-chain-storage.webp',
            imageAlt: 'Gedämmtes industrielles Kühl- und Tiefkühllager mit isolierten Wandpaneelen',
            productSlugs: ['vacuum-insulation-panel-vip-25', 'carbonised-cork-board-cc-30'],
            specs: [
              { k: 'Typische Auslegung', v: 'VIP-25 in 25–30 mm' },
              { k: 'Wärmeleitfähigkeit', v: 'λ = 0,004 W/(m·K)' },
              { k: 'Brandklasse', v: 'EN 13501-1 A1-Kern' },
              { k: 'Zuschnitt', v: 'Nach Verlegeplan gefertigt' },
            ],
          },
          {
            slug: 'new-build-sustainable',
            name: 'Ökologischer & wirtschaftlicher Neubau',
            headline: 'CO₂-arme Naturbaustoffe oder komplette WDVS-Pakete',
            body: 'Kombinieren Sie VOC-freie Hanffaser (HF-50) und Kork (CC-30) für Holz- und Passivhausprojekte oder nutzen Sie SEPS Graphit-EPS (SE-031) und FBH-Platten (MB-20) für großflächigen Wohnungsbau.',
            image: '/images/products/seps-graphite-eps-se-031.webp',
            imageAlt: 'Graue Graphit-EPS-Dämmplatten bereit für die Montage im Fassadensystem',
            productSlugs: ['hemp-fiber-board-hf-50', 'carbonised-cork-board-cc-30', 'seps-graphite-eps-se-031', 'ufh-mushroom-board-mb-20'],
            specs: [
              { k: 'Naturdämmung λ', v: '0,038 – 0,040 W/(m·K)' },
              { k: 'Graphit-EPS λ', v: '0,031 W/(m·K)' },
              { k: 'FBH-Druckfestigkeit', v: '≥ 300 kPa' },
              { k: 'Lieferung', v: 'Gebündelte Containerpakete' },
            ],
          },
        ],
      },
      solutions: {
        headerLabel: 'Lösungen & Wirtschaftlichkeit',
        headerTitle1: 'Technische Auslegungen.',
        headerTitle2: 'Transparente Berechnung.',
        headerLede:
          'Prüfen Sie unsere Referenzszenarien für Kryogenik, Rechenzentren und Bestandssanierung — und berechnen Sie Ihren individuellen Aufbau im ROI-Rechner.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'Rechenzentren' },
      },
      about: {
        headerLabel: 'Über ThermaCore',
        headerTitle1: 'Industriedämmung ab Werk.',
        headerTitle2: 'Dokumentiert für den EU-Export.',
        headerLede:
          'ThermaCore Solutions (100thermal.com) liefert hydrophobe Aerogel-Dämmmatten, abnehmbare Kryogen-Armaturenhauben, VIP-Paneele, Öko-Dämmplatten und WDVS-Systeme direkt an Industrie- und Bauunternehmen.',
        link: { slug: 'cryo-valve-jacket-tc-cj20', anchor: 'Armaturen' },
        whatLabel: 'Arbeitsweise',
        whatTitle: 'Verifizierbare Bauphysik statt Handelsaufschlag.',
        whatBody:
          'Wir konzentrieren uns auf belastbare Prüfwerte: hydrophobes Aerogel gegen CUI und Kondensat in Rechenzentren, evakuierte VIP-Paneele, nachwachsende Dämmstoffe und abgestimmte WDVS-Systeme — inklusive direkter Ingenieurbetreuung.',
        whatBodyLink: { slug: 'aerogel-blanket-tc-ag15', anchor: 'Aerogel' },
        capabilities: [
          {
            icon: '❄️',
            title: 'Kryogenik- & Tauwasser-Kompetenz',
            body: 'Speziell formulierte hydrophobe Aerogel-Matten (TC-CG10 / TC-DC12) für CUI-Schutz und Kaltwasserleitungen bei hoher Luftfeuchte.',
          },
          {
            icon: '📐',
            title: 'Dimensionierung & CAD-Zuschnitt',
            body: 'Nennen Sie Nennweiten, Temperaturen und Luftfeuchte — wir liefern Stärkenempfehlungen und passgenaue Zuschnitte für Armaturenhauben.',
          },
          {
            icon: '📋',
            title: 'Vollständige Nachweispakete',
            body: 'CE-Leistungserklärung, EN-12667- und ASTM-C1763-Datenblätter, Brandklassifizierungen und SDB liegen jedem Angebot bei.',
          },
          {
            icon: '📦',
            title: 'Projektfreundliche Mindestmengen',
            body: 'Testen Sie ab 50 m² Aerogel-Matte oder 10 Maßhauben für Musterstrecken vor dem Serienabruf.',
          },
          {
            icon: '🚢',
            title: 'CIF Hamburg / Rotterdam & DDP',
            body: 'Seefracht-Sammelcontainer, Express-Luftfracht für Ventil-Eilaufträge oder verzollte DDP-Anlieferung direkt auf die Baustelle.',
          },
          {
            icon: '🧪',
            title: 'A4-Handmuster vor Bestellung',
            body: 'Prüfen Sie Hydrophobie, Alukaschierung und Druckfestigkeit haptisch vor Ihrer Projektfreigabe.',
          },
        ],
        timelineLabel: 'Programmentwicklung',
        timelineTitle: 'Erweitert für anspruchsvolle Einsatzgrenzen.',
        timelineBody: 'Jede Erweiterung unseres Programms adressiert geringere Einbauräume, strengere Brandschutzklassen und anspruchsvollen Feuchteschutz.',
        milestones: [
          {
            year: 'Stufe 1',
            title: 'EPS-, Graphit-SEPS- & Fußbodenheizungssysteme',
            body: 'Aufbau zertifizierter EN-13163- und EN-13164-Linien für komplette Fassaden- und Bodenpakete.',
          },
          {
            year: 'Stufe 2',
            title: 'Aerogel-Dämmmatten & VIP-Paneele',
            body: 'Einführung ultradünner Aerogel-Matten (0,015 W/m·K) und evakuierter VIP-25-Paneele (0,004 W/m·K) für Sanierung und Industrie.',
          },
          {
            year: 'Stufe 3',
            title: 'Ökologische Hanf- & Naturkorkplatten',
            body: 'Erweiterung um REACH-konforme, VOC-freie Naturdämmstoffe für Holzrahmenbau und Passivhäuser.',
          },
          {
            year: 'Stufe 4',
            title: 'Hydrophobe Kryogen- & Rechenzentrums-Serie',
            body: 'Markteinführung von TC-CG10 (−200 °C LNG/CUI), alukaschiertem TC-DC12-Tauwasserschutz und wiederverwendbaren TC-CJ20-Hauben.',
          },
        ],
        termsLabel: 'Handelskonditionen',
        termsTitle: 'Klare Incoterms in jedem Angebot.',
        termsBody: 'Jedes Angebot weist Stückpreise, Packmaße und Lieferklauseln transparent aus.',
        terms: [
          { k: 'EXW / FOB Qingdao', v: 'Ab Werk oder exportverzollt an Bord im Hafen Qingdao' },
          { k: 'CIF Hamburg', v: 'Seefracht und Transportversicherung für DACH-Projekte' },
          { k: 'CIF Rotterdam', v: 'Seefracht und Versicherung über den Benelux-/Nordeuropa-Hub' },
          { k: 'DDP frei Haus', v: 'Verzollt geliefert bis an Ihr Lager oder Ihre Baustelle' },
          { k: 'Luftfracht-Express', v: 'Schnellversand für dringende TC-CJ20-Ventilhauben und A4-Muster' },
          { k: 'Mischcontainer (Multi-SKU)', v: 'Kombinierte Verladung von Aerogel, VIP und Zubehör in einem Container' },
        ],
        ctaBtn: 'Alle 9 Dämmsysteme ansehen →',
      },
      contact: {
        headerLabel: 'Technischer Direktkontakt',
        headerTitle1: 'Katalog, Datenblätter und',
        headerTitle2: 'Musterpaket binnen 24 h.',
        headerLede:
          'Kontaktieren Sie unseren Direktvertrieb per E-Mail oder WhatsApp oder nutzen Sie das 3-Schritte-Anfrageformular für ein verbindliches CIF-/DDP-Angebot — auch für Aerogelmatten, VIP-Paneele oder Kryogen-Armaturenhauben.',
        link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'Aerogelmatten' },
        channels: [
          {
            icon: '✉️',
            label: 'Technischer Vertrieb & RFQ',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com',
            note: 'Angebote, TDS/SDB, CAD-Zuschnitte für Armaturenhauben',
          },
          {
            icon: '💬',
            label: 'WhatsApp / Direktleitung',
            value: '+1 (786) 408-2951',
            href: 'https://wa.me/17864082951',
            note: 'Direkte technische Rückfragen & Lieferstatus',
          },
          {
            icon: '📐',
            label: 'Thermische Auslegung',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com?subject=Thermische%20Auslegung',
            note: 'Taupunkt-, Dämmdicken- und U-Wert-Prüfung',
          },
          {
            icon: '🚢',
            label: 'EU-Exportlogistik',
            value: 'CIF Hamburg · Rotterdam · DDP',
            note: 'MOQ ab 50 m² · Kostenfreie A4-Muster',
          },
        ],
        promises: [
          { icon: '🔁', title: 'Geringe Pilot-MOQ', body: 'Starten Sie ab 50 m² Aerogel-Matte oder 10 Armaturenhauben.', link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'Aerogel-Matte' } },
          { icon: '⚡', title: 'Antwort binnen 24 Stunden', body: 'Jede Anfrage wird innerhalb eines Werktags fachkundig beantwortet.' },
          { icon: '📄', title: 'Prüfnachweise inklusive', body: 'CE-DoP, EN-12667-/ASTM-C1763-Datenblätter und Brandklassifizierung liegen bei.' },
          { icon: '🎁', title: 'Kostenfreie A4-Muster', body: 'Prüfen Sie Materialqualität und Kaschierung vorab (Frachtkosten trägt der Empfänger).' },
        ],
        imprintTitle: 'Anbieterkennzeichnung / Impressum (§ 5 DDG)',
        imprintBody:
          'ThermaCore Solutions (https://100thermal.com) — Elektronische Kontaktaufnahme & Technischer Vertrieb: sales@100thermal.com | Telefon / WhatsApp: +1 (786) 408-2951. Angebote richten sich ausschließlich an gewerbliche Abnehmer (B2B) nach Incoterms 2020.',
      },
    },
  },

  fr: {
    nav: {
      products: 'Produits',
      industries: 'Secteurs',
      solutions: 'Solutions et ROI',
      about: 'À propos',
      contact: 'Contact',
      cta: 'Demander le catalogue',
      menuLabel: 'Ouvrir le menu de navigation',
      langLabel: 'Sélecteur de langue',
    },
    hero: {
      badge: 'Marquage CE · ISO 9001 · Isolation cryogénique hydrophobe et bâtiment',
      line1: 'Isolation thermique',
      phrases: [
        'Aérogel cryogénique GNL',
        'Anti-condensation Data Center',
        'Panneaux sous vide VIP',
        'Calorifuge haute température',
        'Enveloppes biosourcées',
      ],
      sub: 'Matelas en aérogel de silice hydrophobe directs usine pour tuyauteries cryogéniques GNL et réseaux d’eau glacée de data centers, complétés par nos panneaux VIP, isolants biosourcés et systèmes ITE certifiés CE/EN.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'data centers' },
      primaryCta: 'Demander le catalogue',
      secondaryCta: 'Découvrir les 9 systèmes →',
      imageAlt:
        'Tuyauteries industrielles calorifugées avec jaquette aluminium pour applications cryogéniques et thermiques',
      caption: 'Spécial cryogénie GNL et eau glacée Data Center · λ jusqu’à 0,004–0,015 W/(m·K)',
    },
    ticker: [
      { strong: 'CryoGel TC-CG10', rest: 'Matelas hydrophobe GNL −200 °C' },
      { strong: 'Matelas TC-DC12', rest: 'Anti-condensation Data Center (85 % HR)' },
      { strong: 'Housse TC-CJ20', rest: 'Matelas démontable pour vannes' },
      { strong: 'VIP 0,004 W/(m·K)', rest: 'Panneau sous vide EN 17140' },
      { strong: 'CE / EN 13501-1', rest: 'Classements feu A1 / A2-s1,d0' },
      { strong: 'Dès 50 m² MOQ', rest: 'Lots pilotes et conteneurs' },
      { strong: 'CIF Rotterdam / Hambourg', rest: 'Livraison DDP Europe' },
    ],
    stats: [
      { value: '0,015', label: 'Lambda aérogel [W/(m·K)]' },
      { value: '−200 °C', label: 'Temp. cryogénique minimale' },
      { value: '50 m²', count: 50, suffix: ' m²', label: 'Quantité minimale (MOQ)' },
      { value: '24 h', count: 24, suffix: ' h', label: 'Délai de réponse ingénierie' },
    ],
    painSection: {
      label: 'Choix par contrainte',
      title: 'Quelle contrainte thermique devez-vous résoudre\u202F?',
      body: 'Chaque gamme répond à une contrainte précise de transfert thermique, de point de rosée ou d’encombrement — des conduites GNL à −200 °C aux façades patrimoniales.',
      link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'GNL' },
      items: [
        {
          icon: '❄️',
          iconClass: 'tech',
          label: 'Cryogénie et Data Centers',
          labelClass: '',
          title: 'Givrage GNL, corrosion CUI ou condensation d’eau glacée\u202F?',
          body: 'Nos matelas aérogel hydrophobes (TC-CG10 / TC-DC12) et housses démontables suppriment la condensation jusqu’à 85 % HR et protègent jusqu’à −200 °C en 10 à 20 mm.',
          cta: 'Voir la gamme Cryogénie / DC →',
          linkColor: '#06B6D4',
          href: '/products#cryogel-hydrophobic-blanket-tc-cg10',
        },
        {
          icon: '🔬',
          iconClass: 'eco',
          label: 'Ultra-Mince et Biosourcé',
          labelClass: 'label-eco',
          title: 'Épaisseur critique ou exigences bas carbone RE2020\u202F?',
          body: 'Les panneaux VIP (λ = 0,004) et l’aérogel préservent la surface utile, tandis que le chanvre et le liège expansé offrent une régulation hygrométrique sans COV.',
          cta: 'Comparer VIP, chanvre et liège →',
          linkColor: 'var(--c-eco)',
          href: '/products#vacuum-insulation-panel-vip-25',
        },
        {
          icon: '⚡',
          iconClass: 'cost',
          label: 'Systèmes Économiques',
          labelClass: '',
          title: 'Façades ITE de grande envergure ou planchers chauffants\u202F?',
          body: 'Le PSE graphité réduit l’épaisseur d’environ 20 % par rapport au PSE blanc, complété par nos dalles XPS haute charge pour plancher chauffant en expédition groupée.',
          cta: 'Découvrir SEPS et dalles XPS →',
          linkColor: 'var(--c-warm)',
          href: '/products#seps-graphite-eps-se-031',
        },
      ],
    },
    techCompare: {
      label: 'Données de performance',
      title: 'Comparatif direct de conductivité thermique.',
      body: 'Plus la valeur lambda est faible, plus l’épaisseur isolante diminue. Sur les racks de tuyauterie, les plénums de data centers et le bâti ancien, gagner 60 à 75 % d’épaisseur évite des reprises lourdes.',
      link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'data centers' },
      colProduct: 'Système isolant',
      colLambda: 'Valeur λ [W/(m·K)]',
      colThickness: 'Épaisseur équiv.*',
      colFire: 'Classe feu',
      colCategory: 'Série',
      footnote:
        '* Épaisseur indicative pour R = 2,5 m²K/W à 20 °C selon les fiches techniques fabricant EN 12667.',
    },
    productsSection: {
      label: 'Catalogue technique',
      titleLine1: 'Neuf systèmes techniques.',
      titleLine2: 'Documentation complète usine.',
      body: 'Filtrez par famille d’application. Chaque référence est accompagnée des données EN 12667 / ASTM, de la FDS et du dossier CE.',
      moqLabel: 'MOQ',
      leadLabel: 'Délai',
      fireLabel: 'Feu',
      cta: 'Fiche technique et devis',
      filterAll: 'Tous les systèmes (9)',
      filterCryo: 'Cryogénie et DC (3)',
      filterUltra: 'Ultra-Mince (2)',
      filterEco: 'Biosourcé (2)',
      filterEconomy: 'Économique (2)',
    },
    applicationsSection: {
      label: 'Scénarios d’application',
      titleLine1: 'Dimensionnés sur la physique thermique,',
      titleLine2: 'pas sur des promesses génériques.',
      tablistLabel: 'Scénarios d’application industrielle et bâtiment',
      showingPrefix: 'Scénario affiché',
      items: [
        {
          tab: 'Conduites GNL cryogéniques',
          label: 'Cryogénie et réseaux GNL',
          title: 'Protection hydrophobe mince jusqu’à −200 °C contre la CUI.',
          body: 'Le verre cellulaire rigide exige des joints de contraction vulnérables aux cycles thermiques. CryoGel TC-CG10 enveloppe tuyaux et coudes en 10 à 20 mm tout en repoussant l’eau liquide et en laissant la vapeur s’évacuer.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Installations de conduites cryogéniques GNL en acier inoxydable calorifugées',
          specs: [
            { k: 'Systèmes recommandés', v: 'TC-CG10 + Housse TC-CJ20' },
            { k: 'Plage de service', v: '−200 °C à +90 °C' },
            { k: 'Hydrophobie', v: '≥ 99,5 % (ASTM C1763)' },
            { k: 'Réaction au feu', v: 'EN 13501-1 A2-s1,d0' },
          ],
        },
        {
          tab: 'Refroidissement Data Center',
          label: 'Anti-condensation Data Center',
          title: 'Zéro condensation au-dessus des baies serveurs haute densité.',
          body: 'Les collecteurs CDU et conduites d’eau glacée (6–12 °C) circulent dans des plénums très encombrés où le moindre ruissellement menace la disponibilité. TC-DC12 revêtu aluminium prévient la condensation jusqu’à 85 % HR en 10 à 12 mm.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Réseau d’eau glacée calorifugé avec revêtement aluminium dans un local technique data center',
          specs: [
            { k: 'Produit recommandé', v: 'TC-DC12 Pare-vapeur Alu' },
            { k: 'Protection rosée', v: 'Jusqu’à 85 % HR en 10–12 mm' },
            { k: 'Étanchéité vapeur', v: 'WVTR < 0,02 g/m²·24h' },
            { k: 'Fumées / Halogènes', v: 'Sans halogène A2-s1,d0' },
          ],
        },
        {
          tab: 'Tuyauterie industrielle',
          label: 'Pétrochimie et réseaux de chaleur',
          title: 'Tenue haute température jusqu’à 650 °C.',
          body: 'Les réseaux vapeur et collecteurs de raffinerie subissent des déperditions majeures sur les vannes et brides nues. Associez le matelas TC-AG15 aux housses démontables TC-CJ20 pour des contrôles périodiques rapides.',
          image: '/images/industries/industrial-refinery-piping.webp',
          imageAlt: 'Tuyauteries de procédé pétrochimique isolées sous jaquette aluminium extérieure',
          specs: [
            { k: 'Systèmes recommandés', v: 'TC-AG15 + TC-CJ20' },
            { k: 'Temp. maximale', v: '650 °C (TC-AG15)' },
            { k: 'Conditionnement', v: 'Rouleau souple et housse' },
            { k: 'Normes', v: 'ASTM C592 / EN 14304' },
          ],
        },
        {
          tab: 'Patrimoine et ITE',
          label: 'Rénovation architecturale',
          title: 'Atteindre les objectifs thermiques à faible épaisseur.',
          body: 'Les façades classées interdisent une surcharge extérieure épaisse. L’aérogel TC-AG15 (20–25 mm) et les panneaux VIP-25 permettent une isolation intérieure mince, tandis que SE-031 optimise le coût global en ITE neuve.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Pose de panneaux d’isolation thermique par l’extérieur sur une façade européenne',
          specs: [
            { k: 'Systèmes recommandés', v: 'TC-AG15 / VIP-25 / SE-031' },
            { k: 'Épaisseur courante', v: '20–25 mm (Aérogel/VIP)' },
            { k: 'Option biosourcée', v: 'HF-50 Chanvre / CC-30 Liège' },
            { k: 'Conformité', v: 'CE / EN 13163 / EN 17140' },
          ],
        },
        {
          tab: 'Chaîne du froid',
          label: 'Chambres froides et logistique',
          title: 'Optimiser le volume de stockage à −25 °C.',
          body: 'Dans les entrepôts frigorifiques contraints en surface, les panneaux sous vide VIP-25 à cœur incombustible A1 réduisent fortement l’épaisseur des parois tout en garantissant la tenue thermique.',
          image: '/images/industries/cold-chain-storage.webp',
          imageAlt: 'Intérieur d’un entrepôt frigorifique industriel équipé de panneaux isolants',
          specs: [
            { k: 'Systèmes recommandés', v: 'VIP-25 + CC-30 Liège' },
            { k: 'Conductivité', v: 'λ = 0,004 W/(m·K)' },
            { k: 'Classe feu', v: 'Cœur A1 EN 13501-1' },
            { k: 'MOQ', v: 'À partir de 100 m²' },
          ],
        },
      ],
    },
    certsSection: {
      label: 'Normes et conformité',
      titleLine1: 'Dossiers techniques prêts',
      titleLine2: 'pour vos audits européens.',
      body: 'Chaque commande est livrée avec déclaration de performances (DoP), rapports EN 12667, classements au feu et fiches de données de sécurité.',
      ctaPrefix: 'Besoin d’un rapport d’essai EN ou ASTM avant prescription\u202F?',
      ctaLink: 'Demander le dossier de conformité →',
      items: [
        { badge: 'CE', name: 'Marquage CE', desc: 'Déclaration de performances UE' },
        { badge: 'ASTM', name: 'ASTM C1763', desc: 'Matelas aérogel hydrophobe' },
        { badge: 'EN', name: 'EN 13501-1', desc: 'Réaction au feu A1 / A2-s1,d0 / B1', tone: 'danger' },
        { badge: 'ISO', name: 'ISO 9001', desc: 'Management de la qualité' },
        { badge: 'REACH', name: 'REACH', desc: 'Conformité chimique UE', tone: 'eco' },
        { badge: 'RoHS', name: 'RoHS 3', desc: 'Sans halogène / substances restreintes', tone: 'warm' },
      ],
    },
    casesSection: {
      label: 'Études techniques de référence',
      title: 'Performances calculées sur quatre cas industriels.',
      body: 'Exemples d’ingénierie modélisés selon EN ISO 6946 et le calcul de point de rosée afin d’orienter votre prescription.',
      link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'point de rosée' },
      items: [
        {
          tag: 'Tuyauterie cryogénique · GNL et N₂ liquide',
          title: '20 mm de CryoGel TC-CG10 remplacent 75 mm de verre cellulaire sur un rack encombré',
          body: 'Sur un collecteur DN150 à −160 °C ne disposant que de 35 mm de dégagement radial, une double couche TC-CG10 (2 × 10 mm à joints décalés) avec pare-vapeur maintient la paroi au-dessus du point de rosée sans modifier les supports existants.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Rack de conduites cryogéniques isolées avec matelas aérogel hydrophobe',
          metrics: [
            { value: '20 mm', label: 'Épaisseur posée' },
            { value: '−160 °C', label: 'Fluide procédé' },
            { value: '≥99,5 %', label: 'Hydrophobie' },
          ],
        },
        {
          tag: 'Data Center IA · Eau glacée et CDU',
          title: '12 mm de TC-DC12 alu suppriment la condensation sur eau glacée à 7 °C (80 % HR)',
          body: 'En salle informatique (26 °C ambiant, 80 % HR, point de rosée 22,3 °C), 12 mm de TC-DC12 maintiennent le parement au-dessus de 23,8 °C sur collecteurs DN100, réduisant l’encombrement de 50 % face à une mousse élastomère de 25 mm.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Tuyauteries d’eau glacée en data center protégées par matelas aérogel aluminium',
          metrics: [
            { value: '12 mm', label: 'Profil mince' },
            { value: '85 % HR', label: 'Seuil condensation' },
            { value: 'A2-s1,d0', label: 'Faible fumée' },
          ],
        },
        {
          tag: 'Patrimoine bâti · Maçonnerie ancienne',
          title: '22 mm d’aérogel TC-AG15 améliorent le coefficient U sans modifier la façade',
          body: 'Lorsque la protection patrimoniale interdit l’ITE, un complexe intérieur de 22 mm d’aérogel sous enduit chaux abaisse le U de 1,45 à environ 0,48 W/m²K (0,25 W/m²K en 40 mm) tout en préservant les tableaux de fenêtres.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Système d’isolation thermique de façade sur bâtiment européen',
          metrics: [
            { value: '22 mm', label: 'Épaisseur totale' },
            { value: '0,015', label: 'λ W/(m·K)' },
            { value: 'EN 13167', label: 'Référentiel' },
          ],
        },
        {
          tag: 'Vapeur industrielle · Points singuliers',
          title: 'Les housses TC-CJ20 réduisent les pertes sur vannes et accélèrent les contrôles CND',
          body: 'Les vannes vapeur DN100–DN250 à 220 °C génèrent des pertes thermiques élevées et un risque de brûlure. Les housses sur mesure TC-CJ20 en tissu PTFE abaissent la température de contact sous 50 °C et se démontent en moins de cinq minutes.',
          image: '/images/products/cryo-valve-jacket-tc-cj20.webp',
          imageAlt: 'Housse calorifuge démontable en PTFE et aérogel installée sur une vanne industrielle',
          metrics: [
            { value: '< 50 °C', label: 'Temp. contact' },
            { value: '< 5 min', label: 'Dépose CND' },
            { value: '260 °C', label: 'Max. housse' },
          ],
        },
      ],
    },
    faqSection: {
      label: 'Guide de prescription',
      title: 'Questions techniques fréquentes',
      body: 'Dépliez chaque point ci-dessous pour consulter nos règles de point de rosée, de lutte contre la CUI et de logistique export.',
      items: [
        {
          question: 'Comment l’aérogel hydrophobe limite-t-il la corrosion sous calorifuge (CUI) en cryogénie\u202F?',
          answer:
            'TC-CG10 est traité hydrophobe dans toute sa matrice nanoporeuse (≥99,5 % selon ASTM C1763). Il bloque l’eau liquide tout en restant perméable à la vapeur afin d’éviter toute stagnation d’humidité contre la paroi métallique.',
        },
        {
          question: 'Pourquoi choisir TC-DC12 plutôt qu’une mousse élastomère dans un data center IA\u202F?',
          answer:
            'Les allées de refroidissement liquide laissent très peu de dégagement. TC-DC12 offre la protection anti-condensation pour environ la moitié de l’épaisseur d’un élastomère, avec un classement feu sans halogène A2-s1,d0 et un pare-vapeur alu contrecollé en usine.',
        },
        {
          question: 'Fabriquez-vous les housses TC-CJ20 à partir de nos plans CAO ou isométriques\u202F?',
          answer:
            'Oui. Transmettez vos diamètres DN, classes PN/ANSI ou fichiers STEP/PDF à sales@100thermal.com. Chaque housse est découpée, repérée par repère de ligne et équipée de sangles inox 316L dès 10 pièces.',
        },
        {
          question: 'Quels Incoterms, délais et conditions d’échantillons s’appliquent en Europe\u202F?',
          answer:
            'Les rouleaux aérogel et panneaux VIP sont expédiés en EXW, FOB Qingdao, CIF Rotterdam/Hambourg ou DDP sous 10 à 15 jours ouvrés (MOQ dès 50 m²). Les échantillons A4 sont fournis gratuitement, seul le transport express reste à votre charge.',
        },
      ],
    },
    roi: {
      label: 'Calculateur ROI',
      title: 'Estimez le coefficient U et vos économies d’énergie',
      body: 'Sélectionnez un isolant et son épaisseur pour comparer les déperditions en régime permanent face à une référence de 100 mm de laine minérale (U = 0,40 W/m²K).',
      formTitle: 'Paramètres du projet',
      systemLabel: 'Système d’isolation',
      thicknessLabel: 'Épaisseur posée',
      areaLabel: 'Surface isolée (m²)',
      priceLabel: 'Tarif énergie (€/kWh)',
      hddLabel: 'Zone climatique (Degrés-jours DJU)',
      hddOptions: [
        { value: 1800, label: 'Océanique / Doux (1\u202F800 DJU)' },
        { value: 2800, label: 'Europe centrale / France Nord (2\u202F800 DJU)' },
        { value: 3800, label: 'Zone alpine / Est (3\u202F800 DJU)' },
        { value: 4800, label: 'Nordique (4\u202F800 DJU)' },
      ],
      calcBtn: 'Calculer l’écart thermique →',
      resultTitle: 'Résultats estimatifs',
      baselineText: 'Référence\u202F: 100 mm de laine minérale, U = 0,40 W/m²K',
      annualSavings: 'Économie annuelle estimée',
      annualPenalty: 'Écart énergétique annuel',
      paybackLabel: 'Temps de retour simple',
      paybackUnit: 'ans',
      materialCostLabel: 'Budget matière estimé',
      volumeSaved: 'Volume de paroi gagné',
      volumeAdded: 'Épaisseur supplémentaire',
      underperformTitle: 'À cette faible épaisseur, le U dépasse la référence 100 mm.',
      underperformBody:
        'Les isolants ultra-minces sont souvent retenus pour le gain d’encombrement ou la tenue au point de rosée plutôt qu’à épaisseur réduite face à 100 mm de laine. Augmentez l’épaisseur ou demandez une note de calcul EN ISO 6946.',
      disclaimer:
        '* Estimation indicative en régime permanent hors ponts thermiques, renouvellement d’air et COP froid. Pour une étude dédiée, écrivez à sales@100thermal.com.',
      placeholder: 'Réglez vos paramètres puis cliquez sur Calculer pour afficher le coefficient U et l’économie estimée.',
    },
    rfq: {
      label: 'Demande de devis (RFQ)',
      titleLine1: 'Recevez fiches techniques,',
      titleLine2: 'échantillons et offre CIF / DDP.',
      body: 'Indiquez vos températures de service, contraintes d’épaisseur et quantités. Notre bureau technique vous répond sous 24 heures ouvrées via sales@100thermal.com.',
      steps: ['1 · Contact', '2 · Projet', '3 · Systèmes'],
      step1Title: 'Vos coordonnées professionnelles',
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Claire Laurent',
      nameError: 'Veuillez renseigner votre nom complet.',
      companyLabel: 'Société / Organisme *',
      companyPlaceholder: 'Atelier Thermique Industriel SAS',
      companyError: 'Veuillez renseigner le nom de votre société.',
      emailLabel: 'E-mail professionnel *',
      emailPlaceholder: 'achats@entreprise.fr',
      emailError: 'Veuillez saisir une adresse e-mail professionnelle valide.',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: '+1 (786) 408-2951',
      countryLabel: 'Marché de destination',
      countries: ['France', 'Belgique', 'Suisse', 'Luxembourg', 'Pays-Bas', 'Allemagne', 'Canada (Québec)', 'Autre'],
      nextProject: 'Suivant\u202F: paramètres projet →',
      step2Title: 'Paramètres thermiques du projet',
      projectTypeLabel: 'Domaine d’application',
      projectTypes: [
        'Tuyauteries cryogéniques / GNL',
        'Eau glacée / CDU Data Center',
        'Vapeur industrielle et vannes',
        'Rénovation patrimoniale',
        'Chaîne du froid / Chambres froides',
        'Construction neuve ITE / Plancher',
      ],
      areaLabel: 'Quantité estimée (m² ou pièces)',
      areaPlaceholder: 'ex. 500',
      uvalueLabel: 'Température / U visé',
      uvaluePlaceholder: 'ex. −160 °C ou U ≤ 0,20',
      maxThickLabel: 'Épaisseur maximale disponible',
      maxThickPlaceholder: 'ex. 12 mm ou 25 mm',
      notesLabel: 'Notes techniques et diamètres DN',
      notesPlaceholder: 'Précisez diamètres DN, humidité relative, normes EN/ASTM attendues ou plans…',
      backBtn: '← Retour',
      nextProducts: 'Suivant\u202F: choisir les systèmes →',
      step3Title: 'Systèmes et justificatifs souhaités',
      selectAll: 'Sélectionnez les produits concernés',
      productChoices: [
        'Matelas CryoGel TC-CG10',
        'Matelas Data Center TC-DC12',
        'Housse vanne TC-CJ20',
        'Matelas aérogel TC-AG15',
        'Panneau sous vide VIP-25',
        'Panneau chanvre HF-50',
        'Panneau liège CC-30',
        'PSE graphité SE-031',
        'Dalle XPS plancher MB-20',
      ],
      shippingLabel: 'Incoterms souhaités',
      shippingChoices: ['FOB Qingdao', 'CIF Rotterdam / Hambourg', 'DDP rendu droits acquittés', 'Kit échantillons A4 d’abord'],
      docsLabel: 'Documents requis',
      docChoices: ['Déclaration CE (DoP)', 'Fiches ASTM C1763 / EN 12667', 'Rapport feu EN 13501-1', 'ISO 9001 et FDS'],
      submitBtn: 'Valider la demande ✓',
      successTitle: 'Dossier de demande préparé',
      successIntro: 'Votre cahier des charges est prêt. Pour une prise en charge technique immédiate sous 24 heures ouvrées, contactez directement notre équipe\u202F:',
      successBullets: '· DoP CE et fiches FT/FDS · Calcul point de rosée / U · Devis CIF/DDP · Envoi d’échantillons A4',
      successDirect: 'Service commercial\u202F: sales@100thermal.com · WhatsApp\u202F: +1 (786) 408-2951',
      anotherBtn: '← Préparer une autre demande',
    },
    popover: {
      triggerLabel: 'Devis rapide',
      title: 'Bureau technique direct',
      subtitle: 'Fiches FT/FDS, calcul cryogénique et devis CIF/DDP sous 24 h.',
      emailLabel: 'Écrire à sales@100thermal.com',
      whatsappLabel: 'WhatsApp +1 (786) 408-2951',
      rfqLinkLabel: 'Ouvrir le formulaire RFQ complet →',
      closeLabel: 'Fermer le panneau devis rapide',
    },
    footer: {
      desc: 'Fabricant direct de matelas aérogel hydrophobes, housses cryogéniques pour vannes, panneaux VIP et systèmes ITE destinés aux projets industriels et architecturaux.',
      productsTitle: 'Systèmes clés',
      companyTitle: 'Navigation',
      tradeTitle: 'Logistique export',
      contactTitle: 'Contact direct',
      tradeItems: [
        'MOQ dès 50 m² (10 housses)',
        'FOB Qingdao / CIF Rotterdam',
        'CIF Hambourg / DDP Europe',
        'Fiches EN 12667 et ASTM C1763',
        'Échantillons A4 gratuits',
      ],
      copy: '© 2026 ThermaCore Solutions (100thermal.com). Valeurs conformes aux fiches techniques fabricant.',
      imprintNote: 'Contact commercial\u202F: sales@100thermal.com · WhatsApp\u202F: +1 (786) 408-2951',
    },
    pages: {
      products: {
        headerLabel: 'Gamme technique',
        headerTitle1: 'Neuf systèmes isolants.',
        headerTitle2: 'De la cryogénie au bâtiment.',
        headerLede:
          'Des matelas aérogel cryogéniques hydrophobes (−200 °C) et solutions anti-condensation data center aux panneaux VIP, biosourcés et ITE — MOQ dès 50 m² avec documentation CE/EN.',
        link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'hydrophobe' },
        portfolioLabel: 'Catalogue filtrable',
        portfolioTitle: 'Comparer les systèmes par série',
        portfolioBody: 'Filtrez entre nos gammes Cryogénie et Data Centers, Ultra-Mince, Biosourcée et Économique.',
        sheetsLabel: 'Fiches techniques',
        sheetsTitle: 'Matrice de spécifications détaillées',
        sheetsBody: 'Essais réalisés selon EN 12667, ASTM C1763 et EN 13501-1. Les PDF FT/FDS complets accompagnent chaque offre.',
        cellThickness: 'Épaisseurs',
        cellFire: 'Classement feu',
        cellDensity: 'Masse volumique',
        cellTemp: 'Plage de service',
        cellMoq: 'Quantité min.',
        cellLead: 'Délai usine',
        colProps: 'Propriétés clés',
        colApps: 'Applications types',
        colCerts: 'Normes et conformité',
        quoteBtn: 'Demander FT et devis',
      },
      industries: {
        headerLabel: 'Secteurs industriels',
        headerTitle1: 'Six secteurs.',
        headerTitle2: 'Des réponses thermiques dédiées.',
        headerLede:
          'Conduites GNL cryogéniques, salles d’eau glacée en data center IA, tuyauteries vapeur, façades classées et entrepôts frigorifiques obéissent à des contraintes physiques distinctes.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'data center' },
        recommendedLabel: 'Systèmes préconisés',
        discussBtn: 'Échanger avec un ingénieur →',
        items: [
          {
            slug: 'cryogenic-lng',
            name: 'Cryogénie et tuyauteries GNL',
            headline: 'Protection hydrophobe jusqu’à −200 °C',
            body: 'Les terminaux GNL et réseaux d’azote liquide subissent la corrosion CUI et la fissuration des isolants rigides. CryoGel TC-CG10 s’enroule sans joints de contraction et se complète des housses démontables TC-CJ20 sur vannes.',
        link: { slug: 'cryo-valve-jacket-tc-cj20', anchor: 'vannes' },
            image: '/images/industries/cryogenic-lng-piping.webp',
            imageAlt: 'Conduites cryogéniques GNL calorifugées sur site industriel',
            productSlugs: ['cryogel-hydrophobic-blanket-tc-cg10', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Plage de service', v: '−200 °C à +90 °C' },
              { k: 'Hydrophobie', v: '≥ 99,5 % (ASTM C1763)' },
              { k: 'Classe feu', v: 'EN 13501-1 A2-s1,d0' },
              { k: 'MOQ', v: '50 m² rouleaux / 10 housses' },
            ],
          },
          {
            slug: 'data-center-cooling',
            name: 'Data Centers IA et eau glacée',
            headline: 'Éliminer la condensation en plénums encombrés',
            body: 'Les boucles CDU et collecteurs d’eau glacée (6–12 °C) longent directement les baies serveurs. TC-DC12 aluminium supprime la condensation jusqu’à 85 % HR en 10 à 12 mm avec une sécurité incendie sans halogène A2-s1,d0.',
            image: '/images/industries/datacenter-chilled-water.webp',
            imageAlt: 'Local eau glacée de data center avec calorifugeage aluminium anti-condensation',
            productSlugs: ['datacenter-anticondensation-mat-tc-dc12', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Prescription type', v: 'TC-DC12 en 10–12 mm' },
              { k: 'Pare-vapeur', v: 'WVTR < 0,02 g/m²·24h' },
              { k: 'Tenue humidité', v: 'Jusqu’à 85 % HR' },
              { k: 'Finition', v: 'Bords encapsulés propres' },
            ],
          },
          {
            slug: 'industrial-petrochemical',
            name: 'Industrie et pétrochimie',
            headline: 'Réduire les pertes sur réseaux chauds et vannes',
            body: 'Les lignes vapeur et équipements de procédé perdent une part élevée d’énergie au niveau des brides. L’aérogel TC-AG15 tient 650 °C et les housses TC-CJ20 sécurisent les points de maintenance sans dépose de tôlerie.',
            image: '/images/industries/industrial-refinery-piping.webp',
            imageAlt: 'Conduites industrielles haute température isolées sous tôle aluminium',
            productSlugs: ['aerogel-blanket-tc-ag15', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Temp. max. service', v: '650 °C (TC-AG15)' },
              { k: 'Maintenance vanne', v: 'Dépose < 5 min CND' },
              { k: 'Conductivité', v: 'λ = 0,015 W/(m·K)' },
              { k: 'Normes', v: 'ASTM C592 / EN 14304' },
            ],
          },
          {
            slug: 'historic-restoration',
            name: 'Patrimoine et réhabilitation',
            headline: 'Isoler les murs anciens sans perdre de surface',
            body: 'Lorsque la façade ne peut être modifiée, TC-AG15 (20–25 mm) ou VIP-25 permettent une isolation intérieure mince conforme aux exigences thermiques sans empiéter sur les tableaux.',
            image: '/images/industries/facade-insulation.webp',
            imageAlt: 'Panneaux isolants de façade installés sur un bâtiment en rénovation',
            productSlugs: ['aerogel-blanket-tc-ag15', 'vacuum-insulation-panel-vip-25'],
            specs: [
              { k: 'Épaisseur courante', v: '20–25 mm' },
              { k: 'Conductivité', v: '0,004 – 0,015 W/(m·K)' },
              { k: 'Perméance', v: 'Option aérogel perspirant' },
              { k: 'Conformité', v: 'CE / EN 13167 / EN 17140' },
            ],
          },
          {
            slug: 'cold-chain-logistics',
            name: 'Chaîne du froid et entrepôts',
            headline: 'Enveloppes A1 minces pour stockage négatif',
            body: 'Les panneaux sous vide VIP-25 à cœur incombustible A1 maximisent le volume utile des chambres froides dès 25–30 mm, complétés par le liège expansé CC-30 imputrescible.',
            image: '/images/industries/cold-chain-storage.webp',
            imageAlt: 'Entrepôt frigorifique industriel doté de panneaux isolants haute performance',
            productSlugs: ['vacuum-insulation-panel-vip-25', 'carbonised-cork-board-cc-30'],
            specs: [
              { k: 'Prescription type', v: 'VIP-25 en 25–30 mm' },
              { k: 'Conductivité', v: 'λ = 0,004 W/(m·K)' },
              { k: 'Classe feu', v: 'Cœur A1 EN 13501-1' },
              { k: 'Format', v: 'Fabrication sur calepinage' },
            ],
          },
          {
            slug: 'new-build-sustainable',
            name: 'Construction neuve et biosourcée',
            headline: 'Concilier bilan carbone et maîtrise budgétaire',
            body: 'Associez le chanvre HF-50 et le liège CC-30 pour vos opérations bois/RE2020, ou prescrivez le PSE graphité SE-031 et les dalles XPS MB-20 pour des ensembles collectifs optimisés.',
            image: '/images/products/seps-graphite-eps-se-031.webp',
            imageAlt: 'Panneaux de polystyrène graphité gris SE-031 prêts pour pose ITE',
            productSlugs: ['hemp-fiber-board-hf-50', 'carbonised-cork-board-cc-30', 'seps-graphite-eps-se-031', 'ufh-mushroom-board-mb-20'],
            specs: [
              { k: 'Biosourcé λ', v: '0,038 – 0,040 W/(m·K)' },
              { k: 'PSE graphité λ', v: '0,031 W/(m·K)' },
              { k: 'Compression XPS', v: '≥ 300 kPa' },
              { k: 'Expédition', v: 'Conteneurs consolidés' },
            ],
          },
        ],
      },
      solutions: {
        headerLabel: 'Solutions et calcul ROI',
        headerTitle1: 'Études thermiques.',
        headerTitle2: 'Calculs transparents.',
        headerLede:
          'Consultez nos cas d’ingénierie en cryogénie, data centers et réhabilitation, puis modélisez votre propre paroi dans notre calculateur ROI.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'data centers' },
      },
      about: {
        headerLabel: 'À propos de ThermaCore',
        headerTitle1: 'Isolation directe usine.',
        headerTitle2: 'Conçue pour les normes UE.',
        headerLede:
          'ThermaCore Solutions (100thermal.com) fournit matelas aérogel hydrophobes, housses cryogéniques, panneaux VIP, isolants biosourcés et systèmes ITE aux maîtres d’œuvre et industriels.',
        link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'matelas' },
        whatLabel: 'Notre approche',
        whatTitle: 'Des spécifications étayées par des rapports d’essais.',
        whatBody:
          'Nous privilégions la physique thermique mesurable\u202F: aérogel hydrophobe contre la CUI et la condensation en data center, panneaux VIP, matériaux biosourcés et ensembles ITE complets avec accompagnement technique.',
        whatBodyLink: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aérogel' },
        capabilities: [
          {
            icon: '❄️',
            title: 'Expertise cryogénie et condensation',
            body: 'Formulations aérogel hydrophobes dédiées (TC-CG10 / TC-DC12) pour tuyauteries froides et locaux techniques humides.',
          },
          {
            icon: '📐',
            title: 'Dimensionnement et plans CAO',
            body: 'Communiquez vos DN, températures et hygrométrie\u202F: nous proposons l’épaisseur adaptée et les patrons de housses sur mesure.',
          },
          {
            icon: '📋',
            title: 'Dossiers de conformité complets',
            body: 'DoP CE, données EN 12667 / ASTM C1763, classements feu EN 13501-1 et FDS remis avec chaque offre.',
          },
          {
            icon: '📦',
            title: 'MOQ adaptés aux lots pilotes',
            body: 'Commandez dès 50 m² de matelas aérogel ou 10 housses de vannes pour vos essais sur site.',
          },
          {
            icon: '🚢',
            title: 'Logistique CIF et DDP Europe',
            body: 'Fret maritime vers Rotterdam et Hambourg, express aérien pour les housses urgentes ou livraison DDP dédouanée.',
          },
          {
            icon: '🧪',
            title: 'Validation sur échantillons A4',
            body: 'Contrôlez l’hydrophobie, le complexe alu et la densité avant de lancer la fabrication en série.',
          },
        ],
        timelineLabel: 'Évolution de la gamme',
        timelineTitle: 'Développée autour des contraintes terrain.',
        timelineBody: 'Chaque famille de produits a été ajoutée pour répondre à des encombrements plus réduits et des exigences feu plus strictes.',
        milestones: [
          {
            year: 'Étape 1',
            title: 'PSE, PSE graphité SEPS et planchers chauffants',
            body: 'Mise en place de lignes EN 13163 et EN 13164 pour kits complets d’ITE et dalles XPS haute charge.',
          },
          {
            year: 'Étape 2',
            title: 'Matelas aérogel et panneaux sous vide VIP',
            body: 'Lancement des isolants ultra-minces aérogel (0,015 W/m·K) et VIP-25 (0,004 W/m·K) pour la réhabilitation et l’industrie.',
          },
          {
            year: 'Étape 3',
            title: 'Gamme biosourcée chanvre et liège expansé',
            body: 'Intégration d’isolants sans COV conformes REACH pour constructions bois et projets bas carbone.',
          },
          {
            year: 'Étape 4',
            title: 'Série cryogénique hydrophobe et Data Centers IA',
            body: 'Lancement de TC-CG10 (−200 °C GNL/CUI), du matelas anti-condensation TC-DC12 et des housses PTFE TC-CJ20.',
          },
        ],
        termsLabel: 'Conditions commerciales',
        termsTitle: 'Des Incoterms précis sur chaque devis.',
        termsBody: 'Chaque offre détaille prix unitaires, colisage et conditions de livraison sans frais cachés.',
        terms: [
          { k: 'EXW / FOB Qingdao', v: 'Départ usine ou mise à bord dédouanée au port de Qingdao' },
          { k: 'CIF Rotterdam', v: 'Fret maritime et assurance vers la plateforme Benelux / Nord Europe' },
          { k: 'CIF Hambourg', v: 'Desserte maritime directe pour l’Europe centrale et l’Est de la France' },
          { k: 'DDP rendu chantier', v: 'Livraison droits acquittés jusqu’à votre entrepôt ou chantier' },
          { k: 'Express aérien (Housses)', v: 'Expédition rapide des housses TC-CJ20 et kits d’échantillons A4' },
          { k: 'Conteneur multi-références', v: 'Panachage aérogel, VIP et accessoires dans un seul envoi' },
        ],
        ctaBtn: 'Consulter les 9 systèmes thermiques →',
      },
      contact: {
        headerLabel: 'Bureau technique direct',
        headerTitle1: 'Catalogue, fiches techniques',
        headerTitle2: 'et échantillons sous 24 h.',
        headerLede:
          'Contactez directement notre équipe export par e-mail ou WhatsApp, ou complétez le formulaire RFQ en 3 étapes pour recevoir une offre CIF/DDP — matelas aérogel, panneaux VIP ou housses cryogéniques pour vannes.',
        link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'matelas aérogel' },
        channels: [
          {
            icon: '✉️',
            label: 'Ventes techniques et RFQ',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com',
            note: 'Devis, FT/FDS, plans CAO de housses de vannes',
          },
          {
            icon: '💬',
            label: 'WhatsApp / Ligne directe',
            value: '+1 (786) 408-2951',
            href: 'https://wa.me/17864082951',
            note: 'Échanges techniques rapides et suivi logistique',
          },
          {
            icon: '📐',
            label: 'Dimensionnement thermique',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com?subject=Dimensionnement%20thermique',
            note: 'Épaisseur point de rosée et calcul U',
          },
          {
            icon: '🚢',
            label: 'Logistique UE / Export',
            value: 'CIF Rotterdam · Hambourg · DDP',
            note: 'MOQ dès 50 m² · Échantillons A4 gratuits',
          },
        ],
        promises: [
          { icon: '🔁', title: 'MOQ pilote accessible', body: 'Démarrez dès 50 m² de matelas aérogel ou 10 housses sur mesure.', link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'matelas aérogel' } },
          { icon: '⚡', title: 'Réponse sous 24 heures', body: 'Chaque demande technique reçoit une réponse sous un jour ouvré.' },
          { icon: '📄', title: 'Conformité incluse', body: 'DoP CE, fiches EN 12667 / ASTM C1763 et synthèses feu joints au devis.' },
          { icon: '🎁', title: 'Échantillons A4 offerts', body: 'Vérifiez l’hydrophobie et la finition sur pièce (port à votre charge).' },
        ],
        imprintTitle: 'Identification fournisseur et contact',
        imprintBody:
          'ThermaCore Solutions (https://100thermal.com) — Service commercial et conformité\u202F: sales@100thermal.com | Téléphone / WhatsApp\u202F: +1 (786) 408-2951. Offres réservées aux professionnels (B2B) selon Incoterms 2020.',
      },
    },
  },

  nl: {
    nav: {
      products: 'Producten',
      industries: 'Sectoren',
      solutions: 'Oplossingen & ROI',
      about: 'Over ons',
      contact: 'Contact',
      cta: 'Catalogus aanvragen',
      menuLabel: 'Navigatiemenu openen',
      langLabel: 'Taalselectie',
    },
    hero: {
      badge: 'CE-gemarkeerd · ISO 9001 · Hydrofobe cryogene & gebouwisolatie',
      line1: 'Technische',
      phrases: [
        'Cryogene Aerogelsystemen',
        'Datacenter Anticondensmatten',
        'Ultradunne VIP-Panelen',
        'Hogetemperatuur-Dekens',
        'Biobased Gevelisolatie',
      ],
      sub: 'Direct leverbare hydrofobe silica-aerogeldekens voor cryogene LNG-leidingen en gekoeld-waternetten in datacenters, plus vacuümisolatiepanelen, biobased platen en ETICS-systemen met volledige CE/EN-documentatie.',
        link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogel' },
      primaryCta: 'Vraag catalogus aan',
      secondaryCta: 'Bekijk alle 9 systemen →',
      imageAlt:
        'Met aluminium beklede industriële cryogene en procesleidingen met hoogwaardige thermische isolatie',
      caption: 'Cryogene LNG- & datacenter gekoeld-waterisolatie · λ tot 0,004–0,015 W/(m·K)',
    },
    ticker: [
      { strong: 'CryoGel TC-CG10', rest: 'Hydrofobe −200 °C LNG-deken' },
      { strong: 'TC-DC12 Mat', rest: 'Datacenter anticondens (85% RV)' },
      { strong: 'TC-CJ20 Matras', rest: 'Demontabele afsluiterisolatie' },
      { strong: 'VIP 0,004 W/(m·K)', rest: 'EN 17140 vacuümisolatiepaneel' },
      { strong: 'CE / EN 13501-1', rest: 'Brandklassen A1 / A2-s1,d0' },
      { strong: 'MOQ vanaf 50 m²', rest: 'Pilot- en containerlevering' },
      { strong: 'CIF Rotterdam / Hamburg', rest: 'DDP-levering beschikbaar' },
    ],
    stats: [
      { value: '0,015', label: 'Aerogel λ-waarde [W/(m·K)]' },
      { value: '−200 °C', label: 'Min. cryogene bedrijfstemperatuur' },
      { value: '50 m²', count: 50, suffix: ' m²', label: 'Minimale afname (MOQ)' },
      { value: '24 u', count: 24, suffix: ' u', label: 'Reactietijd engineeringdesk' },
    ],
    painSection: {
      label: 'Keuze per uitdaging',
      title: 'Welke thermische uitdaging los je op?',
      body: 'Elke productlijn is afgestemd op een concrete warmtedoorgangs-, condensatie- of diktebeperking — van −200 °C LNG-leidingbruggen tot slanke monumentale gevels.',
        link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'LNG' },
      items: [
        {
          icon: '❄️',
          iconClass: 'tech',
          label: 'Cryogeen & Datacenters',
          labelClass: '',
          title: 'LNG-ijsvorming, CUI-corrosie of zwetende koudwaterleidingen?',
          body: 'Hydrofobe aerogeldekens (TC-CG10 / TC-DC12) en demontabele afsluitermatrassen voorkomen condens tot 85% RV en isoleren tot −200 °C in slechts 10–20 mm.',
          cta: 'Bekijk Cryogeen & DC-serie →',
          linkColor: '#06B6D4',
          href: '/products#cryogel-hydrophobic-blanket-tc-cg10',
        },
        {
          icon: '🔬',
          iconClass: 'eco',
          label: 'Ultradun & Biobased',
          labelClass: 'label-eco',
          title: 'Beperkte inbouwruimte of lage MPG-doelstelling?',
          body: 'Vacuümpanelen (λ = 0,004) en aerogel behouden nuttige vloeroppervlakte, terwijl hennepvezel en geëxpandeerde kurk een dampopen, VOS-vrije schil leveren.',
          cta: 'Vergelijk VIP, hennep & kurk →',
          linkColor: 'var(--c-eco)',
          href: '/products#vacuum-insulation-panel-vip-25',
        },
        {
          icon: '⚡',
          iconClass: 'cost',
          label: 'Rendementssystemen',
          labelClass: '',
          title: 'Grootschalige buitengevelisolatie of vloerverwarming?',
          body: 'SEPS grafiet-EPS bespaart circa 20% dikte tegenover wit EPS, gecombineerd met drukvaste XPS-vloerverwarmingsplaten en toebehoren in één zending.',
          cta: 'Bekijk SEPS & vloerverwarming →',
          linkColor: 'var(--c-warm)',
          href: '/products#seps-graphite-eps-se-031',
        },
      ],
    },
    techCompare: {
      label: 'Prestatiecijfers',
      title: 'Warmtegeleiding direct naast elkaar vergeleken.',
      body: 'Een lagere λ-waarde betekent direct minder isolatiedikte. Bij krappe leidingbruggen, verhoogde datacentervloeren en monumenten voorkom je dure constructieve aanpassingen.',
      link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'datacentervloeren' },
      colProduct: 'Isolatiesysteem',
      colLambda: 'λ-waarde [W/(m·K)]',
      colThickness: 'Equiv. dikte*',
      colFire: 'Brandklasse',
      colCategory: 'Serie',
      footnote:
        '* Indicatieve dikte voor R = 2,5 m²K/W bij 20 °C gemiddelde temperatuur volgens fabrieks-TDS conform EN 12667.',
    },
    productsSection: {
      label: 'Productassortiment',
      titleLine1: 'Negen technische systemen.',
      titleLine2: 'Direct gedocumenteerd af fabriek.',
      body: 'Filter eenvoudig op toepassingsgroep. Elke SKU wordt geleverd met EN 12667 / ASTM-testgegevens, SDS en CE-documentatie.',
      moqLabel: 'MOQ',
      leadLabel: 'Levertijd',
      fireLabel: 'Brandklasse',
      cta: 'Specificaties & offerte aanvragen',
      filterAll: 'Alle systemen (9)',
      filterCryo: 'Cryogeen & DC (3)',
      filterUltra: 'Ultradun (2)',
      filterEco: 'Biobased (2)',
      filterEconomy: 'Rendement (2)',
    },
    applicationsSection: {
      label: 'Toepassingsscenario’s',
      titleLine1: 'Afgestemd op echte bouwfysica,',
      titleLine2: 'niet op algemene beloften.',
      tablistLabel: 'Technische toepassingsscenario’s',
      showingPrefix: 'Geselecteerd scenario',
      items: [
        {
          tab: 'Cryogene LNG-leidingen',
          label: 'Cryogeen & LNG-leidingwerk',
          title: 'Slanke hydrofobe bescherming tot −200 °C zonder CUI.',
          body: 'Stijve schalen van cellulair glas zijn gevoelig voor krimpvoegen en scheuren bij temperatuurcycli. CryoGel TC-CG10 wikkelt leidingen en bochten in 10–20 mm, weert vloeibaar water en blijft dampopen tegen corrosie onder isolatie.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Geïsoleerde cryogene LNG-leidingen in een industriële installatie',
          specs: [
            { k: 'Aanbevolen systemen', v: 'TC-CG10 + TC-CJ20 Matras' },
            { k: 'Inzetbereik', v: '−200 °C tot +90 °C' },
            { k: 'Hydrofobiciteit', v: '≥ 99,5% (ASTM C1763)' },
            { k: 'Brandklasse', v: 'EN 13501-1 A2-s1,d0' },
          ],
        },
        {
          tab: 'AI-datacenterkoeling',
          label: 'Datacenter anticondensatie',
          title: 'Geen condensvorming boven serverracks met hoge dichtheid.',
          body: 'Liquid-cooling CDU-verdelers en 6–12 °C gekoeld-waterleidingen lopen door krappe vloeren en plafondgoten waar druppels uitval veroorzaken. Aluminium-gecacheerde TC-DC12 voorkomt condens tot 85% RV in 10–12 mm.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Met aluminium bekleed gekoeld-waterleidingnet in een technische ruimte van een datacenter',
          specs: [
            { k: 'Aanbevolen product', v: 'TC-DC12 Alufolie Mat' },
            { k: 'Dauwpuntbescherming', v: 'Tot 85% RV bij 10–12 mm' },
            { k: 'Dampremmer', v: 'WVTR < 0,02 g/m²·24u' },
            { k: 'Rook / Halogeen', v: 'Halogeenvrij rookarm A2' },
          ],
        },
        {
          tab: 'Industriële procesleidingen',
          label: 'Petrochemie & stadsverwarming',
          title: 'Hoge temperatuurbestendigheid tot 650 °C.',
          body: 'Stoomleidingen en raffinaderijkoppelingen verliezen veel warmte bij ongeïsoleerde afsluiters en flenzen. Combineer TC-AG15-dekens met herbruikbare TC-CJ20-matrassen voor snelle inspectietoegang.',
          image: '/images/industries/industrial-refinery-piping.webp',
          imageAlt: 'Met aluminium beplating geïsoleerde procesleidingen op een industrieterrein',
          specs: [
            { k: 'Aanbevolen systemen', v: 'TC-AG15 + TC-CJ20' },
            { k: 'Max. temperatuur', v: '650 °C (TC-AG15)' },
            { k: 'Leveringsvorm', v: 'Flexibele rol & matras' },
            { k: 'Normen', v: 'ASTM C592 / EN 14304' },
          ],
        },
        {
          tab: 'Monumenten & ETICS',
          label: 'Gevel- en binnenisolatie',
          title: 'Hoge Rc-waarden bij minimale opbouwdikte.',
          body: 'Bij monumentale gevels is buitengevelisolatie vaak uitgesloten. Met 20–25 mm TC-AG15 of VIP-25 bereik je sterke isolatiewaarden aan de binnenzijde, terwijl SE-031 ideaal is voor kosteneffectieve nieuwbouw-ETICS.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Buitengevelisolatieplaten gemonteerd op een Europese gebouwgevel',
          specs: [
            { k: 'Aanbevolen systemen', v: 'TC-AG15 / VIP-25 / SE-031' },
            { k: 'Typische dikte', v: '20–25 mm (Aerogel/VIP)' },
            { k: 'Biobased optie', v: 'HF-50 Hennep / CC-30 Kurk' },
            { k: 'Conformiteit', v: 'CE / EN 13163 / EN 17140' },
          ],
        },
        {
          tab: 'Koelketen & opslag',
          label: 'Koel- en vrieshuizen',
          title: 'Meer palletvolume binnen −25 °C koelcellen.',
          body: 'Waar elke centimeter wanddikte telt, leveren VIP-25 vacuümpanelen met onbrandbare A1-kern hoge isolatiewaarden in slechts 25–30 mm, aangevuld met vochtbestendige kurkplaten CC-30.',
          image: '/images/industries/cold-chain-storage.webp',
          imageAlt: 'Interieur van een geïsoleerd industrieel koel- en vriesmagazijn',
          specs: [
            { k: 'Aanbevolen systemen', v: 'VIP-25 + CC-30 Kurk' },
            { k: 'Warmtegeleiding', v: 'λ = 0,004 W/(m·K)' },
            { k: 'Brandklasse', v: 'EN 13501-1 A1-kern' },
            { k: 'MOQ', v: 'Vanaf 100 m²' },
          ],
        },
      ],
    },
    certsSection: {
      label: 'Normering & documentatie',
      titleLine1: 'Alle testdocumenten gereed',
      titleLine2: 'voor Europese bestekken.',
      body: 'Elke levering wordt geleverd met CE-prestatieverklaring (DoP), EN 12667-meetgegevens, brandclassificatie en veiligheidsinformatiebladen.',
      ctaPrefix: 'Heb je een specifiek EN- of ASTM-testrapport nodig voor je bestek?',
      ctaLink: 'Vraag het complete dossier aan →',
      items: [
        { badge: 'CE', name: 'CE-markering', desc: 'EU-prestatieverklaring (DoP)' },
        { badge: 'ASTM', name: 'ASTM C1763', desc: 'Hydrofobe aerogeldeken' },
        { badge: 'EN', name: 'EN 13501-1', desc: 'Brandklasse A1 / A2-s1,d0 / B1', tone: 'danger' },
        { badge: 'ISO', name: 'ISO 9001', desc: 'Kwaliteitsmanagementsysteem' },
        { badge: 'REACH', name: 'REACH', desc: 'EU-stoffenconformiteit', tone: 'eco' },
        { badge: 'RoHS', name: 'RoHS 3', desc: 'Halogeenvrij / stoffenkeuring', tone: 'warm' },
      ],
    },
    casesSection: {
      label: 'Technische referentiescenario’s',
      title: 'Berekende isolatieprestaties in vier sectoren.',
      body: 'Representatieve engineering-uitwerkingen op basis van EN ISO 6946 en dauwpuntberekeningen om je materiaalkeuze te onderbouwen.',
      link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'dauwpuntberekeningen' },
      items: [
        {
          tag: 'Cryogeen leidingwerk · LNG & vloeibare N₂',
          title: '20 mm hydrofobe CryoGel TC-CG10 vervangt 75 mm cellulair glas op krappe leidingbrug',
          body: 'Op een DN150-cryogene leiding bij −160 °C met slechts 35 mm vrije ruimte houdt tweelaagse TC-CG10 (2 × 10 mm met verspringende naden) de buitentemperatuur boven het dauwpunt zonder de leidingsteunen te verplaatsen.',
          image: '/images/industries/cryogenic-lng-piping.webp',
          imageAlt: 'Geïsoleerde cryogene leidingbrug beschermd met hydrofobe aerogeldeken',
          metrics: [
            { value: '20 mm', label: 'Isolatiedikte' },
            { value: '−160 °C', label: 'Mediumtemp.' },
            { value: '≥99,5%', label: 'Hydrofobie' },
          ],
        },
        {
          tag: 'AI-datacenter · Gekoeld water & CDU',
          title: '12 mm alufolie TC-DC12 voorkomt condens op 7 °C koudwaterleidingen bij 80% RV',
          body: 'In een technische ruimte (26 °C omgeving, 80% RV, dauwpunt 22,3 °C) houdt 12 mm TC-DC12 de buitenzijde op DN100-collectoren boven 23,8 °C — 50% compacter dan 25 mm elastomeerschuim met rookarme A2-s1,d0-klasse.',
          image: '/images/industries/datacenter-chilled-water.webp',
          imageAlt: 'Gekoeld-waterleidingen in datacenter voorzien van aluminium aerogelmat',
          metrics: [
            { value: '12 mm', label: 'Slank profiel' },
            { value: '85% RV', label: 'Condensgrens' },
            { value: 'A2-s1,d0', label: 'Rookarm' },
          ],
        },
        {
          tag: 'Monumenten · Bestaande gevels',
          title: '22 mm aerogel TC-AG15 verbetert de U-waarde zonder het gevelbeeld te wijzigen',
          body: 'Waar welstand of monumentenzorg buitenisolatie uitsluit, verlaagt 22 mm dampopen aerogel met minerale kalkpleister de U-waarde van 1,45 naar circa 0,48 W/m²K (0,25 W/m²K bij 40 mm) met behoud van binnenruimte.',
          image: '/images/industries/facade-insulation.webp',
          imageAlt: 'Thermische gevelisolatie bij een Europese bouwrenovatie',
          metrics: [
            { value: '22 mm', label: 'Totale dikte' },
            { value: '0,015', label: 'λ W/(m·K)' },
            { k: '', value: 'EN 13167', label: 'Testnorm' } as { value: string; label: string },
          ],
        },
        {
          tag: 'Industriële stoom & afsluiters · Onderhoud',
          title: 'Herbruikbare TC-CJ20 afsluitermatrassen beperken warmteverlies en NDO-stilstand',
          body: 'Ongeïsoleerde DN100–DN250 stoomafsluiters op 220 °C veroorzaken hoog energieverlies en aanraakgevaar. Maatwerk PTFE-matrassen TC-CJ20 verlagen de aanraaktemperatuur onder 50 °C en zijn binnen vijf minuten te demonteren.',
          image: '/images/products/cryo-valve-jacket-tc-cj20.webp',
          imageAlt: 'Demontabele PTFE-aerogel isolatiematras aangebracht op een industriële afsluiter',
          metrics: [
            { value: '< 50 °C', label: 'Aanraaktemp.' },
            { value: '< 5 min', label: 'NDO-demontage' },
            { value: '260 °C', label: 'Max. matras' },
          ],
        },
      ],
    },
    faqSection: {
      label: 'Selectiegids voor engineers',
      title: 'Veelgestelde technische vragen',
      body: 'Klap elk onderwerp uit voor richtlijnen rond dauwpuntdikte, CUI-preventie, documentatie en leveringsvoorwaarden.',
      items: [
        {
          question: 'Hoe voorkomt hydrofobe aerogel corrosie onder isolatie (CUI) op cryogene leidingen?',
          answer:
            'TC-CG10 is door de gehele nanoporeuze silicamatrix hydrofoob gemaakt (≥99,5% waterafstoting volgens ASTM C1763). Vloeibaar water dringt niet binnen, terwijl waterdamp naar buiten kan ontsnappen in plaats van tegen de leidingwand te blijven hangen.',
        },
        {
          question: 'Waarom kies je TC-DC12 in plaats van elastomeerschuim in AI-datacenters?',
          answer:
            'In drukke koelleidinggoten en verhoogde vloeren bespaart TC-DC12 circa de helft van de isolatiedikte vergeleken met elastomeer, voldoet aan halogeenvrije A2-s1,d0-brandveiligheid en heeft een fabrieksmatig gelamineerde alu-dampremmer.',
        },
        {
          question: 'Maken jullie demontabele TC-CJ20 afsluitermatrassen op basis van onze CAD-tekeningen?',
          answer:
            'Ja. Stuur je DN-maten, drukklasse (PN/ANSI) of STEP/PDF-tekeningen naar sales@100thermal.com. We snijden, labelen en leveren elk matras met 316L RVS-banden al vanaf 10 stuks.',
        },
        {
          question: 'Welke Incoterms, levertijden en monstervoorwaarden gelden voor Nederland en België?',
          answer:
            'Standaard aerogeldekens en VIP-panelen leveren we EXW, FOB Qingdao, CIF Rotterdam of volledig ingeklaard DDP binnen 10–15 werkdagen (MOQ vanaf 50 m²). A4-monsters zijn gratis; je betaalt alleen de koerierskosten.',
        },
      ],
    },
    roi: {
      label: 'ROI-calculator',
      title: 'Bereken direct de U-waarde en jaarlijkse energiebesparing',
      body: 'Kies een isolatiesysteem en dikte om het stationaire warmteverlies te vergelijken met 100 mm minerale wol als referentie (U = 0,40 W/m²K).',
      formTitle: 'Projectparameters',
      systemLabel: 'Isolatiesysteem',
      thicknessLabel: 'Isolatiedikte',
      areaLabel: 'Oppervlakte (m²)',
      priceLabel: 'Energietarief (€/kWh)',
      hddLabel: 'Klimaatzone (Graaddagen)',
      hddOptions: [
        { value: 1800, label: 'Zacht / Kustklimaat (1.800 graaddagen)' },
        { value: 2800, label: 'Benelux / Centraal-Europa (2.800 graaddagen)' },
        { value: 3800, label: 'Noord-Europa / Alpen (3.800 graaddagen)' },
        { value: 4800, label: 'Scandinavië (4.800 graaddagen)' },
      ],
      calcBtn: 'Bereken thermisch verschil →',
      resultTitle: 'Berekende indicatie',
      baselineText: 'Referentie: 100 mm minerale wol, U = 0,40 W/m²K',
      annualSavings: 'Gesch. jaarlijkse besparing',
      annualPenalty: 'Jaarlijks energieverschil',
      paybackLabel: 'Eenvoudige terugverdientijd',
      paybackUnit: 'jaar',
      materialCostLabel: 'Gesch. materiaalbudget',
      volumeSaved: 'Bespaard wandvolume',
      volumeAdded: 'Extra benodigde dikte',
      underperformTitle: 'Bij deze dunne opbouw ligt de U-waarde boven 100 mm minerale wol.',
      underperformBody:
        'Ultradunne aerogel en VIP worden vaak gekozen vanwege krappe inbouwruimte of condensbeheersing, niet als dikte-gelijke vervanger van minerale wol. Verhoog de dikte of vraag een EN ISO 6946-berekening aan.',
      disclaimer:
        '* Indicatieve berekening op basis van graaddagen, exclusief koudebruggen, infiltratie en koelmachine-COP. Vraag een projectberekening aan via sales@100thermal.com.',
      placeholder: 'Stel je parameters in en klik op Bereken om de U-waarde, besparing en ruimtewinst te zien.',
    },
    rfq: {
      label: 'Directe offerteaanvraag (RFQ)',
      titleLine1: 'Vraag datablad, monsters',
      titleLine2: 'en CIF Rotterdam / DDP-offerte aan.',
      body: 'Deel je bedrijfstemperatuur, vrije ruimte en geschat volume. Onze engineers reageren binnen 24 werkuren via sales@100thermal.com.',
      steps: ['1 · Contact', '2 · Project', '3 · Systemen'],
      step1Title: 'Je contactgegevens',
      nameLabel: 'Volledige naam *',
      namePlaceholder: 'Jeroen van Dijk',
      nameError: 'Vul je volledige naam in.',
      companyLabel: 'Bedrijf / Organisatie *',
      companyPlaceholder: 'Delta Cryo Isolatie B.V.',
      companyError: 'Vul je bedrijfsnaam in.',
      emailLabel: 'Zakelijk e-mailadres *',
      emailPlaceholder: 'inkoop@organisatie.nl',
      emailError: 'Vul een geldig zakelijk e-mailadres in.',
      phoneLabel: 'Telefoon / WhatsApp',
      phonePlaceholder: '+1 (786) 408-2951',
      countryLabel: 'Bestemmingsland',
      countries: ['Nederland', 'België', 'Duitsland', 'Frankrijk', 'Verenigd Koninkrijk', 'Overig EU'],
      nextProject: 'Volgende: projectparameters →',
      step2Title: 'Thermische projectparameters',
      projectTypeLabel: 'Toepassingsgebied',
      projectTypes: [
        'Cryogene LNG- / gasleidingen',
        'Datacenter gekoeld water / CDU',
        'Industriële stoom & afsluiters',
        'Monument- / binnenrenovatie',
        'Koelketen & vriescellen',
        'Nieuwbouw ETICS / vloerverwarming',
      ],
      areaLabel: 'Geschatte hoeveelheid (m² of stuks)',
      areaPlaceholder: 'bijv. 500',
      uvalueLabel: 'Bedrijfstemperatuur / doel-U',
      uvaluePlaceholder: 'bijv. −160 °C of U ≤ 0,20',
      maxThickLabel: 'Max. beschikbare dikte',
      maxThickPlaceholder: 'bijv. 12 mm of 25 mm',
      notesLabel: 'Technische toelichting & DN-maten',
      notesPlaceholder: 'Vermeld leidingdiameters (DN), relatieve luchtvochtigheid, gewenste EN/ASTM-normen of tekeningen…',
      backBtn: '← Terug',
      nextProducts: 'Volgende: systemen kiezen →',
      step3Title: 'Gewenste systemen & documenten',
      selectAll: 'Vink de relevante producten aan',
      productChoices: [
        'CryoGel Deken TC-CG10',
        'Datacenter Mat TC-DC12',
        'Afsluitermatras TC-CJ20',
        'Aerogeldeken TC-AG15',
        'Vacuümpaneel VIP-25',
        'Hennepvezelplaat HF-50',
        'Kurkplaat CC-30',
        'SEPS Grafiet-EPS SE-031',
        'Vloerverwarming XPS MB-20',
      ],
      shippingLabel: 'Gewenste leveringscondities',
      shippingChoices: ['FOB Qingdao', 'CIF Rotterdam / Hamburg', 'DDP franco op locatie', 'Eerst gratis A4-monsterpakket'],
      docsLabel: 'Benodigde documentatie',
      docChoices: ['CE-prestatieverklaring (DoP)', 'ASTM C1763 / EN 12667 TDS', 'EN 13501-1 brandrapport', 'ISO 9001 & SDS'],
      submitBtn: 'Offerteaanvraag klaarmaken ✓',
      successTitle: 'Aanvraagoverzicht gereed',
      successIntro: 'Je specificatie is samengesteld. Voor een directe technische reactie binnen 24 werkuren kun je ons ook rechtstreeks bereiken:',
      successBullets: '· CE DoP & TDS/SDS · Dauwpunt- / U-waarde-advies · CIF Rotterdam / DDP-prijs · Gratis A4-monsters',
      successDirect: 'Directe verkoopdesk: sales@100thermal.com · WhatsApp: +1 (786) 408-2951',
      anotherBtn: '← Nieuwe aanvraag invullen',
    },
    popover: {
      triggerLabel: 'Snelle offerte',
      title: 'Directe Engineeringdesk',
      subtitle: 'TDS/SDS-bladen, dauwpuntadvies en CIF/DDP-prijzen binnen 24 uur.',
      emailLabel: 'Mail sales@100thermal.com',
      whatsappLabel: 'WhatsApp +1 (786) 408-2951',
      rfqLinkLabel: 'Open het 3-stappen offerteformulier →',
      closeLabel: 'Sluit snelle offertepaneel',
    },
    footer: {
      desc: 'Directe fabrikant van hydrofobe aerogeldekens, cryogene afsluitermatrassen, VIP-panelen en ETICS-isolatiesystemen voor industriële en utiliteitsprojecten.',
      productsTitle: 'Kernsystemen',
      companyTitle: 'Navigatie',
      tradeTitle: 'Logistiek & handel',
      contactTitle: 'Direct contact',
      tradeItems: [
        'MOQ vanaf 50 m² (10 matrassen)',
        'FOB Qingdao / CIF Rotterdam',
        'CIF Hamburg / DDP Benelux',
        'EN 12667 & ASTM C1763 TDS',
        'Gratis A4-productmonsters',
      ],
      copy: '© 2026 ThermaCore Solutions (100thermal.com). Alle waarden conform fabrieks-TDS.',
      imprintNote: 'Direct contact (B2B): sales@100thermal.com · WhatsApp: +1 (786) 408-2951',
    },
    pages: {
      products: {
        headerLabel: 'Technisch assortiment',
        headerTitle1: 'Negen isolatiesystemen.',
        headerTitle2: 'Van cryogeen tot gevel.',
        headerLede:
          'Van hydrofobe cryogene aerogeldekens (−200 °C) en anticondensmatten voor datacenters tot VIP-panelen, biobased platen en ETICS — vanaf 50 m² MOQ met CE/EN-documentatie.',
        link: { slug: 'vacuum-insulation-panel-vip-25', anchor: 'VIP' },
        portfolioLabel: 'Filterbare catalogus',
        portfolioTitle: 'Vergelijk systemen per serie',
        portfolioBody: 'Filter direct tussen Cryogeen & Datacenters, Ultradun, Biobased en Rendementssystemen.',
        sheetsLabel: 'Technische databladen',
        sheetsTitle: 'Uitgebreide specificatiematrix',
        sheetsBody: 'Getest conform EN 12667, ASTM C1763 en EN 13501-1. Volledige TDS/SDS-bestanden sturen we mee met elke offerte.',
        cellThickness: 'Diktebereik',
        cellFire: 'Brandklasse',
        cellDensity: 'Dichtheid',
        cellTemp: 'Temperatuurbereik',
        cellMoq: 'MOQ',
        cellLead: 'Levertijd',
        colProps: 'Belangrijkste eigenschappen',
        colApps: 'Typische toepassingen',
        colCerts: 'Normen & certificering',
        quoteBtn: 'Vraag TDS & offerte aan',
      },
      industries: {
        headerLabel: 'Industriesectoren',
        headerTitle1: 'Zes sectoren.',
        headerTitle2: 'Gerichte thermische oplossingen.',
        headerLede:
          'Cryogene LNG-leidingen, gekoeld water in AI-datacenters, petrochemische stoomleidingen, monumentale panden en koelhuizen vragen elk om een eigen isolatieopbouw.',
        link: { slug: 'cryogel-hydrophobic-blanket-tc-cg10', anchor: 'LNG' },
        recommendedLabel: 'Aanbevolen systemen',
        discussBtn: 'Bespreek je project met een engineer →',
        items: [
          {
            slug: 'cryogenic-lng',
            name: 'Cryogeen & LNG-leidingwerk',
            headline: 'Hydrofobe koude-isolatie tot −200 °C',
            body: 'LNG-terminals en stikstofleidingen lopen risico op CUI-corrosie en scheurvorming bij afkoelcycli. Hydrofobe CryoGel TC-CG10 wikkelt strak zonder krimpvoegen en combineert naadloos met demontabele TC-CJ20 afsluitermatrassen.',
        link: { slug: 'cryo-valve-jacket-tc-cj20', anchor: 'afsluiter' },
            image: '/images/industries/cryogenic-lng-piping.webp',
            imageAlt: 'Geïsoleerde cryogene LNG-leidingen op een industriële terminal',
            productSlugs: ['cryogel-hydrophobic-blanket-tc-cg10', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Temperatuurbereik', v: '−200 °C tot +90 °C' },
              { k: 'Waterafstoting', v: '≥ 99,5% (ASTM C1763)' },
              { k: 'Brandklasse', v: 'EN 13501-1 A2-s1,d0' },
              { k: 'MOQ', v: '50 m² rollen / 10 matrassen' },
            ],
          },
          {
            slug: 'data-center-cooling',
            name: 'AI-datacenters & gekoeld water',
            headline: 'Voorkom condensvorming in krappe serverruimtes',
            body: 'CDU-leidingen en 6–12 °C koudwatercollectoren liggen dicht op kritieke apparatuur. Alufolie-gecacheerde TC-DC12 voorkomt condens tot 85% RV bij 10–12 mm opbouwdikte met halogeenvrije A2-s1,d0-brandklasse.',
            image: '/images/industries/datacenter-chilled-water.webp',
            imageAlt: 'Technische ruimte in een datacenter met geïsoleerde gekoeld-waterleidingen',
            productSlugs: ['datacenter-anticondensation-mat-tc-dc12', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Aanbevolen opbouw', v: 'TC-DC12 van 10–12 mm' },
              { k: 'Dampremmer', v: 'WVTR < 0,02 g/m²·24u' },
              { k: 'Condensgrens', v: 'Tot 85% RV' },
              { k: 'Afwerking', v: 'Stofarme afgedichte randen' },
            ],
          },
          {
            slug: 'industrial-petrochemical',
            name: 'Industrie & petrochemie',
            headline: 'Beperk warmteverlies bij hete leidingen en afsluiters',
            body: 'Stoomnetten en procesinstallaties verliezen veel energie via ongeïsoleerde flenzen. Aerogel TC-AG15 is inzetbaar tot 650 °C en TC-CJ20 matrassen blijven herbruikbaar bij periodieke inspecties.',
            image: '/images/industries/industrial-refinery-piping.webp',
            imageAlt: 'Met aluminium omklede industriële procesleidingen in de buitenlucht',
            productSlugs: ['aerogel-blanket-tc-ag15', 'cryo-valve-jacket-tc-cj20'],
            specs: [
              { k: 'Max. temperatuur', v: '650 °C (TC-AG15)' },
              { k: 'Inspectietoegang', v: '< 5 min NDO-demontage' },
              { k: 'Warmtegeleiding', v: 'λ = 0,015 W/(m·K)' },
              { k: 'Normen', v: 'ASTM C592 / EN 14304' },
            ],
          },
          {
            slug: 'historic-restoration',
            name: 'Monumenten & renovatie',
            headline: 'Isoleer erfgoed zonder ruimteverlies',
            body: 'Waar het buitenaanzicht ongewijzigd moet blijven, bieden 20–25 mm TC-AG15 of VIP-25 een sterke binnenzijdige isolatie zonder dagkanten of vloeroppervlak op te offeren.',
            image: '/images/industries/facade-insulation.webp',
            imageAlt: 'Thermische gevelisolatie bij de renovatie van een Europees pand',
            productSlugs: ['aerogel-blanket-tc-ag15', 'vacuum-insulation-panel-vip-25'],
            specs: [
              { k: 'Typische dikte', v: '20–25 mm' },
              { k: 'Warmtegeleiding', v: '0,004 – 0,015 W/(m·K)' },
              { k: 'Vochtgedrag', v: 'Dampopen aerogeloptie' },
              { k: 'Conformiteit', v: 'CE / EN 13167 / EN 17140' },
            ],
          },
          {
            slug: 'cold-chain-logistics',
            name: 'Koelketen & koelhuizen',
            headline: 'Slanke A1-schillen voor vriesopslag',
            body: 'VIP-25 vacuümisolatiepanelen met onbrandbare A1-kern leveren maximale isolatiewaarde bij 25–30 mm dikte, aangevuld met vormvaste geëxpandeerde kurkplaten CC-30.',
            image: '/images/industries/cold-chain-storage.webp',
            imageAlt: 'Industrieel koel- en vriesmagazijn voorzien van thermische isolatiepanelen',
            productSlugs: ['vacuum-insulation-panel-vip-25', 'carbonised-cork-board-cc-30'],
            specs: [
              { k: 'Typische opbouw', v: 'VIP-25 van 25–30 mm' },
              { k: 'Warmtegeleiding', v: 'λ = 0,004 W/(m·K)' },
              { k: 'Brandklasse', v: 'EN 13501-1 A1-kern' },
              { k: 'Maatwerk', v: 'Volgens legplan geproduceerd' },
            ],
          },
          {
            slug: 'new-build-sustainable',
            name: 'Biobased & efficiënte nieuwbouw',
            headline: 'Combineer lage CO₂-voetafdruk met scherp budget',
            body: 'Kies VOS-vrije hennepvezel (HF-50) en kurk (CC-30) voor houtbouw en BREEAM-NL, of specificeer SEPS grafiet-EPS (SE-031) en XPS vloerverwarmingsplaten (MB-20) voor grootschalige bouwprojecten.',
            image: '/images/products/seps-graphite-eps-se-031.webp',
            imageAlt: 'Grijze grafiet-EPS isolatieplaten voor buitengevelisolatie',
            productSlugs: ['hemp-fiber-board-hf-50', 'carbonised-cork-board-cc-30', 'seps-graphite-eps-se-031', 'ufh-mushroom-board-mb-20'],
            specs: [
              { k: 'Biobased λ', v: '0,038 – 0,040 W/(m·K)' },
              { k: 'Grafiet-EPS λ', v: '0,031 W/(m·K)' },
              { k: 'XPS-druksterkte', v: '≥ 300 kPa' },
              { k: 'Levering', v: 'Geconsolideerde containers' },
            ],
          },
        ],
      },
      solutions: {
        headerLabel: 'Oplossingen & ROI-model',
        headerTitle1: 'Technische casussen.',
        headerTitle2: 'Transparante berekening.',
        headerLede:
          'Bekijk onze engineering-scenario’s voor cryogene leidingen, datacenters en renovatie — en reken direct je eigen gevel- of dakopbouw door in de ROI-calculator.',
        link: { slug: 'datacenter-anticondensation-mat-tc-dc12', anchor: 'datacenters' },
      },
      about: {
        headerLabel: 'Over ThermaCore',
        headerTitle1: 'Isolatie direct af fabriek.',
        headerTitle2: 'Afgestemd op EU-bestekken.',
        headerLede:
          'ThermaCore Solutions (100thermal.com) levert hydrofobe aerogeldekens, cryogene afsluitermatrassen, VIP-panelen, biobased platen en ETICS-systemen rechtstreeks aan aannemers en industriële installateurs.',
        link: { slug: 'cryo-valve-jacket-tc-cj20', anchor: 'afsluiter' },
        whatLabel: 'Onze aanpak',
        whatTitle: 'Meetbare isolatiewaarden onderbouwd met testrapporten.',
        whatBody:
          'We richten ons op aantoonbare bouwfysica: hydrofobe aerogel tegen CUI en datacenter-condensatie, vacuümpanelen, biobased isolatie en complete ETICS-pakketten met directe engineeringondersteuning.',
        whatBodyLink: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogel' },
        capabilities: [
          {
            icon: '❄️',
            title: 'Cryogeen- & condensatie-expertise',
            body: 'Speciale hydrofobe aerogeldekens (TC-CG10 / TC-DC12) ontwikkeld voor CUI-preventie en gekoeld-waterleidingen bij hoge luchtvochtigheid.',
          },
          {
            icon: '📐',
            title: 'Dimensionering & CAD-maatwerk',
            body: 'Deel je DN-diameters, temperaturen en RV — onze engineeringdesk berekent de dikte en snijdt matrassen op tekening.',
          },
          {
            icon: '📋',
            title: 'Volledige conformiteitsdossiers',
            body: 'CE-prestatieverklaringen, EN 12667 / ASTM C1763-databladen, brandrapporten en SDS bij elke offerte.',
          },
          {
            icon: '📦',
            title: 'Toegankelijke pilot-MOQ',
            body: 'Bestel al vanaf 50 m² aerogeldeken of 10 afsluitermatrassen voor proefopstellingen op locatie.',
          },
          {
            icon: '🚢',
            title: 'CIF Rotterdam & DDP Benelux',
            body: 'Directe zeevracht naar Rotterdam en Hamburg, luchtvracht voor spoedmatrassen of volledige DDP-levering.',
          },
          {
            icon: '🧪',
            title: 'A4-monsterbeoordeling vooraf',
            body: 'Test waterafstoting, alufolie-hechting en drukvastheid in eigen hand voordat je bestelt.',
          },
        ],
        timelineLabel: 'Assortimentsontwikkeling',
        timelineTitle: 'Opgebouwd rond veeleisende projecten.',
        timelineBody: 'Elke productgroep is uitgebreid voor krappere inbouwruimtes, strengere brandeisen en betere vochtbeheersing.',
        milestones: [
          {
            year: 'Fase 1',
            title: 'EPS, Grafiet-SEPS & vloerverwarming',
            body: 'Opzet van EN 13163- en EN 13164-lijnen voor complete gevel- en vloerverwarmingspakketten.',
          },
          {
            year: 'Fase 2',
            title: 'Silica-aerogeldekens & VIP-panelen',
            body: 'Introductie van ultradunne aerogeldekens (0,015 W/m·K) en vacuümpanelen VIP-25 (0,004 W/m·K).',
          },
          {
            year: 'Fase 3',
            title: 'Biobased hennep- & kurkplaten',
            body: 'Toevoeging van REACH-conforme, VOS-vrije biobased isolatie voor houtbouw en BREEAM-projecten.',
          },
          {
            year: 'Fase 4',
            title: 'Hydrofobe cryogene & AI-datacenterlijn',
            body: 'Lancering van TC-CG10 (−200 °C LNG/CUI), alufolie-gecacheerde TC-DC12 anticondensmat en herbruikbare TC-CJ20 matrassen.',
          },
        ],
        termsLabel: 'Handelscondities',
        termsTitle: 'Heldere Incoterms op iedere offerte.',
        termsBody: 'Elke offerte vermeldt eenheidsprijzen, pakmaten en leveringsvoorwaarden transparant.',
        terms: [
          { k: 'EXW / FOB Qingdao', v: 'Af fabriek of exportklaar aan boord in haven Qingdao' },
          { k: 'CIF Rotterdam', v: 'Zeevracht en transportverzekering direct op haven Rotterdam' },
          { k: 'CIF Hamburg', v: 'Zeevrachtdekking voor Noord- en Midden-Europese projecten' },
          { k: 'DDP franco locatie', v: 'Volledig ingeklaard en geleverd op je magazijn of bouwplaats' },
          { k: 'Luchtvracht (Matrassen)', v: 'Snelle verzending van TC-CJ20 afsluitermatrassen en A4-monsters' },
          { k: 'Gecombineerde containers', v: 'Mix aerogelrollen, VIP-panelen en accessoires in één container' },
        ],
        ctaBtn: 'Bekijk alle 9 isolatiesystemen →',
      },
      contact: {
        headerLabel: 'Directe Engineeringdesk',
        headerTitle1: 'Catalogus, TDS-pakket en',
        headerTitle2: 'monsters binnen 24 uur.',
        headerLede:
          'Neem direct contact op via e-mail of WhatsApp, of vul het 3-stappen offerteformulier in voor een CIF Rotterdam- of DDP-prijsopgave — ook voor een aerogeldeken- of VIP-paneelproject.',
        link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogeldeken' },
        channels: [
          {
            icon: '✉️',
            label: 'Technische verkoop & RFQ',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com',
            note: 'Offertes, TDS/SDS, CAD-tekeningen voor afsluitermatrassen',
          },
          {
            icon: '💬',
            label: 'WhatsApp / Directe lijn',
            value: '+1 (786) 408-2951',
            href: 'https://wa.me/17864082951',
            note: 'Snel overleg met onze engineeringdesk',
          },
          {
            icon: '📐',
            label: 'Thermisch dikteadvies',
            value: 'sales@100thermal.com',
            href: 'mailto:sales@100thermal.com?subject=Thermisch%20dikteadvies',
            note: 'Dauwpuntberekening en U-waarde-controle',
          },
          {
            icon: '🚢',
            label: 'Benelux & EU-logistiek',
            value: 'CIF Rotterdam · Hamburg · DDP',
            note: 'MOQ vanaf 50 m² · Gratis A4-monsters',
          },
        ],
        promises: [
          { icon: '🔁', title: 'Lage pilot-MOQ', body: 'Start vanaf 50 m² aerogeldeken of 10 maatwerk matrassen.', link: { slug: 'aerogel-blanket-tc-ag15', anchor: 'aerogeldeken' } },
          { icon: '⚡', title: 'Reactie binnen 24 uur', body: 'Elke aanvraag krijgt binnen één werkdag inhoudelijk antwoord.' },
          { icon: '📄', title: 'Documentatie inbegrepen', body: 'CE DoP, EN 12667 / ASTM C1763 databladen en brandrapporten inbegrepen.' },
          { icon: '🎁', title: 'Gratis A4-monsters', body: 'Beoordeel hydrofobie en afwerking zelf (koerierskosten voor ontvanger).' },
        ],
        imprintTitle: 'Leveranciersgegevens & B2B-contact',
        imprintBody:
          'ThermaCore Solutions (https://100thermal.com) — Technische verkoop & conformiteit: sales@100thermal.com | Telefoon / WhatsApp: +1 (786) 408-2951. Leveringen uitsluitend aan zakelijke afnemers (B2B) conform Incoterms 2020.',
      },
    },
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return DICTIONARY[locale];
}

export { getProductBySlug };

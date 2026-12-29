import type { Locale } from '@/lib/i18n';

export type ProductSeriesKey = 'cryo-dc' | 'ultra-thin' | 'eco' | 'economy';

export type Product = {
  slug: string;
  seriesKey: ProductSeriesKey;
  name: string;
  series: string;
  seriesColor: string;
  image: string;
  imageAlt: string;
  badge?: string;
  lambda: string;
  thickness: string;
  fire: 'A1' | 'A2' | 'B1';
  density: string;
  tempRange: string;
  moq: string;
  leadTime: string;
  incoterm: string;
  summary: string;
  specs: string[];
  applications: string[];
  certifications: string[];
};

export type ComparisonRow = {
  name: string;
  lambda: string;
  thickness: string;
  bar: string;
  barTone: 'best' | 'good' | 'mid' | 'low';
  fire: 'A1' | 'A2' | 'B1';
  category: string;
  categoryTone: 'cryo' | 'tech' | 'eco' | 'warm' | 'muted';
  highlight?: boolean;
  muted?: boolean;
};

type LocalizedProductCopy = {
  name: string;
  series: string;
  imageAlt: string;
  badge?: string;
  moq: string;
  leadTime: string;
  incoterm: string;
  summary: string;
  specs: string[];
  applications: string[];
};

type BaseProduct = {
  slug: string;
  seriesKey: ProductSeriesKey;
  seriesColor: string;
  image: string;
  lambda: string;
  thickness: string;
  fire: 'A1' | 'A2' | 'B1';
  density: string;
  tempRange: string;
  certifications: string[];
  locales: Record<Locale, LocalizedProductCopy>;
};

const PRODUCT_CATALOG: BaseProduct[] = [
  {
    slug: 'cryogel-hydrophobic-blanket-tc-cg10',
    seriesKey: 'cryo-dc',
    seriesColor: '#06B6D4',
    image: '/images/products/cryogel-pipe-blanket-tc-cg10.webp',
    lambda: '0.015',
    thickness: '5 / 10 / 15 / 20 mm',
    fire: 'A2',
    density: '160 kg/m³',
    tempRange: '−200 °C to +90 °C',
    certifications: ['ASTM C1763', 'EN 1609', 'EN 13501-1 A2-s1,d0', 'ISO 9001'],
    locales: {
      en: {
        name: 'CryoGel Hydrophobic Pipe Blanket TC-CG10',
        series: 'Cryogenic & Data Center',
        badge: 'Cryogenic Grade',
        imageAlt:
          'Hydrophobic silica aerogel cryogenic pipe insulation blanket TC-CG10 engineered for LNG and cold industrial pipelines',
        moq: '50 m²',
        leadTime: '12 working days',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Hydrophobic silica aerogel blanket engineered for cryogenic LNG, liquid nitrogen and cold process piping down to −200 °C. Repels liquid water (≥99.5% hydrophobicity) while remaining vapor-permeable to mitigate Corrosion Under Insulation (CUI) at a fraction of cellular-glass thickness.',
        specs: [
          'λ = 0.015 W/(m·K) @ 20 °C (≤0.012 @ −100 °C)',
          'Hydrophobicity ≥ 99.5% (ASTM C1763)',
          'Service −200 °C to +90 °C',
          'Fire class A2-s1,d0 (EN 13501-1)',
          'Zero contraction joints required',
          'Roll width 1500 mm',
        ],
        applications: [
          'LNG import/export transfer pipelines and cold boxes',
          'Industrial liquid nitrogen, oxygen and CO2 piping',
          'Offshore & petrochemical CUI-prone cold pipework',
          'Cryogenic storage tank roof and nozzle insulation',
          'Tight pipe-rack retrofits with restricted clearance',
        ],
      },
      de: {
        name: 'CryoGel Hydrophobe Kryogen-Dämmmatte TC-CG10',
        series: 'Kryogenik & Rechenzentren',
        badge: 'Kryogen-Ausführung',
        imageAlt:
          'Hydrophobe Aerogel-Dämmmatte TC-CG10 für tiefkalte LNG- und Prozessrohrleitungen bis minus 200 Grad Celsius',
        moq: '50 m²',
        leadTime: '12 Werktage',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Hydrophobe Kieselsäure-Aerogel-Dämmmatte für tiefkalte LNG-, Flüssigstickstoff- und Prozessleitungen bis −200 °C. Stark wasserabweisend (≥99,5 %) und zugleich diffusionsoffen zur wirksamen Vorbeugung gegen Korrosion unter Dämmung (CUI) bei minimaler Dämmdicke.',
        specs: [
          'λ = 0,015 W/(m·K) bei 20 °C (≤0,012 bei −100 °C)',
          'Hydrophobie ≥ 99,5 % (ASTM C1763)',
          'Einsatzbereich −200 °C bis +90 °C',
          'Brandklasse A2-s1,d0 (EN 13501-1)',
          'Flexible Rollenware ohne Dehnungsfugen',
          'Rollenbreite 1.500 mm',
        ],
        applications: [
          'LNG-Verladeleitungen und kryogene Prozessanlagen',
          'Industrielle Flüssigstickstoff-, Sauerstoff- und CO₂-Leitungen',
          'CUI-gefährdete Kälteleitungen in Chemie und Offshore',
          'Kältetank-Dächer, Stutzen und Rohrbrücken mit engem Bauraum',
          'Sanierung bestehender Rohrtrassen ohne Umbau der Halterungen',
        ],
      },
      fr: {
        name: 'Matelas aérogel cryogénique hydrophobe TC-CG10',
        series: 'Cryogénie et Data Centers',
        badge: 'Qualité cryogénique',
        imageAlt:
          'Matelas isolant en aérogel hydrophobe TC-CG10 destiné aux tuyauteries cryogéniques GNL et industrielles',
        moq: '50 m²',
        leadTime: '12 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hambourg · DDP',
        summary:
          'Matelas en aérogel de silice hydrophobe conçu pour les tuyauteries cryogéniques GNL, azote liquide et procédés froids jusqu’à −200 °C. Son caractère hydrophobe (≥99,5 %) limite efficacement la corrosion sous calorifuge (CUI) avec une épaisseur très réduite.',
        specs: [
          'λ = 0,015 W/(m·K) à 20 °C (≤0,012 à −100 °C)',
          'Hydrophobie ≥ 99,5 % (ASTM C1763)',
          'Plage de service −200 °C à +90 °C',
          'Réaction au feu A2-s1,d0 (EN 13501-1)',
          'Pose souple sans joints de contraction',
          'Largeur de rouleau 1\u202F500 mm',
        ],
        applications: [
          'Lignes de transfert GNL et boîtes froides industrielles',
          'Conduites d’azote liquide, d’oxygène et de CO₂',
          'Réseaux froids pétrochimiques sensibles à la corrosion CUI',
          'Piquages et toits de réservoirs cryogéniques',
          'Racks de tuyauterie à dégagement très restreint',
        ],
      },
      nl: {
        name: 'CryoGel Hydrofobe Cryogene Deken TC-CG10',
        series: 'Cryogeen & Datacenters',
        badge: 'Cryogene uitvoering',
        imageAlt:
          'Hydrofobe silica-aerogel isolatiedeken TC-CG10 voor cryogene LNG- en industriële koudwaterleidingen',
        moq: '50 m²',
        leadTime: '12 werkdagen',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Hydrofobe silica-aerogeldeken voor cryogene LNG-, vloeibare stikstof- en koude procesleidingen tot −200 °C. Waterafstotend (≥99,5%) en dampopen om corrosie onder isolatie (CUI) te voorkomen bij een fractie van de dikte van cellulair glas.',
        specs: [
          'λ = 0,015 W/(m·K) bij 20 °C (≤0,012 bij −100 °C)',
          'Hydrofobiciteit ≥ 99,5% (ASTM C1763)',
          'Temperatuurbereik −200 °C tot +90 °C',
          'Brandklasse A2-s1,d0 (EN 13501-1)',
          'Flexibele rol zonder krimpvoegen',
          'Rolbreedte 1.500 mm',
        ],
        applications: [
          'LNG-transferleidingen en cryogene installaties',
          'Industriële stikstof-, zuurstof- en CO₂-leidingen',
          'CUI-gevoelige koude procesleidingen in de petrochemie',
          'Cryogene opslagtanks, aansluitingen en krappe leidingbruggen',
          'Retrofit op bestaande steunen zonder extra ruimteverlies',
        ],
      },
    },
  },
  {
    slug: 'datacenter-anticondensation-mat-tc-dc12',
    seriesKey: 'cryo-dc',
    seriesColor: '#0EA5E9',
    image: '/images/products/datacenter-aerogel-mat-tc-dc12.webp',
    lambda: '0.016',
    thickness: '6 / 10 / 12 mm',
    fire: 'A2',
    density: '155 kg/m³',
    tempRange: '+2 °C to +120 °C',
    certifications: ['EN 13501-1 A2-s1,d0', 'ASTM E96 Vapor Retarder', 'RoHS / REACH', 'ISO 9001'],
    locales: {
      en: {
        name: 'Data Center Anti-Condensation Aerogel Mat TC-DC12',
        series: 'Cryogenic & Data Center',
        badge: 'AI Cooling Spec',
        imageAlt:
          'Aluminum foil-faced hydrophobic aerogel anti-condensation insulation rolls TC-DC12 for data center chilled-water piping',
        moq: '100 m²',
        leadTime: '14 working days',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Factory-laminated reinforced aluminum-foil hydrophobic aerogel blanket engineered for hyperscale AI data center chilled-water headers, liquid-cooling CDU manifolds and underfloor cold risers. Prevents surface condensation up to 85% RH at 10–12 mm thickness with low-smoke halogen-free fire safety.',
        specs: [
          'λ = 0.016 W/(m·K)',
          'Reinforced Al-foil barrier (WVTR < 0.02 g/m²·24h)',
          'Condensation-free up to 85% RH',
          'Halogen-free, low-smoke A2-s1,d0',
          'Clean-edge dust-encapsulated finish',
          'Thickness 6 / 10 / 12 mm',
        ],
        applications: [
          'AI data center liquid-cooling CDU piping & manifolds',
          'Raised-floor chilled-water distribution risers (6–12 °C)',
          'High-humidity mechanical plant rooms and chillers',
          'Tight ceiling plenums where elastomeric foam is too bulky',
          'Cleanroom & semiconductor process cooling lines',
        ],
      },
      de: {
        name: 'Rechenzentrums-Tauwasserschutz-Aerogelmatte TC-DC12',
        series: 'Kryogenik & Rechenzentren',
        badge: 'RZ-Kaltwasser-Spezial',
        imageAlt:
          'Aluminiumkaschierte hydrophobe Aerogel-Dämmrollen TC-DC12 gegen Tauwasserbildung an Rechenzentrums-Kaltwasserleitungen',
        moq: '100 m²',
        leadTime: '14 Werktage',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Werkseitig alukaschierte, hydrophobe Aerogel-Dämmmatte für Kaltwasser-Sammelleitungen, Liquid-Cooling-CDU-Verteiler und Doppelboden-Steigstränge in Rechenzentren. Verhindert Kondensatbildung bis 85 % r. F. bei nur 10–12 mm Aufbauhöhe und erfüllt halogenfreie A2-s1,d0-Anforderungen.',
        specs: [
          'λ = 0,016 W/(m·K)',
          'Verstärkte Alukaschierung (WVTR < 0,02 g/m²·24h)',
          'Tauwasserfrei bis 85 % relative Luftfeuchte',
          'Halogenfrei & raucharm A2-s1,d0',
          'Staubarme gekapselte Rollenkanten',
          'Dicken 6 / 10 / 12 mm',
        ],
        applications: [
          'Kaltwasser- und Liquid-Cooling-CDU-Leitungen in KI-Rechenzentren',
          'Doppelboden-Kälteverteilung (6–12 °C) bei begrenztem Platz',
          'Technikzentralen und Kältemaschinen mit hoher Luftfeuchte',
          'Enge Installationsschächte ohne Platz für dicke Elastomerschäume',
          'Reinraum- und Halbleiter-Prozesskühlung',
        ],
      },
      fr: {
        name: 'Matelas aérogel anti-condensation Data Center TC-DC12',
        series: 'Cryogénie et Data Centers',
        badge: 'Spécial Data Center',
        imageAlt:
          'Rouleaux d’isolation aérogel revêtus aluminium TC-DC12 anti-condensation pour réseaux d’eau glacée en data center',
        moq: '100 m²',
        leadTime: '14 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hambourg · DDP',
        summary:
          'Matelas aérogel hydrophobe contrecollé en usine sur pare-vapeur aluminium armé, conçu pour les collecteurs d’eau glacée, unités CDU de refroidissement liquide et plénums techniques de data centers. Supprime la condensation jusqu’à 85 % HR en seulement 10 à 12 mm.',
        specs: [
          'λ = 0,016 W/(m·K)',
          'Pare-vapeur alu armé (WVTR < 0,02 g/m²·24h)',
          'Protection anti-condensation jusqu’à 85 % HR',
          'Sans halogène, faible fumée A2-s1,d0',
          'Bords encapsulés à faible empoussièrement',
          'Épaisseurs 6 / 10 / 12 mm',
        ],
        applications: [
          'Collecteurs CDU de refroidissement liquide en data center IA',
          'Réseaux d’eau glacée sous faux-plancher (6–12 °C)',
          'Locaux groupes froids à forte humidité ambiante',
          'Gaines techniques exiguës remplaçant les mousses épaisses',
          'Boucles de refroidissement en salle propre',
        ],
      },
      nl: {
        name: 'Datacenter Anticondens Aerogelmat TC-DC12',
        series: 'Cryogeen & Datacenters',
        badge: 'AI-koeling spec',
        imageAlt:
          'Aluminium-gecacheerde hydrofobe aerogel-isolatierollen TC-DC12 tegen condensvorming op gekoeld-waterleidingen in datacenters',
        moq: '100 m²',
        leadTime: '14 werkdagen',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Fabrieksmatig met gewapende aluminiumfolie gelamineerde hydrofobe aerogelmat voor gekoeld-watercollectoren, liquid-cooling CDU-manifolds en verhoogde vloeren in datacenters. Voorkomt condensatie tot 85% RV bij slechts 10–12 mm opbouwdikte met halogeenvrije A2-s1,d0-brandveiligheid.',
        specs: [
          'λ = 0,016 W/(m·K)',
          'Gewapende alufolie dampremmer (WVTR < 0,02 g/m²·24h)',
          'Condensvrij tot 85% relatieve luchtvochtigheid',
          'Halogeenvrij, rookarm A2-s1,d0',
          'Stofarme afgedichte randen voor technische ruimtes',
          'Diktes 6 / 10 / 12 mm',
        ],
        applications: [
          'Liquid-cooling CDU-leidingen en verdelers in AI-datacenters',
          'Gekoeld-waterleidingen onder verhoogde vloeren (6–12 °C)',
          'Koelmachineruimtes en installatieschachten met hoge luchtvochtigheid',
          'Krappe plafonds waar dikke elastomeerisolatie niet past',
          'Cleanroom- en halfgeleider-proceskoeling',
        ],
      },
    },
  },
  {
    slug: 'cryo-valve-jacket-tc-cj20',
    seriesKey: 'cryo-dc',
    seriesColor: '#38BDF8',
    image: '/images/products/cryo-valve-jacket-tc-cj20.webp',
    lambda: '0.016',
    thickness: '15 / 20 / 30 mm',
    fire: 'A1',
    density: '165 kg/m³',
    tempRange: '−196 °C to +260 °C',
    certifications: ['EN 13501-1 A1 Core', 'ASTM C1763', 'ISO 9001', 'REACH'],
    locales: {
      en: {
        name: 'Removable Aerogel Valve & Flange Jacket TC-CJ20',
        series: 'Cryogenic & Data Center',
        badge: 'Reusable NDT Cover',
        imageAlt:
          'Removable hydrophobic aerogel thermal insulation jacket TC-CJ20 fitted on industrial cryogenic pipe valve and flange',
        moq: '10 pcs',
        leadTime: '15 working days',
        incoterm: 'EXW · FOB Qingdao · Air Express / DDP EU',
        summary:
          'Custom-tailored removable and reusable thermal covers filled with hydrophobic silica aerogel blanket and encapsulated in PTFE-coated fiberglass cloth with 316L stainless steel straps. Eliminates thermal bridging and frost build-up on cryogenic valves, pumps and chilled-water flanges while enabling 5-minute maintenance access.',
        specs: [
          'λ = 0.016 W/(m·K) hydrophobic core',
          'PTFE-coated E-glass moisture-proof shell',
          '316L stainless D-ring & Velcro straps',
          'Service −196 °C to +260 °C',
          'Re-installable in < 5 minutes for NDT',
          'CAD cut-to-drawing for DN15–DN600',
        ],
        applications: [
          'Cryogenic globe, ball and relief valves on LNG / N₂ skids',
          'Data center chilled-water isolation valves & strainers',
          'Flange pairs, heat-exchanger heads and pump casings',
          'Steam & district-heating inspection points',
          'OEM skid packages requiring repeatable maintenance access',
        ],
      },
      de: {
        name: 'Abnehmbare Aerogel-Armaturen- & Flanschhaube TC-CJ20',
        series: 'Kryogenik & Rechenzentren',
        badge: 'Wiederverwendbar',
        imageAlt:
          'Abnehmbare hydrophobe Aerogel-Isoliermatratze TC-CJ20 zur Dämmung von Kryogen-Armaturen, Ventilen und Flanschen',
        moq: '10 Stück',
        leadTime: '15 Werktage',
        incoterm: 'EXW · FOB Qingdao · Luftfracht / DDP EU',
        summary:
          'Maßgefertigte, abnehmbare Isoliermatratzen mit hydrophobem Aerogel-Kern, PTFE-beschichtetem Glasfasergewebe und 316L-Edelstahl-Spannbändern. Verhindert Wärmebrücken und Vereisung an Kryogen-Armaturen, Pumpen und Kaltwasserflanschen bei schnellem Wartungszugang.',
        specs: [
          'λ = 0,016 W/(m·K) hydrophober Aerogel-Kern',
          'PTFE-beschichtete, feuchtigkeitsdichte Außenhülle',
          '316L-Edelstahl-D-Ringe & Spannverschlüsse',
          'Einsatzbereich −196 °C bis +260 °C',
          'In < 5 Minuten für ZfP-Prüfungen demontierbar',
          'CAD-Zuschnitt für DN15–DN600',
        ],
        applications: [
          'Kryogen-Ventile und Sicherheitsarmaturen an LNG-/N₂-Skids',
          'Kaltwasser-Absperrarmaturen und Schmutzfänger in Rechenzentren',
          'Flanschpaare, Wärmetauscher-Hauben und Pumpengehäuse',
          'Fernwärme- und Dampf-Inspektionsstellen',
          'OEM-Anlagenmodule mit regelmäßigen Wartungsintervallen',
        ],
      },
      fr: {
        name: 'Matelas démontable aérogel pour vannes et brides TC-CJ20',
        series: 'Cryogénie et Data Centers',
        badge: 'Démontable CND',
        imageAlt:
          'Housse calorifuge démontable en aérogel hydrophobe TC-CJ20 posée sur vanne et bride industrielle cryogénique',
        moq: '10 pièces',
        leadTime: '15 jours ouvrés',
        incoterm: 'EXW · FOB Qingdao · Express aérien / DDP UE',
        summary:
          'Housses calorifuges sur mesure garnies d’aérogel hydrophobe sous enveloppe fibre de verre enduite PTFE avec sangles inox 316L. Suppriment les ponts thermiques et le givrage sur vannes cryogéniques, pompes et brides d’eau glacée tout en permettant un démontage en 5 minutes.',
        specs: [
          'λ = 0,016 W/(m·K) âme aérogel hydrophobe',
          'Enveloppe verre enduit PTFE étanche',
          'Anneaux D inox 316L et sangles rapides',
          'Service −196 °C à +260 °C',
          'Repose en < 5 minutes après contrôle CND',
          'Fabrication CAO sur plan DN15–DN600',
        ],
        applications: [
          'Vannes cryogéniques sur skids GNL et azote liquide',
          'Vannes d’isolement et filtres d’eau glacée en data center',
          'Brides, têtes d’échangeurs et corps de pompes',
          'Points singuliers vapeur et réseaux de chaleur',
          'Skids OEM nécessitant des inspections périodiques',
        ],
      },
      nl: {
        name: 'Demontabele Aerogel Afsluiter- & Flensmatras TC-CJ20',
        series: 'Cryogeen & Datacenters',
        badge: 'Herbruikbaar',
        imageAlt:
          'Demontabele hydrofobe aerogel-isolatiematras TC-CJ20 op industriële cryogene afsluiter en flensverbinding',
        moq: '10 stuks',
        leadTime: '15 werkdagen',
        incoterm: 'EXW · FOB Qingdao · Luchtvracht / DDP EU',
        summary:
          'Op maat gemaakte, herbruikbare isolatiematrassen met hydrofobe aerogelkern, PTFE-gecoat glasvezeldoek en 316L RVS-spanbanden. Voorkomen koudebruggen en ijsvorming op cryogene afsluiters, pompen en gekoeld-waterflenzen met demontage in minder dan 5 minuten.',
        specs: [
          'λ = 0,016 W/(m·K) hydrofobe kern',
          'PTFE-gecoate vochtwerende glasvezelmantel',
          '316L RVS D-ringen en snelsluitingen',
          'Inzetbereik −196 °C tot +260 °C',
          'Binnen 5 minuten herplaatsbaar na NDO-inspectie',
          'CAD-maatwerk voor DN15–DN600',
        ],
        applications: [
          'Cryogene afsluiters op LNG- en stikstofskids',
          'Gekoeld-waterafsluiters en zeven in datacenters',
          'Flensverbindingen, warmtewisselaars en pomphuizen',
          'Inspectiepunten op stoom- en stadsverwarmingsleidingen',
          'OEM-skids met periodieke onderhoudsbehoefte',
        ],
      },
    },
  },
  {
    slug: 'aerogel-blanket-tc-ag15',
    seriesKey: 'ultra-thin',
    seriesColor: '#0EA5E9',
    image: '/images/products/aerogel-blanket-tc-ag15.webp',
    lambda: '0.015',
    thickness: '10 / 15 / 20 / 25 mm',
    fire: 'B1',
    density: '130 kg/m³',
    tempRange: '−200 °C to 650 °C',
    certifications: ['CE / EN 13167', 'EN 13501-1 B1', 'ASTM C592', 'EN 14304'],
    locales: {
      en: {
        name: 'Aerogel Blanket TC-AG15',
        series: 'Ultra-Thin Series',
        imageAlt:
          'Flexible white silica aerogel thermal insulation blanket roll TC-AG15 for high-temperature piping and slim architectural retrofits',
        moq: '50 m²',
        leadTime: '12 working days',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Flexible silica aerogel blanket reinforced with glass fibre. Delivers 3–5× the thermal resistance of conventional mineral wool at a quarter of the thickness and tolerates operating temperatures from −200 °C to 650 °C.',
        specs: [
          'λ = 0.015 W/(m·K)',
          'Fire class B1 (EN 13501-1)',
          '−200 °C to 650 °C',
          'Water vapour open',
          'Flexible / rollable',
          'Width 1000 / 1200 mm',
        ],
        applications: [
          'Historic façade and roof retrofits',
          'Industrial steam piping and vessel insulation',
          'District heating slip-over pipe sections',
          'EV battery pack thermal barriers',
          'Narrow window reveals and thermal bridge strips',
        ],
      },
      de: {
        name: 'Aerogel-Dämmmatte TC-AG15',
        series: 'Ultradünn-Serie',
        imageAlt:
          'Flexible weiße Kieselsäure-Aerogel-Dämmmatte TC-AG15 als Rolle für Hochtemperaturleitungen und schlanke Sanierungen',
        moq: '50 m²',
        leadTime: '12 Werktage',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Flexible, glasfaserverstärkte Kieselsäure-Aerogel-Matte. Bietet den 3- bis 5-fachen Wärmeschutz herkömmlicher Mineralwolle bei einem Viertel der Aufbauhöhe und deckt Temperaturen von −200 °C bis 650 °C ab.',
        specs: [
          'λ = 0,015 W/(m·K)',
          'Brandklasse B1 (EN 13501-1)',
          '−200 °C bis 650 °C',
          'Wasserdampfdiffusionsoffen',
          'Flexibel und zuschneidbar',
          'Breite 1.000 / 1.200 mm',
        ],
        applications: [
          'Denkmalgerechte Fassaden- und Dachsanierung',
          'Industrielle Dampf- und Heißölleitungen',
          'Fernwärmerohrleitungen im Sanierungsbestand',
          'Thermische Barrieren in EV-Batteriepacks',
          'Schmale Fensterlaibungen und Wärmebrücken',
        ],
      },
      fr: {
        name: 'Matelas aérogel TC-AG15',
        series: 'Série Ultra-Mince',
        imageAlt:
          'Rouleau de matelas isolant en aérogel de silice TC-AG15 pour tuyauteries haute température et rénovations minces',
        moq: '50 m²',
        leadTime: '12 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hambourg · DDP',
        summary:
          'Matelas souple en aérogel de silice renforcé fibres de verre. Offre 3 à 5 fois la résistance thermique d’une laine minérale classique à épaisseur réduite et supporte de −200 °C à 650 °C.',
        specs: [
          'λ = 0,015 W/(m·K)',
          'Classe feu B1 (EN 13501-1)',
          '−200 °C à 650 °C',
          'Perméable à la vapeur d’eau',
          'Souple en rouleau',
          'Largeur 1\u202F000 / 1\u202F200 mm',
        ],
        applications: [
          'Rénovation thermique de façades patrimoniales',
          'Calorifugeage de conduites vapeur et chaudières',
          'Réseaux de chaleur urbains en réhabilitation',
          'Barrières thermiques pour batteries électriques',
          'Tableaux de fenêtres et traitement de ponts thermiques',
        ],
      },
      nl: {
        name: 'Aerogeldeken TC-AG15',
        series: 'Ultradun-serie',
        imageAlt:
          'Flexibele witte silica-aerogel isolatiedeken op rol TC-AG15 voor hoge-temperatuurleidingen en slanke renovaties',
        moq: '50 m²',
        leadTime: '12 werkdagen',
        incoterm: 'FOB Qingdao · CIF Rotterdam / Hamburg · DDP',
        summary:
          'Flexibele silica-aerogeldeken met glasvezelversterking. Levert 3 tot 5 keer de warmteweerstand van minerale wol bij een kwart van de dikte en is geschikt van −200 °C tot 650 °C.',
        specs: [
          'λ = 0,015 W/(m·K)',
          'Brandklasse B1 (EN 13501-1)',
          '−200 °C tot 650 °C',
          'Waterdampopen structuur',
          'Flexibel op rol',
          'Breedte 1.000 / 1.200 mm',
        ],
        applications: [
          'Monumentale gevel- en dakrenovaties',
          'Industriële stoom- en procesleidingen',
          'Stadsverwarming zonder opgraven bij krappe leidinggoten',
          'Thermische barrières in EV-batterijpakketten',
          'Smalle dagkanten en koudebrugcorrectie',
        ],
      },
    },
  },
  {
    slug: 'vacuum-insulation-panel-vip-25',
    seriesKey: 'ultra-thin',
    seriesColor: '#818CF8',
    image: '/images/products/vacuum-insulation-panel-vip-25.webp',
    lambda: '0.004',
    thickness: '20 / 25 / 30 mm',
    fire: 'A1',
    density: '≈ 5 kg/m²',
    tempRange: '−40 °C to 80 °C',
    certifications: ['CE / EN 17140', 'EN 13501-1 A1', 'REACH', 'ISO 9001'],
    locales: {
      en: {
        name: 'Vacuum Insulation Panel VIP-25',
        series: 'Ultra-Thin Series',
        imageAlt:
          'Vacuum insulation panel VIP-25 cutaway showing fumed silica core sealed inside silver barrier foil envelope',
        moq: '100 m²',
        leadTime: '15 working days',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP on request',
        summary:
          'Evacuated fumed-silica core sealed in a metallised high-barrier envelope. Achieves λ = 0.004 W/(m·K) — the lowest thermal conductivity in our building & cold-chain range — cut to custom panel layouts.',
        specs: [
          'λ = 0.004 W/(m·K)',
          'Fire class A1 non-combustible core',
          'Thickness 20–30 mm',
          'Custom sizes up to 1200 × 600 mm',
          'Hermetic multi-layer edge seal',
          'Low weight ≈ 5 kg/m²',
        ],
        applications: [
          'Space-constrained interior wall and terrace retrofits',
          'Cold-room and pharmaceutical freezer envelopes',
          'Campervan, marine and expedition cabins',
          'Historic interiors with strict depth limits',
          'Modular prefabricated façade cassettes',
        ],
      },
      de: {
        name: 'Vakuumdämmpaneel VIP-25',
        series: 'Ultradünn-Serie',
        imageAlt:
          'Vakuumdämmpaneel VIP-25 mit pyrogener Kieselsäure-Kernplatte und metallisierter Hochbarrierefolie',
        moq: '100 m²',
        leadTime: '15 Werktage',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP auf Anfrage',
        summary:
          'Evakuierter Kieselsäurekern in mehrlagiger Hochbarrierefolie. Erreicht mit λ = 0,004 W/(m·K) die niedrigste Wärmeleitfähigkeit unseres Sortiments für enge Bau- und Kühlraumaufbauten — exakt nach Verlegeplan gefertigt.',
        specs: [
          'λ = 0,004 W/(m·K)',
          'Brandklasse A1 nichtbrennbarer Kern',
          'Dicken 20–30 mm',
          'Sonderformate bis 1.200 × 600 mm',
          'Dicht geschweißte Randzone',
          'Flächengewicht ≈ 5 kg/m²',
        ],
        applications: [
          'Dachterrassen und enge Innenwand-Sanierungen',
          'Kühlzellen und pharmazeutische Tiefkühlräume',
          'Wohnmobile, Bootsbau und Expeditionskabinen',
          'Historische Innenräume mit minimaler Aufbauhöhe',
          'Vorgefertigte modulare Fassadenelemente',
        ],
      },
      fr: {
        name: 'Panneau isolant sous vide VIP-25',
        series: 'Série Ultra-Mince',
        imageAlt:
          'Panneau isolant sous vide VIP-25 en coupe montrant le cœur de silice pyrogénée sous enveloppe barrière aluminium',
        moq: '100 m²',
        leadTime: '15 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP sur demande',
        summary:
          'Cœur de silice pyrogénée mis sous vide dans une enveloppe multicouche haute barrière. Atteint λ = 0,004 W/(m·K) pour les parois à encombrement critique et la chaîne du froid, fabriqué sur calepinage.',
        specs: [
          'λ = 0,004 W/(m·K)',
          'Cœur incombustible classe A1',
          'Épaisseur 20–30 mm',
          'Formats sur plan jusqu’à 1\u202F200 × 600 mm',
          'Soudure périphérique étanche',
          'Masse surfacique ≈ 5 kg/m²',
        ],
        applications: [
          'Isolation intérieure et terrasses à hauteur limitée',
          'Chambres froides et enceintes pharmaceutiques',
          'Fourgons aménagés et cabines nautiques',
          'Bâtiments anciens à contraintes d’emprise',
          'Cassettes de façade préfabriquées modulaires',
        ],
      },
      nl: {
        name: 'Vacuümisolatiepaneel VIP-25',
        series: 'Ultradun-serie',
        imageAlt:
          'Vacuümisolatiepaneel VIP-25 met pyrogene silicakern afgesloten in zilverkleurige barrièrefolie',
        moq: '100 m²',
        leadTime: '15 werkdagen',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP op aanvraag',
        summary:
          'Vacuümgetrokken silicakern in een gemetalliseerde barrièrefolie. Met λ = 0,004 W/(m·K) de laagste warmtegeleiding in ons assortiment voor krappe renovaties en koelcellen, op maat geproduceerd volgens legplan.',
        specs: [
          'λ = 0,004 W/(m·K)',
          'Onbrandbare A1-kern',
          'Dikte 20–30 mm',
          'Maatwerk tot 1.200 × 600 mm',
          'Hermetisch gesealde randafwerking',
          'Gewicht ≈ 5 kg/m²',
        ],
        applications: [
          'Binnenmuur- en dakterrasrenovaties met beperkte hoogte',
          'Koel- en vriescellen in logistiek en farma',
          'Camperbouw, scheepsinterieurs en modulaire units',
          'Monumentale panden met strikte diktebeperkingen',
          'Prefab gevelcassettes',
        ],
      },
    },
  },
  {
    slug: 'hemp-fiber-board-hf-50',
    seriesKey: 'eco',
    seriesColor: '#22C55E',
    image: '/images/products/hemp-fiber-board-hf-50.webp',
    lambda: '0.038',
    thickness: '30 / 50 / 80 / 100 mm',
    fire: 'B1',
    density: '50 kg/m³',
    tempRange: '−30 °C to 80 °C',
    certifications: ['PEFC / FSC Chain of Custody', 'REACH', 'EN 13501-1 B1', 'ISO 9001'],
    locales: {
      en: {
        name: 'Hemp Fiber Board HF-50',
        series: 'Eco-Friendly Series',
        imageAlt:
          'Natural compressed hemp fiber thermal and acoustic insulation batt HF-50 for bio-based timber and Passivhaus walls',
        moq: '1 × 20GP',
        leadTime: '20 working days',
        incoterm: 'FOB Qingdao · CIF Hamburg · DDP available',
        summary:
          'Compressed industrial hemp fibre board that stores biogenic carbon while buffering indoor moisture with zero VOC emissions — suited to timber-frame, CLT, Passivhaus and LEED/BREEAM builds.',
        specs: [
          'λ = 0.038 W/(m·K)',
          'Fire class B1',
          'Density 50 kg/m³',
          'Hygrothermal moisture buffering',
          'Zero VOC emissions',
          'Bio-based renewable fibre',
        ],
        applications: [
          'Passivhaus and low-carbon envelopes',
          'Timber-frame and CLT wall assemblies',
          'Capillary-active internal wall insulation',
          'Acoustic partition damping',
          'LEED / BREEAM bio-material specifications',
        ],
      },
      de: {
        name: 'Hanffaser-Dämmplatte HF-50',
        series: 'Öko-Serie',
        imageAlt:
          'Natürliche Hanffaser-Dämmplatte HF-50 für wohngesunden Holzrahmenbau, Passivhäuser und Schallschutz',
        moq: '1 × 20GP',
        leadTime: '20 Werktage',
        incoterm: 'FOB Qingdao · CIF Hamburg · DDP möglich',
        summary:
          'Verpresste Industriehanf-Dämmplatte mit biogener Kohlenstoffspeicherung, aktiver Feuchteregulierung und VOC-freier Raumluftqualität — ideal für Holzrahmenbau, Brettsperrholz und Passivhaus-Konzepte.',
        specs: [
          'λ = 0,038 W/(m·K)',
          'Brandklasse B1',
          'Rohdichte 50 kg/m³',
          'Feuchteregulierend & diffusionsoffen',
          'VOC-frei ohne reizende Fasern',
          'Nachwachsender Rohstoff',
        ],
        applications: [
          'Passivhaus- und Niedrigenergie-Gebäudehüllen',
          'Holzrahmen- und Brettsperrholz-Wände (CLT)',
          'Kapillaraktive Innendämmung',
          'Wärme- und Schallschutz in Trennwänden',
          'DGNB-, LEED- und BREEAM-Projekte',
        ],
      },
      fr: {
        name: 'Panneau en fibres de chanvre HF-50',
        series: 'Série Biosourcée',
        imageAlt:
          'Panneau isolant naturel en fibres de chanvre HF-50 pour ossature bois, murs CLT et bâtiments passifs',
        moq: '1 × 20GP',
        leadTime: '20 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Hambourg · DDP disponible',
        summary:
          'Panneau semi-rigide en fibres de chanvre industriel stockant le carbone biogénique et régulant l’hygrométrie intérieure, sans émission de COV — adapté aux murs bois, CLT et démarches RE2020 / BREEAM.',
        specs: [
          'λ = 0,038 W/(m·K)',
          'Classe feu B1',
          'Masse volumique 50 kg/m³',
          'Régulation hygrométrique naturelle',
          'Zéro COV',
          'Matériau biosourcé renouvelable',
        ],
        applications: [
          'Enveloppes passives et bas carbone RE2020',
          'Constructions à ossature bois et panneaux CLT',
          'Isolation thermique par l’intérieur perspirante',
          'Correction acoustique de cloisons',
          'Certifications HQE, BREEAM et LEED',
        ],
      },
      nl: {
        name: 'Hennepvezelplaat HF-50',
        series: 'Biobased Serie',
        imageAlt:
          'Natuurlijke hennepvezel isolatieplaat HF-50 voor houtskeletbouw, CLT-wanden en energiezuinige woningen',
        moq: '1 × 20GP',
        leadTime: '20 werkdagen',
        incoterm: 'FOB Qingdao · CIF Hamburg · DDP mogelijk',
        summary:
          'Geperste industriële hennepvezelplaat die biogene CO₂ opslaat en het binnenklimaat dampopen reguleert zonder VOS-uitstoot — geschikt voor houtskeletbouw, CLT en BREEAM-projecten.',
        specs: [
          'λ = 0,038 W/(m·K)',
          'Brandklasse B1',
          'Dichtheid 50 kg/m³',
          'Vochtregulerend en dampopen',
          'Vrij van VOS-emissies',
          'Hernieuwbare biobased grondstof',
        ],
        applications: [
          'Passiefhuis- en biobased gebouwschillen',
          'Houtskeletbouw en CLT-wandconstructies',
          'Capillair-actieve binnengevelisolatie',
          'Akoestische demping van tussenwanden',
          'BREEAM-NL en LEED-projecten',
        ],
      },
    },
  },
  {
    slug: 'carbonised-cork-board-cc-30',
    seriesKey: 'eco',
    seriesColor: '#2DD4BF',
    image: '/images/products/carbonised-cork-board-cc-30.webp',
    lambda: '0.040',
    thickness: '30 / 40 / 60 / 80 mm',
    fire: 'A1',
    density: '110–120 kg/m³',
    tempRange: '−40 °C to 120 °C',
    certifications: ['CE / EN 13170', 'EN 13501-1 A1', 'REACH', 'FSC 100%'],
    locales: {
      en: {
        name: 'Carbonised Cork Board CC-30',
        series: 'Eco-Friendly Series',
        imageAlt:
          'Dark expanded carbonised cork thermal insulation board CC-30 for moisture-stable exterior façades and roofs',
        moq: '200 m²',
        leadTime: '18 working days',
        incoterm: 'FOB Qingdao · CIF Hamburg · DDP available',
        summary:
          'Steam-expanded cork agglomerate bound with natural suberin resin and finished with a dark carbonised surface. Dimensionally stable under moisture cycling and rated for exterior render, flat roofs and acoustic assemblies.',
        specs: [
          'λ = 0.040 W/(m·K)',
          'Fire class A1 specification option',
          'Thickness 30–80 mm',
          'Zero synthetic binders',
          'High dimensional stability under moisture',
          'Renewable cork oak bark',
        ],
        applications: [
          'Flat-roof and pitched-roof thermal decks',
          'Exterior lime-render façade carrier boards',
          'Cavity-wall and acoustic isolation layers',
          'Moisture-prone plinths and heritage walls',
          'Low-carbon commercial renovations',
        ],
      },
      de: {
        name: 'Expandierte Naturkork-Dämmplatte CC-30',
        series: 'Öko-Serie',
        imageAlt:
          'Dunkle expandierte Korkdämmplatte CC-30 für feuchtebeständige Fassaden, Flachdächer und Altbausanierung',
        moq: '200 m²',
        leadTime: '18 Werktage',
        incoterm: 'FOB Qingdao · CIF Hamburg · DDP möglich',
        summary:
          'Mit Wasserdampf expandiertes Korkgranulat ohne synthetische Bindemittel. Formstabil bei Feuchtewechsel, druckfest und geeignet als Putzträgerplatte, Flachdachdämmung und Trittschallentkopplung.',
        specs: [
          'λ = 0,040 W/(m·K)',
          'Brandklasse A1-Ausführung verfügbar',
          'Dicken 30–80 mm',
          'Ohne synthetische Bindemittel',
          'Hohe Form- und Feuchtebeständigkeit',
          'Nachwachsende Korkeichenrinde',
        ],
        applications: [
          'Flachdach- und Steildachdämmung',
          'Putzträgerplatten für mineralische Fassaden',
          'Kerndämmung und akustische Entkopplung',
          'Feuchtebeanspruchte Sockel- und Altbaubereiche',
          'Nachhaltige Gewerbesanierungen',
        ],
      },
      fr: {
        name: 'Panneau de liège expansé CC-30',
        series: 'Série Biosourcée',
        imageAlt:
          'Panneau isolant en liège expansé pur CC-30 pour façades enduites, toitures terrasses et zones humides',
        moq: '200 m²',
        leadTime: '18 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Hambourg · DDP disponible',
        summary:
          'Aggloméré de liège expansé à la vapeur sans liant synthétique. Imputrescible, dimensionnellement stable face à l’humidité et adapté aux façades enduites à la chaux, toitures plates et isolations phoniques.',
        specs: [
          'λ = 0,040 W/(m·K)',
          'Option classement feu A1',
          'Épaisseurs 30–80 mm',
          'Sans liant synthétique ajouté',
          'Imputrescible et stable à l’humidité',
          'Écorce de chêne-liège renouvelable',
        ],
        applications: [
          'Toitures terrasses et rampants',
          'Support d’enduit extérieur à la chaux',
          'Doublage de murs creux et isolation phonique',
          'Soubassements et parois anciennes humides',
          'Rénovations tertiaires bas carbone',
        ],
      },
      nl: {
        name: 'Geëxpandeerde Kurkplaat CC-30',
        series: 'Biobased Serie',
        imageAlt:
          'Donkere geëxpandeerde kurkisolatieplaat CC-30 voor vochtbestendige gevels, platte daken en geluidsisolatie',
        moq: '200 m²',
        leadTime: '18 werkdagen',
        incoterm: 'FOB Qingdao · CIF Hamburg · DDP mogelijk',
        summary:
          'Met stoom geëxpandeerde kurkplaat zonder synthetische bindmiddelen. Vormvast bij wisselende luchtvochtigheid, rotvrij en geschikt voor buitengevels met kalkpleister, platte daken en akoestische ontkoppeling.',
        specs: [
          'λ = 0,040 W/(m·K)',
          'Brandklasse A1-optie beschikbaar',
          'Diktes 30–80 mm',
          'Zonder synthetische lijmstoffen',
          'Vormvast en vochtbestendig',
          'Hernieuwbare kurkeikschors',
        ],
        applications: [
          'Platte en hellende dakconstructies',
          'Gevelisolatie met minerale buitenpleister',
          'Spouw- en akoestische isolatielagen',
          'Vochtgevoelige plinten en monumentale muren',
          'Circulaire utiliteitsrenovaties',
        ],
      },
    },
  },
  {
    slug: 'seps-graphite-eps-se-031',
    seriesKey: 'economy',
    seriesColor: '#F59E0B',
    image: '/images/products/seps-graphite-eps-se-031.webp',
    lambda: '0.031',
    thickness: '20–300 mm',
    fire: 'B1',
    density: '15–30 kg/m³',
    tempRange: '−30 °C to 80 °C',
    certifications: ['CE / EN 13163', 'EN 13501-1 B1', 'ISO 9001', 'REACH'],
    locales: {
      en: {
        name: 'SEPS Graphite EPS SE-031',
        series: 'Economy Systems',
        imageAlt:
          'Grey graphite-enhanced EPS thermal insulation facade boards SE-031 for complete ETICS external wall systems',
        moq: '1 × 40HQ',
        leadTime: '10 working days',
        incoterm: 'EXW factory · FOB Qingdao · CIF Rotterdam',
        summary:
          'Graphite-infrared-reflecting expanded polystyrene achieving λ = 0.031 W/(m·K) — roughly 20% thinner than standard white EPS for equal U-value. Available as a matched ETICS package with adhesive, mesh and anchors.',
        specs: [
          'λ = 0.031 W/(m·K)',
          'Fire class B1 (in ETICS assembly)',
          'Infrared-reflecting graphite matrix',
          '~20% thinner vs. white EPS 038',
          'Complete ETICS accessories matched',
          'Square-edge or tongue-and-groove',
        ],
        applications: [
          'Large-scale ETICS external wall systems',
          'Multi-family residential new builds',
          'Cost-optimised Passivhaus outer layers',
          'Industrial hall and warehouse envelopes',
          'Public housing energy retrofit tenders',
        ],
      },
      de: {
        name: 'SEPS Graphit-EPS-Fassadenplatte SE-031',
        series: 'Wirtschaftliche Systeme',
        imageAlt:
          'Graue Graphit-EPS-Wärmedämmplatten SE-031 mit Infrarot-Absorbern für komplette WDVS-Fassadensysteme',
        moq: '1 × 40HQ',
        leadTime: '10 Werktage',
        incoterm: 'EXW Werk · FOB Qingdao · CIF Rotterdam',
        summary:
          'Graphitveredeltes Polystyrol (WLG 032/031) mit Infrarot-Absorbern: rund 20 % geringere Dämmstärke als weißes EPS bei gleichem U-Wert. Als abgestimmtes WDVS-Komplettpaket inklusive Kleber, Gewebe und Dübeln lieferbar.',
        specs: [
          'λ = 0,031 W/(m·K)',
          'Brandklasse B1 im WDVS-Verbund',
          'Infrarot-reflektierender Graphitzusatz',
          '~20 % schlanker als weißes EPS',
          'Komplettes WDVS-Zubehör ab Werk',
          'Glatte Kante oder Stufenfalz',
        ],
        applications: [
          'Großflächige WDVS-Außenwanddämmung',
          'Wohnungsneubau und Objektbau',
          'Kostenoptimierte Passivhaus-Außenschichten',
          'Industriehallen und Gewerbebauten',
          'Energetische Fassadensanierung im Bestand',
        ],
      },
      fr: {
        name: 'PSE graphité SE-031 pour ITE',
        series: 'Systèmes Économiques',
        imageAlt:
          'Panneaux isolants en polystyrène expansé graphité gris SE-031 pour isolation thermique par l’extérieur ITE',
        moq: '1 × 40HQ',
        leadTime: '10 jours ouvrés',
        incoterm: 'EXW usine · FOB Qingdao · CIF Rotterdam',
        summary:
          'Polystyrène expansé gris chargé en graphite atteignant λ = 0,031 W/(m·K), soit environ 20 % d’épaisseur en moins qu’un PSE blanc à résistance égale. Fourni en kit ITE complet avec colle, trame et chevilles.',
        specs: [
          'λ = 0,031 W/(m·K)',
          'Classe feu B1 sous enduit minéral',
          'Additif graphite réflecteur infrarouge',
          '~20 % plus mince qu’un PSE blanc',
          'Kit ITE complet disponible',
          'Bords droits ou rainurés-bouvetés',
        ],
        applications: [
          'Façades ITE sur logements collectifs',
          'Programmes résidentiels neufs',
          'Enveloppes optimisées en coût global',
          'Bâtiments industriels et logistiques',
          'Rénovation énergétique de parcs immobiliers',
        ],
      },
      nl: {
        name: 'SEPS Grafiet-EPS Gevelplaat SE-031',
        series: 'Rendementssystemen',
        imageAlt:
          'Grijze grafiet-EPS isolatieplaten SE-031 voor complete buitengevelisolatiesystemen en nieuwbouw',
        moq: '1 × 40HQ',
        leadTime: '10 werkdagen',
        incoterm: 'EXW fabriek · FOB Qingdao · CIF Rotterdam',
        summary:
          'Met grafiet verrijkt geëxpandeerd polystyreen (λ = 0,031 W/(m·K)): circa 20% slanker dan wit EPS bij gelijke Rc-waarde. Leverbaar als compleet buitengevelsysteem inclusief lijm, wapeningsgaas en pluggen.',
        specs: [
          'λ = 0,031 W/(m·K)',
          'Brandklasse B1 in gevelsysteem',
          'Infrarood-reflecterende grafietmatrix',
          '~20% dunner dan standaard wit EPS',
          'Compleet ETICS-pakket leverbaar',
          'Rechte kant of tand-en-groef',
        ],
        applications: [
          'Grootschalige buitengevelisolatie (ETICS)',
          'Nieuwbouw woning- en appartementencomplexen',
          'Kosteneffectieve passiefhuis-buitenschillen',
          'Bedrijfshallen en utiliteitsbouw',
          'Grorootschalige woningrenovaties',
        ],
      },
    },
  },
  {
    slug: 'ufh-mushroom-board-mb-20',
    seriesKey: 'economy',
    seriesColor: '#F87171',
    image: '/images/products/ufh-mushroom-board-mb-20.webp',
    lambda: '0.033',
    thickness: '20 / 25 / 30 / 40 mm',
    fire: 'B1',
    density: '≥ 40 kg/m³',
    tempRange: '−30 °C to 80 °C',
    certifications: ['CE / EN 13164', 'EN 13501-1 B1', 'REACH', 'ISO 9001'],
    locales: {
      en: {
        name: 'UFH High-Load XPS Heating Board MB-20',
        series: 'Economy Systems',
        imageAlt:
          'Blue high-density grooved XPS underfloor heating insulation board MB-20 for radiant hydronic floor loops',
        moq: '500 m²',
        leadTime: '14 working days',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP available',
        summary:
          'High-compressive-strength extruded polystyrene underfloor heating panel engineered for Ø16 / Ø20 mm hydronic loops. Supplied with interlocking perimeter edges, aluminum heat-spreader plates or foil facing, and edge strips.',
        specs: [
          'λ = 0.033 W/(m·K)',
          'Pipe channels for Ø16 / Ø20 mm',
          'Compressive rating ≥ 300 kPa',
          'Interlocking click-edge profile',
          'Optional aluminum diffuser facing',
          'Complete UFH kit incl. clips & tape',
        ],
        applications: [
          'Wet-screed and dry-system underfloor heating',
          'Ground-slab thermal break assemblies',
          'Low-profile floor retrofits over concrete',
          'Commercial showrooms and office plates',
          'Consolidated one-container HVAC procurement',
        ],
      },
      de: {
        name: 'Fußbodenheizungs-XPS-Systemplatte MB-20',
        series: 'Wirtschaftliche Systeme',
        imageAlt:
          'Blaue gerillte hochdruckfeste XPS-Fußbodenheizungs-Dämmplatte MB-20 für Warmwasser-Heizkreise',
        moq: '500 m²',
        leadTime: '14 Werktage',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP möglich',
        summary:
          'Hochdruckfeste extrudierte Polystyrol-Systemplatte für Fußbodenheizungsrohre Ø16 / Ø20 mm im Nass- oder Trockenestrich. Komplett lieferbar mit umlaufendem Falz, Aluminium-Wärmeleitblechen, Clips und Randdämmstreifen.',
        specs: [
          'λ = 0,033 W/(m·K)',
          'Rohrführung für Ø16 / Ø20 mm',
          'Druckfestigkeit ≥ 300 kPa',
          'Verzahnte Randprofilierung',
          'Optional mit Alu-Wärmeleitschicht',
          'Komplettsystem inkl. Clips & Band',
        ],
        applications: [
          'Nass- und Trockenbau-Fußbodenheizungen',
          'Wärmedämmung erdberührter Bodenplatten',
          'Niedrige Aufbauhöhen in der Altbausanierung',
          'Großflächige Gewerbe- und Büroflächen',
          'Gebündelte Systembeschaffung ab Werk',
        ],
      },
      fr: {
        name: 'Dalle XPS plancher chauffant haute charge MB-20',
        series: 'Systèmes Économiques',
        imageAlt:
          'Panneau isolant XPS rainuré haute densité MB-20 pour boucles de plancher chauffant hydraulique',
        moq: '500 m²',
        leadTime: '14 jours ouvrés',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP disponible',
        summary:
          'Dalle en polystyrène extrudé haute résistance à la compression conçue pour tubes hydrauliques Ø16 / Ø20 mm. Livrée avec emboîtement périphérique, diffuseurs aluminium optionnels, agrafes et bande périphérique.',
        specs: [
          'λ = 0,033 W/(m·K)',
          'Rainures pour tubes Ø16 / Ø20 mm',
          'Résistance compression ≥ 300 kPa',
          'Emboîtement anti-pont thermique',
          'Option revêtement aluminium diffuseur',
          'Kit complet avec agrafes et bande',
        ],
        applications: [
          'Planchers chauffants hydrauliques humides ou secs',
          'Isolation thermique sur terre-plein',
          'Rénovations de sols à faible réservation',
          'Plateaux commerciaux et tertiaires',
          'Approvisionnement groupé génie climatique',
        ],
      },
      nl: {
        name: 'Vloerverwarming XPS-Systeemplaat MB-20',
        series: 'Rendementssystemen',
        imageAlt:
          'Blauwe gegroefde drukvaste XPS vloerverwarming-isolatieplaat MB-20 voor watergedragen vloerverwarmingsbuizen',
        moq: '500 m²',
        leadTime: '14 werkdagen',
        incoterm: 'FOB Qingdao · CIF Rotterdam · DDP mogelijk',
        summary:
          'Drukvaste geëxtrudeerde polystyreen vloerverwarmingsplaat voor Ø16 / Ø20 mm buizen in natbouw of droogbouw. Compleet leverbaar met tand-en-groefranden, aluminium warmtegeleidingsfolie, clips en randisolatie.',
        specs: [
          'λ = 0,033 W/(m·K)',
          'Sleuven voor Ø16 / Ø20 mm buis',
          'Druksterkte ≥ 300 kPa',
          'Koudebrugvrije klikranden',
          'Optioneel aluminium warmteverdeler',
          'Compleet pakket incl. clips en folie',
        ],
        applications: [
          'Natte dekvloeren en droogbouw vloerverwarming',
          'Thermische onderbreking op begane-grondvloeren',
          'Lage opbouwhoogte bij vloerrenovatie',
          'Grote commerciële vloervelden',
          'Eén-leverancier inkoop in volle container',
        ],
      },
    },
  },
];

/**
 * 按当前语言返回全部 9 个产品（包含 3 个疏水气凝胶深冷与数据中心防凝露蓝海 SKU）。
 */
export function getProducts(locale: Locale): Product[] {
  return PRODUCT_CATALOG.map((item) => {
    const t = item.locales[locale];
    return {
      slug: item.slug,
      seriesKey: item.seriesKey,
      name: t.name,
      series: t.series,
      seriesColor: item.seriesColor,
      image: item.image,
      imageAlt: t.imageAlt,
      badge: t.badge,
      lambda: item.lambda,
      thickness: item.thickness,
      fire: item.fire,
      density: item.density,
      tempRange: item.tempRange,
      moq: t.moq,
      leadTime: t.leadTime,
      incoterm: t.incoterm,
      summary: t.summary,
      specs: t.specs,
      applications: t.applications,
      certifications: item.certifications,
    };
  });
}

export function getProductBySlug(locale: Locale, slug: string): Product | undefined {
  return getProducts(locale).find((p) => p.slug === slug);
}

/**
 * 按语言输出热导率（λ 值）对比表数据，突出疏水深冷气凝胶与防凝露毡。
 */
export function getComparisonRows(locale: Locale): ComparisonRow[] {
  const labels = {
    en: {
      cryoCat: 'Cryogenic / DC',
      ultraCat: 'Ultra-Thin',
      ecoCat: 'Bio-Based',
      econCat: 'Economy',
      refCat: 'Conventional',
      refName: 'Mineral Wool (reference)',
      cg: 'CryoGel Hydrophobic Blanket TC-CG10',
      dc: 'Data Center Anti-Condensation Mat TC-DC12',
      ag: 'Aerogel Blanket TC-AG15',
      vip: 'Vacuum Insulation Panel VIP-25',
      hf: 'Hemp Fiber Board HF-50',
      cc: 'Carbonised Cork Board CC-30',
      se: 'SEPS Graphite EPS SE-031',
    },
    de: {
      cryoCat: 'Kryogenik / RZ',
      ultraCat: 'Ultradünn',
      ecoCat: 'Öko',
      econCat: 'Wirtschaftlich',
      refCat: 'Referenz',
      refName: 'Mineralwolle (Referenz)',
      cg: 'CryoGel Hydrophobe Matte TC-CG10',
      dc: 'RZ-Tauwasserschutz-Matte TC-DC12',
      ag: 'Aerogel-Dämmmatte TC-AG15',
      vip: 'Vakuumdämmpaneel VIP-25',
      hf: 'Hanffaser-Dämmplatte HF-50',
      cc: 'Naturkork-Dämmplatte CC-30',
      se: 'SEPS Graphit-EPS SE-031',
    },
    fr: {
      cryoCat: 'Cryogénie / DC',
      ultraCat: 'Ultra-Mince',
      ecoCat: 'Biosourcé',
      econCat: 'Économique',
      refCat: 'Référence',
      refName: 'Laine minérale (référence)',
      cg: 'Matelas CryoGel hydrophobe TC-CG10',
      dc: 'Matelas anti-condensation TC-DC12',
      ag: 'Matelas aérogel TC-AG15',
      vip: 'Panneau sous vide VIP-25',
      hf: 'Panneau fibres de chanvre HF-50',
      cc: 'Panneau liège expansé CC-30',
      se: 'PSE graphité SE-031',
    },
    nl: {
      cryoCat: 'Cryogeen / DC',
      ultraCat: 'Ultradun',
      ecoCat: 'Biobased',
      econCat: 'Rendement',
      refCat: 'Referentie',
      refName: 'Minerale wol (referentie)',
      cg: 'CryoGel Hydrofobe Deken TC-CG10',
      dc: 'Datacenter Anticondensmat TC-DC12',
      ag: 'Aerogeldeken TC-AG15',
      vip: 'Vacuümisolatiepaneel VIP-25',
      hf: 'Hennepvezelplaat HF-50',
      cc: 'Geëxpandeerde Kurkplaat CC-30',
      se: 'SEPS Grafiet-EPS SE-031',
    },
  }[locale];

  const dec = (val: string) => (locale === 'en' ? val : val.replace('.', ','));

  return [
    {
      name: labels.vip,
      lambda: dec('0.004'),
      thickness: '~10 mm',
      bar: '7%',
      barTone: 'best',
      fire: 'A1',
      category: labels.ultraCat,
      categoryTone: 'tech',
      highlight: true,
    },
    {
      name: labels.cg,
      lambda: dec('0.015'),
      thickness: '~38 mm',
      bar: '22%',
      barTone: 'best',
      fire: 'A2',
      category: labels.cryoCat,
      categoryTone: 'cryo',
      highlight: true,
    },
    {
      name: labels.dc,
      lambda: dec('0.016'),
      thickness: '~40 mm',
      bar: '24%',
      barTone: 'best',
      fire: 'A2',
      category: labels.cryoCat,
      categoryTone: 'cryo',
      highlight: true,
    },
    {
      name: labels.ag,
      lambda: dec('0.015'),
      thickness: '~38 mm',
      bar: '22%',
      barTone: 'best',
      fire: 'B1',
      category: labels.ultraCat,
      categoryTone: 'tech',
    },
    {
      name: labels.se,
      lambda: dec('0.031'),
      thickness: '~78 mm',
      bar: '48%',
      barTone: 'mid',
      fire: 'B1',
      category: labels.econCat,
      categoryTone: 'warm',
    },
    {
      name: labels.hf,
      lambda: dec('0.038'),
      thickness: '~95 mm',
      bar: '62%',
      barTone: 'good',
      fire: 'B1',
      category: labels.ecoCat,
      categoryTone: 'eco',
    },
    {
      name: labels.cc,
      lambda: dec('0.040'),
      thickness: '~100 mm',
      bar: '66%',
      barTone: 'good',
      fire: 'A1',
      category: labels.ecoCat,
      categoryTone: 'eco',
    },
    {
      name: labels.refName,
      lambda: dec('0.040'),
      thickness: '~100 mm',
      bar: '85%',
      barTone: 'low',
      fire: 'A1',
      category: labels.refCat,
      categoryTone: 'muted',
      muted: true,
    },
  ];
}

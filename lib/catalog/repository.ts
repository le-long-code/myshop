import type { Product, ProductCategory } from '@/lib/domain/types';

/**
 * Repository Pattern: abstracts catalog lookup so data can later be sourced from
 * a database or CMS without changing UI components or checkout services.
 */
export interface IProductRepository {
  getAll(): Product[];
  getBySlug(slug: string): Product | undefined;
  getById(id: string): Product | undefined;
  getByCategory(category: ProductCategory): Product[];
  getFeatured(): Product[];
}

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'ds-01',
    slug: 'golden-rooftop-reels',
    category: 'video',
    pricePersonalCents: 2900,
    priceCommercialCents: 7900,
    formats: ['4K MP4', 'ProRes Proxy', 'Alpha Overlays'],
    fileSizeMb: 1840,
    itemCount: 24,
    releaseDate: '2026-11-18',
    featured: true,
    assetKey: 'golden-rooftop-reels.zip',
    artwork: {
      variant: 'photo',
      imageSrc: '/images/product-rooftop-dinner.jpg',
      gradientFrom: '#FF5E62',
      gradientVia: '#FF9966',
      gradientTo: '#7C3AED',
      accentLabel: '4K / 60fps',
      motif: 'sunburst',
    },
    i18n: {
      en: {
        title: 'Golden Rooftop Reels',
        tagline: 'Warm dusk gathering loops for social highlights',
        shortDescription:
          '24 seamless 4K clips of multicultural sunset dinners, toasts, and glowing string lights ready for Reels and event openers.',
        description:
          'Crafted for community hosts, hospitality brands, and event recap editors, Golden Rooftop Reels captures authentic laughter around shared outdoor tables at twilight. Every loop is color-balanced in Rec.709 with clean headroom for bilingual titles and captions.',
        highlights: [
          '16 horizontal (16:9) + 8 vertical (9:16) seamless loops',
          'Warm coral-to-teal twilight color grading',
          'No embedded watermarks or music lock-in',
          'PDF caption-safe framing guide (EN & FR)',
        ],
        inclusiveEventTag: 'Multicultural Dinner',
        imageAlt: 'Diverse friends toasting glasses at a warm sunset rooftop dinner table under fairy lights',
      },
      fr: {
        title: 'Golden Rooftop Reels',
        tagline: 'Boucles chaleureuses au crépuscule pour vos réseaux',
        shortDescription:
          '24 séquences 4K fluides de dîners multiculturels au coucher du soleil, prêtes pour vos Reels et ouvertures d’événements.',
        description:
          'Pensé pour les organisateurs communautaires et monteurs vidéo, Golden Rooftop Reels capture des rires authentiques autour de grandes tablées sous les guirlandes lumineuses. Chaque boucle est étalonnée en Rec.709 avec de l’espace libre pour vos titres bilingues.',
        highlights: [
          '16 boucles horizontales (16:9) + 8 verticales (9:16)',
          'Étalonnage crépuscule corail et bleu canard',
          'Sans filigrane ni musique imposée',
          'Guide PDF de cadrage sous-titres (EN & FR)',
        ],
        inclusiveEventTag: 'Dîner multiculturel',
        imageAlt: 'Amis divers portant un toast autour d’une table en terrasse au coucher du soleil',
      },
    },
  },
  {
    id: 'ds-02',
    slug: 'bright-workshop-photo-luts',
    category: 'photo',
    pricePersonalCents: 2400,
    priceCommercialCents: 6400,
    formats: ['CUBE LUT', 'Lightroom XMP', 'JPG Previews'],
    fileSizeMb: 420,
    itemCount: 40,
    releaseDate: '2026-11-12',
    featured: true,
    assetKey: 'bright-workshop-photo-luts.zip',
    artwork: {
      variant: 'photo',
      imageSrc: '/images/product-creative-workshop.jpg',
      gradientFrom: '#0891B2',
      gradientVia: '#7C3AED',
      gradientTo: '#FF9966',
      accentLabel: 'Skin-Tone Safe',
      motif: 'prism',
    },
    i18n: {
      en: {
        title: 'Studio Joy LUTs & Presets',
        tagline: 'Skin-tone balanced color grades for every complexion',
        shortDescription:
          '40 Lightroom presets and 3D LUTs tuned to keep vibrant outfits bright and every skin tone rich and natural.',
        description:
          'Most one-click presets clip shadows or wash out deeper skin tones. Studio Joy LUTs were calibrated across diverse sunlit creative workshops so educators, nonprofits, and event photographers deliver consistent, joyful galleries in minutes.',
        highlights: [
          '20 Lightroom Desktop/Mobile XMP presets',
          '20 universal 3D .CUBE LUTs for video editors',
          'Tested across rich, medium, and fair skin tones',
          'Includes Daylight, Warm Lamp & Vivid Art variations',
        ],
        inclusiveEventTag: 'Creative Workshop',
        imageAlt: 'Happy diverse adults painting colorful canvases together around a sunlit studio workshop table',
      },
      fr: {
        title: 'LUTs & Préréglages Studio Joy',
        tagline: 'Étalonnages fidèles à toutes les carnations',
        shortDescription:
          '40 préréglages Lightroom et LUT 3D calibrés pour sublimer les couleurs vives et chaque carnation naturellement.',
        description:
          'La plupart des filtres écrasent les ombres ou altèrent les peaux mates et foncées. Studio Joy a été calibré lors d’ateliers créatifs inclusifs pour offrir des galeries cohérentes, lumineuses et fidèles en quelques clics.',
        highlights: [
          '20 préréglages Lightroom Desktop/Mobile (XMP)',
          '20 LUT 3D universelles (.CUBE) pour le montage vidéo',
          'Testé sur toutes les nuances de peau',
          'Variantes lumière du jour, lampe chaude et couleurs vives',
        ],
        inclusiveEventTag: 'Atelier créatif',
        imageAlt: 'Groupe divers d’adultes souriants peignant ensemble dans un atelier lumineux',
      },
    },
  },
  {
    id: 'ds-03',
    slug: 'open-floor-dance-motion',
    category: 'video',
    pricePersonalCents: 3200,
    priceCommercialCents: 8900,
    formats: ['4K MP4', 'MOV Loop', 'Stinger SFX'],
    fileSizeMb: 2350,
    itemCount: 18,
    releaseDate: '2026-11-28',
    featured: true,
    assetKey: 'open-floor-dance-motion.zip',
    artwork: {
      variant: 'photo',
      imageSrc: '/images/product-dance-showcase.jpg',
      gradientFrom: '#7C3AED',
      gradientVia: '#FF5E62',
      gradientTo: '#FF9966',
      accentLabel: 'Stage Ready',
      motif: 'waves',
    },
    i18n: {
      en: {
        title: 'Open Floor Dance Loops',
        tagline: 'High-energy inclusive stage visuals & transitions',
        shortDescription:
          '18 dynamic dance showcase clips and colorful coral-violet light leaks celebrating accessible open-air performances.',
        description:
          'Built for festival LED walls, promo teasers, and accessible arts nonprofits, Open Floor Dance Loops radiates pure movement and belonging. Combine crisp documentary footage with modular gradient wipe transitions.',
        highlights: [
          '12 slow-motion & real-time 4K celebration clips',
          '6 coral-to-violet animated light-leak transitions',
          'Seamless BPM-friendly cut points (110–128 BPM)',
          'Alt-text & visual description starter sheet',
        ],
        inclusiveEventTag: 'Accessible Dance',
        imageAlt: 'Diverse dancers including a joyful wheelchair performer dancing together in a sunlit courtyard at dusk',
      },
      fr: {
        title: 'Boucles Danse Scène Ouverte',
        tagline: 'Visuels dynamiques et transitions festives inclusives',
        shortDescription:
          '18 clips énergiques et transitions corail-violet célébrant la danse accessible et la joie collective.',
        description:
          'Idéal pour les écrans de festival, teasers et associations culturelles inclusives, ce pack marie prises de vue documentaires vibrantes et transitions dégradées modulables.',
        highlights: [
          '12 clips 4K au ralenti et en temps réel',
          '6 transitions lumineuses corail et violet',
          'Points de coupe calés pour 110–128 BPM',
          'Fiche de textes alternatifs (EN & FR)',
        ],
        inclusiveEventTag: 'Danse accessible',
        imageAlt: 'Danseurs divers incluant une personne en fauteuil roulant dansant avec joie dans une cour illuminée',
      },
    },
  },
  {
    id: 'ds-04',
    slug: 'sunday-picnic-memories',
    category: 'photo',
    pricePersonalCents: 2200,
    priceCommercialCents: 5800,
    formats: ['RAW-Grade JPG', 'WebP Optimized', 'Alt-Text CSV'],
    fileSizeMb: 690,
    itemCount: 60,
    releaseDate: '2026-10-29',
    featured: false,
    assetKey: 'sunday-picnic-memories.zip',
    artwork: {
      variant: 'photo',
      imageSrc: '/images/product-park-picnic.jpg',
      gradientFrom: '#FF9966',
      gradientVia: '#FF5E62',
      gradientTo: '#0891B2',
      accentLabel: '60 Hi-Res Photos',
      motif: 'frames',
    },
    i18n: {
      en: {
        title: 'Intergenerational Picnic Pack',
        tagline: 'Authentic sunny park moments for community storytelling',
        shortDescription:
          '60 high-resolution editorial photographs of families, grandparents, and kids sharing colorful outdoor afternoons.',
        description:
          'Skip stiff stock smiles. This sunlit editorial collection captures real laughter, acoustic guitar sing-alongs, shared snacks, and warm connection across generations—shipped with bilingual SEO-ready alt-text metadata.',
        highlights: [
          '60 high-res 6K JPG + web-ready WebP exports',
          'Complete bilingual alt-text CSV (EN & FR)',
          'Consistent golden-afternoon color mood',
          'Model-cleared style framing for web & print',
        ],
        inclusiveEventTag: 'Family & Elders',
        imageAlt: 'Intergenerational diverse family and friends laughing on woven blankets during a sunny park picnic',
      },
      fr: {
        title: 'Pack Pique-nique Intergénérationnel',
        tagline: 'Instants ensoleillés et authentiques au parc',
        shortDescription:
          '60 photographies éditoriales haute résolution de familles, grands-parents et enfants partageant un bel après-midi.',
        description:
          'Oubliez les banques d’images figées. Cette collection capture des sourires naturels, guitare acoustique et moments complices entre générations, livrée avec un fichier CSV d’attributs alt bilingues.',
        highlights: [
          '60 photos 6K JPG + exports WebP optimisés',
          'Fichier CSV complet de descriptions alt (EN & FR)',
          'Harmonie colorimétrique dorée et chaleureuse',
          'Adapté au web, à l’impression et aux newsletters',
        ],
        inclusiveEventTag: 'Familles & Aînés',
        imageAlt: 'Famille intergénérationnelle diverse riant ensemble lors d’un pique-nique ensoleillé',
      },
    },
  },
  {
    id: 'ds-05',
    slug: 'together-session-soundscapes',
    category: 'audio',
    pricePersonalCents: 1900,
    priceCommercialCents: 4900,
    formats: ['WAV 24-bit', 'MP3 320kbps', 'Stems'],
    fileSizeMb: 980,
    itemCount: 32,
    releaseDate: '2026-11-22',
    featured: true,
    assetKey: 'together-session-soundscapes.zip',
    artwork: {
      variant: 'photo',
      imageSrc: '/images/product-music-jam.jpg',
      gradientFrom: '#0891B2',
      gradientVia: '#FF9966',
      gradientTo: '#7C3AED',
      accentLabel: 'WAV 24-bit',
      motif: 'waves',
    },
    i18n: {
      en: {
        title: 'Together Jam Soundscapes',
        tagline: 'Upbeat acoustic & neo-soul beds for joyful edits',
        shortDescription:
          '12 full royalty-free celebration tracks plus 20 percussion and chord stems recorded live by diverse musicians.',
        description:
          'Bring warmth and rhythm to podcasts, event promos, and livestream intros. Recorded in a sunlit studio with live keys, acoustic guitar, claps, and joyful percussion—delivered in clean stems so you can drop the groove right under narration.',
        highlights: [
          '12 full-length mastered tracks (90s–180s)',
          '20 modular stems (drums, keys, guitar, claps)',
          'Podcast-safe mid-range mixdown for voiceovers',
          'Broadcast-ready WAV 24-bit / 48kHz + MP3',
        ],
        inclusiveEventTag: 'Live Studio Jam',
        imageAlt: 'Diverse smiling musicians playing keyboard, guitars, and colorful drums together in a warm studio',
      },
      fr: {
        title: 'Ambiances Studio Together Jam',
        tagline: 'Pistes acoustiques et néo-soul positives pour vos montages',
        shortDescription:
          '12 morceaux festifs libres de droits et 20 pistes séparées enregistrés en live par des musiciens variés.',
        description:
          'Apportez rythme et chaleur à vos podcasts, teasers et directs. Enregistré en studio avec claviers, guitare acoustique et percussions joyeuses, chaque morceau inclut ses pistes isolées pour laisser la voix respirer.',
        highlights: [
          '12 morceaux masterisés complets (90 à 180 s)',
          '20 stems modulables (batterie, claviers, guitare)',
          'Mixage pensé pour les voix off et interviews',
          'Audio WAV 24-bit / 48 kHz + MP3',
        ],
        inclusiveEventTag: 'Session live',
        imageAlt: 'Musiciens souriants et divers jouant du clavier, de la guitare et de la batterie en studio',
      },
    },
  },
  {
    id: 'ds-06',
    slug: 'festival-horizon-title-pack',
    category: 'templates',
    pricePersonalCents: 2600,
    priceCommercialCents: 6800,
    formats: ['Figma', 'Canva Links', 'SVG Icons'],
    fileSizeMb: 310,
    itemCount: 45,
    releaseDate: '2026-12-01',
    featured: true,
    assetKey: 'festival-horizon-title-pack.zip',
    artwork: {
      variant: 'editorial-gradient',
      gradientFrom: '#FF5E62',
      gradientVia: '#7C3AED',
      gradientTo: '#0891B2',
      accentLabel: 'Figma + Canva',
      motif: 'frames',
    },
    i18n: {
      en: {
        title: 'Festival Horizon Promo Kit',
        tagline: 'Bilingual event flyers, stories, and schedule cards',
        shortDescription:
          '45 accessible social templates for community festivals, fundraisers, and block parties with pre-paired EN/FR text slots.',
        description:
          'Launch your next inclusive gathering in under an hour. Every template passes WCAG AA contrast checks, leaves breathing room for longer French copy, and includes editable schedule grids, speaker spotlights, and accessibility info cards.',
        highlights: [
          'Figma auto-layout system + instant Canva links',
          'Pre-tested contrast & bilingual text expansion',
          'Instagram, LinkedIn, poster & newsletter sizes',
          'Accessibility badge cards (step-free, ASL, captions)',
        ],
        inclusiveEventTag: 'Community Festival',
        imageAlt: 'Smiling diverse community friends enjoying a golden hour rooftop festival under glowing lights',
      },
      fr: {
        title: 'Kit Promo Festival Horizon',
        tagline: 'Affiches bilingues, stories et programmes accessibles',
        shortDescription:
          '45 modèles sociaux accessibles pour festivals, collectes et fêtes de quartier avec espaces EN/FR prêts à l’emploi.',
        description:
          'Lancez votre prochain événement inclusif en moins d’une heure. Chaque modèle respecte les contrastes WCAG AA, prévoit l’expansion du texte français et intègre des cartes d’accessibilité prêtes à remplir.',
        highlights: [
          'Système Figma auto-layout + liens Canva directs',
          'Contrastes vérifiés et marges bilingues testées',
          'Formats Instagram, LinkedIn, affiche et newsletter',
          'Cartes infos accessibilité (PMR, LSF, sous-titres)',
        ],
        inclusiveEventTag: 'Festival communautaire',
        imageAlt: 'Amis divers souriants profitant d’un festival en plein air au coucher du soleil',
      },
    },
  },
  {
    id: 'ds-07',
    slug: 'aurora-gradient-motion-backdrops',
    category: 'video',
    pricePersonalCents: 1800,
    priceCommercialCents: 4600,
    formats: ['4K MP4', 'WebM Loop', 'CSS Tokens'],
    fileSizeMb: 740,
    itemCount: 20,
    releaseDate: '2026-10-14',
    featured: false,
    assetKey: 'aurora-gradient-motion-backdrops.zip',
    artwork: {
      variant: 'editorial-gradient',
      gradientFrom: '#FF5E62',
      gradientVia: '#FF9966',
      gradientTo: '#7C3AED',
      accentLabel: '20 Motion Loops',
      motif: 'sunburst',
    },
    i18n: {
      en: {
        title: 'Aurora Gradient Backdrops',
        tagline: 'Luminous slow-drift loops for keynotes & livestreams',
        shortDescription:
          '20 silky gradient motion loops designed with calm low-flash transitions suitable for sensory-friendly broadcasts.',
        description:
          'Give town halls, online workshops, and podcast video feeds a vibrant yet gentle visual anchor. Every loop avoids harsh strobing and ships with matching CSS gradient variables so your web pages and slides stay unified.',
        highlights: [
          '20 seamless 30-second 4K MP4 & lightweight WebM loops',
          'Zero-flash sensory-friendly motion pacing',
          'Matching hex & CSS custom property palette sheet',
          'High-contrast dark and light text-safe zones',
        ],
        inclusiveEventTag: 'Sensory-Friendly',
        imageAlt: 'Luminous coral, amber, and violet gradient artwork representing sensory-friendly motion loops',
      },
      fr: {
        title: 'Fonds Animés Aurora Gradient',
        tagline: 'Dégradés fluides et apaisants pour conférences et lives',
        shortDescription:
          '20 boucles vidéo lumineuses à transitions douces, adaptées aux diffusions respectueuses de la sensibilité sensorielle.',
        description:
          'Donnez une identité colorée mais reposante à vos ateliers en ligne, conférences et podcasts vidéo. Sans flash brusque, avec variables CSS coordonnées pour harmoniser site web et présentations.',
        highlights: [
          '20 boucles 4K MP4 et WebM légères de 30 secondes',
          'Rythme visuel doux sans clignotement',
          'Palette hex et tokens CSS assortis inclus',
          'Zones de texte à contraste élevé',
        ],
        inclusiveEventTag: 'Sensible & accessible',
        imageAlt: 'Illustration en dégradé corail, ambre et violet pour boucles vidéo lumineuses',
      },
    },
  },
  {
    id: 'ds-08',
    slug: 'pride-spectrum-brand-cards',
    category: 'templates',
    pricePersonalCents: 2100,
    priceCommercialCents: 5400,
    formats: ['Figma', 'Google Slides', 'PNG/SVG'],
    fileSizeMb: 260,
    itemCount: 36,
    releaseDate: '2026-10-05',
    featured: false,
    assetKey: 'pride-spectrum-brand-cards.zip',
    artwork: {
      variant: 'editorial-gradient',
      gradientFrom: '#7C3AED',
      gradientVia: '#0891B2',
      gradientTo: '#FF9966',
      accentLabel: '36 Editable Cards',
      motif: 'prism',
    },
    i18n: {
      en: {
        title: 'Spectrum Community Deck',
        tagline: 'Vibrant slide decks & quote cards for inclusive voices',
        shortDescription:
          '36 modern presentation slides, testimonial cards, and event agenda layouts built for clarity and warmth.',
        description:
          'Turn community stories, annual recaps, and partner pitches into joyful visual decks without starting from a blank slide. Designed for fast customization in Figma or Google Slides with balanced typographic grids.',
        highlights: [
          '24 slide deck layouts (16:9) with data callouts',
          '12 quote & member spotlight social cards',
          'Bilingual EN/FR sample copy included',
          'Clean vector divider shapes and chart swatches',
        ],
        inclusiveEventTag: 'Community Voices',
        imageAlt: 'Colorful violet, sky teal, and tangerine prism gradient cover for Spectrum Community Deck',
      },
      fr: {
        title: 'Deck Communauté Spectrum',
        tagline: 'Diapositives et cartes citations pour porter chaque voix',
        shortDescription:
          '36 mises en page modernes de présentations, témoignages et programmes événementiels clairs et chaleureux.',
        description:
          'Transformez vos bilans associatifs, histoires membres et dossiers partenaires en présentations vibrantes prêtes à personnaliser dans Figma ou Google Slides.',
        highlights: [
          '24 diapositives (16:9) avec blocs chiffres clés',
          '12 cartes citations et portraits communautaires',
          'Exemples de textes bilingues EN/FR inclus',
          'Formes vectorielles et nuancier harmonisé',
        ],
        inclusiveEventTag: 'Voix de la communauté',
        imageAlt: 'Visuel dégradé violet, turquoise et mandarine du pack Deck Communauté Spectrum',
      },
    },
  },
  {
    id: 'ds-09',
    slug: 'warm-chimes-transition-sfx',
    category: 'audio',
    pricePersonalCents: 1500,
    priceCommercialCents: 3900,
    formats: ['WAV 24-bit', 'AIFF', 'Cue Sheet'],
    fileSizeMb: 340,
    itemCount: 55,
    releaseDate: '2026-09-24',
    featured: false,
    assetKey: 'warm-chimes-transition-sfx.zip',
    artwork: {
      variant: 'editorial-gradient',
      gradientFrom: '#0891B2',
      gradientVia: '#FF5E62',
      gradientTo: '#FF9966',
      accentLabel: '55 Studio SFX',
      motif: 'waves',
    },
    i18n: {
      en: {
        title: 'Warm Chimes & Crowd SFX',
        tagline: 'Friendly UI pops, applause swells, and acoustic cues',
        shortDescription:
          '55 crisp audio cues combining gentle marimba chimes, natural room applause, and joyful celebratory swells.',
        description:
          'Replace harsh airhorns with inviting sound design. Recorded with wooden percussion, warm synth bells, and organic crowd cheers so event livestreams, onboarding reels, and podcast transitions feel unmistakably human.',
        highlights: [
          '25 warm marimba & chime transition cues',
          '15 authentic applause & cheer ambiences',
          '15 soft UI clicks, reveals, and chapter pops',
          'Normalized to -14 LUFS for instant drag-and-drop',
        ],
        inclusiveEventTag: 'Celebration Audio',
        imageAlt: 'Teal, coral, and amber acoustic wave gradient cover representing Warm Chimes and Crowd SFX',
      },
      fr: {
        title: 'Carillons Doux & Ambiances Foule',
        tagline: 'Sons conviviaux, applaudissements naturels et repères doux',
        shortDescription:
          '55 effets sonores nets mêlant marimba chaleureux, applaudissements naturels et transitions festives subtiles.',
        description:
          'Remplacez les effets agressifs par un design sonore accueillant. Enregistré avec percussions bois, carillons doux et vraies ambiances de salle pour des transitions vidéo et podcast profondément humaines.',
        highlights: [
          '25 transitions marimba et carillons chaleureux',
          '15 ambiances naturelles d’applaudissements',
          '15 sons discrets pour chapitres et interfaces',
          'Normalisé à −14 LUFS prêt à glisser-déposer',
        ],
        inclusiveEventTag: 'Son festif',
        imageAlt: 'Illustration d’ondes turquoise, corail et ambre pour les effets sonores Carillons Doux',
      },
    },
  },
  {
    id: 'ds-10',
    slug: 'bilingual-event-welcome-pack',
    category: 'templates',
    pricePersonalCents: 2500,
    priceCommercialCents: 6500,
    formats: ['Canva', 'Figma', 'Print PDF'],
    fileSizeMb: 410,
    itemCount: 30,
    releaseDate: '2026-12-10',
    featured: false,
    assetKey: 'bilingual-event-welcome-pack.zip',
    artwork: {
      variant: 'editorial-gradient',
      gradientFrom: '#FF9966',
      gradientVia: '#7C3AED',
      gradientTo: '#0891B2',
      accentLabel: 'EN + FR Ready',
      motif: 'frames',
    },
    i18n: {
      en: {
        title: 'Bilingual Welcome Kit',
        tagline: 'Name badges, wayfinding signs, and digital tickets',
        shortDescription:
          '30 print-and-screen templates engineered for bilingual English/French gatherings with clear icons and large type.',
        description:
          'Make every guest feel immediately at home. Includes crisp directional signage, pronoun-friendly badge layouts, QR check-in passes, and accessible seating cards formatted for both US Letter and A4 paper.',
        highlights: [
          'US Letter & A4 print-ready PDFs with bleed',
          'Editable pronoun & preferred-language badge fields',
          'High-legibility wayfinding arrows & quiet-zone signs',
          'Digital wallet-style welcome pass layouts',
        ],
        inclusiveEventTag: 'Bilingual Hosting',
        imageAlt: 'Vibrant tangerine, violet, and sky teal geometric frame artwork for Bilingual Welcome Kit',
      },
      fr: {
        title: 'Kit d’Accueil Bilingue',
        tagline: 'Badges, signalétique claire et billets numériques',
        shortDescription:
          '30 modèles print et écran pensés pour les événements franco-anglais avec pictogrammes clairs et grande lisibilité.',
        description:
          'Offrez un accueil chaleureux dès l’arrivée. Inclut des panneaux directionnels lisibles, badges personnalisables, passes d’entrée QR et cartes d’accessibilité prêts en formats A4 et US Letter.',
        highlights: [
          'PDF prêts à imprimer aux formats A4 et US Letter',
          'Champs éditables pronoms et langues parlées',
          'Signalétique lisible et cartes zones calmes',
          'Billets d’accueil numériques élégants',
        ],
        inclusiveEventTag: 'Accueil bilingue',
        imageAlt: 'Visuel géométrique mandarine, violet et turquoise du Kit d’Accueil Bilingue',
      },
    },
  },
];

export class InMemoryProductRepository implements IProductRepository {
  constructor(private readonly products: Product[] = CATALOG_PRODUCTS) {}

  getAll(): Product[] {
    return this.products;
  }

  getBySlug(slug: string): Product | undefined {
    return this.products.find((p) => p.slug === slug);
  }

  getById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getByCategory(category: ProductCategory): Product[] {
    return this.products.filter((p) => p.category === category);
  }

  getFeatured(): Product[] {
    return this.products.filter((p) => p.featured);
  }
}

export const productRepository: IProductRepository = new InMemoryProductRepository();

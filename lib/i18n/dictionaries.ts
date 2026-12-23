import type { Locale } from '@/lib/domain/types';

export interface Dictionary {
  localeLabel: string;
  brand: string;
  siteTitle: string;
  siteDescription: string;
  nav: {
    shop: string;
    collections: string;
    library: string;
    docs: string;
    bag: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    trustLine: string;
    imageAlt: string;
  };
  catalog: {
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    searchLabel: string;
    sortLabel: string;
    sortOptions: {
      featured: string;
      priceAsc: string;
      priceDesc: string;
      sizeDesc: string;
    };
    categories: {
      all: string;
      video: string;
      photo: string;
      audio: string;
      templates: string;
    };
    resultsCount: (count: number) => string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    quickAdd: string;
    viewDetails: string;
    featuredLabel: string;
    fromPrice: string;
    filesLabel: string;
    bundleNote: string;
  };
  pdp: {
    backToShop: string;
    licenseHeading: string;
    personalLabel: string;
    personalDesc: string;
    commercialLabel: string;
    commercialDesc: string;
    addToBag: string;
    addedFeedback: string;
    instantDeliveryNote: string;
    whatsIncluded: string;
    specsHeading: string;
    formatLabel: string;
    sizeLabel: string;
    itemsLabel: string;
    releaseLabel: string;
    licenseLabel: string;
    relatedHeading: string;
    bundleCalloutTitle: string;
    bundleCalloutBody: string;
    previewLabel: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    continueShopping: string;
    remove: string;
    decrease: string;
    increase: string;
    subtotal: string;
    bundleDiscount: string;
    total: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    checkoutButton: string;
    checkingOut: string;
    secureNote: string;
    bundleUpsell: (remaining: number) => string;
    bundleUnlocked: string;
    setupBannerTitle: string;
    setupBannerBody: string;
    close: string;
  };
  story: {
    kicker: string;
    heading: string;
    body: string;
    pillars: {
      title: string;
      body: string;
    }[];
    cta: string;
  };
  checkout: {
    successTitle: string;
    successSubtitle: string;
    loadingReceipt: string;
    orderReference: string;
    sentTo: string;
    downloadButton: string;
    expiresIn: string;
    emailDispatchNote: string;
    saveToLibrary: string;
    backToShop: string;
    missingSessionTitle: string;
    missingSessionBody: string;
    errorTitle: string;
    cancelTitle: string;
    cancelBody: string;
    returnToShop: string;
  };
  library: {
    heading: string;
    subheading: string;
    signInTitle: string;
    signInBody: string;
    signInCta: string;
    connectNoticeTitle: string;
    connectNoticeBody: string;
    emptyTitle: string;
    emptyBody: string;
    browseCatalog: string;
    signOut: string;
    ordersCount: (count: number) => string;
    downloadsRemaining: string;
    downloadNow: string;
    licenseTier: string;
  };
  docs: {
    heading: string;
    subheading: string;
    tabs: {
      users: string;
      developers: string;
      agents: string;
      faq: string;
    };
    usersIntro: string;
    devsIntro: string;
    agentsIntro: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  footer: {
    tagline: string;
    shopHeading: string;
    resourcesHeading: string;
    legalHeading: string;
    allProducts: string;
    docsHub: string;
    libraryLink: string;
    sitemapLink: string;
    llmsLink: string;
    privacy: string;
    terms: string;
    accessibility: string;
    copyright: string;
    languageLabel: string;
  };
  toast: {
    addedToBag: (title: string) => string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    localeLabel: 'English',
    brand: 'Dailycious Studio',
    siteTitle: 'Dailycious Studio – Inclusive Event Multimedia Kits',
    siteDescription:
      'Shop 10 colorful virtual multimedia packs celebrating joyful, inclusive social events. Instant signed downloads, Stripe Checkout, and bilingual support.',
    nav: {
      shop: 'Shop',
      collections: 'Collections',
      library: 'Library',
      docs: 'Docs',
      bag: 'Bag',
    },
    hero: {
      kicker: 'Digital media for joyful gatherings',
      headline: 'Bright, inclusive visuals built for every celebration',
      subheading:
        'Ten studio-crafted video loops, photo LUTs, upbeat soundscapes, and event templates made for real communities. Secure Stripe Checkout and instant download links delivered straight to your inbox.',
      primaryCta: 'Explore 10 Kits',
      secondaryCta: 'Read Docs',
      trustLine: 'Instant download · Signed 7-day links · Personal & commercial licenses',
      imageAlt: 'Diverse smiling friends celebrating together at a golden hour rooftop festival with warm string lights',
    },
    catalog: {
      heading: 'The Multimedia Collection',
      subheading:
        'Pick any pack for personal storytelling or upgrade to a commercial event license. Add 2+ packs to unlock 15% off automatically.',
      searchPlaceholder: 'Search kits or formats…',
      searchLabel: 'Search multimedia products',
      sortLabel: 'Sort products',
      sortOptions: {
        featured: 'Featured',
        priceAsc: 'Price: Low to High',
        priceDesc: 'Price: High to Low',
        sizeDesc: 'Largest Bundle',
      },
      categories: {
        all: 'All Kits',
        video: 'Video Motion',
        photo: 'Photo & LUTs',
        audio: 'Audio Packs',
        templates: 'Templates',
      },
      resultsCount: (count) => (count === 1 ? '1 digital kit' : `${count} digital kits`),
      emptyTitle: 'No matching kits found',
      emptyBody: 'Try another search term or switch back to all categories.',
      resetFilters: 'Reset filters',
      quickAdd: 'Add',
      viewDetails: 'View kit',
      featuredLabel: 'Featured',
      fromPrice: 'From',
      filesLabel: 'files',
      bundleNote: '15% off 2+ kits applied in bag',
    },
    pdp: {
      backToShop: 'Back to all kits',
      licenseHeading: 'Choose your license',
      personalLabel: 'Personal',
      personalDesc: 'Community posts, personal projects, non-commercial event recaps.',
      commercialLabel: 'Commercial Event',
      commercialDesc: 'Client productions, brand campaigns, ticketed events, and broadcast.',
      addToBag: 'Add to Bag',
      addedFeedback: 'Added to Bag',
      instantDeliveryNote: 'Instant download portal + receipt email right after Stripe Checkout.',
      whatsIncluded: 'Inside this kit',
      specsHeading: 'Technical details',
      formatLabel: 'Formats',
      sizeLabel: 'Download size',
      itemsLabel: 'Assets included',
      releaseLabel: 'Updated',
      licenseLabel: 'Selected license',
      relatedHeading: 'Pair with another kit',
      bundleCalloutTitle: 'Save 15% when bundling',
      bundleCalloutBody: 'Combine any two or more multimedia kits in your bag for automatic savings at checkout.',
      previewLabel: 'Colorway & Mood Preview',
    },
    cart: {
      title: 'Your Bag',
      emptyTitle: 'Your bag is empty',
      emptyBody: 'Browse our 10 inclusive multimedia kits to build your event bundle.',
      continueShopping: 'Browse Kits',
      remove: 'Remove',
      decrease: 'Decrease quantity',
      increase: 'Increase quantity',
      subtotal: 'Subtotal',
      bundleDiscount: 'Bundle discount (15%)',
      total: 'Total',
      emailLabel: 'Receipt & download email',
      emailPlaceholder: 'you@example.com',
      emailError: 'Please enter a valid email address to receive your instant download links.',
      checkoutButton: 'Checkout with Stripe',
      checkingOut: 'Preparing secure checkout…',
      secureNote: 'PCI-light hosted Stripe Checkout · Instant Resend email receipt with expiring signed links.',
      bundleUpsell: (remaining) =>
        `Add ${remaining} more ${remaining === 1 ? 'kit' : 'kits'} to unlock 15% off your bundle.`,
      bundleUnlocked: '15% multi-kit bundle discount applied.',
      setupBannerTitle: 'Stripe Checkout setup required',
      setupBannerBody:
        'Live card processing activates as soon as STRIPE_SECRET_KEY and RESEND_API_KEY are configured in your environment secrets. No charge was made.',
      close: 'Close bag',
    },
    story: {
      kicker: 'Built for real people & open collaboration',
      heading: 'Joyful assets, instant delivery, open-source foundations',
      body: 'Every pack in Dailycious Studio is designed around accessible, welcoming gatherings—paired with tamper-proof digital fulfillment and clean architecture documented for creators, developers, and AI agents.',
      pillars: [
        {
          title: '01. Instant Signed Delivery',
          body: 'Right after Stripe confirms payment, our webhook mints HMAC-signed download links and emails your receipt via Resend in English or French.',
        },
        {
          title: '02. Inclusive Event Focus',
          body: 'Warm color grading, accessible typography, and authentic photography celebrating multicultural, intergenerational, and disability-positive moments.',
        },
        {
          title: '03. Open Community Architecture',
          body: 'Built with Repository, Strategy, Factory, Adapter, and Observer patterns—fully documented for fast GitHub onboarding.',
        },
      ],
      cta: 'Explore Developer & Agent Docs',
    },
    checkout: {
      successTitle: 'Thank you for your order!',
      successSubtitle: 'Your digital multimedia kits are ready to download immediately.',
      loadingReceipt: 'Verifying your Stripe Checkout session…',
      orderReference: 'Order reference',
      sentTo: 'Receipt emailed to',
      downloadButton: 'Download kit',
      expiresIn: 'Links remain valid for 7 days',
      emailDispatchNote: 'We sent a copy of these signed download links to your inbox via Resend.',
      saveToLibrary: 'Sign in with Google to save to Library',
      backToShop: 'Return to Storefront',
      missingSessionTitle: 'No checkout session found',
      missingSessionBody:
        'Complete a Stripe Checkout purchase to unlock your signed instant download links here and in your inbox.',
      errorTitle: 'Unable to verify checkout session',
      cancelTitle: 'Checkout canceled',
      cancelBody: 'Your bag is still saved whenever you are ready to complete your order.',
      returnToShop: 'Back to Shop',
    },
    library: {
      heading: 'My Digital Library',
      subheading: 'Sign in with Google to view past orders, download counts, and fresh links across devices.',
      signInTitle: 'Access your purchased kits',
      signInBody: 'Your orders and language preference stay safely linked to your Google account in Firebase Firestore.',
      signInCta: 'Sign in with Google',
      connectNoticeTitle: 'Firebase setup pending',
      connectNoticeBody:
        'Complete the interactive Firebase setup step to activate Google Sign-In and persistent Firestore libraries. Guest email download links already work independently.',
      emptyTitle: 'No saved orders yet',
      emptyBody: 'Once you complete a purchase while signed in, every kit will appear here for easy re-downloads.',
      browseCatalog: 'Explore 10 Kits',
      signOut: 'Sign out',
      ordersCount: (count) => (count === 1 ? '1 order' : `${count} orders`),
      downloadsRemaining: 'Downloads left',
      downloadNow: 'Download',
      licenseTier: 'License',
    },
    docs: {
      heading: 'Documentation Hub',
      subheading: 'Complete guides for shoppers, open-source contributors, and AI coding agents.',
      tabs: {
        users: 'For Buyers',
        developers: 'For Developers',
        agents: 'For AI Agents',
        faq: 'FAQ',
      },
      usersIntro:
        'Everything you need to know about choosing a license, completing secure Stripe Checkout, receiving instant Resend emails, and downloading your multimedia packs.',
      devsIntro:
        'Dailycious Studio separates domain logic, persistence repositories, payment/email strategies, and UI components so contributors can extend safely and test without live secrets.',
      agentsIntro:
        'Repository conventions, validation gates, i18n parity rules, and security boundaries for automated coding agents working on this codebase.',
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'How fast do I receive my download links?',
          a: 'Immediately after Stripe confirms your payment, you get one-click download links on the confirmation screen and an instant receipt email sent via Resend in your chosen language (English or French).',
        },
        {
          q: 'What is the difference between Personal and Commercial Event licenses?',
          a: 'Personal covers individual projects, community sharing, and non-profit recaps. Commercial Event covers client deliverables, sponsored campaigns, ticketed gatherings, and broadcast distribution.',
        },
        {
          q: 'Do I get a discount when buying multiple kits?',
          a: 'Yes! Adding any 2 or more multimedia kits to your bag automatically applies a 15% bundle discount on both the storefront and the authoritative Stripe server calculation.',
        },
        {
          q: 'How long are signed download links valid?',
          a: 'Email and confirmation links are cryptographically signed with HMAC-SHA256 and stay active for 7 days. Signed-in Google users can also revisit their Firestore Library.',
        },
        {
          q: 'Can I switch languages without losing my bag?',
          a: 'Yes. Toggle between English and French at any time—your cart items, chosen licenses, and email checkout locale update seamlessly.',
        },
      ],
    },
    footer: {
      tagline: 'Inclusive virtual multimedia kits with instant signed delivery.',
      shopHeading: 'Shop',
      resourcesHeading: 'Resources',
      legalHeading: 'Standards & Policies',
      allProducts: 'All 10 Kits',
      docsHub: 'Documentation',
      libraryLink: 'My Library',
      sitemapLink: 'XML Sitemap',
      llmsLink: 'AI Manifest (llms.txt)',
      privacy: 'Privacy Policy',
      terms: 'License Terms',
      accessibility: 'WCAG AA Accessibility',
      copyright: '© 2026 Dailycious Studio · Published at myshop.ai.studio',
      languageLabel: 'Language',
    },
    toast: {
      addedToBag: (title) => `Added "${title}" to your bag`,
    },
  },
  fr: {
    localeLabel: 'Français',
    brand: 'Dailycious Studio',
    siteTitle: 'Dailycious Studio – Kits Multimédias Inclusifs',
    siteDescription:
      'Découvrez 10 packs multimédias colorés célébrant des événements sociaux joyeux et inclusifs. Paiement Stripe sécurisé et téléchargements instantanés.',
    nav: {
      shop: 'Boutique',
      collections: 'Collections',
      library: 'Bibliothèque',
      docs: 'Docs',
      bag: 'Panier',
    },
    hero: {
      kicker: 'Médias numériques pour fêtes joyeuses',
      headline: 'Des visuels lumineux et inclusifs pour chaque célébration',
      subheading:
        'Dix packs studio de boucles vidéo, LUT photo, ambiances sonores et modèles événementiels conçus pour de vraies communautés. Paiement Stripe sécurisé et liens de téléchargement instantanés par e-mail.',
      primaryCta: 'Découvrir les 10 kits',
      secondaryCta: 'Lire la doc',
      trustLine: 'Téléchargement immédiat · Liens signés 7 jours · Licences perso et commerciale',
      imageAlt:
        'Amis souriants et divers célébrant ensemble un festival sur un toit au coucher du soleil sous des guirlandes lumineuses',
    },
    catalog: {
      heading: 'La Collection Multimédia',
      subheading:
        'Choisissez une licence personnelle ou commerciale événementielle. Ajoutez 2 kits ou plus pour obtenir automatiquement 15 % de réduction.',
      searchPlaceholder: 'Rechercher un kit…',
      searchLabel: 'Rechercher des produits multimédias',
      sortLabel: 'Trier les produits',
      sortOptions: {
        featured: 'Sélection',
        priceAsc: 'Prix croissant',
        priceDesc: 'Prix décroissant',
        sizeDesc: 'Plus grand pack',
      },
      categories: {
        all: 'Tous les kits',
        video: 'Vidéo',
        photo: 'Photo & LUT',
        audio: 'Audio',
        templates: 'Modèles',
      },
      resultsCount: (count) => (count === 1 ? '1 kit numérique' : `${count} kits numériques`),
      emptyTitle: 'Aucun kit trouvé',
      emptyBody: 'Essayez un autre mot-clé ou revenez à toutes les catégories.',
      resetFilters: 'Réinitialiser',
      quickAdd: 'Ajouter',
      viewDetails: 'Voir le kit',
      featuredLabel: 'Vedette',
      fromPrice: 'Dès',
      filesLabel: 'fichiers',
      bundleNote: '−15 % dès 2 kits appliqués dans le panier',
    },
    pdp: {
      backToShop: 'Retour aux kits',
      licenseHeading: 'Choisissez votre licence',
      personalLabel: 'Personnelle',
      personalDesc: 'Publications communautaires, projets personnels et souvenirs non commerciaux.',
      commercialLabel: 'Événement commercial',
      commercialDesc: 'Productions clients, campagnes de marque, événements payants et diffusion.',
      addToBag: 'Ajouter au panier',
      addedFeedback: 'Ajouté au panier',
      instantDeliveryNote: 'Portail de téléchargement immédiat + reçu e-mail après paiement Stripe.',
      whatsIncluded: 'Contenu du kit',
      specsHeading: 'Détails techniques',
      formatLabel: 'Formats',
      sizeLabel: 'Taille',
      itemsLabel: 'Fichiers inclus',
      releaseLabel: 'Mis à jour',
      licenseLabel: 'Licence choisie',
      relatedHeading: 'À associer avec',
      bundleCalloutTitle: '−15 % en pack',
      bundleCalloutBody: 'Combinez deux kits multimédias ou plus dans votre panier pour une remise automatique.',
      previewLabel: 'Aperçu de la palette',
    },
    cart: {
      title: 'Votre panier',
      emptyTitle: 'Votre panier est vide',
      emptyBody: 'Explorez nos 10 kits multimédias inclusifs pour créer votre pack.',
      continueShopping: 'Voir les kits',
      remove: 'Retirer',
      decrease: 'Diminuer la quantité',
      increase: 'Augmenter la quantité',
      subtotal: 'Sous-total',
      bundleDiscount: 'Remise pack (15 %)',
      total: 'Total',
      emailLabel: 'E-mail de reçu et téléchargement',
      emailPlaceholder: 'vous@exemple.fr',
      emailError: 'Veuillez saisir une adresse e-mail valide pour recevoir vos liens de téléchargement.',
      checkoutButton: 'Payer avec Stripe',
      checkingOut: 'Préparation du paiement sécurisé…',
      secureNote: 'Paiement Stripe hébergé · Reçu e-mail Resend instantané avec liens signés temporaires.',
      bundleUpsell: (remaining) =>
        `Ajoutez encore ${remaining} ${remaining === 1 ? 'kit' : 'kits'} pour débloquer 15 % de remise.`,
      bundleUnlocked: 'Remise multi-kits de 15 % appliquée.',
      setupBannerTitle: 'Configuration Stripe Checkout requise',
      setupBannerBody:
        'Le paiement réel s’active dès que STRIPE_SECRET_KEY et RESEND_API_KEY sont définis dans vos secrets. Aucun montant n’a été débité.',
      close: 'Fermer le panier',
    },
    story: {
      kicker: 'Pensé pour la communauté & l’open source',
      heading: 'Des médias joyeux, livraison immédiate, code ouvert',
      body: 'Chaque pack Dailycious Studio célèbre des rassemblements accessibles et chaleureux, avec une distribution sécurisée et une architecture claire documentée pour les créateurs, développeurs et agents IA.',
      pillars: [
        {
          title: '01. Livraison signée immédiate',
          body: 'Dès la confirmation Stripe, notre webhook génère des liens HMAC signés et envoie votre reçu en français ou en anglais via Resend.',
        },
        {
          title: '02. Événements inclusifs',
          body: 'Étalonnage lumineux, typographie accessible et visuels authentiques célébrant la diversité et le partage.',
        },
        {
          title: '03. Architecture ouverte',
          body: 'Conçu avec les patrons Repository, Strategy, Factory, Adapter et Observer pour faciliter les contributions GitHub.',
        },
      ],
      cta: 'Explorer la doc développeur et IA',
    },
    checkout: {
      successTitle: 'Merci pour votre commande !',
      successSubtitle: 'Vos kits multimédias sont prêts à être téléchargés immédiatement.',
      loadingReceipt: 'Vérification de votre session Stripe Checkout…',
      orderReference: 'Référence commande',
      sentTo: 'Reçu envoyé à',
      downloadButton: 'Télécharger le kit',
      expiresIn: 'Liens valides pendant 7 jours',
      emailDispatchNote: 'Une copie de ces liens signés a été envoyée dans votre boîte mail via Resend.',
      saveToLibrary: 'Se connecter avec Google pour sauvegarder',
      backToShop: 'Retour à la boutique',
      missingSessionTitle: 'Aucune session trouvée',
      missingSessionBody:
        'Finalisez une commande Stripe Checkout pour débloquer vos liens signés ici et dans votre boîte e-mail.',
      errorTitle: 'Impossible de vérifier la commande',
      cancelTitle: 'Paiement annulé',
      cancelBody: 'Votre panier reste sauvegardé dès que vous souhaitez finaliser la commande.',
      returnToShop: 'Retour à la boutique',
    },
    library: {
      heading: 'Ma Bibliothèque',
      subheading: 'Connectez-vous avec Google pour retrouver vos achats, compteurs et nouveaux liens.',
      signInTitle: 'Accédez à vos kits achetés',
      signInBody: 'Vos commandes et votre langue préférée sont liés à votre compte Google dans Firebase Firestore.',
      signInCta: 'Continuer avec Google',
      connectNoticeTitle: 'Configuration Firebase en attente',
      connectNoticeBody:
        'Finalisez l’étape Firebase pour activer la connexion Google et la bibliothèque Firestore. Les liens envoyés par e-mail fonctionnent déjà indépendamment.',
      emptyTitle: 'Aucune commande enregistrée',
      emptyBody: 'Une fois connecté et après achat, chaque kit apparaîtra ici pour un re-téléchargement facile.',
      browseCatalog: 'Découvrir les 10 kits',
      signOut: 'Se déconnecter',
      ordersCount: (count) => (count === 1 ? '1 commande' : `${count} commandes`),
      downloadsRemaining: 'Téléchargements restants',
      downloadNow: 'Télécharger',
      licenseTier: 'Licence',
    },
    docs: {
      heading: 'Centre de Documentation',
      subheading: 'Guides complets pour les acheteurs, développeurs open source et agents IA.',
      tabs: {
        users: 'Acheteurs',
        developers: 'Développeurs',
        agents: 'Agents IA',
        faq: 'FAQ',
      },
      usersIntro:
        'Tout savoir sur le choix de licence, le paiement Stripe sécurisé, la réception instantanée via Resend et vos téléchargements.',
      devsIntro:
        'Dailycious Studio sépare logique métier, dépôts de données, stratégies paiement/e-mail et interface pour faciliter la maintenance et les tests.',
      agentsIntro:
        'Conventions du dépôt, règles de parité bilingue, sécurité et vérifications pour les agents de code collaborant sur le projet.',
      faqHeading: 'Questions Fréquentes',
      faqs: [
        {
          q: 'À quelle vitesse vais-je recevoir mes liens de téléchargement ?',
          a: 'Immédiatement après confirmation Stripe, les liens apparaissent sur l’écran de confirmation et un e-mail Resend vous est envoyé dans la langue choisie (anglais ou français).',
        },
        {
          q: 'Quelle différence entre licence Personnelle et Événement commercial ?',
          a: 'La licence Personnelle couvre vos projets individuels et communautaires non lucratifs. La licence Commerciale couvre les missions clients, campagnes et événements payants.',
        },
        {
          q: 'Proposez-vous une remise pour plusieurs kits ?',
          a: 'Oui ! Dès 2 kits dans le panier, une remise de 15 % est appliquée automatiquement côté interface et vérifiée côté serveur.',
        },
        {
          q: 'Combien de temps les liens signés restent-ils valides ?',
          a: 'Les liens sont signés cryptographiquement (HMAC-SHA256) et restent valides 7 jours. Les utilisateurs connectés peuvent aussi retrouver leurs achats dans Ma Bibliothèque.',
        },
        {
          q: 'Puis-je changer de langue sans perdre mon panier ?',
          a: 'Oui. Basculez entre français et anglais à tout moment : votre panier, vos licences et la langue de facturation sont conservés.',
        },
      ],
    },
    footer: {
      tagline: 'Kits multimédias inclusifs à livraison signée instantanée.',
      shopHeading: 'Boutique',
      resourcesHeading: 'Ressources',
      legalHeading: 'Standards & Politiques',
      allProducts: 'Les 10 kits',
      docsHub: 'Documentation',
      libraryLink: 'Ma Bibliothèque',
      sitemapLink: 'Plan du site XML',
      llmsLink: 'Manifeste IA (llms.txt)',
      privacy: 'Confidentialité',
      terms: 'Conditions de licence',
      accessibility: 'Accessibilité WCAG AA',
      copyright: '© 2026 Dailycious Studio · Publié sur myshop.ai.studio',
      languageLabel: 'Langue',
    },
    toast: {
      addedToBag: (title) => `« ${title} » ajouté au panier`,
    },
  },
};

export function normalizeLocale(input?: string | null): Locale {
  if (!input) return 'en';
  const normalized = input.toLowerCase().trim();
  if (normalized.startsWith('fr')) return 'fr';
  return 'en';
}

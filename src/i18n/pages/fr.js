// Textes des pages autres que l'accueil (français)
export default {
  // Titles and descriptions shown by search engines
  meta: {
    home: {
      title: "Développeur web, graphiste et monteur vidéo à N'Djamena | Willy Dev",
      description: "Willy Dev crée vos applications web et mobiles, sites internet, logos et identités visuelles, et réalise vos montages vidéo à N'Djamena, Tchad. Devis gratuit."
    },
    portfolio: {
      title: "Portfolio : sites, applications, design et vidéo | Willy Dev",
      description: "Toutes les réalisations de Willy Dev à N'Djamena : sites internet et applications web et mobiles, logos et identités visuelles, montages vidéo."
    },
    quote: {
      title: "Estimez le prix de votre site ou application en FCFA | Willy Dev",
      description: "Estimation gratuite et immédiate du prix d'un site internet, d'une application, d'un logo ou d'un montage vidéo à N'Djamena. Devis précis sur WhatsApp."
    },
    booking: {
      title: "Réserver un appel découverte gratuit | Willy Dev",
      description: "Réservez un appel gratuit de 15 minutes avec Willy Dev pour parler de votre site, application, logo ou vidéo. N'Djamena, Tchad."
    },
    audit: {
      title: "Audit gratuit de votre site : vitesse, Google, mobile | Willy Dev",
      description: "Testez gratuitement votre site : vitesse sur mobile, référencement Google, accessibilité et sécurité. Rapport immédiat et conseils d'un développeur à N'Djamena."
    }
  },
  // Service pages
  sp: {
    quote: "Demander un devis gratuit",
    estimate: "Estimer le prix en ligne",
    prices: "Tarifs",
    from: "dès",
    options: "En option",
    note: "Prix de départ indicatifs. Le devis précis est gratuit.",
    portfolio: "Voir tout le portfolio",
    faq: "Questions fréquentes",
    read: "À lire aussi :",
    others: "Mes autres services",
    home: "Accueil"
  },
  dateLocale: 'fr-FR',
  pf: {
    made: "{category} réalisé pour {client}",
    eyebrow: 'Portfolio', title: 'Toutes mes réalisations', jump: 'Sections du portfolio', soon: 'Bientôt', all: 'Tous',
    text: 'Sites internet et applications web et mobiles, design graphique et montage vidéo : une sélection de projets réalisés pour mes clients.',
    sectionDev: 'Développement', sectionDesign: 'Design graphique', sectionVideo: 'Montage vidéo', sectionBa: 'Avant / après',
    devEyebrow: 'Développement', devTitle: 'Sites internet et applications web & mobiles', devText: 'Sites vitrines, e-commerce, applications web et mobiles, tableaux de bord et API.',
    designEyebrow: 'Design graphique', designTitle: 'Visuels, flyers et supports de communication', designText: 'Publications et couvertures pour les réseaux sociaux, flyers, cartes de visite et identités visuelles.',
    designEmptyTitle: 'Réalisations bientôt en ligne', designEmptyText: 'Les logos, identités visuelles et supports graphiques réalisés pour mes clients arrivent ici très bientôt.',
    videoEyebrow: 'Montage vidéo', videoTitle: 'Spots, clips et vidéos pour les réseaux', videoText: 'Montage, motion design, spots publicitaires et contenus courts pour Facebook, Instagram et TikTok.',
    videoEmptyTitle: 'Vidéos bientôt en ligne', videoEmptyText: 'Les spots publicitaires, clips et montages réalisés pour mes clients arrivent ici très bientôt.',
    baEyebrow: 'Avant / après', baTitle: 'La différence, en un coup de curseur', baText: 'Faites glisser le curseur pour comparer la version d’origine et le résultat.',
    baBefore: 'Avant', baAfter: 'Après', baCompare: 'Comparer avant et après : {title}',
    cta: 'Discutons de votre projet', close: 'Fermer', play: 'Lire la vidéo : {title}', zoom: 'Agrandir : {title}',
  },
  notFound: { title: 'Page introuvable', text: "Cette adresse n'existe pas ou a changé.", home: "Retour à l'accueil" },
  post: { by: 'Par Willy Dev', read: '{t} de lecture', quote: 'Demander un devis gratuit', more: 'À lire aussi' },
  quote: {
    eyebrow: 'Devis gratuit', title: 'Estimez le prix de votre projet',
    step1: 'Quel projet ?', step2: 'Combien de pages ?', options: 'Des options ?', delay: 'Quel délai ?',
    from: 'Dès {price}', page: 'page', pages: 'pages', less: 'Une page de moins', more: 'Une page de plus',
    pagesHelp: '{n} pages comprises, puis {price} par page supplémentaire. Ex. : accueil, à propos, services, galerie, contact.',
    extraPages: '{n} page(s) en plus', estimate: 'Estimation indicative', to: 'à',
    name: 'Votre nom (facultatif)', details: 'Quelques mots sur le projet (facultatif)', send: 'Recevoir mon devis sur WhatsApp',
    note: 'Estimation sans engagement. Le prix final dépend de vos besoins précis : je vous réponds avec un devis détaillé et gratuit.',
  },
  booking: {
    eyebrow: 'Appel découverte', title: 'Réservez un appel gratuit',
    step1: 'Choisissez un jour', loading: 'Chargement des disponibilités…', none: 'Aucun créneau libre pour le moment : écrivez-moi directement sur WhatsApp.',
    step2: 'Choisissez une heure', tz: "heure de N'Djamena", yourInfo: 'Vos coordonnées', at: 'à',
    name: 'Nom *', phone: 'Téléphone / WhatsApp *', email: 'E-mail', topic: 'Sujet', choose: 'Choisir…', message: 'Votre projet en quelques mots',
    confirm: 'Confirmer le rendez-vous', pick: 'Choisissez un créneau', sending: 'Réservation…',
    error: 'La réservation n’a pas abouti. Réessayez ou écrivez-moi sur WhatsApp.',
    doneEyebrow: 'Rendez-vous', doneTitle: 'C’est réservé !',
    doneText: "Votre appel découverte est prévu {when} (heure de N'Djamena). Je vous contacte au {phone}.", notifyWa: 'Me prévenir sur WhatsApp',
  },
  audit: {
    eyebrow: 'Audit gratuit', title: 'Votre site est-il rapide et bien vu par Google ?',
    text: 'Entrez l’adresse de votre site : en moins d’une minute, vous saurez s’il charge vite sur mobile, s’il est bien référencé et ce qu’il faut corriger.',
    url: 'Adresse du site', analyze: 'Analyser', analyzing: 'Analyse…',
    off: 'L’analyse automatique est momentanément indisponible.', offLink: 'Demandez-moi un audit sur WhatsApp', offEnd: ', c’est gratuit.',
    loadingTitle: 'Analyse en cours…', loadingText: 'Google charge votre site sur un téléphone simulé. Cela prend 20 à 60 secondes.',
    error: 'L’analyse a échoué, réessayez.',
    secure: 'Connexion sécurisée (HTTPS).', insecure: 'Attention : le site n’est pas sécurisé (pas de HTTPS). Les navigateurs l’indiquent aux visiteurs.',
    mobile: 'Mesure sur mobile, connexion 4G lente.', shot: 'Aperçu du site sur mobile',
    scores: { performance: 'Vitesse', seo: 'Référencement Google', accessibility: 'Accessibilité', bestPractices: 'Bonnes pratiques' },
    cats: { performance: 'Vitesse', seo: 'Google', accessibility: 'Accessibilité', 'best-practices': 'Qualité' },
    verdict: { good: 'Très bon', mid: 'À améliorer', bad: 'Mauvais', na: 'Non mesuré' },
    loadTitle: 'Temps de chargement', fixTitle: 'À corriger en priorité', nothing: 'Rien d’important à signaler : bravo !',
    ctaTitle: 'Je corrige tout ça pour vous', ctaText: 'Envoyez-moi ce rapport : je vous dis gratuitement ce qui est faisable et à quel prix.', ctaBtn: 'Envoyer sur WhatsApp',
  },
  client: {
    kicker: 'Espace client', progress: 'Avancement : {n} %', start: 'Début', due: 'Livraison prévue', amount: 'Montant du projet',
    rest: 'Reste à payer', paidOff: 'Soldé ✓', steps: 'Étapes du projet', stepsEmpty: 'Les étapes seront ajoutées très bientôt.',
    status: { todo: 'À venir', doing: 'En cours', review: 'À valider', done: 'Terminé' },
    validated: 'Validé le {date}', approve: 'Valider cette étape', approveConfirm: 'Valider l’étape « {title} » ?',
    files: 'Fichiers', filesEmpty: 'Les maquettes et livrables apparaîtront ici.', docs: 'Devis & factures', quote: 'Devis', invoice: 'Facture',
    messages: 'Messages', messagesEmpty: 'Une question, une remarque sur une maquette ? Écrivez ici, Willy est prévenu.',
    you: 'Vous', placeholder: 'Votre message…', send: 'Envoyer', error: 'Action impossible, réessayez.',
    reviewTitle: 'Votre avis compte', reviewHelp: 'Le projet est terminé : en quelques mots, comment s’est passée notre collaboration ? Votre avis aide d’autres clients à choisir.',
    reviewPending: 'Merci ! Votre avis sera publié après relecture. Vous pouvez encore le modifier.',
    rating: 'Note', star: '{n} étoile(s)', yourReview: 'Votre avis', role: 'Votre fonction (facultatif)', rolePh: 'Ex. Gérante, Boutique N’Djamena',
    reviewSend: 'Envoyer mon avis', reviewUpdate: 'Mettre à jour mon avis', thanksTitle: 'Merci pour votre avis !', thanksText: 'Il est publié sur willydev.online.',
  },
  doc: {
    pdf: 'Télécharger en PDF', accept: 'Accepter le devis', acceptConfirm: 'Accepter ce devis ? Willy sera prévenu et vous recontactera pour démarrer.',
    accepted: 'Devis accepté, merci !', question: 'Une question ?', hint: 'Astuce : dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».',
    error: 'Impossible d’accepter le devis.',
  },
};

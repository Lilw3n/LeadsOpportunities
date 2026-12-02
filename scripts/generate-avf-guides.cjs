#!/usr/bin/env node
/**
 * Guides SEO de assurancevtcfrance.com (servis sous /guide/… par vercel.json).
 * Écrit assurance-vtc-france/guide/*.html et assurance-vtc-france/sitemap.xml.
 * Ce sitemap est déclaré dans le robots.txt commun (un fichier existant à la racine,
 * comme /robots.txt, passe avant les règles host de vercel.json).
 *   node scripts/generate-avf-guides.cjs
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "assurance-vtc-france");
const OUT = path.join(ROOT, "guide");
const SITE = "https://assurancevtcfrance.com";
const TODAY = new Date().toISOString().slice(0, 10);

const GUIDES = [
  {
    slug: "prix-assurance-vtc",
    title: "Prix d'une assurance VTC en 2026 : ce qui fait varier le tarif",
    h1: "Prix d'une assurance VTC : ce qui fait vraiment varier le tarif",
    description:
      "Combien coûte une assurance VTC ? Les éléments qui font monter ou baisser la prime : ville, véhicule, bonus, ancienneté, garanties. Devis gratuit en 2 minutes.",
    intro:
      "Le prix d'une assurance VTC n'a rien à voir avec celui d'une assurance auto classique : vous transportez des passagers contre rémunération, vous roulez beaucoup, souvent en ville et la nuit. L'assureur tarife ce risque. Voici ce qui pèse sur la prime, et comment la faire baisser sans perdre la couverture exigée par les plateformes.",
    sections: [
      {
        h2: "Les ordres de grandeur",
        p: [
          "À titre indicatif, une assurance VTC se situe le plus souvent entre 1 500 € et 4 000 € par an pour un chauffeur avec un historique correct, et peut dépasser ce montant pour un profil malussé, résilié ou un véhicule haut de gamme en Île-de-France. Ces chiffres ne remplacent pas un devis : deux chauffeurs dans la même ville peuvent avoir des tarifs très différents.",
        ],
      },
      {
        h2: "Ce qui fait monter le tarif",
        list: [
          "La zone de circulation : Paris et la petite couronne, Lyon, Marseille ou Nice coûtent plus cher que les villes moyennes.",
          "Le véhicule : valeur, puissance, modèle souvent volé, véhicule en LOA ou LLD (le loueur exige souvent le tous risques).",
          "L'historique : sinistres responsables, malus, résiliation par un précédent assureur.",
          "L'ancienneté du permis et de l'activité VTC : un démarrage d'activité est tarifé plus prudemment.",
          "Le niveau de garanties : franchise basse, véhicule de remplacement, perte d'exploitation.",
        ],
      },
      {
        h2: "Comment payer moins sans être mal couvert",
        list: [
          "Fournir un relevé d'information complet : sans lui, l'assureur applique un tarif par défaut.",
          "Ajuster la franchise : une franchise un peu plus haute réduit la prime, à condition de pouvoir l'assumer.",
          "Garder la RC transport de personnes à titre onéreux et la RC professionnelle : ce sont elles que les plateformes contrôlent.",
          "Comparer plusieurs assureurs spécialisés VTC via un courtier plutôt qu'un seul devis en ligne.",
          "Anticiper l'échéance : chercher un mois avant évite de signer dans l'urgence au prix fort.",
        ],
      },
    ],
    faq: [
      ["Le prix est-il mensualisable ?", "Oui, la plupart des contrats VTC se paient au mois. Le coût total annuel est souvent un peu plus élevé qu'en paiement annuel."],
      ["Un devis VTC engage-t-il ?", "Non. Le devis est gratuit et sans engagement : vous signez seulement si le tarif et les garanties vous conviennent."],
      ["Pourquoi mon assurance auto perso ne suffit pas ?", "Elle exclut le transport de passagers contre rémunération. En cas d'accident pendant une course, l'assureur peut refuser de vous couvrir."],
    ],
  },
  {
    slug: "attestation-uber-bolt-heetch",
    title: "Attestation d'assurance VTC pour Uber, Bolt et Heetch : ce qui est demandé",
    h1: "Attestation d'assurance pour Uber, Bolt et Heetch",
    description:
      "Quelle attestation fournir à Uber, Bolt ou Heetch ? Mention transport de personnes à titre onéreux, RC pro, dates de validité. Évitez la coupure de compte.",
    intro:
      "Pour rester actif sur Uber, Bolt ou Heetch, vous devez téléverser une attestation d'assurance valide. Une attestation incomplète, expirée ou au mauvais nom suffit à suspendre le compte, donc vos revenus. Voici ce que les plateformes vérifient.",
    sections: [
      {
        h2: "Ce que l'attestation doit montrer",
        list: [
          "L'usage « transport de personnes à titre onéreux » (ou mention équivalente VTC) : c'est le point le plus contrôlé.",
          "Le véhicule exact (immatriculation) utilisé sur la plateforme.",
          "Le nom du titulaire, cohérent avec votre compte chauffeur ou votre société.",
          "Des dates de validité couvrant la période en cours, sans interruption.",
          "Selon la plateforme, une attestation de responsabilité civile professionnelle séparée.",
        ],
      },
      {
        h2: "Éviter le « trou » d'attestation au renouvellement",
        p: [
          "La coupure arrive souvent à l'échéance : l'ancien contrat s'arrête, le nouveau n'est pas encore émis, la plateforme bloque le compte. Pour l'éviter, demandez votre relevé d'information tôt, faites partir le nouveau contrat le jour même où l'ancien s'arrête, et téléversez la nouvelle attestation dès réception.",
          "Si votre assureur actuel arrête le VTC ou ne renouvelle pas, il faut changer de porteur de risque avant la date d'échéance : c'est exactement le cas que traite notre courtier.",
        ],
      },
    ],
    faq: [
      ["Combien de temps pour obtenir une attestation ?", "Une fois le contrat accepté et le premier paiement fait, l'attestation provisoire est en général envoyée rapidement par mail, souvent le jour même."],
      ["Une carte verte suffit-elle ?", "Non. Les plateformes demandent une attestation qui mentionne l'usage VTC ; la carte verte seule ne le prouve pas."],
      ["Je change de voiture : que faire ?", "Prévenez l'assureur avant de rouler avec le nouveau véhicule, puis téléversez la nouvelle attestation sur chaque plateforme."],
    ],
  },
  {
    slug: "garanties-assurance-vtc",
    title: "Garanties d'une assurance VTC : obligatoires et vraiment utiles",
    h1: "Garanties d'une assurance VTC : l'obligatoire et l'utile",
    description:
      "RC transport de personnes à titre onéreux, RC professionnelle, dommages, vol, protection du conducteur, perte d'exploitation : quelles garanties choisir en VTC.",
    intro:
      "Une assurance VTC combine une base obligatoire et des garanties qui protègent votre véhicule et votre revenu. Bien les choisir évite deux erreurs fréquentes : payer pour des options inutiles, ou découvrir après un accident que la voiture est immobilisée sans indemnité.",
    sections: [
      {
        h2: "La base obligatoire",
        list: [
          "Responsabilité civile circulation pour le transport de personnes à titre onéreux : elle indemnise les dommages causés aux passagers et aux tiers.",
          "Responsabilité civile professionnelle : exigée pour l'activité de VTC et vérifiée par les plateformes.",
        ],
      },
      {
        h2: "Les garanties qui protègent votre outil de travail",
        list: [
          "Dommages tous accidents : indispensable en LOA ou LLD, souvent imposé par le loueur.",
          "Vol et incendie, bris de glace.",
          "Protection du conducteur : vos propres blessures ne sont pas couvertes par la responsabilité civile.",
          "Véhicule de remplacement et perte d'exploitation : quelques jours d'immobilisation peuvent coûter plus cher que l'option.",
          "Assistance 0 km : utile quand on roule tous les jours.",
        ],
      },
      {
        h2: "Les franchises, à lire avant de signer",
        p: [
          "Un tarif bas cache parfois des franchises élevées, notamment en cas de sinistre responsable ou de jeune conducteur. Comparez toujours la franchise à côté de la prime : c'est ce que vous paierez réellement le jour de l'accident.",
        ],
      },
    ],
    faq: [
      ["La protection du conducteur est-elle obligatoire ?", "Non, mais sans elle vos propres blessures après un accident responsable ne sont pas indemnisées. En VTC, c'est l'une des garanties les plus utiles."],
      ["La perte d'exploitation, c'est quoi ?", "Une indemnité qui compense une partie de votre revenu pendant l'immobilisation du véhicule après un sinistre couvert."],
    ],
  },
  {
    slug: "assurance-vtc-resilie-malus",
    title: "Assurance VTC après résiliation ou malus : comment se réassurer",
    h1: "Résilié ou malussé : se réassurer en VTC",
    description:
      "Résilié par votre assureur, malus, sinistres : il existe des assureurs VTC qui acceptent ces profils. Les étapes pour retrouver une attestation rapidement.",
    intro:
      "Une résiliation pour sinistres ou non-paiement, ou un malus élevé, ferme beaucoup de portes. Pas toutes : des assureurs spécialisés acceptent ces profils, à un tarif adapté. L'enjeu est de retrouver vite une attestation pour ne pas perdre l'accès aux plateformes.",
    sections: [
      {
        h2: "Les étapes",
        list: [
          "Récupérer le relevé d'information des 3 à 5 dernières années (l'assureur doit vous le fournir).",
          "Être transparent sur les sinistres et le motif de résiliation : une fausse déclaration peut entraîner la nullité du contrat.",
          "Passer par un courtier qui connaît les assureurs acceptant les profils aggravés.",
          "Accepter éventuellement une franchise plus élevée la première année, le temps de refaire un historique.",
        ],
      },
      {
        h2: "Et si personne n'accepte ?",
        p: [
          "En dernier recours, le Bureau central de tarification (BCT) peut imposer à un assureur de vous couvrir pour la responsabilité civile obligatoire. Cette solution ne couvre que le minimum légal : pour l'activité VTC et les plateformes, un contrat spécialisé reste préférable.",
        ],
      },
    ],
    faq: [
      ["Combien de temps reste-t-on « résilié » ?", "La résiliation figure dans le fichier des assureurs pendant plusieurs années, mais son poids diminue avec le temps sans sinistre."],
      ["Le malus disparaît-il ?", "Le coefficient redescend progressivement chaque année sans sinistre responsable."],
    ],
  },
  {
    slug: "assurance-vtc-creation-activite",
    title: "Nouveau chauffeur VTC : bien s'assurer pour démarrer son activité",
    h1: "Démarrer en VTC : l'assurance étape par étape",
    description:
      "Carte VTC, registre, statut, véhicule : à quel moment souscrire l'assurance VTC, quelles garanties prendre au démarrage et comment éviter de payer trop cher.",
    intro:
      "Quand on démarre en VTC, l'assurance arrive en même temps que la carte professionnelle, le statut et le véhicule. La faire au bon moment évite de payer un contrat avant de pouvoir travailler, ou au contraire de rater le démarrage faute d'attestation.",
    sections: [
      {
        h2: "Le bon ordre",
        list: [
          "Carte professionnelle VTC (après l'examen) et choix du statut (micro-entreprise, SASU…).",
          "Véhicule conforme aux exigences VTC, acheté ou en LOA / LLD.",
          "Assurance VTC souscrite au nom du titulaire, avec l'usage transport de personnes à titre onéreux.",
          "Inscription au registre des VTC, puis ouverture des comptes Uber, Bolt, Heetch avec l'attestation.",
        ],
      },
      {
        h2: "Rappels utiles",
        p: [
          "Le permis B doit avoir au moins 3 ans (2 ans en cas de conduite accompagnée) pour exercer. Côté assurance, un démarrage d'activité est tarifé prudemment : un relevé d'information propre sur votre auto personnelle aide à obtenir un meilleur prix.",
        ],
      },
    ],
    faq: [
      ["Puis-je m'assurer avant d'avoir ma carte VTC ?", "Le devis peut être fait avant ; la souscription se cale sur la date à laquelle vous pourrez réellement travailler."],
      ["Faut-il une société pour s'assurer ?", "Non. Un micro-entrepreneur peut souscrire une assurance VTC à son nom."],
    ],
  },
  {
    slug: "rc-pro-vtc",
    links: [["https://www.leadsopportunities.fr/comment-ca-se-passe/", "Comment se passe votre devis, étape par étape"]],
    title: "RC Pro VTC : obligation, prix, garanties et différence avec l'assurance auto VTC",
    h1: "RC Pro VTC : ce qu'elle couvre, ce qu'elle coûte, ce qu'elle ne remplace pas",
    description:
      "RC Pro VTC obligatoire : différence avec la RC circulation, ce qui est couvert, exclusions, plafonds, prix indicatif et chauffeur en rattachement. Devis gratuit par un courtier ORIAS.",
    intro:
      "Un chauffeur VTC a besoin de deux responsabilités civiles, et beaucoup les confondent. La RC circulation, incluse dans l'assurance auto VTC, paie les dommages causés pendant que le véhicule roule. La RC Pro (ou RC exploitation) couvre le reste de votre activité : ce qui arrive au client hors accident de la route, une erreur de prise en charge, un objet cassé. Les plateformes et l'administration demandent les deux.",
    sections: [
      {
        h2: "RC Pro, RC exploitation, RC circulation : qui paie quoi",
        table: {
          head: ["Garantie", "Ce qu'elle couvre", "Exemple", "Où la trouver"],
          rows: [
            ["RC circulation « transport de personnes à titre onéreux »", "Dommages causés aux passagers et aux tiers par le véhicule en circulation", "Accrochage pendant une course, passager blessé", "Assurance auto VTC"],
            ["RC exploitation (RC Pro)", "Dommages causés aux clients ou aux tiers hors circulation", "Portière ouverte sur un passant à l'arrêt, valise du client abîmée au chargement", "Contrat RC Pro VTC, parfois intégré à l'offre auto"],
            ["RC professionnelle au sens strict", "Préjudice causé par une faute dans la prestation", "Client déposé au mauvais terminal qui rate son vol", "Contrat RC Pro, selon les garanties choisies"],
            ["Défense et recours", "Frais pour vous défendre ou réclamer réparation", "Litige avec un client ou un tiers", "Option RC Pro ou protection juridique"],
          ],
        },
        p: [
          "En pratique, beaucoup d'assureurs vendent la RC exploitation et la RC professionnelle dans un même contrat appelé « RC Pro VTC ». Ce qui compte, c'est de vérifier que les deux volets figurent bien dans les conditions, et pas seulement le nom du produit.",
        ],
      },
      {
        h2: "Est-elle obligatoire ?",
        p: [
          "Oui. Le Code des transports impose à l'exploitant VTC de justifier d'une assurance de responsabilité civile professionnelle, et l'assurance auto doit couvrir le transport de personnes à titre onéreux. Sans ces deux justificatifs, l'inscription au registre des VTC et l'ouverture des comptes Uber, Bolt ou Heetch sont refusées.",
          "La RC Pro ne remplace jamais l'assurance auto VTC : si vous n'avez que la RC Pro, un accident pendant une course n'est pas couvert. L'inverse est aussi vrai.",
        ],
      },
      {
        h2: "Ce que le contrat peut prendre en charge",
        list: [
          "Blessure d'un client en montant ou en descendant du véhicule à l'arrêt.",
          "Bagages ou effets personnels du client endommagés pendant la manutention.",
          "Dommage causé chez un tiers lors d'une prise en charge (portail, mobilier urbain) hors circulation.",
          "Conséquences d'une erreur de prestation, si la garantie RC professionnelle est incluse.",
          "Frais de défense en cas de réclamation, selon la formule.",
        ],
      },
      {
        h2: "Les exclusions fréquentes à lire avant de signer",
        list: [
          "Les dommages causés par le véhicule en circulation : ils relèvent de l'assurance auto.",
          "Les retards simples sans faute prouvée, et les pertes d'objets non confiés au chauffeur.",
          "Les amendes et sanctions administratives.",
          "Les activités non déclarées : livraison de colis, location du véhicule à un autre chauffeur, transport de groupe au-delà de la capacité prévue.",
          "Les dommages intentionnels et la conduite sous l'emprise d'alcool ou de stupéfiants.",
        ],
      },
      {
        h2: "Plafonds et franchises",
        p: [
          "Regardez trois chiffres : le plafond pour les dommages corporels, le plafond pour les dommages matériels et immatériels, et la franchise par sinistre. Un plafond bas ou une franchise élevée peut rendre un contrat bon marché peu utile le jour où un client réclame.",
        ],
      },
      {
        h2: "Combien coûte une RC Pro VTC ?",
        p: [
          "À titre indicatif, une RC Pro VTC seule coûte le plus souvent entre 100 € et 300 € par an pour un chauffeur indépendant. Le prix varie avec les plafonds, la franchise et votre chiffre d'affaires. L'assurance auto VTC, elle, se compte en milliers d'euros par an : c'est elle qui fait l'essentiel du budget.",
        ],
      },
      {
        h2: "Chauffeur en rattachement ou en société",
        p: [
          "Si vous roulez pour une société VTC (rattachement, location de carte), vérifiez qui est assuré : la RC Pro de la société couvre-t-elle nommément votre activité ? Sinon, prenez votre propre contrat. En SASU ou en EURL, c'est la société qui souscrit, au nom de la personne morale.",
        ],
      },
    ],
    faq: [
      ["La RC Pro est-elle obligatoire pour un chauffeur VTC ?", "Oui. Elle est exigée pour exercer et vérifiée à l'inscription au registre et par les plateformes."],
      ["Quelle différence avec l'assurance auto VTC ?", "L'assurance auto VTC couvre les dommages causés par le véhicule en circulation. La RC Pro couvre l'activité hors circulation : prise en charge, bagages, erreur de prestation."],
      ["Les bagages des clients sont-ils couverts ?", "Souvent oui, pour les dommages pendant la manutention par le chauffeur, dans la limite du plafond. Les objets oubliés ou non confiés sont en général exclus."],
      ["Mon véhicule est-il assuré par la RC Pro ?", "Non. La RC Pro ne couvre ni votre véhicule ni les accidents de la route : il faut une assurance auto VTC."],
      ["L'attestation est-elle délivrée tout de suite ?", "Une fois le contrat accepté et le premier paiement fait, l'attestation est en général envoyée par e-mail, souvent le jour même."],
      ["Puis-je avoir la RC Pro et l'auto VTC chez le même assureur ?", "Oui, certains assureurs proposent les deux. Ce n'est pas obligatoire : un courtier peut combiner deux contrats si c'est plus avantageux."],
    ],
  },
  {
    slug: "assurance-vtc-pas-cher",
    title: "Assurance VTC pas chère : 9 leviers pour payer moins sans perdre l'attestation",
    h1: "Assurance VTC pas chère : payer moins sans se mettre en danger",
    description:
      "Comment trouver une assurance VTC moins chère : franchise, paiement, véhicule, historique, garanties à garder, pièges des offres trop basses. Comparaison gratuite par un courtier ORIAS.",
    intro:
      "Une assurance VTC pèse lourd dans les charges d'un chauffeur. Il existe de vrais moyens de la faire baisser, et d'autres qui coûtent très cher le jour du sinistre. Voici ce qui marche, ce qu'il ne faut pas toucher, et comment repérer une offre trop belle.",
    sections: [
      {
        h2: "Ce qui fait vraiment baisser le prix",
        list: [
          "Comparer plusieurs assureurs spécialisés VTC : les écarts pour un même profil dépassent souvent plusieurs centaines d'euros par an.",
          "Fournir un relevé d'information complet de tous vos contrats auto, y compris personnels : sans lui, le tarif est calculé par défaut.",
          "Choisir une franchise un peu plus haute, que vous pouvez réellement payer en cas de sinistre.",
          "Payer à l'année quand c'est possible : le paiement mensuel coûte souvent un peu plus.",
          "Choisir un véhicule moins exposé au vol et moins cher à réparer : hybride courante plutôt que berline premium.",
          "Déclarer un stationnement de nuit sécurisé (garage, parking fermé) si c'est le cas.",
          "Anticiper l'échéance d'un mois : on compare au calme au lieu de signer en urgence.",
          "Ajuster les options au véhicule : un tous risques sur une voiture ancienne payée comptant n'a pas toujours de sens.",
          "Garder un historique propre : chaque année sans sinistre responsable fait baisser le coefficient.",
        ],
      },
      {
        h2: "Ce qu'il ne faut jamais retirer",
        list: [
          "La RC circulation transport de personnes à titre onéreux : sans elle, pas d'attestation valable pour Uber, Bolt ou Heetch.",
          "La RC Pro : elle est obligatoire pour exercer.",
          "La protection du conducteur : vos propres blessures ne sont pas couvertes par la responsabilité civile.",
        ],
      },
      {
        h2: "Repérer une offre trop belle",
        p: [
          "Un prix très bas cache souvent une franchise de plusieurs milliers d'euros, un plafond réduit, une exclusion de la conduite de nuit ou un assureur qui ne renouvelle pas l'année suivante. Demandez toujours le document d'information (IPID) et comparez franchise et plafonds, pas seulement la prime.",
          "Méfiez-vous aussi des contrats qui ne mentionnent pas clairement l'usage VTC : l'attestation sera refusée par les plateformes, et en cas d'accident l'assureur peut refuser de payer.",
        ],
      },
      {
        h2: "Pourquoi passer par un courtier coûte rarement plus cher",
        p: [
          "Le courtier est rémunéré par l'assureur, comme un agent. Il interroge plusieurs compagnies avec un seul dossier, connaît celles qui acceptent votre profil (débutant, résilié, véhicule en location) et vous évite de remplir dix formulaires. Vous restez libre de refuser toutes les propositions.",
        ],
      },
    ],
    faq: [
      ["Quelle est l'assurance VTC la moins chère ?", "Il n'y en a pas une pour tout le monde : le prix dépend de la ville, du véhicule, de l'historique et des garanties. La seule façon de le savoir est de comparer plusieurs devis pour votre profil."],
      ["Puis-je prendre une assurance au tiers en VTC ?", "Oui, si le véhicule vous appartient et que vous acceptez de payer vous-même ses réparations. En LOA ou LLD, le loueur impose presque toujours le tous risques."],
      ["Peut-on changer d'assurance VTC en cours d'année ?", "Le plus simple est de changer à l'échéance annuelle, en respectant le préavis prévu au contrat (souvent deux mois). En cours d'année, c'est possible dans les cas prévus par le contrat ou la loi, par exemple la vente du véhicule ou l'arrêt de l'activité."],
      ["Le prix baisse-t-il avec l'ancienneté VTC ?", "Oui, en général : une à deux années d'activité sans sinistre ouvrent l'accès à plus d'assureurs et à de meilleurs tarifs."],
    ],
  },
  {
    slug: "assurance-vtc-loa-lld-location",
    title: "Assurance VTC en LOA, LLD ou location : ce que le loueur exige",
    h1: "Assurance VTC d'un véhicule en LOA, LLD ou en location",
    description:
      "Véhicule VTC en LOA, LLD ou loué à la semaine : qui assure, garanties exigées par le loueur, perte financière, franchise. Ce qu'il faut vérifier avant de signer.",
    intro:
      "Une grande partie des chauffeurs VTC roulent avec un véhicule financé (LOA, LLD) ou loué à une société de location VTC. L'assurance ne fonctionne pas tout à fait comme pour une voiture achetée comptant : le loueur reste propriétaire et impose ses conditions.",
    sections: [
      {
        h2: "LOA ou LLD : c'est vous qui assurez",
        list: [
          "Le contrat de financement impose en général une assurance tous risques avec l'usage VTC déclaré.",
          "Le loueur doit souvent être indiqué comme propriétaire du véhicule sur le contrat.",
          "Une garantie perte financière est fortement conseillée : en cas de vol ou de destruction, elle couvre l'écart entre l'indemnité de l'assureur et ce qui reste dû au loueur.",
          "Vérifiez la franchise : c'est vous qui la payez, même si le véhicule ne vous appartient pas.",
        ],
      },
      {
        h2: "Location VTC à la semaine ou au mois",
        p: [
          "Les sociétés de location de véhicules VTC incluent parfois l'assurance dans le loyer. Lisez ce qui est réellement couvert : RC circulation à titre onéreux, dommages, franchise (souvent élevée), conducteurs autorisés. La RC Pro, elle, reste à votre charge si vous êtes indépendant.",
          "Si l'assurance n'est pas incluse, il vous faut un contrat à votre nom qui accepte un véhicule loué : tous les assureurs ne le font pas.",
        ],
      },
      {
        h2: "Les pièces à prévoir",
        list: [
          "Le contrat de LOA, de LLD ou de location.",
          "La carte grise (au nom du loueur) ou le certificat provisoire.",
          "Votre permis, votre carte VTC et votre relevé d'information.",
          "Le Kbis ou l'avis de situation INSEE de votre entreprise.",
        ],
      },
    ],
    faq: [
      ["Le loueur peut-il imposer son assureur ?", "Il peut proposer une assurance, mais en LOA ou LLD vous restez en principe libre de choisir la vôtre si elle respecte les garanties exigées par le contrat."],
      ["La perte financière est-elle obligatoire ?", "Pas toujours, mais sans elle un vol peut vous laisser plusieurs milliers d'euros à rembourser au loueur."],
      ["Puis-je changer de véhicule loué en cours de contrat ?", "Oui : prévenez l'assureur avant de rouler avec le nouveau véhicule, puis mettez à jour l'attestation sur chaque plateforme."],
    ],
  },
  {
    slug: "assurance-societe-vtc-flotte",
    title: "Assurance d'une société VTC : SASU, plusieurs véhicules, plusieurs chauffeurs",
    h1: "Société VTC et plusieurs véhicules : comment s'assurer",
    description:
      "SASU, EURL, société avec plusieurs chauffeurs ou plusieurs véhicules VTC : contrat au nom de la société, flotte, RC Pro, conducteurs désignés. Devis gratuit par un courtier ORIAS.",
    intro:
      "Quand l'activité grandit, l'assurance change : le contrat passe au nom de la société, d'autres chauffeurs prennent le volant, un deuxième véhicule arrive. Mal organisé, cela crée des trous de garantie ; bien fait, cela simplifie la gestion et peut faire baisser le coût par véhicule.",
    sections: [
      {
        h2: "SASU ou EURL avec un seul véhicule",
        p: [
          "Le contrat auto VTC et la RC Pro sont souscrits au nom de la société, qui est l'exploitant. Le dirigeant est désigné comme conducteur. L'attestation doit montrer la même raison sociale que celle enregistrée sur les plateformes.",
        ],
      },
      {
        h2: "Plusieurs chauffeurs sur un même véhicule",
        list: [
          "Chaque conducteur doit être déclaré à l'assureur avec son permis et son historique.",
          "Un conducteur non déclaré peut entraîner une franchise majorée, voire un refus de garantie.",
          "Les chauffeurs salariés sont couverts par la RC Pro de la société ; un chauffeur indépendant qui loue le véhicule doit avoir sa propre RC Pro.",
        ],
      },
      {
        h2: "À partir de plusieurs véhicules : le contrat flotte",
        p: [
          "Au-delà de quelques véhicules, un contrat flotte regroupe tout le parc dans un seul contrat, avec une seule échéance et un tarif calculé sur l'historique de la société. Les ajouts et retraits de véhicules se font par simple déclaration.",
          "Un contrat flotte demande un suivi : déclarer chaque nouveau véhicule avant sa mise en circulation, transmettre la liste des conducteurs, suivre la sinistralité.",
        ],
      },
    ],
    faq: [
      ["Puis-je assurer plusieurs véhicules VTC ?", "Oui, soit par un contrat par véhicule, soit par un contrat flotte quand le parc grandit."],
      ["Un chauffeur en rattachement est-il couvert par ma RC Pro ?", "Seulement si le contrat le prévoit. Sinon, il doit avoir sa propre RC Pro."],
      ["Le contrat flotte est-il moins cher ?", "Souvent par véhicule, à condition que la sinistralité du parc reste maîtrisée."],
    ],
  },
  {
    slug: "documents-assurance-vtc",
    title: "Documents pour une assurance VTC : la liste complète pour un devis rapide",
    h1: "Les documents à préparer pour votre assurance VTC",
    description:
      "Permis, carte VTC, relevé d'information, carte grise, Kbis, attestation de registre : la liste des pièces pour obtenir un devis puis une attestation d'assurance VTC rapidement.",
    intro:
      "Un devis VTC se fait vite si les bonnes pièces sont prêtes. Il en manque une, et tout attend. Voici la liste, et pourquoi chaque document est demandé.",
    sections: [
      {
        h2: "Pour le devis",
        list: [
          "Permis de conduire (recto verso) : l'ancienneté du permis pèse sur le tarif.",
          "Relevé d'information de vos contrats auto des 3 à 5 dernières années : c'est lui qui prouve votre bonus et vos sinistres.",
          "Carte grise du véhicule, ou bon de commande et contrat de location s'il n'est pas encore livré.",
          "Carte professionnelle VTC, ou attestation de réussite à l'examen si elle est en cours.",
        ],
      },
      {
        h2: "Pour la souscription",
        list: [
          "Justificatif d'entreprise : avis de situation INSEE, Kbis ou extrait du registre.",
          "Pièce d'identité du titulaire ou du dirigeant.",
          "RIB pour le prélèvement.",
          "Inscription au registre des VTC, si déjà obtenue.",
        ],
      },
      {
        h2: "Après la signature",
        p: [
          "L'assureur émet l'attestation mentionnant le transport de personnes à titre onéreux et, le cas échéant, l'attestation de RC Pro. Téléversez-les sur chaque plateforme (Uber, Bolt, Heetch, FreeNow) dès réception, et gardez une copie dans le véhicule.",
        ],
      },
    ],
    faq: [
      ["Comment obtenir mon relevé d'information ?", "Demandez-le à votre assureur actuel ou précédent, par e-mail ou dans votre espace client : il doit vous le remettre sous 15 jours."],
      ["Je n'ai pas encore ma carte VTC, puis-je avoir un devis ?", "Oui, le devis peut être fait avant ; la souscription se cale sur la date où vous pourrez travailler."],
      ["Faut-il des photos du véhicule ?", "Certains assureurs les demandent pour les garanties dommages, surtout pour un véhicule d'occasion."],
    ],
  },
  {
    slug: "assurance-vtc-paris-ile-de-france",
    links: [
      ["https://www.leadsopportunities.fr/assurance-vtc/paris/", "Assurance VTC à Paris : la page détaillée"],
      ["https://www.leadsopportunities.fr/assurance-vtc/ile-de-france/", "Assurance VTC en Île-de-France"],
      ["https://www.leadsopportunities.fr/assurance-vtc/aeroport-cdg/", "Chauffeur VTC à l'aéroport Charles-de-Gaulle"],
    ],
    title: "Assurance VTC à Paris et en Île-de-France : prix, aéroports, vol, attestation",
    h1: "Assurance VTC à Paris et en Île-de-France",
    description:
      "Chauffeur VTC à Paris, en petite couronne ou aux aéroports CDG et Orly : pourquoi l'assurance coûte plus cher, garanties utiles, comment comparer. Devis gratuit, rappel rapide.",
    intro:
      "L'Île-de-France concentre une grande partie des chauffeurs VTC en France, et les tarifs d'assurance les plus élevés. Circulation dense, vols, sinistres plus fréquents : les assureurs le savent. Le bon contrat existe quand même, à condition de comparer avec les bons éléments.",
    sections: [
      {
        h2: "Pourquoi c'est plus cher à Paris",
        list: [
          "Fréquence des accrochages plus élevée en circulation dense.",
          "Vols et dégradations plus nombreux, surtout pour les hybrides prisées.",
          "Coût des réparations et des immobilisations plus élevé.",
          "Kilométrage annuel souvent important avec les courses aéroport.",
        ],
      },
      {
        h2: "Les garanties qui comptent en Île-de-France",
        list: [
          "Vol et tentative de vol, avec une franchise que vous pouvez payer.",
          "Véhicule de remplacement ou perte d'exploitation : une semaine sans voiture coûte cher.",
          "Bris de glace et assistance 0 km.",
          "Protection du conducteur.",
        ],
      },
      {
        h2: "Ce qui aide à obtenir un meilleur tarif",
        p: [
          "Un stationnement de nuit en parking fermé, un relevé d'information propre et un véhicule moins exposé au vol font une vraie différence. Domicilier l'activité ailleurs que là où vous vivez réellement n'est pas une solution : une fausse déclaration peut annuler le contrat.",
        ],
      },
    ],
    faq: [
      ["Combien coûte une assurance VTC à Paris ?", "Souvent dans le haut de la fourchette nationale, parfois au-delà de 3 000 € par an selon le profil et le véhicule. Seul un devis personnalisé donne le vrai prix."],
      ["Travaillez-vous avec des chauffeurs franciliens à distance ?", "Oui. Tout se fait par téléphone, e-mail et signature électronique, quelle que soit votre ville."],
      ["Les courses aéroport changent-elles le contrat ?", "Non, mais le kilométrage et les heures de nuit entrent dans l'évaluation du risque : déclarez votre activité réelle."],
    ],
  },
];

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** GA4 du domaine en mode consentement : rien n'est stocké avant « Tout accepter ». */
const HEAD_TRACKING = `  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    (function(){
      var c = null;
      try { c = localStorage.getItem("lo_cookie_consent_v1"); } catch (e) {}
      var g = c && c !== "essential" ? "granted" : "denied";
      gtag("consent", "default", { analytics_storage: g, ad_storage: g, ad_user_data: g, ad_personalization: g });
    })();
    gtag("js", new Date());
    gtag("config", "G-85H2R0KDEN");
  </script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-85H2R0KDEN"></script>
  <script src="/api/google-config-env"></script>
  <script src="/google-config.js"></script>
  <script src="/js/clarity-init.js" defer></script>
  <script src="/js/site-host-brand.js"></script>
  <script src="/assurance-vtc-france/attr-boot.js"></script>`;

function header() {
  return `  <header class="avf-hero avf-hero--guide" role="banner">
    <div class="avf-top">
      <div class="avf-brand-block">
        <a class="avf-brand" href="/">Assurance <span>VTC</span> France</a>
        <p class="avf-byline">par <a href="https://www.leadsopportunities.fr/">leadsopportunities.fr</a> · <a href="https://www.leadsopportunities.fr/agence-varangeville/">Wendy Buchet</a>, courtier ORIAS 15005935</p>
      </div>
      <a class="avf-nav-cta" href="/#devis-vtc">Devis VTC</a>
    </div>
  </header>`;
}

function footer() {
  return `  <footer class="avf-footer">
    <p>
      <strong>assurancevtcfrance.com</strong> — par <a href="https://www.leadsopportunities.fr/">leadsopportunities.fr</a>
      · Courtier ORIAS · <a href="/guide/">Guides VTC</a>
      · <a href="https://www.leadsopportunities.fr/mentions-legales.html">Mentions</a>
      · <a href="https://www.leadsopportunities.fr/politique-confidentialite.html">Confidentialité</a>
    </p>
  </footer>
  <script src="/js/cookie-banner.js"></script>
  <script src="/js/attribution.js"></script>
  <script src="/landings/tracking.js"></script>`;
}

function cta() {
  return `      <aside class="avf-cta-box">
        <p class="avf-cta-title">Votre devis VTC, sans engagement</p>
        <p>Téléphone + e-mail : un conseiller spécialisé VTC vous rappelle et compare plusieurs assureurs pour vous.</p>
        <a class="avf-btn avf-btn-primary" href="/#devis-vtc">Demander mon devis VTC</a>
      </aside>`;
}

function guidePage(g) {
  const url = `${SITE}/guide/${g.slug}`;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.h1,
    description: g.description,
    inLanguage: "fr-FR",
    dateModified: TODAY,
    mainEntityOfPage: url,
    author: { "@type": "Person", "@id": "https://www.leadsopportunities.fr/#wendy-buchet", name: "Wendy Buchet", jobTitle: "Courtier en assurances (ORIAS 15005935)", url: "https://www.leadsopportunities.fr/agence-varangeville/" },
    publisher: { "@type": "InsuranceAgency", "@id": "https://www.leadsopportunities.fr/#organization", name: "Leads Opportunities", url: "https://www.leadsopportunities.fr/" },
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Assurance VTC France", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Guides VTC", item: SITE + "/guide/" },
      { "@type": "ListItem", position: 3, name: g.h1, item: url },
    ],
  };
  const body = g.sections
    .map((s) => {
      let html = `      <h2>${esc(s.h2)}</h2>\n`;
      (s.p || []).forEach((p) => (html += `      <p>${esc(p)}</p>\n`));
      if (s.table) {
        html += `      <div class="avf-table-wrap"><table class="avf-table">\n        <thead><tr>${s.table.head.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>\n        <tbody>\n${s.table.rows.map((r) => `          <tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join("")}</tr>`).join("\n")}\n        </tbody>\n      </table></div>\n`;
      }
      if (s.list) html += `      <ul class="avf-list">\n${s.list.map((li) => `        <li>${esc(li)}</li>`).join("\n")}\n      </ul>\n`;
      return html;
    })
    .join("");
  const others = (g.links || [])
    .map(([href, text]) => `        <li><a href="${href}">${esc(text)}</a></li>`)
    .concat(GUIDES.filter((o) => o.slug !== g.slug).map((o) => `        <li><a href="/guide/${o.slug}">${esc(o.h1)}</a></li>`))
    .join("\n");
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(g.title)}</title>
  <meta name="description" content="${esc(g.description)}" />
  <meta name="robots" content="index,follow" />
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${esc(g.title)}" />
  <meta property="og:description" content="${esc(g.description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="https://www.leadsopportunities.fr/og/og-vtc.jpg" />
${HEAD_TRACKING}
  <link rel="stylesheet" href="/assurance-vtc-france/styles.css" />
  <script type="application/ld+json">${JSON.stringify(articleLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
  <script type="application/ld+json">${JSON.stringify(crumbsLd)}</script>
</head>
<body class="avf avf-guide" data-market-intent="FR" data-site-domain="assurancevtcfrance.com" data-vertical="vtc" data-need="vtc">
${header()}
  <main class="avf-article">
    <nav class="avf-crumbs" aria-label="Fil d'Ariane"><a href="/">Accueil</a> › <a href="/guide/">Guides VTC</a></nav>
    <article>
      <h1>${esc(g.h1)}</h1>
      <p class="avf-author">Par <a href="https://www.leadsopportunities.fr/agence-varangeville/">Wendy Buchet</a>, courtier en assurances ORIAS 15005935 · mis à jour le ${TODAY.split("-").reverse().join("/")}</p>
      <p class="avf-intro">${esc(g.intro)}</p>
${body}${cta()}
      <h2>Questions fréquentes</h2>
      <div class="avf-faq">
${g.faq.map(([q, a]) => `        <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
      </div>
      <h2>À lire aussi</h2>
      <ul class="avf-list">
${others}
      </ul>
      <p class="avf-note">Informations générales, à jour du ${TODAY.split("-").reverse().join("/")}. Elles ne remplacent pas les conditions du contrat proposé par l'assureur.</p>
    </article>
  </main>
${footer()}
</body>
</html>
`;
}

function hubPage() {
  const url = `${SITE}/guide/`;
  const cards = GUIDES.map(
    (g) => `        <article><h2><a href="/guide/${g.slug}">${esc(g.h1)}</a></h2><p>${esc(g.description)}</p></article>`
  ).join("\n");
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Guides assurance VTC : RC Pro, prix, attestation Uber, LOA, société | Assurance VTC France</title>
  <meta name="description" content="Tout comprendre de l'assurance VTC : RC Pro, prix, attestation Uber Bolt Heetch, garanties, LOA et location, société et flotte, résiliation. Par un courtier ORIAS." />
  <meta name="robots" content="index,follow" />
  <link rel="canonical" href="${url}" />
${HEAD_TRACKING}
  <link rel="stylesheet" href="/assurance-vtc-france/styles.css" />
</head>
<body class="avf avf-guide" data-market-intent="FR" data-site-domain="assurancevtcfrance.com" data-vertical="vtc" data-need="vtc">
${header()}
  <main class="avf-article">
    <nav class="avf-crumbs" aria-label="Fil d'Ariane"><a href="/">Accueil</a> › Guides VTC</nav>
    <h1>Guides assurance VTC</h1>
    <p class="avf-intro">Les réponses aux questions que les chauffeurs nous posent le plus, avant de demander un devis.</p>
    <div class="avf-guides">
${cards}
    </div>
${cta()}
  </main>
${footer()}
</body>
</html>
`;
}

function sitemap() {
  const urls = [`${SITE}/`, `${SITE}/devis`, `${SITE}/guide/`].concat(GUIDES.map((g) => `${SITE}/guide/${g.slug}`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>
`;
}

fs.mkdirSync(OUT, { recursive: true });
GUIDES.forEach((g) => fs.writeFileSync(path.join(OUT, g.slug + ".html"), guidePage(g)));
fs.writeFileSync(path.join(OUT, "index.html"), hubPage());
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap());
console.log("Guides AVF : " + GUIDES.length + " pages + sommaire et sitemap écrits.");

module.exports = { GUIDES };

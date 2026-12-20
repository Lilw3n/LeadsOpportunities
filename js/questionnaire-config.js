/**
 * Configuration questionnaire devis — etapes par categorie et par produit (need).
 * Utilise par landings/devis-steps.js
 */
(function (global) {
  function fieldRow(html) {
    return '<div class="grid">' + html + "</div>";
  }

  function select(name, label, options, required) {
    var req = "";
    var opts = options
      .map(function (o) {
        return '<option value="' + o.v + '">' + o.t + "</option>";
      })
      .join("");
    return (
      "<label>" +
      label +
      '<select name="' +
      name +
      '"' +
      req +
      '><option value="">Choisir...</option>' +
      opts +
      "</select></label>"
    );
  }

  function input(name, label, type, placeholder, required) {
    var req = "";
    var t = type || "text";
    var extra = "";
    if (t === "email" || name === "email") extra = ' autocomplete="email" inputmode="email" enterkeyhint="next"';
    else if (t === "tel" || name === "phone") extra = ' autocomplete="tel-national" inputmode="tel" enterkeyhint="next"';
    else if (name === "firstName") extra = ' autocomplete="given-name"';
    else if (name === "lastName") extra = ' autocomplete="family-name"';
    else if (name === "fullName") extra = ' autocomplete="name"';
    else if (name === "street") extra = ' autocomplete="street-address"';
    else if (name === "postalCode") extra = ' autocomplete="postal-code" inputmode="numeric"';
    else if (name === "cityFull") extra = ' autocomplete="address-level2"';
    return (
      "<label>" +
      label +
      '<input id="' +
      name +
      '" name="' +
      name +
      '" type="' +
      t +
      '" placeholder="' +
      (placeholder || "") +
      '"' +
      extra +
      req +
      " /></label>"
    );
  }

  function contactPair() {
    if (global.ContactPair && global.ContactPair.pairHtml) return global.ContactPair.pairHtml();
    return fieldRow(
      input("phone", "Telephone mobile", "tel", "06 12 34 56 78", true) +
        input("email", "E-mail", "email", "vous@email.fr", true)
    );
  }

  var PLATE_LABEL = "Plaque d'immatriculation";
  var PLATE_PLACEHOLDER = "AA-123-BB";
  var SIRET_LABEL = "SIREN (9) ou SIRET (14 chiffres)";
  var SIRET_PLACEHOLDER = "123456789 ou 12345678901234";

  var PLATE_FIELD_NAMES = [
    "autoPlate",
    "vtcVehiclePlate",
    "vehiclePlate",
    "motoPlate",
    "tempVehiclePlate",
    "fleetMainPlate",
    "rvPlate",
  ];
  var SIRET_FIELD_NAMES = ["companySiret", "collectiveSiret", "siret"];
  var MOBILITY_NEEDS = ["auto", "moto", "vtc", "vsp", "flotte", "temporaire", "caravane"];
  var PRO_NEEDS = [
    "rc-pro",
    "mrp",
    "decennale",
    "pj-pro",
    "dirigeant",
    "credit-pro",
    "tns",
    "collective",
    "flotte",
    "vtc",
  ];

  function plateField(name, required) {
    return input(name, PLATE_LABEL, "text", PLATE_PLACEHOLDER, required !== false);
  }

  function siretField(name, required) {
    return input(name || "companySiret", SIRET_LABEL, "text", SIRET_PLACEHOLDER, required !== false);
  }

  function textarea(name, label, placeholder, required) {
    var req = "";
    return (
      "<label>" +
      label +
      '<textarea name="' +
      name +
      '" rows="3" placeholder="' +
      (placeholder || "") +
      '"' +
      req +
      "></textarea></label>"
    );
  }

  function wizardSection(stepName, title, body, hidden) {
    return (
      '<section class="wizard-step"' +
      (hidden !== false ? " hidden" : "") +
      ' data-step="context" data-step-name="' +
      stepName +
      '">' +
      "<h3>" +
      title +
      "</h3>" +
      body +
      "</section>"
    );
  }

  function animauxWizardSection() {
    return wizardSection(
      "animaux",
      "Votre animal de compagnie",
      fieldRow(
        select("petSpecies", "Espece", [
          { v: "chien", t: "Chien" },
          { v: "chat", t: "Chat" },
          { v: "nac", t: "NAC (lapin, furet…)" },
          { v: "autre", t: "Autre" },
        ]) +
          input("petName", "Prenom de l animal (facultatif)", "text", "Ex. Max", false)
      ) +
        fieldRow(
          select("petAge", "Age", [
            { v: "0-1", t: "Moins de 1 an" },
            { v: "1-4", t: "1 a 4 ans" },
            { v: "4-7", t: "4 a 7 ans" },
            { v: "7plus", t: "Plus de 7 ans" },
          ]) +
            input("petBirthDate", "Date de naissance (si connue)", "date", "", false)
        ) +
        fieldRow(
          input("petBreed", "Race (si connue)", "text", "Ex. Labrador", false) +
            select("petSex", "Sexe", [
              { v: "male", t: "Male" },
              { v: "female", t: "Femelle" },
            ])
        ) +
        fieldRow(
          select("petIdentification", "Identification", [
            { v: "puce", t: "Puce electronique" },
            { v: "tatouage", t: "Tatouage" },
            { v: "en_cours", t: "En cours (chiot/chaton)" },
            { v: "aucun", t: "Aucune pour l instant" },
          ]) +
            input("petChipNumber", "Numero de puce (15 chiffres)", "text", "Facultatif", false)
        ) +
        fieldRow(
          select("petSterilized", "Sterilise / castre", [
            { v: "oui", t: "Oui" },
            { v: "non", t: "Non" },
            { v: "ns", t: "Je ne sais pas" },
          ]) +
            select("petVaccinated", "Vaccins a jour", [
              { v: "oui", t: "Oui" },
              { v: "non", t: "Non" },
              { v: "en_cours", t: "Carnet en cours" },
            ], false)
        ) +
        fieldRow(
          select("petCurrentInsurance", "Assurance actuelle", [
            { v: "aucune", t: "Aucune" },
            { v: "en_cours", t: "Contrat en cours" },
            { v: "resiliation", t: "Resiliation / changement" },
          ], false) +
            select("petHealthHistory", "Antecedents sante", [
              { v: "aucun", t: "Aucun probleme connu" },
              { v: "chronique", t: "Maladie chronique" },
              { v: "operation", t: "Operation recente (< 12 mois)" },
              { v: "ns", t: "Je ne sais pas" },
            ], false)
        ) +
        fieldRow(
          select("petCoverageGoal", "Priorite couverture", [
            { v: "accident", t: "Accidents" },
            { v: "maladie", t: "Maladies" },
            { v: "prevention", t: "Prevention (vaccins, vermifuge)" },
            { v: "complet", t: "Formule complete" },
          ]) +
            select("petJourneyPreference", "Parcours souhaite", [
              { v: "complet", t: "Complet avec tarif indicatif" },
              { v: "rapide", t: "Rappel rapide" },
            ], false)
        ) +
        '<p class="small"><strong>Deux parcours :</strong> <a href="./animaux-express.html">Rapide (~1 min)</a> · <a href="./animaux.html">Complet avec comparatif et tarif</a>.</p>'
    );
  }

  /* ——— Contexte par categorie ——— */

  var CATEGORY_CONTEXT = {
    mobilite: function () {
      return wizardSection(
        "mobilite",
        "Votre vehicule",
        fieldRow(
          select("vehicleType", "Type de vehicule", [
            { v: "auto", t: "Voiture" },
            { v: "vsp", t: "Voiture sans permis" },
            { v: "moto", t: "Moto / scooter" },
            { v: "utilitaire", t: "Utilitaire" },
            { v: "autre", t: "Autre" },
          ]) +
            input("vehicleYear", "Annee du vehicule", "text", "Ex. 2019", true)
        ) +
          fieldRow(
            select("vehicleUsage", "Usage principal", [
              { v: "prive", t: "Prive" },
              { v: "pro", t: "Professionnel" },
              { v: "mixte", t: "Mixte" },
            ]) +
              select("currentInsurerMob", "Assureur actuel", [
                { v: "aucun", t: "Pas encore assure" },
                { v: "en_cours", t: "Contrat en cours" },
                { v: "resilie", t: "Resilie recemment" },
              ])
          ) +
          fieldRow(
            select("bonusMalus", "Bonus-malus (si connu)", [
              { v: "", t: "Je ne sais pas" },
              { v: "50", t: "50" },
              { v: "0.50", t: "0,50" },
              { v: "1.00", t: "1,00 et plus" },
            ], false) +
              input("claims24Months", "Sinistres sur 24 mois", "number", "Ex. 0", false)
          ) +
          fieldRow(
            plateField("vehiclePlate", true) +
              input("driverAge", "Age du conducteur", "number", "Ex. 32", false)
          ) +
          fieldRow(
            input("garageDepartment", "Departement de garage", "text", "Ex. 75", false)
          ) +
          '<label class="field-check"><input type="checkbox" name="isFleet" value="oui" /> <span>Plusieurs vehicules a assurer</span></label>'
      );
    },

    sante: function () {
      return wizardSection(
        "sante",
        "Votre profil sante",
        fieldRow(
          select("householdType", "Qui souhaitez-vous couvrir ?", [
            { v: "solo", t: "Moi seul(e)" },
            { v: "couple", t: "Couple" },
            { v: "famille", t: "Famille avec enfants" },
          ]) +
            input("householdCount", "Nombre de personnes", "text", "Ex. 3", true)
        ) +
          fieldRow(
            select("currentHealthCover", "Couverture actuelle", [
              { v: "secu", t: "Securite sociale seule" },
              { v: "mutuelle", t: "Mutuelle en cours" },
              { v: "employeur", t: "Mutuelle employeur" },
            ]) +
              select("healthPriority", "Priorite principale", [
                { v: "hospitalisation", t: "Hospitalisation" },
                { v: "dentaire", t: "Dentaire / optique" },
                { v: "equilibre", t: "Equilibre global" },
                { v: "budget", t: "Petit budget" },
              ])
          )
      );
    },

    habitat: function () {
      return wizardSection(
        "habitat",
        "Votre logement",
        fieldRow(
          select("propertyType", "Type de bien", [
            { v: "appart", t: "Appartement" },
            { v: "maison", t: "Maison" },
            { v: "local", t: "Local / dependance" },
          ]) +
            select("occupancyStatus", "Vous etes", [
              { v: "locataire", t: "Locataire" },
              { v: "proprio", t: "Proprietaire occupant" },
              { v: "pno", t: "Proprietaire non occupant" },
            ])
        ) +
          fieldRow(
            input("propertySurface", "Surface approximative (m2)", "text", "Ex. 65", true) +
              select("habitationUse", "Usage", [
                { v: "principal", t: "Residence principale" },
                { v: "secondaire", t: "Residence secondaire" },
                { v: "location", t: "Location" },
              ])
          )
      );
    },

    finance: function () {
      return wizardSection(
        "finance",
        "Votre projet de financement",
        fieldRow(
          select("financeProject", "Nature du projet", [
            { v: "achat", t: "Achat immobilier" },
            { v: "rachat", t: "Rachat de credits" },
            { v: "conso", t: "Credit consommation" },
            { v: "pro", t: "Investissement pro" },
            { v: "renegociation", t: "Renegociation" },
          ]) +
            input("financeAmount", "Montant souhaite (EUR)", "text", "Ex. 180000", true)
        ) +
          fieldRow(
            select("employmentStatus", "Situation professionnelle", [
              { v: "cdi", t: "CDI" },
              { v: "cdd", t: "CDD / interim" },
              { v: "indep", t: "Independant / TNS" },
              { v: "retraite", t: "Retraite" },
              { v: "autre", t: "Autre" },
            ]) +
              input("monthlyIncome", "Revenus mensuels nets foyer (EUR)", "text", "Ex. 3500", true)
          )
      );
    },

    pro: function () {
      return wizardSection(
        "pro",
        "Votre activite professionnelle",
        fieldRow(
          input("businessActivity", "Activite / metier", "text", "Ex. consultant IT", true) +
            select("legalForm", "Forme juridique", [
              { v: "ei", t: "Entreprise individuelle" },
              { v: "sarl", t: "SARL / EURL" },
              { v: "sas", t: "SAS / SASU" },
              { v: "autre", t: "Autre" },
            ])
        ) +
          fieldRow(
            input("employeeCount", "Nombre de salaries", "text", "0 si seul", true) +
              input("annualRevenue", "Chiffre d affaires annuel (EUR)", "text", "Facultatif", false)
          ) +
          fieldRow(
            input("companyName", "Raison sociale", "text", "Ex. SARL Dupont", true) +
              siretField("companySiret", true)
          )
      );
    },

    patrimoine: function () {
      return wizardSection(
        "patrimoine",
        "Vos objectifs patrimoniaux",
        fieldRow(
          select("patrimonyGoal", "Objectif principal", [
            { v: "epargne", t: "Epargner / placer" },
            { v: "retraite", t: "Preparer la retraite" },
            { v: "transmission", t: "Transmission" },
            { v: "protection", t: "Proteger la famille" },
            { v: "gav", t: "Accidents de la vie" },
          ]) +
            select("investHorizon", "Horizon", [
              { v: "court", t: "Moins de 5 ans" },
              { v: "moyen", t: "5 a 10 ans" },
              { v: "long", t: "Plus de 10 ans" },
            ])
        ) +
          fieldRow(
            input("initialAmount", "Montant a placer (EUR)", "text", "Facultatif", false) +
              select("riskProfile", "Profil", [
                { v: "prudent", t: "Prudent" },
                { v: "equilibre", t: "Equilibre" },
                { v: "dynamique", t: "Dynamique" },
              ])
          )
      );
    },

    animaux: function () {
      return animauxWizardSection();
    },

    niches: function () {
      return wizardSection(
        "niches",
        "Votre assurance de niche",
        fieldRow(
          select("nicheProduct", "Produit concerne", [
            { v: "chasse", t: "Chasse" },
            { v: "equitation", t: "Equitation / cheval" },
            { v: "instrument", t: "Instrument de musique" },
            { v: "materiel-photo", t: "Materiel photo / video" },
            { v: "bateau", t: "Bateau plaisance" },
            { v: "caravane", t: "Caravane / camping-car" },
            { v: "autre", t: "Autre niche" },
          ]) +
            select("nicheUsage", "Usage principal", [
              { v: "loisir", t: "Loisir / particulier" },
              { v: "pro", t: "Professionnel" },
              { v: "association", t: "Association / club" },
            ])
        ) +
          fieldRow(
            input("nicheAssetValue", "Valeur du bien assure (EUR)", "text", "Ex. 5000", false) +
              select("nicheExperience", "Experience / anciennete", [
                { v: "debutant", t: "Debutant" },
                { v: "intermediaire", t: "2 a 5 ans" },
                { v: "confirme", t: "Plus de 5 ans" },
              ], false)
          ) +
          textarea("nicheDetails", "Precision sur votre besoin", "Activite, zone, saison, sinistres…", false)
      );
    },
  };

  /* ——— Etapes specifiques par produit (need) ——— */

  var NEED_OVERLAYS = {
    vtc: function () {
      return wizardSection(
        "vtc",
        "Profil chauffeur VTC",
        fieldRow(
          select("vtcStatus", "Statut", [
            { v: "actif", t: "Chauffeur actif (Uber, Bolt…)" },
            { v: "creation", t: "Creation d activite" },
            { v: "reprise", t: "Reprise / changement assureur" },
          ]) +
            select("vtcPlatform", "Plateforme principale", [
              { v: "uber", t: "Uber" },
              { v: "bolt", t: "Bolt" },
              { v: "heetch", t: "Heetch" },
              { v: "autre", t: "Autre / multi-plateformes" },
            ])
        ) +
          fieldRow(
            input("vtcCity", "Ville d activite", "text", "Ex. Paris", true) +
              input("vtcAnnualKm", "Km annuels estimes", "text", "Ex. 35000", false)
          ) +
          fieldRow(
            select("vtcVehicleCover", "Garanties souhaitees", [
              { v: "rc", t: "RC pro minimum" },
              { v: "etendu", t: "Tiers etendu + RC" },
              { v: "tous_risques", t: "Tous risques" },
            ]) +
              plateField("vtcVehiclePlate", true)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    flotte: function () {
      return wizardSection(
        "flotte",
        "Votre flotte",
        fieldRow(
          input("fleetVehicleCount", "Nombre de vehicules", "number", "Ex. 5", true) +
            select("fleetVehicleTypes", "Types de vehicules", [
              { v: "vl", t: "Voitures legères" },
              { v: "util", t: "Utilitaires" },
              { v: "mix", t: "Mixte" },
            ])
        ) +
          fieldRow(
            select("fleetManagement", "Gestion", [
              { v: "interne", t: "Gestion interne" },
              { v: "loueur", t: "Location longue duree" },
              { v: "leasing", t: "Leasing / LOA" },
            ]) +
              input("fleetMainCity", "Ville principale d exploitation", "text", "Ex. Lyon", true)
          ) +
          fieldRow(
            plateField("fleetMainPlate", true) + siretField("companySiret", true)
          )
      );
    },

    temporaire: function () {
      return wizardSection(
        "temporaire",
        "Assurance temporaire",
        fieldRow(
          select("tempDuration", "Duree souhaitee", [
            { v: "1-7", t: "1 a 7 jours" },
            { v: "8-30", t: "8 a 30 jours" },
            { v: "1-3m", t: "1 a 3 mois" },
          ]) +
            input("tempStartDate", "Date de debut souhaitee", "date", "", true)
        ) +
          fieldRow(
            select("tempReason", "Motif", [
              { v: "achat", t: "Achat vehicule" },
              { v: "pret", t: "Pret vehicule" },
              { v: "depannage", t: "Remplacement" },
              { v: "autre", t: "Autre" },
            ]) +
              input("tempVehicleId", "Marque / modele vehicule", "text", "Ex. Peugeot 208", true)
          ) +
          fieldRow(plateField("tempVehiclePlate", true))
      );
    },

    moto: function () {
      return wizardSection(
        "moto",
        "Deux-roues",
        fieldRow(
          select("motoType", "Type", [
            { v: "moto", t: "Moto" },
            { v: "scooter", t: "Scooter" },
            { v: "cyclo", t: "Cyclomoteur" },
          ]) +
            input("motoCylinder", "Cylindree (cm3)", "text", "Ex. 125", true)
        ) +
          fieldRow(
            select("motoUsage", "Usage", [
              { v: "prive", t: "Prive" },
              { v: "pro", t: "Professionnel (livraison…)" },
            ]) +
              input("motoGarageZip", "Code postal garage", "text", "75001", true)
          ) +
          fieldRow(plateField("motoPlate", true))
      );
    },

    vsp: function () {
      return wizardSection(
        "vsp",
        "Voiture sans permis",
        fieldRow(
          select("vspDriverAgeBand", "Tranche d'age conducteur", [
            { v: "14-15", t: "14-15 ans" },
            { v: "16-17", t: "16-17 ans" },
            { v: "18-25", t: "18-25 ans" },
            { v: "26-45", t: "26-45 ans" },
            { v: "46+", t: "46 ans et plus" },
          ]) +
            select("vspBirthEra", "Annee de naissance (ASSR)", [
              { v: "before_1988", t: "Ne(e) avant 1988" },
              { v: "from_1988", t: "Ne(e) en 1988 ou apres" },
            ])
        ) +
          fieldRow(
            select("vspBsrAm", "Permis AM / BSR", [
              { v: "oui", t: "Oui, en cours de validite" },
              { v: "en_cours", t: "Formation en cours" },
              { v: "non", t: "Pas encore" },
            ]) +
              select("vspAssr", "ASSR scolaire", [
                { v: "oui", t: "Oui" },
                { v: "non", t: "Non / non concerne" },
                { v: "nsp", t: "Je ne sais pas" },
              ])
          ) +
          fieldRow(
            select("vspBrand", "Marque du vehicule", [
              { v: "aixam", t: "Aixam" },
              { v: "ligier", t: "Ligier" },
              { v: "microcar", t: "Microcar" },
              { v: "chatenet", t: "Chatenet" },
              { v: "autre", t: "Autre / je ne sais pas" },
            ]) +
              input("vspYear", "Annee du vehicule", "text", "Ex. 2019", false)
          ) +
          fieldRow(
            select("vspFormula", "Formule souhaitee", [
              { v: "rc", t: "RC (tiers)" },
              { v: "tiers_etendu", t: "Tiers etendu" },
              { v: "tous_risques", t: "Tous risques" },
            ]) +
              plateField("autoPlate", false)
          )
      );
    },

    auto: function () {
      return wizardSection(
        "auto",
        "Assurance automobile",
        fieldRow(
          input("autoMakeModel", "Marque et modele", "text", "Ex. Renault Clio", true) +
            input("autoYear", "Annee de mise en circulation", "text", "Ex. 2020", true)
        ) +
          fieldRow(
            select("autoFormula", "Formule souhaitee", [
              { v: "tiers", t: "Au tiers" },
              { v: "tiers_etendu", t: "Tiers etendu" },
              { v: "tous_risques", t: "Tous risques" },
            ]) +
              select("autoParking", "Stationnement habituel", [
                { v: "garage", t: "Garage / box" },
                { v: "parking", t: "Parking prive" },
                { v: "voie", t: "Voie publique" },
              ])
          ) +
          fieldRow(
            select("autoDriverProfile", "Profil conducteur principal", [
              { v: "standard", t: "Conducteur experimente" },
              { v: "jeune", t: "Jeune conducteur (- 3 ans permis)" },
              { v: "second", t: "Second conducteur a declarer" },
            ]) +
              select("autoCurrentContract", "Contrat actuel", [
                { v: "aucun", t: "Pas encore assure" },
                { v: "en_cours", t: "Assurance en cours" },
                { v: "resiliation", t: "Resiliation / sans interruption" },
              ])
          ) +
          fieldRow(
            plateField("autoPlate", true) +
              input("autoAnnualKm", "Km annuels estimes", "text", "Ex. 12000", false)
          )
      );
    },

    sante: function () {
      return wizardSection(
        "sante",
        "Mutuelle sante",
        fieldRow(
          select("healthStatus", "Votre statut", [
            { v: "salarie", t: "Salarie" },
            { v: "tns", t: "Independant / TNS" },
            { v: "retraite", t: "Retraite" },
            { v: "etudiant", t: "Etudiant" },
            { v: "autre", t: "Autre" },
          ]) +
            input("healthAge", "Age de l assure principal", "number", "Ex. 38", true)
        ) +
          fieldRow(
            select("healthHousehold", "Qui assurer ?", [
              { v: "solo", t: "Moi seul(e)" },
              { v: "couple", t: "Couple" },
              { v: "famille", t: "Famille (enfants)" },
            ]) +
              select("healthCurrent", "Mutuelle actuelle", [
                { v: "aucune", t: "Aucune / securite sociale seule" },
                { v: "employeur", t: "Mutuelle employeur" },
                { v: "individuelle", t: "Contrat individuel" },
                { v: "changement", t: "Changement / mise en concurrence" },
              ])
          ) +
          fieldRow(
            select("healthNeeds", "Postes prioritaires", [
              { v: "hospitalisation", t: "Hospitalisation" },
              { v: "dentaire", t: "Dentaire" },
              { v: "optique", t: "Optique" },
              { v: "equilibre", t: "Equilibre global" },
            ]) +
              select("healthRenewal", "Echeance du contrat", [
                { v: "immediat", t: "Des que possible" },
                { v: "1-3m", t: "Dans 1 a 3 mois" },
                { v: "plus3m", t: "Plus de 3 mois" },
                { v: "ns", t: "Pas de contrat en cours" },
              ], false)
          )
      );
    },

    habitation: function () {
      return wizardSection(
        "habitation",
        "Assurance habitation",
        fieldRow(
          select("homeType", "Type de logement", [
            { v: "appart", t: "Appartement" },
            { v: "maison", t: "Maison" },
            { v: "studio", t: "Studio / T1" },
          ]) +
            select("homeStatus", "Vous etes", [
              { v: "locataire", t: "Locataire" },
              { v: "proprio", t: "Proprietaire occupant" },
              { v: "coloc", t: "Colocation" },
            ])
        ) +
          fieldRow(
            input("homeSurface", "Surface (m2)", "text", "Ex. 65", true) +
              input("homeCity", "Ville du logement", "text", "Ex. Nantes", true)
          ) +
          fieldRow(
            select("homeOccupancy", "Occupation", [
              { v: "rp", t: "Residence principale" },
              { v: "secondaire", t: "Residence secondaire" },
              { v: "location", t: "Location meublee (bailleur)" },
            ]) +
              select("homeValuables", "Valeur du mobilier estimee", [
                { v: "moins15", t: "Moins de 15 000 EUR" },
                { v: "15-30", t: "15 000 a 30 000 EUR" },
                { v: "plus30", t: "Plus de 30 000 EUR" },
              ], false)
          ) +
          fieldRow(
            select("homeClaims", "Sinistres habitation 3 ans", [
              { v: "aucun", t: "Aucun" },
              { v: "1", t: "1 sinistre" },
              { v: "2plus", t: "2 et plus" },
            ], false) +
              select("homeCurrent", "Contrat actuel", [
                { v: "aucun", t: "Pas encore assure" },
                { v: "en_cours", t: "Contrat en cours" },
                { v: "echeance", t: "Echeance proche" },
              ], false)
          )
      );
    },

    mrh: function () {
      return wizardSection(
        "mrh",
        "Multirisque habitation",
        fieldRow(
          select("mrhProperty", "Bien assure", [
            { v: "appart", t: "Appartement" },
            { v: "maison", t: "Maison individuelle" },
            { v: "dependance", t: "Maison + dependances" },
          ]) +
            select("mrhStatus", "Statut", [
              { v: "locataire", t: "Locataire" },
              { v: "proprio", t: "Proprietaire occupant" },
              { v: "pno", t: "Proprietaire bailleur" },
            ])
        ) +
          fieldRow(
            input("mrhSurface", "Surface habitable (m2)", "text", "Ex. 95", true) +
              input("mrhRebuildValue", "Valeur de reconstruction (EUR)", "text", "Ex. 180000", false)
          ) +
          fieldRow(
            select("mrhOptions", "Garanties recherchees", [
              { v: "standard", t: "Pack standard (incendie, degats eaux, vol)" },
              { v: "etendu", t: "Etendu (objets valeur, piscine…)" },
              { v: "premium", t: "Premium / tous risques habitation" },
            ]) +
              select("mrhAlarm", "Securite du logement", [
                { v: "aucune", t: "Sans alarme" },
                { v: "alarme", t: "Alarme / detecteurs" },
                { v: "videosurveillance", t: "Videosurveillance" },
              ], false)
          )
      );
    },

    rachat: function () {
      return wizardSection(
        "rachat",
        "Rachat de credits",
        fieldRow(
          select("restructureGoal", "Objectif", [
            { v: "mensualites", t: "Baisser les mensualites" },
            { v: "tresorerie", t: "Degager de la tresorerie" },
            { v: "les_deux", t: "Les deux" },
          ]) +
            input("restructureMonthly", "Mensualites actuelles totales (EUR)", "text", "Ex. 1200", true)
        ) +
          fieldRow(
            input("restructureDebt", "Encours total estime (EUR)", "text", "Ex. 85000", true) +
              select("restructureCredits", "Types de credits", [
                { v: "conso", t: "Credits consommation" },
                { v: "immo", t: "Pret immobilier inclus" },
                { v: "mix", t: "Mixte" },
              ])
          ) +
          fieldRow(
            select("restructureSituation", "Situation", [
              { v: "stable", t: "Revenus stables" },
              { v: "baisse", t: "Revenus en baisse" },
              { v: "incident", t: "Incident bancaire / fichage" },
            ], false) +
              input("restructureProperty", "Bien immobilier en garantie ?", "text", "Oui / Non / A preciser", false)
          )
      );
    },

    conso: function () {
      return wizardSection(
        "conso",
        "Credit consommation",
        fieldRow(
          select("consoProject", "Projet", [
            { v: "vehicule", t: "Vehicule" },
            { v: "travaux", t: "Travaux" },
            { v: "personnel", t: "Projet personnel" },
            { v: "autre", t: "Autre" },
          ]) +
            input("consoAmount", "Montant souhaite (EUR)", "text", "Ex. 15000", true)
        ) +
          fieldRow(
            select("consoDuration", "Duree souhaitee", [
              { v: "12-36", t: "12 a 36 mois" },
              { v: "37-60", t: "37 a 60 mois" },
              { v: "60plus", t: "Plus de 60 mois" },
            ]) +
              select("consoEmployment", "Situation pro", [
                { v: "cdi", t: "CDI" },
                { v: "cdd", t: "CDD / interim" },
                { v: "indep", t: "Independant" },
                { v: "retraite", t: "Retraite" },
              ])
          ) +
          fieldRow(
            select("consoExisting", "Credits en cours", [
              { v: "non", t: "Non" },
              { v: "oui_leger", t: "Oui, charge legere" },
              { v: "oui_important", t: "Oui, charge importante" },
            ], false) +
              input("consoDownPayment", "Apport (EUR)", "text", "Facultatif", false)
          )
      );
    },

    "credit-pro": function () {
      return wizardSection(
        "credit-pro",
        "Credit professionnel",
        fieldRow(
          input("proCreditActivity", "Activite financee", "text", "Ex. achat materiel BTP", true) +
            input("proCreditAmount", "Montant (EUR)", "text", "Ex. 50000", true)
        ) +
          fieldRow(
            select("proCreditHorizon", "Horizon de remboursement", [
              { v: "court", t: "Moins de 3 ans" },
              { v: "moyen", t: "3 a 7 ans" },
              { v: "long", t: "Plus de 7 ans" },
            ]) +
              input("proCreditCompanyAge", "Anciennete de l entreprise (ans)", "text", "Ex. 4", true)
          ) +
          fieldRow(
            select("proCreditGuarantee", "Garanties disponibles", [
              { v: "ca", t: "CA / bilans" },
              { v: "hypo", t: "Hypotheque personnelle" },
              { v: "caution", t: "Caution / garantie BPI" },
              { v: "a_definir", t: "A definir avec le conseiller" },
            ], false) +
              textarea("proCreditDetails", "Precision", "Equipement, tresorerie, BFR…", false)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    renegociation: function () {
      return wizardSection(
        "renegociation",
        "Renegociation de pret",
        fieldRow(
          input("renoInitial", "Capital restant du (EUR)", "text", "Ex. 185000", true) +
            input("renoRate", "Taux actuel (%)", "text", "Ex. 3,45", true)
        ) +
          fieldRow(
            input("renoMonthly", "Mensualite actuelle (EUR)", "text", "Ex. 980", true) +
              select("renoBank", "Banque actuelle", [
                { v: "grand_reseau", t: "Grand reseau" },
                { v: "mutuelle", t: "Banque mutualiste" },
                { v: "en_ligne", t: "Banque en ligne" },
                { v: "autre", t: "Autre" },
              ], false)
          ) +
          fieldRow(
            select("renoGoal", "Objectif", [
              { v: "taux", t: "Baisser le taux" },
              { v: "duree", t: "Ajuster la duree" },
              { v: "assurance", t: "Pret + assurance emprunteur" },
            ]) +
              select("renoTiming", "Souhaitez-vous", [
                { v: "urgent", t: "Etude rapide" },
                { v: "echeance", t: "A l echeance du pret" },
                { v: "info", t: "Simple simulation" },
              ], false)
          )
      );
    },

    mrp: function () {
      return wizardSection(
        "mrp",
        "Multirisque professionnelle",
        fieldRow(
          input("mrpActivity", "Activite / secteur", "text", "Ex. restauration", true) +
            select("mrpPremises", "Locaux", [
              { v: "locataire", t: "Locataire" },
              { v: "proprio", t: "Proprietaire" },
              { v: "domicile", t: "Activite au domicile" },
            ])
        ) +
          fieldRow(
            input("mrpSurface", "Surface locaux (m2)", "text", "Ex. 120", false) +
              input("mrpStockValue", "Valeur stock / materiel (EUR)", "text", "Ex. 40000", false)
          ) +
          fieldRow(
            select("mrpTurnover", "CA annuel", [
              { v: "moins100", t: "Moins de 100 kEUR" },
              { v: "100-500", t: "100 a 500 kEUR" },
              { v: "plus500", t: "Plus de 500 kEUR" },
            ]) +
              select("mrpPerteExploit", "Perte d exploitation", [
                { v: "oui", t: "Souhaitee" },
                { v: "non", t: "Non necessaire" },
                { v: "ns", t: "A definir" },
              ], false)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    "pj-pro": function () {
      return wizardSection(
        "pj-pro",
        "Protection juridique professionnelle",
        fieldRow(
          input("pjProActivity", "Activite", "text", "Ex. e-commerce", true) +
            select("pjProSize", "Taille", [
              { v: "solo", t: "Auto-entrepreneur / solo" },
              { v: "tpe", t: "TPE (1-9 salaries)" },
              { v: "pme", t: "PME (10+ salaries)" },
            ])
        ) +
          fieldRow(
            select("pjProRisks", "Risques principaux", [
              { v: "clients", t: "Litiges clients" },
              { v: "fournisseurs", t: "Fournisseurs / sous-traitance" },
              { v: "social", t: "Social / URSSAF" },
              { v: "mix", t: "Plusieurs" },
            ]) +
              select("pjProDispute", "Litige en cours", [
                { v: "non", t: "Non" },
                { v: "oui", t: "Oui" },
              ], false)
          ) +
          textarea("pjProDetails", "Contexte", "Contrats, pays, volume…", false) +
          fieldRow(siretField("companySiret", true))
      );
    },

    dirigeant: function () {
      return wizardSection(
        "dirigeant",
        "Assurance dirigeant / homme cle",
        fieldRow(
          select("keyPersonRole", "Fonction", [
            { v: "gerant", t: "Gerant / president" },
            { v: "associe", t: "Associe majoritaire" },
            { v: "expert", t: "Expert / homme cle" },
          ]) +
            input("keyPersonAge", "Age du dirigeant", "number", "Ex. 45", true)
        ) +
          fieldRow(
            input("keyPersonIncome", "Revenu ou remuneration annuelle (EUR)", "text", "Ex. 72000", true) +
              select("keyPersonCover", "Couverture recherchee", [
                { v: "deces", t: "Deces" },
                { v: "invalidite", t: "Invalidite" },
                { v: "itt", t: "Arret de travail" },
                { v: "pack", t: "Pack complet" },
              ])
          ) +
          fieldRow(
            select("keyPersonCompany", "Structure", [
              { v: "sasu", t: "SASU / SAS" },
              { v: "sarl", t: "SARL / EURL" },
              { v: "ei", t: "EI / micro" },
              { v: "autre", t: "Autre" },
            ], false) +
              input("keyPersonCapital", "Capital a garantir (EUR)", "text", "Facultatif", false)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    retraite: function () {
      return wizardSection(
        "retraite",
        "Retraite supplementaire",
        fieldRow(
          select("retireGoal", "Objectif", [
            { v: "complement", t: "Completer les revenus" },
            { v: "optimiser", t: "Optimiser la fiscalite" },
            { v: "transmission", t: "Preparer la transmission" },
          ]) +
            input("retireAge", "Age actuel", "number", "Ex. 42", true)
        ) +
          fieldRow(
            select("retireHorizon", "Horizon avant retraite", [
              { v: "moins10", t: "Moins de 10 ans" },
              { v: "10-20", t: "10 a 20 ans" },
              { v: "plus20", t: "Plus de 20 ans" },
            ]) +
              input("retireMonthly", "Versement mensuel envisage (EUR)", "text", "Ex. 200", false)
          ) +
          fieldRow(
            select("retireVehicle", "Support connu", [
              { v: "per", t: "PER" },
              { v: "assurance_vie", t: "Assurance vie" },
              { v: "article83", t: "Article 83 / 39" },
              { v: "ns", t: "A definir avec le conseiller" },
            ], false) +
              select("retireStatus", "Statut", [
                { v: "salarie", t: "Salarie" },
                { v: "tns", t: "TNS" },
                { v: "deja_retraite", t: "Deja retraite" },
              ])
          )
      );
    },

    gav: function () {
      return wizardSection(
        "gav",
        "Garantie accidents de la vie",
        fieldRow(
          select("gavHousehold", "Personnes a couvrir", [
            { v: "solo", t: "Moi seul(e)" },
            { v: "couple", t: "Couple" },
            { v: "famille", t: "Famille" },
          ]) +
            select("gavPriority", "Priorite", [
              { v: "invalidite", t: "Invalidite / dependance" },
              { v: "deces", t: "Capital deces accident" },
              { v: "itt", t: "Incapacite temporaire" },
              { v: "pack", t: "Pack complet" },
            ])
        ) +
          fieldRow(
            select("gavSports", "Sports / loisirs a risque", [
              { v: "non", t: "Non" },
              { v: "oui", t: "Oui (ski, VTT, escalade…)" },
            ], false) +
              select("gavExisting", "Contrat GAV existant", [
                { v: "non", t: "Non" },
                { v: "oui", t: "Oui, a comparer" },
              ], false)
          )
      );
    },

    pj: function () {
      return wizardSection(
        "pj",
        "Protection juridique particulier",
        fieldRow(
          select("pjScope", "Domaines concernes", [
            { v: "habitat", t: "Logement / voisinage" },
            { v: "conso", t: "Consommation" },
            { v: "travail", t: "Travail" },
            { v: "famille", t: "Famille / succession" },
            { v: "multi", t: "Plusieurs domaines" },
          ]) +
            select("pjDispute", "Litige en cours", [
              { v: "non", t: "Non, prevention" },
              { v: "oui", t: "Oui, besoin immediat" },
            ])
        ) +
          fieldRow(
            select("pjHousing", "Statut logement", [
              { v: "locataire", t: "Locataire" },
              { v: "proprio", t: "Proprietaire" },
              { v: "autre", t: "Autre" },
            ], false) +
              textarea("pjDetails", "Precision", "Type de litige, echeance…", false)
          )
      );
    },

    famille: function () {
      return wizardSection(
        "famille",
        "Assurance scolaire et famille",
        fieldRow(
          select("schoolCover", "Besoin", [
            { v: "scolaire", t: "Assurance scolaire" },
            { v: "extra", t: "Extra-scolaire (sport, colonie)" },
            { v: "famille", t: "Pack famille" },
          ]) +
            input("schoolChildren", "Nombre d enfants", "number", "Ex. 2", true)
        ) +
          fieldRow(
            input("schoolLevel", "Niveau scolaire", "text", "Ex. college, lycee", true) +
              select("schoolActivities", "Activites", [
                { v: "standard", t: "Scolarite classique" },
                { v: "sport", t: "Sport intensif" },
                { v: "internat", t: "Internat / etudes a l etranger" },
              ], false)
          ) +
          fieldRow(
            select("schoolStart", "Date de reprise", [
              { v: "rentree", t: "Rentrée scolaire" },
              { v: "immediat", t: "Des maintenant" },
              { v: "info", t: "Information" },
            ], false) +
              select("schoolExisting", "Contrat en cours", [
                { v: "non", t: "Non" },
                { v: "oui", t: "Oui" },
              ], false)
          )
      );
    },

    tns: function () {
      return wizardSection(
        "tns",
        "Profil TNS",
        fieldRow(
          input("tnsProfession", "Profession / activite", "text", "Ex. infirmier liberal", true) +
            select("tnsRegime", "Regime", [
              { v: "ssi", t: "SSI / RSI artisans" },
              { v: "cipav", t: "CIPAV" },
              { v: "carmf", t: "CARMF / CARCDSF…" },
              { v: "autre", t: "Autre" },
            ])
        ) +
          fieldRow(
            select("tnsNeeds", "Besoins", [
              { v: "sante", t: "Mutuelle sante" },
              { v: "prev", t: "Prevoyance" },
              { v: "both", t: "Sante + prevoyance" },
            ]) +
              input("tnsCa", "Revenu annuel (EUR)", "text", "Facultatif", false)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    collective: function () {
      return wizardSection(
        "collective",
        "Mutuelle collective",
        fieldRow(
          input("collectiveCompany", "Raison sociale", "text", "Ex. SARL Dupont", true) +
            siretField("collectiveSiret", true)
        ) +
          fieldRow(
            input("collectiveHeadcount", "Effectif a couvrir", "number", "Ex. 12", true) +
              select("collectiveStatus", "Statut majoritaire", [
                { v: "cadres", t: "Cadres" },
                { v: "non_cadres", t: "Non-cadres" },
                { v: "ensemble", t: "Ensemble du personnel" },
              ])
          ) +
          fieldRow(
            select("collectiveCurrent", "Contrat actuel", [
              { v: "aucun", t: "Pas de mutuelle" },
              { v: "en_cours", t: "Mutuelle en cours" },
              { v: "renouvellement", t: "Renouvellement / mise en concurrence" },
            ]) +
              input("collectiveBudget", "Budget cible par salarie / mois", "text", "Ex. 45 EUR", false)
          )
      );
    },

    deces: function () {
      return wizardSection(
        "deces",
        "Assurance deces / obseques",
        fieldRow(
          select("decesGoal", "Objectif", [
            { v: "capital", t: "Capital deces" },
            { v: "obseques", t: "Frais d obseques" },
            { v: "both", t: "Les deux" },
          ]) +
            input("decesCapital", "Capital souhaite (EUR)", "text", "Ex. 50000", false)
        ) +
          fieldRow(
            select("decesSmoker", "Fumeur", [
              { v: "non", t: "Non" },
              { v: "oui", t: "Oui" },
              { v: "ns", t: "Prefere ne pas repondre" },
            ], false) +
              input("decesBeneficiary", "Beneficiaire principal", "text", "Conjoint, enfants…", false)
          )
      );
    },

    prevoyance: function () {
      return wizardSection(
        "prevoyance",
        "Prevoyance",
        fieldRow(
          select("prevStatus", "Statut", [
            { v: "salarie", t: "Salarie" },
            { v: "tns", t: "Independant / TNS" },
            { v: "dirigeant", t: "Dirigeant" },
          ]) +
            select("prevRisks", "Risques a couvrir", [
              { v: "itt", t: "Arret de travail" },
              { v: "invalidite", t: "Invalidite" },
              { v: "deces", t: "Deces" },
              { v: "pack", t: "Pack complet" },
            ])
        ) +
          fieldRow(
            input("prevIncome", "Revenu mensuel a proteger (EUR)", "text", "Ex. 3000", true) +
              select("prevWaitingPeriod", "Franchise ITT acceptable", [
                { v: "30", t: "30 jours" },
                { v: "60", t: "60 jours" },
                { v: "90", t: "90 jours et plus" },
              ], false)
          )
      );
    },

    emprunteur: function () {
      return wizardSection(
        "emprunteur",
        "Assurance emprunteur",
        fieldRow(
          select("borrowerGoal", "Projet", [
            { v: "nouveau", t: "Nouveau pret" },
            { v: "lemoine", t: "Changement (loi Lemoine)" },
            { v: "renégociation", t: "Renegociation pret + assurance" },
          ]) +
            input("borrowerRemaining", "Capital restant du (EUR)", "text", "Ex. 150000", false)
        ) +
          fieldRow(
            input("borrowerRate", "Taux actuel (%)", "text", "Ex. 3,2", false) +
              input("borrowerDuration", "Duree restante (ans)", "text", "Ex. 18", false)
          ) +
          fieldRow(
            select("borrowerSmoker", "Fumeur", [
              { v: "non", t: "Non" },
              { v: "oui", t: "Oui" },
            ]) +
              input("borrowerAge", "Age de l emprunteur", "number", "Ex. 42", true)
          )
      );
    },

    pno: function () {
      return wizardSection(
        "pno",
        "Proprietaire non occupant",
        fieldRow(
          select("pnoRental", "Type de location", [
            { v: "nu", t: "Location nue" },
            { v: "meublee", t: "Meublee" },
            { v: "saisonniere", t: "Saisonniere" },
          ]) +
            input("pnoUnits", "Nombre de biens", "number", "Ex. 1", true)
        ) +
          fieldRow(
            input("pnoAddress", "Ville du bien", "text", "Ex. Bordeaux", true) +
              input("pnoSurface", "Surface (m2)", "text", "Ex. 55", false)
          )
      );
    },

    immo: function () {
      return wizardSection(
        "immo",
        "Credit immobilier",
        fieldRow(
          select("immoProjectStage", "Ou en etes-vous ?", [
            { v: "recherche", t: "En recherche de bien" },
            { v: "offre", t: "Offre acceptee / compromis" },
            { v: "signe", t: "Acte prevu" },
          ]) +
            input("immoPropertyPrice", "Prix du bien (EUR)", "text", "Ex. 280000", true)
        ) +
          fieldRow(
            input("immoContribution", "Apport personnel (EUR)", "text", "Ex. 40000", false) +
              select("immoProjectType", "Type de projet", [
                { v: "rp", t: "Residence principale" },
                { v: "locatif", t: "Investissement locatif" },
                { v: "secondaire", t: "Residence secondaire" },
              ])
          )
      );
    },

    "acheteur-immo": function () {
      return (
        wizardSection(
          "recherche-bien",
          "Quel bien recherchez-vous ?",
          '<p class="small">Type, secteur et budget — comme une recherche d\'annonce. <a href="./acheteur-immo.html">Voir les annonces →</a></p>' +
            fieldRow(
              select("propertyTypeSought", "Type de bien", [
                { v: "appartement", t: "Appartement" },
                { v: "maison", t: "Maison" },
                { v: "terrain", t: "Terrain" },
                { v: "local", t: "Local / mixte" },
                { v: "immeuble", t: "Immeuble" },
              ]) +
                input("postalProject", "Code postal", "text", "Ex. 67000", true)
            ) +
            fieldRow(
              input("searchCities", "Ville(s)", "text", "Ex. Strasbourg", false) +
                input("budgetMax", "Budget max (EUR)", "text", "Ex. 280000", true)
            ) +
            fieldRow(
              input("roomsMin", "Pieces min.", "text", "Ex. 3", false) +
                select("sellerType", "Vendeur", [
                  { v: "indifferent", t: "Pro ou particulier" },
                  { v: "particulier", t: "Particulier" },
                  { v: "pro", t: "Professionnel" },
                ])
            )
        ) +
        wizardSection(
          "acheteur-immo",
          "Pret et assurances (optionnel)",
          '<p class="small">Uniquement si vous voulez aussi etudier le financement ou les assurances.</p>' +
            fieldRow(
              select("buyerNeedPret", "Pret immobilier a etudier ?", [
                { v: "oui", t: "Oui" },
                { v: "non", t: "Non" },
                { v: "peut_etre", t: "A definir" },
              ]) +
                select("buyerNeedEmprunteur", "Assurance emprunteur ?", [
                  { v: "oui", t: "Oui (delegation)" },
                  { v: "non", t: "Non" },
                  { v: "banque", t: "Via la banque" },
                ])
            ) +
            fieldRow(
              select("currentHousingStatus", "Logement actuel", [
                { v: "locataire", t: "Locataire" },
                { v: "proprio", t: "Proprietaire occupant" },
                { v: "bailleur", t: "Proprietaire bailleur (PNO)" },
                { v: "autre", t: "Autre" },
              ]) +
                select("referredBy", "Accompagne par", [
                  { v: "negociateur", t: "Negociateur immobilier" },
                  { v: "agence", t: "Agence / mandataire" },
                  { v: "parrain", t: "Parrain / connaissance" },
                  { v: "seul", t: "Seul(e)" },
                ])
            ) +
            fieldRow(
              select("buyerNeedHabitation", "Assurance habitation (future RP) ?", [
                { v: "oui", t: "Oui" },
                { v: "non", t: "Non" },
              ]) +
                select("buyerNeedPno", "PNO (bien loue) ?", [
                  { v: "oui", t: "Oui" },
                  { v: "non", t: "Non" },
                ])
            )
        ) +
        '<p class="small"><a href="./acheteur-immo.html">Vitrine d\'annonces acquereur →</a></p>'
      );
    },

    location: function () {
      return wizardSection(
        "location",
        "Votre projet de location",
        fieldRow(
          select("locationRole", "Vous etes", [
            { v: "locataire", t: "Locataire — je cherche un logement" },
            { v: "bailleur", t: "Bailleur — je mets un bien en location" },
            { v: "gestion", t: "Propriétaire — gestion de bail / IRL / coloc" },
          ]) +
            select("locationType", "Type de bien", [
              { v: "appartement", t: "Appartement" },
              { v: "maison", t: "Maison" },
              { v: "studio", t: "Studio / T1" },
              { v: "colocation", t: "Colocation" },
              { v: "local", t: "Local / commerce" },
            ])
        ) +
          fieldRow(
            input("locationCity", "Ville du bien", "text", "Ex. Nancy, Lunéville", true) +
              input("locationPostal", "Code postal", "text", "Ex. 54000", false)
          ) +
          fieldRow(
            input("locationBudget", "Loyer ou budget max (€ / mois)", "text", "Ex. 650", false) +
              input("locationSurface", "Surface (m²)", "text", "Ex. 58", false)
          ) +
          fieldRow(
            select("locationFurnished", "Meublé ?", [
              { v: "indetermine", t: "Indifférent / à préciser" },
              { v: "nu", t: "Location nue" },
              { v: "meuble", t: "Meublé (résidence)" },
              { v: "chambre", t: "Chambre chez l’habitant / pièce RP" },
              { v: "saisonnier", t: "Saisonnier" },
            ]) +
              select("locationColoc", "Colocation ?", [
                { v: "non", t: "Non" },
                { v: "oui", t: "Oui" },
                { v: "a_preciser", t: "À préciser" },
              ])
          ) +
          fieldRow(
            input("locationColocCount", "Nombre de colocataires", "number", "Ex. 3", false) +
              select("locationColocBail", "Bail coloc", [
                { v: "unique", t: "Bail unique (tous sur le même bail)" },
                { v: "chambres", t: "Baux individuels / chambres" },
                { v: "mixte", t: "Mixte" },
              ])
          ) +
          fieldRow(
            select("locationColocCaution", "Caution coloc", [
              { v: "solidaire", t: "Solidaire" },
              { v: "individuelle", t: "Individuelle" },
            ]) +
              select("locationNeedInsurance", "Assurances à étudier", [
                { v: "oui_locataire", t: "MRH locataire" },
                { v: "oui_pno", t: "PNO / GLI bailleur" },
                { v: "les_deux", t: "Les deux" },
                { v: "non", t: "Plus tard" },
              ])
          ) +
          '<p class="search-section-label">Si vous gérez un bail (propriétaire ou client)</p>' +
          '<div class="field-checks">' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="revision_irl" /> <span>Révision IRL / loyer indexé</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="colocation" /> <span>Colocation</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="quittances" /> <span>Quittances</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="etat_des_lieux" /> <span>État des lieux</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="conge" /> <span>Congé / fin de bail</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="travaux" /> <span>Travaux / accès au logement</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="visites" /> <span>Visites / mise à disposition</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="depot_garantie" /> <span>Dépôt de garantie / vétusté / provision / clés</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="mise_en_demeure" /> <span>Mise en demeure / intérêts de retard</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="annexes" /> <span>Pièces à annexer au bail</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="fiscalite" /> <span>Meublé / TVA / fiscalité bailleur</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="bail_commercial" /> <span>Bail commercial / ILC-ILAT / TVA local</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="impayes" /> <span>Impayés</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="encadrement" /> <span>Encadrement des loyers</span></label>' +
          '<label class="field-check"><input type="checkbox" name="locationGestionNeed" value="pno_gli" /> <span>PNO / GLI</span></label>' +
          "</div>" +
          fieldRow(
            select("locationNoticeKind", "Type d’avis à préparer", [
              { v: "irl", t: "Révision IRL" },
              { v: "travaux", t: "Travaux dans le logement" },
              { v: "visites", t: "Visites / mise à disposition" },
              { v: "conges", t: "Congés (vue d’ensemble)" },
              { v: "conge_locataire", t: "Congé donné par le locataire" },
              { v: "conge_bailleur", t: "Congé donné par le bailleur" },
              { v: "conge_commercial", t: "Congé / bail commercial" },
              { v: "depot_garantie", t: "Dépôt de garantie / vétusté / provision / clés" },
              { v: "mise_en_demeure", t: "Mise en demeure / intérêts de retard" },
              { v: "annexes", t: "Pièces à annexer au bail" },
              { v: "meuble", t: "Location meublée et exonérations" },
              { v: "commercial", t: "Bail commercial et fiscalité" },
              { v: "fiscalite", t: "TVA, taxe foncière, CFE" },
            ]) +
              select("locationMeubleRegime", "Régime meublé / exonération", [
                { v: "lmnp_micro", t: "LMNP micro-BIC" },
                { v: "lmnp_reel", t: "LMNP réel" },
                { v: "lmp", t: "LMP" },
                { v: "chambre_habitant", t: "Chambre chez l’habitant" },
                { v: "partie_rp", t: "Partie de la RP" },
                { v: "tourisme_classe", t: "Meublé de tourisme classé" },
                { v: "saisonnier", t: "Saisonnier / Airbnb" },
              ]) +
              input("locationTravauxJours", "Durée travaux (jours)", "number", "Ex. 25", false)
          ) +
          fieldRow(
            input("irlOld", "Trimestre IRL de référence (bail)", "text", "Ex. 2025-T2", false) +
              input("irlRent", "Loyer actuel HC (€)", "text", "Ex. 650", false)
          ) +
          textarea(
            "locationDetails",
            "Précisions (disponibilité, animaux, DPE, clause de solidarité…)",
            "Ex. disponible septembre, centre-ville, 2 pièces…",
            false
          )
      );
    },

    syndic: function () {
      return wizardSection(
        "syndic",
        "Votre copropriété",
        fieldRow(
          select("syndicRequest", "Votre besoin", [
            { v: "changer", t: "Changer de syndic (mise en concurrence)" },
            { v: "nouveau", t: "Nouveau syndic / copro récente" },
            { v: "conseil", t: "Conseil syndical — devis / questions" },
            { v: "charges", t: "Lire charges, travaux, AG" },
          ]) +
            input("syndicLots", "Nombre de lots (approx.)", "number", "Ex. 12", false)
        ) +
          fieldRow(
            input("syndicCity", "Ville de la copropriété", "text", "Ex. Nancy, Lunéville", true) +
              input("syndicPostal", "Code postal", "text", "Ex. 54300", false)
          ) +
          fieldRow(
            input("syndicName", "Nom de la copropriété (si connu)", "text", "Ex. Résidence du Château", false) +
              select("syndicCurrent", "Syndic actuel", [
                { v: "professionnel", t: "Syndic professionnel" },
                { v: "benevole", t: "Syndic bénévole" },
                { v: "aucun", t: "Pas encore de syndic" },
                { v: "inconnu", t: "Je ne sais pas" },
              ])
          ) +
          textarea(
            "syndicDetails",
            "Contexte (charges, travaux votés, AG…)",
            "Ex. ravalement voté, charges élevées, fin de mandat…",
            false
          )
      );
    },

    decennale: function () {
      return wizardSection(
        "decennale",
        "Assurance decennale",
        fieldRow(
          input("decennaleTrade", "Metier / corps d etat", "text", "Ex. maconnerie", true) +
            select("decennaleExperience", "Experience", [
              { v: "0-3", t: "Moins de 3 ans" },
              { v: "3-10", t: "3 a 10 ans" },
              { v: "10plus", t: "Plus de 10 ans" },
            ])
        ) +
          fieldRow(
            input("decennaleCa", "CA annuel travaux (EUR)", "text", "Ex. 250000", true) +
              select("decennaleClaims", "Sinistres decennale", [
                { v: "aucun", t: "Aucun" },
                { v: "ancien", t: "Sinistre ancien" },
                { v: "en_cours", t: "Sinistre en cours" },
              ], false)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    "rc-pro": function () {
      return wizardSection(
        "rc-pro",
        "RC professionnelle",
        fieldRow(
          input("rcProActivity", "Activite declaree", "text", "Ex. coach sportif", true) +
            select("rcProTurnover", "CA annuel", [
              { v: "moins50", t: "Moins de 50 kEUR" },
              { v: "50-150", t: "50 a 150 kEUR" },
              { v: "150plus", t: "Plus de 150 kEUR" },
            ])
        ) +
          fieldRow(
            select("rcProClaims", "Sinistres RC 5 ans", [
              { v: "aucun", t: "Aucun" },
              { v: "1", t: "1 sinistre" },
              { v: "2plus", t: "2 et plus" },
            ], false) +
              textarea("rcProDescription", "Description de l activite", "Clients, sous-traitance, deplacements…", false)
          ) +
          fieldRow(siretField("companySiret", true))
      );
    },

    "assurance-vie": function () {
      return wizardSection(
        "assurance-vie",
        "Assurance vie / epargne",
        fieldRow(
          select("lifeContractType", "Type de contrat", [
            { v: "fonds_euros", t: "Fonds euros securise" },
            { v: "uc", t: "Unités de compte" },
            { v: "mix", t: "Mixte" },
          ]) +
            input("lifeInitial", "Versement initial (EUR)", "text", "Ex. 10000", true)
        ) +
          fieldRow(
            select("lifeGoal", "Objectif", [
              { v: "epargne", t: "Epargne disponible" },
              { v: "retraite", t: "Retraite" },
              { v: "transmission", t: "Transmission" },
            ]) +
              select("lifeTaxOption", "Fiscalite connue", [
                { v: "ns", t: "A definir avec le conseiller" },
                { v: "pfu", t: "PFU / flat tax" },
                { v: "ir", t: "IR / TMI" },
              ], false)
          )
      );
    },

    animaux: function () {
      return animauxWizardSection();
    },

    chasse: function () {
      return wizardSection(
        "chasse",
        "Assurance chasse",
        fieldRow(
          select("huntLicense", "Permis de chasser", [
            { v: "oui", t: "Oui, valide" },
            { v: "formation", t: "En formation" },
          ]) +
            select("huntCover", "Couverture", [
              { v: "rc", t: "RC chasseur" },
              { v: "journee", t: "Journee / passage" },
              { v: "saison", t: "Saison complete" },
            ])
        ) +
          fieldRow(
            select("huntWeapon", "Type d armes", [
              { v: "carabine", t: "Carabine" },
              { v: "fusil", t: "Fusil" },
              { v: "plusieurs", t: "Plusieurs" },
            ], false) +
              input("huntDepartment", "Departement principal", "text", "Ex. 33", false)
          )
      );
    },

    equitation: function () {
      return wizardSection(
        "equitation",
        "Assurance equitation et cheval",
        fieldRow(
          select("equineRole", "Vous etes", [
            { v: "cavalier", t: "Cavalier particulier" },
            { v: "proprietaire", t: "Proprietaire de cheval" },
            { v: "eleveur", t: "Eleveur / haras" },
            { v: "ecurie", t: "Ecurie / centre equestre" },
            { v: "moniteur", t: "Moniteur / entraineur" },
          ]) +
            select("equineActivity", "Activite principale du cheval", [
              { v: "loisir", t: "Loisir / promenade" },
              { v: "sport", t: "Sport (CSO, dressage, CCE…)" },
              { v: "elevage", t: "Elevage / reproduction" },
              { v: "course_trot", t: "Courses au trot (attele, monte)" },
              { v: "course_galop", t: "Courses au galop (plat, obstacle)" },
              { v: "pension", t: "Pension / enseignement" },
            ])
        ) +
          '<p class="small">Identification de l equide — puce electronique et numero SIRE obligatoires en France (IFCE).</p>' +
          fieldRow(
            input("equineName", "Nom de l equide (facultatif)", "text", "Ex. Quenotte", false) +
              input("equineBirthYear", "Annee de naissance de l equide", "number", "Ex. 2016", true)
          ) +
          fieldRow(
            input("equineHorseValue", "Valeur de l equide (EUR)", "text", "Ex. 15000", true) +
              input("equineSireNumber", "Numero SIRE (facultatif)", "text", "Ex. 2500123456789", false)
          ) +
          fieldRow(
            select("equineIdStatus", "Identification de l equide", [
              { v: "complet", t: "Identifie : puce + SIRE + passeport" },
              { v: "puce_sire", t: "Puce et SIRE, passeport en cours" },
              { v: "puce_seule", t: "Puce posee, enregistrement SIRE en cours" },
              { v: "poulain", t: "Poulain pas encore identifie" },
              { v: "import", t: "Import / identification en cours" },
            ]) +
              select("equineChip", "Puce electronique (encolure)", [
                { v: "oui", t: "Oui, puce implantee" },
                { v: "non", t: "Non / pas encore" },
                { v: "en_cours", t: "Rendez-vous prevu" },
              ])
          ) +
          fieldRow(
            select("equinePassport", "Document d identification (passeport)", [
              { v: "ifce", t: "Passeport IFCE en ma possession" },
              { v: "autre", t: "Autre document (OS, stud-book…)" },
              { v: "en_cours", t: "En cours d obtention" },
              { v: "non", t: "Pas encore" },
            ], false) +
              select("equineHorseSex", "Sexe", [
                { v: "femelle", t: "Femelle / jument" },
                { v: "hongre", t: "Hongre" },
                { v: "male", t: "Entier / etalon" },
              ], false)
          ) +
          fieldRow(
            input("equineHorseCount", "Nombre de chevaux a assurer", "number", "Ex. 1", false)
          ) +
          fieldRow(
            select("equineCover", "Couverture recherchee", [
              { v: "rc", t: "RC equestre (dommages aux tiers)" },
              { v: "mortalite", t: "Mortalite du cheval" },
              { v: "veto", t: "Frais veterinaires" },
              { v: "invalidite", t: "Invalidite / perte d usage" },
              { v: "materiel", t: "Materiel equestre" },
              { v: "pack", t: "Pack complet" },
            ]) +
              select("equineVetCover", "Garanties sante souhaitees", [
                { v: "colique_chirurgie", t: "Colique operatoire / chirurgie" },
                { v: "frais_veto", t: "Frais veterinaires courants (plafond)" },
                { v: "chirurgie_urgence", t: "Chirurgie d urgence vitale" },
                { v: "hospitalisation", t: "Hospitalisation" },
                { v: "pack_sante", t: "Pack sante complet" },
                { v: "non", t: "Pas de garantie sante (RC / mortalite seulement)" },
              ], false)
          ) +
          fieldRow(
            select("equineColicHistory", "Antecedents colique", [
              { v: "jamais", t: "Jamais" },
              { v: "medical", t: "Episode traite medicalement" },
              { v: "operee", t: "Colique operee" },
              { v: "plusieurs", t: "Plusieurs episodes" },
            ], false) +
              select("equineBreedingFocus", "Si elevage : profil", [
                { v: "na", t: "Non concerne" },
                { v: "reproducteur", t: "Etalon / jument reproductrice" },
                { v: "poulains", t: "Production de poulains" },
                { v: "haras_pro", t: "Haras professionnel" },
              ], false)
          ) +
          fieldRow(
            select("equineHousing", "Mode de garde", [
              { v: "pension", t: "Pension (ecurie)" },
              { v: "proprietaire", t: "Chez le proprietaire" },
              { v: "pre", t: "Au pre / paddock" },
              { v: "haras", t: "Haras / elevage" },
            ], false) +
              select("equineFfe", "Licence FFE / competition", [
                { v: "non", t: "Non / loisir sans licence" },
                { v: "ffe", t: "Licence FFE" },
                { v: "competition", t: "Competition (regional, national…)" },
              ], false)
          ) +
          fieldRow(
            textarea(
              "equineMedicalNotes",
              "Antecedents medicaux (facultatif)",
              "Coliques, boiteries, traitements en cours, chirurgies…",
              false
            )
          ) +
          fieldRow(
            textarea("equineDetails", "Precision", "Discipline, entrainement, sinistres passes…", false)
          )
      );
    },

    bateau: function () {
      return wizardSection(
        "bateau",
        "Bateau plaisance",
        fieldRow(
          select("boatType", "Type", [
            { v: "voilier", t: "Voilier" },
            { v: "moteur", t: "Bateau a moteur" },
            { v: "jet", t: "Jet-ski" },
          ]) +
            input("boatLength", "Longueur (m)", "text", "Ex. 8", true)
        ) +
          fieldRow(
            select("boatZone", "Zone de navigation", [
              { v: "cotiere", t: "Cotiere" },
              { v: "large", t: "Large" },
              { v: "fluvial", t: "Fluvial" },
            ]) +
              input("boatValue", "Valeur bateau (EUR)", "text", "Ex. 35000", false)
          )
      );
    },

    caravane: function () {
      return wizardSection(
        "caravane",
        "Caravane / camping-car",
        fieldRow(
          select("rvType", "Type", [
            { v: "caravane", t: "Caravane" },
            { v: "cc", t: "Camping-car" },
            { v: "fourgon", t: "Fourgon amenage" },
          ]) +
            input("rvYear", "Annee", "text", "Ex. 2018", true)
        ) +
          fieldRow(
            input("rvValue", "Valeur (EUR)", "text", "Ex. 45000", false) +
              select("rvUsage", "Usage annuel", [
                { v: "moins30", t: "Moins de 30 jours" },
                { v: "30-90", t: "30 a 90 jours" },
                { v: "plus90", t: "Plus de 90 jours" },
              ], false)
          ) +
          fieldRow(plateField("rvPlate", true))
      );
    },

    instrument: function () {
      return wizardSection(
        "instrument",
        "Instrument de musique",
        fieldRow(
          input("musicInstrument", "Instrument", "text", "Ex. violon", true) +
            input("musicValue", "Valeur (EUR)", "text", "Ex. 8000", true)
        ) +
          fieldRow(
            select("musicUsage", "Usage", [
              { v: "perso", t: "Personnel" },
              { v: "pro", t: "Professionnel / scene" },
            ]) +
              select("musicTransport", "Transport frequent", [
                { v: "oui", t: "Oui" },
                { v: "non", t: "Non" },
              ], false)
          )
      );
    },

    "materiel-photo": function () {
      return wizardSection(
        "materiel-photo",
        "Materiel photo / video",
        fieldRow(
          input("photoKitValue", "Valeur totale du materiel (EUR)", "text", "Ex. 12000", true) +
            select("photoUsage", "Usage", [
              { v: "amateur", t: "Amateur passionne" },
              { v: "pro", t: "Professionnel" },
            ])
        ) +
          fieldRow(
            select("photoMobility", "Deplacements", [
              { v: "local", t: "Local" },
              { v: "national", t: "France" },
              { v: "international", t: "International" },
            ], false) +
              textarea("photoGearList", "Liste indicative", "Boitier, objectifs, drone…", false)
          )
      );
    },

    autre: function () {
      return wizardSection(
        "autre",
        "Precisez votre besoin",
        textarea("customNeed", "Decrivez votre besoin assurance ou financement", "Type de risque, echeance, contexte…", true) +
          fieldRow(
            select("customUrgency", "Urgence", [
              { v: "normal", t: "Sous 48h" },
              { v: "urgent", t: "Aujourd hui / demain" },
              { v: "veille", t: "Simple information" },
            ]) +
              input("customBudget", "Budget indicatif (EUR/mois)", "text", "Facultatif", false)
          )
      );
    },
  };

  /** Niches sans overlay dedie utilisent l etape niches generique */
  var NICHE_NEEDS = ["chasse", "equitation", "vsp", "instrument", "materiel-photo", "bateau", "caravane"];

  function contextForService(service) {
    var need = service.need;
    var cat = service.category || "patrimoine";

    if (typeof NEED_OVERLAYS[need] === "function") {
      return NEED_OVERLAYS[need]();
    }

    if (cat === "niches" || NICHE_NEEDS.indexOf(need) >= 0) {
      return CATEGORY_CONTEXT.niches();
    }

    var fn = CATEGORY_CONTEXT[cat];
    if (fn) return fn();
    return CATEGORY_CONTEXT.patrimoine();
  }

  global.QUESTIONNAIRE_CONFIG = {
    fieldRow: fieldRow,
    select: select,
    input: input,
    contactPair: contactPair,
    textarea: textarea,
    plateField: plateField,
    siretField: siretField,
    PLATE_LABEL: PLATE_LABEL,
    SIRET_LABEL: SIRET_LABEL,
    PLATE_FIELD_NAMES: PLATE_FIELD_NAMES,
    SIRET_FIELD_NAMES: SIRET_FIELD_NAMES,
    MOBILITY_NEEDS: MOBILITY_NEEDS,
    PRO_NEEDS: PRO_NEEDS,
    CATEGORY_CONTEXT: CATEGORY_CONTEXT,
    NEED_OVERLAYS: NEED_OVERLAYS,
    contextForService: contextForService,
  };
})(typeof window !== "undefined" ? window : global);

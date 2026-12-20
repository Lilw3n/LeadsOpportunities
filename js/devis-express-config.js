/**
 * Champs essentiels parcours rapide (devis-express.html) — par categorie et par need.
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

  var BY_CATEGORY = {
    mobilite: function () {
      return (
        fieldRow(
          select("vehicleType", "Type de vehicule", [
            { v: "auto", t: "Voiture" },
            { v: "moto", t: "Moto / scooter" },
            { v: "utilitaire", t: "Utilitaire" },
            { v: "autre", t: "Autre" },
          ]) +
            select("vehicleUsage", "Usage", [
              { v: "prive", t: "Prive" },
              { v: "pro", t: "Professionnel" },
            ])
        ) +
        fieldRow(
          select("currentInsurerMob", "Assurance actuelle", [
            { v: "aucun", t: "Pas encore assure" },
            { v: "en_cours", t: "Contrat en cours" },
            { v: "resilie", t: "Resiliation recente" },
          ], false) +
            input("vehiclePlate", "Plaque d'immatriculation", "text", "AA-123-BB", true)
        )
      );
    },
    sante: function () {
      return fieldRow(
        select("householdType", "Profil", [
          { v: "solo", t: "Moi seul(e)" },
          { v: "couple", t: "Couple" },
          { v: "famille", t: "Famille" },
        ]) +
          select("healthPriority", "Priorite", [
            { v: "hospitalisation", t: "Hospitalisation" },
            { v: "dentaire", t: "Dentaire / optique" },
            { v: "budget", t: "Petit budget" },
          ])
      );
    },
    habitat: function () {
      return fieldRow(
        select("propertyType", "Logement", [
          { v: "appart", t: "Appartement" },
          { v: "maison", t: "Maison" },
        ]) +
          select("occupancyStatus", "Statut", [
            { v: "locataire", t: "Locataire" },
            { v: "proprio", t: "Proprietaire" },
            { v: "pno", t: "Bailleur PNO" },
          ])
      );
    },
    finance: function () {
      return fieldRow(
        select("financeProject", "Projet", [
          { v: "achat", t: "Achat immobilier" },
          { v: "rachat", t: "Rachat de credits" },
          { v: "conso", t: "Credit consommation" },
          { v: "renegociation", t: "Renegociation" },
        ]) +
          input("financeAmount", "Montant (EUR)", "text", "Ex. 180000", true)
      );
    },
    pro: function () {
      return (
        fieldRow(
          input("businessActivity", "Activite / metier", "text", "Ex. plombier", true) +
            select("legalForm", "Statut", [
              { v: "ei", t: "EI / micro" },
              { v: "sarl", t: "SARL / EURL" },
              { v: "sas", t: "SAS / SASU" },
            ], false)
        ) +
        fieldRow(
          input("companySiret", "SIREN (9) ou SIRET (14 chiffres)", "text", "123456789 ou 12345678901234", true)
        )
      );
    },
    patrimoine: function () {
      return fieldRow(
        select("patrimonyGoal", "Objectif", [
          { v: "epargne", t: "Epargne" },
          { v: "retraite", t: "Retraite" },
          { v: "protection", t: "Protection famille" },
          { v: "gav", t: "Accidents de la vie" },
        ]) +
          select("riskProfile", "Profil", [
            { v: "prudent", t: "Prudent" },
            { v: "equilibre", t: "Equilibre" },
            { v: "dynamique", t: "Dynamique" },
          ], false)
      );
    },
    animaux: function () {
      return fieldRow(
        select("petSpecies", "Animal", [
          { v: "chien", t: "Chien" },
          { v: "chat", t: "Chat" },
        ]) +
          select("petIdentification", "Identification", [
            { v: "puce", t: "Puce electronique" },
            { v: "tatouage", t: "Tatouage" },
            { v: "en_cours", t: "En cours" },
          ])
      );
    },
    niches: function () {
      return fieldRow(
        select("nicheProduct", "Produit", [
            { v: "chasse", t: "Chasse" },
            { v: "equitation", t: "Equitation" },
            { v: "vsp", t: "Voiture sans permis" },
            { v: "bateau", t: "Bateau" },
            { v: "autre", t: "Autre niche" },
        ]) +
          input("nicheAssetValue", "Valeur bien (EUR)", "text", "Facultatif", false)
      );
    },
  };

  var BY_NEED = {
    vtc: function () {
      return (
        fieldRow(
          select("vtcStatus", "Statut VTC", [
            { v: "actif", t: "Chauffeur actif" },
            { v: "creation", t: "Creation activite" },
          ]) +
            input("vtcCity", "Ville d activite", "text", "Ex. Paris", true)
        ) +
        fieldRow(
          input("vtcVehiclePlate", "Plaque d'immatriculation", "text", "AA-123-BB", true) +
            input("companySiret", "SIREN (9) ou SIRET (14 chiffres)", "text", "123456789 ou 12345678901234", true)
        )
      );
    },
    auto: function () {
      return (
        fieldRow(
          select("autoFormula", "Formule", [
            { v: "tiers", t: "Au tiers" },
            { v: "tous_risques", t: "Tous risques" },
          ]) +
            select("autoDriverProfile", "Conducteur", [
              { v: "standard", t: "Experimente" },
              { v: "jeune", t: "Jeune conducteur" },
            ], false)
        ) +
        fieldRow(input("autoPlate", "Plaque d'immatriculation", "text", "AA-123-BB", true))
      );
    },
    vsp: function () {
      return (
        fieldRow(
          select("vspDriverAgeBand", "Tranche d'age", [
            { v: "14-15", t: "14-15 ans" },
            { v: "16-17", t: "16-17 ans" },
            { v: "18-25", t: "18-25 ans" },
            { v: "26-45", t: "26-45 ans" },
            { v: "46+", t: "46 ans et plus" },
          ]) +
            select("vspBsrAm", "Permis AM / BSR", [
              { v: "oui", t: "Oui" },
              { v: "en_cours", t: "Formation en cours" },
              { v: "non", t: "Pas encore" },
            ])
        ) +
        fieldRow(
          select("vspBrand", "Marque", [
            { v: "aixam", t: "Aixam" },
            { v: "ligier", t: "Ligier" },
            { v: "microcar", t: "Microcar" },
            { v: "chatenet", t: "Chatenet" },
            { v: "autre", t: "Autre / je ne sais pas" },
          ]) +
            input("autoPlate", "Plaque d'immatriculation", "text", "AA-123-BB", true)
        )
      );
    },
    emprunteur: function () {
      return fieldRow(
        select("borrowerGoal", "Projet", [
          { v: "nouveau", t: "Nouveau pret" },
          { v: "lemoine", t: "Changement (Lemoine)" },
        ]) +
          input("borrowerRemaining", "Capital restant (EUR)", "text", "Ex. 150000", false)
      );
    },
    "rc-pro": function () {
      return (
        fieldRow(
          input("rcProActivity", "Activite", "text", "Ex. consultant", true) +
            select("rcProTurnover", "CA annuel", [
              { v: "moins50", t: "Moins de 50 kEUR" },
              { v: "50-150", t: "50 a 150 kEUR" },
              { v: "150plus", t: "Plus de 150 kEUR" },
            ], false)
        ) +
        fieldRow(
          input("companySiret", "SIREN (9) ou SIRET (14 chiffres)", "text", "123456789 ou 12345678901234", true)
        )
      );
    },
    decennale: function () {
      return (
        fieldRow(
          input("decennaleTrade", "Metier", "text", "Ex. maconnerie", true) +
            input("decennaleCa", "CA travaux (EUR)", "text", "Ex. 200000", true)
        ) +
        fieldRow(
          input("companySiret", "SIREN (9) ou SIRET (14 chiffres)", "text", "123456789 ou 12345678901234", true)
        )
      );
    },
    collective: function () {
      return (
        fieldRow(
          input("collectiveCompany", "Raison sociale", "text", "Ex. SARL Dupont", true) +
            input("collectiveHeadcount", "Effectif a couvrir", "number", "Ex. 12", true)
        ) +
        fieldRow(
          select("collectiveStatus", "Statut majoritaire", [
            { v: "cadres", t: "Cadres" },
            { v: "non_cadres", t: "Non-cadres" },
            { v: "ensemble", t: "Ensemble du personnel" },
          ]) +
            select("collectiveCurrent", "Contrat actuel", [
              { v: "aucun", t: "Pas de mutuelle" },
              { v: "en_cours", t: "Mutuelle en cours" },
              { v: "renouvellement", t: "Renouvellement / mise en concurrence" },
            ])
        ) +
        fieldRow(
          input("collectiveSiret", "SIREN (9) ou SIRET (14 chiffres)", "text", "123456789 ou 12345678901234", true) +
            input("collectiveBudget", "Budget cible par salarie / mois", "text", "Ex. 45 EUR", false)
        )
      );
    },
    chasse: function () {
      return fieldRow(
        select("huntLicense", "Permis de chasser", [
          { v: "oui", t: "Oui, valide" },
          { v: "formation", t: "En formation" },
        ]) +
          select("huntCover", "Couverture", [
            { v: "rc", t: "RC chasseur" },
            { v: "journee", t: "Journee / passage" },
            { v: "saison", t: "Saison complete" },
          ])
      );
    },
    equitation: function () {
      return (
        fieldRow(
          select("equineRole", "Vous etes", [
            { v: "cavalier", t: "Cavalier particulier" },
            { v: "proprietaire", t: "Proprietaire de cheval" },
            { v: "eleveur", t: "Eleveur / haras" },
            { v: "ecurie", t: "Ecurie / centre equestre" },
          ]) +
            select("equineActivity", "Activite du cheval", [
              { v: "loisir", t: "Loisir" },
              { v: "sport", t: "Sport (CSO, dressage…)" },
              { v: "elevage", t: "Elevage / reproduction" },
              { v: "course_trot", t: "Courses au trot" },
              { v: "course_galop", t: "Courses au galop" },
            ])
        ) +
        fieldRow(
          input("equineName", "Nom de l equide (facultatif)", "text", "Ex. Quenotte", false) +
            input("equineBirthYear", "Annee de naissance", "number", "Ex. 2016", true)
        ) +
        fieldRow(
          input("equineHorseValue", "Valeur de l equide (EUR)", "text", "Ex. 15000", true) +
            input("equineSireNumber", "Numero SIRE (facultatif)", "text", "Ex. 2500123456789", false)
        ) +
        fieldRow(
          select("equineIdStatus", "Identification", [
            { v: "complet", t: "Puce + SIRE + passeport" },
            { v: "en_cours", t: "Identification en cours" },
            { v: "poulain", t: "Poulain pas encore identifie" },
          ]) +
            select("equineChip", "Puce electronique", [
              { v: "oui", t: "Oui" },
              { v: "non", t: "Non" },
              { v: "en_cours", t: "En cours" },
            ])
        ) +
        fieldRow(
          select("equineCover", "Couverture recherchee", [
            { v: "rc", t: "RC equestre" },
            { v: "mortalite", t: "Mortalite cheval" },
            { v: "veto", t: "Frais veterinaires" },
            { v: "pack", t: "Pack complet" },
          ]) +
            select("equineVetCover", "Garantie sante prioritaire", [
              { v: "colique_chirurgie", t: "Colique operatoire" },
              { v: "frais_veto", t: "Frais veterinaires" },
              { v: "pack_sante", t: "Pack sante complet" },
              { v: "non", t: "Pas de garantie sante" },
            ], false)
        ) +
        fieldRow(
          select("equineColicHistory", "Antecedents colique", [
            { v: "jamais", t: "Jamais" },
            { v: "medical", t: "Traitement medical" },
            { v: "operee", t: "Colique operee" },
            { v: "plusieurs", t: "Plusieurs episodes" },
          ], false) +
            input("equineHorseCount", "Nombre de chevaux", "number", "Ex. 1", false)
        )
      );
    },
    bateau: function () {
      return fieldRow(
        select("boatType", "Type de bateau", [
          { v: "voilier", t: "Voilier" },
          { v: "moteur", t: "Bateau a moteur" },
          { v: "jet", t: "Jet-ski" },
        ]) +
          select("boatZone", "Zone de navigation", [
            { v: "cotiere", t: "Cotiere" },
            { v: "large", t: "Large" },
            { v: "fluvial", t: "Fluvial" },
          ])
      );
    },
    caravane: function () {
      return fieldRow(
        select("rvType", "Type", [
          { v: "caravane", t: "Caravane" },
          { v: "cc", t: "Camping-car" },
          { v: "fourgon", t: "Fourgon amenage" },
        ]) +
          input("rvYear", "Annee", "text", "Ex. 2018", true)
      );
    },
    instrument: function () {
      return fieldRow(
        input("musicInstrument", "Instrument", "text", "Ex. violon", true) +
          select("musicUsage", "Usage", [
            { v: "perso", t: "Personnel" },
            { v: "pro", t: "Professionnel / scene" },
          ])
      );
    },
    "materiel-photo": function () {
      return fieldRow(
        select("photoUsage", "Usage", [
          { v: "amateur", t: "Amateur passionne" },
          { v: "pro", t: "Professionnel" },
        ]) +
          input("photoKitValue", "Valeur du materiel (EUR)", "text", "Ex. 12000", true)
      );
    },
  };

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
  var PLATE_NAMES = [
    "autoPlate",
    "vtcVehiclePlate",
    "vehiclePlate",
    "motoPlate",
    "tempVehiclePlate",
    "fleetMainPlate",
    "rvPlate",
  ];
  var SIRET_NAMES = ["companySiret", "collectiveSiret", "siret"];

  function htmlHasName(html, names) {
    return names.some(function (n) {
      return html.indexOf('name="' + n + '"') !== -1;
    });
  }

  function fieldsHtmlForService(service) {
    var need = service.need;
    var html = "";
    if (typeof BY_NEED[need] === "function") html = BY_NEED[need]();
    else {
      var cat = service.category || "patrimoine";
      var fn = BY_CATEGORY[cat];
      html = fn ? fn() : BY_CATEGORY.patrimoine();
    }
    if (MOBILITY_NEEDS.indexOf(need) >= 0 && !htmlHasName(html, PLATE_NAMES)) {
      html += fieldRow(input("vehiclePlate", "Plaque d'immatriculation", "text", "AA-123-BB", true));
    }
    if (PRO_NEEDS.indexOf(need) >= 0 && !htmlHasName(html, SIRET_NAMES)) {
      html += fieldRow(
        input("companySiret", "SIREN (9) ou SIRET (14 chiffres)", "text", "123456789 ou 12345678901234", true)
      );
    }
    return html;
  }

  global.DEVIS_EXPRESS_CONFIG = {
    fieldsHtmlForService: fieldsHtmlForService,
  };
})(typeof window !== "undefined" ? window : global);

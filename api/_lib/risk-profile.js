/**
 * Profil risque à partir des pièces (PDF, photos) : lecture IA multimodale + fusion des antécédents.
 * Fournisseurs (ordre RISK_AI_ORDER, défaut gemini,anthropic,openai) :
 *   GEMINI_API_KEY (GEMINI_MODEL, défaut gemini-2.0-flash) · ANTHROPIC_API_KEY (ANTHROPIC_MODEL) · OPENAI_API_KEY (OPENAI_VISION_MODEL)
 */
const { normalizeAnswers, computeEligibility } = require("./eligibility-engine");

const DOC_KINDS = {
  releve_information: "Relevé d'information",
  permis: "Permis de conduire",
  carte_vtc: "Carte professionnelle VTC",
  carte_grise: "Carte grise",
  avis_echeance: "Avis d'échéance",
  kbis_insee: "Kbis / avis INSEE",
  identite: "Pièce d'identité",
  rib: "RIB",
  attestation_assurance: "Attestation d'assurance",
  autre: "Autre",
};

const REQUIRED_VTC = ["permis", "carte_vtc", "carte_grise", "releve_information", "kbis_insee"];

const PROMPT =
  "Tu es gestionnaire souscription chez un courtier en assurance auto / VTC en France. " +
  "Lis ce document (photo ou PDF) et réponds UNIQUEMENT en JSON valide, sans texte autour, avec ce schéma :\n" +
  '{"docKind":"releve_information|permis|carte_vtc|carte_grise|avis_echeance|kbis_insee|identite|rib|attestation_assurance|autre",' +
  '"lisible":true,"titulaire":{"nom":"","prenom":"","dateNaissance":"AAAA-MM-JJ"},' +
  '"permis":{"numero":"","dateObtentionB":"AAAA-MM-JJ","categories":[]},' +
  '"vtc":{"numeroCarte":"","dateValidite":"AAAA-MM-JJ"},' +
  '"vehicule":{"immatriculation":"","marque":"","modele":"","dateMiseEnCirculation":"AAAA-MM-JJ","puissanceFiscale":null},' +
  '"entreprise":{"raisonSociale":"","siret":"","dateCreation":"AAAA-MM-JJ"},' +
  '"assurance":{"assureur":"","numeroContrat":"","dateEffet":"AAAA-MM-JJ","dateEcheance":"AAAA-MM-JJ","dateResiliation":"AAAA-MM-JJ",' +
  '"motifResiliation":"","bonusMalus":null,"dateEditionReleve":"AAAA-MM-JJ","usage":"","primeAnnuelle":null},' +
  '"periodes":[{"assureur":"","debut":"AAAA-MM-JJ","fin":"AAAA-MM-JJ","usage":""}],' +
  '"sinistres":[{"date":"AAAA-MM-JJ","nature":"","responsabilite":"0|50|100","corporel":false,"montant":null}],' +
  '"suspensionsPermis":[{"date":"AAAA-MM-JJ","duree":"","motif":""}],' +
  '"remarques":[]}\n' +
  "Règles : laisse vide ce qui n'apparaît pas, n'invente rien ; dates au format AAAA-MM-JJ ; bonusMalus en nombre (ex. 0.68) ; " +
  "responsabilite en pourcentage ; signale dans remarques toute rature, incohérence ou document illisible ou expiré.";

function extractJson(text) {
  var raw = String(text || "");
  var fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) raw = fenced[1];
  var a = raw.indexOf("{"),
    b = raw.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try {
    return JSON.parse(raw.slice(a, b + 1));
  } catch (e) {
    return null;
  }
}

async function callGemini(b64, mime) {
  var key = process.env.GEMINI_API_KEY || "";
  if (!key) return { ok: false, error: "gemini: clé manquante" };
  var model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  var r = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + encodeURIComponent(key),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: mime, data: b64 } }] }],
        generationConfig: { temperature: 0, maxOutputTokens: 4096, responseMimeType: "application/json" },
      }),
    }
  );
  if (!r.ok) return { ok: false, error: "gemini: HTTP " + r.status };
  var d = await r.json();
  var parts = (((d.candidates || [])[0] || {}).content || {}).parts || [];
  return { ok: true, text: parts.map(function (p) { return p.text || ""; }).join(""), provider: "gemini" };
}

async function callAnthropic(b64, mime) {
  var key = process.env.ANTHROPIC_API_KEY || "";
  if (!key) return { ok: false, error: "anthropic: clé manquante" };
  var block =
    mime === "application/pdf"
      ? { type: "document", source: { type: "base64", media_type: mime, data: b64 } }
      : { type: "image", source: { type: "base64", media_type: mime, data: b64 } };
  var r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
      max_tokens: 4096,
      messages: [{ role: "user", content: [block, { type: "text", text: PROMPT }] }],
    }),
  });
  if (!r.ok) return { ok: false, error: "anthropic: HTTP " + r.status };
  var d = await r.json();
  return { ok: true, text: (d.content || []).map(function (c) { return c.text || ""; }).join(""), provider: "anthropic" };
}

async function callOpenAI(b64, mime, name) {
  var key = process.env.OPENAI_API_KEY || "";
  if (!key) return { ok: false, error: "openai: clé manquante" };
  var dataUri = "data:" + mime + ";base64," + b64;
  var part =
    mime === "application/pdf"
      ? { type: "file", file: { filename: name || "piece.pdf", file_data: dataUri } }
      : { type: "image_url", image_url: { url: dataUri } };
  var r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
    body: JSON.stringify({
      model: process.env.OPENAI_VISION_MODEL || "gpt-4o-mini",
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: [{ type: "text", text: PROMPT }, part] }],
    }),
  });
  if (!r.ok) return { ok: false, error: "openai: HTTP " + r.status };
  var d = await r.json();
  return { ok: true, text: ((((d.choices || [])[0] || {}).message || {}).content) || "", provider: "openai" };
}

function aiConfigured() {
  return !!(process.env.GEMINI_API_KEY || process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY);
}

async function readDocument(b64, mime, name) {
  var calls = { gemini: callGemini, anthropic: callAnthropic, openai: callOpenAI };
  var order = String(process.env.RISK_AI_ORDER || "gemini,anthropic,openai").split(",");
  var errors = [];
  for (var i = 0; i < order.length; i++) {
    var fn = calls[order[i].trim()];
    if (!fn) continue;
    try {
      var r = await fn(b64, mime, name);
      if (!r.ok) {
        errors.push(r.error);
        continue;
      }
      var json = extractJson(r.text);
      if (json) return { ok: true, data: json, provider: r.provider };
      errors.push(r.provider + ": JSON illisible");
    } catch (e) {
      errors.push(order[i] + ": " + e.message);
    }
  }
  return { ok: false, error: errors.join(" · ") || "Aucune IA configurée" };
}

/* ---------- Fusion en profil risque ---------- */
function d(s) {
  var t = s ? new Date(String(s).slice(0, 10)) : null;
  return t && !isNaN(t.getTime()) ? t : null;
}
function yearsSince(s) {
  var t = d(s);
  return t ? (Date.now() - t.getTime()) / (365.25 * 86400000) : null;
}
function first(list, pick) {
  for (var i = 0; i < list.length; i++) {
    var v = pick(list[i]);
    if (v != null && v !== "") return v;
  }
  return null;
}

function buildRiskProfile(docs, declared) {
  declared = declared || {};
  var ok = docs.filter(function (x) { return x && x.data; });
  var data = ok.map(function (x) { return x.data; });
  var releves = data.filter(function (x) { return x.docKind === "releve_information"; });

  // Sinistres dédoublonnés (même date + même nature)
  var seen = {};
  var claims = [];
  data.forEach(function (x) {
    (x.sinistres || []).forEach(function (c) {
      var k = (c.date || "") + "|" + String(c.nature || "").toLowerCase().slice(0, 20);
      if (seen[k]) return;
      seen[k] = 1;
      claims.push(c);
    });
  });
  var claims36 = claims.filter(function (c) { var y = yearsSince(c.date); return y == null || y <= 3; });
  var resp36 = claims36.filter(function (c) { return String(c.responsabilite) === "100" || String(c.responsabilite) === "50"; });
  var bodily = claims36.filter(function (c) { return c.corporel === true; });

  var periods = [];
  data.forEach(function (x) { (x.periodes || []).forEach(function (p) { periods.push(p); }); });
  periods.sort(function (a, b) { return (d(a.debut) || 0) - (d(b.debut) || 0); });
  var gaps = [];
  for (var i = 1; i < periods.length; i++) {
    var end = d(periods[i - 1].fin), start = d(periods[i].debut);
    if (end && start && (start - end) / 86400000 > 31) {
      gaps.push({ du: periods[i - 1].fin, au: periods[i].debut, mois: Math.round((start - end) / (30.4 * 86400000)) });
    }
  }

  var bonus = first(releves.concat(data), function (x) { return x.assurance && x.assurance.bonusMalus; });
  var licenseDate = first(data, function (x) { return x.permis && x.permis.dateObtentionB; });
  var dob = first(data, function (x) { return x.titulaire && x.titulaire.dateNaissance; });
  var resil = data
    .map(function (x) { return x.assurance || {}; })
    .filter(function (a) { return a.dateResiliation || a.motifResiliation; });
  var suspensions = [];
  data.forEach(function (x) { (x.suspensionsPermis || []).forEach(function (s) { suspensions.push(s); }); });

  var kinds = ok.map(function (x) { return x.data.docKind; });
  var missing = REQUIRED_VTC.filter(function (k) { return kinds.indexOf(k) < 0; }).map(function (k) { return DOC_KINDS[k]; });

  var alerts = [];
  data.forEach(function (x, idx) {
    (x.remarques || []).forEach(function (r) { alerts.push((DOC_KINDS[x.docKind] || "Pièce") + " : " + r); });
    if (x.lisible === false) alerts.push((ok[idx].name || "Pièce") + " illisible : demander une nouvelle photo.");
  });
  releves.forEach(function (r) {
    var y = yearsSince(r.assurance && r.assurance.dateEditionReleve);
    if (y != null && y > 0.25) alerts.push("Relevé d'information de plus de 3 mois : en demander un récent.");
  });
  var vtcEnd = first(data, function (x) { return x.vtc && x.vtc.dateValidite; });
  if (vtcEnd && d(vtcEnd) < new Date()) alerts.push("Carte VTC expirée le " + vtcEnd + ".");
  if (gaps.length) alerts.push(gaps.length + " interruption(s) d'assurance de plus d'un mois.");

  // Écarts entre le questionnaire et les pièces
  var declaredNorm = normalizeAnswers(declared);
  if (bonus != null && declaredNorm.bonusMalus != null && Math.abs(bonus - declaredNorm.bonusMalus) > 0.05) {
    alerts.push("Bonus-malus déclaré " + declaredNorm.bonusMalus + " mais " + bonus + " sur le relevé.");
  }
  if (declaredNorm.claimsCount36 != null && claims36.length > declaredNorm.claimsCount36) {
    alerts.push(claims36.length + " sinistre(s) sur les pièces pour " + declaredNorm.claimsCount36 + " déclaré(s).");
  }
  if (declaredNorm.cancelled === false && resil.length) alerts.push("Résiliation trouvée sur les pièces alors que le client a déclaré « jamais ».");

  // Niveau de risque
  var points = 0;
  if (bonus != null) points += bonus > 1 ? 3 : bonus > 0.85 ? 1 : 0;
  points += resp36.length * 2 + bodily.length * 3;
  if (resil.some(function (a) { return /sinistre|fausse|non[- ]paiement|impay/i.test(a.motifResiliation || ""); })) points += 3;
  if (suspensions.length) points += 3;
  var ly = yearsSince(licenseDate);
  if (ly != null && ly < 3) points += 2;
  if (gaps.length) points += 1;
  var level = points >= 6 ? "tres_aggrave" : points >= 3 ? "aggrave" : "standard";

  var elig = computeEligibility({
    need: declared.need || "vtc",
    driverDob: dob || declared.driverDob,
    licenseDate: licenseDate || declared.licenseDate,
    bonusMalus: bonus != null ? String(bonus) : declared.bonusMalus,
    claimsCount36: claims36.length,
    cancelledBefore: resil.length ? "Oui" : declared.cancelledBefore,
    licenseSuspension: suspensions.length ? "Oui" : declared.licenseSuspension,
  });

  return {
    generatedAt: new Date().toISOString(),
    niveau: level,
    niveauLabel: { standard: "Risque standard", aggrave: "Risque aggravé", tres_aggrave: "Risque très aggravé" }[level],
    points: points,
    conducteur: {
      nom: first(data, function (x) { return x.titulaire && [x.titulaire.prenom, x.titulaire.nom].filter(Boolean).join(" "); }),
      dateNaissance: dob,
      permisDepuis: licenseDate,
      anneesPermis: ly != null ? Math.floor(ly) : null,
      carteVtcValidite: vtcEnd,
    },
    vehicule: first(data, function (x) { return x.vehicule && x.vehicule.immatriculation ? x.vehicule : null; }),
    entreprise: first(data, function (x) { return x.entreprise && (x.entreprise.siret || x.entreprise.raisonSociale) ? x.entreprise : null; }),
    antecedents: {
      bonusMalus: bonus,
      sinistres: claims,
      sinistres36Mois: claims36.length,
      sinistresResponsables36Mois: resp36.length,
      corporels36Mois: bodily.length,
      resiliations: resil.map(function (a) { return { assureur: a.assureur, date: a.dateResiliation, motif: a.motifResiliation }; }),
      suspensionsPermis: suspensions,
      periodes: periods,
      interruptions: gaps,
      assureurActuel: first(data, function (x) { return x.docKind !== "releve_information" && x.assurance && x.assurance.assureur; }) ||
        first(releves, function (x) { return x.assurance && x.assurance.assureur; }),
      echeance: first(data, function (x) { return x.assurance && x.assurance.dateEcheance; }),
    },
    alertes: alerts,
    piecesManquantes: missing,
    partenaires: (elig.partners || []).map(function (p) { return { nom: p.partnerName, eligible: p.isEligible, raisons: p.reasons }; }),
    pieces: docs.map(function (x) {
      return { name: x.name, ok: !!x.data, type: x.data ? DOC_KINDS[x.data.docKind] || x.data.docKind : null, provider: x.provider || null, error: x.error || null };
    }),
  };
}

module.exports = { readDocument, buildRiskProfile, aiConfigured, DOC_KINDS };

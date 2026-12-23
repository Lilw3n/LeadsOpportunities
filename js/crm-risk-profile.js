/**
 * Fiche interlocuteur — profil risque à partir des pièces (API /api/crm/risk-profile).
 */
(function () {
  var contactId = new URLSearchParams(location.search).get("id");
  var mount, btn, input, info;
  var pending = [];

  function esc(s) {
    var d = document.createElement("div");
    d.textContent = s == null ? "" : String(s);
    return d.innerHTML;
  }
  function api(method, body, query) {
    return fetch("/api/crm/risk-profile" + (query || ""), {
      method: method,
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + (localStorage.getItem("lo_token") || "") },
      body: body ? JSON.stringify(body) : undefined,
    }).then(function (r) { return r.json(); });
  }
  function fr(s) {
    if (!s) return "—";
    var t = new Date(String(s).slice(0, 10));
    return isNaN(t) ? esc(s) : t.toLocaleDateString("fr-FR");
  }

  function render(p, updatedAt, aiOk) {
    if (!p) {
      mount.innerHTML =
        '<p class="muted">Aucune analyse pour l\'instant.' +
        (aiOk === false ? " <strong>IA non configurée</strong> : ajoutez <code>GEMINI_API_KEY</code> dans Vercel." : "") +
        "</p>";
      return;
    }
    var color = { standard: "#166534", aggrave: "#b45309", tres_aggrave: "#b91c1c" }[p.niveau] || "#334155";
    var bg = { standard: "#dcfce7", aggrave: "#fef3c7", tres_aggrave: "#fee2e2" }[p.niveau] || "#f1f5f9";
    var a = p.antecedents || {};
    var c = p.conducteur || {};
    var h = "";
    h += '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px">' +
      '<span style="background:' + bg + ";color:" + color + ';font-weight:800;padding:4px 12px;border-radius:999px">' + esc(p.niveauLabel) + "</span>" +
      '<span class="muted" style="font-size:.8rem">Analyse du ' + fr(p.generatedAt || updatedAt) + "</span></div>";

    h += '<div class="grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:12px">';
    [
      ["Bonus-malus", a.bonusMalus != null ? a.bonusMalus : "—"],
      ["Sinistres 36 mois", (a.sinistres36Mois || 0) + " dont " + (a.sinistresResponsables36Mois || 0) + " resp."],
      ["Résiliations", (a.resiliations || []).length],
      ["Suspensions permis", (a.suspensionsPermis || []).length],
      ["Permis depuis", c.permisDepuis ? fr(c.permisDepuis) + (c.anneesPermis != null ? " (" + c.anneesPermis + " ans)" : "") : "—"],
      ["Carte VTC valide jusqu'au", fr(c.carteVtcValidite)],
      ["Assureur actuel", a.assureurActuel || "—"],
      ["Échéance", fr(a.echeance)],
    ].forEach(function (k) {
      h += '<div style="border:1px solid var(--line,#e2e8f0);border-radius:10px;padding:8px 10px"><div class="muted" style="font-size:.72rem">' +
        esc(k[0]) + '</div><strong>' + esc(k[1]) + "</strong></div>";
    });
    h += "</div>";

    if ((p.alertes || []).length) {
      h += '<div style="background:#fff7ed;border-left:4px solid #f97316;border-radius:8px;padding:10px 12px;margin-bottom:10px"><strong>À vérifier</strong><ul style="margin:6px 0 0;padding-left:18px">' +
        p.alertes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }
    if ((p.piecesManquantes || []).length) {
      h += '<p><strong>Pièces manquantes :</strong> ' + p.piecesManquantes.map(esc).join(", ") + "</p>";
    }
    if ((a.sinistres || []).length) {
      h += '<table class="lh-table" style="width:100%;margin:8px 0"><thead><tr><th>Date</th><th>Sinistre</th><th>Responsabilité</th><th>Corporel</th></tr></thead><tbody>' +
        a.sinistres.map(function (s) {
          return "<tr><td>" + fr(s.date) + "</td><td>" + esc(s.nature || "—") + "</td><td>" + esc(s.responsabilite != null && s.responsabilite !== "" ? s.responsabilite + " %" : "—") +
            "</td><td>" + (s.corporel ? "Oui" : "Non") + "</td></tr>";
        }).join("") + "</tbody></table>";
    }
    if ((a.resiliations || []).length) {
      h += "<p><strong>Résiliations :</strong> " + a.resiliations.map(function (r) {
        return esc((r.assureur || "Assureur") + " — " + (r.motif || "motif non précisé") + (r.date ? " (" + fr(r.date) + ")" : ""));
      }).join(" · ") + "</p>";
    }
    if ((a.interruptions || []).length) {
      h += "<p><strong>Interruptions d'assurance :</strong> " + a.interruptions.map(function (g) {
        return fr(g.du) + " → " + fr(g.au) + " (" + g.mois + " mois)";
      }).join(" · ") + "</p>";
    }
    if ((p.partenaires || []).length) {
      h += "<p><strong>Compagnies :</strong> " + p.partenaires.map(function (x) {
        return '<span style="color:' + (x.eligible ? "#166534" : "#94a3b8") + '">' + esc(x.nom) + (x.eligible ? " ✓" : " ✗") + "</span>";
      }).join(" · ") + "</p>";
    }
    h += '<details style="margin-top:8px"><summary class="muted" style="cursor:pointer">Pièces lues (' + (p.pieces || []).length + ")</summary><ul>" +
      (p.pieces || []).map(function (x) {
        return "<li>" + esc(x.name || "Pièce") + " — " + (x.ok ? esc(x.type || "lu") : '<span style="color:#b91c1c">' + esc(x.error || "non lu") + "</span>") + "</li>";
      }).join("") + "</ul></details>";
    h += '<p class="muted" style="font-size:.75rem;margin-top:8px">Lecture automatique : vérifiez toujours les pièces avant de transmettre un dossier à une compagnie.</p>';
    mount.innerHTML = h;
  }

  function load() {
    api("GET", null, "?contactId=" + encodeURIComponent(contactId)).then(function (r) {
      if (!r.ok) { mount.innerHTML = '<p class="muted">' + esc(r.error || "Erreur") + "</p>"; return; }
      render(r.profile, r.updatedAt, r.aiConfigured);
    });
  }

  function driveIdsFromPage() {
    // Les pièces listées dans « Pièces justificatives (Drive) » portent un lien Drive.
    var ids = {};
    document.querySelectorAll('#contactDocumentsMount a[href*="drive.google.com"], #contactDocumentsMount [data-drive-file-id]').forEach(function (el) {
      var id = el.getAttribute("data-drive-file-id");
      if (!id) {
        var m = (el.getAttribute("href") || "").match(/\/d\/([\w-]{20,})|[?&]id=([\w-]{20,})/);
        id = m && (m[1] || m[2]);
      }
      if (id && !/folders/.test(el.getAttribute("href") || "")) ids[id] = 1;
    });
    return Object.keys(ids);
  }

  function readFile(f) {
    return new Promise(function (ok) {
      var rd = new FileReader();
      rd.onload = function () { ok({ name: f.name, mime: f.type, b64: String(rd.result).split(",")[1] || "" }); };
      rd.onerror = function () { ok(null); };
      rd.readAsDataURL(f);
    });
  }

  function analyze() {
    btn.disabled = true;
    btn.textContent = "Lecture en cours…";
    mount.innerHTML = '<p class="muted">L\'IA lit les pièces, compter 10 à 40 secondes…</p>';
    var docsReq = fetch("/api/crm/contact-documents?contactId=" + encodeURIComponent(contactId), {
      headers: { Authorization: "Bearer " + (localStorage.getItem("lo_token") || "") },
    }).then(function (r) { return r.json(); }).catch(function () { return {}; });
    Promise.all([Promise.all(pending.map(readFile)), docsReq]).then(function (res) {
      var files = res[0], ids = {};
      ((res[1] && res[1].documents) || []).forEach(function (d) { if (d.driveFileId) ids[d.driveFileId] = 1; });
      driveIdsFromPage().forEach(function (id) { ids[id] = 1; });
      return api("POST", { contactId: contactId, driveFileIds: Object.keys(ids), files: files.filter(Boolean) });
    }).then(function (r) {
      btn.disabled = false;
      btn.textContent = "Analyser les pièces";
      pending = []; input.value = ""; info.textContent = "";
      if (!r.ok) { mount.innerHTML = '<p style="color:#b91c1c">' + esc(r.error || "Erreur") + "</p>"; return; }
      render(r.profile);
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = "Analyser les pièces";
      mount.innerHTML = '<p style="color:#b91c1c">Erreur réseau.</p>';
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    mount = document.getElementById("riskProfileMount");
    btn = document.getElementById("rpAnalyze");
    input = document.getElementById("rpFiles");
    info = document.getElementById("rpFilesInfo");
    if (!mount || !contactId) return;
    input.addEventListener("change", function () {
      pending = Array.prototype.slice.call(input.files || []).filter(function (f) { return f.size <= 3 * 1024 * 1024; }).slice(0, 4);
      var skipped = (input.files || []).length - pending.length;
      info.textContent = pending.length + " pièce(s) prête(s)" + (skipped > 0 ? " · " + skipped + " ignorée(s) (plus de 3 Mo ou plus de 4)" : "");
    });
    btn.addEventListener("click", analyze);
    load();
  });
})();

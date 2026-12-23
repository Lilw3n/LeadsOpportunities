/**
 * /api/crm/risk-profile — lecture intelligente des pièces d'un interlocuteur → profil risque.
 *   GET  ?contactId=        profil enregistré
 *   POST { contactId, driveFileIds:[], files:[{name,mime,b64}] }   analyse puis enregistre
 * Les lectures déjà faites (par fichier Drive) sont gardées : seules les nouvelles pièces repassent à l'IA.
 */
const { applyApiGuards, parseJsonBody, rateLimit, getClientIp } = require("../security");
const { requireCrm } = require("../rbac");
const { getSql } = require("../db");
const { readDocument, buildRiskProfile, aiConfigured } = require("../risk-profile");

const MIMES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
const MAX_BYTES = 10 * 1024 * 1024;

let ready = false;
async function ensure(sql) {
  if (ready) return;
  await sql`
    CREATE TABLE IF NOT EXISTS contact_risk_profiles (
      contact_id TEXT PRIMARY KEY,
      profile JSONB,
      doc_results JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_by TEXT
    )
  `;
  ready = true;
}

async function driveBytes(fileId) {
  const { getDriveAccessToken } = require("../google-drive-auth");
  const auth = await getDriveAccessToken();
  if (!auth || !auth.accessToken) throw new Error("Google Drive non configuré");
  const h = { Authorization: "Bearer " + auth.accessToken };
  const base = "https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(fileId);
  const meta = await (await fetch(base + "?fields=name,mimeType,size,modifiedTime", { headers: h })).json();
  if (!meta || !meta.mimeType) throw new Error("Fichier Drive introuvable");
  if (MIMES.indexOf(meta.mimeType) < 0) throw new Error("Format non lu (" + meta.mimeType + ")");
  if (Number(meta.size || 0) > MAX_BYTES) throw new Error("Fichier trop lourd (> 10 Mo)");
  const r = await fetch(base + "?alt=media", { headers: h });
  if (!r.ok) throw new Error("Téléchargement Drive " + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  return { name: meta.name, mime: meta.mimeType, b64: buf.toString("base64"), version: meta.modifiedTime || "" };
}

async function declaredAnswers(sql, contactId) {
  try {
    const rows = await sql`SELECT payload FROM site_leads WHERE contact_id = ${contactId} ORDER BY created_at DESC LIMIT 1`;
    if (!rows.length) return {};
    const p = typeof rows[0].payload === "string" ? JSON.parse(rows[0].payload) : rows[0].payload;
    return p || {};
  } catch (e) {
    return {};
  }
}

module.exports = async (req, res) => {
  applyApiGuards(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  const user = await requireCrm(req, res);
  if (!user) return;
  const sql = getSql();
  if (!sql) return res.status(500).json({ error: "Base de données non configurée" });
  await ensure(sql);

  if (req.method === "GET") {
    const contactId = String(new URL(req.url, "http://x").searchParams.get("contactId") || "");
    if (!contactId) return res.status(400).json({ error: "contactId requis" });
    const rows = await sql`SELECT profile, updated_at FROM contact_risk_profiles WHERE contact_id = ${contactId}`;
    return res.status(200).json({
      ok: true,
      aiConfigured: aiConfigured(),
      profile: rows.length ? rows[0].profile : null,
      updatedAt: rows.length ? rows[0].updated_at : null,
    });
  }

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!aiConfigured()) {
    return res.status(503).json({
      ok: false,
      error: "Aucune IA configurée : ajoutez GEMINI_API_KEY (ou ANTHROPIC_API_KEY / OPENAI_API_KEY) dans Vercel.",
    });
  }
  const rl = rateLimit("risk-profile:" + getClientIp(req), 30, 3600000);
  if (!rl.allowed) return res.status(429).json({ error: "Trop d'analyses, réessayez dans une heure." });

  const parsed = parseJsonBody(req, 4 * 1024 * 1024);
  if (parsed.error) return res.status(400).json({ error: parsed.error });
  const body = parsed.body || {};
  const contactId = String(body.contactId || "");
  if (!contactId) return res.status(400).json({ error: "contactId requis" });

  const prev = await sql`SELECT doc_results FROM contact_risk_profiles WHERE contact_id = ${contactId}`;
  const cache = (prev.length && prev[0].doc_results) || {};
  const ids = (Array.isArray(body.driveFileIds) ? body.driveFileIds : []).slice(0, 12);
  const uploads = (Array.isArray(body.files) ? body.files : []).slice(0, 4);

  for (const id of ids) {
    try {
      const f = await driveBytes(id);
      const key = "drive:" + id;
      if (cache[key] && cache[key].version === f.version && cache[key].data) continue;
      const r = await readDocument(f.b64, f.mime, f.name);
      cache[key] = { name: f.name, version: f.version, data: r.ok ? r.data : null, provider: r.provider, error: r.ok ? null : r.error };
    } catch (e) {
      cache["drive:" + id] = Object.assign({}, cache["drive:" + id] || {}, { error: e.message });
    }
  }
  for (const u of uploads) {
    const mime = String(u.mime || "");
    if (MIMES.indexOf(mime) < 0 || !u.b64) continue;
    const r = await readDocument(String(u.b64), mime, u.name);
    cache["upload:" + Date.now() + ":" + String(u.name || "").slice(0, 80)] = {
      name: u.name, data: r.ok ? r.data : null, provider: r.provider, error: r.ok ? null : r.error,
    };
  }

  const docs = Object.keys(cache).map(function (k) { return cache[k]; });
  const profile = buildRiskProfile(docs, await declaredAnswers(sql, contactId));
  await sql`
    INSERT INTO contact_risk_profiles (contact_id, profile, doc_results, updated_at, updated_by)
    VALUES (${contactId}, ${JSON.stringify(profile)}::jsonb, ${JSON.stringify(cache)}::jsonb, NOW(), ${String(user.id || "")})
    ON CONFLICT (contact_id) DO UPDATE SET profile = EXCLUDED.profile, doc_results = EXCLUDED.doc_results,
      updated_at = NOW(), updated_by = EXCLUDED.updated_by
  `;
  return res.status(200).json({ ok: true, profile });
};

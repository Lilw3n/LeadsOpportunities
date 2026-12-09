# AGENTS.md — Leads Opportunities

## Scripts utiles

- `npm run blog:build` — régénère tous les articles blog
- `npm run meta:rotation:status` — semaine Meta active + CPL (1 €/jour)
- CRM **Gestion pubs** : `/crm-pubs.html` — liens Meta/Google/TikTok Ads Manager
- CRM **Origine leads** : `/crm-sources.html` — UTM, gclid, fbclid, ttclid
- `npm run blog:actu:fetch` — récupère candidats actu (RSS + queue)
- `npm run blog:actu:draft -- --top=2` — ébauches dans `data/blog-actu-pending.json`
- `npm run blog:actu:publish` — blog + sitemap SEO
- `npm run blog:lead:auto` — publie un article evergreen oriente leads
- `npm run blog:lead:dry-run` — previsualise le prochain article lead
- `npm run seo:build` — sitemaps
- `npm run academie:build` — régénère `/academie/` (cours métiers)
- `npm run build:clarity` — après modif `js/clarity-source.mjs`
- `npm run verify:collective` — pack santé collective (blog, SEO, pubs)
- **Facturation électronique (01/09/2026)** : `/crm-e-invoicing.html` · **Tiime = plateforme principale (PDP)** + Make + Notion · `docs/NOTION-EINVOICE.md` · `docs/MAKE-TIIME-GOLIVE.md` · `npm run verify:e-invoicing`
- **API APRIL** : `/crm-april.html` · OAuth2 API Store · `docs/APRIL-API.md` · `npm run verify:april-api` · secrets Vercel `PARTNER_APRIL_CLIENT_ID` / `PARTNER_APRIL_CLIENT_SECRET`
- **Signature électronique gratuite (SES)** : `/crm-e-signature.html` · lien client `/landings/signature-electronique.html` · `docs/E-SIGNATURE-GRATUITE.md` · `npm run verify:e-signature`
- **Google Workspace** : MX + DKIM + mails CRM + Drive miroir contact@ · `docs/GOOGLE-WORKSPACE-DNS.md` · `npm run verify:workspace-mail-drive`
- **Guides SEO assurancevtcfrance.com** : `npm run avf:guides` → `/guide/…`, sitemap `/assurance-vtc-france/sitemap.xml` déclaré dans le `robots.txt` commun (règles host `/guide` dans `vercel.json`)
- **Campagnes Meta dans le CRM** : `/crm-pubs.html` → panneau « Campagnes Meta » (dépense, clics, visites, leads, pause/relance) · nécessite `META_ADS_TOKEN`
- **Domaine niche VTC** : `assurancevtcfrance.com` — microsite `/assurance-vtc-france/` · DNS o2switch→Vercel `docs/ASSURANCE-VTC-FRANCE-DNS.md` · pubs `ads/meta-assurancevtcfrance.csv` · `npm run verify:assurance-vtc-france`
- **n8n réseaux (0 €)** : ordinateur `n8n/demarrer.sh` · sinon Oracle Always Free `n8n/serveur.sh` · o2switch = DNS + mail seulement (`vault/Journal/o2switch.md`) · `docs/N8N-RESEAUX-GRATUIT.md` · `npm run verify:n8n-social`

## Blog actu (leads qualifiés)

Voir **`docs/BLOG-ACTU-AUTOMATION.md`** pour le pipeline complet.

**Automatisation 1–5×/jour (sans login Cafeyn)** :
```bash
npm run blog:actu:auto              # 1 article
npm run blog:actu:auto -- --count=3 # jusqu'à 5
```
CI : **`.github/workflows/blog-actu-auto.yml`** (cron 5×/jour + secrets `GEMINI_API_KEY`).

Sources : RSS journaux Cafeyn, MSN Edge, France Info Firefox — voir `data/blog-actu-feeds.json`.

Résumé agent manuel :
1. `npm run blog:actu:daily` — sélection intelligente (leadScore)
2. Enrichir `data/blog-actu-pending.json` (article long, CTA questionnaire)
3. `npm run blog:actu:publish`
4. PR + merge

Prompt automation quotidien : **`docs/CURSOR-DAILY-ACTU.md`**

## Blog evergreen (generation de leads)

Voir **`docs/BLOG-LEAD-ARTICLES.md`** pour le calendrier editorial hors actualite.

**Automatisation 2x/semaine** :
```bash
npm run blog:lead:auto              # 1 article evergreen
npm run blog:lead:auto -- --count=3 # jusqu'a 5
```
CI : **`.github/workflows/blog-lead-articles.yml`** (cron lundi + jeudi).

Backlog : `data/blog-lead-calendar.json` ; anti-doublons : `data/blog-lead-state.json`.

## Ciblage marché France

- Libs : `scripts/france-audience-lib.cjs` (scoring actu, `noindex` international), `scripts/france-brand.cjs` (meta + logo).
- **SEO prêt local 54 (IMPÉRATIF)** : `scripts/nancy-bassin-pret-lib.cjs` — Nancy, Jarville, Varangéville, communes métropole. Hub `/pret-immobilier/nancy-metropole/`. Vérif : `npm run verify:nancy-bassin-pret`. Toute page SEO prêt/crédit doit renvoyer vers le bassin nancéien. Orthographe : **Varangéville** uniquement (pas Varengeville).
- **Coffre Obsidian SEO / netlinking** : dossier `vault/` (ouvrir comme coffre). `npm run vault:seo` régénère silos, maillage et cibles. `npm run verify:vault-seo`. Les notes `vault/Journal/` restent manuelles. Cluster garage, MRP, RC Pro, bâtiment, transport : `npm run verify:pro-metiers`. Suite métiers (flotte, TNS, plaisance, scolaire, etc.) : `npm run verify:metiers-suite`.
- **Appels Free** : `/crm-appels.html` — journal Freebox (numéro, durée, pas d’audio) + transcript WithAllo ou collage après information du correspondant. `docs/APPELS-FREE-TRANSCRIPTION.md` · `npm run verify:call-summary`.
- Doc : **`docs/TRAFIC-FRANCE.md`**, **`docs/GSC-SOLO-GUIDE.md`**
- Étude de marché (verticales, concurrence, reco 90 j) : **`docs/ETUDE-MARCHE-LEADS-OPPORTUNITIES.md`**
- Exécution priorités 90 j (Meta canicule, VTC IDF, tunnel immo) : **`docs/ACQUISITION-PRIORITES-90J.md`** · `npm run verify:acquisition-priorites`
- Niches + actu (incendies Gironde, eau, présidentielle, chasse, équitation) : **`docs/PLAN-VISIBILITE-NICHES.md`** · `npm run verify:niches-actu` · `npm run gsc:niches`
- Prêt immobilier refusé → solutions : `npm run verify:pret-refuse` · landing `/landings/credit-immo.html#pret-refuse`
- Search Console : `npm run verify:gsc` · URLs prioritaires : `npm run gsc:urls`
- SEO/SEA (geo API, garde formulaires, `qualified_lead`) : **`docs/SEO-SEA-FRANCE-CIBLAGE.md`**
- Acquisition blog → conversion (0 € test, pub intelligente) : **`docs/ACQUISITION-BLOG-CONVERSION.md`** + `ads/meta-blog-conversions.csv`
- Corrélation analytics (GA4, Clarity, GSC, Meta, CRM) : **`docs/TRACKING-CORRELATION.md`**
- Clarity : tag `market_intent=FR` — filtrer le dashboard par pays France.
- Actu internationale existante : `noindex,follow` ; la pipeline auto ignore les nouveaux sujets US/gaming sans angle FR.

## Cursor Cloud

- Branches : `cursor/<nom>-3a54`
- Ne pas scraper Cafeyn (login) — RSS équivalents + `blog:actu:auto` + optionnel `blog/actu-inbox.html`
- **Redeploy Vercel** : après merge CRM/messagerie, vérifier prod : `curl -sSL https://www.leadsopportunities.fr/js/dashboard-mailbox.js | wc -c` doit être **> 50000** (ancienne prod ≈ 46453). Sinon : Vercel Dashboard → **Redeploy** sur `main`, ou `VERCEL_DEPLOY_HOOK=<url> npm run deploy:trigger`.
- **Réponses questionnaires** : `dashboard.html?section=mailbox` → onglet **Questionnaires** ; aussi `dashboard.html?section=leads` (clic sur une ligne).
- **Neon** : `DATABASE_URL` sur Vercel ; `api/_lib/ensure-schema.js` ajoute les colonnes `site_leads` manquantes au premier appel API.

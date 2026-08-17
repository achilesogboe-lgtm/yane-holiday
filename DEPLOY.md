# 🚀 Déploiement Yane Holiday sur Netlify

## Méthode recommandée — GitHub + Netlify

### 1. Initialiser Git et pousser sur GitHub

Ouvre le Terminal (Cmd+Espace → "Terminal") et colle ces commandes **une par une** :

```bash
cd "/Volumes/APPLE 2/SITE WEB WORK/VACANCES/maison-premium"
git init
git add .
git commit -m "🚀 Yane Holiday - production ready"
```

Ensuite va sur **https://github.com/new** :
- Nom du repo : `yane-holiday`
- Visibilité : Private ✅
- Clique **Create repository**

Puis colle dans le Terminal (remplace TON_USERNAME) :

```bash
git remote add origin https://github.com/TON_USERNAME/yane-holiday.git
git branch -M main
git push -u origin main
```

---

### 2. Connecter Netlify

1. Va sur **https://app.netlify.com**
2. Clique **"Sites"** dans la barre gauche
3. Bouton **"Add new site"** → **"Import an existing project"**
4. Choisis **GitHub**
5. Sélectionne le repo **yane-holiday**

**Paramètres de build** (déjà configurés dans netlify.toml) :
| Champ | Valeur |
|---|---|
| Build command | `npm run build` |
| Publish directory | `.next` |
| Node version | `20` |

---

### 3. Variables d'environnement sur Netlify

Dans **Site settings → Environment variables**, ajoute :

| Variable | Valeur |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_live_...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` |
| `RESEND_API_KEY` | `re_...` |
| `EMAIL_FROM` | `Yane Holiday <reservations@yaneholiday.com>` |
| `NEXT_PUBLIC_APP_URL` | `https://ton-site.netlify.app` |
| `BANK_IBAN` | `FR76 ...` |
| `BANK_BIC` | `XXXXXXXX` |
| `BANK_BENEFICIARY` | `Yane Holiday` |
| `BANK_BANK_NAME` | `Votre Banque` |

> ⚠️ Sans Stripe configuré, le paiement fonctionne en **mode démo** (réservations simulées).

---

### 4. Déployer

Clique **"Deploy site"** → Netlify build et déploie automatiquement (~3 min).

**Chaque `git push` déclenche un redéploiement automatique.**

---

### 5. Domaine personnalisé (optionnel)

**Site settings → Domain management → Add custom domain**

Ex : `yaneholiday.com`

Netlify génère automatiquement un certificat SSL gratuit (Let's Encrypt).

---

## ✅ Checklist avant déploiement

- [x] Build local réussi (`npm run build`)
- [x] `netlify.toml` configuré avec `@netlify/plugin-nextjs`
- [x] `.env.local` dans `.gitignore` (secrets non commités)
- [x] Photos dans `/public/maison/`
- [x] 6 langues configurées (fr/en/de/es/it/pt)
- [ ] Variables d'environnement ajoutées sur Netlify
- [ ] Domaine personnalisé configuré (optionnel)

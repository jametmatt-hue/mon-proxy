# Pexels Proxy API - Instructions de Déploiement

## ⚡ Déploiement en 5 minutes sur Vercel

### Étape 1 : Créer un compte Vercel (si vous n'en avez pas)
1. Allez sur https://vercel.com
2. Cliquez "Sign Up"
3. Connectez-vous avec GitHub, GitLab ou email

### Étape 2 : Préparer les fichiers
Vous devez avoir ces 3 fichiers dans un dossier :
- `api/searchClips.js` (le backend)
- `vercel.json` (configuration)
- `package.json` (dépendances)

**Structure attendue :**
```
mon-proxy/
├── api/
│   └── searchClips.js
├── vercel.json
└── package.json
```

### Étape 3 : Créer un repository Git
Ouvrez un terminal et exécutez :
```bash
cd mon-proxy
git init
git add .
git commit -m "Initial commit"
```

### Étape 4 : Connecter à Vercel
1. Allez sur https://vercel.com/new
2. Sélectionnez "Import Git Repository"
3. Connectez votre compte GitHub/GitLab et importez le repo
4. Vercel détectera automatiquement la config

### Étape 5 : Configurer les variables d'environnement
Lors du déploiement, Vercel vous demandera :

**PEXELS_API_KEY** :
- Récupérez votre clé sur https://www.pexels.com/api/
- Collez-la

**PEXELS_TOKEN** :
- Inventez un token sécurisé (ex: `monTokenAleatoire123XYZ`)
- Vous l'utiliserez dans l'app frontend

### Étape 6 : Déployer
Cliquez "Deploy" - c'est fait !

Vercel vous donnera une URL comme :
```
https://mon-proxy.vercel.app
```

---

## 📱 Utiliser l'API depuis le Frontend

Une fois déployée, l'API sera accessible à :
```
POST https://votre-nom.vercel.app/api/searchClips
```

**Body de la requête :**
```json
{
  "keywords": ["manipulation", "psychology", "dark"],
  "token": "monTokenAleatoire123XYZ"
}
```

**Réponse :**
```json
{
  "success": true,
  "clips": [...],
  "total": 12
}
```

---

## 🔒 Sécurité

- Votre clé API Pexels est **jamais exposée** au frontend
- Le `token` simple empêche les appels non autorisés
- Les données restent confidentielles sur Vercel

---

## ❓ Dépannage

**"PEXELS_API_KEY not configured"**
→ Vous n'avez pas défini la variable d'env. Allez dans Settings > Environment Variables de votre projet Vercel.

**"Invalid token"**
→ Le token dans votre frontend ne correspond pas à celui défini sur Vercel.

**Pas de clips trouvés**
→ Vérifiez que votre clé Pexels est valide et active.

---

## 📝 Prochaines étapes

Une fois déployé, mettez à jour l'outil frontend avec :
1. L'URL de votre API Vercel
2. Le token que vous avez défini

C'est tout ! 🎉

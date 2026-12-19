# Installation sur O2Switch — Guide complet pour débutants

Vous êtes sur O2Switch et vous n'êtes pas développeur ? **Ce guide est pour vous !** 🙂

---

## 📍 Avant de commencer

Vous avez besoin de :
- ✅ Accès au panel O2Switch (identifiants reçus par email)
- ✅ Les fichiers de l'application (que vous avez téléchargés ou reçus)
- ✅ 30 minutes de votre temps
- ❓ Un **token administrateur** (on vous en donne un exemple ci-dessous)

---

## 🚀 Étape 1 : Préparer votre domaine

1. Connectez-vous à votre panel **O2Switch** : https://www.o2switch.fr/
2. Allez dans **« Domaines »** ou **« Mes domaines »**
3. Vous verrez votre domaine, par exemple `jjclasses.lestexier.fr`
4. ✓ Assurez-vous que **HTTPS** est activé (vous verrez un cadenas 🔒)

---

## 📁 Étape 2 : Créer le dossier de l'application (HORS de `public_html`)

1. Dans le panel O2Switch, ouvrez le **« Gestionnaire de fichiers »**
2. Restez à la **racine de votre compte** (`/home/votre_compte/`), **surtout pas dans `/public_html`**
   > ⚠️ **Sécurité importante :** ne placez jamais une application Node.js dans `/public_html`, sinon Apache risquerait d'exposer `.env`, `sessions/` ou `logs/` sur votre domaine principal.
3. **Créez un nouveau dossier** nommé `JJclasses` à la racine de votre compte :
   - Clic droit → « Créer un dossier »
   - Nommez-le : `JJclasses` (exactement comme ça)

✓ Vous avez maintenant : `/home/votre_compte/JJclasses/` (affiché `JJclasses` dans cPanel)

---

## 📦 Étape 3 : Uploader tous les fichiers

1. **Ouvrez votre dossier** `JJclasses`
2. **Uploadez tous les fichiers** que vous avez reçus :
   - `server.js`
   - `package.json`
   - `package-lock.json`
   - `FERMETURE_APPLICATION.md`
   - `admin-control.sh`
   - `app_status.json`
   - Et les autres fichiers

   **Ne pas uploader :**
   - `node_modules/` (sera créé automatiquement)
   - `sessions/` (sera créé automatiquement)
   - `logs/` (sera créé automatiquement)

3. **Créez le dossier `public`** dedans :
   - Clic droit → « Créer un dossier »
   - Nommez-le : `public`

4. **Dans `public/`, uploadez :**
   - `app.html`, `app.css`, `app.js`, `dialogues.js` ← Application principale modulaire !
   - `closed.html` ← Important !
   - `admin-panel.html`, `admin-panel.css`, `admin-panel.js` ← Panneau d'administration !
   - `logo-etablissement.png`
   - `xlsx.full.min.js`
   - le sous-dossier `vendor/` contenant `qrcode.js` ← Important pour le QR code 2FA !
   - le sous-dossier `docs/modes_emploi_enseignants/` contenant `mode_emploi_complet.html` ← Pour le bouton Mode d'emploi !

5. **Créez aussi le dossier `docs`** à la racine si vous souhaitez conserver les sources Markdown/DOCX des modes d'emploi (optionnel)

✓ Votre arborescence ressemble maintenant à :
```
JJclasses/                 ← À la racine du compte (hors de public_html)
├── server.js
├── package.json
├── package-lock.json
├── .htaccess
├── FERMETURE_APPLICATION.md
├── admin-control.sh
├── app_status.json
├── .env                   ← À créer (voir étape 4)
├── public/
│   ├── app.html
│   ├── app.css
│   ├── app.js
│   ├── dialogues.js
│   ├── closed.html
│   ├── admin-panel.html
│   ├── admin-panel.css
│   ├── admin-panel.js
│   ├── logo-etablissement.png
│   ├── xlsx.full.min.js
│   ├── vendor/
│   │   └── qrcode.js
│   └── docs/
│       └── modes_emploi_enseignants/
│           └── mode_emploi_complet.html
└── docs/
    └── (fichiers de documentation)
```

---

## 🔑 Étape 4 : Créer le fichier `.env`

C'est l'étape CRITIQUE pour la sécurité et la fermeture de l'app.

1. **Créez un fichier** `.env` **(avec le point)** à la racine du dossier `JJclasses/`
   - Clic droit → « Créer un fichier »
   - Nommez-le : `.env` (attention au point !)

2. **Ouvrez-le** avec l'éditeur de texte du gestionnaire de fichiers

3. **Collez ces lignes** (remplacez chaque valeur par vos propres secrets ; `SESSION_ENCRYPTION_KEY` doit compter **exactement 64 caractères hexadécimaux**, générés avec `openssl rand -hex 32`) :
```
# OBLIGATOIRE en production : clé de chiffrement AES-256 des données élèves (64 caractères hexadécimaux, 0-9 et a-f)
SESSION_ENCRYPTION_KEY=remplacez_par_64_caracteres_hexadecimaux_generes_avec_openssl

# Authentification panneau admin (HTTP Basic Auth)
ADMIN_PANEL_USER=votre_identifiant_admin
ADMIN_PANEL_PASS=votre_mot_de_passe_securise

# Token pour fermer/rouvrir l'application
ADMIN_TOKEN=votre_token_aleatoire_long
```

4. **Sauvegardez** le fichier

💾 Voilà ! C'est ce fichier qui sécurise l'accès admin et la fermeture.

---

## ⚙️ Étape 5 : Créer l'application Node.js dans O2Switch

1. **Dans le panel O2Switch**, allez dans **« Applications Node.js »** (ou **« Setup Node.js App »**)

2. **Cliquez sur « Créer une application »** ou **« New App »**

3. Remplissez le formulaire :
   - **Nom de l'application** : `JJclasses`
   - **Version de Node.js** : `18` ou `20` (la plus récente)
   - **Dossier de l'application** : `JJclasses` (à la racine du compte, hors `public_html`)
   - **Fichier de démarrage** : `server.js`
   - **Mode** : `production`
   - **Domaine** : `jjclasses.lestexier.fr` (votre domaine)

4. **Cliquez sur « Créer »**

✓ L'application est créée. Les dépendances seront installées automatiquement.

---

## 🔧 Étape 6 : Configurer les variables d'environnement (optionnel mais recommandé)

Si le `.env` ne suffit pas, vous pouvez aussi ajouter la variable dans le panel :

1. **Dans l'application Node.js** que vous venez de créer, allez à **« Variables d'environnement »**

2. **Ajoutez** :
   - Clé : `ADMIN_TOKEN`
   - Valeur : votre token aleatoire long (généré avec `openssl rand -hex 32`)

3. **Sauvegardez**

---

## 🔄 Étape 7 : Redémarrer l'application

1. **Dans votre application Node.js**, cherchez le bouton **« Redémarrer »** (ou **« Restart »**)

2. **Cliquez** et attendez 30 secondes

3. Vous devriez voir : ✓ **« Application redémarrée »** ou **« Running »**

---

## ✅ Étape 8 : Tester que ça marche

1. **Ouvrez votre navigateur**

2. **Allez à :** `https://jjclasses.lestexier.fr/`

3. Vous devez voir :
   - ✓ La page de connexion avec le logo du collège
   - ✓ Trois champs : Nom, Code de session, Mot de passe

4. **Créez une session d'essai** :
   - Nom : `test`
   - Code de session : `essai-installation`
   - Mot de passe : n'importe quoi, puis « Accéder à l'outil »
   - L'outil indique que la session n'existe pas : cliquez « Créer cette session »

5. ✓ Les codes d'accès générés s'affichent, puis l'outil s'ouvre. Supprimez ensuite cette session d'essai avec « Tout effacer » (onglet Supervision).

---

## 🔐 Étape 9 : Tester la fermeture de l'app

C'est la nouvelle fonctionnalité ! Testons-la :

1. **Allez à :** `https://jjclasses.lestexier.fr/admin-panel.html`

2. **Saisissez le token** que vous avez défini dans le `.env`

3. **Cliquez sur « Actualiser »**

4. Vous devez voir : **✓ Application ouverte** (en vert)

5. **Cliquez sur « 🔒 Fermer »** pour fermer l'app

6. **Ouvrez une fenêtre privée** et allez à `https://jjclasses.lestexier.fr/`

7. ✓ Vous devez voir la **page fermée** 🔒

8. **Rouvrez** : retournez à `admin-panel.html`, saisissez le token, cliquez **« 🔓 Ouvrir »**

9. ✓ L'app est de nouveau accessible !

---

## 🎉 C'est fini !

Votre application fonctionne ! Voici ce que vous pouvez faire maintenant :

### Pour les enseignants

1. Donnez-leur l'adresse : `https://jjclasses.lestexier.fr/`
2. Donnez-leur leur code de session et leur mot de passe
3. Consultez le **[Mode d'emploi complet](docs/modes_emploi_enseignants/mode_emploi_complet.html)** pour les instructions détaillées

### Pour l'administrateur (vous)

- **Fermer l'app** : allez à `admin-panel.html` + token
- **Consulter l'état** : même adresse, cliquez « Actualiser »
- **Changer les codes** : dans l'onglet « Versions », connecté avec le code Guru de la session

---

## 🆘 Problèmes courants

| Problème | Solution |
|----------|----------|
| « Page not found » | Vérifiez que le dossier s'appelle exactement `JJclasses` |
| « Token invalide » | Assurez-vous que c'est exactement le même que dans le `.env` |
| L'app ne démarre pas | Attendez 1 minute et rechargez (elle est peut-être en cours de démarrage) |
| Erreur 503 | Cliquez sur « Redémarrer » dans le panel O2Switch |
| Le fichier `.env` ne se crée pas | Vérifiez que vous avez les droits en écriture (clic droit → Propriétés → Permissions) |

---

## 📞 Besoin d'aide ?

Si vous bloquez :
1. Vérifiez le **[Dépannage complet](#dépannage)** du README principal
2. Consultez **[FERMETURE_APPLICATION.md](FERMETURE_APPLICATION.md)** pour les détails du contrôle d'accès
3. Vérifiez les logs : dans le panel O2Switch → Application → « Voir les logs »

---

## 🔐 Sécurité : changer votre token

Après ce test, changez votre token administrateur en quelque chose d'unique :

1. Générez un token aléatoire sécurisé (64 caractères hexadécimaux) :
```bash
openssl rand -hex 32
```

2. Copiez la valeur générée dans votre fichier `.env` :
```
ADMIN_TOKEN=votre_token_genere_ici
```

3. **Redémarrez** l'application dans le panel O2Switch

4. Testez à nouveau avec le nouveau token

---

**Vous êtes prêt !** 🎉  
L'application est maintenant en ligne et vous pouvez la fermer/rouvrir à volonté.

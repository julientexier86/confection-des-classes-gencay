# 📚 Confection des classes — Gençay

![Node.js](https://img.shields.io/badge/Node.js-serveur-339933?logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-backend-000000?logo=express&logoColor=white) ![Type](https://img.shields.io/badge/Type-application%20collaborative-7c3aed) ![Hosting](https://img.shields.io/badge/Hosting-O2Switch%20%7C%20VPS-2563eb)

Application web collaborative pour la répartition et la composition des classes du **Collège Jean Jaurès de Gençay** (Académie de Poitiers).

Une même installation peut aussi servir **plusieurs établissements** (variable `MULTI_ETABLISSEMENTS=1`) : chaque établissement travaille dans sa propre session et y renseigne son nom, sa ville, son académie, son année et ses niveaux. Cette option remplace l'ancien dépôt `portail-classes-multi-etablissements`, désormais archivé.

## ✨ Points forts

✅ **Équilibre intelligent & PIAL** — Répartition par effectifs, parité, comportement, niveaux scolaires et options, avec **dispersion PAP/PPRE/PAI** et **regroupement PIAL (ULIS / AESH)** sur 1 à 3 divisions cibles pour l'emploi du temps  
✅ **Diagnostic barrettes EDT** — Vérification automatique des groupes d'options (seuil 28 élèves, classes pures vs barrettes multi-divisions, micro-effectifs)  
✅ **Kit Liaison Écoles → 6e** — Génération d'un classeur navette multi-écoles (`.xlsx`) et d'un formulaire web hors-ligne autonome (`.html`), avec fusion automatique, dédoublonnage et création des paires à séparer / regrouper  
✅ **Assistant d'échange 1 contre 1 & vue par origine** — Permutations bilatérales à effectifs constants depuis chaque fiche élève et bascule « Classes futures / Par origine » détectant les élèves isolés  
✅ **Dates de naissance & INE SIECLE conservés** — Préservés de l'import jusqu'aux exports Excel, CSV et XML Pronote (`<DATE_NAISS>`, `<INE>`)  
✅ **Collaboration temps réel (SSE + différentiel)** — Diffusion instantanée des verrous, statuts et commentaires via `EventSource` et synchronisation différentielle économe (`?sinceRevs=`)  
✅ **Contrôle d'accès & CSP stricte** — Fermeture/réouverture à la demande, architecture front-end modulaire (`app.html`, `app.css`, `app.js`) sous `script-src 'self'` et compilateur hors-ligne (`npm run build:offline`)  
✅ **Sécurité intégrée** — Chiffrement AES-256-GCM, mots de passe PBKDF2, 2FA TOTP locale, logs d'audit  

Cette version est pensée pour un usage réel en établissement : plusieurs enseignants peuvent travailler en même temps, chacun sur son niveau, pendant qu'un profil **Guru** supervise l'ensemble, valide les niveaux et prépare les exports.

## Sommaire

- [🎯 Fonctions principales](#fonctions-principales)
- [👥 Rôles et accès](#rôles-et-accès)
- [📖 Mode d'emploi des enseignants](#mode-demploi-des-enseignants)
- [🔐 Contrôle d'accès — Fermer/rouvrir l'app](#contrôle-daccès--fermerrouvrir-lapp)
- [⚙️ Démarrage rapide côté utilisateur](#démarrage-rapide-côté-utilisateur)
- [📋 Mode d'emploi détaillé](#mode-demploi-détaillé)
- [📊 Supervision Guru](#supervision-guru)
- [💾 Sauvegardes, versions et exports](#sauvegardes-versions-et-exports)
- [🚀 Installation locale](#installation-locale-pas-à-pas-au-terminal)
- [🌐 Installation sur O2Switch (pas à pas pour débutants)](#installation-o2switch-débutants)
- [📝 Installation sur un hébergement externe](#installation-sur-un-hébergement-externe)
- [🔄 Mise à jour](#mise-à-jour-de-lapplication)
- [🆘 Dépannage](#dépannage)

## Fonctions principales

L'application permet de :

- importer une liste d'élèves depuis un fichier Excel ;
- importer ou saisir la structure des classes ;
- composer les classes par niveau ;
- équilibrer les effectifs, filles/garçons, accompagnements, options, comportements et profils pédagogiques ;
- ajouter des contraintes relationnelles entre élèves ;
- identifier les élèves sensibles ou prioritaires ;
- travailler à plusieurs sur une même session ;
- verrouiller un niveau pendant qu'un enseignant travaille ;
- sauvegarder automatiquement sur serveur ;
- créer des versions serveur et locales ;
- comparer deux versions locales ;
- superviser, commenter, valider ou rouvrir un niveau ;
- afficher un assistant avant validation ;
- afficher un tableau transversal des élèves à surveiller ;
- garder un historique des déplacements manuels ;
- utiliser un mode réunion plénière pour projection ;
- exporter les répartitions en Excel ;
- exporter des fiches par classe ;
- créer une archive "point de non-retour" ;
- consulter un contrôle RGPD pédagogique.

## Rôles et accès

### Guru

Le Guru pilote la session.

Il peut :

- voir tous les niveaux ;
- importer les fichiers ;
- modifier les codes d'accès ;
- superviser l'avancement ;
- lire les alertes automatiques ;
- consulter le tableau des élèves à surveiller ;
- créer une archive "point de non-retour" ;
- valider ou rouvrir un niveau ;
- exporter les résultats ;
- consulter le journal d'activité ;
- déconnecter les autres utilisateurs ;
- utiliser le mode réunion plénière.

### Enseignant responsable d'un niveau

Un enseignant connecté avec le code de son niveau peut travailler sur ce niveau uniquement.

Exemples :

- 6e ;
- 5e ;
- 4e ;
- 3e.

Il peut :

- ouvrir son niveau ;
- paramétrer les classes ;
- lancer une répartition ;
- corriger manuellement ;
- renseigner les comportements et profils pédagogiques ;
- transmettre son niveau au Guru.

### Lecteur

Le profil Lecteur permet de consulter sans modifier.

Il sert par exemple à donner un accès à une direction, à un collègue observateur ou à une personne qui doit vérifier sans risquer d'altérer les répartitions.

## Création d'une session et codes d'accès

Il n'existe plus de codes par défaut.

- **Créer une session** : sur l'écran de connexion, saisir son nom et un nouveau code de session. L'outil indique que la session n'existe pas et propose « Créer cette session ». La personne qui la crée en devient le Guru.
- **Codes générés** : un code aléatoire est généré pour chaque profil (Guru, Lecture seule, Vie scolaire, 6e, 5e, 4e, 3e), par exemple `k7mp-x3qa-9tdz`. Ils ne sont affichés **qu'une seule fois**, avec des boutons pour les copier ou les télécharger.
- **Changer un code** : le Guru peut changer chaque code ensuite dans l'onglet `Versions`. Un nouveau code compte au moins 8 caractères, avec au moins une lettre et un chiffre. Les personnes connectées avec un code modifié doivent se reconnecter.
- **Restreindre la création** : si la variable `SESSION_CREATION_CODE` est définie, la création demande en plus ce code, fourni par l'administrateur du serveur.

**Sessions créées avant cette version** : les anciens codes connus de tous (`guru`, `lecteur`, `sixieme`…) ne donnent plus accès.

- Un profil resté sur un ancien code est fermé jusqu'à ce que le Guru lui donne un nouveau code.
- Le Guru qui se connecte encore avec `guru` doit d'abord remplacer les codes, dans une fenêtre qui en propose des aléatoires. Il n'accède à aucune donnée avant.

## 🔐 Contrôle d'accès — Fermer/rouvrir l'app

**Nouvelle fonctionnalité** : Vous pouvez maintenant rendre l'application inaccessible quand vous n'en avez plus besoin (maintenance, fin de saison, etc.).

### Trois façons de fermer l'app

#### 1. Interface web (plus simple)
- Allez à : `https://jjclasses.lestexier.fr/admin-panel.html`
- Saisissez votre **token administrateur**
- Ajoutez un message optionnel (ex. "Maintenance jusqu'à 18h")
- Cliquez **« 🔒 Fermer »**

**Pour rouvrir :** Cliquez **« 🔓 Ouvrir »**

#### 2. Script bash (automatisable)
```bash
export ADMIN_TOKEN="votre_token"
./admin-control.sh close "Maintenance en cours"
./admin-control.sh open
./admin-control.sh status
```

#### 3. API REST (pour intégration)
```bash
curl -H "X-Admin-Token: $ADMIN_TOKEN" \
  https://jjclasses.lestexier.fr/api/admin/status
```

**Voir [FERMETURE_APPLICATION.md](FERMETURE_APPLICATION.md) pour les détails complets.**

### 🔐 Protection du panneau d'administration

Le panneau d'administration (`/admin-panel.html`) est protégé par **HTTP Basic Auth**.

**Accès :**
- **URL** : `https://jjclasses.lestexier.fr/admin-panel.html`
- Identifiant et mot de passe : ceux des variables d'environnement ci-dessous. **Il n'y a pas de valeur par défaut** : sans ces variables, le panneau est désactivé (réponse 503).

```bash
ADMIN_PANEL_USER=votre_identifiant
ADMIN_PANEL_PASS=votre_mot_de_passe
```

Le jeton `ADMIN_TOKEN` s'envoie uniquement dans l'en-tête `X-Admin-Token` ; il n'est plus accepté dans l'adresse.

Voir [FERMETURE_APPLICATION.md](FERMETURE_APPLICATION.md#-sécurisation-du-panneau-dadministration) pour la configuration détaillée.

### 🗑️ Purger toutes les données

Pour repartir de zéro entre deux campagnes, supprimez complètement toutes les données :

**Via web :** `admin-panel.html` → Zone dangereuse → **« 🗑️ Supprimer toutes les données »**

Double confirmation pour éviter les accidents. ⚠️ Action irréversible.

**Via API :**
```bash
curl -X POST -H "X-Admin-Token: $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirm":"PURGE_ALL_DATA"}' \
  https://jjclasses.lestexier.fr/api/admin/purge
```

---

## 📖 Mode d'emploi des enseignants

**Consultez le [Mode d'emploi complet](docs/modes_emploi_enseignants/mode_emploi_complet.html)** disponible en :
- **HTML** : lisible dans le navigateur
- **DOCX** : téléchargeable et modifiable

Le document inclut :
- Guide pas à pas illustré
- Spécificités par niveau (6e, 5e, 4e, 3e)
- Problèmes fréquents et solutions
- Explications des menus et fonctionnalités

## ⚙️ Démarrage rapide côté utilisateur

1. Ouvrir l'adresse de l'application.
2. Renseigner son nom.
3. Renseigner le code de session, par exemple `jaures-2026`.
4. Renseigner le code d'accès correspondant à son rôle.
5. À la création de la session, le Guru note les codes d'accès générés et transmet à chacun le code de son profil.
6. Le Guru importe la liste des élèves et la structure.
7. Chaque enseignant ouvre son niveau.
8. Les enseignants travaillent et transmettent au Guru.
9. Le Guru arbitre, valide, archive et exporte.

## Mode d'emploi détaillé

### 1. Se connecter

Sur l'écran de connexion, saisir :

- votre nom ;
- le code de session ;
- votre code d'accès.

Le code de session identifie le travail commun. Pour le collège, utiliser un code explicite, par exemple :

```text
jaures-2026
```

Tous les utilisateurs d'une même campagne de confection doivent utiliser exactement le même code de session.

### 2. Gérer les codes d'accès

Les codes sont générés à la création de la session et affichés une seule fois.

Pour en changer un, le Guru va dans l'onglet `Versions`, section « Configuration des codes d'accès ». Il saisit seulement les codes à remplacer ; les autres restent inchangés.

Dans la même zone, la section « Établissement de la session » permet de renseigner :
- le nom, la ville et l'académie ;
- l'année scolaire ;
- les niveaux actifs ;
- les options usuelles.

Ces informations apparaissent dans l'en-tête et les modèles Excel. En mode multi-établissements, elles servent aussi à nommer les fichiers exportés.

Le bouton **« Tout effacer »** de l'onglet Supervision supprime la session et toutes ses traces du serveur, après une double confirmation.

### 3. Importer les fichiers

Aller dans l'onglet `Répartition`, puis dans la section `Importer les fichiers`.

Deux fichiers peuvent être importés :

- la liste des élèves ;
- la structure de l'établissement.

La structure est facultative : elle peut être saisie manuellement dans l'application.

### 3 bis. Importer le niveau scolaire

Dans l'onglet `Niveau scolaire`, il est possible d'ajouter un profil scolaire aux élèves pour équilibrer les classes.

Deux types de fichiers sont acceptés :

- pour les niveaux évalués avec des notes : export des données d'HyperNotes de Pronote, avec moyennes et hyper-moyennes ;
- pour les niveaux évalués par compétences : export des bilans de cycle de Pronote, avec les positionnements `A+`, `A`, `C` et `E`.

Ces données ne déplacent pas les élèves toutes seules : elles alimentent seulement les profils `Bon`, `Moyen` et `Faible`, ensuite utilisés par l'algorithme et visibles dans les graphiques d'équilibre.

### 4. Choisir le niveau

Après import, ouvrir le niveau à travailler :

- 6e ;
- 5e ;
- 4e ;
- 3e.

Si l'utilisateur est connecté avec un rôle de niveau, l'application limite naturellement le travail à ce niveau.

### 5. Paramétrer l'affectation

Dans `Paramétrer l'affectation`, vérifier :

- le nombre de classes ;
- les noms des classes ;
- les options proposées dans chaque classe ;
- les contraintes fortes ;
- les capacités maximales ;
- les élèves ou classes gelés ;
- les poids d'équilibrage.

La saisie manuelle permet de définir précisément les classes si la structure n'a pas été importée.

### 6. Lancer la répartition

Cliquer sur le bouton de génération.

L'application crée une proposition de classes en essayant d'équilibrer :

- effectifs ;
- filles/garçons ;
- accompagnements ;
- comportements ;
- profils pédagogiques ;
- options ;
- contraintes relationnelles ;
- capacités.

### 7. Corriger manuellement

Les élèves peuvent être déplacés par glisser-déposer.

Les déplacements manuels sont tracés dans l'historique de supervision :

- élève déplacé ;
- niveau ;
- classe de départ ;
- classe d'arrivée ;
- utilisateur ;
- date et heure.

### 8. Verrouiller

Il est possible de verrouiller :

- un élève dans une classe ;
- une classe complète ;
- un niveau via le système collaboratif.

Le verrouillage sert à conserver une décision et éviter qu'une relance du moteur ne défasse un arbitrage.

### 9. Transmettre au Guru

Quand un niveau est prêt, l'enseignant peut le transmettre.

Une checklist aide à éviter une transmission trop rapide si des points importants restent à vérifier.

### 10. Valider ou rouvrir

Le Guru peut :

- valider un niveau terminé ;
- rouvrir un niveau si une correction est nécessaire.

Un niveau validé devient plus protégé pour éviter les modifications involontaires.

## Préparer les fichiers Excel

### Modèle élèves

Le modèle élèves attendu contient notamment :

| Colonne | Contenu |
| --- | --- |
| A | Nom |
| B | Prénom |
| C | Nom Prénom |
| D | Né(e) le |
| E | Sexe |
| F | Classe |
| G | Projet d'accompagnement |
| H | LV2 |
| I | Options |
| J | Chorale |
| K | CHAM |
| L | Latin |
| M | Comportement |
| N | Profil pédagogique |
| O | Sensible |

Les colonnes les plus importantes sont :

- nom ;
- prénom ;
- sexe ;
- classe d'origine.

Les autres colonnes enrichissent la qualité de la répartition.

### Colonnes comportement et profil

La colonne `Comportement` accepte par exemple :

- `neutre` ;
- `à surveiller` ;
- `perturbateur` ;
- `0` ;
- `1` ;
- `2` ;
- `jaune` ;
- `orange` ;
- `rouge`.

La colonne `Profil pédagogique` accepte :

- `autonome` ;
- `fragile` ;
- `moteur` ;
- `besoin de cadre`.

La colonne `Sensible` accepte :

- `oui` ;
- `x` ;
- `1` ;
- `vrai`.

### Fichier incomplet

L'application peut fonctionner avec un fichier incomplet.

Dans ce cas, elle signale les manques dans le rapport d'import :

- sexe non reconnu ;
- prénom absent ;
- classe d'origine absente ;
- options non reconnues ;
- feuilles ignorées.

Un fichier incomplet n'est donc pas forcément bloquant, mais il réduit la qualité des contrôles automatiques.

### Structure des classes

Le fichier de structure peut contenir :

- les divisions ;
- les options proposées par division.

Exemple :

| Division | Options proposées |
| --- | --- |
| 5A | ESPAGNOL, LATIN |
| 5B | ESPAGNOL |
| 5C | CHAM |
| 5D | |

Si ce fichier n'est pas disponible, saisir la structure directement dans l'application.

## Comprendre le moteur de répartition

Le moteur ne remplace pas la décision humaine. Il propose une répartition qui doit ensuite être relue.

Il prend en compte :

- l'effectif total ;
- la répartition filles/garçons ;
- les accompagnements ;
- les options ;
- les comportements ;
- les profils pédagogiques ;
- les élèves sensibles ;
- les relations à respecter ;
- les capacités maximales ;
- les verrouillages.

Les scores de qualité donnent une indication. Ils ne doivent pas être lus comme une vérité absolue.

### Score global

Le score global donne une estimation de l'équilibre général du niveau.

Un score élevé signifie que les contraintes principales semblent plutôt bien réparties.

### Score par classe

Le score par classe permet de repérer rapidement une classe qui concentre trop :

- d'élèves sensibles ;
- de comportements à surveiller ;
- d'accompagnements ;
- d'options ;
- de profils similaires.

### Suggestions de correction

Les suggestions proposent des déplacements susceptibles d'améliorer l'équilibre.

Elles doivent être vérifiées avant application.

## Supervision Guru

L'onglet `Supervision` est le poste de pilotage.

Il contient :

- le tableau de bord par niveau ;
- l'assistant avant validation ;
- le tableau des élèves à surveiller ;
- l'historique des déplacements manuels ;
- le contrôle RGPD pédagogique ;
- les notes privées Guru ;
- le journal d'activité ;
- les exports.

### Assistant avant validation

L'assistant signale pour chaque niveau :

- les points bloquants ;
- les alertes à surveiller ;
- les niveaux prêts ;
- les niveaux non transmis.

Il sert à répondre à une question simple : peut-on valider ce niveau ou faut-il encore arbitrer ?

### Tableau des élèves à surveiller

Ce tableau regroupe tous les élèves signalés, tous niveaux confondus.

Un élève y apparaît s'il possède :

- un comportement à surveiller ;
- un comportement perturbateur ;
- un profil pédagogique renseigné ;
- une coche sensible ;
- une note interne.

Le tableau indique aussi la classe affectée.

### Historique des déplacements manuels

L'historique affiche les derniers déplacements effectués manuellement.

Il permet de comprendre les choix faits pendant le travail ou pendant une réunion.

### Contrôle RGPD pédagogique

Le panneau RGPD pédagogique indique :

- le nombre d'élèves chargés ;
- si les codes par défaut sont encore actifs ;
- si le stockage serveur est chiffré ;
- le nombre de versions locales dans le navigateur ;
- la durée de session serveur.

Ce panneau ne remplace pas une politique RGPD complète, mais il aide à garder les bons réflexes.

## Mode réunion plénière

Le mode réunion plénière est prévu pour projeter l'outil devant un groupe d'adultes.

Depuis l'accueil ou la supervision, cliquer sur `Mode réunion`.

Ce mode :

- affiche la supervision ;
- masque les boutons les plus techniques ;
- masque le journal d'activité ;
- masque les notes privées Guru ;
- met en avant les alertes et synthèses ;
- donne une vue plus propre pour projection.

Utilisation conseillée :

1. Créer un `Point de non-retour` avant la réunion.
2. Activer le mode réunion.
3. Parcourir les niveaux.
4. Arbitrer les points signalés.
5. Désactiver le mode réunion.
6. Créer une sauvegarde serveur après arbitrage.
7. Exporter les fiches nécessaires.

## Sauvegardes, versions et exports

### Sauvegarde automatique

Lorsque l'application est connectée au serveur, les modifications sont sauvegardées régulièrement.

Chaque niveau possède une révision serveur.

Si deux personnes modifient le même niveau, le serveur refuse d'écraser une révision plus récente.

### Versions locales

Les versions locales sont stockées dans le navigateur.

Elles sont utiles pour un retour rapide en arrière sur le même poste, mais elles ne remplacent pas une sauvegarde serveur.

### Versions serveur

Le Guru peut créer une sauvegarde nommée sur serveur.

Elle est visible depuis un autre poste connecté à la même session.

### Point de non-retour

Le bouton `Point de non-retour` crée une archive datée.

Il est conseillé de l'utiliser :

- avant une réunion importante ;
- avant une validation finale ;
- avant une grosse série de corrections ;
- avant export direction.

### Export final direction

L'export final direction produit un fichier Excel avec :

- une synthèse ;
- les alertes ;
- les feuilles par niveau ;
- les données utiles à la validation.

### Export fiches par classe

L'export `Fiches par classe` crée une feuille par classe.

Chaque feuille contient :

- nom ;
- prénom ;
- sexe ;
- origine ;
- accompagnement ;
- options ;
- comportement ;
- profil ;
- sensibilité ;
- note interne.

Attention : cet export peut contenir des informations sensibles. Il doit être partagé avec discernement.

### Export serveur

L'export serveur produit une archive JSON complète de la session, sans les mots de passe.

Il sert à archiver ou transférer le travail.

## Sécurité et données sensibles

L'application manipule potentiellement des données élèves. Elle doit donc être utilisée avec prudence.

Mesures intégrées :

- cookies de session `HttpOnly` ;
- mots de passe hashés avec PBKDF2 ;
- jeton CSRF pour les actions sensibles ;
- limitation des tentatives de connexion ;
- routes `sessions/` et `logs/` bloquées ;
- chiffrement disque si `SESSION_ENCRYPTION_KEY` est définie ;
- écran masqué après inactivité ;
- profil Lecteur sans modification ;
- journal d'activité ;
- purge possible par suppression manuelle des sessions côté serveur.

Bonnes pratiques :

- utiliser HTTPS ;
- changer les codes par défaut ;
- ne pas envoyer les codes dans un lien ;
- ne jamais publier `sessions/`, `logs/` ou `.env` ;
- limiter le partage des exports sensibles ;
- faire un export serveur avant une purge ;
- utiliser un code de session non trivial.

## Installation locale pas à pas au terminal

### 1. Prérequis

Installer :

- Node.js 18 ou plus ;
- npm ;
- Git si l'on veut cloner depuis GitHub.

Vérifier :

```bash
node --version
npm --version
git --version
```

### 2. Récupérer le projet

Depuis GitHub :

```bash
git clone https://github.com/julientexier86/confection-des-classes-gencay.git
cd confection-des-classes-gencay
```

Si le dépôt est privé, GitHub demandera une authentification.

### 3. Installer les dépendances

```bash
npm install
```

### 4. Générer une clé de chiffrement

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copier la clé obtenue.

Elle doit contenir 64 caractères hexadécimaux.

### 5. Lancer l'application

Sur macOS/Linux :

```bash
SESSION_ENCRYPTION_KEY=COLLER_LA_CLE_ICI PORT=3000 npm start
```

Sur Windows PowerShell :

```powershell
$env:SESSION_ENCRYPTION_KEY="COLLER_LA_CLE_ICI"
$env:PORT="3000"
npm start
```

### 6. Ouvrir l'application

Dans le navigateur :

```text
http://localhost:3000
```

### 7. Première connexion locale

Exemple :

```text
Nom : Julien
Session : jaures-test
Code : guru
```

Puis changer les codes par défaut si cette session contient de vraies données.

### 8. Arrêter le serveur

Dans le terminal :

```text
Ctrl + C
```

## Installation sur un hébergement externe

L'application est une application Node.js Express.

L'hébergement doit proposer :

- Node.js 18 ou plus ;
- npm ;
- variables d'environnement ;
- HTTPS ;
- accès terminal ou interface permettant d'installer les dépendances.

Variables recommandées :

```text
NODE_ENV=production
SESSION_ENCRYPTION_KEY=cle_de_64_caracteres_hexadecimaux
SESSION_TTL_HOURS=8
```

Selon l'hébergeur :

```text
PORT=passenger
```

ou aucun `PORT` si l'hébergeur le définit automatiquement.

## Installation O2Switch — Débutants

**Guide simplifié step-by-step pour O2Switch.** Les intitulés peuvent varier selon votre version.

### ⚡ Guide rapide (5 étapes)

1. **Créer le dossier** `JJclasses` à la racine de votre compte (hors de `/public_html`)
2. **Uploader les fichiers** via le gestionnaire de fichiers ou FTP
3. **Créer le fichier `.env`** avec votre clé `SESSION_ENCRYPTION_KEY` et votre token admin
4. **Créer l'app Node.js** dans le panel O2Switch
5. **Redémarrer** et tester sur `https://jjclasses.lestexier.fr/`

**[Lire le guide complet O2Switch ici](INSTALLATION_O2SWITCH.md)** — Pour débutants, avec captures d'écran.

### Détail des étapes

### 1. Préparer le domaine

Choisir une adresse dédiée, par exemple :

```text
classes.votre-domaine.fr
```

Activer HTTPS via le panel O2Switch si ce n'est pas déjà fait.

### 2. Déposer le projet

Deux méthodes possibles.

Méthode Git :

```bash
git clone https://github.com/julientexier86/confection-des-classes-gencay.git
```

Méthode ZIP :

1. Télécharger le ZIP depuis GitHub.
2. L'envoyer dans cPanel.
3. Le décompresser dans le dossier prévu pour l'application.

Ne pas envoyer :

- `node_modules/` ;
- `sessions/` ;
- `logs/` ;
- `.env`.

### 3. Créer l'application Node.js

Dans cPanel, ouvrir :

```text
Setup Node.js App
```

Créer une application avec :

- Node.js 18 ou plus ;
- mode production ;
- dossier de l'application : le dossier du projet ;
- fichier de démarrage : `server.js`.

### 4. Installer les dépendances

Depuis l'interface cPanel, cliquer sur l'action d'installation des dépendances si elle existe.

Sinon, dans le terminal cPanel :

```bash
cd chemin/vers/le/projet
npm install --omit=dev
```

### 5. Générer la clé de chiffrement

Dans le terminal cPanel :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copier la valeur.

### 6. Configurer les variables d'environnement

Dans l'interface Node.js de cPanel, ajouter :

```text
NODE_ENV=production
SESSION_ENCRYPTION_KEY=COLLER_LA_CLE_GENEREE
SESSION_TTL_HOURS=8
```

Si o2switch/Passenger l'exige, ajouter :

```text
PORT=passenger
```

Si l'application ne démarre pas avec `PORT=passenger`, supprimer cette variable et laisser cPanel gérer le port.

### 7. Redémarrer l'application

Dans cPanel :

1. enregistrer les variables ;
2. lancer `Run NPM Install` si nécessaire ;
3. cliquer sur `Restart`.

### 8. Tester l'accès

Ouvrir :

```text
https://classes.votre-domaine.fr
```

La page de connexion doit apparaître avec le logo du collège.

### 9. Première configuration

Se connecter avec :

```text
Session : jaures-2026
Code : guru
```

Puis :

1. changer tous les codes par défaut ;
2. créer une sauvegarde serveur de test ;
3. importer un petit fichier d'essai ;
4. vérifier les exports ;
5. supprimer la session de test si nécessaire.

### 10. Vérifier que les dossiers sensibles ne sont pas publics

Tester dans le navigateur :

```text
https://classes.votre-domaine.fr/sessions
https://classes.votre-domaine.fr/logs
```

Ces adresses doivent renvoyer `Not found` ou une erreur.

### 11. Sauvegardes hébergeur

Les données réelles sont dans :

```text
sessions/
sessions/backups/
logs/
```

Ces dossiers sont ignorés par Git, mais ils doivent être inclus dans les sauvegardes de l'hébergement si l'établissement veut pouvoir restaurer une campagne.

## Mise à jour de l'application

Avant toute mise à jour :

1. se connecter comme Guru ;
2. créer un `Point de non-retour` ;
3. faire un export serveur ;
4. sauvegarder les dossiers `sessions/` et `logs/`.

Puis, si le projet a été installé avec Git :

```bash
git pull
npm install --omit=dev
```

Redémarrer ensuite l'application Node.js dans cPanel.

## Dépannage

### La page ne s'affiche pas

Vérifier :

- l'application Node.js est démarrée ;
- le fichier de démarrage est `server.js` ;
- la version Node.js est au moins 18 ;
- les dépendances sont installées ;
- le domaine pointe vers la bonne application.

### Erreur SESSION_ENCRYPTION_KEY

La clé doit faire exactement 64 caractères hexadécimaux.

Regénérer :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Les utilisateurs ne voient pas les mêmes données

Vérifier le code de session.

Exemple :

- `jaures-2026` ;
- `jaures2026` ;
- `Jaures 2026`.

Ces valeurs peuvent créer des sessions différentes ou être normalisées différemment.

Conseil : utiliser uniquement lettres minuscules, chiffres et tirets.

### Un enseignant ne peut pas modifier

Vérifier :

- qu'il n'est pas connecté comme Lecteur ;
- qu'il utilise bien le code du niveau ;
- que le niveau n'est pas validé ;
- que le niveau n'est pas verrouillé par quelqu'un d'autre ;
- que le Guru n'a pas besoin de rouvrir le niveau.

### L'import Excel reconnaît mal les colonnes

Vérifier :

- les noms de feuilles ;
- les colonnes principales ;
- les accents ;
- les valeurs de sexe ;
- les options ;
- le rapport d'import affiché après chargement.

### Les exports contiennent trop d'informations sensibles

Utiliser l'export adapté.

Ne pas diffuser largement les exports contenant :

- notes internes ;
- sensibilité ;
- comportement ;
- accompagnements.

### Repartir de zéro

Pour repartir de zéro, créer un nouveau code de session.

Exemple :

```text
jaures-2026-test-2
```

Pour supprimer des traces serveur, intervenir côté hébergement dans `sessions/` et `logs/`, ou utiliser les exports et sauvegardes prévues avant nettoyage.

## Structure du projet

```text
.
├── Outil_confection_classes copie.html
├── server.js
├── logo-etablissement.png
├── package.json
├── package-lock.json
├── README.md
├── README_Codex.md
├── .env.example
└── .gitignore
```

Au démarrage, le serveur crée si nécessaire :

```text
sessions/
sessions/backups/
logs/
```

Ces dossiers ne doivent pas être envoyés sur GitHub.

## Responsabilité d'usage

L'application aide à préparer des classes, mais elle ne remplace pas la décision humaine.

Les résultats doivent être relus par l'équipe de direction et les personnels concernés.

Pour un usage avec de vraies données élèves, l'établissement reste responsable :

- de son hébergement ;
- de ses accès ;
- de ses exports ;
- de ses sauvegardes ;
- de la conformité avec les règles applicables aux données personnelles.

## Registre des mésententes d'une année sur l'autre

Les paires d'élèves « à séparer » peuvent être reportées d'une année sur l'autre.

1. **En fin d'année**, dans l'onglet `Comportement`, le bouton **« Registre des mésententes »** télécharge un fichier Excel. Il contient toutes les paires à séparer de tous les niveaux, avec l'année où chacune a été signalée.
2. **L'année suivante**, une fois la nouvelle liste d'élèves importée, le bouton **« Reprendre un registre »** relit ce fichier.
   - Les élèves sont retrouvés par nom et prénom dans leur nouveau niveau, sans tenir compte des accents ni des majuscules.
   - Chaque paire dont les deux élèves sont dans le même niveau redevient une contrainte « à séparer », avec son année d'origine affichée (« signalé en 2025-2026 »).
3. **Le compte rendu** indique :
   - les paires reprises et celles déjà présentes ;
   - les paires dont les élèves sont désormais dans des niveaux différents ;
   - les élèves introuvables (départ, nom modifié) et les homonymes, à traiter à la main.

Le registre se cumule : les paires reprises figurent dans l'export suivant. Avant de le reprendre, on peut supprimer dans le fichier les lignes qui ne sont plus d'actualité.

Le registre concerne des mineurs : il est conservé par la direction ou la vie scolaire, hors des dossiers partagés, et n'est jamais stocké sur le serveur en dehors de la session de l'année.

## Interface

- **Thème** : l'outil reprend « La fabrique », le style du répertoire des projets.
  - Fond lavande, encre `#161541`, bordures de 2 px, ombre dure, mode sombre.
  - Les couleurs des classes et des sexes sont conservées.
  - Un lien « ← Répertoire » ramène au répertoire des projets.
- **Fenêtres** : les fenêtres de l'application (`public/dialogues.js`) remplacent `alert`, `confirm` et `prompt` du navigateur.
  - Elles sont accessibles : le focus reste dans la fenêtre, Échap annule, Entrée valide.
  - Elles s'affichent une à la fois.
- **Accessibilité** : vérifiée avec axe-core (critères RGAA/WCAG A et AA), aucune anomalie sur ordinateur comme sur téléphone.

## Variables d'environnement

Le serveur lit les variables de l'hébergeur et, à défaut, le fichier `.env` placé à côté de `server.js`. Une variable définie chez l'hébergeur garde la priorité.

| Variable | Rôle | Défaut |
| --- | --- | --- |
| `SESSION_ENCRYPTION_KEY` | Clé de chiffrement des sessions (64 caractères hexadécimaux). Obligatoire si `NODE_ENV=production`. | aucune (stockage en clair, avec avertissement) |
| `ADMIN_PANEL_USER`, `ADMIN_PANEL_PASS` | Accès au panneau d'administration | aucun : panneau désactivé |
| `ADMIN_TOKEN` | Jeton des routes `/api/admin/*` (en-tête `X-Admin-Token`) | aucun : routes désactivées |
| `SESSION_CREATION_CODE` | Code demandé pour créer une session | aucun : création libre, limitée à 5 par heure et par adresse |
| `MULTI_ETABLISSEMENTS` | `1` pour une installation partagée entre plusieurs établissements | désactivé (instance de Gençay) |
| `ETABLISSEMENT_NOM`, `ETABLISSEMENT_VILLE`, `ETABLISSEMENT_ACADEMIE` | Établissement proposé par défaut dans une nouvelle session | Collège Jean Jaurès, Gençay, Académie de Poitiers |
| `SESSION_TTL_HOURS` | Durée d'une connexion sans activité | 8 |
| `TRUST_PROXY` | Proxys dont l'en-tête `X-Forwarded-For` est cru (réglage Express) | `loopback` (Passenger / Apache local) |
| `JSON_LIMIT` | Taille maximale d'une requête | `10mb` |
| `SESSION_CREATION_LIMIT` | Nombre de sessions qu'une même adresse peut créer par heure | 5 |
| `DATA_DIR` | Dossier contenant `sessions/` et `logs/` | dossier de l'application |

## Tests

```bash
npm install
npm test
```

Les tests démarrent de vrais serveurs dans des dossiers temporaires. Ils vérifient :
- la création des sessions et les codes générés ;
- le refus des anciens codes par défaut ;
- les droits de chaque profil et le jeton CSRF ;
- le panneau d'administration et le code de création ;
- le mode multi-établissements ;
- « Tout effacer » et la non-publication des fichiers du serveur.


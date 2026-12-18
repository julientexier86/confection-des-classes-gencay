# Fermeture/Réouverture de l'application

Vous pouvez maintenant rendre l'application inaccessible aux utilisateurs de manière simple et rapide.

## 🔐 Sécurisation du panneau d'administration

Le panneau d'administration (`/admin-panel.html`) est protégé par **HTTP Basic Auth**. Cela empêche tout accès accidentel à l'interface de contrôle.

### Configurer les identifiants

**Aucun identifiant par défaut n'est actif** : tant que `ADMIN_PANEL_USER` et `ADMIN_PANEL_PASS` ne sont pas définis, `/admin-panel.html` est désactivé (erreur `503`).

### Via variables d'environnement (recommandé)

Dans votre fichier `.env` ou les variables d'environnement du serveur :

```bash
ADMIN_PANEL_USER=votre_identifiant_admin
ADMIN_PANEL_PASS=votre_mot_de_passe_securise
```

**Exemple :**
```bash
ADMIN_PANEL_USER=jj-admin
ADMIN_PANEL_PASS=MotDePasseComplexe123!@#
```

### Accès au panneau

1. Allez à : `https://jjclasses.lestexier.fr/admin-panel.html`
2. Le navigateur demande : **Identifiant** et **Mot de passe**
3. Saisissez vos identifiants
4. Accédez au panneau

**Note :** Cette authentification est en supplément du token ADMIN_TOKEN pour la fermeture/réouverture.

---

## 🔐 Configuration du token administrateur

Pour la fermeture/réouverture, vous devez aussi définir un token administrateur secret :

```bash
export ADMIN_TOKEN="votre_token_secret_tres_long_et_aleatoire"
```

**Recommandation** : Utilisez une chaîne longue et imprévisible, par exemple :

```bash
export ADMIN_TOKEN="$(openssl rand -hex 32)"
```

## 📋 Trois façons de contrôler l'accès

### 1️⃣ Via l'interface web (recommandé)

Accédez à : **`https://jjclasses.lestexier.fr/admin-panel.html`**

- Saisissez votre token administrateur
- Cliquez sur **Fermer** ou **Ouvrir**
- Optionnel : ajoutez un message à afficher aux utilisateurs
- Le message apparaît sur la page fermée

#### Avantages
- ✓ Interface visuelle simple
- ✓ Pas besoin de terminal
- ✓ Message optionnel directement dans le formulaire
- ✓ Vérification du statut en temps réel

---

### 2️⃣ Via le script bash

Utilisation directe avec le script fourni :

```bash
./admin-control.sh status         # Afficher l'état
./admin-control.sh close          # Fermer (pas de message)
./admin-control.sh close "Maintenance jusqu'à 18h"  # Fermer + message
./admin-control.sh open           # Rouvrir
```

Le script utilise la variable d'environnement `ADMIN_TOKEN`.

**Installation** :
```bash
chmod +x admin-control.sh
export ADMIN_TOKEN="votre_token"
./admin-control.sh status
```

#### Avantages
- ✓ Automatisable (scripts, cron, pipelines CI/CD)
- ✓ Pas de navigateur requis
- ✓ Intégration facile avec des outils d'infrastructure

---

### 3️⃣ Via curl/API REST (avancé)

Requête directe à l'API :

**Consulter le statut :**
```bash
curl -H "X-Admin-Token: $ADMIN_TOKEN" \
  https://jjclasses.lestexier.fr/api/admin/status
```

**Fermer l'application :**
```bash
curl -X POST -H "X-Admin-Token: $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"Maintenance en cours"}' \
  https://jjclasses.lestexier.fr/api/admin/close
```

**Rouvrir l'application :**
```bash
curl -X POST -H "X-Admin-Token: $ADMIN_TOKEN" \
  https://jjclasses.lestexier.fr/api/admin/open
```

#### Avantages
- ✓ Contrôle programmable
- ✓ Intégration dans des workflows complexes
- ✓ Vérification d'état en temps réel

---

## 📄 Ce qui se passe quand l'app est fermée

1. **Les utilisateurs voient** une page simple : 🔒 "Application fermée"
2. **Le message personnalisé** s'affiche si vous en avez fourni un
3. **Tous les endpoints** (sauf `/api/admin/`) retournent une erreur 503
4. **Les API continuent** à être accessibles pour l'administration

---

## 🔍 Exemple de workflow

### Scenario : Maintenance le soir

```bash
# À 17h30, fermer l'application
export ADMIN_TOKEN="ma_clé_secrète"
./admin-control.sh close "Maintenance en cours, retour prévu à 18h30"

# Les utilisateurs ne peuvent plus accéder
# Mais vous pouvez vérifier avec :
./admin-control.sh status

# À 18h30, rouvrir
./admin-control.sh open
```

### Via l'interface web

1. Accédez à `https://jjclasses.lestexier.fr/admin-panel.html`
2. Saisissez le token
3. Cliquez **Fermer**
4. (Optionnel) Ajoutez "Maintenance en cours, retour prévu à 18h30"
5. Cliquez **Fermer** à nouveau

---

## 📊 État persistant

L'état de l'application est sauvegardé dans `app_status.json` :

```json
{
  "isOpen": false,
  "closedAt": "2026-06-23T16:30:00.000Z",
  "closedBy": "admin",
  "message": "Maintenance en cours"
}
```

- Survive aux redémarrages du serveur
- Enregistré dans les logs d'audit

---

## 🔒 Sécurité

- **Token obligatoire** : toute opération d'administration requiert `ADMIN_TOKEN`
- **Authentification par en-tête HTTP** : `X-Admin-Token`
- **Logs d'audit** : chaque action (fermeture/réouverture) est enregistrée
- **Pas de fermeture "forcée"** : pas de suppression de données, juste blocage d'accès

---

## ❓ FAQ

**Q: Que se passe-t-il si j'oublie le token ?**  
R: L'application ne pourra pas être fermée/ouverte jusqu'à ce que vous trouviez le token. Vérifiez vos variables d'environnement ou vos logs d'accès.

**Q: Puis-je changer le token ?**  
R: Oui. Définissez une nouvelle valeur de `ADMIN_TOKEN` dans l'environnement et redémarrez le serveur.

**Q: Les données sont-elles perdues quand l'app est fermée ?**  
R: Non. La fermeture ne fait que bloquer l'accès. Les données restent intactes.

**Q: Qui peut accéder à /admin-panel.html ?**  
R: Uniquement une personne connaissant les identifiants HTTP Basic Auth (`ADMIN_PANEL_USER` et `ADMIN_PANEL_PASS`), puis disposant en plus du jeton `ADMIN_TOKEN` pour exécuter une action. Sans ces variables, le panneau reste désactivé (`503`).

**Q: Puis-je automatiser les fermetures/ouvertures ?**  
R: Oui. Utilisez le script bash ou curl dans un cron job, GitHub Actions, etc.

Exemple avec cron (fermer à 17h, ouvrir à 9h) :
```cron
0 17 * * 1-5 /usr/local/bin/admin-control.sh close "Maintenance"
0 9 * * 1-5 /usr/local/bin/admin-control.sh open
```

---

## 🗑️ Supprimer toutes les données

**Nouvelle fonctionnalité** : Vous pouvez supprimer complètement toutes les données (sessions, versions, logs).

### Via interface web
1. Allez à `admin-panel.html`
2. Saisissez le token
3. Descendez au bas : **« Zone dangereuse »**
4. Cliquez **« 🗑️ Supprimer toutes les données »**
5. Confirmez deux fois (protection contre les suppressions accidentelles)

### Via API
```bash
curl -X POST -H "X-Admin-Token: $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirm":"PURGE_ALL_DATA"}' \
  https://jjclasses.lestexier.fr/api/admin/purge
```

⚠️ **Attention** : Cette action est **IRRÉVERSIBLE**. Toutes les données seront supprimées.

---

## 📞 Aide

Pour voir l'aide du script bash :
```bash
./admin-control.sh
```

Pour tester la connexion API :
```bash
curl -H "X-Admin-Token: $ADMIN_TOKEN" \
  https://jjclasses.lestexier.fr/api/admin/status | jq .
```

# Confection des classes Gençay

Version personnalisee pour le College Jean Jaures de Gencay.

Application web collaborative pour preparer la composition des classes, avec supervision Guru, sauvegardes serveur, imports Excel, exports direction, mode reunion et controle des points de vigilance.

## Lancement local

```bash
npm install
SESSION_ENCRYPTION_KEY=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))") PORT=3000 npm start
```

Puis ouvrir :

```text
http://localhost:3000
```

## Deploiement

- definir `SESSION_ENCRYPTION_KEY` avec 64 caracteres hexadecimaux ;
- utiliser HTTPS ;
- changer immediatement les codes par defaut depuis le compte Guru ;
- ne jamais versionner `sessions/`, `logs/`, `.env` ou `node_modules/`.

## Codes par defaut

- Guru : `guru`
- Lecteur : `lecteur`
- 6e : `sixieme`
- 5e : `cinquieme`
- 4e : `quatrieme`
- 3e : `troisieme`

Ces codes doivent etre remplaces avant usage reel.

## Donnees sensibles

Le depot ne doit contenir aucune donnee eleve.

Les dossiers suivants sont ignores par Git :

- `sessions/`
- `logs/`
- `node_modules/`
- `.env`

Les donnees de travail restent uniquement sur le serveur ou sur les exports produits volontairement par le Guru.

#!/bin/bash

# Script d'administration — Contrôle d'accès à l'application
# Utilisation : ./admin-control.sh [status|close|open] [message]

# ====== CONFIGURATION ======
# À adapter selon votre installation
DOMAIN="https://jjclasses.lestexier.fr"
ADMIN_TOKEN="${ADMIN_TOKEN:-}"  # Définir la variable d'env ou hardcoder ici

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Vérifier le token
if [ -z "$ADMIN_TOKEN" ]; then
  echo -e "${RED}❌ ERREUR : ADMIN_TOKEN non défini${NC}"
  echo "Définissez la variable d'environnement : export ADMIN_TOKEN=votre_token"
  exit 1
fi

# Commande
CMD="${1:-status}"
MESSAGE="${2:-}"

case "$CMD" in
  status)
    echo -e "${BLUE}📊 Statut de l'application...${NC}"
    curl -s -H "X-Admin-Token: $ADMIN_TOKEN" "$DOMAIN/api/admin/status" | jq .
    ;;
  close)
    echo -e "${YELLOW}🔒 Fermeture de l'application...${NC}"
    if [ -n "$MESSAGE" ]; then
      echo "Message : $MESSAGE"
      PAYLOAD=$(jq -nc --arg msg "$MESSAGE" '{message: $msg}')
      curl -s -X POST -H "X-Admin-Token: $ADMIN_TOKEN" -H "Content-Type: application/json" \
        -d "$PAYLOAD" "$DOMAIN/api/admin/close" | jq .
    else
      curl -s -X POST -H "X-Admin-Token: $ADMIN_TOKEN" -H "Content-Type: application/json" \
        -d '{}' "$DOMAIN/api/admin/close" | jq .
    fi
    echo -e "${GREEN}✓ L'application est maintenant inaccessible${NC}"
    ;;
  open)
    echo -e "${GREEN}🔓 Réouverture de l'application...${NC}"
    curl -s -X POST -H "X-Admin-Token: $ADMIN_TOKEN" "$DOMAIN/api/admin/open" | jq .
    echo -e "${GREEN}✓ L'application est maintenant accessible${NC}"
    ;;
  *)
    echo "Contrôle d'accès à l'application de confection des classes"
    echo ""
    echo "Usage : $0 [commande] [options]"
    echo ""
    echo "Commandes :"
    echo "  status          Afficher l'état actuel de l'application"
    echo "  close [msg]     Fermer l'application (avec message optionnel)"
    echo "  open            Rouvrir l'application"
    echo ""
    echo "Exemples :"
    echo "  $0 status"
    echo "  $0 close"
    echo "  $0 close 'Maintenance en cours, veuillez revenir demain'"
    echo "  $0 open"
    echo ""
    echo "Configuration :"
    echo "  Domaine : $DOMAIN"
    echo "  Token   : $([ -z "$ADMIN_TOKEN" ] && echo 'NON DÉFINI' || echo '****')"
    ;;
esac

#!/bin/sh
# Installation sur Vercel. Le moteur mapn est un dépôt privé : on donne à git,
# pour la durée de cette installation seulement, un jeton qui permet de le lire
# (variable d'environnement GITHUB_TOKEN du projet Vercel).
set -e

if [ -z "$GITHUB_TOKEN" ]; then
  echo "Variable GITHUB_TOKEN manquante : jeton GitHub avec lecture seule sur mapn" >&2
  exit 1
fi

url="https://x-access-token:${GITHUB_TOKEN}@github.com/"
export GIT_CONFIG_COUNT=3
export GIT_CONFIG_KEY_0="url.${url}.insteadOf" GIT_CONFIG_VALUE_0="ssh://git@github.com/"
export GIT_CONFIG_KEY_1="url.${url}.insteadOf" GIT_CONFIG_VALUE_1="git@github.com:"
export GIT_CONFIG_KEY_2="url.${url}.insteadOf" GIT_CONFIG_VALUE_2="https://github.com/"

npm ci

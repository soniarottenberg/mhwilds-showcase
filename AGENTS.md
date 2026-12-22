# Consignes pour les agents

## Branches

Chaque branche doit être à jour de `main`, dès sa création et avant chaque push ou merge :

```sh
git fetch origin
git merge origin/main
```

Résoudre les conflits dans la branche, puis relancer `npm run lint` et `npm run build`.

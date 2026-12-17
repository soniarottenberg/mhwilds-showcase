# Assets & crédits

## Organisation

```
public/
├── images/
│   ├── monsters/
│   │   └── renders/      # rendus HD des monstres, fond transparent (WebP)
│   └── habitats/         # captures des 5 habitats, utilisées floutées en fond (WebP)
└── icons/
    └── elements/         # pictos des éléments (SVG, fill="currentColor")
```

Les fichiers sont nommés en kebab-case à partir du nom **anglais** renvoyé par l'API
(`https://wilds.mhdb.io/en/monsters`) : `Rey Dau` → `rey-dau.webp`,
`Ruins of Wyveria` → `ruins-of-wyveria.webp`.

Les icônes d'éléments reprennent les clés de l'API : `fire`, `water`, `thunder`, `ice`, `dragon`.
Leur couleur se règle en CSS (`color`), car elles utilisent `currentColor`.

## Sources

- **Rendus des monstres et captures des habitats** : © CAPCOM, *Monster Hunter Wilds*.
  Récupérés sur le [Monster Hunter Wiki (Fandom)](https://monsterhunter.fandom.com/).
  Projet de fan non commercial, sans lien avec Capcom.
- **Icônes d'éléments** : [game-icons.net](https://game-icons.net/), licence
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) —
  icônes `fire`, `water-drop`, `power-lightning`, `snowflake-1` et `spiked-dragon-head`
  (auteur de chaque icône indiqué sur sa page game-icons.net).

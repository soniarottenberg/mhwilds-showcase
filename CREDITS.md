# Assets & crédits

## Organisation

```
public/
├── images/
│   ├── monsters/
│   │   └── renders/      # rendus HD des monstres, fond transparent (WebP)
│   └── habitats/         # captures des 5 habitats, utilisées floutées en fond (WebP)

app/components/icons/
├── elements/             # pictos des éléments en composants React (fill="currentColor")
└── loot/                 # icônes des objets du butin (forme + couleur)
```

Les fichiers sont nommés en kebab-case à partir du nom **anglais** renvoyé par l'API
(`https://wilds.mhdb.io/en/monsters`) : `Rey Dau` → `rey-dau.webp`,
`Ruins of Wyveria` → `ruins-of-wyveria.webp`.

Les icônes d'éléments sont des composants React (`FireIcon`, `WaterIcon`, `ThunderIcon`, `IceIcon`,
`DragonIcon`). Ils acceptent toutes les props d'un `<svg>`, et leur couleur se règle en CSS (`color`, ou
`text-…` avec Tailwind). `elementIcons` les associe aux clés de l'API (`fire`, `water`, `thunder`, `ice`,
`dragon`) :

```tsx
import { elementIcons } from "@/components/icons/elements";

const Icon = elementIcons[weakness.element];
<Icon className='size-4 text-sky-300' />;
```

## Sources

- **Rendus des monstres et captures des habitats** : © CAPCOM, _Monster Hunter Wilds_.
  Récupérés sur le [Monster Hunter Wiki (Fandom)](https://monsterhunter.fandom.com/).
  Les rendus des cinq monstres « Guardian » y sont publiés comme « Custom Render ».
  Projet de fan non commercial, sans lien avec Capcom.
- **Icônes d'éléments** : [game-icons.net](https://game-icons.net/), licence
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) —
  icônes `fire`, `water-drop`, `power-lightning`, `snowflake-1` et `spiked-dragon-head`
  (auteur de chaque icône indiqué sur sa page game-icons.net).
- **Icônes de butin** : dessins originaux du projet, tirés de la maquette Figma.

# NailMatch AI 🌸

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/Next.js-14-black.svg" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5.2-3178C6.svg" alt="TypeScript">
  <img src="https://img.shields.io/badge/Stores-Vercel-000000.svg" alt="Deployed on Vercel">
  <img src="https://img.shields.io/github/license/gregpavoine/nailmatch2" alt="License">
</p>

<p align="center">
  ✨ L'intelligence artificielle qui révolutionne le choix de vernis pour vos nails 💅
</p>

---

## 📋 Présentation

**NailMatch AI** est une application web premium d'analyse IA，专门为美甲沙龙设计。该应用利用人工智能技术分析用户的肤色、手型和指甲形状,然后推荐最适合的指甲油颜色。

### ✨ Fonctionnalités Principales

- 📸 **Analyse Photo IA** - Prenez une photo de vos mains, notre IA analyse instantanément votre carnation
- 🎯 **Détection Automatique** - Identification précise de l'undertone (warm/cool/neutral), du contraste et de la forme des ongles
- 🌸 **Recommandations Saisonnières** - 4 couleurs personnalisées pour chaque saison (Printemps, Été, Automne, Hiver)
- 👁️ **Simulation Virtuelle** - Visualisez les couleurs sur vos nails avant de choisir
- 💾 **Historique Local** - Sauvegardez vos analyses pour référence future
- 🎨 **Catalogue Premium** - Plus de 40 vernis des plus grandes marques (Chanel, Dior, YSL, etc.)

---

## 🖥️ Screenshots

### Page d'Accueil
```
┌─────────────────────────────────────────────────────────┐
│  🦋 NailMatch AI                                       │
│                                                         │
│         Trouvez la couleur                             │
│           parfaite pour                                  │
│           vos ongles                                    │
│                                                         │
│    [Démarrer l'analyse]  [Voir le catalogue]           │
│                                                         │
│   ┌──────┬──────┬──────┬──────┐                       │
│   │🌸🌸  │☀️☀️☀️  │🍂🍂  │❄️❄️  │                       │
│   │     │     │     │     │                       │
│   └──────┴──────┴──────┴──────┘                       │
└─────────────────────────────────────────────────────────┘
```

### Page d'Analyse
```
┌─────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────┐       │
│  │                                             │       │
│  │      📸 Glissez votre photo ici             │       │
│  │      ou cliquez pour sélectionner          │       │
│  │                                             │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│               [Lancer l'analyse IA]                    │
└─────────────────────────────────────────────────────────┘
```

### Résultats
```
┌─────────────────────────────────────────────────────────┐
│  Vos résultats                                          │
│  ─────────────────────────────────                     │
│  Teinte: Moyenne | Undertone: Warm | Contraste: Medium   │
│                                                         │
│  ┌─────────────┐ ┌─────────────┐                      │
│  │  🌸 Printemps│ │  ☀️ Été      │                      │
│  │  [Simuler]  │ │  [Simuler]  │                      │
│  └─────────────┘ └─────────────┘                      │
│                                                         │
│  ┌─────────────┐ ┌─────────────┐                      │
│  │  🍂Automne │ │  ❄️ Hiver   │                      │
│  │  [Simuler] │ │  [Simuler]  │                      │
│  └─────────────┘ └─────────────┘                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Stack Technique

| Catégorie | Technologie |
|-----------|-----------|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) |
| **Langage** | [TypeScript](https://www.typescriptlang.org/) |
| **Design** | [TailwindCSS](https://tailwindcss.com/) |
| **IA** | [OpenAI Vision API](https://platform.openai.com/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Déploiement** | [Vercel](https://vercel.com/) |

---

## 🚀 Installation

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Étapes d'installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/gregpavoine/nailmatch2.git
cd nailmatch2

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec votre clé API OpenAI

# 4. Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

---

## ⚙️ Configuration OpenAI

### Obtenir une clé API

1. Allez sur [OpenAI Platform](https://platform.openai.com/)
2. Créez un compte ou connectez-vous
3. Accédez à **API Keys** dans le menu
4. Créez une nouvelle clé API
5. Copiez-la dans votre fichier `.env.local`:

```env
OPENAI_API_KEY=sk-votre-clé-ici
```

> **Note**: Sans clé API OpenAI configurée, l'application utilise un mode simulée avec des valeurs aléatoires pour le développement.

---

## 📁 Structure du Projet

```
nailmatch-ai/
├── src/
│   ├── app/                    # Pages Next.js (App Router)
│   │   ├── page.tsx           # Landing page
│   │   ├── analyse/           # Page d'analyse
│   │   ├── historique/       # Historique des analyses
│   │   ├── catalogue/       # Catalogue des vernis
│   │   ├── parametres/       # Paramètres utilisateur
│   │   └── layout.tsx       # Layout principal
│   ├── components/            # Composants React
│   │   ├── ui/              # Composants UI (Button, Card)
���   │   ├── polish/           # Composants liés aux vernis
│   │   └── ImageUpload.tsx    # Upload d'images
│   ├── lib/                 # Utilitaires
│   │   ├── catalog.json     # Catalogue des vernis
│   │   └── utils.ts         # Fonctions utilitaires
│   ├── services/            # Services
│   │   ├── openai.ts        # API OpenAI
│   │   └── storage.ts       # Stockage local
│   ├── hooks/               # Custom Hooks
│   └── types/               # Types TypeScript
├── public/
│   └── demo/                # Images de démonstration
├── .env.example            # Exemple de variables d'environnement
├── package.json            # Dépendances npm
├── tailwind.config.ts       # Configuration Tailwind
└── tsconfig.json           # Configuration TypeScript
```

---

## 📦 Catalogue de Vernis

L'application inclut un catalogue de **40 vernis premium** des plus grandes marques:

| Marque | Nombre |
|--------|--------|
| Chanel | 8 |
| Dior | 8 |
| Yves Saint Laurent | 6 |
| Guerlain | 4 |
| Burberry | 3 |
| Essie | 6 |
| OPI | 5 |

Chacun est associé à:
- Une saison (Printemps, Été, Automne, Hiver)
- Un undertone (Warm, Cool, Neutral)
- Une finishing (Crème, Shimmer, Nacre, Metallic)

---

## 🎨 Design System

### Palette de Couleurs

| Usage | Couleur | Hex |
|-------|--------|-----|
| Primary | Or | `#C9A962` |
| Primary Hover | Or Foncé | `#B8943D` |
| Background | Blanc Cassé | `#FAF9F7` |
| Secondary | Beige | `#E8E4DF` |
| Accent | Gold | `#D4AF37` |
| Text | Noir | `#1A1A1A` |

### Style

- Esthétique **Premium Salon de Luxe**
- Design **Féminin Moderne**
- Inspirations: **Apple + Sephora + Dyson Beauty**
- Animations fluides avec Framer Motion
- Glassmorphism léger et élégant
- Responsive Mobile-First

---

## 🚀 Déploiement sur Vercel

### Méthode 1: Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/gregpavoine/nailmatch2)

### Méthode 2: CLI Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel
```

### Configuration Requise

Ajoutez les variables d'environnement dans Vercel:
- `OPENAI_API_KEY` - Votre clé API OpenAI

---

## 🔜 Roadmap

### Version 1.1 (Prochainement)
- [ ] Mode comparaison de couleurs côte à côte
- [ ] Partage sur les réseaux sociaux
- [ ] Intégration avec les salons partenaires

### Version 1.2
- [ ] Analyse de multiples tenances cutanées
- [ ] Recommandations basées sur les occasions (mariage, soirée, quotidien)
- [ ] Mode AR pour réalité augmentée

### Version 2.0
- [ ] IA générative pour créer des couleurs personnalisées
- [ ] Intégration POS pour salons
- [ ] Application mobile native (iOS/Android)

---

## 📄 Licence

MIT License - Voir [LICENSE](LICENSE) pour plus de détails.

---

## 🙏 Remerciements

- [OpenAI](https://openai.com/) pour l'API Vision
- [Next.js](https://nextjs.org/) pour le framework
- [TailwindCSS](https://tailwindcss.com/) pour le design system
- [Framer Motion](https://www.framer.com/motion/) pour les animations
- [Lucide](https://lucide.dev/) pour les icônes

---

<p align="center">
  Fait avec ❤️ par <a href="https://github.com/gregpavoine">Gregory Pavoine</a>
</p>

<p align="center">
  <sub>© 2024 NailMatch AI - Premium Beauty Technology</sub>
</p>
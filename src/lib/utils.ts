import { Polish, Season, Undertone, Contrast, NailShape, SeasonRecommendation } from '@/types';
import catalog from './catalog.json';

export const allPolishes: Polish[] = catalog.polishes as Polish[];

export function getPolishesBySeason(season: Season): Polish[] {
  return allPolishes.filter((p) => p.season === season);
}

export function getPolishesByUndertone(undertone: Undertone): Polish[] {
  return allPolishes.filter((p) => p.undertone === undertone);
}

export function getPolishesBySeasonAndUndertone(season: Season, undertone: Undertone): Polish[] {
  return allPolishes.filter((p) => p.season === season && p.undertone === undertone);
}

export function getSeasonName(season: Season): string {
  const names = {
    spring: 'Printemps',
    summer: 'Été',
    autumn: 'Automne',
    winter: 'Hiver',
  };
  return names[season];
}

export function getSeasonEmoji(season: Season): string {
  const emojis = {
    spring: '🌸',
    summer: '☀️',
    autumn: '🍂',
    winter: '❄️',
  };
  return emojis[season];
}

export function getSeasonGradient(season: Season): string {
  const gradients = {
    spring: 'from-pink-300 via-rose-200 to-purple-200',
    summer: 'from-yellow-300 via-orange-300 to-cyan-300',
    autumn: 'from-amber-600 via-orange-500 to-red-600',
    winter: 'from-slate-700 via-slate-600 to-slate-800',
  };
  return gradients[season];
}

export function getUndertoneLabel(undertone: Undertone): string {
  const labels = {
    warm: 'Chaude',
    cool: 'Froide',
    neutral: 'Neutre',
  };
  return labels[undertone];
}

export function getContrastLabel(contrast: Contrast): string {
  const labels = {
    low: 'Faible',
    medium: 'Moyen',
    high: 'Élevé',
  };
  return labels[contrast];
}

export function getNailShapeLabel(shape: NailShape): string {
  const labels = {
    round: 'Ovale',
    square: 'Carré',
    oval: 'Amande',
    coffin: 'Coffin',
    stiletto: 'Stiletto',
    almond: 'Amande',
  };
  return labels[shape];
}

export function generateRecommendations(
  skinAnalysis: { undertone: Undertone; contrast: Contrast }
): SeasonRecommendation[] {
  const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
  
  const reasons: Record<Season, string> = {
    spring: 'Vos tons chauds et votre contraste moyen illuminent les couleurs vives et pastels.',
    summer: 'Votre undertone frais s\'harmonise parfaitement avec ces nuances délicates et lumineuses.',
    autumn: 'Votre chaleur naturelle et votre contraste élevé mises en valeur par ces tierras riches.',
    winter: 'Votre undertone frais et votre contraste élevé sublimés par ces couleurs profondes et史.',
  };

  return seasons.map((season) => {
    const polishes = getPolishesBySeasonAndUndertone(season, skinAnalysis.undertone);
    const fallback = getPolishesBySeason(season);
    const selected = polishes.length > 0 ? polishes : fallback;
    const polish = selected[Math.floor(Math.random() * selected.length)];

    return {
      season,
      polish,
      reason: reasons[season],
    };
  });
}

export function hexToRgba(hex: string, alpha: number = 1): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
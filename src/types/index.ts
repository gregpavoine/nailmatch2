export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type Undertone = 'warm' | 'cool' | 'neutral';
export type Finish = 'crème' | 'shimmer' | 'nacre' | 'metallic';
export type Contrast = 'low' | 'medium' | 'high';
export type NailShape = 'round' | 'square' | 'oval' | 'coffin' | 'stiletto' | 'almond';

export interface Polish {
  id: string;
  name: string;
  brand: string;
  hex: string;
  season: Season;
  undertone: Undertone;
  finish: Finish;
  description: string;
}

export interface SkinAnalysis {
  skinTone: string;
  undertone: Undertone;
  contrast: Contrast;
  nailShape: NailShape;
}

export interface SeasonRecommendation {
  season: Season;
  polish: Polish;
  reason: string;
}

export interface AnalysisResult {
  id: string;
  createdAt: Date;
  imageUrl: string;
  skinAnalysis: SkinAnalysis;
  recommendations: SeasonRecommendation[];
  savedPolishes: string[];
}

export interface UserSettings {
  darkMode: boolean;
  notifications: boolean;
  language: string;
}
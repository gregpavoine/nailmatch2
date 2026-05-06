import { AnalysisResult, UserSettings } from '@/types';

const STORAGE_KEYS = {
  ANALYSES: 'nailmatch_analyses',
  SETTINGS: 'nailmatch_settings',
};

export function saveAnalysis(result: AnalysisResult): void {
  const existing = getAnalyses();
  const stored = [result, ...existing].slice(0, 20);
  localStorage.setItem(STORAGE_KEYS.ANALYSES, JSON.stringify(stored));
}

export function getAnalyses(): AnalysisResult[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.ANALYSES);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function deleteAnalysis(id: string): void {
  const existing = getAnalyses();
  const filtered = existing.filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEYS.ANALYSES, JSON.stringify(filtered));
}

export function getAnalysisById(id: string): AnalysisResult | undefined {
  return getAnalyses().find((a) => a.id === id);
}

export function saveSettings(settings: UserSettings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export function getSettings(): UserSettings {
  if (typeof window === 'undefined') {
    return { darkMode: false, notifications: true, language: 'fr' };
  }
  const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  if (!stored) {
    return { darkMode: false, notifications: true, language: 'fr' };
  }
  try {
    return JSON.parse(stored);
  } catch {
    return { darkMode: false, notifications: true, language: 'fr' };
  }
}

export function addSavedPolish(analysisId: string, polishId: string): void {
  const analysis = getAnalysisById(analysisId);
  if (!analysis) return;
  
  if (!analysis.savedPolishes.includes(polishId)) {
    analysis.savedPolishes.push(polishId);
    saveAnalysis(analysis);
  }
}

export function removeSavedPolish(analysisId: string, polishId: string): void {
  const analysis = getAnalysisById(analysisId);
  if (!analysis) return;
  
  analysis.savedPolishes = analysis.savedPolishes.filter((id) => id !== polishId);
  saveAnalysis(analysis);
}
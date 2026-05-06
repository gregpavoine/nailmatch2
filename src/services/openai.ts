import OpenAI from 'openai';
import { SkinAnalysis, NailShape, Undertone, Contrast } from '@/types';

const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const fallbackAnalysis: SkinAnalysis = {
  skinTone: 'Medium',
  undertone: 'warm',
  contrast: 'medium',
  nailShape: 'oval',
};

export async function analyzeImage(imageUrl: string): Promise<SkinAnalysis> {
  if (!openai) {
    console.log('OpenAI non configuré - utilisation analyse simulée');
    return simulateAnalysis();
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Analyse cette image de mains et fournis les informations suivantes:
              - Teinte de peau (très claire, claire, moyenne, mate, foncée)
              - Undertone (warm, cool, neutral)
              - Contraste (low, medium, high)
              - Forme des ongles (round, square, oval, coffin, stiletto, almond)
              
              Réponds uniquement en JSON: {"skinTone": "...", "undertone": "...", "contrast": "...", "nailShape": "..."}`.trim(),
            },
            {
              type: 'image_url',
              image_url: { url: imageUrl },
            },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return fallbackAnalysis;
    }

    const parsed = JSON.parse(content);
    return {
      skinTone: parsed.skinTone || 'Moyenne',
      undertone: (parsed.undertone as Undertone) || 'warm',
      contrast: (parsed.contrast as Contrast) || 'medium',
      nailShape: (parsed.nailShape as NailShape) || 'oval',
    };
  } catch (error) {
    console.error('Erreur analyse OpenAI:', error);
    return fallbackAnalysis;
  }
}

function simulateAnalysis(): SkinAnalysis {
  const skinTones = ['Très claire', 'Claire', 'Moyenne', 'Mate', 'Foncée'];
  const undertones: Undertone[] = ['warm', 'cool', 'neutral'];
  const contrasts: Contrast[] = ['low', 'medium', 'high'];
  const shapes: NailShape[] = ['round', 'square', 'oval', 'coffin', 'stiletto', 'almond'];

  return {
    skinTone: skinTones[Math.floor(Math.random() * skinTones.length)],
    undertone: undertones[Math.floor(Math.random() * undertones.length)],
    contrast: contrasts[Math.floor(Math.random() * contrasts.length)],
    nailShape: shapes[Math.floor(Math.random() * shapes.length)],
  };
}

export async function generatePolishDescription(
  polishName: string,
  skinAnalysis: SkinAnalysis
): Promise<string> {
  if (!openai) {
    return `Ce vernis "${polishName}" met en valeur votre ${skinAnalysis.undertone} undertone et complète votre contraste ${skinAnalysis.contrast}.`;
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: `Génère une courte description (2-3 phrases) de pourquoi ce vernis "${polishName}" convient aux caractéristiques suivantes:
          - Teinte: ${skinAnalysis.skinTone}
          - Undertone: ${skinAnalysis.undertone}
          - Contraste: ${skinAnalysis.contrast}
          - Forme ongle: ${skinAnalysis.nailShape}
          
          Format: réponse courte et élégante en français.`.trim(),
        },
      ],
      max_tokens: 200,
    });

    return response.choices[0]?.message?.content || 'Couleur recommandée pour votre carnation.';
  } catch (error) {
    console.error('Erreur description OpenAI:', error);
    return 'Couleur recommandée pour votre carnation.';
  }
}

export function isConfigured(): boolean {
  return !!openai;
}
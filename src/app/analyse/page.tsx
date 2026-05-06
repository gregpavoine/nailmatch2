'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight,
  Loader2,
  Palette,
  Eye,
  Heart,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/Card';
import { ImageUpload } from '@/components/ImageUpload';
import { analyzeImage } from '@/services/openai';
import { generateRecommendations } from '@/lib/utils';
import { SkinAnalysis, SeasonRecommendation } from '@/types';
import { saveAnalysis } from '@/services/storage';

export default function AnalysePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [result, setResult] = useState<{
    skinAnalysis: SkinAnalysis;
    recommendations: SeasonRecommendation[];
  } | null>(null);

  const handleImageUpload = (url: string) => {
    setImageUrl(url);
  };

  const handleAnalyze = async () => {
    if (!imageUrl) return;
    
    setIsLoading(true);
    
    try {
      const skinAnalysis = await analyzeImage(imageUrl);
      const recommendations = generateRecommendations({
        undertone: skinAnalysis.undertone,
        contrast: skinAnalysis.contrast,
      });

      const analysisResult = {
        id: Date.now().toString(),
        createdAt: new Date(),
        imageUrl,
        skinAnalysis,
        recommendations,
        savedPolishes: [],
      };

      saveAnalysis(analysisResult);
      setResult({ skinAnalysis, recommendations });
      setStep(2);
    } catch (error) {
      console.error('Erreur analyse:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSimulate = (polishId: string) => {
    setSelectedColor(polishId);
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-x-0 border-t-0">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">
              Nail<span className="text-gradient">Match</span> AI
            </span>
          </Link>
          
          <Link href="/historique" className="text-sm text-muted-foreground hover:text-foreground">
            Historique
          </Link>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h1 className="text-4xl font-bold mb-4">
                    Analyse vos mains
                  </h1>
                  <p className="text-muted-foreground text-lg">
                    Prenez une photo claire de vos deux mains, paumes vers le haut
                  </p>
                </div>

                <GlassCard>
                  <ImageUpload onImageUpload={handleImageUpload} />
                </GlassCard>

                {imageUrl && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-center"
                  >
                    <Button 
                      onClick={handleAnalyze}
                      isLoading={isLoading}
                      size="lg"
                      className="gap-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Analyse en cours...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Lancer l'analyse IA
                        </>
                      )}
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 2 && result && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <h1 className="text-4xl font-bold mb-4">
                    Vos результаты
                  </h1>
                  <div className="flex flex-wrap justify-center gap-3">
                    <span className="px-4 py-2 bg-primary/10 rounded-full text-primary">
                      Teinte: {result.skinAnalysis.skinTone}
                    </span>
                    <span className="px-4 py-2 bg-primary/10 rounded-full text-primary">
                      Undertone: {result.skinAnalysis.undertone}
                    </span>
                    <span className="px-4 py-2 bg-primary/10 rounded-full text-primary">
                      Contraste: {result.skinAnalysis.contrast}
                    </span>
                    <span className="px-4 py-2 bg-primary/10 rounded-full text-primary">
                      Forme: {result.skinAnalysis.nailShape}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {result.recommendations.map((rec, i) => (
                    <motion.div
                      key={rec.season}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <GlassCard>
                        <div className="flex items-start gap-4">
                          <div 
                            className="w-20 h-24 rounded-2xl nail-polish-preview flex-shrink-0"
                            style={{ 
                              backgroundColor: selectedColor === rec.polish.id 
                                ? rec.polish.hex 
                                : rec.polish.hex 
                            }}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xl font-semibold">{rec.polish.name}</span>
                              {selectedColor === rec.polish.id && (
                                <Check className="w-5 h-5 text-green-500" />
                              )}
                            </div>
                            <p className="text-sm text-primary mb-3">{rec.polish.brand}</p>
                            <p className="text-sm text-muted-foreground mb-4">{rec.reason}</p>
                            
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleSimulate(rec.polish.id)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Simulator
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                              >
                                <Heart className="w-4 h-4 mr-1" />
                                Sauver
                              </Button>
                            </div>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>

                <div className="flex justify-center gap-4">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Nouvelle analyse
                  </Button>
                  <Link href="/historique">
                    <Button>
                      voir l'historique
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Home, ChevronRight, Trash2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/Card';
import { getAnalyses, deleteAnalysis } from '@/services/storage';
import { AnalysisResult } from '@/types';

export default function HistoriquePage() {
  const [analyses, setAnalyses] = useState<AnalysisResult[]>([]);

  useEffect(() => {
    setAnalyses(getAnalyses());
  }, []);

  const handleDelete = (id: string) => {
    deleteAnalysis(id);
    setAnalyses(getAnalyses());
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
          
          <Link href="/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <Home className="w-4 h-4" />
            Accueil
          </Link>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Historique</span>
          </div>

          <h1 className="text-4xl font-bold mb-8">Historique des analyses</h1>

          {analyses.length === 0 ? (
            <GlassCard className="text-center py-20">
              <Sparkles className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg mb-6">
                Aucune analyse sauvegardée
              </p>
              <Link href="/analyse">
                <Button>Faire ma première analyse</Button>
              </Link>
            </GlassCard>
          ) : (
            <div className="space-y-4">
              {analyses.map((analysis, i) => (
                <motion.div
                  key={analysis.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <img 
                    src={analysis.imageUrl} 
                    alt="Analyse"
                    className="w-20 h-20 object-cover rounded-2xl"
                  />
                  <div className="flex-1">
                    <p className="font-medium">
                      {analysis.skinAnalysis.skinTone} - {analysis.skinAnalysis.undertone}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {formatDate(analysis.createdAt)}
                    </p>
                    <p className="text-sm text-primary mt-1">
                      {analysis.recommendations.length} recommandations
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(analysis.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
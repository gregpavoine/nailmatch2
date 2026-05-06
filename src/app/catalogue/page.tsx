'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Search, Filter, Home, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/Card';
import { PolishCard } from '@/components/polish/PolishCard';
import { allPolishes, getSeasonName, getSeasonEmoji } from '@/lib/utils';
import { Season, Undertone } from '@/types';

export default function CataloguePage() {
  const [selectedSeason, setSelectedSeason] = useState<Season | null>(null);
  const [selectedUndertone, setSelectedUndertone] = useState<Undertone | null>(null);
  const [search, setSearch] = useState('');

  const filteredPolishes = allPolishes.filter((polish) => {
    const matchSeason = !selectedSeason || polish.season === selectedSeason;
    const matchUndertone = !selectedUndertone || polish.undertone === selectedUndertone;
    const matchSearch = !search || 
      polish.name.toLowerCase().includes(search.toLowerCase()) ||
      polish.brand.toLowerCase().includes(search.toLowerCase());
    return matchSeason && matchUndertone && matchSearch;
  });

  const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
  const undertones: Undertone[] = ['warm', 'cool', 'neutral'];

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
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Catalogue</span>
          </div>

          <h1 className="text-4xl font-bold mb-8">Catalogue de vernis</h1>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Rechercher un vernis..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setSelectedSeason(null)}
              className={`
                px-4 py-2 rounded-full transition-colors
                ${!selectedSeason 
                  ? 'bg-primary text-white' 
                  : 'bg-muted text-muted-foreground hover:text-foreground'
                }
              `}
            >
              Tous
            </button>
            {seasons.map((season) => (
              <button
                key={season}
                onClick={() => setSelectedSeason(season)}
                className={`
                  px-4 py-2 rounded-full transition-colors
                  ${selectedSeason === season 
                    ? 'bg-primary text-white' 
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                {getSeasonEmoji(season)} {getSeasonName(season)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <span className="py-2 text-muted-foreground">Undertone:</span>
            {undertones.map((undertone) => (
              <button
                key={undertone}
                onClick={() => setSelectedUndertone(undertone)}
                className={`
                  px-4 py-2 rounded-full transition-colors capitalize
                  ${selectedUndertone === undertone 
                    ? 'bg-primary/20 text-primary' 
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                {undertone}
              </button>
            ))}
          </div>

          <p className="text-muted-foreground mb-4">
            {filteredPolishes.length} vernis affichés
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPolishes.map((polish, i) => (
              <motion.div
                key={polish.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
              >
                <PolishCard polish={polish} size="sm" />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
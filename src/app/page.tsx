'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Sparkles, 
  Camera, 
  Palette, 
  Heart, 
  ArrowRight,
  Star,
  Quote,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const features = [
  {
    icon: Camera,
    title: 'Photo IA',
    description: 'Prenez une photo de vos mains. Notre IA analyse votre carnation en quelques secondes.',
  },
  {
    icon: Sparkles,
    title: 'Analyse Intelli',
    description: 'Nous déterminons votre undertone, contraste optimal et forme des ongles automatiquement.',
  },
  {
    icon: Palette,
    title: 'Recommandations',
    description: 'Découvrez 4 couleurs personnalisées selon les saisons qui subliment votre beauté.',
  },
  {
    icon: Heart,
    title: 'Simulation',
    description: 'Visualisez virtuellement chaque couleur avant de choisir.',
  },
];

const testimonials = [
  {
    name: 'Sofia M.',
      text: 'Incroyable ! L\'IA a parfaitement identifié mon undertone warm. Les recommandations printanières sont exactement mon style!',
    rating: 5,
  },
  {
    name: 'Emma L.',
    text: 'Fini les erreurs de couleur ! Chaque suggestion me vas à ravir. Mon nail tech est impressionné.',
    rating: 5,
  },
  {
    name: 'Chloé D.',
    text: 'La simulation virtuelle est top pour voir le résultat avant d\'aller au salon.',
    rating: 5,
  },
];

export default function LandingPage() {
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
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Fonctionnalités
            </Link>
            <Link href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Témoignages
            </Link>
            <Link href="/catalogue">
              Catalogue
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/analyse">
              <Button size="sm">Analyser mes mains</Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              IA Premium pour Salons d'Onglerie
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Trouvez la couleur
              <br />
              <span className="text-gradient">parfaite</span> pour vos ongles
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              L'intelligence artificielle qui analyse votre carnation et recommande 
              les vernis idéaux selon les saisons. Premium, précis, personlnaslisé.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/analyse">
                <Button size="lg" className="gap-2">
                  <Camera className="w-5 h-5" />
                  Démarrer l'analyse
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/catalogue">
                <Button variant="outline" size="lg">
                  Voir le catalogue
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 relative"
          >
            <div className="glass-card rounded-[3rem] p-8 overflow-hidden">
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { season: 'Printemps', emoji: '🌸', colors: ['#E8B4B8', '#FF6F61', '#FFCBA4', '#F4C2C2'] },
                  { season: 'Été', emoji: '☀️', colors: ['#FF00FF', '#00BFFF', '#7FFFD4', '#FF7F50'] },
                  { season: 'Automne', emoji: '🍂', colors: ['#9B111E', '#CFB53B', '#C19A6B', '#8E4585'] },
                  { season: 'Hiver', emoji: '❄️', colors: ['#900020', '#000000', '#0F52BA', '#E5E4E2'] },
                ].map((item, i) => (
                  <motion.div
                    key={item.season}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex flex-col items-center gap-3 p-4"
                  >
                    <div className="flex gap-1">
                      {item.colors.map((color, j) => (
                        <div
                          key={j}
                          className="w-8 h-10 rounded-full transition-transform hover:scale-110"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">
                      {item.emoji} {item.season}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Comment ça fonctionne
            </h2>
            <p className="text-muted-foreground text-lg">
              En 4 étapes simples, trouvez votre couleur idéale
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-3xl p-6 text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Ce que dicen nos clientes
            </h2>
            <p className="text-muted-foreground text-lg">
              Des milliers de femmes font confiance à NailMatch AI
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-4">&ldquo;{testimonial.text}&rdquo;</p>
                <p className="font-semibold text-muted-foreground">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="font-semibold">
                Nail<span className="text-gradient">Match</span> AI
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                <Quote className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © 2024 NailMatch AI. Premium Beauty Technology.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
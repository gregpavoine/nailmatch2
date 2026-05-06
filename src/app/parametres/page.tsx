'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Home, 
  ChevronRight, 
  Moon, 
  Sun,
  Bell,
  BellOff,
  Globe,
  User,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/Card';
import { getSettings, saveSettings } from '@/services/storage';
import { UserSettings } from '@/types';

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    darkMode: false,
    notifications: true,
    language: 'fr',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const handleToggle = (key: keyof UserSettings) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    saveSettings(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const clearData = () => {
    localStorage.clear();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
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
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Paramètres</span>
          </div>

          <h1 className="text-4xl font-bold mb-8">Paramètres</h1>

          <GlassCard className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {settings.darkMode ? (
                  <Moon className="w-5 h-5 text-primary" />
                ) : (
                  <Sun className="w-5 h-5 text-primary" />
                )}
                <div>
                  <p className="font-medium">Mode sombre</p>
                  <p className="text-sm text-muted-foreground">
                    Activer le thème sombre
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('darkMode')}
                className={`
                  w-14 h-8 rounded-full transition-colors relative
                  ${settings.darkMode ? 'bg-primary' : 'bg-muted'}
                `}
              >
                <motion.div
                  animate={{ x: settings.darkMode ? 24 : 4 }}
                  className="w-6 h-6 bg-white rounded-full absolute top-1"
                />
              </button>
            </div>

            <div className="border-t border-border" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {settings.notifications ? (
                  <Bell className="w-5 h-5 text-primary" />
                ) : (
                  <BellOff className="w-5 h-5 text-muted-foreground" />
                )}
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Recevoir des notifications
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('notifications')}
                className={`
                  w-14 h-8 rounded-full transition-colors relative
                  ${settings.notifications ? 'bg-primary' : 'bg-muted'}
                `}
              >
                <motion.div
                  animate={{ x: settings.notifications ? 24 : 4 }}
                  className="w-6 h-6 bg-white rounded-full absolute top-1"
                />
              </button>
            </div>

            <div className="border-t border-border" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Langue</p>
                  <p className="text-sm text-muted-foreground">
                    Langue de l'interface
                  </p>
                </div>
              </div>
              <select
                value={settings.language}
                onChange={(e) => {
                  const updated = { ...settings, language: e.target.value };
                  setSettings(updated);
                  saveSettings(updated);
                }}
                className="px-3 py-2 rounded-xl border border-border bg-card text-foreground"
              >
                <option value="fr">Français</option>
                <option value="en">English</option>
              </select>
            </div>
          </GlassCard>

          <GlassCard className="mt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-destructive" />
                <div>
                  <p className="font-medium">Données locales</p>
                  <p className="text-sm text-muted-foreground">
                    Effacer toutes les données
                  </p>
                </div>
              </div>
              <Button variant="outline" onClick={clearData}>
                Effacer
              </Button>
            </div>
          </GlassCard>

          {saved && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-primary mt-4"
            >
              Paramètres sauvegardés
            </motion.p>
          )}
        </div>
      </main>
    </div>
  );
}
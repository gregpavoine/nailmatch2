'use client';

import { motion } from 'framer-motion';
import { Heart, Bookmark, ExternalLink } from 'lucide-react';
import { Polish } from '@/types';
import { useState } from 'react';

interface PolishCardProps {
  polish: Polish;
  onSave?: () => void;
  isSaved?: boolean;
  showActions?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PolishCard({ 
  polish, 
  onSave, 
  isSaved = false, 
  showActions = true,
  size = 'md'
}: PolishCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const sizes = {
    sm: { card: 'p-3', color: 'w-12 h-12', text: 'text-xs', brand: 'text-xs' },
    md: { card: 'p-4', color: 'w-16 h-16', text: 'sm', brand: 'text-xs' },
    lg: { card: 'p-6', color: 'w-20 h-20', text: 'text-base', brand: 'text-sm' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`
        glass-card rounded-3xl ${sizes[size].card}
        flex flex-col gap-3 relative overflow-hidden
      `}
    >
      <div className="flex items-start justify-between">
        <div 
          className={`
            ${sizes[size].color} rounded-2xl
            nail-polish-preview
            transition-transform duration-300
            ${isHovered ? 'scale-110' : ''}
          `}
          style={{ backgroundColor: polish.hex }}
        />
        
        {showActions && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); onSave?.(); }}
            className={`
              p-2 rounded-full transition-colors
              ${isSaved 
                ? 'bg-primary/20 text-primary' 
                : 'bg-muted text-muted-foreground hover:text-primary'
              }
            `}
          >
            <Heart 
              className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} 
            />
          </motion.button>
        )}
      </div>

      <div>
        <h3 className={`${sizes[size].text} font-semibold text-foreground`}>
          {polish.name}
        </h3>
        <p className={`${sizes[size].brand} text-muted-foreground`}>
          {polish.brand}
        </p>
      </div>

      <p className="text-xs text-muted-foreground line-clamp-2">
        {polish.description}
      </p>

      {showActions && (
        <div className="flex items-center gap-2 mt-2">
          <span className={`
            inline-flex items-center px-2 py-1 rounded-full text-xs
            bg-secondary text-secondary-foreground
          `}>
            {polish.finish}
          </span>
          <span className={`
            inline-flex items-center px-2 py-1 rounded-full text-xs
            bg-primary/10 text-primary
          `}>
            {polish.undertone}
          </span>
        </div>
      )}
    </motion.div>
  );
}

interface MiniPolishPreviewProps {
  colors: string[];
}

export function MiniPolishPreview({ colors }: MiniPolishPreviewProps) {
  return (
    <div className="flex gap-1">
      {colors.map((color, i) => (
        <div
          key={i}
          className="w-4 h-6 rounded-full"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}
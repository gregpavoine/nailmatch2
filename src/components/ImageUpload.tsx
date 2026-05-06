'use client';

import { motion } from 'framer-motion';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { useCallback, useState } from 'react';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
  isLoading?: boolean;
}

export function ImageUpload({ onImageUpload, isLoading }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Format non supporté. Utilisez JPEG, PNG ou WebP.');
      return;
    }

    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('Image trop volumineuse (max 10MB).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onImageUpload(result);
    };
    reader.onerror = () => {
      setError('Erreur lors du chargement de l\'image.');
    };
    reader.readAsDataURL(file);
  }, [onImageUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div className="w-full">
      {preview ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative"
        >
          <img 
            src={preview} 
            alt="Preview" 
            className="w-full h-64 object-cover rounded-3xl"
          />
          <button
            onClick={() => { setPreview(null); onImageUpload(''); }}
            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <ImageIcon className="w-5 h-5" />
          </button>
        </motion.div>
      ) : (
        <motion.label
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          htmlFor="image-upload"
          className={`
            flex flex-col items-center justify-center
            w-full h-64 border-2 border-dashed rounded-3xl
            cursor-pointer transition-all duration-300
            ${isDragging 
              ? 'border-primary bg-primary/10' 
              : 'border-border hover:border-primary/50 hover:bg-muted/30'
            }
          `}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            id="image-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            className="hidden"
            disabled={isLoading}
          />
          
          <div className="flex flex-col items-center gap-4">
            {isLoading ? (
              <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            ) : (
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
            )}
            <div className="text-center">
              <p className="text-lg font-medium text-foreground">
                Glissez votre photo ou cliquez pour sélectionner
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                JPEG, PNG ou WebP (max 10MB)
              </p>
            </div>
          </div>
        </motion.label>
      )}
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-destructive text-sm mt-2 text-center"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
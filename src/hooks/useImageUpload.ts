'use client';

import { useState, useCallback } from 'react';

interface UseImageUploadReturn {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
  uploadImage: (file: File) => Promise<string | null>;
  clearImage: () => void;
}

export function useImageUpload(): UseImageUploadReturn {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = useCallback(async (file: File): Promise<string | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        throw new Error('Format non supporté. Utilisez JPEG, PNG ou WebP.');
      }

      const maxSize = 10 * 1024 * 1024;
      if (file.size > maxSize) {
        throw new Error('Image trop volumineuse (max 10MB).');
      }

      const reader = new FileReader();
      
      return new Promise((resolve) => {
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setImageUrl(result);
          setIsLoading(false);
          resolve(result);
        };
        
        reader.onerror = () => {
          const err = 'Erreur lors du lecture de l\'image';
          setError(err);
          setIsLoading(false);
          resolve(null);
        };
        
        reader.readAsDataURL(file);
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
      setIsLoading(false);
      return null;
    }
  }, []);

  const clearImage = useCallback(() => {
    setImageUrl(null);
    setError(null);
  }, []);

  return { imageUrl, isLoading, error, uploadImage, clearImage };
}
'use client';

import { useState, useCallback, useRef } from 'react';
import { Upload, X, Image, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type UploadStatus = 'idle' | 'dragging' | 'uploading' | 'success' | 'error';

interface LogoUploadProps {
  value?: string | null;
  onChange: (file: File | null) => void;
  onRemove?: () => void;
  maxSizeMB?: number;
  acceptedTypes?: string[];
  className?: string;
}

export function LogoUpload({
  value,
  onChange,
  onRemove,
  maxSizeMB = 2,
  acceptedTypes = ['image/png', 'image/jpeg', 'image/svg+xml'],
  className,
}: LogoUploadProps) {
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [preview, setPreview] = useState<string | null>(value || null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File): boolean => {
    if (!acceptedTypes.includes(file.type)) {
      setError('Tipo de arquivo não suportado. Use PNG, JPG ou SVG.');
      return false;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Arquivo muito grande. Tamanho máximo: ${maxSizeMB}MB.`);
      return false;
    }
    setError(null);
    return true;
  }, [acceptedTypes, maxSizeMB]);

  const handleFile = useCallback((file: File | null) => {
    if (!file) {
      setPreview(null);
      onChange(null);
      return;
    }

    if (validateFile(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
        onChange(file);
      };
      reader.readAsDataURL(file);
    }
  }, [validateFile, onChange]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStatus('dragging');
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStatus('idle');
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStatus('idle');
    
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleFile(file);
    if (e.target) e.target.value = '';
  }, [handleFile]);

  const handleRemove = useCallback(() => {
    setPreview(null);
    onChange(null);
    onRemove?.();
  }, [onChange, onRemove]);

  const acceptedTypesString = acceptedTypes.join(',');

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer',
          status === 'dragging'
            ? 'border-primary-500 bg-primary-50'
            : error
            ? 'border-red-500 bg-red-50'
            : preview
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50',
          'focus-within:ring-2 focus-within:ring-primary-500/20'
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        aria-label="Área de upload do logo"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedTypesString}
          onChange={handleInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label="Selecionar arquivo de logo"
          disabled={status === 'uploading'}
        />

        {preview ? (
          <div className="relative max-w-xs mx-auto">
            <div className="relative aspect-[2/1] rounded-xl overflow-hidden bg-gray-100">
              {preview.startsWith('data:image/svg') ? (
                <div className="w-full h-full flex items-center justify-center p-4">
                  <img src={preview} alt="Preview do logo" className="max-w-full max-h-full object-contain" />
                </div>
              ) : (
                <img src={preview} alt="Preview do logo" className="w-full h-full object-cover" />
              )}
            </div>
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
              aria-label="Remover logo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : status === 'uploading' ? (
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
            <p className="text-sm text-gray-600">Enviando logo...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-primary-100 rounded-full text-primary-600">
              <Upload className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Arraste o logo aqui ou clique para selecionar</p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG ou SVG · Máx. {maxSizeMB}MB · Recomendado: 400x200px
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-1" role="alert">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </p>
      )}

      {preview && !error && (
        <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Logo carregado com sucesso
        </p>
      )}
    </div>
  );
}
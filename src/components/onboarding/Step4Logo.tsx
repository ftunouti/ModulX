'use client';

import { LogoUpload } from '@/components/ui';
import { SkipForward } from 'lucide-react';
import { Button } from '@/components/ui';

interface Step4LogoProps {
  logoFile: File | null;
  onLogoChange: (file: File | null) => void;
  onSkip: () => void;
}

export function Step4Logo({ logoFile, onLogoChange, onSkip }: Step4LogoProps) {
  return (
    <div className="space-y-6" role="group" aria-labelledby="step4-title">
      <LogoUpload
        value={logoFile ? URL.createObjectURL(logoFile) : null}
        onChange={onLogoChange}
        maxSizeMB={2}
        acceptedTypes={['image/png', 'image/jpeg', 'image/svg+xml']}
      />

      <div className="text-center">
        <Button
          variant="ghost"
          onClick={onSkip}
          className="text-gray-500 hover:text-gray-700"
        >
          <SkipForward className="w-4 h-4 mr-2" />
          Pular esta etapa
        </Button>
      </div>
    </div>
  );
}
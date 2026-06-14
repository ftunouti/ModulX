'use client';

import { Building2, Layers, Package, Grid, Check } from 'lucide-react';
import { Card } from '@/components/ui';
import { MODALITY_OPTIONS, type Modality } from '@/types/auth';

interface Step2ModalitiesProps {
  selectedModalities: Modality[];
  onToggleModality: (modality: Modality) => void;
}

const modalityIcons = {
  Building2,
  Layers,
  Package,
  Grid,
};

export function Step2Modalities({ selectedModalities, onToggleModality }: Step2ModalitiesProps) {
  return (
    <div className="space-y-4" role="group" aria-labelledby="step2-title">
      <p className="text-sm text-gray-600">
        Selecione todas as modalidades que sua empresa atua. Isso personaliza suas composições e padrões.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {MODALITY_OPTIONS.map((modality) => {
          const Icon = modalityIcons[modality.icon as keyof typeof modalityIcons];
          const isSelected = selectedModalities.includes(modality.value);
          
          return (
            <Card
              key={modality.value}
              selected={isSelected}
              hover
              onClick={() => onToggleModality(modality.value)}
              className="p-5"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                    isSelected
                      ? 'bg-primary-100 text-primary-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{modality.label}</h3>
                  <p className="text-sm text-gray-500 mt-1">{modality.description}</p>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      {selectedModalities.length === 0 && (
        <p className="text-sm text-red-600 flex items-center gap-1" role="alert">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Selecione pelo menos uma modalidade
        </p>
      )}
    </div>
  );
}
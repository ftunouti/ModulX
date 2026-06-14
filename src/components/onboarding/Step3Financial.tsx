'use client';

import { useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Select } from '@/components/ui';
import { Input } from '@/components/ui';
import { Info, AlertCircle } from 'lucide-react';
import { financialSchema, type FinancialFormData, TAX_REGIME_DEFAULTS } from '@/lib/validations';
import { formatCurrency } from '@/lib/utils';

interface Step3FinancialProps {
  register: any;
  errors: any;
  watch: any;
  setValue: any;
}

export function Step3Financial({ register, errors, watch, setValue }: Step3FinancialProps) {
  const taxRegime = watch('taxRegime') as 'simples' | 'presumido' | 'real' || 'simples';
  const defaultMargin = watch('defaultMargin') || 20;
  const defaultTax = watch('defaultTax') || TAX_REGIME_DEFAULTS[taxRegime].tax;
  const defaultBdi = watch('defaultBdi') || 0;

  useEffect(() => {
    if (!watch('defaultTax') || errors.defaultTax) {
      setValue('defaultTax', TAX_REGIME_DEFAULTS[taxRegime].tax, { shouldValidate: true });
    }
  }, [taxRegime, watch, setValue, errors.defaultTax]);

  const exampleCost = 100000;
  const saleValue = exampleCost * (1 + defaultMargin / 100);

  return (
    <div className="space-y-6" role="group" aria-labelledby="step3-title">
      <Select
        {...register('taxRegime')}
        label="Regime tributário *"
        placeholder="Selecione o regime"
        error={errors.taxRegime?.message}
        required
        options={Object.entries(TAX_REGIME_DEFAULTS).map(([key, value]) => ({
          value: key,
          label: value.label,
        }))}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1">
          Margem padrão (%)
          <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Slider
              {...register('defaultMargin', { valueAsNumber: true })}
              min={0}
              max={60}
              step={1}
              value={[defaultMargin]}
              onValueChange={([value]) => setValue('defaultMargin', value, { shouldValidate: true })}
              disabled={false}
              className="w-full"
            />
          </div>
          <span className="text-sm font-medium text-gray-900 w-12 text-right">{defaultMargin}%</span>
        </div>
        {errors.defaultMargin && (
          <p className="mt-1.5 text-sm text-red-600" role="alert">{errors.defaultMargin.message}</p>
        )}
        <p className="mt-2 text-sm text-gray-600">
          Para um custo de <strong>{formatCurrency(exampleCost)}</strong>, sua venda seria de <strong>{formatCurrency(saleValue)}</strong>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1">
          Imposto padrão sobre vendas (%)
          <span className="text-red-500" aria-hidden="true">*</span>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 p-0.5"
            aria-label="O que é imposto sobre vendas?"
          >
            <Info className="w-4 h-4" />
          </button>
        </label>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Slider
              {...register('defaultTax', { valueAsNumber: true })}
              min={0}
              max={20}
              step={0.01}
              value={[defaultTax]}
              onValueChange={([value]) => setValue('defaultTax', value, { shouldValidate: true })}
              className="w-full"
            />
          </div>
          <span className="text-sm font-medium text-gray-900 w-16 text-right">{defaultTax.toFixed(2)}%</span>
        </div>
        {errors.defaultTax && (
          <p className="mt-1.5 text-sm text-red-600" role="alert">{errors.defaultTax.message}</p>
        )}
        <p className="mt-2 text-sm text-gray-500">
          Padrão para {TAX_REGIME_DEFAULTS[taxRegime].label}: {TAX_REGIME_DEFAULTS[taxRegime].tax}%
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1">
          BDI padrão (%)
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 p-0.5"
            aria-label="O que é BDI?"
          >
            <Info className="w-4 h-4" />
          </button>
        </label>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Slider
              {...register('defaultBdi', { valueAsNumber: true })}
              min={0}
              max={50}
              step={1}
              value={[defaultBdi]}
              onValueChange={([value]) => setValue('defaultBdi', value, { shouldValidate: true })}
              className="w-full"
            />
          </div>
          <span className="text-sm font-medium text-gray-900 w-12 text-right">{defaultBdi}%</span>
        </div>
        {errors.defaultBdi && (
          <p className="mt-1.5 text-sm text-red-600" role="alert">{errors.defaultBdi.message}</p>
        )}
        <div className="mt-2 p-3 bg-blue-50 rounded-xl border border-blue-100">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              <strong>BDI (Benefícios e Despesas Indiretas):</strong> Percentual aplicado sobre o custo direto para cobrir despesas administrativas, tributos, seguros, garantias e lucro da empresa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
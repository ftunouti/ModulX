'use client';

import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeft, ChevronRight, Check, Loader2, Building2, Layers, Package, Grid, Image, Settings, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui';
import { ProgressBar } from '@/components/ui';
import { LogoUpload } from '@/components/ui';
import { Step1CompanyData } from '@/components/onboarding';
import { Step2Modalities } from '@/components/onboarding';
import { Step3Financial } from '@/components/onboarding';
import { Step4Logo } from '@/components/onboarding';
import { OnboardingSuccess } from '@/components/onboarding';
import { onboardingCompleteSchema, type OnboardingCompleteData, formatCNPJ, formatPhone, TAX_REGIME_DEFAULTS } from '@/lib/validations';
import { MODALITY_OPTIONS, type Modality } from '@/types/auth';
import { useAuth } from '@/hooks/useAuth';
import { useCompany } from '@/hooks/useCompany';
import { toast } from 'sonner';

const steps = [
  { id: 1, title: 'Dados da empresa', subtitle: 'Essas informações aparecerão nas suas propostas', icon: Building2 },
  { id: 2, title: 'Modalidades', subtitle: 'Qual é o foco do seu negócio?', icon: Layers },
  { id: 3, title: 'Configurações financeiras', subtitle: 'Configure seus padrões financeiros', icon: DollarSign },
  { id: 4, title: 'Logo da empresa', subtitle: 'Ele será exibido nas suas propostas em PDF', icon: Image },
];

export default function OnboardingPage() {
  const { user, signOut } = useAuth();
  const { createCompany, uploadLogo, loading: companyLoading } = useCompany();
  const [currentStep, setCurrentStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<OnboardingCompleteData>({
    resolver: zodResolver(onboardingCompleteSchema),
    defaultValues: {
      taxRegime: 'simples',
      defaultMargin: 20,
      defaultTax: 6,
      defaultBdi: 0,
      modalities: [],
    },
  });

  const watchedModalities = watch('modalities') as Modality[] || [];

  const handleToggleModality = useCallback((modality: Modality) => {
    const current = watchedModalities;
    if (current.includes(modality)) {
      setValue('modalities', current.filter((m) => m !== modality), { shouldValidate: true });
    } else {
      setValue('modalities', [...current, modality], { shouldValidate: true });
    }
  }, [watchedModalities, setValue]);

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleLogoChange = useCallback((file: File | null) => {
    setLogoFile(file);
  }, []);

  const handleSkipLogo = useCallback(() => {
    setLogoFile(null);
    nextStep();
  }, []);

  const onSubmit = async (data: OnboardingCompleteData) => {
    if (!user) {
      toast.error('Usuário não autenticado');
      return;
    }

    setSubmitting(true);
    try {
      // Create company
      const company = await createCompany({
        user_id: user.id,
        name: data.companyName,
        cnpj: data.cnpj ? data.cnpj.replace(/\D/g, '') : null,
        phone: data.phone ? data.phone.replace(/\D/g, '') : null,
        email: data.email,
        address: data.address,
        city: data.city,
        state: data.state,
        tax_regime: data.taxRegime,
        default_tax: data.defaultTax,
        default_margin: data.defaultMargin,
      });

      // Upload logo if provided
      if (logoFile) {
        await uploadLogo(company.id, logoFile);
      }

      setCompleted(true);
      reset();
    } catch (error) {
      // Error handled in hooks
    } finally {
      setSubmitting(false);
    }
  };

  const handleComplete = () => {
    // Redirect to dashboard - handled by auth state change
    window.location.href = '/dashboard';
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex justify-between items-center mb-8">
            <div className="w-10 h-10 bg-primary-700 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
          <OnboardingSuccess userName={user?.user_metadata?.name || 'Usuário'} onContinue={handleComplete} />
        </div>
      </div>
    );
  }

  const isLastStep = currentStep === 4;
  const isFirstStep = currentStep === 1;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl animate-in">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="w-10 h-10 bg-primary-700 rounded-xl flex items-center justify-center">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Etapa {currentStep} de 4</p>
            <p className="text-xs text-gray-400">{steps[currentStep - 1].title}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <ProgressBar
          totalSteps={4}
          currentStep={currentStep}
          stepLabels={steps.map((s) => s.title)}
          className="mb-8"
        />

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8">
            {/* Step Title */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <steps[currentStep - 1].icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{steps[currentStep - 1].title}</h2>
                  <p className="text-sm text-gray-500">{steps[currentStep - 1].subtitle}</p>
                </div>
              </div>
            </div>

            {/* Step Content */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              {currentStep === 1 && (
                <Step1CompanyData register={register} errors={errors} watch={watch} setValue={setValue} />
              )}
              {currentStep === 2 && (
                <Step2Modalities
                  selectedModalities={watchedModalities}
                  onToggleModality={handleToggleModality}
                />
              )}
              {currentStep === 3 && (
                <Step3Financial register={register} errors={errors} watch={watch} setValue={setValue} />
              )}
              {currentStep === 4 && (
                <Step4Logo
                  logoFile={logoFile}
                  onLogoChange={handleLogoChange}
                  onSkip={handleSkipLogo}
                />
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={prevStep}
                  disabled={isFirstStep}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>

                {isLastStep ? (
                  <Button
                    type="submit"
                    loading={submitting || companyLoading}
                    size="lg"
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                  >
                    Concluir configuração
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={nextStep}
                    size="lg"
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                    disabled={
                      (currentStep === 2 && watchedModalities.length === 0) ||
                      (currentStep === 1 && (errors.companyName || errors.email || errors.city || errors.state))
                    }
                  >
                    Continuar
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          © 2024 ModulX · Todos os direitos reservados
        </div>
      </div>
    </div>
  );
}
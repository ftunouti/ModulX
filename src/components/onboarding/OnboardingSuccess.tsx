'use client';

import { CheckCircle, ArrowRight, Users, Package, FileText } from 'lucide-react';
import { Button } from '@/components/ui';
import { Card } from '@/components/ui';

interface OnboardingSuccessProps {
  userName: string;
  onContinue: () => void;
}

export function OnboardingSuccess({ userName, onContinue }: OnboardingSuccessProps) {
  return (
    <div className="text-center animate-in" role="status" aria-live="polite">
      <div className="mx-auto mb-6">
        <svg className="w-20 h-20 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle className="stroke-green-500" cx="12" cy="12" r="10" strokeWidth="2" strokeDasharray="62.83" strokeDashoffset="0">
            <animate attributeName="strokeDashoffset" from="62.83" to="0" dur="0.8s" fill="freeze" />
          </circle>
          <path className="stroke-green-500" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M8 12l3 3 5-7" strokeDashoffset="0" strokeDasharray="20">
            <animate attributeName="strokeDashoffset" from="20" to="0" begin="0.6s" dur="0.4s" fill="freeze" />
          </path>
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">Tudo pronto, {userName}! 🎉</h1>
      <p className="text-gray-600 mb-8">Sua conta foi configurada com sucesso.</p>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <Card className="p-5 text-left hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Cadastrar clientes</h3>
          <p className="text-sm text-gray-500">Adicione seus primeiros clientes para começar a orçar</p>
        </Card>
        <Card className="p-5 text-left hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-3">
            <Package className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Criar composições</h3>
          <p className="text-sm text-gray-500">Monte sua biblioteca de composições por modalidade</p>
        </Card>
        <Card className="p-5 text-left hover:shadow-md transition-shadow">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
            <FileText className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Primeiro orçamento</h3>
          <p className="text-sm text-gray-500">Gere propostas profissionais em PDF em minutos</p>
        </Card>
      </div>

      <Button onClick={onContinue} size="lg" className="w-full sm:w-auto min-w-[280px]">
        Ir para o Dashboard
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
}
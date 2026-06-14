'use client';

import { useState } from 'react';
import { Building2, Package, Layers, FileText, Check } from 'lucide-react';
import { LoginForm } from '@/components/auth';
import { Button } from '@/components/ui';

const benefits = [
  { icon: FileText, text: 'Orçamentos paramétricos em minutos' },
  { icon: Package, text: 'Composições reutilizáveis por modalidade' },
  { icon: Layers, text: 'Propostas profissionais em PDF' },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-800 via-primary-700 to-secondary-700 p-12 flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 max-w-md text-center">
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">ModulX</h1>
          <p className="text-xl text-white/80 mb-12 max-w-lg mx-auto">
            O SaaS de orçamentos para construção industrializada que transforma semanas de trabalho em minutos.
          </p>
          <div className="space-y-4 text-left max-w-lg mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 text-white/90">
                <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg">{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm">
          © 2024 ModulX · Todos os direitos reservados
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 bg-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">ModulX</h1>
          </div>

          <div className="text-center mb-8 lg:hidden">
            <h2 className="text-2xl font-bold text-gray-900">Bem-vindo de volta</h2>
            <p className="text-gray-600 mt-1">Acesse sua conta para continuar</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
            <div className="hidden lg:block text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Bem-vindo de volta</h2>
              <p className="text-gray-600 mt-1">Acesse sua conta para continuar</p>
            </div>

            <LoginForm />

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">ou</span>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Não tem conta?{' '}
                  <a href="/cadastro" className="text-primary-600 hover:text-primary-700 font-medium underline">
                    Criar conta gratuita
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-8 text-center text-sm text-gray-400">
              © 2024 ModulX · Todos os direitos reservados
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
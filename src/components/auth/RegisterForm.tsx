'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Eye, EyeOff, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui';
import { Input } from '@/components/ui';
import { registerSchema, type RegisterFormData } from '@/lib/validations';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export function RegisterForm() {
  const { signUp, loading: authLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false },
  });

  const password = watch('password');

  const onSubmit = async (data: RegisterFormData) => {
    setSubmitting(true);
    try {
      await signUp(data.email, data.password, data.name);
    } catch (error) {
      // Error handled in useAuth
    } finally {
      setSubmitting(false);
    }
  };

  const isLoading = authLoading || submitting;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div>
        <Input
          {...register('name')}
          type="text"
          placeholder="Seu nome completo"
          label="Nome completo"
          error={errors.name?.message}
          required
          leftIcon={<User className="w-5 h-5" />}
          disabled={isLoading}
          autoComplete="name"
          autoFocus
        />
      </div>

      <div>
        <Input
          {...register('email')}
          type="email"
          placeholder="seu@email.com"
          label="E-mail corporativo"
          error={errors.email?.message}
          required
          leftIcon={<Mail className="w-5 h-5" />}
          disabled={isLoading}
          autoComplete="email"
        />
      </div>

      <div>
        <Input
          {...register('password')}
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          label="Senha"
          error={errors.password?.message}
          required
          leftIcon={<Lock className="w-5 h-5" />}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-gray-600"
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
          disabled={isLoading}
          autoComplete="new-password"
        />
        <p className="mt-1.5 text-xs text-gray-500">
          Mínimo 8 caracteres, com letra e número
        </p>
      </div>

      <div>
        <Input
          {...register('confirmPassword')}
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="••••••••"
          label="Confirmar senha"
          error={errors.confirmPassword?.message}
          required
          leftIcon={<Lock className="w-5 h-5" />}
          rightElement={
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="text-gray-400 hover:text-gray-600"
              aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
          disabled={isLoading}
          autoComplete="new-password"
        />
      </div>

      <div className="flex items-start gap-2">
        <input
          {...register('terms')}
          type="checkbox"
          id="terms"
          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          disabled={isLoading}
        />
        <label htmlFor="terms" className="text-sm text-gray-600">
          Aceito os{' '}
          <a href="/termos" className="text-primary-600 hover:underline">
            Termos de Uso
          </a>{' '}
          e{' '}
          <a href="/privacidade" className="text-primary-600 hover:underline">
            Política de Privacidade
          </a>
        </label>
      </div>

      {errors.terms && (
        <p className="text-sm text-red-600" role="alert">{errors.terms.message}</p>
      )}

      <Button type="submit" fullWidth loading={isLoading} size="lg">
        Criar conta gratuita
      </Button>

      <div className="text-center text-xs text-gray-400 mt-4">
        <p>Modo Demo: Qualquer dado válido criará uma conta de demonstração</p>
      </div>
    </form>
  );
}
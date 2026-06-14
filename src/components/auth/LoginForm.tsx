'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui';
import { Input } from '@/components/ui';
import { loginSchema, type LoginFormData } from '@/lib/validations';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export function LoginForm() {
  const { signIn, loading: authLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setSubmitting(true);
    try {
      await signIn(data.email, data.password);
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
        <label htmlFor="email" className="sr-only">
          E-mail
        </label>
        <Input
          {...register('email')}
          type="email"
          placeholder="seu@email.com"
          label="E-mail"
          error={errors.email?.message}
          required
          leftIcon={<Mail className="w-5 h-5" />}
          disabled={isLoading}
          autoComplete="email"
          autoFocus
        />
      </div>

      <div>
        <div className="flex justify-between mb-1.5">
          <label htmlFor="password" className="sr-only">
            Senha
          </label>
          <a
            href="/redefinir-senha"
            className="text-sm text-primary-600 hover:text-primary-700 underline"
          >
            Esqueci minha senha
          </a>
        </div>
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
          autoComplete="current-password"
        />
      </div>

      <Button type="submit" fullWidth loading={isLoading} size="lg">
        Entrar
      </Button>

      <div className="text-center text-xs text-gray-400 mt-4">
        <p>Modo Demo: Use qualquer e-mail e senha com 6+ caracteres</p>
      </div>
    </form>
  );
}
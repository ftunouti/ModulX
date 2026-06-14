import { useState, useEffect, useCallback } from 'react';
import type { Company, UserProfile } from '@/types/database';
import type { AuthState, SupabaseUser } from '@/types/auth';
import { toast } from 'sonner';

// Mock data for MVP
const MOCK_USER: SupabaseUser = {
  id: 'mock-user-1',
  email: 'demo@modulx.com',
  user_metadata: { name: 'Usuário Demo' },
};

const MOCK_PROFILE: UserProfile = {
  id: 'mock-profile-1',
  user_id: 'mock-user-1',
  company_id: 'mock-company-1',
  name: 'Usuário Demo',
  role: 'admin',
  active: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const MOCK_COMPANY: Company = {
  id: 'mock-company-1',
  name: 'ModulX Demo',
  cnpj: '12.345.678/0001-90',
  logo_url: null,
  phone: '(11) 99999-9999',
  email: 'contato@modulxdemo.com.br',
  address: 'Rua das Flores, 123',
  city: 'São Paulo',
  state: 'SP',
  tax_regime: 'simples',
  default_tax: 6,
  default_margin: 20,
  plan: 'trial',
  active: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const STORAGE_KEY = 'modulx_mvp_auth';

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    userProfile: null,
    company: null,
    loading: true,
    initialized: false,
  });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setState({
            user: parsed.user || MOCK_USER,
            userProfile: parsed.profile || MOCK_PROFILE,
            company: parsed.company || MOCK_COMPANY,
            loading: false,
            initialized: true,
          });
        } catch {
          // If parse fails, start fresh
          setState({
            user: null,
            userProfile: null,
            company: null,
            loading: false,
            initialized: true,
          });
        }
      } else {
        setState({
          user: null,
          userProfile: null,
          company: null,
          loading: false,
          initialized: true,
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setState(prev => ({ ...prev, loading: true }));
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Accept any email/password for MVP
    if (email && password.length >= 6) {
      const authData = {
        user: { ...MOCK_USER, email },
        profile: { ...MOCK_PROFILE, name: email.split('@')[0] },
        company: MOCK_COMPANY,
      };
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
      
      setState({
        user: authData.user,
        userProfile: authData.profile,
        company: authData.company,
        loading: false,
        initialized: true,
      });
      
      toast.success('Login realizado com sucesso!');
      return { data: { user: authData.user } };
    }
    
    setState(prev => ({ ...prev, loading: false }));
    const error = { message: 'E-mail ou senha incorretos' };
    toast.error(error.message);
    throw error;
  }, []);

  const signUp = useCallback(async (email: string, password: string, name: string) => {
    setState(prev => ({ ...prev, loading: true }));
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (email && password.length >= 8 && name.length >= 3) {
      const authData = {
        user: { ...MOCK_USER, email, user_metadata: { name } },
        profile: { ...MOCK_PROFILE, name },
        company: null, // Will go to onboarding
      };
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
      
      setState({
        user: authData.user,
        userProfile: authData.profile,
        company: null,
        loading: false,
        initialized: true,
      });
      
      toast.success('Conta criada! Complete seu cadastro.');
      return { data: { user: authData.user } };
    }
    
    setState(prev => ({ ...prev, loading: false }));
    const error = { message: 'Dados inválidos. Verifique os campos.' };
    toast.error(error.message);
    throw error;
  }, []);

  const signOut = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true }));
    await new Promise(resolve => setTimeout(resolve, 300));
    localStorage.removeItem(STORAGE_KEY);
    setState({
      user: null,
      userProfile: null,
      company: null,
      loading: false,
      initialized: true,
    });
    toast.success('Você saiu do sistema.');
  }, []);

  const updateCompany = useCallback(async (company: Company) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      parsed.company = company;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      setState(prev => ({ ...prev, company }));
    }
  }, []);

  return {
    ...state,
    signIn,
    signUp,
    signOut,
    updateCompany,
    isAuthenticated: !!state.user,
    hasCompany: !!state.company,
    isAdmin: state.userProfile?.role === 'admin',
  };
}
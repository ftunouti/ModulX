import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Company, UserProfile } from '@/types/database';
import type { AuthState, SupabaseUser } from '@/types/auth';
import { toast } from 'sonner';

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    userProfile: null,
    company: null,
    loading: true,
    initialized: false,
  });

  const fetchUserProfile = useCallback(async (userId: string) => {
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .eq('active', true)
        .single();

      if (error) throw error;
      return profile as UserProfile;
    } catch (error) {
      console.error('Erro ao buscar perfil do usuário:', error);
      return null;
    }
  }, []);

  const fetchCompany = useCallback(async (companyId: string) => {
    try {
      const { data: company, error } = await supabase
        .from('companies')
        .select('*')
        .eq('id', companyId)
        .eq('active', true)
        .single();

      if (error) throw error;
      return company as Company;
    } catch (error) {
      console.error('Erro ao buscar empresa:', error);
      return null;
    }
  }, []);

  const loadUserData = useCallback(async (user: SupabaseUser) => {
    const profile = await fetchUserProfile(user.id);
    if (!profile) {
      setState({
        user,
        userProfile: null,
        company: null,
        loading: false,
        initialized: true,
      });
      return;
    }

    const company = await fetchCompany(profile.company_id);
    setState({
      user,
      userProfile: profile,
      company,
      loading: false,
      initialized: true,
    });
  }, [fetchUserProfile, fetchCompany]);

  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user && mounted) {
        await loadUserData(session.user as SupabaseUser);
      } else if (mounted) {
        setState(prev => ({ ...prev, loading: false, initialized: true }));
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;

        if (event === 'SIGNED_IN' && session?.user) {
          await loadUserData(session.user as SupabaseUser);
        } else if (event === 'SIGNED_OUT') {
          setState({
            user: null,
            userProfile: null,
            company: null,
            loading: false,
            initialized: true,
          });
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          await loadUserData(session.user as SupabaseUser);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadUserData]);

  const signIn = useCallback(async (email: string, password: string) => {
    setState(prev => ({ ...prev, loading: true }));
    
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (error) {
      setState(prev => ({ ...prev, loading: false }));
      const message = error.message.includes('Invalid login credentials')
        ? 'E-mail ou senha incorretos'
        : 'Erro ao fazer login. Tente novamente.';
      toast.error(message);
      throw error;
    }
    
    return data;
  }, []);

  const signUp = useCallback(async (email: string, password: string, name: string) => {
    setState(prev => ({ ...prev, loading: true }));
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    
    if (error) {
      setState(prev => ({ ...prev, loading: false }));
      const message = error.message.includes('User already registered')
        ? 'Este e-mail já está cadastrado'
        : 'Erro ao criar conta. Tente novamente.';
      toast.error(message);
      throw error;
    }
    
    return data;
  }, []);

  const signOut = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true }));
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      setState(prev => ({ ...prev, loading: false }));
      toast.error('Erro ao sair. Tente novamente.');
      throw error;
    }
  }, []);

  return {
    ...state,
    signIn,
    signUp,
    signOut,
    isAuthenticated: !!state.user,
    hasCompany: !!state.company,
    isAdmin: state.userProfile?.role === 'admin',
  };
}
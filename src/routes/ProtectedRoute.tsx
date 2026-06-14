'use client';

import { useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { Loader2, Building2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export function ProtectedRoute() {
  const { user, company, loading, initialized } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && initialized) {
      if (!user) {
        navigate('/login', { state: { from: location }, replace: true });
      } else if (!company) {
        navigate('/onboarding', { replace: true });
      }
    }
  }, [user, company, loading, initialized, navigate, location]);

  if (loading || !initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  if (!company) {
    return null; // Will redirect
  }

  return <Outlet />;
}

export function PublicRoute() {
  const { user, company, loading, initialized } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && initialized) {
      if (user && company) {
        navigate('/dashboard', { replace: true });
      } else if (user && !company && location.pathname === '/login') {
        navigate('/onboarding', { replace: true });
      }
    }
  }, [user, company, loading, initialized, navigate, location]);

  if (loading || !initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
import { useState, useCallback } from 'react';
import type { Company } from '@/types/database';
import { toast } from 'sonner';

const STORAGE_KEY = 'modulx_mvp_auth';

export function useCompany() {
  const [loading, setLoading] = useState(false);

  const createCompany = useCallback(async (data: Partial<Company> & { user_id: string }) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newCompany: Company = {
        id: `company-${Date.now()}`,
        name: data.name,
        cnpj: data.cnpj || null,
        logo_url: null,
        phone: data.phone || null,
        email: data.email,
        address: data.address || null,
        city: data.city,
        state: data.state,
        tax_regime: data.tax_regime || 'simples',
        default_tax: data.default_tax || 6,
        default_margin: data.default_margin || 20,
        plan: 'trial',
        active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.company = newCompany;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }

      toast.success('Empresa criada com sucesso!');
      return newCompany;
    } catch (error) {
      console.error('Erro ao criar empresa:', error);
      toast.error('Erro ao criar empresa. Tente novamente.');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCompany = useCallback(async (companyId: string, data: Partial<Company>) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const updatedCompany = { ...parsed.company, ...data, updated_at: new Date().toISOString() };
        parsed.company = updatedCompany;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        toast.success('Empresa atualizada com sucesso!');
        return updatedCompany;
      }
      throw new Error('Empresa não encontrada');
    } catch (error) {
      console.error('Erro ao atualizar empresa:', error);
      toast.error('Erro ao atualizar empresa. Tente novamente.');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadLogo = useCallback(async (companyId: string, file: File) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create a mock URL for the logo
      const mockUrl = URL.createObjectURL(file);
      
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.company = { ...parsed.company, logo_url: mockUrl };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }

      toast.success('Logo atualizado com sucesso!');
      return { ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}').company, logo_url: mockUrl };
    } catch (error) {
      console.error('Erro ao fazer upload do logo:', error);
      toast.error('Erro ao fazer upload do logo. Tente novamente.');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteLogo = useCallback(async (companyId: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.company = { ...parsed.company, logo_url: null };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }

      toast.success('Logo removido com sucesso!');
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}').company;
    } catch (error) {
      console.error('Erro ao remover logo:', error);
      toast.error('Erro ao remover logo. Tente novamente.');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    createCompany,
    updateCompany,
    uploadLogo,
    deleteLogo,
  };
}
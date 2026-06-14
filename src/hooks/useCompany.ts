import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Company } from '@/types/database';
import { toast } from 'sonner';

export function useCompany() {
  const [loading, setLoading] = useState(false);

  const createCompany = useCallback(async (data: Partial<Company> & { user_id: string }) => {
    setLoading(true);
    try {
      const { data: company, error } = await supabase
        .from('companies')
        .insert({
          name: data.name,
          cnpj: data.cnpj || null,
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
        })
        .select()
        .single();

      if (error) throw error;

      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          user_id: data.user_id,
          company_id: company.id,
          name: data.name || 'Usuário',
          role: 'admin',
          active: true,
        });

      if (profileError) throw profileError;

      toast.success('Empresa criada com sucesso!');
      return company;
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
      const { data: company, error } = await supabase
        .from('companies')
        .update(data)
        .eq('id', companyId)
        .select()
        .single();

      if (error) throw error;
      toast.success('Empresa atualizada com sucesso!');
      return company;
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
      const fileExt = file.name.split('.').pop();
      const fileName = `${companyId}/logo.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('company-logos')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('company-logos')
        .getPublicUrl(fileName);

      const { data: company, error: updateError } = await supabase
        .from('companies')
        .update({ logo_url: publicUrl })
        .eq('id', companyId)
        .select()
        .single();

      if (updateError) throw updateError;

      toast.success('Logo atualizado com sucesso!');
      return company;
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
      const fileName = `${companyId}/logo`;

      await supabase.storage.from('company-logos').remove([fileName]);

      const { data: company, error } = await supabase
        .from('companies')
        .update({ logo_url: null })
        .eq('id', companyId)
        .select()
        .single();

      if (error) throw error;
      toast.success('Logo removido com sucesso!');
      return company;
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
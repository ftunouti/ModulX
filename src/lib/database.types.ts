export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string;
          name: string;
          cnpj: string | null;
          logo_url: string | null;
          phone: string | null;
          email: string | null;
          address: string | null;
          city: string | null;
          state: string | null;
          tax_regime: 'simples' | 'presumido' | 'real';
          default_tax: number;
          default_margin: number;
          plan: string;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          cnpj?: string | null;
          logo_url?: string | null;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          tax_regime: 'simples' | 'presumido' | 'real';
          default_tax: number;
          default_margin: number;
          plan?: string;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          cnpj?: string | null;
          logo_url?: string | null;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          tax_regime?: 'simples' | 'presumido' | 'real';
          default_tax?: number;
          default_margin?: number;
          plan?: string;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_profiles: {
        Row: {
          id: string;
          user_id: string;
          company_id: string;
          name: string;
          role: 'admin' | 'orcamentista' | 'comercial' | 'gestor' | 'leitura';
          phone: string | null;
          avatar_url: string | null;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          company_id: string;
          name: string;
          role: 'admin' | 'orcamentista' | 'comercial' | 'gestor' | 'leitura';
          phone?: string | null;
          avatar_url?: string | null;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          company_id?: string;
          name?: string;
          role?: 'admin' | 'orcamentista' | 'comercial' | 'gestor' | 'leitura';
          phone?: string | null;
          avatar_url?: string | null;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      tax_regime: 'simples' | 'presumido' | 'real';
      user_role: 'admin' | 'orcamentista' | 'comercial' | 'gestor' | 'leitura';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
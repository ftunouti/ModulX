import { Company, UserProfile } from './database';

// Use a generic User type since we can't import from @supabase/supabase-js
export interface SupabaseUser {
  id: string;
  email?: string | null;
  user_metadata?: {
    name?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface AuthState {
  user: SupabaseUser | null;
  userProfile: UserProfile | null;
  company: Company | null;
  loading: boolean;
  initialized: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export interface OnboardingData {
  companyName: string;
  cnpj: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  address: string;
  modalities: Modality[];
  taxRegime: TaxRegime;
  defaultMargin: number;
  defaultTax: number;
  defaultBdi: number;
  logoFile?: File | null;
}

export type Modality = 'metalica' | 'steel_frame' | 'pre_moldado' | 'misto';
export type TaxRegime = 'simples' | 'presumido' | 'real';

export interface AuthError {
  message: string;
  code?: string;
}

export const TAX_REGIME_DEFAULTS: Record<TaxRegime, { tax: number; label: string }> = {
  simples: { tax: 6, label: 'Simples Nacional' },
  presumido: { tax: 11.33, label: 'Lucro Presumido' },
  real: { tax: 13.25, label: 'Lucro Real' },
};

export const BRAZILIAN_STATES = [
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
] as const;

export const MODALITY_OPTIONS = [
  {
    value: 'metalica' as Modality,
    label: 'Estrutura Metálica',
    description: 'Galpões, mezaninos, coberturas metálicas, pavilhões industriais',
    icon: 'Building2',
  },
  {
    value: 'steel_frame' as Modality,
    label: 'Steel Frame',
    description: 'Construção a seco, residencial e comercial com perfis de aço',
    icon: 'Layers',
  },
  {
    value: 'pre_moldado' as Modality,
    label: 'Pré-moldados',
    description: 'Pilares, vigas, painéis, lajes alveolares e estruturas pré-fabricadas',
    icon: 'Package',
  },
  {
    value: 'misto' as Modality,
    label: 'Todos / Misto',
    description: 'Trabalho com múltiplas modalidades de construção industrializada',
    icon: 'Grid',
  },
] as const;
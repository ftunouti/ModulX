export interface Company {
  id: string;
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
  plan: string;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  company_id: string;
  name: string;
  role: 'admin' | 'orcamentista' | 'comercial' | 'gestor' | 'leitura';
  phone?: string | null;
  avatar_url?: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  company_id: string;
  name: string;
  document?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  contact_person?: string | null;
  notes?: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  company_id: string;
  client_id: string;
  name: string;
  description?: string | null;
  status: 'rascunho' | 'em_andamento' | 'aprovado' | 'rejeitado' | 'concluido';
  total_value: number;
  margin: number;
  tax_rate: number;
  bdi: number;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Composition {
  id: string;
  company_id: string;
  name: string;
  description?: string | null;
  modality: 'metalica' | 'steel_frame' | 'pre_moldado' | 'misto';
  unit: string;
  base_cost: number;
  items: CompositionItem[];
  active: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface CompositionItem {
  id: string;
  composition_id: string;
  type: 'insumo' | 'composicao' | 'mao_obra' | 'equipamento';
  reference_id: string;
  quantity: number;
  unit_cost: number;
  total_cost: number;
  created_at: string;
}

export interface Insumo {
  id: string;
  company_id: string;
  code: string;
  name: string;
  description?: string | null;
  unit: string;
  unit_cost: number;
  category: string;
  supplier?: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Budget {
  id: string;
  company_id: string;
  project_id: string;
  number: string;
  version: number;
  status: 'rascunho' | 'enviado' | 'aprovado' | 'rejeitado' | 'vencido';
  total_value: number;
  margin: number;
  tax_rate: number;
  bdi: number;
  valid_until?: string | null;
  notes?: string | null;
  pdf_url?: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface BudgetItem {
  id: string;
  budget_id: string;
  type: 'composicao' | 'insumo' | 'servico';
  reference_id: string;
  name: string;
  description?: string | null;
  unit: string;
  quantity: number;
  unit_cost: number;
  total_cost: number;
  margin: number;
  sort_order: number;
  created_at: string;
}

export type TaxRegime = 'simples' | 'presumido' | 'real';
export type UserRole = 'admin' | 'orcamentista' | 'comercial' | 'gestor' | 'leitura';
export type ProjectStatus = 'rascunho' | 'em_andamento' | 'aprovado' | 'rejeitado' | 'concluido';
export type BudgetStatus = 'rascunho' | 'enviado' | 'aprovado' | 'rejeitado' | 'vencido';
export type Modality = 'metalica' | 'steel_frame' | 'pre_moldado' | 'misto';
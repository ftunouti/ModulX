import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
    email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
    password: z
      .string()
      .min(8, 'Senha deve ter pelo menos 8 caracteres')
      .regex(/[A-Za-z]/, 'Senha deve conter pelo menos uma letra')
      .regex(/[0-9]/, 'Senha deve conter pelo menos um número'),
    confirmPassword: z.string(),
    terms: z.boolean().refine((val) => val === true, 'Você deve aceitar os termos'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não conferem',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

export const companyDataSchema = z.object({
  companyName: z.string().min(2, 'Nome da empresa é obrigatório'),
  cnpj: z.string().optional().refine(
    (val) => !val || /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(val),
    'CNPJ inválido (use o formato XX.XXX.XXX/XXXX-XX)'
  ),
  phone: z.string().optional().refine(
    (val) => !val || /^\(\d{2}\)\s\d{5}-\d{4}$/.test(val),
    'Telefone inválido (use o formato (XX) XXXXX-XXXX)'
  ),
  email: z.string().min(1, 'E-mail comercial é obrigatório').email('E-mail inválido'),
  city: z.string().min(1, 'Cidade é obrigatória'),
  state: z.string().min(1, 'Estado é obrigatório'),
  address: z.string().optional(),
});

export type CompanyDataFormData = z.infer<typeof companyDataSchema>;

export const modalitySchema = z.object({
  modalities: z
    .array(z.enum(['metalica', 'steel_frame', 'pre_moldado', 'misto'] as const))
    .min(1, 'Selecione pelo menos uma modalidade'),
});

export type ModalityFormData = z.infer<typeof modalitySchema>;

export const financialSchema = z.object({
  taxRegime: z.enum(['simples', 'presumido', 'real'] as const),
  defaultMargin: z.number().min(0, 'Margem deve ser positiva').max(60, 'Margem máxima é 60%'),
  defaultTax: z.number().min(0, 'Imposto deve ser positivo').max(20, 'Imposto máximo é 20%'),
  defaultBdi: z.number().min(0, 'BDI deve ser positivo').max(50, 'BDI máximo é 50%'),
});

export type FinancialFormData = z.infer<typeof financialSchema>;

export const onboardingCompleteSchema = z.object({
  companyName: z.string().min(2, 'Nome da empresa é obrigatório'),
  cnpj: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().min(1, 'E-mail comercial é obrigatório').email('E-mail inválido'),
  city: z.string().min(1, 'Cidade é obrigatória'),
  state: z.string().min(1, 'Estado é obrigatório'),
  address: z.string().optional(),
  modalities: z
    .array(z.enum(['metalica', 'steel_frame', 'pre_moldado', 'misto'] as const))
    .min(1, 'Selecione pelo menos uma modalidade'),
  taxRegime: z.enum(['simples', 'presumido', 'real'] as const),
  defaultMargin: z.number().min(0).max(60),
  defaultTax: z.number().min(0).max(20),
  defaultBdi: z.number().min(0).max(50),
});

export type OnboardingCompleteData = z.infer<typeof onboardingCompleteSchema>;

export const formatCNPJ = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 2) return numbers;
  if (numbers.length <= 5) return `${numbers.slice(0, 2)}.${numbers.slice(2)}`;
  if (numbers.length <= 8) return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5)}`;
  if (numbers.length <= 12) return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5, 8)}/${numbers.slice(8)}`;
  return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5, 8)}/${numbers.slice(8, 12)}-${numbers.slice(12, 14)}`;
};

export const formatPhone = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 2) return `(${numbers}`;
  if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
};

export const unformatCNPJ = (value: string): string => value.replace(/\D/g, '');
export const unformatPhone = (value: string): string => value.replace(/\D/g, '');

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('pt-BR').format(value);
};

// Exported constants for use in components
export const TAX_REGIME_DEFAULTS: Record<'simples' | 'presumido' | 'real', { tax: number; label: string }> = {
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
    value: 'metalica' as const,
    label: 'Estrutura Metálica',
    description: 'Galpões, mezaninos, coberturas metálicas, pavilhões industriais',
    icon: 'Building2',
  },
  {
    value: 'steel_frame' as const,
    label: 'Steel Frame',
    description: 'Construção a seco, residencial e comercial com perfis de aço',
    icon: 'Layers',
  },
  {
    value: 'pre_moldado' as const,
    label: 'Pré-moldados',
    description: 'Pilares, vigas, painéis, lajes alveolares e estruturas pré-fabricadas',
    icon: 'Package',
  },
  {
    value: 'misto' as const,
    label: 'Todos / Misto',
    description: 'Trabalho com múltiplas modalidades de construção industrializada',
    icon: 'Grid',
  },
] as const;
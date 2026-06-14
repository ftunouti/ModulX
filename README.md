# ModulX - SaaS de Orçamentos para Construção Industrializada

Sistema completo de orçamentos paramétricos para empresas de construção industrializada (estruturas metálicas, steel frame, pré-moldados).

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** - Build tool ultra-rápido
- **Tailwind CSS** - Estilização utilitária
- **React Router DOM v6** - Roteamento
- **React Hook Form** + **Zod** - Formulários e validação
- **Supabase** - Backend (Auth, Database, Storage)
- **Lucide React** - Ícones
- **Sonner** - Notificações toast
- **TanStack Query** - Gerenciamento de estado servidor

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/           # Componentes base (Button, Input, Card, etc.)
│   ├── layout/       # Sidebar, Topbar, PageWrapper
│   ├── auth/         # Formulários de login/cadastro
│   └── onboarding/   # Steps do wizard
├── features/         # Features organizadas por domínio
├── hooks/            # Custom hooks (useAuth, useCompany)
├── lib/              # Utilitários e configurações
│   ├── supabase.ts   # Cliente Supabase
│   ├── validations.ts # Schemas Zod
│   └── utils.ts      # Helpers
├── pages/            # Páginas da aplicação
├── routes/           # Configuração de rotas
├── types/            # TypeScript types
└── styles/           # Estilos globais
```

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Copie `.env.example` para `.env` e preencha:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key-aqui
VITE_OPENROUTER_API_KEY=sua-chave-openrouter
```

### 2. Configuração do Supabase

Execute as migrações SQL no painel do Supabase:

```sql
-- Tabela de empresas
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  cnpj TEXT,
  logo_url TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  tax_regime TEXT CHECK (tax_regime IN ('simples', 'presumido', 'real')) DEFAULT 'simples',
  default_tax DECIMAL(5,2) DEFAULT 6,
  default_margin DECIMAL(5,2) DEFAULT 20,
  plan TEXT DEFAULT 'trial',
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de perfis de usuário
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT CHECK (role IN ('admin', 'orcamentista', 'comercial', 'gestor', 'leitura')) DEFAULT 'orcamentista',
  phone TEXT,
  avatar_url TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso
CREATE POLICY "Users can view own company" ON companies
  FOR SELECT USING (id IN (SELECT company_id FROM user_profiles WHERE user_id = auth.uid()));

CREATE POLICY "Admins can update company" ON companies
  FOR UPDATE USING (id IN (SELECT company_id FROM user_profiles WHERE user_id = auth.uid() AND role = 'admin'));

CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can manage profiles" ON user_profiles
  FOR ALL USING (company_id IN (SELECT company_id FROM user_profiles WHERE user_id = auth.uid() AND role = 'admin'));

-- Bucket para logos
INSERT INTO storage.buckets (id, name, public) VALUES ('company-logos', 'company-logos', true);

CREATE POLICY "Public logos" ON storage.objects
  FOR SELECT USING (bucket_id = 'company-logos');

CREATE POLICY "Admins can upload logos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'company-logos' AND auth.uid() IN (
    SELECT user_id FROM user_profiles WHERE company_id = (storage.foldername(name))[1]::uuid AND role = 'admin'
  ));
```

### 3. Instalação e Execução

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🎨 Identidade Visual

### Cores
- **Primary**: `#1E40AF` (Azul profissional)
- **Secondary**: `#0F766E` (Verde petróleo)
- **Success**: `#16A34A`
- **Warning**: `#D97706`
- **Danger**: `#DC2626`
- **Background**: `#F9FAFB`

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Border-radius padrão**: `rounded-xl` (12px)

## 📱 Páginas Implementadas

1. **Login** (`/login`) - Split layout com painel visual + formulário
2. **Cadastro** (`/cadastro`) - Mesmo layout do login
3. **Onboarding** (`/onboarding`) - Wizard de 4 etapas:
   - Dados da empresa
   - Modalidades de atuação
   - Configurações financeiras
   - Upload de logo
4. **Dashboard** (`/dashboard`) - Layout com sidebar + placeholder

## 🔐 Autenticação

- Login com e-mail/senha via Supabase Auth
- Registro com validação forte de senha
- Sessão persistente com refresh automático
- Redirecionamento inteligente baseado no estado:
  - Não logado → `/login`
  - Logado sem empresa → `/onboarding`
  - Logado com empresa → `/dashboard`

## 📦 Deploy na Vercel

1. Conecte o repositório na Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

```bash
# Build command
npm run build

# Output directory
dist
```

## 🛠️ Scripts Disponíveis

```bash
npm run dev       # Servidor de desenvolvimento
npm run build     # Build de produção
npm run preview   # Preview do build
npm run lint      # ESLint
```

## 📝 Licença

Proprietário - ModulX 2024
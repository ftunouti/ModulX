'use client';

import { useState } from 'react';
import { LayoutDashboard, FileText, Users, Building, Package, Layers, BarChart2, Settings, LogOut, Plus, Building2, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { PageWrapper } from '@/components/layout';
import { Button } from '@/components/ui';
import { Card, CardContent } from '@/components/ui';
import { Badge } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '#', icon: LayoutDashboard, active: true },
  { name: 'Orçamentos', href: '#', icon: FileText },
  { name: 'Clientes', href: '#', icon: Users },
  { name: 'Obras', href: '#', icon: Building },
  { name: 'Insumos', href: '#', icon: Package },
  { name: 'Composições', href: '#', icon: Layers },
  { name: 'Relatórios', href: '#', icon: BarChart2 },
];

const stats = [
  { name: 'Total de Orçamentos', value: '0', icon: FileText, color: 'blue' },
  { name: 'Valor Orçado', value: formatCurrency(0), icon: TrendingUp, color: 'green' },
  { name: 'Taxa de Conversão', value: '0%', icon: Clock, color: 'purple' },
];

export default function DashboardPage() {
  const { user, userProfile, company, signOut } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user || !company) {
    return null; // ProtectedRoute will handle redirect
  }

  return (
    <PageWrapper
      userName={userProfile?.name || user.user_metadata?.name || 'Usuário'}
      userEmail={user.email || ''}
      companyName={company.name}
      onSignOut={signOut}
    >
      <div className="space-y-8 animate-in">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-primary-700 to-primary-800 rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">
                Olá, {userProfile?.name || user.user_metadata?.name || 'Usuário'}! Bem-vindo ao ModulX 👋
              </h1>
              <p className="text-primary-100 mt-1">
                Sua empresa <strong>{company.name}</strong> está pronta para começar a orçar.
              </p>
            </div>
            <Button
              variant="secondary"
              size="lg"
              disabled
              className="w-full sm:w-auto"
            >
              <Plus className="w-5 h-5 mr-2" />
              + Criar primeiro orçamento
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.name} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-2">Em desenvolvimento</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${stat.color}-100 text-${stat.color}-600`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Próximos passos</h2>
            <Badge variant="outline">Em desenvolvimento</Badge>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card 
              hover 
              className="p-5 text-center cursor-not-allowed opacity-70"
              onClick={() => {}}
            >
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Cadastrar clientes</h3>
              <p className="text-sm text-gray-500">Adicione seus primeiros clientes</p>
            </Card>
            <Card 
              hover 
              className="p-5 text-center cursor-not-allowed opacity-70"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Package className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Criar composições</h3>
              <p className="text-sm text-gray-500">Monte sua biblioteca de itens</p>
            </Card>
            <Card 
              hover 
              className="p-5 text-center cursor-not-allowed opacity-70"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Novo orçamento</h3>
              <p className="text-sm text-gray-500">Gere sua primeira proposta</p>
            </Card>
          </div>
        </Card>

        {/* Company Info Card */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Informações da empresa</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-gray-500">Nome</p>
              <p className="font-medium text-gray-900">{company.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Regime tributário</p>
              <p className="font-medium text-gray-900 capitalize">{company.tax_regime}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Margem padrão</p>
              <p className="font-medium text-gray-900">{company.default_margin}%</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Imposto padrão</p>
              <p className="font-medium text-gray-900">{company.default_tax}%</p>
            </div>
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Phone, MapPin, Building2 } from 'lucide-react';
import { Input } from '@/components/ui';
import { Select } from '@/components/ui';
import { companyDataSchema, type CompanyDataFormData, BRAZILIAN_STATES } from '@/lib/validations';

interface Step1CompanyDataProps {
  register: any;
  errors: any;
  watch: any;
  setValue: any;
}

export function Step1CompanyData({ register, errors, watch, setValue }: Step1CompanyDataProps) {
  return (
    <div className="space-y-6" role="group" aria-labelledby="step1-title">
      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          {...register('companyName')}
          label="Nome da empresa *"
          placeholder="Ex: Metalúrgica Silva Ltda"
          error={errors.companyName?.message}
          required
          leftIcon={<Building2 className="w-5 h-5" />}
        />
        <Input
          {...register('email')}
          type="email"
          label="E-mail comercial *"
          placeholder="contato@empresa.com.br"
          error={errors.email?.message}
          required
          leftIcon={<Mail className="w-5 h-5" />}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          {...register('cnpj')}
          label="CNPJ"
          placeholder="XX.XXX.XXX/XXXX-XX"
          error={errors.cnpj?.message}
          leftIcon={<Building2 className="w-5 h-5" />}
          onChange={(e) => setValue('cnpj', e.target.value, { shouldValidate: true })}
        />
        <Input
          {...register('phone')}
          label="Telefone"
          placeholder="(XX) XXXXX-XXXX"
          error={errors.phone?.message}
          leftIcon={<Phone className="w-5 h-5" />}
          onChange={(e) => setValue('phone', e.target.value, { shouldValidate: true })}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          {...register('city')}
          label="Cidade *"
          placeholder="Ex: São Paulo"
          error={errors.city?.message}
          required
          leftIcon={<MapPin className="w-5 h-5" />}
        />
        <Select
          {...register('state')}
          label="Estado *"
          placeholder="Selecione o estado"
          error={errors.state?.message}
          required
          options={BRAZILIAN_STATES.map((s) => ({ value: s.value, label: s.label }))}
        />
      </div>

      <Input
        {...register('address')}
        label="Endereço completo"
        placeholder="Rua, número, bairro, complemento"
        error={errors.address?.message}
        leftIcon={<MapPin className="w-5 h-5" />}
      />
    </div>
  );
}
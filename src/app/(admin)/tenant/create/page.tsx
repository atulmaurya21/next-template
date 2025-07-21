"use client"
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import AdminCreateForm from '@qcVkyc/components/layout/AdminCreateForm';
import React from 'react';

const tenantSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Max 50 characters'),
  shortCode: z.string().min(1, 'Short Code is required').max(10, 'Max 10 characters'),
  // logo: z.any().optional(), // File uploads require Controller, handled separately
  description: z.string().max(500, 'Max 500 characters').optional(),
  validFrom: z.string().optional(),
  validTo: z.string().optional(),
  status: z.string(),
});

type TenantForm = z.infer<typeof tenantSchema>;

export default function CreateTenant() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<TenantForm>({
    resolver: zodResolver(tenantSchema),
    defaultValues: {
      name: '',
      shortCode: '',
      description: '',
      validFrom: '',
      validTo: '',
      status: 'Active',
    },
  });

  const sections = [
    {
      title: 'Tenant Information',
      fields: [
        { id: 'name', label: 'Name', type: 'text', required: true },
        { id: 'shortCode', label: 'Short Code', type: 'text', required: true },
        { id: 'logo', label: 'Logo', type: 'file', required: false },
        { id: 'description', label: 'Description', type: 'textarea', required: false },
      ],
    },
    {
      title: 'Validity & Status',
      fields: [
        { id: 'validFrom', label: 'Valid From', type: 'datetime-local', required: false },
        { id: 'validTo', label: 'Valid To', type: 'datetime-local', required: false },
        { id: 'status', label: 'Status', type: 'select', required: true, options: [
          { value: 'Active', label: 'Active' },
          { value: 'Inactive', label: 'Inactive' },
        ] },
      ],
    },
  ];

  function handleReset() {
    reset();
  }

  function onSubmit(data: TenantForm) {
    // TODO: Implement submit logic (API call, etc)
    alert('Submitted: ' + JSON.stringify(data, null, 2));
    reset();
  }

  return (
    <AdminCreateForm
      pageTitle="Tenants"
      sections={sections}
      onReset={handleReset}
      onSubmit={handleSubmit(onSubmit)}
      register={register}
      errors={errors}
    />
  );
}

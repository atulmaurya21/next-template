"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tenantSchema, TenantForm } from '@qcVkyc/schemas/form.schema';

import AdminForm from '@qcVkyc/components/layout/AdminForm';
import AdminLayout from '@qcVkyc/components/layout/AdminLayout'; 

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
        {
          id: 'status',
          label: 'Status',
          type: 'select',
          as: 'select' as const,
          required: true,
          options: [
            { value: 'Active', label: 'Active' },
            { value: 'Inactive', label: 'Inactive' },
          ],
        },
      ],
    },
  ];

  function handleReset() {
    reset();
  }

  function onSubmit(data: TenantForm) {
    alert('Submitted: ' + JSON.stringify(data, null, 2));
    reset();
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <AdminForm
          pageTitle="Tenants"
          sections={sections}
          onReset={handleReset}
          onSubmit={handleSubmit(onSubmit)}
          register={register}
          errors={errors}
        />
      </div>
    </AdminLayout>
  );
}

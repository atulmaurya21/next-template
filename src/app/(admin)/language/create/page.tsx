"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import AdminForm from '@qcVkyc/components/layout/AdminForm';
import AdminLayout from '@qcVkyc/components/layout/AdminLayout';
import { languageSchema, LanguageForm } from '@qcVkyc/schemas/form.schema';
export default function CreateLanguage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LanguageForm>({
    resolver: zodResolver(languageSchema),
    defaultValues: {
      name: '',
      shortCode: '',
      unicodeName: '',
      description: '',
      isDefault: '0',
      status: '1',
    },
  });

  const sections = [
    {
      title: 'Basic Information',
      fields: [
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          as: 'input' as const,
          required: true,
          maxLength: 10,
        },
        {
          id: 'shortCode',
          label: 'Short Code',
          type: 'text',
          as: 'input' as const,
          required: true,
          maxLength: 10,
        },
        {
          id: 'unicodeName',
          label: 'Unicode Name',
          type: 'text',
          as: 'input' as const,
        },
        {
          id: 'description',
          label: 'Description',
          type: 'textarea',
          as: 'textarea' as const,
          maxLength: 500,
        },
      ],
    },
    {
      title: 'Settings & Status',
      fields: [
        {
          id: 'isDefault',
          label: 'Default',
          type: 'select',
          as: 'select' as const,
          options: [
            { value: '1', label: '1 - Yes' },
            { value: '0', label: '0 - No' },
          ],
        },
        {
          id: 'status',
          label: 'Status',
          type: 'select',
          as: 'select' as const,
          options: [
            { value: '1', label: '1 - Active' },
            { value: '0', label: '0 - Inactive' },
          ],
        },
      ],
    },
  ];

  function handleReset() {
    reset();
  }

  function onSubmit(data: LanguageForm) {
    alert('Submitted: ' + JSON.stringify(data, null, 2));
    reset();
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <AdminForm
          pageTitle="Language Management"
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

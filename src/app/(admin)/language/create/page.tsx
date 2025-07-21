"use client"
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import AdminCreateForm from '@qcVkyc/components/layout/AdminCreateForm';
import React from 'react';

const languageSchema = z.object({
  name: z.string().min(1, 'Name is required').max(10, 'Max 10 characters'),
  shortCode: z.string().min(1, 'Short Code is required').max(10, 'Max 10 characters'),
  unicodeName: z.string().optional(),
  description: z.string().max(500, 'Max 500 characters').optional(),
  isDefault: z.string(),
  status: z.string(),
});

type LanguageForm = z.infer<typeof languageSchema>;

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

  // Section definitions for AdminCreateForm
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
    // TODO: Implement submit logic (API call, etc)
    alert('Submitted: ' + JSON.stringify(data, null, 2));
    reset();
  }

  return (
    <AdminCreateForm
      pageTitle="Language Management"
      sections={sections}
      onReset={handleReset}
      onSubmit={handleSubmit(onSubmit)}
      register={register}
      errors={errors}
    />
  );
}

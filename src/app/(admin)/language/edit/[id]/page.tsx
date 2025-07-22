"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LanguageForm, languageSchema } from "@qcVkyc/schemas/form.schema";
import { useRouter, useParams } from "next/navigation";
import AdminForm from "@qcVkyc/components/layout/AdminForm";
import { httpClient } from "@qcVkyc/services/api";
import { ADMIN_ENDPOINTS } from "@qcVkyc/config/apiEndpoints";


export default function EditLanguage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LanguageForm>({
    resolver: zodResolver(languageSchema),
    defaultValues: {
      name: "",
      shortCode: "",
      unicodeName: "",
      description: "",
      isDefault: "0",
      status: "1",
    },
  });
  const fetchLanguage = async() => {
    setLoading(true);
    setError(null);
    try {
      const response = await httpClient.get<any>(`${ADMIN_ENDPOINTS.LANGUAGE_LIST}/${id}`);
      const data = response?.data;
      reset({
        name: data?.name || "",
        shortCode: data?.shortCode || "",
        unicodeName: data?.unicodeName || "",
        description: data?.description || "",
        isDefault: data?.isDefaultLanguage || data?.isDefault ? "1" : "0",
        status: data?.isActive || data?.status === 1 ? "1" : "0",
      });
    } catch (err: any) {
      setError(err?.message || "Failed to fetch language");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (id) fetchLanguage();
  }, [id, reset]);

  const sections = [
    {
      title: "Basic Information",
      fields: [
        { id: "name", label: "Name", type: "text", as: "input" as const, required: true, maxLength: 10 },
        { id: "shortCode", label: "Short Code", type: "text", as: "input" as const, required: true, maxLength: 10 },
        { id: "unicodeName", label: "Unicode Name", type: "text", as: "input" as const },
        { id: "description", label: "Description", type: "textarea", as: "textarea" as const, maxLength: 500 },
      ],
    },
    {
      title: "Settings & Status",
      fields: [
        {
          id: "isDefault",
          label: "Default",
          type: "select",
          as: "select" as const,
          options: [
            { value: "1", label: "1 - Yes" },
            { value: "0", label: "0 - No" },
          ],
        },
        {
          id: "status",
          label: "Status",
          type: "select",
          as: "select" as const,
          options: [
            { value: "1", label: "1 - Active" },
            { value: "0", label: "0 - Inactive" },
          ],
        },
      ],
    },
  ];

  function handleReset() {
    reset();
  }

  async function onSubmit(data: LanguageForm) {
    try {
      await httpClient.put(`${ADMIN_ENDPOINTS.LANGUAGE_LIST}/${id}`, data);
      alert("Language updated successfully");
      router.push("/language");
    } catch (err: any) {
      alert(err?.message || "Failed to update language");
    }
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <AdminForm
      pageTitle="Edit Language"
      sections={sections}
      onReset={handleReset}
      onSubmit={handleSubmit(onSubmit)}
      register={register}
      errors={errors}
      submitButtonText="Update Language"
    />
  );
}

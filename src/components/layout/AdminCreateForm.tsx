"use client";
import React from "react";
import NewButton from "@qcVkyc/components/ui/Buttons";
import Badge from "@qcVkyc/components/ui/Badges";

// Field definition type
import type { FieldErrors, UseFormRegister } from 'react-hook-form';

type FieldDef = {
  id: string;
  label: string;
  type: string;
  value?: any; // optional for RHF
  onChange?: (e: React.ChangeEvent<any>) => void; // optional for RHF
  placeholder?: string;
  maxLength?: number;
  options?: { value: string; label: string }[]; // for select fields
  as?: "input" | "textarea" | "select";
  extra?: React.ReactNode;
};

// Section definition type
type SectionDef = {
  title: string;
  icon?: React.ReactNode;
  fields: FieldDef[];
};

type StatusBadge = {
  label: string;
  value: string;
  badgeClass: string;
};

type AdminCreateFormProps = {
  pageTitle: string;
  sections: SectionDef[];
  statusBadges?: StatusBadge[];
  onReset: () => void;
  onSubmit: (e: React.FormEvent) => void;
  resetButtonText?: string;
  submitButtonText?: string;
  children?: React.ReactNode; // for extra custom elements
  register?: UseFormRegister<any>;
  errors?: FieldErrors;
};

const AdminCreateForm: React.FC<AdminCreateFormProps> = ({
  pageTitle,
  sections,
  statusBadges = [],
  onReset,
  onSubmit,
  resetButtonText = "\u2715 Reset Form",
  submitButtonText = "Save Details",
  children,
  register,
  errors,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f5ff] to-white flex flex-col items-center py-8 px-2">
      <div className="flex flex-col items-center mb-4">
        {/* Optionally render the icon from the first section */}
        {sections[0]?.icon && (
          <div className="bg-[#2f4cdd] rounded-full p-3 mb-2">{sections[0].icon}</div>
        )}
        <h1 className="text-3xl font-bold text-[#222] mb-1">{pageTitle}</h1>
      </div>
      <form className="w-full max-w-5xl space-y-8" onSubmit={onSubmit}>
        {sections.map((section, idx) => (
          <div key={idx} className="rounded-xl shadow bg-gradient-to-r from-[#3c5eff] to-[#6f7cff] p-0.5">
            <div className="bg-white rounded-xl p-6">
              <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl">
                {section.icon && (
                  <span className="mr-2 text-[#222]">{section.icon}</span>
                )}
                <span className="text-[#222] font-semibold ml-2 text-lg">{section.title}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.fields.map(field => (
  <div key={field.id} className="mb-4">
    <label htmlFor={field.id} className="block font-semibold mb-1 text-[#222]">
      {field.label}
    </label>
    {field.as === "textarea" ? (
      register ? (
        <textarea
          id={field.id}
          className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          {...register(field.id)}
          aria-invalid={errors?.[field.id] ? 'true' : 'false'}
        />
      ) : (
        <textarea
          id={field.id}
          className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          value={field.value}
          onChange={field.onChange}
        />
      )
    ) : field.as === "select" ? (
      register ? (
        <select
          id={field.id}
          className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
          {...register(field.id)}
          aria-invalid={errors?.[field.id] ? 'true' : 'false'}
        >
          {field.options?.map(opt => (
            <option value={opt.value} key={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : (
        <select
          id={field.id}
          className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
          value={field.value}
          onChange={field.onChange}
        >
          {field.options?.map(opt => (
            <option value={opt.value} key={opt.value}>{opt.label}</option>
          ))}
        </select>
      )
    ) : (
      register ? (
        <input
          id={field.id}
          type={field.type}
          className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          {...register(field.id)}
          aria-invalid={errors?.[field.id] ? 'true' : 'false'}
        />
      ) : (
        <input
          id={field.id}
          type={field.type}
          className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          value={field.value}
          onChange={field.onChange}
        />
      )
    )}
    {errors?.[field.id] && (
      <div className="text-red-600 text-xs mt-1">
        {errors[field.id]?.message as string}
      </div>
    )}
    {field.maxLength && (
      <div className="text-right text-xs text-gray-400 mt-1">
        {register ? undefined : String(field.value).length}/{field.maxLength}
      </div>
    )}
    {field.extra}
  </div>
))}
              </div>
            </div>
          </div>
        ))}
        {/* Optional status badges */}
        {statusBadges.length > 0 && (
          <div className="flex gap-2 mt-4">
            {statusBadges.map(badge => (
              <Badge key={badge.value} className={badge.badgeClass}>{badge.label}</Badge>
            ))}
          </div>
        )}
        {children}
        {/* Footer */}
        <div className="flex justify-end gap-2 mt-4 w-full">
          <NewButton
            type="button"
            variant="outline"
            size="sm"
            className="!rounded-lg"
            onClick={onReset}
          >
            {resetButtonText}
          </NewButton>
          <NewButton
            type="submit"
            variant="primary"
            size="sm"
            className="!rounded-lg"
          >
            <span className="flex items-center mr-2">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586A2 2 0 0 1 14 3.586l4.414 4.414A2 2 0 0 1 19 9.414V19a2 2 0 0 1-2 2ZM7 5v14h10V9.414L13.586 5H7Z"/></svg>
            </span>
            <span className="align-middle">{submitButtonText}</span>
          </NewButton>
        </div>
      </form>
    </div>
  );
};

export default AdminCreateForm;

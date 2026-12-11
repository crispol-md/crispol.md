"use client";

import React from "react";
import { Ruler } from "lucide-react";
import { useApp } from "@/context/AppProviders";

export function ConsultActionButton({ label }: { label: string }) {
  const { openConsultation } = useApp();

  return (
    <button
      type="button"
      onClick={() => openConsultation()}
      className="glass-dark inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
    >
      <Ruler className="h-4 w-4 text-[#EFE3DA]" />
      <span>{label}</span>
    </button>
  );
}

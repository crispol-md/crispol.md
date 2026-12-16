"use client";

import React from "react";

import { useApp } from "@/context/AppProviders";

export function ConsultActionButton({ label }: { label: string }) {
  const { openConsultation } = useApp();

  return (
    <button
      type="button"
      onClick={() => openConsultation()}
      className="sig-button"
    >

      <span>{label}</span>
    </button>
  );
}

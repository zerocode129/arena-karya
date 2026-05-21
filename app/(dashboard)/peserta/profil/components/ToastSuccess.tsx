"use client";

import { Icon } from "@iconify/react";

export default function ToastSuccess() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-md bg-[#00AC0B]/20 px-5 py-3 text-sm font-semibold text-[#00AC0B] shadow-sm">
      <Icon icon="mdi:check-circle" className="text-lg text-[#00AC0B]" />
      Profil berhasil diupdate!
    </div>
  );
}
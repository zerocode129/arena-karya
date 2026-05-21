"use client";

import { Icon } from "@iconify/react";

export default function Toast({ message, type = "success", show }) {
  if (!show) return null;

  const styles = {
    success: "bg-[#00AC0B]/20 text-[#00AC0B]",
    error: "bg-red-500/20 text-red-500",
    warning: "bg-yellow-500/20 text-yellow-500",
  };

  const icons = {
    success: "mdi:check-circle",
    error: "mdi:close-circle",
    warning: "mdi:alert",
  };

  return (
    <div
      className={`fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold shadow-sm ${styles[type]}`}
    >
      <Icon icon={icons[type]} className="text-lg" />
      {message}
    </div>
  );
}
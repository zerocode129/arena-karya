"use client";

import { Icon } from "@iconify/react";

type Props = {
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmPopup({ onCancel, onConfirm }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45">
      <div className="relative w-[470px] rounded-md bg-white px-12 py-8 text-center shadow-lg">
        <button
          onClick={onCancel}
          className="absolute right-5 top-4 text-xl text-black"
        >
          ×
        </button>

        <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
          <Icon icon="mdi:information-outline" className="text-3xl text-[#1F7AEE]" />
        </div>

        <h2 className="mb-5 text-[15px] font-bold leading-6">
          Apakah anda yakin ingin mengubah <br /> Profile anda ?
        </h2>

        <p className="mb-8 text-[13px] leading-5 text-gray-700">
          Profile yang telah diedit dapat diubah kembali jika terdapat
          kesalahan input data
        </p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onCancel}
            className="h-10 rounded-md border border-gray-400 text-sm"
          >
            Batal
          </button>

          <button
            onClick={onConfirm}
            className="h-10 rounded-md bg-[#1F7AEE] text-sm text-white"
          >
            Ya, Lanjut
          </button>
        </div>
      </div>
    </div>
  );
}
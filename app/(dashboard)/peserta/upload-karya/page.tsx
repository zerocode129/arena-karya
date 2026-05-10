export default function UploadKaryaPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F5] px-6 py-6">
      <div className="mx-auto max-w-7xl">
        <button className="mb-5 rounded-md bg-[#1A73E8] px-4 py-2 text-sm font-semibold text-white">
          ← Kembali
        </button>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <section>
            {/* deadline */}
            <div className="mb-5 flex items-center justify-between rounded-lg border border-[#1A73E8] bg-[#DCEBFF] px-6 py-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A73E8]">
                  <img
                    src="https://api.iconify.design/material-symbols/schedule-outline.svg?color=%231A73E8"
                    alt="time"
                    className="h-5 w-5"
                  />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#1A73E8]">
                    Batas Pengiriman Karya
                  </h2>

                  <p className="text-sm text-[#1A73E8]">
                    6 hari 21 jam lagi
                  </p>
                </div>
              </div>

              <p className="text-xl font-bold text-[#1A73E8]">
                30 April 2026 23.59
              </p>
            </div>

            {/* title */}
            <h1 className="mb-2 text-2xl font-bold">
              Upload Karya
            </h1>

            {/* upload box */}
            <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-gray-300 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#DCEBFF]">
                <img
                  src="https://api.iconify.design/material-symbols/upload.svg?color=%231A73E8"
                  alt="upload"
                  className="h-8 w-8"
                />
              </div>

              <h3 className="text-lg font-bold">
                Tarik dan lepas file di sini
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                atau klik untuk memilih file
              </p>

              <p className="mt-6 text-center text-sm text-gray-400">
                Format yang diizinkan: .jpg, .jpeg, .png, .pdf
                <br />
                Ukuran maksimal: 10 MB
              </p>
            </div>

            {/* panduan */}
            <h2 className="mb-2 mt-6 text-2xl font-bold">
              Panduan Pengiriman Karya
            </h2>

            <div className="rounded-lg border border-gray-300 bg-white p-6 shadow-sm">
              <ul className="space-y-3 text-sm text-gray-500">
                <li>
                  ▣ Poster harus berukuran A3 (297 x 420 mm)
                  dengan resolusi minimal 300 DPI
                </li>

                <li>
                  ▣ Gunakan format file JPG, PNG, atau PDF
                </li>

                <li>
                  ▣ Ukuran file maksimal 10 MB
                </li>

                <li>
                  ▣ Format yang diizinkan:
                  .jpg, .jpeg, .png, .pdf
                </li>

                <li>
                  ▣ Pastikan File Karya dapat diakses oleh Panitia
                </li>
              </ul>

              <div className="mt-12 rounded-lg border border-yellow-400 bg-yellow-50 px-5 py-4 text-sm text-yellow-700">
                <p className="font-bold">
                  ⚠ Penting
                </p>

                <p>
                  Pastikan bahwa file yang dikirim sudah benar,
                  karya yang dikirim tidak bisa di ubah maupun
                  dicancel, lakukan double check sebelum mengirim
                </p>
              </div>
            </div>

            {/* button */}
            <div className="mt-10 flex gap-4">
              <button className="rounded-md bg-[#1A73E8] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                Kirim File Karya
              </button>

              <button className="rounded-md bg-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:-translate-y-1 hover:shadow-lg">
                Simpan Draft
              </button>
            </div>
          </section>

          {/* right side */}
          <aside className="space-y-5">
            {/* informasi karya */}
            <div className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
              <div className="bg-gray-100 px-5 py-4">
                <h2 className="text-xl font-bold">
                  Informasi Karya
                </h2>
              </div>

              <div className="space-y-5 p-5 text-sm">
                <div className="flex gap-3">
                  <img
                    src="https://api.iconify.design/material-symbols/category-outline.svg?color=%231A73E8"
                    alt="category"
                    className="h-5 w-5"
                  />

                  <div>
                    <p className="text-gray-500">
                      Kategori Lomba
                    </p>

                    <p className="font-semibold">
                      NEXT Piloting
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <img
                    src="https://api.iconify.design/material-symbols/schedule-outline.svg?color=%231A73E8"
                    alt="time"
                    className="h-5 w-5"
                  />

                  <div>
                    <p className="text-gray-500">
                      Batas Waktu Pengiriman
                    </p>

                    <p className="font-semibold">
                      10:00 WIB - 26 Maret 2026
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <img
                    src="https://api.iconify.design/material-symbols/database-outline.svg?color=%231A73E8"
                    alt="size"
                    className="h-5 w-5"
                  />

                  <div>
                    <p className="text-gray-500">
                      Ukuran Maksimal
                    </p>

                    <p className="font-semibold">
                      100 mb
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <img
                    src="https://api.iconify.design/material-symbols/file-copy-outline.svg?color=%231A73E8"
                    alt="file"
                    className="h-5 w-5"
                  />

                  <div>
                    <p className="text-gray-500">
                      Format yang Diizinkan
                    </p>

                    <p className="font-semibold">
                      pdf, jpeg, jpg, txt, exe, bat, png
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* bantuan */}
            <div className="rounded-lg bg-[#1A73E8] p-6 text-white shadow-md">
              <h2 className="text-2xl font-bold">
                Butuh bantuan ?
              </h2>

              <p className="mt-2 text-base leading-relaxed">
                Hubungi kami jika terdapat kesulitan saat
                mengirim Karya lomba Anda.
              </p>

              <button className="mt-6 flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#1A73E8] shadow-sm transition hover:scale-105">
                <img
                  src="https://api.iconify.design/logos/whatsapp-icon.svg"
                  alt="WhatsApp"
                  className="h-4 w-4"
                />

                0813-9223-8696
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F4F4F4] px-6 pt-32 pb-20">
      <section className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="text-5xl font-bold text-[#222]">Hubungi Kami</h1>
            <p className="mt-4 text-lg text-[#333]">
              Punya Pertanyaan, Kritik, atau Saran? Yuk Hubungi Kami
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src="/logo/arena_karya_black.png"
              alt="Arena Karya"
              className="w-72 object-contain"
            />
          </div>
        </div>

        <form className="mt-12 space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-1 block font-medium">Nama</label>
              <input
                type="text"
                placeholder="Username Anda"
                className="w-full rounded-md border border-[#1A73E8] bg-white px-4 py-3 outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">Email</label>
              <input
                type="email"
                placeholder="Email Anda"
                className="w-full rounded-md border border-[#1A73E8] bg-white px-4 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-medium">Pesan atau Kritik</label>
            <textarea
              placeholder="Tulis Pesan Anda"
              rows={6}
              className="w-full resize-none rounded-md border border-[#1A73E8] bg-white px-4 py-3 outline-none"
            />
          </div>

          {/* BUTTON FIX */}
          <div className="flex justify-center">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-[#1A73E8] px-12 py-3 text-base font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Kirim
              <span className="text-xl">↗</span>
            </button>
          </div>
        </form>

        {/* CARD */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-md border border-[#1A73E8] bg-white p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <img src="/logo/whatsapp.png" className="mx-auto mb-4 w-16" />
            <h3 className="text-2xl font-bold">WhatsApp</h3>
            <p className="mt-3 text-sm text-gray-600">+629469349679</p>
          </div>

          <div className="rounded-md border border-[#1A73E8] bg-white p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <img src="/logo/email.png" className="mx-auto mb-4 w-16" />
            <h3 className="text-2xl font-bold">Email</h3>
            <p className="mt-3 text-sm text-gray-600">arkadev@gmail.com</p>
          </div>

          <div className="rounded-md border border-[#1A73E8] bg-white p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <img src="/logo/location.png" className="mx-auto mb-4 w-16" />
            <h3 className="text-2xl font-bold">Alamat</h3>
            <p className="mt-3 text-sm text-gray-600">
              Jl. Prof. Soedarto, Tembalang, Semarang
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
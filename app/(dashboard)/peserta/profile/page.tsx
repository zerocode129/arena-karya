import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  const competitionHistory = [
    {
      event: 'HACKATON #YR2026',
      competition: '#C4 - 621 NEXT Piloting Tournament',
      date: '27 Maret 2026',
      stage: 'Final',
    },
    {
      event: 'HACKATON #YR2026',
      competition: '#C4 - 621 NEXT Piloting Tournament',
      date: '27 Maret 2026',
      stage: 'Final',
    },
    {
      event: 'HACKATON #YR2026',
      competition: '#C4 - 621 NEXT Piloting Tournament',
      date: '27 Maret 2026',
      stage: 'Final',
    },
    {
      event: 'HACKATON #YR2026',
      competition: '#C4 - 621 NEXT Piloting Tournament',
      date: '27 Maret 2026',
      stage: 'Final',
    },
  ];

  const rankingAchievements = [
    {
      title: 'Juara 1',
      event: 'POSTGRE Jailbrea-king',
      type: 'Jenis Lomba A',
      date: '27 Maret 2021',
      highlight: true,
    },
    {
      title: 'Juara 2',
      event: 'POSTGRE Jailbrea-king',
      type: 'Jenis Lomba B',
      date: '27 Maret 2021',
    },
    {
      title: 'Juara 3',
      event: 'POSTGRE Jailbrea-king',
      type: 'Jenis Lomba B',
      date: '27 Maret 2021',
    },
  ];

  const specialAchievements = [
    {
      title: 'Juara : Karya Terbaik',
      event: 'Event Lomba ini contoh yang namanya panjang banget',
      competition: 'Lomba namanya apatuh aku lupa',
    },
    {
      title: 'Juara : Karya Terbaik',
      event: 'Event Nama Pendek',
      competition: 'Lomba pendek',
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#2A2A2A]">
      <div className="flex">
        
        {/* Sidebar */}
        <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[72px] bg-[#F4F4F4] flex-col items-center py-6 z-50">
          <button className="mb-8">
            <span className="material-symbols-outlined text-[32px] text-[#2A2A2A]">
              menu
            </span>
          </button>

          <div className="flex flex-col gap-8 items-center">
            <button>
              <span className="material-symbols-outlined text-[32px] text-[#2A2A2A]">
                home
              </span>
            </button>

            <button>
              <span className="material-symbols-outlined text-[28px] text-[#2A2A2A]">
                flag
              </span>
            </button>
          </div>
        </aside>

        <section className="flex-1 lg:ml-[65px] bg-[#F4F4F4]">
          {/* Header */}
          <header className="h-[72px] bg-[#F4F4F4] flex items-center px-6 lg:px-10">
            <div className="flex items-center">
              <Image
                src="/logo/arena-karya-blue.png"
                alt="Arena Karya"
                width={102}
                height={43}
                className="h-auto w-auto"
              />

              <div className="ml-1 flex items-center gap-1 font-bold text-[20px] text-[#2A2A2A]">
                <span className="material-symbols-outlined text-[26px] text-[#2A2A2A]">
                  keyboard_arrow_right
                </span>
                <span>Profile</span>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="min-h-[calc(100vh-72px)] rounded-tl-[25px] bg-white px-4 py-6 md:px-8 lg:px-10">
            {/* Back Button */}
            <Link
              href="/peserta/home"
              className="mb-8 inline-flex items-center gap-2 rounded-xl bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <span className="material-symbols-outlined text-[18px]">
                chevron_left
              </span>

              Kembali
            </Link>

            <div className="flex flex-col gap-8 xl:flex-row">
              {/* Left Profile Card */}
              <div className="w-full xl:w-[360px] shrink-0 p-6 h-fit pt-2">
                <div className="flex flex-col items-start">
                  <div className="h-[170px] w-[170px] overflow-hidden rounded-2xl bg-[#D9D9D9]">
                    <img
                      src="https://placehold.co/300x300"
                      alt="profile"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-5 space-y-1">
                    <h2 className="text-[30px] font-bold leading-tight tracking-tight">
                      Yosan Sonjayas the Demon Lord
                    </h2>

                    <p className="text-sm text-gray-500">
                      yosansonjayas@gmail.com
                    </p>

                    <p className="text-sm text-gray-500">
                      (+62) 666-666-666
                    </p>
                  </div>
                </div>

                {/* Biodata */}
                <div className="mt-10 space-y-4 text-sm">
                  {[
                    ['Tempat Lahir', 'Sundawa'],
                    ['Tanggal Lahir', '32 Desember 2045'],
                    ['Jenjang Pendidikan', 'Umum'],
                    ['Nama Instansi', '-'],
                    ['Alamat Instansi', '-'],
                    ['Provinsi', 'Jawa Tengah'],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-[140px_1fr] gap-2"
                    >
                      <p className="text-gray-500">{label}</p>
                      <p className="font-medium">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-12 flex flex-col gap-3">
                  <Link
                    href="/peserta/profile/edit"
                    className="rounded-xl bg-[#1A73E8] py-3 text-center text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    Edit Profil
                  </Link>

                  <button className="rounded-xl bg-[#D84C2F] py-3 text-sm font-medium text-white transition hover:opacity-90">
                    Log Out Akun
                  </button>
                </div>
              </div>

              {/* Right Content */}
              <div className="flex-1 space-y-8">
                {/* History Table */}
                <section>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold">
                      Lomba yang pernah Diikuti
                    </h3>

                    <Link
                      href="/peserta/profile/history"
                      className="flex items-center gap-2 text-sm font-medium transition hover:text-[#1A73E8]"
                    >
                      Lihat History
                      <span className="material-symbols-outlined text-[18px]">
                        chevron_right
                      </span>
                    </Link>
                  </div>

                  <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
                    <table className="min-w-full border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm">
                          <th className="px-5 py-4 font-semibold">
                            Nama Event
                          </th>
                          <th className="px-5 py-4 font-semibold">
                            Lomba yang Diikuti
                          </th>
                          <th className="px-5 py-4 font-semibold">
                            Tanggal Lomba
                          </th>
                          <th className="px-5 py-4 font-semibold">
                            Tahap Lomba
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {competitionHistory.map((item, index) => (
                          <tr
                            key={index}
                            className="text-sm hover:bg-gray-50"
                          >
                            <td className="px-5 py-4">{item.event}</td>
                            <td className="px-5 py-4">
                              {item.competition}
                            </td>
                            <td className="px-5 py-4">{item.date}</td>
                            <td className="px-5 py-4">
                              <span className="rounded-xl bg-[#F4B400] px-4 py-2 text-sm font-medium text-black">
                                {item.stage}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Achievement Carousel */}
                <section>
                  <h3 className="mb-4 text-2xl font-bold">Juara</h3>

                  <div className="flex gap-5 overflow-x-auto pb-2">
                    {rankingAchievements.map((item, index) => (
                      <div
                        key={index}
                        className={`relative flex h-[290px] min-w-[280px] flex-col justify-end rounded-3xl p-5 shadow-sm ${item.highlight
                          ? 'bg-[#F4B400]'
                          : 'bg-[#D9D9D9]'
                          }`}
                      >
                        <p className="absolute right-5 top-5 text-sm text-gray-700">
                          {item.date}
                        </p>

                        <div>
                          <h4 className="text-4xl font-black tracking-tight">
                            {item.title}
                          </h4>

                          <p className="mt-2 text-base font-medium">
                            {item.event}
                          </p>

                          <p className="text-sm text-gray-700">{item.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Special Achievement */}
                <section className="space-y-4">
                  {specialAchievements.map((item, index) => (
                    <div
                      key={index}
                      className="grid gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm lg:grid-cols-[260px_1fr_260px]"
                    >
                      <p className="font-semibold text-[#1A73E8]">
                        {item.title}
                      </p>

                      <p className="truncate text-gray-700">{item.event}</p>

                      <p className="truncate text-gray-700">
                        {item.competition}
                      </p>
                    </div>
                  ))}
                </section>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

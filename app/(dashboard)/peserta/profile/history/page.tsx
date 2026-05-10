import Image from "next/image";
import Link from "next/link";


export default function HistoryPage() {
    const histories = [
        {
            no: 1,
            event: "HACKATON #YR2026",
            competition: "#C4 - 621 NEXT Piloting Tournament",
            date: "27 Maret 2026",
            stage: "Final",
            achievement: "Juara 1",
        },
        {
            no: 2,
            event: "Techverse Competition",
            competition: "UI/UX Design Challenge",
            date: "15 Februari 2026",
            stage: "Semi Final",
            achievement: "-",
        },
        {
            no: 3,
            event: "Codefest 2026",
            competition: "Frontend Web Competition",
            date: "10 Januari 2026",
            stage: "Final",
            achievement: "Best Innovation",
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

                <section className="flex-1 bg-[#F4F4F4] lg:ml-[65px]">
                    {/* Header */}
                    <header className="flex h-[72px] items-center bg-[#F4F4F4] px-6 lg:px-10">
                        <div className="flex items-center">
                            <Image
                                src="/logo/arena-karya-blue.png"
                                alt="Arena Karya"
                                width={102}
                                height={43}
                                className="h-auto w-auto"
                            />

                            <div className="google-sans ml-1 flex items-center gap-1 text-[20px] font-bold text-[#2A2A2A]">
                                <span className="material-symbols-outlined text-[26px] text-[#2A2A2A]">
                                    keyboard_arrow_right
                                </span>

                                <span>Profile</span>

                                <span className="material-symbols-outlined text-[26px] text-[#2A2A2A]">
                                    keyboard_arrow_right
                                </span>

                                <span>Riwayat Lomba</span>
                            </div>
                        </div>
                    </header>

                    {/* Main Content */}
                    <div className="min-h-[calc(100vh-72px)] rounded-tl-[25px] bg-white px-4 py-6 md:px-8 lg:px-10">
                        {/* Back Button */}
                        <Link
                            href="/peserta/profile"
                            className="mb-8 inline-flex items-center gap-2 rounded-xl bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                chevron_left
                            </span>

                            Kembali
                        </Link>

                        {/* Title */}
                        <div className="mb-8">
                            <h1 className="google-sans text-[38px] font-bold text-[#1A73E8]">
                                Riwayat Lomba
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Riwayat seluruh perlombaan yang pernah diikuti.
                            </p>
                        </div>

                        {/* Search Section */}
                        <div className="mb-8 flex flex-col gap-4 lg:flex-row">
                            <input
                                type="text"
                                placeholder="Cari event atau perlombaan"
                                className="h-[54px] flex-1 rounded-2xl border border-gray-200 px-5 outline-none transition focus:border-[#1A73E8]"
                            />

                            <button className="flex h-[54px] items-center justify-center gap-2 rounded-2xl border border-gray-200 px-6 font-medium transition hover:bg-gray-50">
                                <span className="material-symbols-outlined text-[20px]">
                                    tune
                                </span>

                                Filter
                            </button>

                            <button className="h-[54px] rounded-2xl bg-[#1A73E8] px-8 font-medium text-white transition hover:bg-blue-700">
                                Cari
                            </button>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto rounded-[20px] border border-gray-200 bg-white shadow-sm">
                            <table className="min-w-full border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-200 text-left text-sm">
                                        <th className="px-5 py-4 font-semibold">No</th>

                                        <th className="px-5 py-4 font-semibold">
                                            Nama Event
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Lomba yang Diikuti
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Tanggal
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Tahap
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Hasil
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {histories.map((item) => (
                                        <tr
                                            key={item.no}
                                            className="text-sm hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4">{item.no}</td>

                                            <td className="px-5 py-4">{item.event}</td>

                                            <td className="px-5 py-4">
                                                {item.competition}
                                            </td>

                                            <td className="px-5 py-4">{item.date}</td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`rounded-xl px-4 py-2 text-sm font-medium ${item.stage === "Final"
                                                        ? "bg-[#F4B400] text-black"
                                                        : "bg-[#1A73E8] text-white"
                                                        }`}
                                                >
                                                    {item.stage}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                {item.achievement === "-" ? (
                                                    <div className="rounded-[10px] bg-[#F4F4F4] px-4 py-2 text-center text-gray-400">
                                                        -
                                                    </div>
                                                ) : (
                                                    item.achievement
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="mt-8 flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                                Menampilkan 1-3 dari 3 data
                            </p>

                            <div className="flex items-center gap-2">
                                <button className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-gray-200 transition hover:bg-gray-50">
                                    <span className="material-symbols-outlined text-[20px]">
                                        chevron_left
                                    </span>
                                </button>

                                <button className="flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[#1A73E8] text-white">
                                    1
                                </button>

                                <button className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-gray-200 transition hover:bg-gray-50">
                                    <span className="material-symbols-outlined text-[20px]">
                                        chevron_right
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { OwnerLayout } from "@/components/owner/OwnerLayout";
import { Icon } from "@/components/ui/Icon";

type GymData = {
  id: number;
  name: string;
  locationZone: string;
  dailyPrice: string;
  monthlyPrice: string;
  equipments: Array<{ id: number }>;
  facilities: Array<{ id: number }>;
};

// Total dots for the live occupancy dot matrix
const TOTAL_OCCUPANCY_DOTS = 48;

function getOccupancyDotClasses(capacityPercent: number): string[] {
  const filledCount = Math.round((Math.min(100, Math.max(0, capacityPercent)) / 100) * TOTAL_OCCUPANCY_DOTS);
  const activeColor =
    capacityPercent >= 75
      ? "bg-[#EF4444]"
      : capacityPercent > 35
      ? "bg-[#F59E0B]"
      : "bg-[#B8F552]";

  return Array.from({ length: TOTAL_OCCUPANCY_DOTS }, (_, idx) => {
    if (idx < Math.floor(filledCount * 0.55)) return "bg-[#B8F552]";
    if (idx < filledCount) return activeColor;
    return "bg-[#2A2E28]";
  });
}

const WEEKLY_STATS = [
  { day: "Sen", revenue: 580, visitors: 38, color: "#8B5CF6" },
  { day: "Sel", revenue: 640, visitors: 42, color: "#EC4899" },
  { day: "Rab", revenue: 520, visitors: 35, color: "#7C8379" },
  { day: "Kam", revenue: 760, visitors: 51, color: "#F59E0B" },
  { day: "Jum", revenue: 690, visitors: 46, color: "#38BDF8" },
  { day: "Sab", revenue: 940, visitors: 68, color: "#B8F552" },
  { day: "Min", revenue: 400, visitors: 28, color: "#7C8379" },
];

const TRAINERS = [
  {
    name: "King Zarips",
    role: "Calisthenic & Strength",
    clients: "14+",
    experience: "3+ Thn",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Larry Rops",
    role: "Powerlifting Coach",
    clients: "9+",
    experience: "2+ Thn",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
];

const RECENT_STUDENTS = [
  {
    name: "Bessie Cooper",
    nim: "1301213042",
    major: "S1 Informatika",
    package: "Bulanan Mahasiswa",
    expired: "08/12/2026",
    status: "Active",
    phone: "0812-4455-0119",
    lastVisit: "Hari ini, 07:15",
  },
  {
    name: "Devon Lane",
    nim: "1202220198",
    major: "S1 Sistem Informasi",
    package: "Bulanan Mahasiswa",
    expired: "14/12/2026",
    status: "Active",
    phone: "0821-9988-1240",
    lastVisit: "Kemarin, 16:30",
  },
  {
    name: "Marvin McKinney",
    nim: "1101204011",
    major: "S1 Teknik Elektro",
    package: "Harian (KTM Pass)",
    expired: "26/11/2026",
    status: "Active",
    phone: "0857-1234-9081",
    lastVisit: "Hari ini, 08:05",
  },
  {
    name: "Courtney Henry",
    nim: "1401220054",
    major: "S1 Manajemen Bisnis",
    package: "Bulanan Mahasiswa",
    expired: "02/12/2026",
    status: "Expiring",
    phone: "0813-8899-7721",
    lastVisit: "2 hari lalu",
  },
];

export default function OwnerDashboardPage() {
  const [gym, setGym] = useState<GymData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState("Sab");
  const [memberSearch, setMemberSearch] = useState("");
  const [spaceCapacity, setSpaceCapacity] = useState(58);
  const [ktmInput, setKtmInput] = useState("");
  const [ktmResult, setKtmResult] = useState<{
    status: "valid" | "expiring" | "not_found" | "invalid";
    message: string;
  } | null>(null);

  const occupancyDots = getOccupancyDotClasses(spaceCapacity);

  const handleCheckKtm = () => {
    const cleanNim = ktmInput.replace(/\D/g, "");
    if (cleanNim.length < 6) {
      setKtmResult({
        status: "invalid",
        message: "Masukkan minimal 6 digit NIM mahasiswa Tel-U.",
      });
      return;
    }

    const member = RECENT_STUDENTS.find((m) => m.nim === cleanNim);
    if (!member) {
      setKtmResult({
        status: "not_found",
        message: `NIM ${cleanNim} belum terdaftar sebagai member aktif di daftar ini.`,
      });
      return;
    }

    if (member.status === "Expiring") {
      setKtmResult({
        status: "expiring",
        message: `${member.name} (${member.major}) — Paket akan berakhir ${member.expired}. Diskon KTM tersedia untuk perpanjangan.`,
      });
      return;
    }

    setKtmResult({
      status: "valid",
      message: `${member.name} (${member.major}) — KTM Aktif! Diskon -Rp 25.000/bln valid hingga ${member.expired}.`,
    });
  };

  useEffect(() => {
    async function loadOwnerGym() {
      try {
        const res = await fetch("/api/owner/gym");
        const json = await res.json();
        if (json.success && json.data) {
          setGym(json.data);
        }
      } catch (err) {
        console.error("Failed to load owner gym:", err);
      } finally {
        setLoading(false);
      }
    }
    loadOwnerGym();
  }, []);

  const gymName = gym?.name || "Titan Power Sukabirus";
  const gymLocation = gym?.locationZone || "Sukabirus";
  const activeDay = WEEKLY_STATS.find((d) => d.day === selectedDay) ?? WEEKLY_STATS[5];

  const filteredMembers = RECENT_STUDENTS.filter(
    (m) =>
      m.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
      m.nim.includes(memberSearch) ||
      m.major.toLowerCase().includes(memberSearch.toLowerCase())
  );

  return (
    <OwnerLayout>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        {/* Top Header Row (Matches reference: "Manage your Fitness business") */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1E211D] pb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F4F5F3]">
              Kelola Operasional {loading ? "..." : gymName}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9CA399]">
              Zona <strong className="text-[#F4F5F3]">{gymLocation}</strong> • Data tersinkronisasi real-time dengan aplikasi mahasiswa Tel-U.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/owner/profile-edit"
              className="px-4 py-2.5 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-xs font-bold hover:bg-[#C8F872] transition cursor-pointer inline-flex items-center gap-1.5"
            >
              <Icon name="plus" size={14} />
              <span>+ Tambah / Edit Alat</span>
            </Link>
            <Link
              href="/owner/analytics"
              className="px-4 py-2.5 rounded-xl border border-[#262A24] bg-[#161915] text-[#F4F5F3] text-xs font-semibold hover:bg-[#1F231D] hover:border-[#383E34] transition inline-flex items-center gap-1.5"
            >
              <Icon name="spark" size={14} className="text-[#B8F552]" />
              <span>Analytics Lengkap</span>
            </Link>
          </div>
        </div>

        {/* Dashboard 2-Column Split: Left Side Panel + Main Right Area (Reference Layout) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT COLUMN: Capacity Card + QR Check-in Box */}
          <div className="lg:col-span-4 space-y-5">
            {/* Gym Capacity Card */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#F4F5F3]">Gym Capacity</h2>
                  <p className="text-xs text-[#7C8379]">Indoor and outdoor area</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-md bg-[#B8F552]/15 text-[#B8F552] text-xs font-bold tabular-nums">
                  {spaceCapacity}% Space Status
                </span>
              </div>

              {/* Dot Grid */}
              <div className="mt-4 grid grid-cols-12 gap-1.5" aria-hidden="true">
                {occupancyDots.map((colorClass, idx) => (
                  <span key={idx} className={`h-2.5 w-2.5 rounded-full transition-colors ${colorClass}`} />
                ))}
              </div>

              {/* Space slider control */}
              <div className="mt-5 pt-4 border-t border-[#1E211D]">
                <div className="flex items-center justify-between text-xs text-[#9CA399]">
                  <span>Atur Status Keramaian:</span>
                  <span className="text-[#F4F5F3] font-semibold">{spaceCapacity}% Terisi</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSpaceCapacity(30)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      spaceCapacity <= 35
                        ? "border-[#B8F552] bg-[#B8F552]/15 text-[#B8F552]"
                        : "border-[#262A24] bg-[#161915] text-[#9CA399]"
                    }`}
                  >
                    Sepi (30%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpaceCapacity(58)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      spaceCapacity > 35 && spaceCapacity < 75
                        ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                        : "border-[#262A24] bg-[#161915] text-[#9CA399]"
                    }`}
                  >
                    Normal (58%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpaceCapacity(88)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      spaceCapacity >= 75
                        ? "border-[#EF4444] bg-[#EF4444]/15 text-[#EF4444]"
                        : "border-[#262A24] bg-[#161915] text-[#9CA399]"
                    }`}
                  >
                    Padat (88%)
                  </button>
                </div>
                <p className="mt-2 text-[10px] text-[#7C8379]">
                  Status ini langsung tampil di aplikasi mahasiswa Tel-U untuk membantu menghindari antrean.
                </p>
              </div>
            </div>

            {/* Student KTM Check-in Tool Card */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#F4F5F3]">Scan KTM Mahasiswa</h2>
                  <p className="text-xs text-[#7C8379]">Verifikasi diskon Tel-U instan</p>
                </div>
                <div className="h-8 w-8 rounded-lg bg-[#1B1E19] border border-[#262A24] grid place-items-center text-[#B8F552]">
                  <Icon name="id-card" size={16} />
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#262A24] bg-[#0E100E] p-3 text-xs">
                <p className="text-[#9CA399]">Masukkan NIM atau Scan Barcode KTM:</p>
                <div className="mt-2 flex gap-2">
                  <input
                    value={ktmInput}
                    onChange={(e) => {
                      setKtmInput(e.target.value);
                      if (ktmResult) setKtmResult(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCheckKtm();
                    }}
                    placeholder="Contoh: 1301213042"
                    aria-label="NIM mahasiswa untuk cek KTM"
                    className="flex-1 rounded-lg border border-[#262A24] bg-[#141614] px-3 py-1.5 text-xs text-[#F4F5F3] outline-none focus:border-[#B8F552]"
                  />
                  <button
                    type="button"
                    onClick={handleCheckKtm}
                    className="px-3 py-1.5 rounded-lg bg-[#B8F552] text-[#0B0C0B] text-xs font-bold hover:bg-[#C8F872] cursor-pointer"
                  >
                    Cek
                  </button>
                </div>
                {ktmResult && (
                  <p
                    role="status"
                    className={`mt-2.5 rounded-lg px-2.5 py-2 text-[11px] leading-relaxed ${
                      ktmResult.status === "valid"
                        ? "bg-[#B8F552]/15 text-[#B8F552] border border-[#B8F552]/30"
                        : ktmResult.status === "expiring"
                        ? "bg-[#F59E0B]/15 text-[#FCD34D] border border-[#F59E0B]/30"
                        : "bg-[#EF4444]/15 text-[#FCA5A5] border border-[#EF4444]/30"
                    }`}
                  >
                    {ktmResult.message}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-[#7C8379]">
                <span>Diskon KTM: <strong>-Rp 25.000 / bln</strong></span>
                <span className="text-[#B8F552] font-semibold">28 Check-in Hari Ini</span>
              </div>
            </div>

            {/* Quick Navigation / Profile Summary Card */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <h2 className="text-sm font-bold text-[#F4F5F3] mb-3">Informasi Profil Gym</h2>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-[#1E211D]">
                  <span className="text-[#7C8379]">Tarif Bulanan Mahasiswa</span>
                  <span className="font-bold text-[#F4F5F3] tabular-nums">
                    {gym?.monthlyPrice
                      ? `Rp ${Number(gym.monthlyPrice).toLocaleString("id-ID")}`
                      : "Rp 95.000"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-[#1E211D]">
                  <span className="text-[#7C8379]">Tarif Harian Normal</span>
                  <span className="font-semibold text-[#F4F5F3] tabular-nums">
                    {gym?.dailyPrice
                      ? `Rp ${Number(gym.dailyPrice).toLocaleString("id-ID")}`
                      : "Rp 10.000"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-[#1E211D]">
                  <span className="text-[#7C8379]">Alat Terdaftar</span>
                  <span className="font-semibold text-[#B8F552] tabular-nums">
                    {gym?.equipments?.length || 12} Jenis Alat
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#7C8379]">Fasilitas Aktif</span>
                  <span className="font-semibold text-[#F4F5F3] tabular-nums">
                    {gym?.facilities?.length || 6} Fasilitas
                  </span>
                </div>
              </div>
              <Link
                href="/owner/profile-edit"
                className="mt-4 block w-full py-2 text-center rounded-xl border border-[#262A24] bg-[#181B16] text-xs font-semibold text-[#F4F5F3] hover:bg-[#20241E] hover:border-[#383E34] transition"
              >
                Ubah Data &amp; Foto Gym
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: 4 KPIs + Revenue Chart + Trainer Hub + Members Table */}
          <div className="lg:col-span-8 space-y-5">
            {/* 4 Telemetry Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[#9CA399]">
                  <span>Revenue</span>
                  <span className="text-[#B8F552] font-semibold">+2.1%</span>
                </div>
                <div className="my-2">
                  <p className="text-xl font-bold text-[#F4F5F3] tabular-nums">Rp 4,53jt</p>
                  <p className="text-[10px] text-[#7C8379]">Bulan berjalan</p>
                </div>
                <span className="text-[10px] text-[#9CA399]">Mahasiswa Tel-U</span>
              </div>

              <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[#9CA399]">
                  <span>Members</span>
                  <span className="text-[#EF4444] font-semibold">-1.2%</span>
                </div>
                <div className="my-2">
                  <p className="text-xl font-bold text-[#F4F5F3] tabular-nums">89</p>
                  <p className="text-[10px] text-[#7C8379]">Member aktif</p>
                </div>
                <span className="text-[10px] text-[#9CA399]">74 Mahasiswa aktif</span>
              </div>

              <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[#9CA399]">
                  <span>Visited</span>
                  <span className="text-[#EF4444] font-semibold">-1.2%</span>
                </div>
                <div className="my-2">
                  <p className="text-xl font-bold text-[#F4F5F3] tabular-nums">56</p>
                  <p className="text-[10px] text-[#7C8379]">Rata-rata harian</p>
                </div>
                <span className="text-[10px] text-[#9CA399]">Jam ramai: 17:00</span>
              </div>

              <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[#9CA399]">
                  <span>Trainer Hub</span>
                  <span className="text-[#B8F552] font-semibold">+3.0%</span>
                </div>
                <div className="my-2">
                  <p className="text-xl font-bold text-[#B8F552] tabular-nums">12</p>
                  <p className="text-[10px] text-[#7C8379]">Pelatih &amp; staf</p>
                </div>
                <span className="text-[10px] text-[#9CA399]">Bersertifikasi</span>
              </div>
            </div>

            {/* Interactive Revenue & Visitor Analytics Bar Chart */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E211D] pb-4">
                <div>
                  <h2 className="text-base font-bold text-[#F4F5F3]">Revenue &amp; Visitor Analytics</h2>
                  <p className="text-xs text-[#7C8379]">
                    Klik atau arahkan kursor ke batang hari untuk detail per sesi
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-[#262A24] bg-[#181B16] px-3 py-1.5 text-right">
                    <p className="text-[11px] text-[#9CA399]">{activeDay.day} • {activeDay.visitors} Check-in</p>
                    <p className="text-xs font-bold text-[#B8F552] tabular-nums">
                      Rp {activeDay.revenue}.000 Estimasi
                    </p>
                  </div>
                </div>
              </div>

              {/* Bar Chart Container (With pill-shaped bars like reference) */}
              <div className="mt-6 h-36 flex items-end justify-between gap-3 px-2">
                {WEEKLY_STATS.map((item) => {
                  const isSelected = item.day === selectedDay;
                  const heightPct = Math.round((item.revenue / 1000) * 100);

                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setSelectedDay(item.day)}
                      onMouseEnter={() => setSelectedDay(item.day)}
                      aria-label={`${item.day}: ${item.visitors} pengunjung`}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B8F552] rounded"
                    >
                      <div className="w-full flex-1 flex items-end justify-center">
                        <div
                          style={{
                            height: `${heightPct}%`,
                            backgroundColor: isSelected ? "#B8F552" : item.color,
                          }}
                          className={`w-7 sm:w-10 rounded-full transition-all duration-200 ${
                            isSelected ? "opacity-100 shadow-[0_0_15px_rgba(184,245,82,0.4)]" : "opacity-70 group-hover:opacity-95"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          isSelected ? "text-[#F4F5F3] font-bold" : "text-[#7C8379]"
                        }`}
                      >
                        {item.day}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal Trainer & Equipment Hub Row (Reference "Personal Trainer") */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#F4F5F3]">Personal Trainer &amp; Coach</h2>
                  <p className="text-xs text-[#7C8379]">Pelatih mitra yang siap mendampingi mahasiswa</p>
                </div>
                <Link
                  href="/owner/profile-edit"
                  className="text-xs font-semibold text-[#B8F552] hover:underline"
                >
                  Kelola Staf →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TRAINERS.map((trainer) => (
                  <div
                    key={trainer.name}
                    className="rounded-xl border border-[#262A24] bg-[#181B16] p-3.5 flex items-center gap-3.5"
                  >
                    <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-[#242723] shrink-0">
                      <Image
                        src={trainer.image}
                        alt={trainer.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-[#F4F5F3] truncate">{trainer.name}</p>
                        <span className="text-xs font-semibold text-[#B8F552] tabular-nums">
                          ★ {trainer.rating}
                        </span>
                      </div>
                      <p className="text-xs text-[#9CA399] truncate">{trainer.role}</p>
                      <div className="mt-1 flex items-center gap-3 text-[11px] text-[#7C8379]">
                        <span>{trainer.clients} Mahasiswa</span>
                        <span>•</span>
                        <span>{trainer.experience}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* All Members / Student Visitor Table (Reference "All Members") */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#F4F5F3]">All Members (Mahasiswa Tel-U)</h2>
                  <p className="text-xs text-[#7C8379]">Daftar keanggotaan mahasiswa terverifikasi</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Icon
                      name="search"
                      size={14}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7C8379]"
                    />
                    <input
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      placeholder="Cari nama atau NIM..."
                      className="rounded-xl border border-[#262A24] bg-[#0E100E] py-1.5 pl-8 pr-3 text-xs text-[#F4F5F3] outline-none focus:border-[#B8F552] w-48"
                    />
                  </div>
                  <span className="text-xs text-[#7C8379]">Urutkan: Expired Soon</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1E211D] text-[#7C8379]">
                      <th className="pb-3 font-semibold">MEMBER / MAHASISWA</th>
                      <th className="pb-3 font-semibold">PAKET</th>
                      <th className="pb-3 font-semibold">EXPIRED DATE</th>
                      <th className="pb-3 font-semibold">STATUS</th>
                      <th className="pb-3 font-semibold">KONTAK</th>
                      <th className="pb-3 font-semibold text-right">TERAKHIR VISIT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A1D18]">
                    {filteredMembers.map((member) => (
                      <tr key={member.nim} className="hover:bg-[#181B16]/60 transition-colors">
                        <td className="py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="h-8 w-8 rounded-lg bg-[#242723] border border-[#2A2E28] grid place-items-center text-xs font-bold text-[#B8F552]">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)}
                            </span>
                            <div>
                              <p className="font-bold text-[#F4F5F3]">{member.name}</p>
                              <p className="text-[11px] text-[#7C8379] font-mono">{member.nim} • {member.major}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 text-[#C5CBC0]">{member.package}</td>
                        <td className="py-3 font-mono text-[#F4F5F3] tabular-nums">{member.expired}</td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              member.status === "Active"
                                ? "bg-[#B8F552]/15 text-[#B8F552] border border-[#B8F552]/30"
                                : "bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30"
                            }`}
                          >
                            {member.status}
                          </span>
                        </td>
                        <td className="py-3 text-[#9CA399] font-mono">{member.phone}</td>
                        <td className="py-3 text-right text-[#7C8379]">{member.lastVisit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </OwnerLayout>
  );
}

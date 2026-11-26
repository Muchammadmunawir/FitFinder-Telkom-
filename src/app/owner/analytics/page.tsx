import { OwnerLayout } from "@/components/owner/OwnerLayout";
import { StatsCard } from "@/components/owner/StatsCard";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export default function OwnerAnalyticsPage() {
  return (
    <OwnerLayout>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        {/* Header Breadcrumb */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#1E211D] pb-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F3]">
              Partner Gym Analytics
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9CA399]">
              Analisis impresi pencarian mahasiswa, kunjungan profil, dan konversi diskon KTM Telkom.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8F552]/40 bg-[#B8F552]/15 px-3.5 py-1.5 text-xs font-bold text-[#B8F552]">
              <span className="h-2 w-2 rounded-full bg-[#B8F552]" />
              LIVE TELEMETRY
            </span>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <StatsCard
            label="Profile Views"
            value="1,420"
            note="Bulan ini • +14% dari mahasiswa"
            icon={<Icon name="eye" size={20} />}
          />
          <StatsCard
            label="KTM Check-ins"
            value="128"
            note="Bulan ini • +8% member baru"
            icon={<Icon name="users" size={20} />}
          />
          <StatsCard
            label="Search Match"
            value="98%"
            note="Top 5% gym terpopuler di kampus"
            icon={<Icon name="spark" size={20} />}
            accent
          />
        </div>

        {/* 30-Day Activity Chart Card */}
        <Card className="mt-6 border border-[#242723] bg-[#141614] p-6 shadow-none">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center border-b border-[#1E211D] pb-4">
            <div>
              <h2 className="text-base font-bold text-[#F4F5F3]">Views &amp; Check-ins Trajectory</h2>
              <p className="text-xs text-[#7C8379]">Frekuensi kunjungan mahasiswa dalam 30 hari terakhir</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#262A24] bg-[#181B16] px-3 py-1.5 text-xs font-semibold text-[#A7AEA3]">
              30 Hari Terakhir <Icon name="chevron-down" size={13} />
            </span>
          </div>

          <div className="mt-8 flex h-60 items-end gap-2 border-b border-l border-[#242723] px-2 pb-2 sm:gap-3">
            {[32, 44, 38, 50, 62, 48, 72, 65, 81, 76, 93, 87, 98].map((height, index) => (
              <div key={index} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-[10px] font-bold tabular-nums text-[#7C8379] opacity-0 group-hover:opacity-100 transition-opacity">
                  {height * 10}
                </span>
                <div
                  className={`w-full rounded-t-lg transition-all duration-200 ${
                    index === 12
                      ? "bg-[#B8F552] shadow-[0_0_12px_rgba(184,245,82,0.4)]"
                      : "bg-[#2A2E28] hover:bg-[#B8F552]/70"
                  }`}
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#7C8379]">
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2A2E28]" />
                Kunjungan Harian
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#B8F552]" />
                Hari Ini (Peak Hours Mahasiswa Tel-U)
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#686F64]">Data sinkron otomatis PostgreSQL</span>
          </div>
        </Card>

        {/* 2-Column Analytics Details */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Top Discovery Keywords */}
          <Card className="border border-[#242723] bg-[#141614] p-6 shadow-none">
            <h3 className="text-base font-bold text-[#F4F5F3]">Kata Kunci Pencarian Teratas</h3>
            <p className="text-xs text-[#7C8379]">Alat &amp; kriteria yang paling banyak dicari mahasiswa</p>

            <div className="mt-5 space-y-4">
              {[
                ["Power Rack & Squat Station", "82%"],
                ["Gym Sukabirus Dekat Gerbang", "68%"],
                ["Student Monthly Telkom Promo", "54%"],
                ["Olympic Barbell & Bumper Plate", "46%"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#C5CBC0]">{label}</span>
                    <strong className="tabular-nums text-[#B8F552]">{value}</strong>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[#1F221E]">
                    <div className="h-2 rounded-full bg-[#B8F552]" style={{ width: value }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Conversion Summary */}
          <Card className="border border-[#242723] bg-[#141614] p-6 shadow-none">
            <h3 className="text-base font-bold text-[#F4F5F3]">Rasio Konversi &amp; Mahasiswa</h3>
            <p className="text-xs text-[#7C8379]">Metrik dari pencarian sampai kedatangan di tempat gym</p>

            <div className="mt-5 divide-y divide-[#1E211D]">
              <div className="flex items-center justify-between pb-3.5 text-xs">
                <div>
                  <p className="font-semibold text-[#F4F5F3]">Profile view → Check-in</p>
                  <p className="text-[#7C8379]">Konversi dari melihat profil ke kedatangan fisik</p>
                </div>
                <strong className="text-sm font-bold tabular-nums text-[#B8F552]">9.0%</strong>
              </div>

              <div className="flex items-center justify-between py-3.5 text-xs">
                <div>
                  <p className="font-semibold text-[#F4F5F3]">Search list → Detail view</p>
                  <p className="text-[#7C8379]">Mahasiswa yang membuka halaman spesifik gym</p>
                </div>
                <strong className="text-sm font-bold tabular-nums text-[#F4F5F3]">34.2%</strong>
              </div>

              <div className="flex items-center justify-between pt-3.5 text-xs">
                <div>
                  <p className="font-semibold text-[#F4F5F3]">KTM Discount Redemption</p>
                  <p className="text-[#7C8379]">Pengunjung yang menggunakan diskon mahasiswa</p>
                </div>
                <strong className="rounded-lg bg-[#B8F552]/15 border border-[#B8F552]/30 px-2.5 py-1 text-xs font-bold tabular-nums text-[#B8F552]">
                  76% (High Impact)
                </strong>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </OwnerLayout>
  );
}

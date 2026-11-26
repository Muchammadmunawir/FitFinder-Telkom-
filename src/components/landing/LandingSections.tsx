import Link from "next/link";
import { EQUIPMENT_CATEGORIES, TESTIMONIALS } from "./landing-data";

function CategoryIcon({ name, color }: { name: string; color: string }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "rack":
      return (
        <svg {...props}>
          <path d="M5 4v16M19 4v16M3 10h18M5 16h14" />
        </svg>
      );
    case "barbell":
    case "dumbbell":
      return (
        <svg {...props}>
          <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
        </svg>
      );
    case "heart":
      return (
        <svg {...props}>
          <path d="M19.5 12.57 12 20l-7.5-7.43A5 5 0 0 1 12 6.01a5 5 0 0 1 7.5 6.56Z" />
        </svg>
      );
    case "activity":
      return (
        <svg {...props}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case "sliders":
      return (
        <svg {...props}>
          <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
        </svg>
      );
    case "zap":
      return (
        <svg {...props}>
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        </svg>
      );
    case "arrow-up":
      return (
        <svg {...props}>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      );
    case "wind":
      return (
        <svg {...props}>
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2" />
        </svg>
      );
    case "map-pin":
      return (
        <svg {...props}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="m12 2 9 4.5-9 4.5L3 6.5 12 2ZM3 12l9 4.5 9-4.5M3 17.5l9 4.5 9-4.5" />
        </svg>
      );
  }
}

export function CampusPartnersStrip() {
  const areas = [
    "SUKAPURA",
    "SUKABIRUS",
    "CIGANITRI",
    "BOJONGSOANG",
    "BARBELL HOUSE",
    "TITAN POWER",
  ];

  return (
    <section aria-label="Kawasan dan Mitra Kampus" className="py-12 border-t border-[#191C18]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm text-[#7C8379]">
          Menghubungkan mahasiswa Telkom University dengan gym terverifikasi di kawasan sekitar kampus
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {areas.map((name) => (
            <span
              key={name}
              className="text-sm sm:text-base font-extrabold tracking-wider text-[#8C9388] hover:text-[#F4F5F3] transition-colors"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesShowcaseSection() {
  return (
    <section id="features" className="py-20 sm:py-24 border-t border-[#1C1F1A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F5F3]">
            Tingkatkan Efisiensi Cari &amp; Kelola Gym
          </h2>
          <p className="mt-3 text-base text-[#9CA399]">
            Dirancang khusus untuk kebutuhan mahasiswa Tel-U dan pengelola gym lokal agar informasi selalu akurat.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Match Score & Filter */}
          <div className="rounded-2xl bg-[#141614] border border-[#242723] p-5 flex flex-col">
            <div className="h-44 rounded-xl bg-[#0E100E] border border-[#1E211D] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#9CA399]">
                <span>Filter Budget &amp; Alat</span>
                <span className="text-[#B8F552] font-semibold">3 Cocok</span>
              </div>
              <div className="space-y-2">
                {[
                  { name: "Barbell House", price: "Rp 120rb", score: "98%" },
                  { name: "Titan Power", price: "Rp 95rb", score: "89%" },
                  { name: "Gym Nusantara", price: "Rp 160rb", score: "92%" },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="px-3 py-2 rounded-lg bg-[#161915] border border-[#222520] flex items-center justify-between text-xs"
                  >
                    <span className="font-medium text-[#F4F5F3]">{row.name}</span>
                    <div className="flex items-center gap-2.5 tabular-nums">
                      <span className="text-[#9CA399]">{row.price}</span>
                      <span className="text-[#B8F552] font-semibold">{row.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="mt-5 text-lg font-bold text-[#F4F5F3]">Match Score Otomatis</h3>
            <p className="mt-1.5 text-sm text-[#9CA399] leading-relaxed">
              Cocokkan budget bulanan, jarak dari gerbang kampus, dan alat wajib latihanmu dalam hitungan detik.
            </p>
            <Link
              href="/auth/login-student"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F3] hover:text-[#B8F552] transition-colors"
            >
              <span>Coba Filter</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Card 2: Equipment & Facility Hub */}
          <div className="rounded-2xl bg-[#141614] border border-[#242723] p-5 flex flex-col">
            <div className="h-44 rounded-xl bg-[#0E100E] border border-[#1E211D] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#F4F5F3]">Inventaris Terverifikasi</p>
                  <p className="text-[11px] text-[#7C8379]">Diperbarui pengelola gym</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#B8F552]/15 text-[#B8F552] text-[11px] font-semibold">
                  Aktif
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "Squat Rack", value: "4 Unit" },
                  { label: "Dumbbell", value: "40 kg" },
                  { label: "Treadmill", value: "6 Unit" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg bg-[#161915] border border-[#222520] py-2.5 px-2"
                  >
                    <p className="text-sm font-bold text-[#F4F5F3] tabular-nums">{stat.value}</p>
                    <p className="mt-0.5 text-[10px] text-[#9CA399]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="mt-5 text-lg font-bold text-[#F4F5F3]">Portal Inventaris Alat</h3>
            <p className="mt-1.5 text-sm text-[#9CA399] leading-relaxed">
              Pemilik gym dapat memperbarui daftar alat, jam operasional, dan fasilitas seperti AC atau parkir motor kapan saja.
            </p>
            <Link
              href="/auth/login-owner"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F3] hover:text-[#B8F552] transition-colors"
            >
              <span>Portal Pemilik</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Card 3: Price & Compare Analytics */}
          <div className="rounded-2xl bg-[#141614] border border-[#242723] p-5 flex flex-col">
            <div className="h-44 rounded-xl bg-[#0E100E] border border-[#1E211D] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#9CA399]">Perbandingan Biaya Bulanan</span>
                <span className="text-[#F4F5F3] font-semibold tabular-nums">Rp 95k – 185k</span>
              </div>
              <div className="h-24 flex items-end gap-2.5 pt-2">
                {[
                  { label: "Ska", h: "55%", color: "#7C8379" },
                  { label: "Skb", h: "45%", color: "#B8F552" },
                  { label: "Cgn", h: "78%", color: "#F59E0B" },
                  { label: "Bjs", h: "92%", color: "#38BDF8" },
                  { label: "G2", h: "62%", color: "#A78BFA" },
                ].map((bar) => (
                  <div key={bar.label} className="flex-1 h-full flex flex-col items-center justify-end gap-1">
                    <div className="w-full flex-1 flex items-end">
                      <div
                        style={{ height: bar.h, backgroundColor: bar.color }}
                        className="w-full rounded-t-md opacity-90"
                      />
                    </div>
                    <span className="text-[10px] text-[#7C8379]">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="mt-5 text-lg font-bold text-[#F4F5F3]">Bandingkan Side-by-Side</h3>
            <p className="mt-1.5 text-sm text-[#9CA399] leading-relaxed">
              Bandingkan hingga 3 gym sekaligus dari sisi harga harian, paket bulanan, jarak, dan fasilitas penunjang.
            </p>
            <Link
              href="/auth/login-student"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F3] hover:text-[#B8F552] transition-colors"
            >
              <span>Mulai Bandingkan</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EquipmentCategoriesSection() {
  return (
    <section id="categories" className="py-20 sm:py-24 border-t border-[#1C1F1A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F5F3]">
            Kategori Alat &amp; Fasilitas
          </h2>
          <p className="mt-3 text-base text-[#9CA399]">
            Temukan gym yang benar-benar memiliki peralatan sesuai program latihanmu.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {EQUIPMENT_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href="/auth/login-student"
              className="rounded-xl bg-[#141614] border border-[#242723] hover:border-[#373D35] p-4 flex items-center gap-3.5 transition-colors group"
            >
              <span className="h-10 w-10 rounded-lg bg-[#1D201B] border border-[#2A2E28] flex items-center justify-center shrink-0">
                <CategoryIcon name={cat.icon} color={cat.accent} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F4F5F3] group-hover:text-[#B8F552] transition-colors truncate">
                  {cat.name}
                </p>
                <p className="text-xs text-[#7C8379] tabular-nums">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-24 border-t border-[#1C1F1A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F5F3]">
            Kata Mahasiswa &amp; Pemilik Gym
          </h2>
          <p className="mt-3 text-base text-[#9CA399]">
            Pengalaman nyata pengguna FitFinder di sekitar kawasan Telkom University.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl bg-[#141614] border border-[#242723] p-5 flex flex-col justify-between gap-5"
            >
              <div>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-[#4B5248]"
                  aria-hidden="true"
                >
                  <path d="M10 7H6a4 4 0 0 0-4 4v6h6v-6H5a2 2 0 0 1 2-2h3V7Zm10 0h-4a4 4 0 0 0-4 4v6h6v-6h-3a2 2 0 0 1 2-2h3V7Z" />
                </svg>
                <p className="mt-3 text-sm text-[#D5DBD1] leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <div className="pt-3 border-t border-[#1E211D] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="h-8 w-8 rounded-full bg-[#1E221C] border border-[#2D322B] text-xs font-bold text-[#B8F552] inline-flex items-center justify-center shrink-0">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F4F5F3] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#7C8379] truncate">{item.role}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#F4F5F3] tabular-nums shrink-0">
                  ★ {item.rating}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingCtaAndFooter() {
  return (
    <>
      {/* Conversion Band */}
      <section className="py-16 sm:py-20 border-t border-[#1C1F1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#141614] border border-[#242723] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5F3]">
                Siap mulai latihan di gym yang paling cocok?
              </h2>
              <p className="mt-2.5 text-base text-[#9CA399]">
                Masuk sebagai mahasiswa untuk membandingkan gym sekitar Tel-U, atau kelola profil gym Anda melalui portal mitra.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/auth/login-student"
                className="px-6 py-3 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-sm font-semibold hover:bg-[#C8F872] transition-colors"
              >
                Cari Gym Sekarang
              </Link>
              <Link
                href="/auth/login-owner"
                className="px-6 py-3 rounded-xl bg-[#1A1D19] border border-[#2A2E28] text-[#F4F5F3] text-sm font-medium hover:bg-[#222620] transition-colors"
              >
                Portal Pemilik Gym
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1C1F1A] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="text-xl font-extrabold tracking-tight text-[#F4F5F3]">
                FitFinder<span className="text-[#B8F552]">.tel</span>
              </p>
              <p className="mt-1 text-sm text-[#7C8379]">
                Platform pencarian &amp; perbandingan gym sekitar Telkom University.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#9CA399]">
              <Link href="/auth/login-student" className="hover:text-[#F4F5F3] transition-colors">
                Portal Mahasiswa
              </Link>
              <Link href="/auth/login-owner" className="hover:text-[#F4F5F3] transition-colors">
                Portal Pemilik
              </Link>
              <Link href="/auth/register-student" className="hover:text-[#F4F5F3] transition-colors">
                Daftar Akun
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-[#181A17] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7C8379]">
            <p>© 2026 FitFinder Telkom. Sukapura • Sukabirus • Ciganitri • Bojongsoang.</p>
            <p>Dibangun untuk komunitas kebugaran Telkom University.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

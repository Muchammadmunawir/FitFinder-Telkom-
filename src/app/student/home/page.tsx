"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ActiveFilterChips, FilterPanel } from "@/components/student/FilterPanel";
import { GymCard } from "@/components/student/GymCard";
import { SearchFilterBar } from "@/components/student/SearchFilterBar";
import { StudentLayout } from "@/components/student/StudentLayout";
import { Icon } from "@/components/ui/Icon";
import { useStudent } from "@/context/StudentContext";
import { getFilterOption, isBudgetFilter, type StudentFilter } from "@/lib/filter-options";
import { locations, type Gym } from "@/lib/fitfinder-data";

function getRecommendation(gym: Gym, activeFilters: StudentFilter[]) {
  if (activeFilters.length === 0) return undefined;

  const options = activeFilters.map(getFilterOption).filter((option) => option !== undefined);
  const equipmentValues = [...(gym.equipmentNames ?? []), ...gym.tags];
  const monthlyPrice = gym.monthlyPrice ?? (Number(gym.monthly.replace(/\D/g, "")) || 0);
  const reasons: string[] = [];

  options.forEach((option) => {
    if (option.category === "budget") {
      const withinBudget =
        (option.minBudget === undefined || monthlyPrice >= option.minBudget) &&
        (option.maxBudget === undefined || monthlyPrice <= option.maxBudget);
      if (withinBudget) reasons.push("budget bulanan sesuai");
    }

    if (option.category === "equipment" && option.query) {
      const hasEquipment = equipmentValues.some(
        (value) =>
          value.toLowerCase().includes(option.query!.toLowerCase()) ||
          option.query!.toLowerCase().includes(value.toLowerCase())
      );
      if (hasEquipment) reasons.push(option.label.toLowerCase());
    }

    if ((option.category === "facility" || option.category === "access") && option.query) {
      const hasFacility = gym.facilities.some(
        (value) =>
          value.toLowerCase().includes(option.query!.toLowerCase()) ||
          option.query!.toLowerCase().includes(value.toLowerCase())
      );
      if (hasFacility) reasons.push(option.label.toLowerCase());
    }

    if (option.openingBefore && gym.openingHours && gym.openingHours <= option.openingBefore) {
      reasons.push("buka pagi");
    }
    if (option.closingAfter && gym.closingHours && gym.closingHours >= option.closingAfter) {
      reasons.push("buka sampai malam");
    }
  });

  return reasons.length > 0
    ? `Cocok karena ${[...new Set(reasons)].join(" • ")}.`
    : "Alternatif terdekat dari filter yang dipilih.";
}

// Occupancy dots simulation (48 dots: 14 green, 13 orange, 21 gray)
const OCCUPANCY_DOTS = Array.from({ length: 48 }, (_, idx) => {
  if (idx < 14) return "bg-[#B8F552]";
  if (idx < 27) return "bg-[#F59E0B]";
  return "bg-[#2A2E28]";
});

const QUICK_EQUIPMENT_TAGS: Array<{ label: string; filter: StudentFilter | null }> = [
  { label: "Semua", filter: null },
  { label: "Squat Rack", filter: "equipment_rack" },
  { label: "Olympic Barbell", filter: "equipment_olympic_barbell" },
  { label: "Dumbbell", filter: "equipment_dumbbells" },
  { label: "Smith Machine", filter: "equipment_smith_machine" },
  { label: "Calisthenics", filter: "equipment_pullup_dip" },
  { label: "Parkir Motor", filter: "access_motorbike" },
  { label: "Full AC", filter: "facility_ac" },
];

export default function StudentHomePage() {
  const { savedIds, profile } = useStudent();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("ALL");
  const [activeFilters, setActiveFilters] = useState<StudentFilter[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [gymList, setGymList] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isEmptyStateAlternative, setIsEmptyStateAlternative] = useState(false);

  const fetchGyms = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (location !== "ALL") params.set("location", location);

      const requestedEquipments = [
        ...new Set(
          activeFilters.flatMap((filter) => {
            const option = getFilterOption(filter);
            return option?.category === "equipment" && option.query ? [option.query] : [];
          })
        ),
      ];
      const requestedFacilities = [
        ...new Set(
          activeFilters.flatMap((filter) => {
            const option = getFilterOption(filter);
            return (option?.category === "facility" || option?.category === "access") && option.query
              ? [option.query]
              : [];
          })
        ),
      ];
      const budgetFilter = activeFilters
        .map(getFilterOption)
        .find((option) => option?.category === "budget");
      const openingBefore = activeFilters
        .map(getFilterOption)
        .find((option) => option?.openingBefore)?.openingBefore;
      const closingAfter = activeFilters
        .map(getFilterOption)
        .find((option) => option?.closingAfter)?.closingAfter;

      if (requestedEquipments.length > 0) params.set("equipments", requestedEquipments.join(","));
      if (requestedFacilities.length > 0) params.set("facilities", requestedFacilities.join(","));
      if (budgetFilter) {
        params.set("budgetType", "monthly");
        if (budgetFilter.minBudget !== undefined) params.set("minBudget", String(budgetFilter.minBudget));
        if (budgetFilter.maxBudget !== undefined) params.set("maxBudget", String(budgetFilter.maxBudget));
      }
      if (openingBefore) params.set("openingBefore", openingBefore);
      if (closingAfter) params.set("closingAfter", closingAfter);

      const res = await fetch(`/api/gyms?${params.toString()}`);
      const json = await res.json();

      if (!res.ok || !json.success || !Array.isArray(json.data)) {
        setErrorMsg(json.error || "Gagal memuat data gym dari server.");
        setGymList([]);
        setIsEmptyStateAlternative(false);
        return;
      }

      setGymList(json.data);
      setIsEmptyStateAlternative(Boolean(json.isEmptyStateAlternative));
    } catch (error) {
      console.error("Failed to load gyms from API:", error);
      setErrorMsg("Terjadi gangguan koneksi ke server.");
      setGymList([]);
      setIsEmptyStateAlternative(false);
    } finally {
      setLoading(false);
    }
  }, [activeFilters, location, query]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchGyms();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchGyms]);

  const toggleFilter = (filter: StudentFilter) => {
    setActiveFilters((filters) => {
      if (filters.includes(filter)) return filters.filter((item) => item !== filter);
      if (isBudgetFilter(filter)) return [...filters.filter((item) => !isBudgetFilter(item)), filter];
      return [...filters, filter];
    });
  };

  const resetFilters = () => setActiveFilters([]);
  const resetAllSearch = () => {
    setQuery("");
    setLocation("ALL");
    setActiveFilters([]);
  };

  const monthlyPrices = gymList
    .map((g) => g.monthlyPrice ?? (Number(g.monthly.replace(/\D/g, "")) || 0))
    .filter((price) => price > 0);
  const avgMonthlyPrice =
    monthlyPrices.length > 0
      ? Math.round(monthlyPrices.reduce((sum, price) => sum + price, 0) / monthlyPrices.length / 1000)
      : null;
  const minMonthlyPrice =
    monthlyPrices.length > 0 ? Math.round(Math.min(...monthlyPrices) / 1000) : null;
  const topGym = gymList.length > 0 ? gymList[0] : null;

  const studentName = profile?.name || "Arya Pratama";
  const studentNim = profile?.studentId || "1301210000";

  return (
    <StudentLayout>
      <main className="mx-auto max-w-7xl px-4 pb-28 pt-6 sm:px-6 sm:pt-8 md:pb-16 lg:px-8">
        {/* Top Dashboard Headline & Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#1E211D] pb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F4F5F3]">
              Halo, {studentName.split(" ")[0]}! 🏋️‍♂️
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9CA399]">
              Pantau kapasitas gym sekitar kampus, hitung match score alat, dan manfaatkan diskon KTM Tel-U.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className="px-4 py-2.5 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-xs font-bold hover:bg-[#C8F872] transition cursor-pointer inline-flex items-center gap-1.5"
            >
              <Icon name="sliders" size={14} />
              <span>Hitung Match Score</span>
            </button>
            <Link
              href="/student/compare"
              className="px-4 py-2.5 rounded-xl border border-[#262A24] bg-[#161915] text-[#F4F5F3] text-xs font-semibold hover:bg-[#1F231D] hover:border-[#383E34] transition inline-flex items-center gap-1.5"
            >
              <Icon name="swap" size={14} className="text-[#B8F552]" />
              <span>Bandingkan ({savedIds.length})</span>
            </Link>
          </div>
        </div>

        {/* Telemetry Overview: Capacity + KPIs + Student Pass */}
        <section aria-label="Ringkasan Kebugaran Kampus" className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Gym Capacity Dot Matrix */}
          <div className="lg:col-span-4 rounded-2xl border border-[#242723] bg-[#141614] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#F4F5F3]">Kapasitas Gym Sekitar Tel-U</h2>
                  <p className="text-[11px] text-[#7C8379]">Sukapura • Sukabirus • Ciganitri</p>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-[#B8F552]/15 text-[#B8F552] text-xs font-bold tabular-nums">
                  56% Terisi
                </span>
              </div>

              {/* Dot Grid */}
              <div className="mt-4 grid grid-cols-12 gap-1.5" aria-hidden="true">
                {OCCUPANCY_DOTS.map((colorClass, idx) => (
                  <span key={idx} className={`h-2 w-2 rounded-full ${colorClass}`} />
                ))}
              </div>

              <div className="mt-3 flex items-center gap-4 text-[10px] text-[#7C8379]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8F552]" /> Sepi
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" /> Sedang
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2A2E28]" /> Kosong
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#1E211D] flex items-center justify-between text-xs">
              <span className="text-[#9CA399]">Jam Rekomendasi:</span>
              <span className="text-[#B8F552] font-semibold">07:00 – 14:00 (Sepi)</span>
            </div>
          </div>

          {/* Card 2: 4 Telemetry Metrics */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
              <p className="text-xs text-[#9CA399]">Rata-rata Tarif Mahasiswa</p>
              <div className="my-1">
                <p className="text-xl font-bold text-[#F4F5F3] tabular-nums">
                  {avgMonthlyPrice !== null ? `Rp ${avgMonthlyPrice}rb` : "Rp 120rb"}
                </p>
                <p className="text-[11px] font-medium text-[#B8F552]">-18% diskon KTM Tel-U</p>
              </div>
              <p className="text-[10px] text-[#7C8379]">
                {minMonthlyPrice !== null ? `Termurah mulai Rp ${minMonthlyPrice}rb` : "Termurah mulai Rp 95rb"}
              </p>
            </div>

            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
              <p className="text-xs text-[#9CA399]">Gym Terdekat Kampus</p>
              <div className="my-1">
                <p className="text-xl font-bold text-[#F4F5F3] tabular-nums">450 m</p>
                <p className="text-[11px] font-medium text-[#F4F5F3]">Barbell House</p>
              </div>
              <p className="text-[10px] text-[#7C8379]">Gate 2 Sukapura</p>
            </div>

            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
              <p className="text-xs text-[#9CA399]">Match Tertinggi</p>
              <div className="my-1">
                <p className="text-xl font-bold text-[#B8F552] tabular-nums">
                  {topGym ? `${topGym.match}% Cocok` : "—"}
                </p>
                <p className="text-[11px] font-medium text-[#C5CBC0] truncate">
                  {topGym ? topGym.name : "Belum ada hasil"}
                </p>
              </div>
              <p className="text-[10px] text-[#7C8379] truncate">
                {topGym?.tags[0] ?? "Sesuaikan filter pencarian"}
              </p>
            </div>

            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-4 flex flex-col justify-between">
              <p className="text-xs text-[#9CA399]">Gym Disimpan</p>
              <div className="my-1">
                <p className="text-xl font-bold text-[#F4F5F3] tabular-nums">{savedIds.length} Gym</p>
                <Link
                  href="/student/saved"
                  className="text-[11px] font-medium text-[#B8F552] hover:underline"
                >
                  Buka daftar tersimpan →
                </Link>
              </div>
              <p className="text-[10px] text-[#7C8379]">Siap dibandingkan</p>
            </div>
          </div>

          {/* Card 3: Digital KTM Pass Card */}
          <div className="lg:col-span-3 rounded-2xl border border-[#242723] bg-[#141614] p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#B8F552]/15 border border-[#B8F552]/30 text-[10px] font-bold text-[#B8F552]">
                  TEL-U GYM PASS
                </span>
                <p className="mt-2 text-sm font-bold text-[#F4F5F3]">{studentName}</p>
                <p className="text-xs text-[#9CA399] font-mono">NIM: {studentNim}</p>
              </div>
              <div className="h-8 w-8 rounded-lg bg-[#1D201B] border border-[#2A2E28] grid place-items-center text-xs font-bold text-[#B8F552]">
                TLU
              </div>
            </div>

            <div className="my-3 pt-3 border-t border-[#1E211D]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7C8379]">Status Verifikasi:</span>
                <span className="text-[#B8F552] font-semibold">KTM Aktif</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-xs">
                <span className="text-[#7C8379]">Diskon Mitra:</span>
                <span className="text-[#F4F5F3] font-medium">15% - 20% Off</span>
              </div>
            </div>

            <Link
              href="/student/profile"
              className="w-full py-2 rounded-xl border border-[#262A24] bg-[#191C17] text-center text-xs font-semibold text-[#F4F5F3] hover:bg-[#20241E] hover:border-[#383E34] transition"
            >
              Lihat Profil &amp; Preferensi
            </Link>
          </div>
        </section>

        {/* Search & Location Bar */}
        <div className="mt-8">
          <SearchFilterBar
            query={query}
            location={location}
            locations={locations}
            activeFilterCount={activeFilters.length}
            filtersOpen={filtersOpen}
            onQueryChange={setQuery}
            onLocationChange={setLocation}
            onFilterClick={() => setFiltersOpen((isOpen) => !isOpen)}
          />
        </div>

        {/* Quick Workout / Equipment Chips (Matching Reference "Favourited Workout") */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#7C8379] mr-1">Alat Favorit:</span>
          {QUICK_EQUIPMENT_TAGS.map((item) => {
            const isSelected = item.filter ? activeFilters.includes(item.filter) : activeFilters.length === 0;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (!item.filter) {
                    resetFilters();
                  } else {
                    toggleFilter(item.filter);
                  }
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? "bg-[#B8F552] text-[#0B0C0B] font-bold"
                    : "bg-[#141614] border border-[#242723] text-[#A7AEA3] hover:text-[#F4F5F3] hover:border-[#383E34]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {filtersOpen && (
          <div className="mt-4">
            <FilterPanel
              activeFilters={activeFilters}
              resultCount={gymList.length}
              loading={loading}
              onToggleFilter={toggleFilter}
              onReset={resetFilters}
              onClose={() => setFiltersOpen(false)}
            />
          </div>
        )}

        <ActiveFilterChips
          activeFilters={activeFilters}
          onRemove={toggleFilter}
          onReset={resetFilters}
        />

        {isEmptyStateAlternative && (
          <div
            role="status"
            className="mt-6 rounded-xl border border-[#F59E0B]/30 bg-[#1D180E] p-4 text-xs text-[#FCD34D]"
          >
            <p className="font-bold text-sm text-[#FBBF24]">Menampilkan alternatif terdekat</p>
            <p className="mt-1 leading-relaxed text-[#FDE68A]">
              Belum ada gym yang memenuhi semua kombinasi filter di atas. Hasil ini diurutkan berdasarkan gym mitra dengan kecocokan terdekat di kawasan Telkom.
            </p>
          </div>
        )}

        {/* Gym List Header */}
        <div className="mt-8 mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#1E211D] pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F4F5F3]">
              Rekomendasi Gym untukmu
            </h2>
            <p className="mt-0.5 text-xs text-[#9CA399]">
              {loading ? "Memuat data gym..." : `${gymList.length} gym ditemukan di sekitar Telkom University`}
            </p>
          </div>
          <span className="text-xs text-[#7C8379] font-medium">
            Diurutkan berdasarkan Match Score tertinggi
          </span>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 p-4 text-xs text-[#FCA5A5]"
          >
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={fetchGyms}
              className="shrink-0 rounded-lg border border-[#EF4444]/40 px-3 py-1 font-semibold text-[#F4F5F3] hover:bg-[#EF4444]/20 cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Gyms Grid */}
        {!loading && gymList.length === 0 && !errorMsg ? (
          <div className="rounded-2xl border border-dashed border-[#242723] bg-[#141614] p-12 text-center">
            <Icon name="search" size={28} className="mx-auto mb-3 text-[#7C8379]" />
            <p className="text-base font-bold text-[#F4F5F3]">Tidak ada gym yang cocok</p>
            <p className="mx-auto mt-1 max-w-md text-xs text-[#9CA399]">
              Coba ubah kata kunci pencarian, pilih kawasan lain, atau reset filter alat yang aktif.
            </p>
            <button
              type="button"
              onClick={resetAllSearch}
              className="mt-5 rounded-xl bg-[#B8F552] px-5 py-2.5 text-xs font-bold text-[#0B0C0B] hover:bg-[#C8F872] transition cursor-pointer"
            >
              Reset Pencarian &amp; Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {gymList.map((gym) => (
              <div key={gym.id} id={`gym-${gym.id}`}>
                <GymCard
                  gym={gym}
                  showMatchScore={true}
                  recommendation={getRecommendation(gym, activeFilters)}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </StudentLayout>
  );
}

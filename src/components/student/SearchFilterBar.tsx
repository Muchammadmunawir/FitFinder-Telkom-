import { Icon } from "@/components/ui/Icon";

const locationLabels: Record<string, string> = {
  ALL: "Semua Kawasan",
  SUKAPURA: "Sukapura",
  SUKABIRUS: "Sukabirus",
  CIGANITRI: "Ciganitri",
  BOJONGSOANG: "Bojongsoang",
};

export function SearchFilterBar({
  query,
  location,
  locations,
  activeFilterCount,
  filtersOpen,
  onQueryChange,
  onLocationChange,
  onFilterClick,
}: {
  query: string;
  location: string;
  locations: string[];
  activeFilterCount: number;
  filtersOpen: boolean;
  onQueryChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onFilterClick: () => void;
}) {
  return (
    <section
      aria-label="Cari dan filter gym"
      className="rounded-2xl border border-[#242723] bg-[#141614] p-4 sm:p-5"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Cari gym, alat, atau fasilitas</span>
          <Icon
            name="search"
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C8379]"
          />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Cari nama gym, squat rack, dumbell 40kg, atau AC..."
            aria-label="Cari gym, alat, atau fasilitas"
            className="w-full rounded-xl border border-[#262A24] bg-[#0E100E] py-2.5 pl-10 pr-3 text-sm text-[#F4F5F3] outline-none transition placeholder:text-[#686F64] focus:border-[#B8F552] focus:ring-1 focus:ring-[#B8F552]"
          />
        </label>

        <button
          type="button"
          onClick={onFilterClick}
          aria-expanded={filtersOpen}
          aria-controls="student-filters"
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 text-xs font-bold transition cursor-pointer ${
            activeFilterCount > 0
              ? "border-[#B8F552] bg-[#B8F552] text-[#0B0C0B]"
              : "border-[#262A24] bg-[#1A1D18] text-[#F4F5F3] hover:border-[#383E34]"
          }`}
        >
          <Icon name="filter" size={15} />
          <span>{activeFilterCount > 0 ? `Filter (${activeFilterCount})` : "Filter Lengkap"}</span>
        </button>
      </div>

      {/* Kawasan Quick Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-[#1E211D]">
        <span className="text-xs text-[#7C8379] mr-1 hidden sm:inline">Pilih Kawasan:</span>
        {locations.map((locKey) => {
          const isSelected = location === locKey;
          return (
            <button
              key={locKey}
              type="button"
              onClick={() => onLocationChange(locKey)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                isSelected
                  ? "bg-[#B8F552] text-[#0B0C0B]"
                  : "bg-[#181B16] text-[#A7AEA3] border border-[#242723] hover:text-[#F4F5F3] hover:border-[#373D35]"
              }`}
            >
              {locationLabels[locKey] || locKey}
            </button>
          );
        })}
      </div>
    </section>
  );
}

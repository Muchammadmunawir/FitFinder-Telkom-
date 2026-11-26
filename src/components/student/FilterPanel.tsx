"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import {
  ACCESS_OPTIONS,
  BUDGET_OPTIONS,
  EQUIPMENT_GROUPS,
  EQUIPMENT_OPTIONS,
  FACILITY_OPTIONS,
  getFilterLabel,
  POPULAR_EQUIPMENT_IDS,
  type EquipmentOption,
  type FilterOption,
  type StudentFilter,
} from "@/lib/filter-options";

type FilterChoiceProps = {
  option: FilterOption;
  active: boolean;
  onToggle: (id: StudentFilter) => void;
};

function FilterChoice({ option, active, onToggle }: FilterChoiceProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onToggle(option.id)}
      className={`inline-flex min-h-9 items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
        active
          ? "border-[#B8F552] bg-[#B8F552]/20 text-[#B8F552]"
          : "border-[#242723] bg-[#161915] text-[#A7AEA3] hover:border-[#383E34] hover:text-[#F4F5F3]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
          active
            ? "border-[#B8F552] bg-[#B8F552] text-[#0B0C0B]"
            : "border-[#383E34] bg-[#0E100E]"
        }`}
      >
        {active && <Icon name="check" size={11} />}
      </span>
      <span>{option.label}</span>
    </button>
  );
}

function matchesEquipment(option: EquipmentOption, query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return true;

  return [option.label, option.query, ...(option.keywords ?? [])].some((value) =>
    value.toLowerCase().includes(normalizedQuery)
  );
}

type FilterPanelProps = {
  activeFilters: StudentFilter[];
  resultCount: number;
  loading: boolean;
  onToggleFilter: (id: StudentFilter) => void;
  onReset: () => void;
  onClose: () => void;
};

export function FilterPanel({
  activeFilters,
  resultCount,
  loading,
  onToggleFilter,
  onReset,
  onClose,
}: FilterPanelProps) {
  const [equipmentQuery, setEquipmentQuery] = useState("");
  const [showAllEquipment, setShowAllEquipment] = useState(false);
  const filteredEquipment = useMemo(
    () => EQUIPMENT_OPTIONS.filter((option) => matchesEquipment(option, equipmentQuery)),
    [equipmentQuery]
  );
  const popularEquipment = EQUIPMENT_OPTIONS.filter((option) =>
    POPULAR_EQUIPMENT_IDS.some((id) => id === option.id)
  );
  const equipmentToRender = showAllEquipment || equipmentQuery.trim() ? filteredEquipment : popularEquipment;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
      />
      <section
        id="student-filters"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-filters-title"
        className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-3xl border border-[#242723] bg-[#141614] p-5 shadow-2xl md:static md:max-h-none md:rounded-2xl md:p-6 md:shadow-none"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1E211D] pb-4">
          <div>
            <h2 id="student-filters-title" className="text-base font-bold text-[#F4F5F3]">
              Filter Parameter Gym
            </h2>
            <p className="mt-0.5 text-xs text-[#9CA399]">
              Pilih spesifikasi alat, budget bulanan mahasiswa, atau fasilitas yang diinginkan.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="text-xs font-semibold text-[#B8F552] underline underline-offset-2 transition hover:text-[#C8F872]"
              >
                Reset semua
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup filter"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#262A24] bg-[#1A1D18] text-[#9CA399] transition hover:text-[#F4F5F3]"
            >
              <Icon name="x" size={16} />
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-6">
          {/* Budget */}
          <section aria-labelledby="budget-filter-title">
            <h3 id="budget-filter-title" className="mb-2 text-xs font-bold uppercase tracking-wider text-[#7C8379]">
              Budget Bulanan Mahasiswa
            </h3>
            <div className="flex flex-wrap gap-2">
              {BUDGET_OPTIONS.map((option) => (
                <FilterChoice
                  key={option.id}
                  option={option}
                  active={activeFilters.includes(option.id)}
                  onToggle={onToggleFilter}
                />
              ))}
            </div>
          </section>

          {/* Peralatan */}
          <section aria-labelledby="equipment-filter-title">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-2">
              <div>
                <h3 id="equipment-filter-title" className="text-xs font-bold uppercase tracking-wider text-[#7C8379]">
                  Alat Latihan
                </h3>
                {!showAllEquipment && !equipmentQuery && (
                  <p className="mt-0.5 text-[11px] text-[#A7AEA3]">Populer di kalangan mahasiswa</p>
                )}
              </div>
              <label className="relative block w-full sm:w-56">
                <span className="sr-only">Cari alat</span>
                <Icon
                  name="search"
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7C8379]"
                />
                <input
                  value={equipmentQuery}
                  onChange={(event) => setEquipmentQuery(event.target.value)}
                  placeholder="Cari alat spesifik..."
                  aria-label="Cari alat"
                  className="w-full rounded-xl border border-[#262A24] bg-[#0E100E] py-2 pl-8 pr-3 text-xs text-[#F4F5F3] outline-none transition placeholder:text-[#686F64] focus:border-[#B8F552]"
                />
              </label>
            </div>

            {!showAllEquipment && (
              <div className="flex flex-wrap gap-2">
                {equipmentToRender.map((option) => (
                  <FilterChoice
                    key={option.id}
                    option={option}
                    active={activeFilters.includes(option.id)}
                    onToggle={onToggleFilter}
                  />
                ))}
              </div>
            )}

            {equipmentToRender.length === 0 && (
              <p className="mt-2 text-xs text-[#7C8379]">Alat tidak ditemukan di daftar.</p>
            )}

            {showAllEquipment && equipmentToRender.length > 0 && (
              <div className="mt-3 grid gap-4 border-t border-[#1E211D] pt-4 sm:grid-cols-2 lg:grid-cols-3">
                {EQUIPMENT_GROUPS.map((group) => {
                  const groupOptions = filteredEquipment.filter((option) => option.group === group.id);
                  if (groupOptions.length === 0) return null;

                  return (
                    <div key={group.id}>
                      <h4 className="mb-2 text-xs font-semibold text-[#B8F552]">{group.label}</h4>
                      <div className="flex flex-wrap gap-2">
                        {groupOptions.map((option) => (
                          <FilterChoice
                            key={`${group.id}-${option.id}`}
                            option={option}
                            active={activeFilters.includes(option.id)}
                            onToggle={onToggleFilter}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowAllEquipment((isVisible) => !isVisible)}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8F552] hover:underline cursor-pointer"
            >
              <span>{showAllEquipment ? "Tampilkan alat populer saja" : "Lihat semua 30+ pilihan alat"}</span>
              <Icon
                name={showAllEquipment ? "chevron-down" : "arrow-right"}
                size={13}
                className={showAllEquipment ? "rotate-180" : ""}
              />
            </button>
          </section>

          {/* Fasilitas */}
          <section aria-labelledby="facility-filter-title">
            <h3 id="facility-filter-title" className="mb-2 text-xs font-bold uppercase tracking-wider text-[#7C8379]">
              Fasilitas Penunjang
            </h3>
            <div className="flex flex-wrap gap-2">
              {FACILITY_OPTIONS.map((option) => (
                <FilterChoice
                  key={option.id}
                  option={option}
                  active={activeFilters.includes(option.id)}
                  onToggle={onToggleFilter}
                />
              ))}
            </div>
          </section>

          {/* Akses & Waktu */}
          <section aria-labelledby="access-filter-title">
            <h3 id="access-filter-title" className="mb-2 text-xs font-bold uppercase tracking-wider text-[#7C8379]">
              Akses &amp; Jam Operasional
            </h3>
            <div className="flex flex-wrap gap-2">
              {ACCESS_OPTIONS.map((option) => (
                <FilterChoice
                  key={option.id}
                  option={option}
                  active={activeFilters.includes(option.id)}
                  onToggle={onToggleFilter}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 -mx-5 mt-6 flex gap-2.5 border-t border-[#1E211D] bg-[#141614] p-4 md:static md:mx-0 md:border-t-0 md:p-0 md:pt-6">
          <button
            type="button"
            onClick={onReset}
            disabled={activeFilters.length === 0}
            className="min-h-11 flex-1 rounded-xl border border-[#262A24] bg-[#1A1D18] px-3 text-xs font-semibold text-[#F4F5F3] hover:bg-[#222720] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 flex-[2] rounded-xl bg-[#B8F552] px-4 text-xs font-bold text-[#0B0C0B] hover:bg-[#C8F872] cursor-pointer"
          >
            {loading ? "Memuat..." : `Terapkan (${resultCount} Gym Cocok)`}
          </button>
        </div>
      </section>
    </>
  );
}

export function ActiveFilterChips({
  activeFilters,
  onRemove,
  onReset,
}: {
  activeFilters: StudentFilter[];
  onRemove: (id: StudentFilter) => void;
  onReset: () => void;
  onClose?: () => void;
}) {
  if (activeFilters.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filter aktif">
      <span className="text-xs text-[#7C8379]">Aktif:</span>
      {activeFilters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onRemove(filter)}
          aria-label={`Hapus filter ${getFilterLabel(filter)}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8F552]/30 bg-[#B8F552]/15 px-2.5 py-1 text-xs font-semibold text-[#B8F552] transition hover:border-[#B8F552] cursor-pointer"
        >
          <span>{getFilterLabel(filter)}</span>
          <Icon name="x" size={12} />
        </button>
      ))}
      <button
        type="button"
        onClick={onReset}
        className="ml-1 text-xs font-semibold text-[#9CA399] underline underline-offset-2 transition hover:text-[#F4F5F3] cursor-pointer"
      >
        Hapus Semua
      </button>
    </div>
  );
}

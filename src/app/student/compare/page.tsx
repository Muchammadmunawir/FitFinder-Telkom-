"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { StudentLayout } from "@/components/student/StudentLayout";
import { Icon } from "@/components/ui/Icon";
import { Gym } from "@/lib/fitfinder-data";

const rows = [
  { label: "Match Score", get: (gym: Gym) => `${gym.match}% Match` },
  { label: "Paket Bulanan Mahasiswa", get: (gym: Gym) => gym.monthly },
  { label: "Tarif Harian", get: (gym: Gym) => gym.daily },
  { label: "Kawasan & Jarak", get: (gym: Gym) => `${gym.location} • ${gym.distance}` },
  { label: "Rating & Ulasan", get: (gym: Gym) => `★ ${gym.rating} (${gym.reviews} ulasan)` },
  { label: "Kelengkapan Alat Utama", get: (gym: Gym) => gym.tags.join(" • ") },
  { label: "Fasilitas Kampus", get: (gym: Gym) => gym.facilities.join(" • ") },
];

function StudentCompareContent() {
  const searchParams = useSearchParams();
  const addId = searchParams.get("add");
  const [gymsList, setGymsList] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<[string | null, string | null]>([null, null]);

  useEffect(() => {
    async function loadGyms() {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch("/api/gyms");
        const json = await res.json();
        if (!res.ok || !json.success || !Array.isArray(json.data)) {
          setErrorMsg(json.error || "Gagal memuat data gym untuk perbandingan.");
          return;
        }
        const data: Gym[] = json.data;
        setGymsList(data);
        if (data.length >= 2) {
          const requestedGym = addId ? data.find((gym) => gym.id === addId) : undefined;
          if (requestedGym) {
            const otherGym = data.find((gym) => gym.id !== requestedGym.id);
            setSelectedIds([requestedGym.id, otherGym?.id ?? null]);
          } else {
            setSelectedIds([data[0].id, data[1].id]);
          }
        } else if (data.length === 1) {
          setSelectedIds([data[0].id, null]);
        }
      } catch (err) {
        console.error("Failed to load gyms for comparison:", err);
        setErrorMsg("Terjadi gangguan koneksi ke server.");
      } finally {
        setLoading(false);
      }
    }
    loadGyms();
  }, [addId]);

  const selectedGyms = selectedIds.map((id) => gymsList.find((gym) => gym.id === id) ?? null);
  const ready = selectedGyms.every(Boolean);

  const selectGym = (slot: 0 | 1, id: string) =>
    setSelectedIds((current) => {
      const next: [string | null, string | null] = [...current];
      next[slot] = id || null;
      return next;
    });

  const reset = () => setSelectedIds([null, null]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end border-b border-[#1E211D] pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F3]">
            Bandingkan Gym Sekitar Tel-U
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#9CA399]">
            Pilih dua gym mitra untuk membandingkan tarif mahasiswa, rack alat, dan fasilitas penunjang.
          </p>
        </div>
        {ready && (
          <button
            type="button"
            onClick={reset}
            className="text-xs font-semibold text-[#EF4444] hover:underline cursor-pointer"
          >
            Reset Pilihan
          </button>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 p-4 text-xs font-semibold text-[#FCA5A5]"
        >
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#242723] bg-[#141614] p-12 text-center text-xs text-[#9CA399]">
          Memuat daftar gym...
        </div>
      ) : (
        <>
          {/* 2-Gym Selector Grid */}
          <div className="grid gap-5 md:grid-cols-2">
            {selectedIds.map((selectedId, index) => {
              const currentGym = selectedId ? gymsList.find((g) => g.id === selectedId) : null;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#242723] bg-[#141614] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C8379]">
                        Opsi Pilihan {index + 1}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-[#F4F5F3]">
                        {currentGym ? currentGym.name : `Pilih Gym ${index + 1}`}
                      </h2>
                    </div>
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#B8F552] text-[#0B0C0B] text-xs font-bold">
                      {index + 1}
                    </span>
                  </div>

                  <select
                    value={selectedId ?? ""}
                    onChange={(event) => selectGym(index as 0 | 1, event.target.value)}
                    className="mt-4 w-full rounded-xl border border-[#262A24] bg-[#0E100E] px-3.5 py-2.5 text-sm font-semibold text-[#F4F5F3] outline-none transition focus:border-[#B8F552] cursor-pointer"
                  >
                    <option value="" className="bg-[#141614]">Pilih Gym {index + 1}...</option>
                    {gymsList.map((gym) => (
                      <option
                        key={gym.id}
                        value={gym.id}
                        disabled={gym.id === selectedIds[index === 0 ? 1 : 0]}
                        className="bg-[#141614]"
                      >
                        {gym.name} ({gym.location} • {gym.monthly})
                      </option>
                    ))}
                  </select>

                  {currentGym && (
                    <div className="mt-4 flex items-center justify-between border-t border-[#1E211D] pt-3 text-xs">
                      <span className="rounded-lg bg-[#B8F552] px-2.5 py-1 text-xs font-bold text-[#0B0C0B] tabular-nums">
                        {currentGym.match}% Match
                      </span>
                      <span className="font-bold text-[#F4F5F3] tabular-nums">
                        {currentGym.monthly} <span className="text-[#7C8379] font-normal">/ bln</span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Comparison Result Matrix */}
          {ready ? (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-[#F4F5F3] mb-4">Hasil Perbandingan Parameter</h2>
              <div className="overflow-hidden rounded-2xl border border-[#242723] bg-[#141614]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#1E211D] bg-[#161915]">
                        <th className="p-4 text-xs font-bold uppercase tracking-wider text-[#7C8379] w-1/4">
                          Kriteria
                        </th>
                        {selectedGyms.map((gym) => (
                          <th key={gym!.id} className="p-4 font-bold text-[#F4F5F3] w-3/8 text-base">
                            {gym!.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1A1D18]">
                      {rows.map((row) => (
                        <tr key={row.label} className="hover:bg-[#181B16]/50 transition">
                          <th className="p-4 text-xs font-bold uppercase tracking-wide text-[#9CA399] bg-[#141614]">
                            {row.label}
                          </th>
                          {selectedGyms.map((gym) => (
                            <td
                              key={gym!.id}
                              className={`p-4 text-xs leading-relaxed ${
                                row.label === "Match Score"
                                  ? "font-bold text-base text-[#B8F552] tabular-nums"
                                  : row.label.includes("Bulanan") || row.label.includes("Harian")
                                  ? "font-bold text-sm text-[#F4F5F3] tabular-nums"
                                  : "text-[#D5DBD1]"
                              }`}
                            >
                              {row.get(gym!)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-[#242723] bg-[#141614] p-12 text-center">
              <Icon name="swap" size={28} className="mx-auto text-[#7C8379] mb-3" />
              <p className="text-sm font-bold text-[#F4F5F3]">Pilih dua gym untuk mulai membandingkan.</p>
              <p className="mt-1 text-xs text-[#7C8379]">Tabel spesifikasi detail akan muncul seketika.</p>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default function StudentComparePage() {
  return (
    <StudentLayout>
      <Suspense
        fallback={
          <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-center text-xs text-[#9CA399]">
            Memuat halaman perbandingan...
          </main>
        }
      >
        <StudentCompareContent />
      </Suspense>
    </StudentLayout>
  );
}

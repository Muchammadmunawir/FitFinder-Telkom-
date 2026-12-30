"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GymCard } from "@/components/student/GymCard";
import { StudentLayout } from "@/components/student/StudentLayout";
import { useStudent } from "@/context/StudentContext";
import { Icon } from "@/components/ui/Icon";
import { Gym } from "@/lib/fitfinder-data";

export default function StudentSavedPage() {
  const { savedIds } = useStudent();
  const [gymList, setGymList] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    async function loadGyms() {
      setErrorMsg(null);
      try {
        const res = await fetch("/api/gyms");
        const json = await res.json();
        if (!res.ok || !json.success || !Array.isArray(json.data)) {
          setErrorMsg(json.error || "Gagal memuat daftar gym tersimpan.");
          return;
        }
        setGymList(json.data);
      } catch (err) {
        console.error("Failed to load gyms:", err);
        setErrorMsg("Terjadi gangguan koneksi ke server.");
      } finally {
        setLoading(false);
      }
    }
    loadGyms();
  }, []);

  const savedGyms = gymList.filter((gym) => savedIds.includes(gym.id));

  return (
    <StudentLayout>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#1E211D] pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F3]">
              Gym yang Kamu Simpan{" "}
              <span className="text-base font-normal text-[#7C8379] tabular-nums">
                ({savedGyms.length})
              </span>
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9CA399]">
              Daftar gym favorit mahasiswa untuk dipantau ketersediaan slot dan harganya.
            </p>
          </div>

          {savedGyms.length >= 2 && (
            <Link
              href="/student/compare"
              className="px-4 py-2.5 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-xs font-bold hover:bg-[#C8F872] transition inline-flex items-center gap-1.5"
            >
              <Icon name="swap" size={14} />
              <span>Bandingkan Gym Tersimpan</span>
            </Link>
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
            Memuat gym tersimpan...
          </div>
        ) : savedGyms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedGyms.map((gym) => (
              <GymCard key={gym.id} gym={gym} showMatchScore={true} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#242723] bg-[#141614] p-12 text-center">
            <Icon name="bookmark" size={32} className="mx-auto text-[#7C8379] mb-3" />
            <p className="text-base font-bold text-[#F4F5F3]">Belum ada gym yang disimpan.</p>
            <p className="mt-1 text-xs text-[#9CA399] max-w-sm mx-auto">
              Klik ikon bookmark pada kartu gym di halaman utama untuk menyimpan gym favoritmu di sini.
            </p>
            <Link
              href="/student/home"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-xs font-bold hover:bg-[#C8F872] transition"
            >
              <span>Jelajahi Gym Sekarang</span>
            </Link>
          </div>
        )}
      </main>
    </StudentLayout>
  );
}

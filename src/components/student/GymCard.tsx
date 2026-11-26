"use client";

import Image from "next/image";
import Link from "next/link";
import type { Gym } from "@/lib/fitfinder-data";
import { useStudent } from "@/context/StudentContext";
import { Icon } from "@/components/ui/Icon";

function formatDistance(distance: string) {
  return distance
    .replace("from Gate 2 Telkom University", "dari Gate 2 Tel-U")
    .replace("from Telkom (Motorcycle 3 min)", "dari Tel-U • 3 mnt motor")
    .replace("from Telkom Dormitories", "dari asrama Tel-U")
    .replace(/\b(\d+)(m|km)\b/g, "$1 $2");
}

export function GymCard({
  gym,
  showMatchScore = true,
  recommendation,
}: {
  gym: Gym;
  showMatchScore?: boolean;
  recommendation?: string;
}) {
  const { savedIds, toggleSaved } = useStudent();
  const saved = savedIds.includes(gym.id);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#242723] bg-[#141614] hover:border-[#383E34] transition flex flex-col justify-between">
      <div>
        {/* Photo Box */}
        <div className="relative h-44 overflow-hidden bg-[#1B1E19] sm:h-48">
          {gym.image ? (
            <Image
              src={gym.image}
              alt={gym.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[#181B16] text-xs text-[#7C8379]">
              Foto gym belum tersedia
            </div>
          )}

          {/* Top Left Bookmark Button */}
          <button
            type="button"
            aria-label={saved ? `Hapus ${gym.name} dari gym tersimpan` : `Simpan ${gym.name}`}
            aria-pressed={saved}
            onClick={() => toggleSaved(gym.id)}
            className={`absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-xl backdrop-blur-md border transition cursor-pointer ${
              saved
                ? "border-[#B8F552] bg-[#B8F552] text-[#0B0C0B]"
                : "border-[#242723] bg-[#0E100E]/80 text-[#F4F5F3] hover:border-[#383E34]"
            }`}
          >
            <Icon name="bookmark" size={16} className={saved ? "fill-current" : ""} />
          </button>

          {/* Top Right Match Score / Highlight Badge */}
          {showMatchScore && (
            <div className="absolute right-3 top-3 flex items-center gap-1.5">
              {gym.accent && (
                <span className="px-2 py-0.5 rounded-lg bg-[#0E100E]/85 backdrop-blur-md border border-[#262A24] text-[10px] font-semibold text-[#F4F5F3]">
                  {gym.accent}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-[#B8F552] text-[#0B0C0B] text-xs font-bold tabular-nums shadow-sm">
                {gym.match}% Match
              </span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-3.5">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#9CA399]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#F4F5F3]">
                <Icon name="star" size={13} className="text-[#B8F552] fill-current" />
                <span>{gym.rating}</span>
                <span className="text-[#7C8379]">({gym.reviews})</span>
              </span>
              <span>•</span>
              <span className="text-[#C5CBC0]">{gym.location}</span>
            </div>

            <Link href={`/student/gym/${gym.id}`}>
              <h3 className="mt-1 text-lg font-bold text-[#F4F5F3] group-hover:text-[#B8F552] transition-colors leading-snug">
                {gym.name}
              </h3>
            </Link>

            <p className="mt-1 flex items-center gap-1 text-xs text-[#7C8379] truncate">
              <Icon name="map-pin" size={12} className="shrink-0 text-[#9CA399]" />
              <span className="truncate">{formatDistance(gym.distance)}</span>
            </p>
          </div>

          {/* Price Box */}
          <div className="flex items-center justify-between border-y border-[#1E211D] py-2.5">
            <div>
              <span className="block text-[11px] text-[#7C8379]">Membership Bulanan</span>
              <strong className="block text-base font-bold text-[#F4F5F3] tabular-nums">
                {gym.monthly}
              </strong>
            </div>
            <div className="text-right">
              <span className="block text-[11px] text-[#7C8379]">Tarif Harian</span>
              <span className="block text-sm font-semibold text-[#C5CBC0] tabular-nums">
                {gym.daily}
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {gym.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md border border-[#242723] bg-[#161915] text-[11px] text-[#A7AEA3]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Match Reason or Recommendation Notice */}
          {recommendation && (
            <p className="rounded-lg border border-[#B8F552]/20 bg-[#B8F552]/10 px-3 py-2 text-xs text-[#B8F552] leading-relaxed">
              {recommendation}
            </p>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 flex items-center gap-2">
        <Link
          href={`/student/compare?add=${gym.id}`}
          className="flex-1 text-center py-2 px-3 rounded-xl border border-[#262A24] bg-[#1A1D18] text-xs font-semibold text-[#F4F5F3] hover:bg-[#222720] hover:border-[#383E34] transition-colors inline-flex items-center justify-center gap-1.5"
        >
          <Icon name="swap" size={13} className="text-[#9CA399]" />
          <span>Bandingkan</span>
        </Link>
        <Link
          href={`/student/gym/${gym.id}`}
          className="flex-1 text-center py-2 px-3 rounded-xl bg-[#B8F552] text-xs font-bold text-[#0B0C0B] hover:bg-[#C8F872] transition-colors inline-flex items-center justify-center gap-1.5"
        >
          <span>Detail &amp; Kontak</span>
          <Icon name="arrow-right" size={13} />
        </Link>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OwnerLayout } from "@/components/owner/OwnerLayout";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { clearSession } from "@/lib/auth-session";

type OwnerProfile = {
  name: string;
  email: string;
  phone: string;
  gymName: string;
  avatar: string;
};

const defaultProfile: OwnerProfile = {
  name: "Taufik Owner",
  email: "partner@titanpower.id",
  phone: "+62 812-3456-7890",
  gymName: "Titan Power Sukabirus",
  avatar: "",
};

export default function OwnerProfilePage() {
  const router = useRouter();
  const [draft, setDraft] = useState<OwnerProfile>(defaultProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("fitfinder-owner-profile");
    if (!stored) return;
    const timer = window.setTimeout(() => {
      try {
        setDraft({ ...defaultProfile, ...(JSON.parse(stored) as Partial<OwnerProfile>) });
      } catch {
        return;
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const update = (field: keyof OwnerProfile, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const saveProfile = () => {
    window.localStorage.setItem("fitfinder-owner-profile", JSON.stringify(draft));
    setSaved(true);
  };

  const handlePhoto = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update("avatar", String(reader.result));
    reader.readAsDataURL(file);
  };

  const initials = draft.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <OwnerLayout>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        {/* Header Breadcrumb */}
        <div className="mb-6 flex flex-col gap-2 border-b border-[#1E211D] pb-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F3]">
            Profil Pengelola &amp; Kontak Bisnis
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#9CA399]">
            Kelola profil pemilik gym, nomor WhatsApp reservasi mahasiswa, dan pengaturan akun.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Partner Credential Card & Security Actions */}
          <div className="space-y-5 lg:col-span-5">
            {/* Credential Card */}
            <Card className="border border-[#242723] bg-[#141614] p-6 shadow-none">
              <div className="flex items-center justify-between border-b border-[#1E211D] pb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8F552]/40 bg-[#B8F552]/15 px-3 py-0.5 text-[10px] font-bold text-[#B8F552]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8F552]" />
                  VERIFIED PARTNER
                </span>
                <span className="text-xs text-[#7C8379]">Tel-U Fitness Network</span>
              </div>

              <div className="mt-6 flex flex-col items-center text-center">
                <div className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-2xl border border-[#262A24] bg-[#1B1E19] text-2xl font-bold text-[#B8F552]">
                  {draft.avatar ? (
                    <Image
                      src={draft.avatar}
                      alt="Foto profil owner"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>

                <h2 className="mt-3.5 text-lg font-bold text-[#F4F5F3]">{draft.name}</h2>
                <p className="text-xs font-semibold text-[#B8F552]">{draft.gymName}</p>
                <p className="mt-0.5 text-xs text-[#7C8379]">{draft.email}</p>

                <div className="mt-4">
                  <label
                    htmlFor="owner-photo"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#262A24] bg-[#181B16] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F3] transition hover:border-[#383E34]"
                  >
                    <Icon name="upload" size={14} /> Ganti Foto
                  </label>
                  <input
                    id="owner-photo"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => handlePhoto(event.target.files?.[0])}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl border border-[#242723] bg-[#0E100E] p-3.5 text-xs">
                <div className="flex items-center justify-between text-[#7C8379]">
                  <span>Status Kemitraan:</span>
                  <span className="font-bold text-[#B8F552]">Aktif &amp; Terverifikasi</span>
                </div>
                <div className="flex items-center justify-between text-[#7C8379]">
                  <span>Wilayah Operasional:</span>
                  <span className="font-semibold text-[#F4F5F3]">Bandung Selatan (Tel-U)</span>
                </div>
                <div className="flex items-center justify-between text-[#7C8379]">
                  <span>Hotline Reservasi:</span>
                  <span className="font-semibold font-mono text-[#F4F5F3]">{draft.phone}</span>
                </div>
              </div>
            </Card>

            {/* Account Settings / Security Card */}
            <Card className="border border-[#242723] bg-[#141614] p-5 shadow-none">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#181B16] border border-[#262A24] text-[#B8F552]">
                  <Icon name="lock" size={16} />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[#F4F5F3]">Keamanan Akun Mitra</h3>
                  <p className="text-xs text-[#7C8379]">Kelola sesi login aktif untuk portal pengelola gym.</p>
                </div>
              </div>

              <div className="mt-4 divide-y divide-[#1E211D] border-t border-[#1E211D]">
                <div className="flex items-center justify-between gap-4 py-2.5 text-xs">
                  <div>
                    <p className="font-semibold text-[#F4F5F3]">Email Bisnis</p>
                    <p className="text-[#7C8379]">Laporan mingguan &amp; telemetry</p>
                  </div>
                  <span className="rounded-md bg-[#B8F552]/15 border border-[#B8F552]/30 px-2 py-0.5 text-[10px] font-bold text-[#B8F552]">
                    TERVERIFIKASI
                  </span>
                </div>
              </div>
            </Card>

            {/* Log Out Button */}
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                clearSession();
                router.replace("/auth/login-owner");
              }}
              className="flex w-full items-center justify-center gap-2 border-[#EF4444]/30 bg-[#141614] py-3 text-xs font-bold text-[#EF4444] hover:bg-[#EF4444]/10"
            >
              <Icon name="arrow-left" size={15} /> Keluar (Log Out)
            </Button>
          </div>

          {/* Right Column: Edit Profile Form */}
          <div className="space-y-5 lg:col-span-7">
            <Card className="border border-[#242723] bg-[#141614] p-6 shadow-none">
              <div className="border-b border-[#1E211D] pb-4">
                <h2 className="text-base font-bold text-[#F4F5F3]">Edit Profil Pengelola Gym</h2>
                <p className="text-xs text-[#7C8379]">
                  Data ini digunakan oleh mahasiswa saat menghubungi tempat latihan melalui tombol WhatsApp.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <Input
                  label="Nama Pengelola / Owner"
                  icon="user"
                  value={draft.name}
                  onChange={(event) => update("name", event.target.value)}
                />
                <Input
                  label="Email Bisnis / Mitra"
                  icon="mail"
                  type="email"
                  value={draft.email}
                  onChange={(event) => update("email", event.target.value)}
                />
                <Input
                  label="Nomor WhatsApp Hotline Gym"
                  icon="phone"
                  type="tel"
                  value={draft.phone}
                  onChange={(event) => update("phone", event.target.value)}
                />
                <Input
                  label="Nama Tempat Gym"
                  icon="building"
                  value={draft.gymName}
                  onChange={(event) => update("gymName", event.target.value)}
                />
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#1E211D] pt-4">
                <p className="text-xs text-[#7C8379]">
                  {saved ? "✓ Perubahan profil disimpan." : "Perubahan belum disimpan."}
                </p>
                <Button
                  type="button"
                  onClick={saveProfile}
                  className="px-6 py-2.5 text-xs font-bold"
                >
                  {saved ? "✓ Tersimpan" : "Simpan Profil"}
                </Button>
              </div>
            </Card>

            {/* Guidance Card */}
            <Card className="border border-[#242723] bg-[#141614] p-5 shadow-none">
              <div className="flex items-start gap-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#181B16] border border-[#262A24] text-[#B8F552]">
                  <Icon name="spark" size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4F5F3]">Panduan Mitra FitFinder Telkom</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#9CA399]">
                    Pastikan nomor WhatsApp aktif untuk menerima kontak reservasi langsung dari mahasiswa Telkom University. Nomor yang tertera di profil akan otomatis dihubungkan ke tombol reservasi pada halaman detail gym.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </OwnerLayout>
  );
}

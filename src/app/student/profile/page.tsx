"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StudentLayout } from "@/components/student/StudentLayout";
import { useStudent, type StudentProfile } from "@/context/StudentContext";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { clearSession } from "@/lib/auth-session";

export default function StudentProfilePage() {
  const router = useRouter();
  const { profile, updateProfile } = useStudent();
  const [draft, setDraft] = useState<StudentProfile>(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDraft(profile), 0);
    return () => window.clearTimeout(timer);
  }, [profile]);

  const update = (field: keyof StudentProfile, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const saveProfile = () => {
    updateProfile(draft);
    setSaved(true);
  };

  const handlePhoto = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update("avatar", String(reader.result));
    reader.readAsDataURL(file);
  };

  const initials = draft.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <StudentLayout>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        <div className="mb-6 flex flex-col gap-2 border-b border-[#1E211D] pb-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F3]">
            Profil Mahasiswa &amp; KTM Pass
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#9CA399]">
            Kelola data akun, verifikasi KTM Telkom University, dan preferensi pencarian gym.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Digital Student Pass Card */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-6 text-[#F4F5F3] relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#1E211D] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#B8F552] text-xs font-bold text-[#0B0C0B]">
                    TLU
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#F4F5F3]">
                      Telkom University
                    </h2>
                    <p className="text-[10px] text-[#B8F552] font-semibold">DIGITAL GYM PASS</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#B8F552]/15 border border-[#B8F552]/30 px-2.5 py-0.5 text-[10px] font-bold text-[#B8F552]">
                  ACTIVE PASS
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#262A24] bg-[#1A1D18] text-xl font-bold text-[#B8F552]">
                  {draft.avatar ? (
                    <Image
                      src={draft.avatar}
                      alt="Foto profil student"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#F4F5F3]">{draft.name}</h3>
                  <p className="text-xs text-[#9CA399]">{draft.program}</p>
                  <p className="text-xs font-mono text-[#B8F552] mt-0.5 tabular-nums">
                    NIM: {draft.studentId}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#0E100E] p-3.5 border border-[#242723] text-xs space-y-2">
                <div className="flex justify-between items-center text-[#9CA399]">
                  <span>Domain Kampus:</span>
                  <span className="font-semibold text-[#F4F5F3]">@telkomuniversity.ac.id</span>
                </div>
                <div className="flex justify-between items-center text-[#9CA399]">
                  <span>Diskon KTM Mitra:</span>
                  <span className="font-bold text-[#B8F552]">Aktif (15% - 20% Off)</span>
                </div>
              </div>
            </div>

            {/* Account Settings / Security Card */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-5">
              <div className="flex items-start gap-3 mb-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#1A1D18] border border-[#262A24] text-[#B8F552]">
                  <Icon name="lock" size={16} />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#F4F5F3]">Keamanan Akun &amp; Sesi</h2>
                  <p className="text-xs text-[#7C8379]">Sesi login tersimpan aman dengan enkripsi cookie.</p>
                </div>
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  clearSession();
                  router.replace("/auth/login-student");
                }}
                className="w-full flex items-center justify-center gap-2 border-[#EF4444]/30 text-[#EF4444] hover:bg-[#EF4444]/10 py-2.5"
              >
                <Icon name="arrow-left" size={15} /> Keluar (Log Out)
              </Button>
            </div>
          </div>

          {/* Right Column: Edit Profile Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-6 sm:p-7">
              <div className="flex items-center gap-4 pb-6 border-b border-[#1E211D]">
                <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[#1A1D18] border border-[#262A24] text-xl font-bold text-[#B8F552]">
                  {draft.avatar ? (
                    <Image
                      src={draft.avatar}
                      alt="Foto profil student"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#F4F5F3]">Foto Profil Mahasiswa</h2>
                  <p className="mt-0.5 text-xs text-[#7C8379]">
                    Gunakan foto formal atau foto KTM agar mudah diverifikasi pemilik gym.
                  </p>
                  <label
                    htmlFor="student-photo"
                    className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#262A24] bg-[#1A1D18] px-3 py-1.5 text-xs font-semibold text-[#F4F5F3] hover:border-[#383E34] transition"
                  >
                    <Icon name="upload" size={14} /> Ganti Foto
                  </label>
                  <input
                    id="student-photo"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => handlePhoto(event.target.files?.[0])}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <Input
                  label="Nama Lengkap"
                  icon="user"
                  value={draft.name}
                  onChange={(event) => update("name", event.target.value)}
                />
                <Input
                  label="Email Kampus"
                  icon="mail"
                  type="email"
                  value={draft.email}
                  onChange={(event) => update("email", event.target.value)}
                />
                <Input
                  label="NIM / Student ID"
                  icon="id-card"
                  value={draft.studentId}
                  onChange={(event) => update("studentId", event.target.value)}
                />
                <Input
                  label="Program Studi / Fakultas"
                  icon="building"
                  value={draft.program}
                  onChange={(event) => update("program", event.target.value)}
                />
                <Input
                  label="Nomor WhatsApp / Telepon"
                  icon="phone"
                  type="tel"
                  value={draft.phone}
                  onChange={(event) => update("phone", event.target.value)}
                />
              </div>

              <Button
                type="button"
                onClick={saveProfile}
                className="mt-6 w-full py-3 text-sm font-bold"
              >
                {saved ? "✓ Perubahan Tersimpan" : "Simpan Info Akun"}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </StudentLayout>
  );
}

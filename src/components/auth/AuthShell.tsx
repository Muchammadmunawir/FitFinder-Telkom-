"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { setSession } from "@/lib/auth-session";

type Role = "student" | "owner";
type Mode = "login" | "register";

export function AuthShell({ role, mode }: { role: Role; mode: Mode }) {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [program, setProgram] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const isLogin = mode === "login";
  const loginHref = role === "student" ? "/auth/login-student" : "/auth/login-owner";
  const registerHref = role === "student" ? "/auth/register-student" : "/auth/register-owner";
  const destination = role === "student" ? "/student/home" : "/owner/dashboard";

  const fillDemo = (targetRole: Role) => {
    if (targetRole === "student") {
      setEmail("student@telkomuniversity.ac.id");
      setPassword("TelkomFit2025!");
    } else {
      setEmail("partner@titanpower.id");
      setPassword("TelkomFit2025!");
    }
    setErrorMsg(null);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isLogin && password !== confirmPassword) {
      setErrorMsg("Konfirmasi password tidak cocok.");
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, role }),
        });
        const data = await res.json();

        if (!res.ok) {
          setErrorMsg(data.error || "Login gagal. Cek kembali kredensial Anda.");
          setLoading(false);
          return;
        }

        setSession(data.user);

        setSuccessMsg("Berhasil masuk! Mengarahkan ke dashboard...");
        window.setTimeout(() => router.push(destination), 450);
      } else {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fullName.trim(),
            email: email.trim(),
            password,
            role,
            studentId: role === "student" ? studentId.trim() || undefined : undefined,
            program: role === "student" ? program.trim() || undefined : undefined,
            phone: phone.trim() || undefined,
          }),
        });
        const data = await res.json();

        if (!res.ok) {
          setErrorMsg(data.error || "Gagal membuat akun.");
          setLoading(false);
          return;
        }

        setSession(data.user);
        setSuccessMsg("Akun berhasil dibuat! Mengarahkan ke dashboard...");
        window.setTimeout(() => router.push(destination), 450);
      }
    } catch {
      setErrorMsg("Terjadi gangguan koneksi ke server backend.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#0B0C0B] text-[#F4F5F3] lg:grid lg:grid-cols-12 selection:bg-[#B8F552] selection:text-[#0B0C0B]">
      {/* Desktop Left Editorial Showcase Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#111310] border-r border-[#1E211D] p-12 text-[#F4F5F3] lg:col-span-5 lg:flex xl:col-span-5 xl:p-16">
        {/* Subtle geometric pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(#B8F552 1px, transparent 1px), radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "0 0, 12px 12px",
          }}
        />

        {/* Top Brand Header */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#B8F552] text-[#0B0C0B]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <span className="text-base font-bold tracking-tight text-[#F4F5F3]">
                FitFinder<span className="text-[#B8F552]">.tel</span>
              </span>
              <p className="text-[10px] text-[#7C8379]">Kawasan Telkom University</p>
            </div>
          </Link>
        </div>

        {/* Center Editorial Manifesto */}
        <div className="relative z-10 my-auto py-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8F552]/30 bg-[#B8F552]/10 px-3 py-1 text-[10px] font-bold text-[#B8F552]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8F552]" />
            TEL-U CAMPUS FITNESS SYSTEM
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#F4F5F3] xl:text-4xl">
            {isLogin
              ? "Disiplin Latihan. Kemudahan Kampus."
              : "Temukan Tempat Latihan Idealmu."}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#9CA399]">
            Platform terpadu pencocokan gym, inventaris alat angkat beban, dan tarif khusus mahasiswa di sekitar Telkom University (Sukapura, Sukabirus, Ciganitri, Bojongsoang).
          </p>

          <div className="mt-8 space-y-4 border-t border-[#1E211D] pt-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#B8F552] text-[10px] font-bold text-[#0B0C0B]">
                ✓
              </span>
              <div>
                <p className="text-xs font-bold text-[#F4F5F3]">KTM Telkom Direct Discount</p>
                <p className="text-[11px] text-[#9CA399]">Diskon 15-20% langsung di seluruh gym mitra dengan validasi KTM terverifikasi.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#B8F552] text-[10px] font-bold text-[#0B0C0B]">
                ✓
              </span>
              <div>
                <p className="text-xs font-bold text-[#F4F5F3]">4 Zona Kampus Terintegrasi</p>
                <p className="text-[11px] text-[#9CA399]">Sukapura, Sukabirus, Ciganitri, dan Bojongsoang dengan jarak jalan kaki &amp; motor.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#B8F552] text-[10px] font-bold text-[#0B0C0B]">
                ✓
              </span>
              <div>
                <p className="text-xs font-bold text-[#F4F5F3]">Inventaris Alat Latihan Real-Time</p>
                <p className="text-[11px] text-[#9CA399]">Kalkulasi kecocokan alat (Olympic Barbell, Squat Rack, Dumbbell 40kg) sesuai program latihan.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Platform Status */}
        <div className="relative z-10 flex items-center justify-between border-t border-[#1E211D] pt-6 text-[11px] text-[#7C8379]">
          <span>Telkom University South Precinct</span>
          <span className="font-mono text-[10px] text-[#B8F552]">POSTGRESQL LIVE</span>
        </div>
      </div>

      {/* Right Side Form Panel */}
      <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-12 lg:col-span-7 lg:px-16 xl:col-span-7 xl:px-24">
        {/* Mobile Top Navbar (hidden on desktop) */}
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#B8F552] text-sm font-bold text-[#0B0C0B]">
              F
            </span>
            <span className="text-xs font-bold tracking-tight text-[#F4F5F3]">
              FitFinder<span className="text-[#B8F552]">.tel</span>
            </span>
          </Link>
          <span className="rounded-full bg-[#1A1D18] border border-[#262A24] px-2.5 py-1 text-[10px] font-bold text-[#A7AEA3]">
            {role === "student" ? "STUDENT PASS" : "PARTNER PORTAL"}
          </span>
        </div>

        <div className="mx-auto w-full max-w-md">
          {/* Back link & heading */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9CA399] hover:text-[#F4F5F3] transition"
            >
              <Icon name="arrow-left" size={14} /> Kembali ke Beranda
            </Link>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4F5F3] sm:text-4xl">
              {isLogin ? "Welcome Back." : "Find Your Fit."}
            </h1>
            <p className="mt-1 text-sm text-[#9CA399]">
              {isLogin
                ? `Masuk ke akun ${role === "student" ? "Mahasiswa Telkom" : "Mitra Gym"} Anda.`
                : `Daftar akun baru untuk mengakses ekosistem kebugaran Telkom University.`}
            </p>
          </div>

          {/* Role Switch Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-xl border border-[#242723] bg-[#141614] p-1 text-xs font-bold">
            <Link
              href={mode === "login" ? "/auth/login-student" : "/auth/register-student"}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-center transition ${
                role === "student"
                  ? "bg-[#B8F552] text-[#0B0C0B]"
                  : "text-[#9CA399] hover:text-[#F4F5F3]"
              }`}
            >
              <span>{isLogin ? "Student Pass" : "Daftar Mahasiswa"}</span>
            </Link>
            <Link
              href={mode === "login" ? "/auth/login-owner" : "/auth/register-owner"}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-center transition ${
                role === "owner"
                  ? "bg-[#B8F552] text-[#0B0C0B]"
                  : "text-[#9CA399] hover:text-[#F4F5F3]"
              }`}
            >
              <span>{isLogin ? "Gym Owner" : "Daftar Pemilik Gym"}</span>
            </Link>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 p-3.5 text-xs font-semibold text-[#EF4444]">
              <Icon name="x" size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Success Banner */}
          {successMsg && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#B8F552]/40 bg-[#B8F552]/15 p-3.5 text-xs font-semibold text-[#B8F552]">
              <Icon name="check" size={16} className="shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Info Banner (e.g. Forgot Password) */}
          {infoMsg && (
            <div
              role="status"
              className="mb-4 flex items-start justify-between gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-3.5 text-xs text-[#BAE6FD]"
            >
              <span>{infoMsg}</span>
              <button
                type="button"
                onClick={() => setInfoMsg(null)}
                aria-label="Tutup pesan"
                className="shrink-0 text-[#7DD3FC] hover:text-[#F4F5F3] cursor-pointer"
              >
                <Icon name="x" size={14} />
              </button>
            </div>
          )}

          {/* Main Auth Form */}
          <form
            onSubmit={submit}
            className="rounded-2xl border border-[#242723] bg-[#141614] p-6 sm:p-7 shadow-none"
          >
            {!isLogin && (
              <div className="space-y-4">
                <Input
                  label="Nama Lengkap"
                  icon="user"
                  name="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Arya Pratama"
                  required
                />
                <Input
                  label={role === "student" ? "Email Kampus (@telkomuniversity.ac.id)" : "Email Bisnis / Gym"}
                  icon="mail"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === "student" ? "student@telkomuniversity.ac.id" : "owner@fitfinder.id"}
                  required
                />
                {role === "student" && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label="NIM / Student ID"
                      icon="id-card"
                      name="studentId"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="1301223049"
                    />
                    <Input
                      label="Program Studi"
                      icon="building"
                      name="program"
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      placeholder="S1 Informatika"
                    />
                  </div>
                )}
                <Input
                  label="Nomor WhatsApp (Opsional)"
                  icon="phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+62 812-3456-7890"
                />
              </div>
            )}

            {isLogin && (
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C8379]">
                      {role === "student" ? "EMAIL MAHASISWA TELKOM" : "BUSINESS EMAIL"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInfoMsg(
                          "Fitur reset password otomatis sedang disiapkan. Untuk saat ini, silakan hubungi admin FitFinder Telkom atau gunakan tombol kredensial demo di bawah."
                        )
                      }
                      className="text-xs text-[#7C8379] hover:text-[#B8F552] transition cursor-pointer"
                    >
                      Lupa password?
                    </button>
                  </div>
                  <Input
                    label=""
                    icon="mail"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={role === "student" ? "student@telkomuniversity.ac.id" : "partner@titanpower.id"}
                    required
                  />
                </div>
              </div>
            )}

            <div className="mt-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7C8379] mb-1.5">
                PASSWORD
              </span>
              <Input
                label=""
                icon="lock"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isLogin ? "••••••••••••" : "Min. 8 karakter"}
                required
                action={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password"
                    className="cursor-pointer text-[#7C8379] hover:text-[#F4F5F3]"
                  >
                    <Icon name="eye" size={18} />
                  </button>
                }
              />
            </div>

            {!isLogin && (
              <div className="mt-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7C8379] mb-1.5">
                  KONFIRMASI PASSWORD
                </span>
                <Input
                  label=""
                  icon="lock"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  required
                />
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold bg-[#B8F552] text-[#0B0C0B] hover:bg-[#C8F872]"
            >
              <span>{loading ? "Memproses..." : isLogin ? "Log In" : "Buat Akun"}</span>
              <Icon name="arrow-right" size={16} />
            </Button>

            {/* Quick Demo Credentials Fill (Mandatory for Playwright E2E Tests) */}
            {isLogin && (
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#242723] bg-[#0E100E] px-3.5 py-2.5 text-xs text-[#9CA399]">
                <span className="text-[#7C8379]">Demo Kredensial:</span>
                <button
                  type="button"
                  onClick={() => fillDemo(role)}
                  className="font-bold text-[#B8F552] hover:underline cursor-pointer"
                >
                  Isi Kredensial Demo {role === "student" ? "Mahasiswa" : "Owner"}
                </button>
              </div>
            )}

            {!isLogin && (
              <p className="mt-4 text-center text-[11px] leading-relaxed text-[#7C8379]">
                Dengan mengklik &quot;Buat Akun&quot;, Anda menyetujui Ketentuan Layanan &amp; Kebijakan Privasi FitFinder Telkom.
              </p>
            )}
          </form>

          {/* Bottom Switch Mode Link */}
          <p className="mt-6 text-center text-xs text-[#9CA399]">
            {isLogin ? "Belum memiliki akun?" : "Sudah memiliki akun?"}{" "}
            <Link
              href={isLogin ? registerHref : loginHref}
              className="font-bold text-[#B8F552] underline underline-offset-4 hover:text-[#C8F872]"
            >
              {isLogin ? "Daftar sekarang." : "Masuk di sini."}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

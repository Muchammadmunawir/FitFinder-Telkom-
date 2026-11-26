import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudentLayout } from "@/components/student/StudentLayout";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { prisma } from "@/lib/prisma";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return [
    { id: "barbell-house" },
    { id: "nusantara" },
    { id: "titan" },
  ];
}

export default async function StudentGymDetailPage({ params }: Props) {
  const { id } = await params;

  // Search by slug first, or parsed integer id
  const isNum = /^\d+$/.test(id);
  const gym = await prisma.gym.findFirst({
    where: isNum
      ? { OR: [{ id: parseInt(id, 10) }, { slug: id }] }
      : { slug: id },
    include: {
      owner: {
        select: { name: true, phone: true, email: true },
      },
      equipments: {
        include: { equipment: true },
      },
      facilities: true,
    },
  });

  if (!gym) notFound();

  // Prepare contact WhatsApp link
  const rawPhone = gym.owner.phone || "081234567890";
  const cleanPhone = rawPhone.replace(/\D/g, "").replace(/^0/, "62");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Halo ${gym.name}, saya mahasiswa Telkom University ingin bertanya tentang paket membership dan fasilitas gym.`
  )}`;

  const dailyFormatted = `Rp ${Number(gym.dailyPrice).toLocaleString("id-ID")}`;
  const monthlyFormatted = `Rp ${Number(gym.monthlyPrice).toLocaleString("id-ID")}`;

  return (
    <StudentLayout>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/student/home"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#9CA399] transition hover:text-[#F4F5F3]"
          >
            <Icon name="arrow-left" size={16} /> Kembali ke Jelajah Gym
          </Link>
          <span className="hidden text-xs font-semibold text-[#7C8379] sm:inline">
            Telkom University Verified Gym Partner
          </span>
        </div>

        {/* Desktop Web 2-Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Content Column (Left: 8 Cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Gym Photo Hero Frame */}
            <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl border border-[#242723] bg-[#1B1E19]">
              {gym.image ? (
                <Image
                  src={gym.image}
                  alt={gym.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className="object-cover"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0B] via-[#0B0C0B]/40 to-transparent pointer-events-none" />
              {gym.accent && (
                <span className="absolute right-4 top-4 rounded-xl bg-[#0E100E]/85 backdrop-blur-md border border-[#262A24] px-3 py-1.5 text-xs font-bold text-[#F4F5F3]">
                  {gym.accent}
                </span>
              )}
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl font-black text-[#F4F5F3] sm:text-4xl">{gym.name}</h1>
                <p className="mt-1 text-xs font-medium text-[#9CA399]">
                  {gym.address} • {gym.distance}
                </p>
              </div>
            </div>

            {/* Quick Badges Row */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="lime">
                <Icon name="map-pin" size={13} />
                {gym.locationZone} • {gym.distance}
              </Badge>
              <Badge variant="dark">
                <Icon name="star" size={13} className="text-[#B8F552] fill-current" /> {Number(gym.rating).toFixed(1)} ({gym.reviewsCount} reviews)
              </Badge>
              {gym.ktmDiscount && <Badge variant="lime">Diskon KTM Aktif</Badge>}
            </div>

            {/* Gym Description Card */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#7C8379] mb-2">Tentang Gym</h2>
              <p className="text-sm leading-relaxed text-[#F4F5F3]">{gym.description}</p>
            </div>

            {/* Equipment Inventory */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#F4F5F3]">Peralatan Latihan Terverifikasi</h2>
                  <p className="text-xs text-[#9CA399]">
                    Peralatan gym yang diinspeksi untuk kebutuhan mahasiswa Telkom University.
                  </p>
                </div>
                <span className="rounded-lg bg-[#1A1D18] border border-[#262A24] px-2.5 py-1 text-xs font-bold tabular-nums text-[#B8F552]">
                  {gym.equipments.length} Alat
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {gym.equipments.map((eq) => (
                  <div
                    key={eq.id}
                    className="flex items-center gap-2 rounded-xl border border-[#242723] bg-[#181B16] p-3 text-xs font-medium text-[#F4F5F3]"
                  >
                    <span className="text-[#B8F552] font-bold">✓</span>
                    <span>{eq.detail || eq.equipment.equipmentName}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Supporting Facilities */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-6">
              <h2 className="text-base font-bold text-[#F4F5F3] mb-1">Fasilitas Pendukung</h2>
              <p className="text-xs text-[#9CA399] mb-4">
                Fasilitas penunjang kenyamanan sebelum atau sesudah jam kuliah.
              </p>
              <div className="flex flex-wrap gap-2">
                {gym.facilities.map((fac) => (
                  <span
                    key={fac.id}
                    className="px-3 py-1 rounded-lg border border-[#262A24] bg-[#1A1D18] text-xs font-medium text-[#C5CBC0]"
                  >
                    {fac.facilityName}
                  </span>
                ))}
              </div>
            </div>

            {/* Operations Hours */}
            <div className="rounded-2xl border border-[#242723] bg-[#141614] p-6">
              <div className="flex items-center gap-3.5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#1A1D18] border border-[#262A24] text-[#B8F552]">
                  <Icon name="clock" size={20} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#F4F5F3]">Jam Operasional (WIB)</h2>
                  <p className="text-xs text-[#9CA399]">
                    Buka pukul <strong className="text-[#F4F5F3]">{gym.openingHours} WIB</strong> — Tutup pukul <strong className="text-[#F4F5F3]">{gym.closingHours} WIB</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Booking & Pricing Column (Right: 4 Cols) */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#242723] bg-[#141614] p-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#B8F552]/15 border border-[#B8F552]/30 text-[10px] font-bold text-[#B8F552] uppercase tracking-wider">
                  TELKOM STUDENT RATES
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-[#F4F5F3]">Paket &amp; Akses Gym</h2>
              </div>

              {/* Pricing Cards */}
              <div className="space-y-3">
                <div className="rounded-xl border border-[#242723] bg-[#181B16] p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C8379]">Daily Pass</div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <strong className="text-2xl font-black text-[#F4F5F3] tabular-nums">{dailyFormatted}</strong>
                    <span className="text-xs text-[#7C8379]">/ kunjungan</span>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-[#B8F552] bg-[#181B16] p-4 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA399]">Student Monthly</span>
                    <span className="rounded-md bg-[#B8F552] px-2 py-0.5 text-[9px] font-black text-[#0B0C0B]">
                      HEMAT
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-1">
                    <strong className="text-2xl font-black text-[#F4F5F3] tabular-nums">{monthlyFormatted}</strong>
                    <span className="text-xs text-[#7C8379]">/ 30 hari</span>
                  </div>
                  <p className="mt-2 text-[11px] text-[#9CA399]">Akses gym tak terbatas untuk mahasiswa Telkom.</p>
                </div>
              </div>

              {/* KTM Discount Callout */}
              {gym.ktmDiscount && (
                <div className="rounded-xl bg-[#B8F552]/10 border border-[#B8F552]/25 p-3.5 text-xs text-[#F4F5F3]">
                  <p className="font-bold flex items-center gap-1.5 text-[#B8F552]">
                    <Icon name="check" size={14} className="text-[#B8F552]" />
                    KTM Telkom University Direct Discount
                  </p>
                  <p className="mt-1 text-[11px] text-[#9CA399] leading-relaxed">
                    Tunjukkan Kartu Tanda Mahasiswa (KTM) aktif saat kunjungan pertama untuk potongan harga langsung.
                  </p>
                </div>
              )}

              {/* Direct WhatsApp CTA */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B8F552] py-3.5 text-sm font-bold text-[#0B0C0B] hover:bg-[#C8F872] transition-colors shadow-md"
                >
                  <span>Hubungi Pengelola via WhatsApp</span>
                  <Icon name="arrow-right" size={16} />
                </a>

                <p className="text-center text-[11px] text-[#7C8379]">
                  Terhubung langsung dengan pengelola: <span className="font-semibold text-[#C5CBC0]">{gym.owner?.name || "Mitra Resmi"}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </StudentLayout>
  );
}

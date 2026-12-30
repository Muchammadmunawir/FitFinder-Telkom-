"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { OwnerLayout } from "@/components/owner/OwnerLayout";
import { StepForm } from "@/components/owner/StepForm";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { Toggle } from "@/components/ui/Toggle";

type MasterEquipment = { id: number; equipmentName: string };

const availableFacilitiesList = [
  { label: "Motor Area", detail: "Tempat parkir motor aman & luas", icon: "map-pin" as const },
  { label: "Car Parking", detail: "Area parkir mobil untuk pengunjung & member", icon: "map-pin" as const },
  { label: "AC", detail: "Pendingin ruangan di seluruh area latihan", icon: "cloud" as const },
  { label: "Hot Shower", detail: "Kamar mandi bersih dengan air hangat", icon: "grid" as const },
  { label: "Locker", detail: "Loker penyimpanan barang dengan gembok", icon: "lock" as const },
  { label: "Wi-Fi", detail: "Akses internet Wi-Fi untuk member aktif", icon: "cloud" as const },
  { label: "Water Refill", detail: "Dispenser air minum gratis untuk member", icon: "cloud" as const },
  { label: "Chalk Allowed", detail: "Lifting chalk diperbolehkan untuk powerlifting", icon: "spark" as const },
];

export default function OwnerProfileEditPage() {
  const [gymId, setGymId] = useState<number | null>(null);
  const [gymName, setGymName] = useState("");
  const [locationZone, setLocationZone] = useState("");
  const [daily, setDaily] = useState("");
  const [monthly, setMonthly] = useState("");
  const [ktmDiscount, setKtmDiscount] = useState(true);
  const [openingHours, setOpeningHours] = useState("07:00");
  const [closingHours, setClosingHours] = useState("22:00");
  const [photoUrl, setPhotoUrl] = useState("");

  const [masterEquipments, setMasterEquipments] = useState<MasterEquipment[]>([]);
  const [selectedEquipmentIds, setSelectedEquipmentIds] = useState<number[]>([]);
  const [activeFacilities, setActiveFacilities] = useState<string[]>([]);

  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [gymRes, eqRes] = await Promise.all([
          fetch("/api/owner/gym"),
          fetch("/api/equipments"),
        ]);

        const gymJson = await gymRes.json();
        const eqJson = await eqRes.json();

        if (eqJson.success && Array.isArray(eqJson.data)) {
          setMasterEquipments(eqJson.data);
        }

        if (gymJson.success && gymJson.data) {
          const g = gymJson.data;
          setGymId(g.id);
          setGymName(g.name);
          setLocationZone(g.locationZone);
          setDaily(Number(g.dailyPrice).toLocaleString("id-ID"));
          setMonthly(Number(g.monthlyPrice).toLocaleString("id-ID"));
          setKtmDiscount(Boolean(g.ktmDiscount));
          setOpeningHours(g.openingHours || "07:00");
          setClosingHours(g.closingHours || "22:00");
          setPhotoUrl(g.image || "");

          if (Array.isArray(g.equipments)) {
            setSelectedEquipmentIds(g.equipments.map((eq: { equipmentId: number }) => eq.equipmentId));
          }
          if (Array.isArray(g.facilities)) {
            setActiveFacilities(g.facilities.map((f: { facilityName: string }) => f.facilityName));
          }
        }
      } catch (err) {
        console.error("Failed to load owner gym data:", err);
        setErrorMsg("Gagal memuat data dari database.");
      } finally {
        setFetching(false);
      }
    }

    loadData();
  }, []);

  const toggleEquipment = (eqId: number) => {
    setSelectedEquipmentIds((prev) =>
      prev.includes(eqId) ? prev.filter((id) => id !== eqId) : [...prev, eqId]
    );
  };

  const toggleFacility = (facilityName: string) => {
    setActiveFacilities((prev) =>
      prev.includes(facilityName)
        ? prev.filter((name) => name !== facilityName)
        : [...prev, facilityName]
    );
  };

  const saveChanges = async () => {
    if (!gymId) return;
    setErrorMsg(null);

    const cleanDaily = Number(daily.replace(/\D/g, ""));
    const cleanMonthly = Number(monthly.replace(/\D/g, ""));

    if (!gymName.trim()) {
      setErrorMsg("Nama gym tidak boleh kosong.");
      return;
    }
    if (!Number.isFinite(cleanDaily) || cleanDaily <= 0) {
      setErrorMsg("Tarif harian harus diisi dengan angka lebih dari 0.");
      return;
    }
    if (!Number.isFinite(cleanMonthly) || cleanMonthly <= 0) {
      setErrorMsg("Tarif bulanan mahasiswa harus diisi dengan angka lebih dari 0.");
      return;
    }
    if (!openingHours.trim() || !closingHours.trim()) {
      setErrorMsg("Jam buka dan jam tutup wajib diisi.");
      return;
    }

    setSaving(true);

    try {
      const res = await fetch("/api/owner/gym", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gymId,
          name: gymName,
          dailyPrice: cleanDaily,
          monthlyPrice: cleanMonthly,
          ktmDiscount,
          openingHours,
          closingHours,
          equipmentIds: selectedEquipmentIds,
          facilities: activeFacilities,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMsg(json.error || "Gagal menyimpan perubahan.");
        return;
      }

      setSaved(true);
      window.setTimeout(() => setSaved(false), 3000);
    } catch {
      setErrorMsg("Terjadi gangguan koneksi ke server database.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <OwnerLayout>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-28 md:pb-16">
        {/* Header Breadcrumb & Actions */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#1E211D] pb-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F3]">
              Kelola Data Gym &amp; Inventaris Alat
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9CA399]">
              Perbarui tarif mahasiswa, jam operasional, dan daftar alat latihan langsung ke database.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8F552]/40 bg-[#B8F552]/15 px-3.5 py-1.5 text-xs font-bold text-[#B8F552]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#B8F552]" />
              POSTGRESQL LIVE SYNC
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 p-4 text-xs font-semibold text-[#EF4444]">
            <Icon name="x" size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Top Summary Banner */}
        <Card className="mb-8 border border-[#242723] bg-[#141614] p-5 sm:p-6 shadow-none">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#B8F552] text-xl font-bold text-[#0B0C0B]">
                {gymName ? gymName.charAt(0).toUpperCase() : "G"}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-[#F4F5F3]">{gymName || "Memuat..."}</h2>
                  <span className="rounded-md bg-[#B8F552]/15 border border-[#B8F552]/30 px-2 py-0.5 text-[10px] font-bold text-[#B8F552]">
                    MITRA TERVERIFIKASI
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9CA399]">
                  <Icon name="map-pin" size={14} className="text-[#7C8379]" />
                  Zona: <span className="font-semibold text-[#F4F5F3]">{locationZone || "Belum dipilih"}</span>
                  <span className="mx-1">•</span>
                  Jam Operasional: <span className="font-semibold tabular-nums text-[#F4F5F3]">{openingHours} - {closingHours} WIB</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#262A24] bg-[#0E100E] px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#7C8379]">ALAT AKTIF</p>
                <strong className="text-base font-bold tabular-nums text-[#F4F5F3]">{selectedEquipmentIds.length}</strong>
              </div>
              <div className="rounded-xl border border-[#262A24] bg-[#0E100E] px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#7C8379]">FASILITAS</p>
                <strong className="text-base font-bold tabular-nums text-[#F4F5F3]">{activeFacilities.length}</strong>
              </div>
              <div className="rounded-xl border border-[#B8F552]/40 bg-[#B8F552]/15 px-4 py-2.5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#B8F552]">STATUS</p>
                <strong className="text-base font-bold text-[#B8F552]">LIVE</strong>
              </div>
            </div>
          </div>
        </Card>

        {/* 2-Column Desktop Grid for Steps */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Operations & Pricing */}
          <div className="space-y-6 lg:col-span-6">
            {/* STEP 1: Operasional & Jam */}
            <StepForm step="1" title="Operasional & Jam Buka" detail="Lokasi kawasan kampus & jam buka-tutup harian">
              <div className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Nama Gym"
                    icon="building"
                    value={gymName}
                    onChange={(e) => setGymName(e.target.value)}
                  />
                  <Input
                    label="Kawasan Kampus"
                    icon="map-pin"
                    value={locationZone}
                    readOnly
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Jam Buka (WIB)"
                    icon="clock"
                    value={openingHours}
                    onChange={(e) => setOpeningHours(e.target.value)}
                  />
                  <Input
                    label="Jam Tutup (WIB)"
                    icon="clock"
                    value={closingHours}
                    onChange={(e) => setClosingHours(e.target.value)}
                  />
                </div>
                {photoUrl && (
                  <div className="border-t border-[#1E211D] pt-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#7C8379]">
                      Foto Utama Gym
                    </p>
                    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#242723] bg-[#0E100E]">
                      <Image
                        src={photoUrl}
                        alt="Gym preview"
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </StepForm>

            {/* STEP 2: Tarif & Diskon Mahasiswa */}
            <StepForm step="2" title="Tarif & Diskon Mahasiswa" detail="Biaya drop-in dan langganan bulanan mahasiswa Tel-U">
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <Input
                      id="dailyPrice"
                      name="dailyPrice"
                      label="Tarif Harian (Rp)"
                      value={daily}
                      onChange={(e) => setDaily(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col justify-end">
                    <div className="rounded-xl border border-[#262A24] bg-[#0E100E] p-3 text-center text-[10px] font-bold uppercase text-[#9CA399]">
                      Single Drop-in
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <Input
                      id="monthlyPrice"
                      name="monthlyPrice"
                      label="Tarif Bulanan Mahasiswa (Rp)"
                      value={monthly}
                      onChange={(e) => setMonthly(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col justify-end">
                    <div className="rounded-xl border border-[#262A24] bg-[#0E100E] p-3 text-center text-[10px] font-bold uppercase text-[#9CA399]">
                      Akses Tak Terbatas
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#B8F552]/40 bg-[#B8F552]/10 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#F4F5F3]">Diskon Khusus KTM Telkom</p>
                    <p className="text-xs text-[#9CA399]">Potongan tarif untuk mahasiswa yang menunjukkan KTM aktif</p>
                  </div>
                  <Toggle label="KTM discount" checked={ktmDiscount} onChange={() => setKtmDiscount(!ktmDiscount)} />
                </div>
              </div>
            </StepForm>
          </div>

          {/* Right Column: Equipments & Facilities */}
          <div className="space-y-6 lg:col-span-6">
            {/* STEP 3: Inventaris Alat Latihan */}
            <StepForm step="3" title="Inventaris Alat Latihan" detail="Berpengaruh langsung ke perhitungan Match Score mahasiswa">
              <p className="mt-1 text-xs text-[#9CA399]">
                Pilih seluruh alat yang tersedia di gym Anda. Data ini mencocokkan target latihan mahasiswa secara real-time.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {masterEquipments.map((item) => {
                  const isSelected = selectedEquipmentIds.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => toggleEquipment(item.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                        isSelected
                          ? "border-[#B8F552] bg-[#B8F552] text-[#0B0C0B] font-bold"
                          : "border-[#262A24] bg-[#0E100E] text-[#9CA399] hover:border-[#383E34] hover:text-[#F4F5F3]"
                      }`}
                    >
                      {isSelected ? "✓ " : "+ "}
                      {item.equipmentName}
                    </button>
                  );
                })}
              </div>
            </StepForm>

            {/* STEP 4: Fasilitas Penunjang */}
            <StepForm step="4" title="Fasilitas Penunjang" detail="Fasilitas pelengkap kenyamanan mahasiswa">
              <p className="mt-1 text-xs text-[#9CA399]">
                Aktifkan fasilitas yang dapat digunakan mahasiswa saat berlatih.
              </p>
              <div className="mt-4 divide-y divide-[#1E211D]">
                {availableFacilitiesList.map((facility) => {
                  const isChecked = activeFacilities.includes(facility.label);
                  return (
                    <div key={facility.label} className="flex items-center justify-between gap-4 py-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#181B16] border border-[#262A24] text-[#B8F552]">
                          <Icon name={facility.icon} size={15} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#F4F5F3]">{facility.label}</p>
                          <p className="text-xs text-[#7C8379]">{facility.detail}</p>
                        </div>
                      </div>
                      <Toggle
                        label={facility.label}
                        checked={isChecked}
                        onChange={() => toggleFacility(facility.label)}
                      />
                    </div>
                  );
                })}
              </div>
            </StepForm>
          </div>
        </div>

        {/* Primary Save Action Bar */}
        <div className="mt-8 border-t border-[#1E211D] pt-6">
          <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-[#7C8379]">
              Perubahan disimpan langsung ke PostgreSQL dan diperbarui seketika di pencarian mahasiswa.
            </p>
            <Button
              type="button"
              disabled={saving || fetching}
              onClick={saveChanges}
              className="flex w-full items-center justify-center gap-2 px-8 py-3 text-sm font-bold sm:w-auto"
            >
              <span>{saving ? "Menyimpan ke Database..." : fetching ? "Memuat Data..." : "Simpan Perubahan Gym"}</span>
              <Icon name="arrow-right" size={16} />
            </Button>
          </div>
        </div>

        {/* Toast Notification */}
        {saved && (
          <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#B8F552] bg-[#141614] px-6 py-3 text-xs font-bold text-[#B8F552] shadow-2xl">
            ✓ Perubahan berhasil disimpan ke database PostgreSQL!
          </div>
        )}
      </main>
    </OwnerLayout>
  );
}

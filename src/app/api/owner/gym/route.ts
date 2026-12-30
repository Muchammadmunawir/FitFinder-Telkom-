import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LocationZone } from "@prisma/client";

type SessionPayload = {
  id?: number;
  role?: string;
  email?: string;
};

function getSessionFromRequest(request: NextRequest): SessionPayload | null {
  const sessionCookie = request.cookies.get("fitfinder_session")?.value;
  if (!sessionCookie) return null;
  try {
    return JSON.parse(decodeURIComponent(sessionCookie)) as SessionPayload;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = getSessionFromRequest(request);
    if (!session?.id) {
      return NextResponse.json(
        { error: "Sesi owner tidak valid. Silakan login kembali." },
        { status: 401 }
      );
    }
    if (session.role !== "owner") {
      return NextResponse.json(
        { error: "Akses ditolak. Hanya akun pemilik gym yang diizinkan." },
        { status: 403 }
      );
    }

    const gym = await prisma.gym.findFirst({
      where: { ownerId: Number(session.id) },
      include: {
        equipments: {
          include: { equipment: true },
        },
        facilities: true,
      },
    });

    if (!gym) {
      return NextResponse.json(
        { error: "Gym untuk owner ini tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: gym,
    });
  } catch (error: unknown) {
    console.error("Owner gym GET API error:", error);
    return NextResponse.json(
      { error: "Gagal memuat profil gym owner." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = getSessionFromRequest(request);
    if (!session?.id) {
      return NextResponse.json(
        { error: "Sesi owner tidak valid. Silakan login kembali." },
        { status: 401 }
      );
    }
    if (session.role !== "owner") {
      return NextResponse.json(
        { error: "Akses ditolak. Hanya akun pemilik gym yang diizinkan." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      gymId,
      name,
      address,
      locationZone,
      distance,
      dailyPrice,
      monthlyPrice,
      ktmDiscount,
      openingHours,
      closingHours,
      equipmentIds, // array of equipmentId numbers
      facilities, // array of facilityName strings
    } = body;

    const parsedGymId = gymId !== undefined ? Number(gymId) : undefined;
    const targetGym = await prisma.gym.findFirst({
      where: parsedGymId && Number.isInteger(parsedGymId)
        ? { id: parsedGymId }
        : { ownerId: Number(session.id) },
    });

    if (!targetGym) {
      return NextResponse.json(
        { error: "Gym yang akan diperbarui tidak ditemukan." },
        { status: 404 }
      );
    }

    if (targetGym.ownerId !== Number(session.id)) {
      return NextResponse.json(
        { error: "Anda tidak memiliki izin untuk mengubah gym ini." },
        { status: 403 }
      );
    }

    const parsedDaily =
      dailyPrice !== undefined ? Number(dailyPrice) : undefined;
    const parsedMonthly =
      monthlyPrice !== undefined ? Number(monthlyPrice) : undefined;

    if (parsedDaily !== undefined && (!Number.isFinite(parsedDaily) || parsedDaily <= 0)) {
      return NextResponse.json(
        { error: "Tarif harian harus berupa angka lebih dari 0." },
        { status: 400 }
      );
    }
    if (parsedMonthly !== undefined && (!Number.isFinite(parsedMonthly) || parsedMonthly <= 0)) {
      return NextResponse.json(
        { error: "Tarif bulanan harus berupa angka lebih dari 0." },
        { status: 400 }
      );
    }

    let validatedZone: LocationZone = targetGym.locationZone;
    if (locationZone) {
      const matchedZone = Object.values(LocationZone).find(
        (zone) => zone === locationZone
      );
      if (!matchedZone) {
        return NextResponse.json(
          { error: `Zona lokasi "${locationZone}" tidak valid.` },
          { status: 400 }
        );
      }
      validatedZone = matchedZone;
    }

    const updatedGym = await prisma.$transaction(async (tx) => {
      // 1. Update primary gym details
      const gym = await tx.gym.update({
        where: { id: targetGym.id },
        data: {
          name: typeof name === "string" && name.trim() ? name.trim() : targetGym.name,
          address: typeof address === "string" && address.trim() ? address.trim() : targetGym.address,
          locationZone: validatedZone,
          distance: typeof distance === "string" && distance.trim() ? distance.trim() : targetGym.distance,
          dailyPrice: parsedDaily !== undefined ? parsedDaily : targetGym.dailyPrice,
          monthlyPrice: parsedMonthly !== undefined ? parsedMonthly : targetGym.monthlyPrice,
          ktmDiscount: typeof ktmDiscount === "boolean" ? ktmDiscount : targetGym.ktmDiscount,
          openingHours: typeof openingHours === "string" && openingHours.trim() ? openingHours.trim() : targetGym.openingHours,
          closingHours: typeof closingHours === "string" && closingHours.trim() ? closingHours.trim() : targetGym.closingHours,
        },
      });

      // 2. Update equipment relation if provided
      if (Array.isArray(equipmentIds)) {
        const cleanEqIds = [
          ...new Set(
            equipmentIds
              .map((id) => Number(id))
              .filter((id) => Number.isInteger(id) && id > 0)
          ),
        ];
        await tx.gymEquipment.deleteMany({ where: { gymId: targetGym.id } });
        if (cleanEqIds.length > 0) {
          await tx.gymEquipment.createMany({
            data: cleanEqIds.map((equipmentId) => ({
              gymId: targetGym.id,
              equipmentId,
            })),
            skipDuplicates: true,
          });
        }
      }

      // 3. Update facilities if provided
      if (Array.isArray(facilities)) {
        const cleanFacilities = [
          ...new Set(
            facilities
              .filter((fac): fac is string => typeof fac === "string")
              .map((fac) => fac.trim())
              .filter(Boolean)
          ),
        ];
        await tx.gymFacility.deleteMany({ where: { gymId: targetGym.id } });
        if (cleanFacilities.length > 0) {
          await tx.gymFacility.createMany({
            data: cleanFacilities.map((facilityName) => ({
              gymId: targetGym.id,
              facilityName,
            })),
          });
        }
      }

      return gym;
    });

    return NextResponse.json({
      success: true,
      message: "Profil dan inventaris gym berhasil diperbarui secara real-time.",
      data: updatedGym,
    });
  } catch (error: unknown) {
    console.error("Owner gym PUT API error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui data gym di database." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateMatchScore, GymMatchData } from "@/lib/match-score";
import { LocationZone } from "@prisma/client";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";
    const locationParam = searchParams.get("location") || "ALL";
    const equipmentsParam = searchParams.get("equipments") || "";
    const facilitiesParam = searchParams.get("facilities") || "";
    const minBudgetParam = searchParams.get("minBudget");
    const maxBudgetParam = searchParams.get("maxBudget");
    const openingBefore = searchParams.get("openingBefore");
    const closingAfter = searchParams.get("closingAfter");
    const budgetType = searchParams.get("budgetType") || "daily";

    const requestedEquipments = equipmentsParam
      ? equipmentsParam.split(",").map((value) => value.trim()).filter(Boolean)
      : [];
    const requestedFacilities = facilitiesParam
      ? facilitiesParam.split(",").map((value) => value.trim()).filter(Boolean)
      : [];
    const parsedMinBudget = minBudgetParam ? Number(minBudgetParam) : undefined;
    const parsedMaxBudget = maxBudgetParam ? Number(maxBudgetParam) : undefined;
    const minBudget = parsedMinBudget !== undefined && Number.isFinite(parsedMinBudget) ? parsedMinBudget : undefined;
    const maxBudget = parsedMaxBudget !== undefined && Number.isFinite(parsedMaxBudget) ? parsedMaxBudget : undefined;

    const whereClause: { locationZone?: LocationZone } = {};
    if (locationParam !== "ALL") {
      const normalizedLocation = locationParam.toLowerCase().replace(/\s+/g, "_");
      const matchedZone = Object.values(LocationZone).find(
        (zone) => zone.toLowerCase() === normalizedLocation
      );
      if (!matchedZone) {
        return NextResponse.json({
          success: true,
          totalCount: 0,
          isEmptyStateAlternative: false,
          data: [],
        });
      }
      whereClause.locationZone = matchedZone;
    }

    const allGyms = await prisma.gym.findMany({
      where: whereClause,
      include: {
        equipments: {
          include: { equipment: true },
        },
        facilities: true,
      },
    });

    const scoredGyms = allGyms.map((gym) => {
      const equipmentList = gym.equipments.map((item) => item.equipment.equipmentName);
      const facilityList = gym.facilities.map((item) => item.facilityName);
      const matchData: GymMatchData = {
        id: gym.id,
        name: gym.name,
        dailyPrice: Number(gym.dailyPrice),
        monthlyPrice: Number(gym.monthlyPrice),
        equipments: equipmentList,
        facilities: facilityList,
      };

      const scoreBreakdown = calculateMatchScore(matchData, {
        requestedEquipments,
        requestedFacilities,
        minBudget,
        maxBudget,
        useMonthlyBudget: budgetType === "monthly",
      });

      return {
        id: gym.slug,
        dbId: gym.id,
        name: gym.name,
        location: gym.locationZone,
        distance: gym.distance,
        daily: `Rp ${Number(gym.dailyPrice).toLocaleString("id-ID")}`,
        monthly: `Rp ${Number(gym.monthlyPrice).toLocaleString("id-ID")}`,
        dailyPrice: Number(gym.dailyPrice),
        monthlyPrice: Number(gym.monthlyPrice),
        rating: Number(gym.rating).toFixed(1),
        reviews: String(gym.reviewsCount),
        image: gym.image,
        accent: gym.accent,
        description: gym.description,
        openingHours: gym.openingHours,
        closingHours: gym.closingHours,
        ktmDiscount: gym.ktmDiscount,
        equipmentNames: equipmentList,
        tags: gym.equipments.map((item) => item.detail || item.equipment.equipmentName),
        facilities: facilityList,
        match: scoreBreakdown.matchScore,
        scoreBreakdown,
      };
    });

    let filteredGyms = scoredGyms;
    if (query.trim()) {
      const normalizedQuery = query.toLowerCase();
      filteredGyms = filteredGyms.filter(
        (gym) =>
          gym.name.toLowerCase().includes(normalizedQuery) ||
          gym.description.toLowerCase().includes(normalizedQuery) ||
          gym.equipmentNames.some((equipmentName) => equipmentName.toLowerCase().includes(normalizedQuery)) ||
          gym.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery)) ||
          gym.facilities.some((facility) => facility.toLowerCase().includes(normalizedQuery))
      );
    }

    filteredGyms = filteredGyms.filter((gym) => {
      const price = budgetType === "monthly" ? gym.monthlyPrice : gym.dailyPrice;
      const matchesAllEquipment =
        gym.scoreBreakdown.matchingEquipments.length === requestedEquipments.length;
      const matchesAllFacilities =
        gym.scoreBreakdown.matchingFacilities.length === requestedFacilities.length;
      const matchesBudget =
        (minBudget === undefined || price >= minBudget) &&
        (maxBudget === undefined || price <= maxBudget);
      const matchesOpening = openingBefore === null || openingBefore === undefined || gym.openingHours <= openingBefore;
      const matchesClosing = closingAfter === null || closingAfter === undefined || gym.closingHours >= closingAfter;

      return matchesAllEquipment && matchesAllFacilities && matchesBudget && matchesOpening && matchesClosing;
    });

    filteredGyms.sort((a, b) => b.match - a.match);

    let isEmptyStateAlternative = false;
    let finalResults = filteredGyms;
    if (filteredGyms.length === 0 && scoredGyms.length > 0 && !query.trim()) {
      isEmptyStateAlternative = true;
      finalResults = [...scoredGyms].sort((a, b) => b.match - a.match).slice(0, 3);
    }

    return NextResponse.json({
      success: true,
      totalCount: finalResults.length,
      isEmptyStateAlternative,
      data: finalResults,
    });
  } catch (error: unknown) {
    console.error("Gyms API error:", error);
    return NextResponse.json(
      { error: "Gagal memuat data gym dari database." },
      { status: 500 }
    );
  }
}

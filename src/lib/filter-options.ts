export type FilterCategory = "budget" | "equipment" | "facility" | "access";

export type BudgetFilter = "budget_under150" | "budget_150to250" | "budget_over250";
export type EquipmentFilter = `equipment_${string}`;
export type FacilityFilter = "facility_ac" | "facility_shower" | "facility_locker" | "facility_wifi" | "facility_water";
export type AccessFilter = "access_motorbike" | "access_car" | "access_open_early" | "access_open_late";
export type StudentFilter = BudgetFilter | EquipmentFilter | FacilityFilter | AccessFilter;

export type FilterOption = {
  id: StudentFilter;
  label: string;
  category: FilterCategory;
  query?: string;
  keywords?: string[];
  minBudget?: number;
  maxBudget?: number;
  openingBefore?: string;
  closingAfter?: string;
};

export type EquipmentGroup = "rack" | "cable" | "lower" | "upper" | "functional" | "cardio";

export type EquipmentOption = FilterOption & {
  category: "equipment";
  group: EquipmentGroup;
  query: string;
};

export const BUDGET_OPTIONS: readonly FilterOption[] = [
  { id: "budget_under150", label: "< Rp150k / bulan", category: "budget", maxBudget: 150000 },
  { id: "budget_150to250", label: "Rp150k–250k / bulan", category: "budget", minBudget: 150000, maxBudget: 250000 },
  { id: "budget_over250", label: "> Rp250k / bulan", category: "budget", minBudget: 250000 },
];

export const EQUIPMENT_GROUPS: readonly { id: EquipmentGroup; label: string }[] = [
  { id: "rack", label: "Rack & barbell" },
  { id: "cable", label: "Cable & machines" },
  { id: "lower", label: "Lower body" },
  { id: "upper", label: "Upper body" },
  { id: "functional", label: "Functional" },
  { id: "cardio", label: "Cardio" },
];

export const EQUIPMENT_OPTIONS: readonly EquipmentOption[] = [
  { id: "equipment_rack", label: "Squat / power rack", category: "equipment", group: "rack", query: "Power Racks", keywords: ["squat rack", "power rack", "rack"] },
  { id: "equipment_smith_machine", label: "Smith machine", category: "equipment", group: "rack", query: "Smith Machine", keywords: ["smith"] },
  { id: "equipment_bench_press", label: "Bench press", category: "equipment", group: "rack", query: "Bench Press", keywords: ["bench"] },
  { id: "equipment_adjustable_bench", label: "Adjustable bench", category: "equipment", group: "rack", query: "Adjustable Bench", keywords: ["bench"] },
  { id: "equipment_olympic_barbell", label: "Olympic barbell", category: "equipment", group: "rack", query: "Olympic Barbells", keywords: ["barbell", "bar"] },
  { id: "equipment_weight_plates", label: "Weight plates", category: "equipment", group: "rack", query: "Weight Plates", keywords: ["plates"] },
  { id: "equipment_ez_curl_bar", label: "EZ curl bar", category: "equipment", group: "rack", query: "EZ Curl Bar", keywords: ["curl"] },
  { id: "equipment_cable_machine", label: "Cable machine", category: "equipment", group: "cable", query: "Cable Machine", keywords: ["cable"] },
  { id: "equipment_cable_crossover", label: "Cable crossover", category: "equipment", group: "cable", query: "Cable Crossover", keywords: ["cable"] },
  { id: "equipment_functional_trainer", label: "Functional trainer", category: "equipment", group: "cable", query: "Functional Trainer", keywords: ["cable", "functional"] },
  { id: "equipment_lat_pulldown", label: "Lat pulldown", category: "equipment", group: "cable", query: "Lat Pulldown", keywords: ["lat", "pulldown"] },
  { id: "equipment_seated_row", label: "Seated row", category: "equipment", group: "cable", query: "Seated Row Machine", keywords: ["row"] },
  { id: "equipment_chest_press", label: "Chest press", category: "equipment", group: "upper", query: "Chest Press Machine", keywords: ["chest"] },
  { id: "equipment_shoulder_press", label: "Shoulder press", category: "equipment", group: "upper", query: "Shoulder Press Machine", keywords: ["shoulder"] },
  { id: "equipment_pec_deck", label: "Pec deck / chest fly", category: "equipment", group: "upper", query: "Pec Deck", keywords: ["pec", "fly"] },
  { id: "equipment_dumbbells", label: "Dumbbell", category: "equipment", group: "upper", query: "Dumbbells", keywords: ["dumbbell", "free weight"] },
  { id: "equipment_leg_press", label: "Leg press", category: "equipment", group: "lower", query: "Leg Press Machine", keywords: ["leg"] },
  { id: "equipment_hack_squat", label: "Hack squat", category: "equipment", group: "lower", query: "Hack Squat", keywords: ["squat", "leg"] },
  { id: "equipment_leg_extension", label: "Leg extension", category: "equipment", group: "lower", query: "Leg Extension", keywords: ["leg"] },
  { id: "equipment_leg_curl", label: "Leg curl", category: "equipment", group: "lower", query: "Leg Curl", keywords: ["leg"] },
  { id: "equipment_calf_raise", label: "Calf raise", category: "equipment", group: "lower", query: "Calf Raise", keywords: ["calf", "leg"] },
  { id: "equipment_pullup_dip", label: "Pull-up / dip station", category: "equipment", group: "functional", query: "Calisthenics Rig", keywords: ["pull", "dip", "calisthenics"] },
  { id: "equipment_kettlebells", label: "Kettlebell", category: "equipment", group: "functional", query: "Kettlebells", keywords: ["kettle"] },
  { id: "equipment_resistance_bands", label: "Resistance bands", category: "equipment", group: "functional", query: "Resistance Bands", keywords: ["band"] },
  { id: "equipment_battle_rope", label: "Battle rope", category: "equipment", group: "functional", query: "Battle Rope", keywords: ["rope"] },
  { id: "equipment_treadmill", label: "Treadmill", category: "equipment", group: "cardio", query: "Treadmills", keywords: ["treadmill", "cardio"] },
  { id: "equipment_bike", label: "Exercise bike", category: "equipment", group: "cardio", query: "Exercise Bike", keywords: ["bike", "cardio"] },
  { id: "equipment_elliptical", label: "Elliptical", category: "equipment", group: "cardio", query: "Elliptical", keywords: ["cardio"] },
  { id: "equipment_stair_climber", label: "Stair climber", category: "equipment", group: "cardio", query: "Stair Climber", keywords: ["stair", "cardio"] },
  { id: "equipment_rowing_machine", label: "Rowing machine", category: "equipment", group: "cardio", query: "Rowing Machine", keywords: ["row", "cardio"] },
  { id: "equipment_deadlift_platform", label: "Deadlift platform", category: "equipment", group: "rack", query: "Deadlift Platform", keywords: ["deadlift", "platform"] },
  { id: "equipment_preacher_curl", label: "Preacher curl bench", category: "equipment", group: "upper", query: "Preacher Curl Bench", keywords: ["curl", "bench"] },
  { id: "equipment_roman_chair", label: "Roman chair / hyperextension", category: "equipment", group: "functional", query: "Roman Chair", keywords: ["roman", "hyperextension"] },
  { id: "equipment_landmine", label: "Landmine attachment", category: "equipment", group: "functional", query: "Landmine Attachment", keywords: ["landmine"] },
  { id: "equipment_olympic_platform", label: "Olympic platform", category: "equipment", group: "rack", query: "Olympic Platform", keywords: ["platform", "olympic"] },
];

export const POPULAR_EQUIPMENT_IDS: readonly EquipmentFilter[] = [
  "equipment_rack",
  "equipment_smith_machine",
  "equipment_cable_machine",
  "equipment_dumbbells",
  "equipment_leg_press",
  "equipment_lat_pulldown",
];

export const FACILITY_OPTIONS: readonly FilterOption[] = [
  { id: "facility_ac", label: "AC", category: "facility", query: "AC" },
  { id: "facility_shower", label: "Shower", category: "facility", query: "Shower" },
  { id: "facility_locker", label: "Locker", category: "facility", query: "Locker" },
  { id: "facility_wifi", label: "Wi-Fi", category: "facility", query: "Wi-Fi" },
  { id: "facility_water", label: "Air minum", category: "facility", query: "Water Refill" },
];

export const ACCESS_OPTIONS: readonly FilterOption[] = [
  { id: "access_motorbike", label: "Parkir motor", category: "access", query: "Motor Area" },
  { id: "access_car", label: "Parkir mobil", category: "access", query: "Car Parking" },
  { id: "access_open_early", label: "Buka pagi", category: "access", openingBefore: "07:00" },
  { id: "access_open_late", label: "Buka sampai malam", category: "access", closingAfter: "22:00" },
];

export const ALL_FILTER_OPTIONS: readonly FilterOption[] = [
  ...BUDGET_OPTIONS,
  ...EQUIPMENT_OPTIONS,
  ...FACILITY_OPTIONS,
  ...ACCESS_OPTIONS,
];

export function getFilterOption(id: StudentFilter) {
  return ALL_FILTER_OPTIONS.find((option) => option.id === id);
}

export function isBudgetFilter(id: StudentFilter): id is BudgetFilter {
  return id.startsWith("budget_");
}

export function getFilterLabel(id: StudentFilter) {
  return getFilterOption(id)?.label ?? id;
}

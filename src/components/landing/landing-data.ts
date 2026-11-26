export type LandingGym = {
  id: string;
  name: string;
  area: "Sukapura" | "Sukabirus" | "Ciganitri" | "Bojongsoang";
  distance: string;
  match: number;
  rating: string;
  reviews: number;
  dailyPrice: string;
  monthlyPrice: string;
  racks: number;
  image: string;
  tags: string[];
  highlight?: string;
};

export const LANDING_GYMS: LandingGym[] = [
  {
    id: "barbell-house",
    name: "Barbell House Sukapura",
    area: "Sukapura",
    distance: "450m dari Gate 2 Tel-U",
    match: 98,
    rating: "4.9",
    reviews: 184,
    dailyPrice: "Rp 15.000",
    monthlyPrice: "Rp 120.000",
    racks: 4,
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=85&w=900",
    tags: ["4 Squat Racks", "Olympic Barbell", "Dumbbell 40kg"],
    highlight: "Favorit Mahasiswa",
  },
  {
    id: "nusantara",
    name: "Gym Nusantara Ciganitri",
    area: "Ciganitri",
    distance: "1.2 km dari Kampus",
    match: 92,
    rating: "4.7",
    reviews: 96,
    dailyPrice: "Rp 20.000",
    monthlyPrice: "Rp 160.000",
    racks: 2,
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=85&w=900",
    tags: ["Smith Machine", "Cardio Zone", "Full AC"],
  },
  {
    id: "titan",
    name: "Titan Power Sukabirus",
    area: "Sukabirus",
    distance: "650m dari Asrama Putri",
    match: 89,
    rating: "4.6",
    reviews: 210,
    dailyPrice: "Rp 10.000",
    monthlyPrice: "Rp 95.000",
    racks: 2,
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=85&w=900",
    tags: ["Power Rack", "Calisthenics", "Chalk Allowed"],
    highlight: "Paling Hemat",
  },
  {
    id: "iron-campus",
    name: "Iron Campus Bojongsoang",
    area: "Bojongsoang",
    distance: "1.8 km • Jl. Raya Bojongsoang",
    match: 94,
    rating: "4.8",
    reviews: 142,
    dailyPrice: "Rp 25.000",
    monthlyPrice: "Rp 185.000",
    racks: 5,
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=85&w=900",
    tags: ["Cable Crossover", "Leg Press", "Hot Shower"],
  },
  {
    id: "atlas-fit",
    name: "Atlas Fit Club Sukapura",
    area: "Sukapura",
    distance: "300m dari Gerbang Utama",
    match: 91,
    rating: "4.7",
    reviews: 118,
    dailyPrice: "Rp 18.000",
    monthlyPrice: "Rp 145.000",
    racks: 3,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=85&w=900",
    tags: ["Treadmill x8", "Dumbbells", "Locker"],
  },
  {
    id: "apex-garage",
    name: "Apex Strength Sukabirus",
    area: "Sukabirus",
    distance: "800m dari Telkom Convention",
    match: 87,
    rating: "4.5",
    reviews: 74,
    dailyPrice: "Rp 12.000",
    monthlyPrice: "Rp 110.000",
    racks: 3,
    image:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=85&w=900",
    tags: ["Deadlift Platform", "Kettlebell", "Parkir Luas"],
  },
];

export const WEEKLY_TRAFFIC = [
  { day: "Sen", visitors: 148, capacity: 64, color: "#7C8379" },
  { day: "Sel", visitors: 172, capacity: 74, color: "#8B5CF6" },
  { day: "Rab", visitors: 136, capacity: 58, color: "#7C8379" },
  { day: "Kam", visitors: 194, capacity: 82, color: "#F59E0B" },
  { day: "Jum", visitors: 162, capacity: 69, color: "#7C8379" },
  { day: "Sab", visitors: 218, capacity: 91, color: "#B8F552" },
  { day: "Min", visitors: 124, capacity: 52, color: "#38BDF8" },
];

export const EQUIPMENT_CATEGORIES = [
  { name: "Power & Squat Racks", count: "8 Gym Mitra", accent: "#B8F552", icon: "rack" },
  { name: "Olympic Barbells", count: "10 Gym Mitra", accent: "#F59E0B", icon: "barbell" },
  { name: "Dumbbells 40kg+", count: "11 Gym Mitra", accent: "#38BDF8", icon: "dumbbell" },
  { name: "Cardio & Treadmill", count: "9 Gym Mitra", accent: "#FB7185", icon: "heart" },
  { name: "Smith Machine", count: "7 Gym Mitra", accent: "#A78BFA", icon: "layers" },
  { name: "Calisthenics Rig", count: "4 Gym Mitra", accent: "#34D399", icon: "activity" },
  { name: "Cable Crossover", count: "8 Gym Mitra", accent: "#38BDF8", icon: "sliders" },
  { name: "Leg Press & Hack", count: "9 Gym Mitra", accent: "#F59E0B", icon: "zap" },
  { name: "Boxing & Heavy Bag", count: "3 Gym Mitra", accent: "#FB7185", icon: "shield" },
  { name: "Pull-up Station", count: "12 Gym Mitra", accent: "#B8F552", icon: "arrow-up" },
  { name: "Full AC & Locker", count: "7 Gym Mitra", accent: "#A78BFA", icon: "wind" },
  { name: "Parkir Motor Aman", count: "12 Gym Mitra", accent: "#34D399", icon: "map-pin" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Akhirnya nggak perlu keliling Sukapura cuma buat cek ada squat rack atau nggak. Match score-nya akurat banget buat budget anak kos.",
    name: "Raka Pratama",
    role: "S1 Informatika '23",
    rating: "4.9",
  },
  {
    quote:
      "Fitur bandingkan harga harian vs bulanan ngebantu banget sebelum mutusin langganan di Sukabirus atau Ciganitri.",
    name: "Nadia Kusuma",
    role: "S1 Teknik Industri '24",
    rating: "4.8",
  },
  {
    quote:
      "Sejak gabung jadi mitra FitFinder, mahasiswa baru gampang nemu lokasi gym kami dan langsung daftar membership bulanan.",
    name: "Hendra Wijaya",
    role: "Pemilik Barbell House",
    rating: "5.0",
  },
  {
    quote:
      "Bisa cek jam sibuk sebelum berangkat dari asrama. Nggak pernah lagi nyampe gym terus antri panjang di bench press.",
    name: "Dimas Arya",
    role: "S1 Teknik Elektro '22",
    rating: "4.9",
  },
  {
    quote:
      "Portal owner-nya simpel: tinggal update stok alat dan harga promo mahasiswa, langsung muncul di halaman pencarian.",
    name: "Siti Rahma",
    role: "Pengelola Gym Nusantara",
    rating: "4.9",
  },
  {
    quote:
      "Filter jarak dari Gate 2 bikin gampang cari gym yang bisa ditempuh jalan kaki habis kelas sore.",
    name: "Fajar Nugroho",
    role: "S1 Sistem Informasi '23",
    rating: "4.8",
  },
];

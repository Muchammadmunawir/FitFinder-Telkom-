import Link from "next/link";
import { DashboardPreview } from "@/components/landing/DashboardPreview";
import { ExploreGymsSection } from "@/components/landing/ExploreGymsSection";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import {
  CampusPartnersStrip,
  EquipmentCategoriesSection,
  FeaturesShowcaseSection,
  LandingCtaAndFooter,
  TestimonialsSection,
} from "@/components/landing/LandingSections";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0B0C0B] text-[#F4F5F3] selection:bg-[#B8F552] selection:text-[#0B0C0B]">
      <LandingNavbar />

      <main>
        {/* Hero Section */}
        <section className="pt-14 sm:pt-20 pb-14 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F4F5F3] leading-[1.08]">
              Temukan Gym Ideal
              <br />
              di Sekitar Telkom
            </h1>
            <p className="mt-5 mx-auto max-w-xl text-base sm:text-lg text-[#9CA399] leading-relaxed">
              Bandingkan tarif harian &amp; bulanan, kelengkapan alat latihan, hingga jarak dari gerbang kampus dalam satu dashboard terpadu.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/auth/login-student"
                className="px-6 py-3 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-sm font-semibold hover:bg-[#C8F872] transition-colors"
              >
                Cari Gym Sekarang
              </Link>
              <Link
                href="/auth/login-owner"
                className="px-6 py-3 rounded-xl bg-[#141614] border border-[#242723] text-[#F4F5F3] text-sm font-medium hover:bg-[#1B1E1A] transition-colors"
              >
                Portal Pemilik Gym
              </Link>
            </div>
          </div>

          {/* Embedded Browser-Frame Live Dashboard Preview */}
          <div className="mt-12 sm:mt-14">
            <DashboardPreview />
          </div>
        </section>

        <CampusPartnersStrip />
        <FeaturesShowcaseSection />
        <ExploreGymsSection />
        <EquipmentCategoriesSection />
        <TestimonialsSection />
      </main>

      <LandingCtaAndFooter />
    </div>
  );
}

import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import CallToAction from "@/components/home/CallToAction";
import { getScammerStats } from "@/lib/scammers";

export const revalidate = 3600;

export default async function HomePage() {
  const stats = await getScammerStats();

  return (
    <>
      <HeroSection />
      <StatsBar stats={stats} />
      <CallToAction />
    </>
  );
}

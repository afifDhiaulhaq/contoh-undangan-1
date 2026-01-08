import Navbar from "@/components/nav";
import HeroSection from "@/components/HeroSection";
import BlessingSection from "@/components/BlessingSection";
import CoupleSection from "@/components/CoupleSection";
import LoveStory from "@/components/LoveStory";
import Gallery from "@/components/Gallery";
import EventSection from "@/components/EventSection";
import GiftSection from "@/components/GiftSection";
import RsvpSection from "@/components/RsvpSection";
import Footer from "@/components/Footer";
import InvitationCard from "@/components/InvitationCard";

interface HomePageProps {
  searchParams?: { guest?: string } | Promise<{ guest?: string }>;
}

export default async  function Home({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const guestName = params?.guest ?? "Guest";
  return (
    <>
      <Navbar />
      <HeroSection />
      <InvitationCard guest={guestName}/>
      <BlessingSection />
      <CoupleSection />
      <LoveStory />
      <Gallery />
      <EventSection />
      <GiftSection />
      <RsvpSection />
      <Footer />
      
    </>
  );
}

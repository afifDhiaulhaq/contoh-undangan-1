"use client"; // jika page ini juga pakai useSearchParams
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

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <InvitationCard />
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

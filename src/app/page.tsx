import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import RoomViewerLoader from "@/components/landing/RoomViewerLoader";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <RoomViewerLoader />
      </main>
    </>
  );
}

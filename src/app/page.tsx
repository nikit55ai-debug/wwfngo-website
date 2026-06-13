import Navbar from "@/components/Navbar";
import HeroStory from "@/components/HeroStory";
import ImpactSnapshot from "@/components/ImpactSnapshot";
import OurStory from "@/components/OurStory";
import FounderTribute from "@/components/FounderTribute";
import TransformationJourney from "@/components/TransformationJourney";
import Programs from "@/components/Programs";
import ImpactStories from "@/components/ImpactStories";
import CommunityGallery from "@/components/CommunityGallery";
import Partners from "@/components/Partners";
import DonateCTA from "@/components/DonateCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroStory />
        <ImpactSnapshot />
        <OurStory />
        <FounderTribute />
        <TransformationJourney />
        <Programs />
        <ImpactStories />
        <CommunityGallery />
        <Partners />
        <DonateCTA />
      </main>
      <Footer />
    </>
  );
}

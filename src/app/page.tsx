import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import FlawedSection from "@/components/FlawedSection";
import Ingredients from "@/components/Ingredients";
import Story from "@/components/Story";
import Process from "@/components/Process";
import LoveWall from "@/components/LoveWall";
import Community from "@/components/Community";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Products />
      <FlawedSection />
      <Ingredients />
      <Story />
      <Process />
      <LoveWall />
      <Community />
      <Footer />
      <MobileBottomBar />
      <ChatBot />
    </>
  );
}

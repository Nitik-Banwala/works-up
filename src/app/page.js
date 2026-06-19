import Cards from "@/components/Cards";
import Explore from "@/components/Explore";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Plans from "@/components/Plans";
import Waitlist from "@/components/Waitlist";
import Working from "@/components/Working";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <Explore />
      <Mission />
      <Waitlist />
      <Cards />
      <Working />
      <Plans />
      <Faq/>
    </>
  );
}

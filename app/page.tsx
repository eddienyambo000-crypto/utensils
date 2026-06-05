import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Categories from "@/components/home/Categories";
import Featured from "@/components/home/Featured";
import CraftStory from "@/components/home/CraftStory";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <Featured />
      <CraftStory />
      <CTA />
    </>
  );
}

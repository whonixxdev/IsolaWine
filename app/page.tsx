"use client";

import dynamic from "next/dynamic";
import HomeHero from "./home/HomeHero";
import SectionAboutHome from "./home/sectionAbouthome";
import SectionWorldHome from "./home/sectionWorldHome";
import SectionStockistsHome from "./home/sectionStockistsHome";
import LocationMap from "@/app/components/location/LocationMap";

export default function Home() {
  return (
    <main className="bg-[#F8F6EF]">
      <HomeHero />
      <SectionAboutHome />
      <SectionWorldHome />
      <SectionStockistsHome />
      <LocationMap/>
    </main>
  );
}

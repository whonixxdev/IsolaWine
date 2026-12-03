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
      <div className="bg-[#F8F6EF] lg:relative lg:z-10 lg:-mt-[100svh] lg:overflow-clip lg:rounded-t-[2rem] lg:shadow-[0_-12px_36px_rgba(0,0,0,0.14)]">
        <SectionAboutHome />
        <SectionWorldHome />
        <SectionStockistsHome />
        <LocationMap />
      </div>
    </main>
  );
}
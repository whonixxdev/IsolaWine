import Image from "next/image";
import type { ReactNode } from "react";
import TextTitle from "@/app/components/ui/title/Texttitle";
import { bodyFont } from "@/app/About/about-fonts";

interface AboutStoryProps {
  children?: ReactNode;
}

export default function AboutStory({ children }: AboutStoryProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl">
          <Image
            src="/assets/imgs/Background/about/BackgroundStoryAbout.png"
            alt="Isola Wine team with harvested grape crates"
            fill
            sizes="(min-width: 768px) 448px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <TextTitle eyebrow="Bali & Italy" title="Our Story" as="h2" />

          <div
            className={`${bodyFont.className} mt-8 text-sm font-light leading-relaxed text-[#1E2A21]`}
          >
            <p>
              <span className="font-semibold">Isola Wine</span> is a Balinese
              boutique winery that specializes in growing high-quality grapes by
              combining Italian viticulture knowledge with Balinese
              agricultural traditions.
              <br />
              <span className="font-semibold">The Isola Wine project</span>{" "}
              started in 2012 with a simple goal: to produce
              international-quality wine in a tropical climate. The journey,
              however, was challenging: it took two years of agricultural
              development and experimentation for the team to create a
              brand-new agronomy program that could match the standard needed
              to produce the first experimental batches of Isola Wine in 2014.
            </p>
          </div>
        </div>
      </div>

      {children && <div className="mt-12 md:mt-16">{children}</div>}
    </section>
  );
}
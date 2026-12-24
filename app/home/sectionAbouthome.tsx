"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { SERIF_FONT } from "./home-hero.data";
import MagneticWrapper from "../components/animations/Magnetic/MagneticWrapper";

interface StoryPoint {
  number: string;
  title: string;
  text: string;
}

const STORY_IMAGE = "/assets/imgs/Background/about/BackgroundAboutHome.jpg";
const STORY_LINK = "/About";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STORY_POINTS: StoryPoint[] = [
  {
    number: "01",
    title: "Organic Vision",
    text: "Grapes grown with environmentally conscious methods.",
  },
  {
    number: "02",
    title: "Less is More",
    text: "A boutique winery focused on quality, not volume.",
  },
  {
    number: "03",
    title: "Sustainability",
    text: "Paper labels, and waste returned to the vineyard.",
  },
  {
    number: "04",
    title: "Concept of Terroir",
    text: "Our wines reflect Bali’s unique terroir, shaped by volcanic soil, sunlight, climate, and landscape.",
  },
];

export default function SectionAboutHome() {
  const reduce = useReducedMotion() ?? false;

  const groupVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
  };

  const itemVariants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduce ? { duration: 0.15 } : { duration: 0.8, ease: EASE },
    },
  };

  return (
    <section className="relative w-full border-t border-[#1E2A21]/15 bg-[#F8F6EF] text-[#1E2A21]">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-[6vw] py-16 sm:gap-12 sm:py-20 lg:grid-cols-2 lg:gap-[6vw] lg:px-[4.5vw] lg:py-28">
        <motion.div
          variants={groupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[560px]"
        >
          <motion.p
            variants={itemVariants}
            className="text-xs font-medium uppercase tracking-[0.28em] text-[#6B1E2B]"
          >
            Our Story
          </motion.p>

          <motion.h2
            variants={itemVariants}
            style={SERIF_FONT}
            className="mt-5 text-[clamp(2.25rem,8.5vw,3rem)] font-normal leading-[1.08] tracking-[-0.01em] sm:text-[clamp(2.5rem,4.2vw,4.25rem)]"
          >
            A boutique winery,
            <br />
            grown with patience.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-[46ch] text-base leading-[1.65] text-[#1E2A21]/80"
          >
            Isola is a boutique winery in the North of Bali. Italian winemaking
            knowledge meets Balinese viticulture, on an island that shares its
            volcanic soil and warm climate with Sicily.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 sm:mt-9">
            <MagneticWrapper range={0.1}>
              <Link
                href={STORY_LINK}
                className="inline-flex items-center gap-3 rounded-full border border-[#1E2A21]/60 px-7 py-3.5 text-xs uppercase tracking-[0.26em] text-[#1E2A21] transition-colors duration-300 hover:bg-[#1E2A21] hover:text-[#F8F6EF]"
              >
                Read our story
                <span aria-hidden="true">→</span>
              </Link>
            </MagneticWrapper>
          </motion.div>

          <div className="mt-11 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-9">
            {STORY_POINTS.map((point) => (
              <motion.div
                key={point.number}
                variants={itemVariants}
                className="border-t border-[#1E2A21]/20 pt-4"
              >
                <p
                  style={SERIF_FONT}
                  className="text-lg leading-none text-[#1E2A21]/70"
                >
                  {point.number}
                </p>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[#1E2A21]">
                  {point.title}
                </p>
                <p className="mt-2 text-sm leading-[1.6] text-[#1E2A21]/70">
                  {point.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={reduce ? { duration: 0.15 } : { duration: 1, ease: EASE }}
          className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-2xl bg-[#E5DBC0]/60 lg:ml-auto"
        >
          <Image
            src={STORY_IMAGE}
            alt="Winery team harvesting grapes in the vineyard"
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 90vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
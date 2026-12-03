"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import HeroRelaxSection from "./HeroRelaxSection";
import { SERIF_FONT } from "./home-hero.data";

const HERO_IMAGE = "/assets/imgs/Background/home/BackgroundMobile.jpg";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const LETTERS = "ISOLA".split("");
const MAX_SCALE_DROP = 0.08;
const MAX_DIM = 0.5;

const getProgress = (scrollY: number) => {
  const height = typeof window === "undefined" ? 800 : window.innerHeight;
  return Math.min(Math.max(scrollY / height, 0), 1);
};

export default function HomeHeroMobile() {
  const reduce = useReducedMotion() ?? false;
  const relaxRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const scale = useTransform(
    scrollY,
    (value) => 1 - getProgress(value) * MAX_SCALE_DROP,
  );
  const dim = useTransform(scrollY, (value) => getProgress(value) * MAX_DIM);

  const groupVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.14,
        delayChildren: reduce ? 0 : 0.25,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduce ? { duration: 0.15 } : { duration: 0.8, ease: EASE },
    },
  };

  return (
    <div className="relative w-full bg-[#1E2A21]">
      <motion.div
        style={reduce ? undefined : { scale }}
        className="sticky top-0 z-0 h-[100lvh] w-full overflow-hidden bg-[#1E2A21] will-change-transform"
      >
        <Image
          src={HERO_IMAGE}
          alt="Harvester picking white grapes from the vines at the Isola vineyard in Bali"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[30%_50%]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1E2A21] opacity-40"
        />

        <motion.div
          aria-hidden="true"
          style={{ opacity: dim }}
          className="absolute inset-0 bg-[#1E2A21]"
        />

        <motion.div
          variants={groupVariants}
          initial="hidden"
          animate="visible"
          className="absolute inset-x-0 top-0 flex h-svh flex-col justify-between px-[6vw] pb-[6svh] pt-28"
        >
          <motion.p
            variants={itemVariants}
            className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-[#F4F1EA]"
          >
            <span className="h-px w-8 bg-[#C49A3C]" />
            Welcome to Isola Wine
          </motion.p>

          <div>
            <motion.p
              variants={itemVariants}
              style={SERIF_FONT}
              className="max-w-[16ch] text-[clamp(1.75rem,8vw,2.5rem)] italic leading-[1.12] text-[#F4F1EA]"
            >
              Italian craft, grown in Bali.
            </motion.p>

            <h1
              aria-label="Isola"
              style={SERIF_FONT}
              className="mt-6 flex text-[length:min(23vw,9rem)] font-medium leading-none tracking-[0.03em] text-[#F4F1EA]"
            >
              {LETTERS.map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  aria-hidden="true"
                  className="-my-[0.08em] inline-block overflow-hidden py-[0.08em]"
                >
                  <motion.span
                    initial={reduce ? { opacity: 0 } : { y: "110%" }}
                    animate={reduce ? { opacity: 1 } : { y: "0%" }}
                    transition={
                      reduce
                        ? { duration: 0.15 }
                        : {
                            duration: 0.9,
                            ease: EASE,
                            delay: 0.6 + index * 0.07,
                          }
                    }
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center justify-between gap-4 border-t border-[#F4F1EA]/35 pt-4"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-[#F4F1EA]/85">
                Buleleng · North Bali
              </p>
              <Link
                href="/About"
                className="inline-flex shrink-0 items-center gap-2 border-b border-[#C49A3C] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#F4F1EA]"
              >
                Our Story
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative z-10 overflow-hidden rounded-t-[28px] bg-[#F8F6EF]">
        <HeroRelaxSection
          relaxRef={relaxRef}
          landingRef={landingRef}
          flow
        />
      </div>
    </div>
  );
}
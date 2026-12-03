"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig, motion, type Variants } from "motion/react";
import HeroRelaxSection from "./HeroRelaxSection";
import { SERIF_FONT } from "./home-hero.data";
import { MOBILE_HERO } from "./Homeheromobile.data";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;
const TITLE_LETTERS = MOBILE_HERO.title.split("");

const group: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.25, staggerChildren: 0.12 } },
};

const titleGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const letterRise: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

export default function HomeHeroMobile() {
  const rootRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const relaxRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const photo = photoRef.current;

    if (!root || !photo) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(photo, {
        scale: 0.85,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });

    const refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshFrame);
      mm.revert();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="relative">
        <section className="sticky top-0 z-0 h-svh w-full overflow-hidden bg-[#1E2A21] text-[#F8F6EF]">
          <div
            ref={photoRef}
            className="absolute inset-0 origin-center will-change-transform"
          >
            <Image
              src={MOBILE_HERO.image}
              alt={MOBILE_HERO.imageAlt}
              fill
              priority
              sizes="100vw"
              style={{ objectPosition: MOBILE_HERO.imagePosition }}
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#1E2A21]/45"
            />
          </div>

          <motion.div
            variants={group}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex h-full flex-col justify-between px-[7vw] pb-14 pt-[7.5rem] sm:px-[8vw]"
          >
            <div>
              <motion.p
                variants={rise}
                className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] sm:text-[11px]"
              >
                <span className="h-px w-8 bg-[#C49A3C]" />
                {MOBILE_HERO.eyebrow}
              </motion.p>

              <motion.p
                variants={rise}
                style={SERIF_FONT}
                className="mt-5 max-w-[16ch] text-[clamp(1.9rem,8.4vw,3.25rem)] font-normal italic leading-[1.1]"
              >
                {MOBILE_HERO.welcome}
              </motion.p>
            </div>

            <div>
              <motion.p
                variants={rise}
                className="mb-3 text-[10px] font-medium uppercase tracking-[0.34em] text-[#F8F6EF]/85 sm:text-[11px]"
              >
                {MOBILE_HERO.tagline}
              </motion.p>

              <motion.h1
                variants={titleGroup}
                aria-label="Isola"
                style={SERIF_FONT}
                className="flex text-[clamp(5rem,26vw,13rem)] font-medium leading-none tracking-[0.04em] text-[#C49A3C]"
              >
                {TITLE_LETTERS.map((letter: string, index: number) => (
                  <span
                    key={`${letter}-${index}`}
                    aria-hidden="true"
                    className="-mx-[0.05em] -my-[0.1em] inline-block overflow-hidden px-[0.05em] py-[0.1em]"
                  >
                    <motion.span
                      variants={letterRise}
                      className="inline-block"
                    >
                      {letter}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>

              <motion.div
                variants={rise}
                className="mt-7 flex items-end justify-between gap-6 border-t border-[#F8F6EF]/25 pt-5"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#F8F6EF]/85 sm:text-[11px]">
                  {MOBILE_HERO.location}
                </p>
                <Link
                  href={MOBILE_HERO.ctaHref}
                  className="inline-flex items-center gap-2 border-b border-[#C49A3C] pb-1 text-[11px] font-medium uppercase tracking-[0.28em] text-[#F8F6EF]"
                >
                  {MOBILE_HERO.ctaLabel}
                  <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <div className="relative z-10 -mt-6 overflow-hidden rounded-t-[1.75rem] bg-[#F8F6EF] shadow-[0_-10px_30px_rgba(0,0,0,0.12)]">
          <HeroRelaxSection
            relaxRef={relaxRef}
            landingRef={landingRef}
            flow
          />
        </div>
      </div>
    </MotionConfig>
  );
}
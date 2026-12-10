"use client";

import { useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Cormorant_Garamond, Jost } from "next/font/google";
import {
  MotionConfig,
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { VINEYARDS_HERO } from "./Vineyards.data";

const titleFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const labelFont = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const EASE = [0.22, 1, 0.36, 1] as const;
const TITLE_LETTERS = "ISOLA".split("");
const DESKTOP_QUERY = "(min-width: 1024px)";
const REPLAY_VIEWPORT = { once: false, amount: "some" as const };

const eyebrowClass =
  "flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.34em] sm:text-[11px] lg:text-[12px]";

const titleGroup: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.2, staggerChildren: 0.09 } },
};

const letterRise: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: EASE },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const footerGroup: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.65, staggerChildren: 0.12 } },
};

const subscribeDesktop = (callback: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;

const getDesktopServerSnapshot = () => false;

export default function VineyardsHero() {
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative isolate h-svh min-h-[34rem] w-full bg-[#1E2A21]"
      >
        <motion.div
          key={`bg-${pathname}`}
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={REPLAY_VIEWPORT}
          transition={{ duration: 1.5, ease: EASE }}
          className="absolute inset-0 will-change-transform"
        >
          {VINEYARDS_HERO.image ? (
            <Image
              src={VINEYARDS_HERO.image}
              alt={VINEYARDS_HERO.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          ) : null}
        </motion.div>

        <div aria-hidden="true" className="absolute inset-0 bg-[#1E2A21]/30" />

        <motion.div
          style={
            isDesktop ? { opacity: contentOpacity, y: contentY } : undefined
          }
          className="absolute inset-0 z-10 text-[#F8F6EF]"
        >
          <div className="flex h-full items-center justify-center px-[6vw] pb-[3svh]">
            <motion.div
              key={`title-${pathname}`}
              variants={titleGroup}
              initial="hidden"
              whileInView="visible"
              viewport={REPLAY_VIEWPORT}
              className="flex flex-col items-center"
            >
              <motion.p
                variants={fadeUp}
                className={`${labelFont.className} ${eyebrowClass} mb-5 lg:mb-8`}
              >
                <span className="h-px w-8 bg-[#C49A3C] lg:w-12" />
                <span className="-mr-[0.34em]">Grown in Bali</span>
                <span className="h-px w-8 bg-[#C49A3C] lg:w-12" />
              </motion.p>

              <h1
                aria-label="Isola Vineyards"
                className={`${titleFont.className} flex flex-col items-center text-center`}
              >
                <span
                  aria-hidden="true"
                  className="-mr-[0.08em] flex text-[clamp(4.25rem,10.5vw,9.5rem)] font-light leading-none tracking-[0.08em]"
                >
                  {TITLE_LETTERS.map((letter, index) => (
                    <span
                      key={`${letter}-${index}`}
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
                </span>
                <motion.span
                  aria-hidden="true"
                  variants={fadeUp}
                  className="-mt-[1vw] -mr-[0.04em] text-[clamp(1.75rem,4.6vw,4.25rem)] font-normal uppercase italic leading-none tracking-[0.04em]"
                >
                  Vineyards
                </motion.span>
              </h1>

              <motion.p
                variants={fadeUp}
                className={`${labelFont.className} mt-5 max-w-[20rem] text-center text-[13px] leading-relaxed tracking-[0.04em] text-[#F8F6EF]/90 sm:text-[14px] lg:mt-7 lg:max-w-none lg:text-[15px]`}
              >
                International grapes, grown in the tropics.
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            key={`footer-${pathname}`}
            variants={footerGroup}
            initial="hidden"
            whileInView="visible"
            viewport={REPLAY_VIEWPORT}
            className={`${labelFont.className} absolute inset-x-0 bottom-0 flex justify-center px-[6vw] pb-10 lg:px-[4vw] lg:pb-[7svh]`}
          >
            <motion.p
              variants={fadeUp}
              aria-hidden="true"
              className="-mr-[0.34em] text-[11px] font-normal uppercase tracking-[0.34em] sm:text-[12px] lg:text-[13px]"
            >
              Scroll
            </motion.p>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
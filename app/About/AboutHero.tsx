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

const titleGroup: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.14, staggerChildren: 0.06 } },
};

const letterRise: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.75, ease: EASE },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const footerGroup: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.4, staggerChildren: 0.08 } },
};

const subscribeDesktop = (callback: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;

const getDesktopServerSnapshot = () => false;

export default function AboutHero() {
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
        className="relative h-svh min-h-[36rem] w-full overflow-hidden rounded-b-[15px] bg-[#1E2A21]"
      >
        <motion.div
          key={`bg-${pathname}`}
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={REPLAY_VIEWPORT}
          transition={{ duration: 1.35, ease: EASE }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/assets/imgs/Background/about/BackgroundAbout.png"
            alt="Isola Wine Team Harvest in Bali"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[38%_25%] lg:object-[center_28%]"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#151E17]/65 via-[#151E17]/48 to-[#151E17]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,30,23,0.42)_0%,rgba(21,30,23,0.12)_65%,rgba(21,30,23,0.45)_100%)]"
        />

        <motion.div
          style={
            isDesktop ? { opacity: contentOpacity, y: contentY } : undefined
          }
          className="absolute inset-0 z-10 text-[#F8F6EF]"
        >
          <div className="flex h-full items-center justify-center px-[7vw] pb-[4svh]">
            <motion.div
              key={`title-${pathname}`}
              variants={titleGroup}
              initial="hidden"
              whileInView="visible"
              viewport={REPLAY_VIEWPORT}
              className="flex flex-col items-center"
            >
              <span
                className={`${labelFont.className} mb-3 text-[10px] font-medium uppercase tracking-[0.34em] text-[#E3C27A] sm:text-[11px]`}
              >
                Quality Balinese Wine
              </span>

              <h1
                aria-label="Isola About"
                className={`${titleFont.className} flex flex-col items-center text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]`}
              >
                <span
                  aria-hidden="true"
                  className="-mr-[0.08em] flex text-[clamp(4rem,10vw,9rem)] font-light leading-none tracking-[0.08em]"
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
                  className="-mt-[0.8vw] -mr-[0.04em] text-[clamp(1.6rem,4.1vw,3.75rem)] font-normal uppercase italic leading-none tracking-[0.06em] text-[#F8F6EF]/95"
                >
                  About
                </motion.span>
              </h1>

              <span
                aria-hidden="true"
                className="mt-5 h-px w-12 bg-[#C49A3C]/70"
              />

              <motion.p
                variants={fadeUp}
                className={`${labelFont.className} mt-4 max-w-[21rem] text-center text-[13px] leading-relaxed tracking-[0.05em] text-[#F8F6EF]/90 sm:max-w-[26rem] sm:text-[14px] lg:mt-5 lg:max-w-[30rem] lg:text-[15px]`}
              >
                Italian winemaking heritage cultivated in Bali.
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            key={`footer-${pathname}`}
            variants={footerGroup}
            initial="hidden"
            whileInView="visible"
            viewport={REPLAY_VIEWPORT}
            className={`${labelFont.className} absolute inset-x-0 bottom-0 flex justify-center px-[7vw] pb-9 lg:px-[5vw] lg:pb-[6svh]`}
          >
            <motion.p
              variants={fadeUp}
              aria-hidden="true"
              className="-mr-[0.36em] text-[10px] font-normal uppercase tracking-[0.36em] text-[#F8F6EF]/75 sm:text-[11px] lg:text-[12px]"
            >
              Scroll
            </motion.p>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
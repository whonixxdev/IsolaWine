"use client";

import { useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from "motion/react";
import MagneticWrapper from "../components/animations/Magnetic/MagneticWrapper";
import OurStoryButton from "../components/ui/button/OurStoryButton";
import DiscoverOurWinesButton from "../components/ui/button/DiscoverOurWinesButton";
import {
  SERIF_FONT,
  WINE_SHOWCASE,
  type WineShowcaseItem,
} from "./home-hero.data";
import OutlineLinkButton from "../components/ui/button/OutlineLinkButton";

interface HeroRelaxSectionProps {
  relaxRef: RefObject<HTMLDivElement | null>;
  landingRef: RefObject<HTMLDivElement | null>;
  flow?: boolean;
}

const SLIDE_DURATION = 1;
const SLIDE_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const TEXT_EASE_IN: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TEXT_EASE_OUT: [number, number, number, number] = [0.64, 0, 0.78, 0];
const TRACK_STEP = "-33.3333%";
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

const STANDARD_BOTTLE_MAP: Record<string, string> = {
  "rosso": "/assets/imgs/botol/standar/StandarRossoreg.png",
  "bianco": "/assets/imgs/botol/standar/StandarBianco.png",
  "rosato": "/assets/imgs/botol/standar/StandarRosatoreg.png",
  "moscato-dolce": "/assets/imgs/botol/standar/StandarMoscatoDolcereg.png",
  "moscato dolce": "/assets/imgs/botol/standar/StandarMoscatoDolcereg.png",
  "riserva": "/assets/imgs/botol/standar/StandarSyrahRiserve.PNG",
  "syrah riserva": "/assets/imgs/botol/standar/StandarSyrahRiserve.png",
  "rubino dolce": "/assets/imgs/botol/standar/StandarRubinoDolce.png",
};

function resolveStandardWine(wine: WineShowcaseItem): WineShowcaseItem {
  const normalizedKey = `${wine.id} ${wine.title}`.toLowerCase();
  const matchedEntry = Object.entries(STANDARD_BOTTLE_MAP).find(([key]) =>
    normalizedKey.includes(key),
  );
  const standardImage = matchedEntry
    ? matchedEntry[1]
    : wine.image.replace(/\/limited\//i, "/standar/");
  const cleanTitle = wine.title
    .replace(/\blimited(\s+edition)?\b/gi, "")
    .trim();

  return {
    ...wine,
    title: cleanTitle || wine.title,
    image: standardImage,
    note: "See details About wine",
    href: "/Wine",
  };
}

const createInfoGroupVariants = (reduce: boolean): Variants => ({
  enter: {},
  center: { transition: { staggerChildren: reduce ? 0 : 0.09 } },
  exit: { transition: { staggerChildren: reduce ? 0 : 0.04 } },
});

const createInfoItemVariants = (reduce: boolean): Variants => ({
  enter: reduce ? { opacity: 0 } : { opacity: 0, y: -18, x: 28 },
  center: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: reduce
      ? { duration: 0.15 }
      : { duration: 0.6, ease: TEXT_EASE_IN },
  },
  exit: reduce
    ? { opacity: 0, transition: { duration: 0.1 } }
    : {
        opacity: 0,
        y: 14,
        x: -28,
        transition: { duration: 0.3, ease: TEXT_EASE_OUT },
      },
});

export default function HeroRelaxSection({
  relaxRef,
  landingRef,
  flow = false,
}: HeroRelaxSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const slideDuration = reduce ? 0.01 : SLIDE_DURATION;
  const infoGroupVariants = createInfoGroupVariants(reduce);
  const infoItemVariants = createInfoItemVariants(reduce);

  const standardWines = WINE_SHOWCASE.map(resolveStandardWine);
  const totalWines = standardWines.length;
  const [startIndex, setStartIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const slidingRef = useRef(false);
  const trackControls = useAnimationControls();

  const trackWines = [0, 1, 2].map(
    (offset) => standardWines[(startIndex + offset) % totalWines],
  );
  const textWines = [0, 1].map(
    (offset) => standardWines[(textIndex + offset) % totalWines],
  );

  const handleNextWine = async () => {
    if (slidingRef.current) return;
    slidingRef.current = true;
    setIsSliding(true);

    const nextIndex = (startIndex + 1) % totalWines;
    setTextIndex(nextIndex);

    await trackControls.start({
      x: TRACK_STEP,
      transition: { duration: slideDuration, ease: SLIDE_EASE },
    });

    flushSync(() => {
      setStartIndex(nextIndex);
    });
    trackControls.set({ x: "0%" });

    slidingRef.current = false;
    setIsSliding(false);
  };

  const handlePrevWine = async () => {
    if (slidingRef.current) return;
    slidingRef.current = true;
    setIsSliding(true);

    const prevIndex = (startIndex - 1 + totalWines) % totalWines;
    setTextIndex(prevIndex);

    flushSync(() => {
      setStartIndex(prevIndex);
    });
    trackControls.set({ x: TRACK_STEP });

    await trackControls.start({
      x: "0%",
      transition: { duration: slideDuration, ease: SLIDE_EASE },
    });

    slidingRef.current = false;
    setIsSliding(false);
  };

  const handlePanEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const isHorizontal = Math.abs(info.offset.x) > Math.abs(info.offset.y);
    if (!isHorizontal) return;

    const isSwipeLeft =
      info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY;
    const isSwipeRight =
      info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY;

    if (isSwipeLeft) {
      void handleNextWine();
    } else if (isSwipeRight) {
      void handlePrevWine();
    }
  };

  return (
    <div
      ref={relaxRef}
      className={`${
        flow ? "relative h-svh" : "absolute left-0 top-full z-20 h-full"
      } w-full overflow-hidden bg-[#F8F6EF] pt-24 text-[#1E2A21] lg:pt-0`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12vw] top-[14%] z-0 hidden h-[70svh] w-[52vw] rounded-full bg-[#E5DBC0] opacity-85 blur-[130px] lg:block"
      />

      <div className="relative z-10 flex h-full w-full flex-col border-t border-[#1E2A21]/15 lg:grid lg:grid-cols-12">
        <div className="order-2 flex min-h-0 flex-1 flex-col justify-between border-[#1E2A21]/15 lg:order-1 lg:col-span-6 lg:border-r">
          <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden px-[6vw] py-3 sm:px-[5vw] sm:py-6 lg:overflow-visible lg:px-[4.5vw] lg:py-10">
            <h1
              data-relax
              style={SERIF_FONT}
              className="text-[length:clamp(1.5rem,min(8vw,4.4svh),2.5rem)] font-normal leading-[1.05] tracking-[-0.015em] text-[#1E2A21] sm:text-[clamp(2.25rem,5vw,3.25rem)] lg:text-[clamp(2.75rem,5.6vw,6rem)]"
            >
              Wines from
              <br />
              Buleleng Coast
            </h1>

            <p
              data-relax
              className="mt-3 max-w-[44ch] text-[length:clamp(0.8125rem,3.5vw,0.9375rem)] leading-[1.6] text-[#1E2A21]/80 [@media(max-height:600px)]:hidden sm:mt-5 sm:text-[15.5px] sm:leading-[1.65] lg:mt-7 lg:text-[16.5px]"
            >
              Isola means island in Italian. Our wines are grown in Buleleng
              Coast, North of Bali, and made with Italian winemaking knowledge.
            </p>

            <div data-relax className="mt-4 sm:mt-8 lg:mt-12">
              <DiscoverOurWinesButton href="/Wine" />
            </div>
          </div>

          <div
            data-relax
            className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-[#1E2A21]/15 px-[6vw] py-3 sm:gap-4 sm:px-[5vw] sm:py-4 lg:px-[4.5vw] lg:py-3.5"
          >
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
              <div className="relative hidden h-14 w-24 shrink-0 overflow-hidden bg-[#E5DBC0]/60 sm:block">
                <Image
                  src="/assets/imgs/Background/home/BackgroundHome.png"
                  alt="Wine tasting"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 max-w-[30ch]">
                <p
                  style={SERIF_FONT}
                  className="text-[length:clamp(0.9375rem,4.2vw,1.0625rem)] font-medium leading-snug text-[#1E2A21] sm:text-[17px]"
                >
                  Visit the winery
                </p>
                <p className="mt-1 text-[length:clamp(0.75rem,3.3vw,0.875rem)] leading-[1.45] text-[#1E2A21]/75">
                  Tastings and tours at our winery in Tajun, Buleleng.
                </p>
              </div>
            </div>

            <OutlineLinkButton
              href="/Contact"
              label="Reserve"
              tone="dark"
              className="lg:hidden"
            />

            {/* <Link
              href="/Contact"
              className="inline-flex shrink-0 items-center gap-2 border-b border-[#C49A3C] pb-1 text-xs uppercase tracking-[0.2em] text-[#1E2A21] lg:hidden"
            >
              Reserve
              <span aria-hidden="true">→</span>
            </Link> */}

            <div className="hidden lg:block">
              <MagneticWrapper range={0.1}>
                <div className="-m-4 shrink-0 p-4">
                  <div className="relative h-auto w-auto">
                    <div className="static origin-center scale-[0.65]">
                      <OurStoryButton />
                    </div>
                  </div>
                </div>
              </MagneticWrapper>
            </div>
          </div>
        </div>

        <div className="relative order-1 flex shrink-0 flex-col border-b border-[#1E2A21]/15 lg:order-2 lg:col-span-6 lg:h-full lg:min-h-0 lg:border-b-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-20 w-px bg-[#1E2A21]/15"
          />

          <div className="absolute left-1/2 top-[34%] z-30 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <MagneticWrapper range={0.35}>
              <div className="-m-4 p-4">
                <button
                  type="button"
                  onClick={handleNextWine}
                  disabled={isSliding}
                  aria-label="Next wine bottle"
                  className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#1E2A21]/55 bg-[#F8F6EF]/90 text-[11px] tracking-[0.04em] text-[#1E2A21] backdrop-blur-xs transition-colors duration-300 hover:border-[#1E2A21] hover:bg-[#1E2A21] hover:text-[#F8F6EF] disabled:cursor-default"
                >
                  Next
                </button>
              </div>
            </MagneticWrapper>
          </div>

          <div
            data-relax
            className="relative h-[30svh] sm:h-[36svh] md:h-[38svh] lg:h-auto lg:min-h-0 lg:flex-1"
          >
            <motion.div
              onPanEnd={handlePanEnd}
              className="absolute inset-0 touch-pan-y overflow-hidden"
            >
              <motion.div
                initial={{ x: "0%" }}
                animate={trackControls}
                className="flex h-full w-[150%] will-change-transform"
              >
                {trackWines.map((wine, slot) => (
                  <div
                    key={wine.id}
                    ref={slot === 0 ? landingRef : undefined}
                    className="flex h-full w-1/3 items-center justify-center px-2 py-2 sm:py-4"
                  >
                    <Link
                      href="/Wine"
                      aria-label={wine.title}
                      className="relative flex h-[26svh] w-full items-center justify-center sm:h-[32svh] md:h-[34svh] lg:h-[62svh]"
                    >
                      <Image
                        src={wine.image}
                        alt={wine.alt}
                        width={420}
                        height={1200}
                        priority={slot < 2}
                        draggable={false}
                        className="h-full w-auto max-w-full select-none object-contain"
                      />
                    </Link>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-30 flex items-center justify-between px-2 lg:hidden">
              <button
                type="button"
                onClick={handlePrevWine}
                disabled={isSliding}
                aria-label="Previous wine bottle"
                className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#1E2A21]/55 bg-[#F8F6EF] text-[#1E2A21] transition-colors duration-300 active:border-[#1E2A21] active:bg-[#1E2A21] active:text-[#F8F6EF] disabled:cursor-default disabled:opacity-60"
              >
                <ChevronLeft
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="h-5 w-5"
                />
              </button>
              <button
                type="button"
                onClick={handleNextWine}
                disabled={isSliding}
                aria-label="Next wine bottle"
                className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#1E2A21]/55 bg-[#F8F6EF] text-[#1E2A21] transition-colors duration-300 active:border-[#1E2A21] active:bg-[#1E2A21] active:text-[#F8F6EF] disabled:cursor-default disabled:opacity-60"
              >
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="h-5 w-5"
                />
              </button>
            </div>
          </div>

          <div data-relax className="grid grid-cols-2">
            {textWines.map((wine, column) => (
              <div key={column} className="px-3.5 pb-3 sm:px-6 sm:pb-6 lg:px-8">
                <div className="min-h-[5.5rem] border-t border-[#1E2A21]/15 pt-3 sm:min-h-[6rem] lg:min-h-[5.25rem] lg:pt-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={wine.id}
                      variants={infoGroupVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                    >
                      <motion.p
                        variants={infoItemVariants}
                        className="text-sm font-normal leading-snug text-[#1E2A21] lg:text-[13.5px]"
                      >
                        {wine.title}
                      </motion.p>
                      <motion.div
                        variants={infoItemVariants}
                        className="mt-2.5 flex items-center justify-between gap-2 lg:mt-1"
                      >
                        <span className="text-xs text-[#1E2A21]/75">
                          {wine.note}
                        </span>
                        <MagneticWrapper range={0.25}>
                          <div className="-translate-y-2 p-1">
                            <Link
                              href="/Wine"
                              aria-label={`View ${wine.title} on Wine page`}
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1E2A21]/60 bg-[#F8F6EF] text-[#1E2A21] transition-colors duration-300 hover:border-[#1E2A21] hover:bg-[#1E2A21] hover:text-[#F8F6EF]"
                            >
                              <ShoppingBag
                                aria-hidden="true"
                                strokeWidth={1.65}
                                className="h-4 w-4"
                              />
                            </Link>
                          </div>
                        </MagneticWrapper>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

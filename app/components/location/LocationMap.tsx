"use client";

import { useEffect } from "react";
import TextTitle from "../ui/title/Texttitle";

const APP_ID = "0a78dff6-6577-4a41-8cee-fcfc76c307f2";
const SCRIPT_SRC = "https://elfsightcdn.com/platform.js";

export default function LocationMap() {
  useEffect(() => {
    document.querySelector(`script[src="${SCRIPT_SRC}"]`)?.remove();

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <section className="w-full bg-[#F8F6EF] px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-10 lg:pb-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <TextTitle
            eyebrow="Find us"
            title="Find Isola Wine at your area"
            as="h2"
          />
          <p className="mt-4 text-sm leading-relaxed text-[#1E2A21]/70 sm:text-base">
            Search by wine name, use your location to see the nearest stockist,
            and get directions straight to the door.
          </p>
        </div>
        <div className="h-[520px] overflow-hidden rounded-2xl border border-[#1E2A21]/15 bg-[#1E2A21] shadow-[0_20px_60px_-30px_rgba(30,42,33,0.45)] sm:h-[560px] lg:h-[600px] [&>div]:h-full">
          <div
            className={`elfsight-app-${APP_ID}`}
            data-elfsight-app-lazy=""
          />
        </div>
      </div>
    </section>
  );
}
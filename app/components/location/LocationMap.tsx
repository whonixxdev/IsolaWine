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
        <div className="mx-auto mb-8 w-full max-w-3xl text-center sm:mb-10 [&_h2]:!text-center [&_h2]:!text-2xl [&_h2]:!leading-tight [&_h2]:![overflow-wrap:normal] [&_h2]:![word-break:normal] sm:[&_h2]:!text-3xl lg:[&_h2]:!text-4xl">
          <TextTitle
            eyebrow="Find us"
            title="Find Isola Wine at your area"
            as="h2"
          />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#1E2A21]/70 sm:text-base">
            Search by wine name, use your location to see the nearest stockist,
            and get directions straight to the door.
          </p>
        </div>
        <div className="h-[820px] overflow-hidden border border-[#1E2A21]/15 bg-[#1E2A21] shadow-[0_20px_60px_-30px_rgba(30,42,33,0.45)] sm:h-[560px] lg:h-[600px] [&>div]:h-full [&_.eapps-google-maps]:!h-full [&_.eapps-google-maps]:!min-h-0">
          <div
            className={`elfsight-app-${APP_ID}`}
            data-elfsight-app-lazy=""
          />
        </div>
      </div>
    </section>
  );
}
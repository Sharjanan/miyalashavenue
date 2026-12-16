"use client";

import dynamic from "next/dynamic";
import { ArrowRight, MapPin } from "lucide-react";

// MapLibre needs the browser (WebGL), so skip it during server rendering.
const LocationMap = dynamic(() => import("./location-map"), { ssr: false });

const ADDRESS = "Saint-Leonard, QC H1Z 4C6";
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

export function Location() {
  return (
    <section id="location" className="border-t border-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.35em]">Find the studio</p>
          <h2 className="mt-2 font-script text-7xl leading-none sm:text-8xl">Our location</h2>
          <p className="mt-6 inline-flex items-center gap-3 text-lg text-black/65">
            <MapPin className="h-5 w-5" /> {ADDRESS}
          </p>
        </div>

        <div className="border border-black/15 bg-[#fbfaf8] p-2 shadow-[12px_12px_0_#000]">
          <div className="h-[400px] w-full overflow-hidden sm:h-[460px]">
            <LocationMap />
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-black px-8 py-4 text-sm font-bold uppercase tracking-[0.13em] transition-colors hover:bg-black hover:text-white"
          >
            Get directions <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Map, { Marker, type MapRef } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

// Free, no-key light basemap that suits the site's white theme.
const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

// Centre of postcode H1Z 4C6, Saint-Leonard. Replace with the studio's exact point if needed.
export const STUDIO = { lng: -73.619112, lat: 45.581658 };

// Starts on the whole globe and flies into the studio once the map scrolls into view.
const WORLD_VIEW = { longitude: -45, latitude: 25, zoom: 1.3 };
const STUDIO_ZOOM = 15.5;
const FLY_DURATION_MS = 6500;

export default function LocationMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapRef | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!loaded || !container || !mapRef.current) return;
    const map = mapRef.current.getMap();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) {
          map.jumpTo({ center: [STUDIO.lng, STUDIO.lat], zoom: STUDIO_ZOOM });
          setArrived(true);
          return;
        }
        map.once("moveend", () => setArrived(true));
        map.flyTo({
          center: [STUDIO.lng, STUDIO.lat],
          zoom: STUDIO_ZOOM,
          duration: FLY_DURATION_MS,
          curve: 1.6,
          essential: true,
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [loaded]);

  return (
    <div ref={containerRef} className="h-full w-full bg-[#fbfaf8]">
      <Map
        ref={mapRef}
        initialViewState={WORLD_VIEW}
        style={{ width: "100%", height: "100%" }}
        mapStyle={MAP_STYLE_URL}
        // Let the page scroll past the map; zooming still works with pinch and the +/- keys.
        scrollZoom={false}
        attributionControl={{ compact: true }}
        onLoad={(event) => {
          event.target.setProjection({ type: "globe" });
          setLoaded(true);
        }}
      >
        {arrived && (
          <Marker longitude={STUDIO.lng} latitude={STUDIO.lat} anchor="bottom">
            <div className="flex animate-[fadeInUp_0.6s_ease-out] flex-col items-center">
              <span className="font-display mb-1 whitespace-nowrap rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg">
                Miya Lash Avenue
              </span>
              <svg width="28" height="36" viewBox="0 0 24 32" aria-hidden>
                <path
                  d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z"
                  fill="#000"
                />
                <circle cx="12" cy="12" r="4.5" fill="#fff" />
              </svg>
            </div>
          </Marker>
        )}
      </Map>
    </div>
  );
}

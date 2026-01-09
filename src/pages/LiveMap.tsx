import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";

type Bus = {
  id: string;
  busNumber: string;
  lat: number;
  lng: number;
};

interface Props {
  buses: Bus[];
}

export default function MapLibreMap({ buses }: Props) {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapRef.current = new maplibregl.Map({
      container: containerRef.current,
      style: "https://demotiles.maplibre.org/style.json", // FREE STYLE
      center: [77.209, 28.6139], // lng, lat (Delhi)
      zoom: 12,
    });

    mapRef.current.addControl(new maplibregl.NavigationControl());
  }, []);

  // 🔴 Update markers when buses change
  useEffect(() => {
    if (!mapRef.current) return;

    buses.forEach((bus) => {
      new maplibregl.Marker({ color: "#06b6d4" })
        .setLngLat([bus.lng, bus.lat])
        .setPopup(
          new maplibregl.Popup().setHTML(
            `<strong>${bus.busNumber}</strong>`
          )
        )
        .addTo(mapRef.current!);
    });
  }, [buses]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full rounded-xl overflow-hidden"
    />
  );
}

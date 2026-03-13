import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import { useGetCivicLocations } from "@workspace/api-client-react";
import { MapPin } from "lucide-react";

export default function CivicMap() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const clusterGroupRef = useRef<L.MarkerClusterGroup | null>(null);
  
  const { data: locations, isLoading } = useGetCivicLocations();

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current, {
      zoomControl: true,
      scrollWheelZoom: false, // Prevent accidental scrolling while scrolling page
    }).setView([44.0521, -123.0868], 13); // Eugene, OR

    // Dark cyberpunk basemap
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap &copy; CARTO",
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !locations) return;

    // Cleanup previous markers if re-running
    if (clusterGroupRef.current) {
      clusterGroupRef.current.clearLayers();
    } else {
      clusterGroupRef.current = L.markerClusterGroup({
        iconCreateFunction: function (cluster) {
          const count = cluster.getChildCount();
          return L.divIcon({
            html: `<div style="
              width: 36px; height: 36px; 
              background: rgba(83, 249, 255, 0.2); 
              border: 2px solid var(--cyan); 
              border-radius: 50%; 
              display: flex; align-items: center; justify-content: center; 
              color: var(--cyan); font-weight: bold; font-family: monospace;
              box-shadow: 0 0 15px rgba(83, 249, 255, 0.3);
            ">${count}</div>`,
            className: "custom-cluster-icon",
            iconSize: L.point(36, 36),
          });
        },
      });
      map.addLayer(clusterGroupRef.current);
    }

    const gardenIcon = L.divIcon({
      className: "",
      html: `<div style="width:20px;height:20px;border-radius:50%;background:var(--cyan);border:2px solid #111;box-shadow: 0 0 12px var(--cyan);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    const votingIcon = L.divIcon({
      className: "",
      html: `<div style="width:20px;height:20px;border-radius:50%;background:var(--pink);border:2px solid #111;box-shadow: 0 0 12px var(--pink);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    locations.forEach((loc) => {
      const marker = L.marker([loc.lat, loc.lng], {
        icon: loc.type === "garden" ? gardenIcon : votingIcon,
      });
      
      const popupHtml = `
        <div style="background: #111; border: 1px solid rgba(255,255,255,0.1); padding: 16px; border-radius: 12px; min-width: 200px;">
          <strong style="color: ${loc.type === 'garden' ? 'var(--cyan)' : 'var(--pink)'}; font-size: 16px; display: block; margin-bottom: 4px; font-family: 'Inter', sans-serif;">${loc.name}</strong>
          <em style="color: var(--muted); font-size: 11px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 12px; font-style: normal; font-weight: bold;">[ TYPE: ${loc.type} ]</em>
          <p style="color: #eee; font-size: 13px; line-height: 1.5; margin: 0; font-family: 'Inter', sans-serif;">${loc.desc}</p>
        </div>
      `;
      
      marker.bindPopup(popupHtml);
      clusterGroupRef.current?.addLayer(marker);
    });

  }, [locations]);

  return (
    <div className="flex flex-col h-full">
      <div className="text-sm font-mono text-[var(--muted)] flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[var(--cyan)]" />
          EUGENE, OR GEOSPATIAL
        </div>
        {isLoading && <span className="animate-pulse text-[var(--cyan)]">SYNCING...</span>}
      </div>
      
      <div 
        ref={mapRef} 
        className="w-full flex-1 min-h-[480px] rounded-[18px] border border-[var(--line)] bg-[#050505] z-0 overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] relative" 
      />
      
      <div className="flex items-center gap-6 mt-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--muted)]">
          <div className="w-3 h-3 rounded-full bg-[var(--cyan)] shadow-[0_0_8px_var(--cyan)]" />
          GARDEN NODE
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--muted)]">
          <div className="w-3 h-3 rounded-full bg-[var(--pink)] shadow-[0_0_8px_var(--pink)]" />
          VOTING NODE
        </div>
      </div>
    </div>
  );
}

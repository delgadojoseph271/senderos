import React, { useState, useEffect, useRef, useMemo } from 'react';
import L from 'leaflet';
import type { RouteItem, Zone } from '../types';
import {
  MapPin,
  Navigation,
  ExternalLink,
  Layers,
  Compass,
  Globe,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react';

interface InteractiveMapProps {
  routes: RouteItem[];
  zones: Zone[];
  onSelectRoute: (route: RouteItem) => void;
}

type MapLayerStyle = 'voyager' | 'topo' | 'satellite';

const TILE_LAYERS: Record<
  MapLayerStyle,
  { url: string; attribution: string; maxZoom: number }
> = {
  voyager: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 18,
  },
  topo: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; National Geographic, USGS, DeLorme',
    maxZoom: 18,
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
    maxZoom: 18,
  },
};

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  routes,
  zones,
  onSelectRoute,
}) => {
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [mapStyle, setMapStyle] = useState<MapLayerStyle>('voyager');
  const [activeRouteId, setActiveRouteId] = useState<number>(routes[0]?.id || 1);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredRoutes = useMemo(() => {
    if (selectedZone === 'all') return routes;
    return routes.filter((r) => r.zone?.slug === selectedZone);
  }, [routes, selectedZone]);

  const activeRoute = useMemo(() => {
    return (
      filteredRoutes.find((r) => r.id === activeRouteId) ||
      filteredRoutes[0] ||
      routes[0] ||
      null
    );
  }, [filteredRoutes, activeRouteId, routes]);

  // Initialize Leaflet Map (100% Free of API Keys)
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [8.58, -82.38],
      zoom: 10,
      zoomControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    const cfg = TILE_LAYERS[mapStyle];
    const tileLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);

    // Automatic fallback to standard OpenStreetMap if any CDN tile fails
    let fallbackTriggered = false;
    tileLayer.on('tileerror', () => {
      if (!fallbackTriggered) {
        fallbackTriggered = true;
        tileLayer.setUrl('https://tile.openstreetmap.org/{z}/{x}/{y}.png');
      }
    });

    const markersGroup = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    tileLayerRef.current = tileLayer;
    markersLayerRef.current = markersGroup;

    // Ensure Leaflet recalculates container dimensions properly
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Switch tile style (Carto Voyager / Esri Topo / Esri Satellite — all key-free)
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const cfg = TILE_LAYERS[mapStyle];
    tileLayerRef.current.setUrl(cfg.url);
  }, [mapStyle]);

  // Render Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersGroup = markersLayerRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    filteredRoutes.forEach((route) => {
      const isSelected = activeRoute?.id === route.id;

      const badgeColor =
        route.difficulty === 'difícil' || route.difficulty === 'experto'
          ? '#C84B31'
          : route.difficulty === 'moderado'
          ? '#B76E14'
          : '#1F5C42';

      const iconHtml = `
        <div style="
          width: 76px;
          height: 30px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: ${isSelected ? 'scale(1.16)' : 'scale(1)'};
          transition: transform 0.25s ease;
        ">
          ${
            isSelected
              ? `<span style="position:absolute; width:40px; height:40px; border-radius:9999px; background:${badgeColor}; opacity:0.28; animation: ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></span>`
              : ''
          }
          <div style="
            background: ${isSelected ? '#122B21' : badgeColor};
            color: #FFFFFF;
            border: 2.5px solid #F6F4EF;
            border-radius: 9999px;
            padding: 3px 9px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px;
            font-weight: 700;
            box-shadow: 0 6px 16px rgba(18,43,33,0.34);
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 4px;
          ">
            <span style="width:6px; height:6px; border-radius:9999px; background:${
              isSelected ? '#D96B43' : '#F6F4EF'
            };"></span>
            <span>${route.distance_km}km</span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-chiriqui-marker',
        iconSize: [76, 30],
        iconAnchor: [38, 15],
      });

      const marker = L.marker([route.start_lat, route.start_lng], {
        icon: customIcon,
      });

      marker.on('click', () => {
        setActiveRouteId(route.id);
        map.flyTo([route.start_lat, route.start_lng], Math.max(map.getZoom(), 12), {
          duration: 0.9,
        });
      });

      marker.addTo(markersGroup);
    });
  }, [filteredRoutes, activeRoute]);

  const handleSelectRouteFromList = (route: RouteItem) => {
    setActiveRouteId(route.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([route.start_lat, route.start_lng], 12, {
        duration: 1.0,
      });
    }
  };

  const handleZoneChange = (slug: string) => {
    setSelectedZone(slug);
    if (!mapInstanceRef.current) return;

    if (slug === 'all') {
      mapInstanceRef.current.flyTo([8.58, -82.38], 10, { duration: 1.0 });
      return;
    }

    const matching = routes.filter((r) => r.zone?.slug === slug);
    if (matching.length > 0) {
      setActiveRouteId(matching[0].id);
      mapInstanceRef.current.flyTo([matching[0].start_lat, matching[0].start_lng], 12, {
        duration: 1.0,
      });
    } else {
      const zoneObj = zones.find((z) => z.slug === slug);
      if (zoneObj?.lat && zoneObj?.lng) {
        mapInstanceRef.current.flyTo([zoneObj.lat, zoneObj.lng], 12, { duration: 1.0 });
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-left">
      {/* Section Header & Map Layer Switcher */}
      <div className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C84B31] font-semibold">
              CARTOGRAFÍA INTERACTIVA · WGS84
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E6F2EC] text-[#1B4332] border border-[#B7D7C8] font-mono-tech text-[11px] font-semibold">
              <CheckCircle2 className="w-3 h-3" />
              OpenStreetMap / Esri (Sin API Key)
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#122B21] mt-1">
            Ubicación de Cabeceras de Sendero (Trailheads)
          </h2>
          <p className="text-xs sm:text-sm text-[#545E57] mt-1">
            Selecciona cualquier pin sobre el mapa de Chiriquí para inspeccionar coordenadas de inicio, altitud y navegación directa.
          </p>
        </div>

        {/* Map Layer Toggle: Cartográfico / Relieve Topo / Satélite */}
        <div className="flex items-center gap-1.5 self-start lg:self-auto bg-[#EAE6DC] p-1 rounded-xl border border-[#DCD6C8]">
          <button
            type="button"
            onClick={() => setMapStyle('voyager')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mapStyle === 'voyager'
                ? 'bg-[#122B21] text-white shadow-2xs'
                : 'text-[#4A554E] hover:text-[#122B21]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Cartográfico</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('topo')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mapStyle === 'topo'
                ? 'bg-[#122B21] text-white shadow-2xs'
                : 'text-[#4A554E] hover:text-[#122B21]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Relieve Topo</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('satellite')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mapStyle === 'satellite'
                ? 'bg-[#122B21] text-white shadow-2xs'
                : 'text-[#4A554E] hover:text-[#122B21]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Satélite</span>
          </button>
        </div>
      </div>

      {/* Zone Quick Selector */}
      <div className="mb-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => handleZoneChange('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
            selectedZone === 'all'
              ? 'bg-[#122B21] text-white shadow-xs'
              : 'bg-white border border-[#E2DDD2] text-[#3B443E] hover:border-[#122B21]/40'
          }`}
        >
          Toda la Provincia ({routes.length})
        </button>
        {zones
          .filter((z) => routes.some((r) => r.zone?.slug === z.slug))
          .map((z) => {
            const count = routes.filter((r) => r.zone?.slug === z.slug).length;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => handleZoneChange(z.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                  selectedZone === z.slug
                    ? 'bg-[#122B21] text-white shadow-xs'
                    : 'bg-white border border-[#E2DDD2] text-[#3B443E] hover:border-[#122B21]/40'
                }`}
              >
                {z.name} ({count})
              </button>
            );
          })}
      </div>

      {/* Main Split Grid: Real Leaflet Map + Interactive Trailhead List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Column (8 cols on lg) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#DDD7C9] overflow-hidden shadow-md relative">
          <div
            ref={mapContainerRef}
            className="w-full h-[380px] sm:h-[480px] lg:h-[580px] z-10"
          />

          {/* Floating Active Route Telemetry Bar inside Map */}
          {activeRoute && (
            <div className="p-4 sm:p-5 bg-[#122B21] text-[#F6F4EF] border-t border-[#25493A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={activeRoute.cover_image}
                  alt={activeRoute.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-white/15 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#E9A178] font-semibold">
                      {activeRoute.zone?.name} · {activeRoute.category?.name}
                    </span>
                    <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-white/10 text-[#D4E2DA]">
                      {activeRoute.start_lat.toFixed(5)}°N, {Math.abs(activeRoute.start_lng).toFixed(5)}°W
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-semibold text-white truncate mt-0.5">
                    {activeRoute.name}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-[#B7CEC2] font-mono-tech mt-0.5">
                    <span>{activeRoute.distance_km} km</span>
                    <span>·</span>
                    <span>+{activeRoute.elevation_gain_m} m</span>
                    <span>·</span>
                    <span className="capitalize">{activeRoute.difficulty}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={`https://www.google.com/maps?q=${activeRoute.start_lat},${activeRoute.start_lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  <span>Cómo llegar</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectRoute(activeRoute)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#D96B43] hover:bg-[#C25A34] text-white transition-colors shadow-sm cursor-pointer"
                >
                  <span>Abrir Ficha</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Trailhead Directory Sidebar (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between px-1 pb-1 border-b border-[#E2DDD2]">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#545E57] font-semibold">
              Puntos de Partida ({filteredRoutes.length})
            </span>
            <span className="text-[11px] text-[#6E7871]">Clic para centrar pin</span>
          </div>

          {filteredRoutes.map((route) => {
            const isSelected = activeRoute?.id === route.id;
            return (
              <div
                key={route.id}
                onClick={() => handleSelectRouteFromList(route)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-[#122B21] text-white border-[#122B21] shadow-md'
                    : 'bg-white text-[#161C18] border-[#E2DDD2] hover:border-[#122B21]/40'
                }`}
              >
                <img
                  src={route.cover_image}
                  alt={route.name}
                  className="w-14 h-14 rounded-lg object-cover shrink-0 border border-black/10"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[11px] font-semibold flex items-center gap-1 ${
                        isSelected ? 'text-[#E9A178]' : 'text-[#2D6A4F]'
                      }`}
                    >
                      <Navigation className="w-2.5 h-2.5" />
                      {route.zone?.name}
                    </span>
                    <span
                      className={`font-mono-tech text-[10px] ${
                        isSelected ? 'text-[#B7CEC2]' : 'text-[#6E7871]'
                      }`}
                    >
                      {route.start_lat.toFixed(3)}°N
                    </span>
                  </div>

                  <h4
                    className={`font-editorial text-base font-semibold truncate mt-0.5 ${
                      isSelected ? 'text-white' : 'text-[#122B21]'
                    }`}
                  >
                    {route.name}
                  </h4>

                  <div
                    className={`flex items-center gap-3 text-xs font-mono-tech mt-1 ${
                      isSelected ? 'text-[#D4E2DA]' : 'text-[#545E57]'
                    }`}
                  >
                    <span>{route.distance_km} km</span>
                    <span className="flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />+{route.elevation_gain_m}m
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {Math.floor(route.duration_minutes / 60)}h
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectRoute(route);
                  }}
                  className={`p-2 rounded-lg transition-colors shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white/15 hover:bg-[#D96B43] text-white'
                      : 'bg-[#F6F4EF] hover:bg-[#122B21] hover:text-white text-[#122B21]'
                  }`}
                  title="Ver ficha completa"
                >
                  <MapPin className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

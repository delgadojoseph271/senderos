import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import type { RouteItem, ZoneWeather } from '../types';
import { FALLBACK_WEATHER } from '../data/mockData';
import {
  X,
  MapPin,
  Clock,
  TrendingUp,
  Compass,
  Bookmark,
  AlertTriangle,
  MessageCircle,
  ExternalLink,
  CloudSun,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
} from 'lucide-react';

interface RouteDetailModalProps {
  route: RouteItem | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const API_BASE = 'http://localhost/api/v1';

export const RouteDetailModal: React.FC<RouteDetailModalProps> = ({
  route,
  onClose,
  isFavorite,
  onToggleFavorite,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [weather, setWeather] = useState<ZoneWeather | null>(null);
  const [copiedGps, setCopiedGps] = useState(false);

  const miniMapRef = useRef<HTMLDivElement | null>(null);
  const miniMapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setCopiedGps(false);

    if (!route) return;

    const zoneSlug = route.zone?.slug || 'boquete';
    const fallback = FALLBACK_WEATHER[zoneSlug] || FALLBACK_WEATHER.boquete;
    setWeather(fallback);

    // Fetch live Open-Meteo weather from Laravel API
    let cancelled = false;
    fetch(`${API_BASE}/zones/${zoneSlug}/weather`, { signal: AbortSignal.timeout(4000) })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.temp_c === 'number') {
          setWeather({
            zone: data.zone || route.zone?.name || 'Chiriquí',
            zone_slug: zoneSlug,
            temp_c: data.temp_c,
            rain_mm: data.rain_mm ?? 0,
            risk_level: data.risk_level || 'bajo',
            condition_label: fallback.condition_label,
            altitude_ref: fallback.altitude_ref,
            fetched_at: data.fetched_at,
          });
        }
      })
      .catch(() => {
        // Keep fallback silently
      });

    return () => {
      cancelled = true;
    };
  }, [route]);

  // Initialize Mini Trailhead Map (100% Free of API Keys)
  useEffect(() => {
    if (!route || !miniMapRef.current) return;

    if (miniMapInstance.current) {
      miniMapInstance.current.remove();
      miniMapInstance.current = null;
    }

    const map = L.map(miniMapRef.current, {
      center: [route.start_lat, route.start_lng],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    const tileLayer = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        maxZoom: 18,
      }
    ).addTo(map);

    let fallbackUsed = false;
    tileLayer.on('tileerror', () => {
      if (!fallbackUsed) {
        fallbackUsed = true;
        tileLayer.setUrl('https://tile.openstreetmap.org/{z}/{x}/{y}.png');
      }
    });

    const pinIcon = L.divIcon({
      className: 'trailhead-pin',
      html: `
        <div style="
          width: 28px;
          height: 28px;
          border-radius: 9999px;
          background: #C84B31;
          border: 3px solid #FFFFFF;
          box-shadow: 0 4px 14px rgba(0,0,0,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="width: 8px; height: 8px; border-radius: 9999px; background: #FFFFFF;"></div>
        </div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    L.marker([route.start_lat, route.start_lng], { icon: pinIcon }).addTo(map);
    miniMapInstance.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(miniMapRef.current);

    setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      miniMapInstance.current = null;
    };
  }, [route]);

  // Close on Escape key
  useEffect(() => {
    if (!route) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [route, onClose]);

  if (!route) return null;

  // Build deduplicated gallery list
  const rawGallery = [
    { url: route.cover_image, caption: `${route.name} — Vista principal` },
    ...(route.images || []).map((img) => ({
      url: img.url || img.image_url || route.cover_image,
      caption: img.caption || `Galería de campo · ${route.name}`,
    })),
  ];
  const uniqueImages = rawGallery.filter(
    (item, idx, arr) =>
      item.url &&
      !item.url.includes('placehold.co') &&
      arr.findIndex((x) => x.url === item.url) === idx
  );
  const currentImg = uniqueImages[activeImageIdx] || uniqueImages[0] || {
    url: route.cover_image,
    caption: route.name,
  };

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    if (hours === 0) return `${m} min`;
    if (m === 0) return `${hours} horas`;
    return `${hours}h ${m}m`;
  };

  const handleCopyCoords = () => {
    navigator.clipboard?.writeText(`${route.start_lat.toFixed(6)}, ${route.start_lng.toFixed(6)}`);
    setCopiedGps(true);
    setTimeout(() => setCopiedGps(false), 2000);
  };

  const riskBadge = (risk?: string) => {
    if (risk === 'alto') return 'bg-rose-100 text-rose-900 border-rose-300';
    if (risk === 'medio') return 'bg-amber-100 text-amber-900 border-amber-300';
    return 'bg-[#E9F3EE] text-[#1B4332] border-[#B7D7C8]';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="route-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 lg:p-6 bg-[#0B1913]/75 backdrop-blur-xs overflow-y-auto"
    >
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dossier Box */}
      <div className="relative w-full max-w-5xl bg-[#F6F4EF] sm:rounded-2xl rounded-t-2xl shadow-2xl border border-[#D5CFC2] z-10 max-h-[94vh] flex flex-col overflow-hidden text-left">
        {/* Top Sticky Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white border-b border-[#E2DDD2] shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#545E57]">
            <span className="px-2 py-0.5 rounded-md bg-[#122B21] text-white font-semibold">
              {route.zone?.name || 'Chiriquí'}
            </span>
            <span>/</span>
            <span className="font-semibold text-[#122B21]">
              {route.category?.name || 'Sendero'}
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              ID #{route.id.toString().padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(route.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#C84B31] text-white border-[#C84B31]'
                  : 'bg-[#F6F4EF] text-[#2C3530] border-[#D5CFC2] hover:border-[#122B21]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Guardado' : 'Guardar'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha"
              className="p-1.5 rounded-lg bg-[#EAE6DC] hover:bg-[#122B21] text-[#2C3530] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Content */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Split Hero Section: Photo Gallery (Left) + Technical Profile (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Gallery Column (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-16/10 w-full rounded-xl overflow-hidden bg-[#122B21] border border-[#DCD6C8] shadow-sm">
                <img
                  src={currentImg.url}
                  alt={route.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {uniqueImages.length > 1 && (
                  <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev > 0 ? prev - 1 : uniqueImages.length - 1
                        )
                      }
                      className="p-2 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev < uniqueImages.length - 1 ? prev + 1 : 0
                        )
                      }
                      className="p-2 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                  <span className="text-xs font-medium text-white/90 drop-shadow-xs">
                    {currentImg.caption}
                  </span>
                  {uniqueImages.length > 1 && (
                    <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md bg-black/60">
                      {activeImageIdx + 1}/{uniqueImages.length}
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Strip if multiple photos exist */}
              {uniqueImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {uniqueImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImageIdx(i)}
                      className={`relative w-20 h-13 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        activeImageIdx === i
                          ? 'border-[#C84B31] scale-102 shadow-xs'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Technical Telemetry Column (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-mono-tech uppercase font-semibold bg-[#E5E0D3] text-[#122B21]">
                  Dificultad: {route.difficulty}
                </span>
                <h2
                  id="route-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-[#122B21] mt-2 leading-tight"
                >
                  {route.name}
                </h2>
              </div>

              {/* 4-Box Telemetry Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-white border border-[#E2DDD2]">
                  <span className="text-[11px] text-[#5C6660] font-semibold flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-[#122B21]" /> Distancia Total
                  </span>
                  <span className="font-mono-tech text-lg font-bold text-[#122B21] mt-0.5 block">
                    {route.distance_km} km
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-[#E2DDD2]">
                  <span className="text-[11px] text-[#5C6660] font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#122B21]" /> Tiempo Estimado
                  </span>
                  <span className="font-mono-tech text-lg font-bold text-[#122B21] mt-0.5 block">
                    {formatDuration(route.duration_minutes)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-[#E2DDD2]">
                  <span className="text-[11px] text-[#5C6660] font-semibold flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-[#C84B31]" /> Desnivel Positivo
                  </span>
                  <span className="font-mono-tech text-lg font-bold text-[#122B21] mt-0.5 block">
                    +{route.elevation_gain_m} m
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-[#E2DDD2]">
                  <span className="text-[11px] text-[#5C6660] font-semibold flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C84B31]" /> Coordenadas
                  </span>
                  <span className="font-mono-tech text-xs font-bold text-[#122B21] mt-1 block">
                    {route.start_lat.toFixed(4)}°N, {Math.abs(route.start_lng).toFixed(4)}°W
                  </span>
                </div>
              </div>

              {/* Live Zone Weather Card */}
              {weather && (
                <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD2] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CloudSun className="w-5 h-5 text-[#C84B31]" />
                      <div>
                        <span className="text-xs font-bold text-[#122B21] block">
                          Condición en {weather.zone}
                        </span>
                        <span className="text-[11px] text-[#5C6660]">
                          {weather.condition_label || 'Reporte meteorológico zonal'}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono-tech text-lg font-bold text-[#122B21]">
                      {weather.temp_c.toFixed(1)}°C
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#ECE8DF] flex items-center justify-between text-[11px]">
                    <span className="font-mono-tech text-[#545E57]">
                      Precipitación: {weather.rain_mm} mm
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md font-semibold border capitalize ${riskBadge(
                        weather.risk_level
                      )}`}
                    >
                      Riesgo climático: {weather.risk_level}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description & Trailhead Mini-Map Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Description & Safety Tips */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white p-5 rounded-xl border border-[#E2DDD2]">
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[#545E57] font-semibold mb-2">
                  Descripción del Recorrido
                </h3>
                <p className="text-sm sm:text-base text-[#252D28] leading-relaxed">
                  {route.description}
                </p>
              </div>

              {/* Field Tips */}
              {route.tips && route.tips.length > 0 && (
                <div className="bg-[#EFECE4] p-5 rounded-xl border border-[#DDD7C8]">
                  <h3 className="text-xs font-mono-tech uppercase tracking-wider text-[#122B21] font-bold flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-[#C84B31]" />
                    Equipo y Recomendaciones de Seguridad
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#252D28]">
                    {route.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right: Trailhead Locator Map & GPS Actions */}
            <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-[#E2DDD2] flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#545E57] font-semibold">
                    Mapa de Inicio (Trailhead)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCoords}
                    className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#122B21] hover:text-[#C84B31] cursor-pointer"
                  >
                    {copiedGps ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar GPS</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  ref={miniMapRef}
                  className="w-full h-48 rounded-lg overflow-hidden border border-[#E2DDD2] z-0"
                />
              </div>

              <div className="pt-1 flex flex-col gap-2">
                <a
                  href={`https://www.google.com/maps?q=${route.start_lat},${route.start_lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#122B21] hover:bg-[#1D4032] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Abrir Punto de Inicio en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${route.start_lat}&mlon=${route.start_lng}#map=15/${route.start_lat}/${route.start_lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-4 rounded-xl bg-[#F6F4EF] hover:bg-[#EAE6DC] text-[#122B21] border border-[#D5CFC2] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Ver en OpenStreetMap</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Local Guides Assigned to this Route */}
          {route.guides && route.guides.length > 0 && (
            <div className="bg-white p-5 rounded-xl border border-[#E2DDD2]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[#122B21] font-bold">
                  Guías Locales Acreditados para {route.name}
                </h3>
                <span className="text-xs text-[#5C6660]">
                  Contacto directo sin intermediarios ni comisiones
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {route.guides.map((guide) => {
                  const cleanPhone = (guide.whatsapp || guide.phone || '').replace(/[^0-9]/g, '');
                  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Hola ${guide.name}, revisé la ficha de "${route.name}" en Chiriquí Explora y deseo consultar tarifas y disponibilidad para guiado.`
                  )}`;

                  return (
                    <div
                      key={guide.id}
                      className="p-4 rounded-xl bg-[#F6F4EF] border border-[#E2DDD2] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={
                            guide.photo ||
                            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
                          }
                          alt={guide.name}
                          className="w-12 h-12 rounded-xl object-cover border border-[#122B21]/20 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-editorial text-base font-semibold text-[#122B21] truncate">
                            {guide.name}
                          </h4>
                          <p className="text-xs text-[#4A554E] line-clamp-1">{guide.bio}</p>
                          <span className="font-mono-tech text-[11px] text-[#2D6A4F] font-semibold">
                            {guide.phone}
                          </span>
                        </div>
                      </div>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#1F6E4A] hover:bg-[#165337] text-white transition-colors shrink-0 shadow-2xs"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

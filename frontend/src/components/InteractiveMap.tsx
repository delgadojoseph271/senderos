import React, { useState } from 'react';
import type { RouteItem, Zone } from '../types';
import { MapPin, Navigation, ExternalLink, Mountain, ChevronRight } from 'lucide-react';

interface InteractiveMapProps {
  routes: RouteItem[];
  zones: Zone[];
  onSelectRoute: (route: RouteItem) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  routes,
  zones,
  onSelectRoute,
}) => {
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [activeRoute, setActiveRoute] = useState<RouteItem | null>(routes[0] || null);

  const filteredRoutes = selectedZone === 'all'
    ? routes
    : routes.filter((r) => r.zone?.slug === selectedZone);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MapPin className="w-6 h-6 text-emerald-600" />
            Mapa Geográfico de Chiriquí y Coordenadas GPS
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Fase 1: Ubicación exacta del punto de inicio para cada sendero, sin requerir navegación GPS activa.
          </p>
        </div>

        {/* Zone Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedZone('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedZone === 'all'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Todas las Zonas
          </button>
          {zones.map((z) => (
            <button
              key={z.id}
              onClick={() => setSelectedZone(z.slug)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedZone === z.slug
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {z.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Map visualization + Route Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Interactive Visual Map Area (Col 1 & 2) */}
        <div className="lg:col-span-2 bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 rounded-3xl p-6 shadow-xl border border-slate-800 text-white relative min-h-[460px] flex flex-col justify-between overflow-hidden">
          
          {/* Subtle Topographic Background Effect */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          {/* Map Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-300">
              <Mountain className="w-3.5 h-3.5" />
              <span>Provincia de Chiriquí (8.0° - 8.9° N, 82.1° - 82.9° W)</span>
            </div>

            <span className="text-xs text-emerald-200/80 font-medium hidden sm:inline">
              {filteredRoutes.length} senderos mapeados
            </span>
          </div>

          {/* Simulated Geographical Interactive Area */}
          <div className="relative z-10 my-8 h-72 sm:h-80 w-full rounded-2xl border border-emerald-500/20 bg-emerald-950/40 backdrop-blur-sm p-4 flex flex-col justify-between">
            
            {/* Mountain Crest Boquete / Volcan Baru Peak */}
            <div className="absolute top-6 left-1/3 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold">
              <span>⛰️ Cumbre Volcán Barú (3,474 m)</span>
            </div>

            {/* Pins for filtered routes positioned dynamically */}
            <div className="relative w-full h-full">
              {filteredRoutes.map((r) => {
                // Map coordinates approximately inside the bounding container
                // Lat: ~8.2 to 8.85 (higher lat = higher up = lower top %)
                // Lng: ~ -82.8 to -82.2 (higher lng = further east = higher left %)
                const topPct = Math.max(15, Math.min(85, (8.9 - r.start_lat) / 0.7 * 100));
                const leftPct = Math.max(10, Math.min(85, (r.start_lng - (-82.8)) / 0.7 * 100));
                const isSelected = activeRoute?.id === r.id;

                return (
                  <div
                    key={r.id}
                    onClick={() => setActiveRoute(r)}
                    style={{ top: `${topPct}%`, left: `${leftPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 z-20 group ${
                      isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                    }`}
                  >
                    <div className={`p-2 rounded-full shadow-lg flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/40 ring-offset-2 ring-offset-slate-900'
                        : 'bg-emerald-500 text-white hover:bg-emerald-400'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>

                    {/* Popover label on hover or selected */}
                    <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg text-[11px] font-bold shadow-md transition-all pointer-events-none ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 opacity-100'
                        : 'bg-black/80 text-white opacity-0 group-hover:opacity-100'
                    }`}>
                      {r.name}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Coastline reference (Golfo de Chiriqui / Pacific Ocean) */}
            <div className="w-full text-right text-[11px] text-teal-300/60 font-semibold tracking-wider uppercase border-t border-teal-500/20 pt-2">
              🌊 Costa Pacífica · Golfo de Chiriquí & Boca Chica
            </div>

          </div>

          {/* Active Pin Details Bar */}
          {activeRoute && (
            <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Pin Seleccionado: {activeRoute.zone?.name}
                </span>
                <h4 className="text-base font-extrabold text-white">{activeRoute.name}</h4>
                <p className="text-xs text-emerald-200/90">
                  Coordenadas GPS: {activeRoute.start_lat.toFixed(6)}, {activeRoute.start_lng.toFixed(6)} · {activeRoute.distance_km} km
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeRoute.start_lat},${activeRoute.start_lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-white/20 hover:bg-white/30 text-white flex items-center gap-1 transition-all"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => onSelectRoute(activeRoute)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center gap-1 transition-all shadow-md"
                >
                  <span>Ver Ficha</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Route List sidebar for the map (Col 3) */}
        <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            Senderos en esta vista ({filteredRoutes.length})
          </div>

          {filteredRoutes.map((route) => {
            const isSelected = activeRoute?.id === route.id;
            return (
              <div
                key={route.id}
                onClick={() => setActiveRoute(route)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-500 shadow-md ring-1 ring-emerald-500'
                    : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/80 shadow-2xs'
                }`}
              >
                <img
                  src={route.cover_image}
                  alt={route.name}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <Navigation className="w-3 h-3" />
                    <span>{route.zone?.name}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 truncate">{route.name}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span>{route.distance_km} km</span>
                    <span>·</span>
                    <span className="capitalize">{route.difficulty}</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectRoute(route);
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-600 transition-all"
                  title="Abrir detalles"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};

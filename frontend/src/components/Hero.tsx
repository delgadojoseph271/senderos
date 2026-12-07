import React, { useState } from 'react';
import type { RouteItem } from '../types';
import { Search, ArrowUpRight, MapPin, Mountain, Clock, TrendingUp, X, Compass } from 'lucide-react';

interface HeroProps {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  featuredRoutes: RouteItem[];
  onSelectRoute: (route: RouteItem) => void;
  onOpenMap: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  searchTerm,
  setSearchTerm,
  featuredRoutes,
  onSelectRoute,
  onOpenMap,
}) => {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const currentFeatured = featuredRoutes[featuredIdx] || featuredRoutes[0];

  const formatHours = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}m` : `${h} horas`;
  };

  return (
    <section className="relative bg-[#122B21] text-[#F4F1EA] border-b border-[#234436] overflow-hidden">
      {/* Subtle topographic contour SVG pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#D8E2DC 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Introduction & Search */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-md bg-[#1C3D30] border border-[#2D5947] text-[#B7CEC2] text-xs font-mono-tech">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D96B43]" />
              <span>CARTOGRAFÍA TURÍSTICA · CHIRIQUÍ, PANAMÁ</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-[#F6F4EF] leading-[1.08]">
              Del bosque nuboso de Talamanca al archipiélago del Pacífico.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#C2D1C8] max-w-2xl leading-relaxed font-normal">
              Explora senderos verificados, coordenadas exactas de inicio, condiciones meteorológicas por zona altitudinal y contacto directo con guías locales acreditados en Boquete, Volcán Barú, Cerro Punta, Gualaca y el Golfo de Chiriquí.
            </p>

            {/* Search Bar */}
            <div className="pt-1 max-w-xl">
              <div className="relative flex items-center bg-[#F6F4EF] rounded-xl p-1.5 shadow-lg border border-[#D5CFC2] focus-within:ring-2 focus-within:ring-[#D96B43]">
                <Search className="w-5 h-5 ml-3 text-[#4A554E] shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar ruta, zona o ecosistema (ej. Quetzales, Barú, Caldera, café)..."
                  className="w-full px-3 py-2.5 bg-transparent text-[#161C18] placeholder-[#6E7871] focus:outline-hidden text-sm sm:text-base font-medium"
                />
                {searchTerm ? (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="p-2 text-[#5C6660] hover:text-[#161C18] rounded-lg transition-colors"
                    title="Limpiar búsqueda"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenMap}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#122B21] hover:bg-[#1D4032] text-[#F6F4EF] text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#D96B43]" />
                    <span>Ver en Mapa</span>
                  </button>
                )}
              </div>

              {/* Quick regional search tags */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-[#A3B8AC]">
                <span className="font-medium mr-1">Destinos frecuentes:</span>
                {['Boquete', 'Volcán Barú', 'Cerro Punta', 'Gualaca', 'Boca Chica'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchTerm(tag)}
                    className="px-2.5 py-1 rounded-md bg-[#1B3B2E] hover:bg-[#264E3E] text-[#E2ECE6] border border-[#2B5443] transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Key Regional Metrics */}
            <div className="pt-3 grid grid-cols-3 gap-4 max-w-lg border-t border-[#234637]">
              <div>
                <span className="block font-mono-tech text-lg sm:text-2xl font-semibold text-[#F6F4EF]">
                  3,474 m
                </span>
                <span className="text-[11px] sm:text-xs text-[#9AB0A4]">
                  Techo de Panamá (Barú)
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-lg sm:text-2xl font-semibold text-[#F6F4EF]">
                  10 Rutas
                </span>
                <span className="text-[11px] sm:text-xs text-[#9AB0A4]">
                  Trazadas con pin GPS
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-lg sm:text-2xl font-semibold text-[#F6F4EF]">
                  0 a 3,400 m
                </span>
                <span className="text-[11px] sm:text-xs text-[#9AB0A4]">
                  Gradiente altitudinal
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Expedition Spotlight Card */}
          {currentFeatured && (
            <div className="lg:col-span-5">
              <div className="bg-[#18362A] rounded-2xl border border-[#2C5443] overflow-hidden shadow-2xl">
                {/* Image Container */}
                <div
                  onClick={() => onSelectRoute(currentFeatured)}
                  className="relative aspect-16/10 w-full overflow-hidden cursor-pointer group"
                >
                  <img
                    src={currentFeatured.cover_image}
                    alt={currentFeatured.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2119] via-[#0D2119]/25 to-transparent" />

                  {/* Top Telemetry Bar on Photo */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#122B21]/85 backdrop-blur-md text-[#F4F1EA] text-[11px] font-semibold border border-white/15">
                      <MapPin className="w-3 h-3 text-[#D96B43]" />
                      {currentFeatured.zone?.name || 'Chiriquí'}
                    </span>
                    <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[#E2ECE6] border border-white/10">
                      {currentFeatured.start_lat.toFixed(4)}°N, {Math.abs(currentFeatured.start_lng).toFixed(4)}°W
                    </span>
                  </div>

                  {/* Bottom Title on Photo */}
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="text-left">
                      <span className="inline-block text-[10px] font-mono-tech uppercase tracking-widest text-[#E9A178] font-semibold">
                        Expedición Destacada · {currentFeatured.category?.name}
                      </span>
                      <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white leading-tight mt-0.5">
                        {currentFeatured.name}
                      </h2>
                    </div>
                    <span className="p-2.5 rounded-xl bg-[#D96B43] text-white shadow-md group-hover:bg-[#C25A34] transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Telemetry & Selector Footer */}
                <div className="p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-2 text-left bg-[#122B21]/70 rounded-xl p-3 border border-[#25493A]">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8FA89B] block">
                        Distancia
                      </span>
                      <span className="font-mono-tech text-sm font-semibold text-white">
                        {currentFeatured.distance_km} km
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8FA89B] flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-[#D96B43]" /> Desnivel
                      </span>
                      <span className="font-mono-tech text-sm font-semibold text-white">
                        +{currentFeatured.elevation_gain_m} m
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8FA89B] flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Tiempo
                      </span>
                      <span className="font-mono-tech text-sm font-semibold text-white">
                        {formatHours(currentFeatured.duration_minutes)}
                      </span>
                    </div>
                  </div>

                  {/* Switcher tabs for Featured Routes */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[11px] text-[#9AB0A4] font-medium flex items-center gap-1.5">
                      <Mountain className="w-3.5 h-3.5 text-[#D96B43]" />
                      Explorar hitos:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {featuredRoutes.slice(0, 4).map((r, i) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setFeaturedIdx(i)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                            featuredIdx === i
                              ? 'bg-[#F6F4EF] text-[#122B21]'
                              : 'bg-[#122B21] text-[#A5B9AE] hover:text-white'
                          }`}
                        >
                          {r.zone?.name || `#${i + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

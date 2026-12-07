import React from 'react';
import type { RouteItem } from '../types';
import { Clock, TrendingUp, MapPin, Bookmark, ArrowUpRight, MessageCircle } from 'lucide-react';

interface RouteCardProps {
  route: RouteItem;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onSelectRoute: (route: RouteItem) => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({
  route,
  isFavorite,
  onToggleFavorite,
  onSelectRoute,
}) => {
  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    if (hours === 0) return `${m} min`;
    if (m === 0) return `${hours} h`;
    return `${hours}h ${m}m`;
  };

  const difficultyMeta = (diff: string) => {
    switch (diff.toLowerCase()) {
      case 'fácil':
        return { label: 'Fácil', bars: 1, color: 'bg-[#2D6A4F]', text: 'text-[#2D6A4F]', bg: 'bg-[#E9F3EE]' };
      case 'moderado':
        return { label: 'Moderado', bars: 2, color: 'bg-[#B76E14]', text: 'text-[#9A5B0D]', bg: 'bg-[#FDF4E7]' };
      case 'difícil':
        return { label: 'Difícil', bars: 3, color: 'bg-[#C84B31]', text: 'text-[#B23A22]', bg: 'bg-[#FDECE8]' };
      case 'experto':
        return { label: 'Experto', bars: 4, color: 'bg-[#7F1D1D]', text: 'text-[#7F1D1D]', bg: 'bg-[#FCE8E8]' };
      default:
        return { label: diff, bars: 2, color: 'bg-[#4A554E]', text: 'text-[#4A554E]', bg: 'bg-[#ECEAE4]' };
    }
  };

  const diff = difficultyMeta(route.difficulty);
  const primaryGuide = route.guides && route.guides.length > 0 ? route.guides[0] : null;
  const whatsappNumber = primaryGuide
    ? (primaryGuide.whatsapp || primaryGuide.phone || '').replace(/[^0-9]/g, '')
    : '';

  return (
    <article
      onClick={() => onSelectRoute(route)}
      className="group bg-white rounded-2xl overflow-hidden border border-[#E2DDD2] hover:border-[#122B21]/40 shadow-[0_2px_10px_rgba(18,43,33,0.04)] hover:shadow-[0_16px_36px_rgba(18,43,33,0.10)] transition-all duration-300 flex flex-col text-left cursor-pointer"
    >
      {/* Image Header */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-[#E6E2D8]">
        <img
          src={route.cover_image}
          alt={route.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />

        {/* Top Bar: Zone & Bookmark */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#122B21]/85 backdrop-blur-md text-[#F6F4EF] text-xs font-semibold border border-white/15">
            <MapPin className="w-3 h-3 text-[#D96B43]" />
            <span>{route.zone?.name || 'Chiriquí'}</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(route.id);
            }}
            aria-label={isFavorite ? 'Quitar de guardados' : 'Guardar ruta'}
            className={`p-2 rounded-lg backdrop-blur-md border transition-all cursor-pointer ${
              isFavorite
                ? 'bg-[#C84B31] text-white border-[#C84B31] shadow-sm'
                : 'bg-black/45 hover:bg-black/70 text-white border-white/20'
            }`}
            title={isFavorite ? 'Quitar de guardados' : 'Guardar ruta para consultar sin cuenta'}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Overlay: Category & GPS coordinates */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          {route.category && (
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-white/92 text-[#122B21] backdrop-blur-md">
              {route.category.name}
            </span>
          )}
          <span className="font-mono-tech text-[10px] text-white/90 bg-black/55 px-2 py-0.5 rounded-md backdrop-blur-xs">
            {route.start_lat.toFixed(3)}°N, {Math.abs(route.start_lng).toFixed(3)}°W
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Difficulty & Intensity Meter */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className={`inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md text-xs font-semibold ${diff.bg} ${diff.text}`}>
              <span className="flex items-end gap-0.5 h-3">
                {[1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-1 rounded-full ${
                      bar <= diff.bars ? diff.color : 'bg-black/15'
                    } ${bar === 1 ? 'h-1.5' : bar === 2 ? 'h-2.5' : 'h-3'}`}
                  />
                ))}
              </span>
              <span>Nivel {diff.label}</span>
            </div>

            {route.tips && route.tips.length > 0 && (
              <span className="text-[11px] text-[#5C6660] font-medium">
                {route.tips.length} recomendaciones
              </span>
            )}
          </div>

          {/* Route Title */}
          <h3 className="font-editorial text-xl font-semibold text-[#122B21] group-hover:text-[#C84B31] transition-colors leading-snug">
            {route.name}
          </h3>

          {/* Description */}
          <p className="mt-2 text-xs sm:text-sm text-[#4A554E] line-clamp-2 leading-relaxed">
            {route.description}
          </p>
        </div>

        {/* Technical Telemetry Strip */}
        <div className="mt-4 pt-3.5 border-t border-[#ECE8DF] grid grid-cols-3 gap-2">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#6E7871] font-semibold">
              Distancia
            </span>
            <span className="font-mono-tech text-sm font-semibold text-[#161C18]">
              {route.distance_km} km
            </span>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#6E7871] font-semibold flex items-center gap-1">
              <Clock className="w-2.5 h-2.5 text-[#5C6660]" /> Duración
            </span>
            <span className="font-mono-tech text-sm font-semibold text-[#161C18]">
              {formatDuration(route.duration_minutes)}
            </span>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#6E7871] font-semibold flex items-center gap-1">
              <TrendingUp className="w-2.5 h-2.5 text-[#C84B31]" /> Desnivel
            </span>
            <span className="font-mono-tech text-sm font-semibold text-[#161C18]">
              +{route.elevation_gain_m} m
            </span>
          </div>
        </div>

        {/* Footer: Guide Attribution & Action */}
        <div className="mt-4 pt-3.5 border-t border-[#ECE8DF] flex items-center justify-between gap-2">
          {primaryGuide ? (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                `Hola ${primaryGuide.name}, vi la ficha de "${route.name}" en Chiriquí Explora y me gustaría consultar disponibilidad como guía.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 pr-2.5 py-1 rounded-lg hover:bg-[#E9F3EE] transition-colors group/guide"
              title={`Contactar por WhatsApp a ${primaryGuide.name}`}
            >
              <img
                src={primaryGuide.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'}
                alt={primaryGuide.name}
                className="w-6 h-6 rounded-full object-cover border border-[#122B21]/20"
              />
              <span className="text-xs font-semibold text-[#2C3530] group-hover/guide:text-[#122B21] truncate max-w-[130px]">
                {primaryGuide.name}
              </span>
              <MessageCircle className="w-3.5 h-3.5 text-[#1F6E4A] shrink-0" />
            </a>
          ) : (
            <span className="text-xs text-[#6E7871] font-medium">Sendero señalizado</span>
          )}

          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#122B21] group-hover:text-[#C84B31] transition-colors">
            <span>Explorar ficha</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

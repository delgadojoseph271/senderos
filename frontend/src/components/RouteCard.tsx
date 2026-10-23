import React from 'react';
import type { RouteItem } from '../types';
import { Clock, TrendingUp, Navigation, Heart, ChevronRight, MessageCircle } from 'lucide-react';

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

  const getDifficultyBadge = (diff: string) => {
    switch (diff.toLowerCase()) {
      case 'fácil':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'moderado':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'difícil':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'experto':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const primaryGuide = route.guides && route.guides.length > 0 ? route.guides[0] : null;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300 flex flex-col">
      
      {/* Cover Image & Overlays */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
        <img
          src={route.cover_image || 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=900&auto=format&fit=crop&q=80'}
          alt={route.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Gradient shadow for text visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Zone Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
          <Navigation className="w-3 h-3 text-emerald-400" />
          <span>{route.zone?.name || 'Chiriquí'}</span>
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(route.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white text-slate-700 hover:text-rose-500 backdrop-blur-md shadow-md transition-all active:scale-90"
          title={isFavorite ? 'Remover de favoritos' : 'Guardar en favoritos'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
            }`}
          />
        </button>

        {/* Difficulty badge on bottom edge */}
        <div className="absolute bottom-3 left-3">
          <span className={`inline-block px-2.5 py-1 rounded-xl text-xs font-bold uppercase tracking-wide border shadow-xs ${getDifficultyBadge(route.difficulty)}`}>
            {route.difficulty}
          </span>
        </div>

        {/* Category badge */}
        {route.category && (
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-xl text-xs font-semibold bg-white/90 text-slate-800 backdrop-blur-md">
            {route.category.name}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 
            onClick={() => onSelectRoute(route)}
            className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1 cursor-pointer"
          >
            {route.name}
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {route.description}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
          <div className="bg-slate-50/80 rounded-xl p-2 border border-slate-100">
            <span className="block text-[11px] font-semibold text-slate-400">Distancia</span>
            <span className="text-sm font-extrabold text-slate-800">{route.distance_km} km</span>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-2 border border-slate-100">
            <span className="block text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-0.5">
              <Clock className="w-2.5 h-2.5" /> Tiempo
            </span>
            <span className="text-sm font-extrabold text-slate-800">{formatDuration(route.duration_minutes)}</span>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-2 border border-slate-100">
            <span className="block text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-0.5">
              <TrendingUp className="w-2.5 h-2.5" /> Desnivel
            </span>
            <span className="text-sm font-extrabold text-slate-800">+{route.elevation_gain_m} m</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex items-center justify-between gap-2">
          {primaryGuide ? (
            <a
              href={primaryGuide.whatsapp_url || `https://wa.me/${primaryGuide.phone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              title={`Contactar guía: ${primaryGuide.name}`}
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Guía WhatsApp</span>
            </a>
          ) : (
            <span className="text-xs text-slate-400 italic">Ruta autoguiada</span>
          )}

          <button
            onClick={() => onSelectRoute(route)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-emerald-600 transition-all shadow-xs"
          >
            <span>Ver Ficha</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};

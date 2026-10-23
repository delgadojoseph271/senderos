import React, { useState } from 'react';
import type { RouteItem } from '../types';
import { MOCK_WEATHER } from '../data/mockData';
import { 
  X, MapPin, Clock, TrendingUp, Compass, Heart, AlertTriangle, 
  MessageCircle, ExternalLink, CloudSun, Check, ChevronLeft, ChevronRight 
} from 'lucide-react';

interface RouteDetailModalProps {
  route: RouteItem | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export const RouteDetailModal: React.FC<RouteDetailModalProps> = ({
  route,
  onClose,
  isFavorite,
  onToggleFavorite,
}) => {
  if (!route) return null;

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const images = route.images && route.images.length > 0 
    ? [route.cover_image, ...route.images.map(img => img.image_url)]
    : [route.cover_image];

  const zoneKey = route.zone?.slug || 'boquete';
  const weather = MOCK_WEATHER[zoneKey] || MOCK_WEATHER['boquete'];

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    if (hours === 0) return `${m} minutos`;
    if (m === 0) return `${hours} horas`;
    return `${hours} horas ${m} minutos`;
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff.toLowerCase()) {
      case 'fácil':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'moderado':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'difícil':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'experto':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 z-10 my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header & Image Carousel */}
        <div className="relative aspect-16/9 sm:aspect-21/9 w-full bg-slate-900 shrink-0 overflow-hidden">
          <img
            src={images[activeImageIdx]}
            alt={route.name}
            className="w-full h-full object-cover transition-all duration-300"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top-left pills */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-bold backdrop-blur-md">
              {route.zone?.name || 'Chiriquí'}
            </span>
            {route.category && (
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-md border border-white/20">
                {route.category.name}
              </span>
            )}
          </div>

          {/* Next / Prev Image arrows if multiple */}
          {images.length > 1 && (
            <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
              <button
                onClick={() => setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                className="p-2 rounded-full bg-black/40 hover:bg-black/80 text-white pointer-events-auto backdrop-blur-md transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveImageIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                className="p-2 rounded-full bg-black/40 hover:bg-black/80 text-white pointer-events-auto backdrop-blur-md transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Title on image */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold uppercase border ${getDifficultyBadge(route.difficulty)}`}>
                {route.difficulty}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight drop-shadow-md">
              {route.name}
            </h2>
          </div>

        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[11px] font-semibold text-slate-700">Distancia</span>
                <span className="text-base font-extrabold text-slate-900">{route.distance_km} km</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-100 text-blue-800">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[11px] font-semibold text-slate-700">Duración</span>
                <span className="text-base font-extrabold text-slate-900">{formatDuration(route.duration_minutes)}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[11px] font-semibold text-slate-700">Desnivel (+)</span>
                <span className="text-base font-extrabold text-slate-900">+{route.elevation_gain_m} m</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-100 text-purple-800">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[11px] font-semibold text-slate-700">Punto Inicio</span>
                <span className="text-xs font-bold text-slate-900">
                  {route.start_lat.toFixed(4)}, {route.start_lng.toFixed(4)}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">Acerca de la ruta</h4>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {route.description}
            </p>
          </div>

          {/* Weather Widget */}
          {weather && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-white shadow-xs text-sky-600">
                  <CloudSun className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">Clima en {weather.zone_name}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-sky-100 text-sky-800">
                      {weather.temperature_c}°C
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">{weather.condition} · Humedad: {weather.humidity}% · Viento: {weather.wind_kmh} km/h</p>
                </div>
              </div>
              <span className="text-xs text-sky-900 italic font-medium bg-white/70 px-3 py-1.5 rounded-xl">
                {weather.forecast}
              </span>
            </div>
          )}

          {/* Hiking Tips */}
          {route.tips && route.tips.length > 0 && (
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
              <h4 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Recomendaciones y Consejos para el Sendero
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-amber-950 font-medium">
                {route.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Guides Section */}
          {route.guides && route.guides.length > 0 && (
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-3">
                Guías Locales Certificados para esta Ruta
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {route.guides.map((guide) => (
                  <div
                    key={guide.id}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={guide.photo_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'}
                        alt={guide.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                      />
                      <div>
                        <h5 className="font-bold text-sm text-slate-900">{guide.name}</h5>
                        <p className="text-xs text-slate-700 line-clamp-1">{guide.bio}</p>
                        <span className="text-[11px] font-semibold text-emerald-700">★ {guide.rating || '4.9'} · Verificado</span>
                      </div>
                    </div>
                    <a
                      href={guide.whatsapp_url || `https://wa.me/${guide.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(guide.name)},%20quisiera%20consultar%20sobre%20la%20ruta%20${encodeURIComponent(route.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onToggleFavorite(route.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border ${
                isFavorite
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isFavorite ? 'En tus Favoritos' : 'Guardar en Favoritos'}</span>
            </button>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${route.start_lat},${route.start_lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-emerald-600 transition-all shadow-xs"
            >
              <span>Abrir Inicio en Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};

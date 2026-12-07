import React from 'react';
import type { RouteItem } from '../types';
import { RouteCard } from './RouteCard';
import { Bookmark, Compass, Trash2 } from 'lucide-react';

interface FavoritesViewProps {
  favoriteRoutes: RouteItem[];
  onToggleFavorite: (id: number) => void;
  onClearFavorites: () => void;
  onSelectRoute: (route: RouteItem) => void;
  onExplore: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteRoutes,
  onToggleFavorite,
  onClearFavorites,
  onSelectRoute,
  onExplore,
}) => {
  const totalKm = favoriteRoutes.reduce((acc, r) => acc + r.distance_km, 0);
  const totalElevation = favoriteRoutes.reduce((acc, r) => acc + r.elevation_gain_m, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#E2DDD2]">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C84B31] font-semibold">
            CUADERNO DE CAMPO PERSONAL · LOCALSTORAGE
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#122B21] mt-0.5">
            Rutas Guardadas para tu Expedición
          </h2>
          <p className="text-xs sm:text-sm text-[#545E57] mt-1">
            Tus rutas seleccionadas se conservan en este dispositivo sin necesidad de crear cuenta ni iniciar sesión.
          </p>
        </div>

        {favoriteRoutes.length > 0 && (
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E2DDD2] text-xs font-mono-tech text-[#2C3530]">
              <span>{favoriteRoutes.length} rutas</span>
              <span className="mx-2 text-[#D5CFC2]">|</span>
              <span>{totalKm.toFixed(1)} km</span>
              <span className="mx-2 text-[#D5CFC2]">|</span>
              <span>+{totalElevation} m</span>
            </div>

            <button
              type="button"
              onClick={onClearFavorites}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#5C6660] hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
              title="Vaciar lista de guardados"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Limpiar</span>
            </button>
          </div>
        )}
      </div>

      {/* Empty State vs Grid */}
      {favoriteRoutes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E2DDD2] p-10 sm:p-14 text-center max-w-lg mx-auto my-6 shadow-2xs">
          <div className="w-14 h-14 rounded-2xl bg-[#F6F4EF] border border-[#E2DDD2] text-[#122B21] flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="font-editorial text-xl font-semibold text-[#122B21]">
            Tu cuaderno de rutas está vacío
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#545E57] leading-relaxed">
            Marca cualquier sendero con el icono de marcador para armar tu itinerario por Boquete, Volcán Barú, Gualaca o el Golfo de Chiriquí.
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#122B21] text-white hover:bg-[#1D4032] transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#D96B43]" />
            <span>Explorar Catálogo de Rutas</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteRoutes.map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onSelectRoute={onSelectRoute}
            />
          ))}
        </div>
      )}
    </div>
  );
};

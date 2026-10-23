import React from 'react';
import type { RouteItem } from '../types';
import { RouteCard } from './RouteCard';
import { Heart, Compass } from 'lucide-react';

interface FavoritesViewProps {
  favoriteRoutes: RouteItem[];
  onToggleFavorite: (id: number) => void;
  onSelectRoute: (route: RouteItem) => void;
  onExplore: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteRoutes,
  onToggleFavorite,
  onSelectRoute,
  onExplore,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-rose-100 text-rose-600">
            <Heart className="w-5 h-5 fill-rose-600" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Tus Senderos Guardados
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Fase 1: Guardados en almacenamiento local del navegador, sin necesidad de registro ni cuenta de usuario.
            </p>
          </div>
        </div>
      </div>

      {/* If empty */}
      {favoriteRoutes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Aún no tienes senderos guardados</h3>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">
            Explora las rutas turísticas de Boquete, Volcán Barú o Gualaca y presiona el icono de corazón para tenerlas listas para tu viaje.
          </p>
          <button
            onClick={onExplore}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20"
          >
            <Compass className="w-4 h-4" />
            <span>Explorar Rutas</span>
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

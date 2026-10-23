import React from 'react';
import { Compass, MapPin, Users, Heart, Sliders, Mountain, CheckCircle2, AlertCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'catalog' | 'map' | 'guides' | 'favorites' | 'admin';
  setActiveTab: (tab: 'catalog' | 'map' | 'guides' | 'favorites' | 'admin') => void;
  favoritesCount: number;
  apiConnected: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount,
  apiConnected,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-950/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => setActiveTab('catalog')}
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-700/20">
              <Mountain className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-emerald-950">Chiriquí Explora</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Fase 1
                </span>
              </div>
              <p className="text-xs text-slate-700 font-medium hidden sm:block">Senderos & Turismo Sostenible de Tierras Altas y Costas</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'catalog'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-800 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span className="hidden md:inline">Rutas</span>
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'map'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-800 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span className="hidden md:inline">Mapa</span>
            </button>

            <button
              onClick={() => setActiveTab('guides')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'guides'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-800 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="hidden md:inline">Guías</span>
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'favorites'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-800 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span className="hidden md:inline">Favoritos</span>
              {favoritesCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[11px] font-bold rounded-full bg-rose-500 text-white">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'admin'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-800 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </nav>

          {/* API Status Badge */}
          <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-slate-200">
            {apiConnected ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                API Laravel Activa
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                Modo Offline / Seed
              </span>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

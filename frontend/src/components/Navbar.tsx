import React from 'react';
import { Compass, Map, Users, Bookmark, SlidersHorizontal } from 'lucide-react';

export type NavTab = 'catalog' | 'map' | 'guides' | 'favorites' | 'admin';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  favoritesCount: number;
  routesCount: number;
  apiConnected: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount,
  routesCount,
  apiConnected,
}) => {
  const navItems: { id: NavTab; label: string; shortLabel: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'catalog', label: 'Senderos y Rutas', shortLabel: 'Rutas', icon: <Compass className="w-4 h-4" />, badge: routesCount },
    { id: 'map', label: 'Mapa Cartográfico', shortLabel: 'Mapa', icon: <Map className="w-4 h-4" /> },
    { id: 'guides', label: 'Guías Locales', shortLabel: 'Guías', icon: <Users className="w-4 h-4" /> },
    {
      id: 'favorites',
      label: 'Guardados',
      shortLabel: 'Guardados',
      icon: <Bookmark className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-current' : ''}`} />,
      badge: favoritesCount > 0 ? favoritesCount : undefined,
    },
    { id: 'admin', label: 'Inventario', shortLabel: 'Gestión', icon: <SlidersHorizontal className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#F6F4EF]/95 backdrop-blur-md border-b border-[#E2DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Brand Identity */}
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className="flex items-center gap-3.5 text-left group focus:outline-hidden"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#122B21] flex items-center justify-center text-[#E8F0EB] border border-[#244939] shadow-xs group-hover:bg-[#1A3C2F] transition-colors">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 19L9.5 8L14 15L17.5 10L21 19H3Z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="17.5" cy="5.5" r="1.5" fill="#D96B43" stroke="none" />
                </svg>
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#122B21]">
                    Chiriquí Explora
                  </span>
                  <span className="hidden xl:inline-block font-mono-tech text-[11px] text-[#5C6660] tracking-wider uppercase">
                    08°46&apos;N 82°26&apos;W
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#545E57] font-medium">
                  Guía de Campo y Red de Guías · Provincia de Chiriquí, Panamá
                </p>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 bg-[#EAE6DC] p-1 rounded-xl border border-[#DDD7C9]">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#122B21] text-white shadow-2xs'
                        : 'text-[#3B443E] hover:text-[#122B21] hover:bg-[#F6F4EF]/70'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-mono-tech font-semibold rounded-md ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#DBD5C6] text-[#2C3530]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Telemetry / Sync Indicator */}
            <div className="flex items-center gap-2">
              <div
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#E2DDD2] text-[11px] font-medium text-[#3B443E]"
                title={
                  apiConnected
                    ? 'Conectado a Laravel REST API y base de datos PostgreSQL'
                    : 'Operando con catálogo local respaldado'
                }
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    apiConnected ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'
                  }`}
                />
                <span className="hidden sm:inline font-mono-tech">
                  {apiConnected ? 'API v1 · En línea' : 'Catálogo Local'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (< 768px) */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F6F4EF]/98 backdrop-blur-lg border-t border-[#DCD6C8] px-2 py-1.5 shadow-[0_-4px_20px_rgba(18,43,33,0.08)]"
      >
        <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-colors ${
                  isActive
                    ? 'text-[#122B21] bg-[#E5E0D3]/80 font-bold'
                    : 'text-[#5C6660] hover:text-[#122B21] font-medium'
                }`}
              >
                {item.icon}
                <span className="text-[10px] mt-1 tracking-tight truncate max-w-full">
                  {item.shortLabel}
                </span>
                {item.id === 'favorites' && favoritesCount > 0 && (
                  <span className="absolute top-1 right-2.5 w-4 h-4 rounded-full bg-[#C84B31] text-white text-[9px] font-bold flex items-center justify-center">
                    {favoritesCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

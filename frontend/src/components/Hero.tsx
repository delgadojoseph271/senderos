import React from 'react';
import { Search, Sparkles, Filter } from 'lucide-react';

interface HeroProps {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  selectedDifficulty: string;
  setSelectedDifficulty: (d: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  categories: { id: number; name: string; slug: string }[];
}

export const Hero: React.FC<HeroProps> = ({
  searchTerm,
  setSearchTerm,
  selectedDifficulty,
  setSelectedDifficulty,
  selectedCategory,
  setSelectedCategory,
  categories,
}) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-slate-900 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      {/* Background overlay pattern */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&auto=format&fit=crop&q=80')`
        }}
      />
      
      <div className="relative max-w-5xl mx-auto text-center space-y-6">
        
        {/* Pill header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Provincia de Chiriquí, República de Panamá</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white drop-shadow-sm">
          Descubre los Senderos más Espectaculares de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200">Chiriquí</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-emerald-100/90 font-normal leading-relaxed">
          Desde las cumbres frías del Volcán Barú y los bosques nubosos de Boquete, hasta cañones cristalinos en Gualaca y manglares en el Pacífico.
        </p>

        {/* Search Input Box */}
        <div className="max-w-2xl mx-auto pt-2">
          <div className="relative flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-1.5 shadow-2xl focus-within:border-emerald-400 focus-within:bg-white/15 transition-all">
            <Search className="w-5 h-5 ml-3 text-emerald-300 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre, cascada, volcán, bosque, café..."
              className="w-full px-3 py-2.5 bg-transparent text-white placeholder-emerald-200/60 focus:outline-hidden text-sm sm:text-base font-medium"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="px-2.5 py-1 text-xs text-white/70 hover:text-white mr-1"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>

        {/* Filter Badges: Categories & Difficulty */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs sm:text-sm">
          <span className="text-emerald-200/80 font-semibold flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filtrar:
          </span>

          {/* All */}
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedDifficulty('all');
            }}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              selectedCategory === 'all' && selectedDifficulty === 'all'
                ? 'bg-emerald-400 text-slate-950 shadow-md'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Todas
          </button>

          {/* Categories */}
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.slug ? 'all' : cat.slug)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                selectedCategory === cat.slug
                  ? 'bg-teal-400 text-slate-950 shadow-md'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {cat.name}
            </button>
          ))}

          {/* Difficulty quick pills */}
          <span className="text-white/40 hidden sm:inline">|</span>
          {(['fácil', 'moderado', 'difícil'] as const).map((dif) => (
            <button
              key={dif}
              onClick={() => setSelectedDifficulty(selectedDifficulty === dif ? 'all' : dif)}
              className={`capitalize px-2.5 py-1 rounded-xl font-medium transition-all ${
                selectedDifficulty === dif
                  ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                  : 'bg-white/5 text-amber-200/80 hover:bg-white/15'
              }`}
            >
              {dif}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

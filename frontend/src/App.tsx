import { useState, useEffect, useMemo } from 'react';
import type { RouteItem, Zone, Category, Guide } from './types';
import { INITIAL_ROUTES, INITIAL_ZONES, INITIAL_CATEGORIES, INITIAL_GUIDES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RouteCard } from './components/RouteCard';
import { RouteDetailModal } from './components/RouteDetailModal';
import { InteractiveMap } from './components/InteractiveMap';
import { GuideDirectory } from './components/GuideDirectory';
import { FavoritesView } from './components/FavoritesView';
import { AdminRouteManager } from './components/AdminRouteManager';
import { Compass, Filter, RefreshCw, Mountain } from 'lucide-react';

const API_BASE = 'http://localhost/api/v1';

export function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'map' | 'guides' | 'favorites' | 'admin'>('catalog');
  
  // Data States
  const [routes, setRoutes] = useState<RouteItem[]>(INITIAL_ROUTES);
  const [zones, setZones] = useState<Zone[]>(INITIAL_ZONES);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [guides, setGuides] = useState<Guide[]>(INITIAL_GUIDES);
  
  // App UI State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedRoute, setSelectedRoute] = useState<RouteItem | null>(null);
  
  // Favorites stored in LocalStorage
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('chiriqui_favorites');
      return saved ? JSON.parse(saved) : [1, 2];
    } catch {
      return [1, 2];
    }
  });

  const [apiConnected, setApiConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sync favorites with local storage
  useEffect(() => {
    try {
      localStorage.setItem('chiriqui_favorites', JSON.stringify(favoriteIds));
    } catch (e) {
      console.error('Could not save favorites', e);
    }
  }, [favoriteIds]);

  // Attempt connection to Laravel Backend API
  const fetchBackendData = async () => {
    setIsLoading(true);
    try {
      const routesRes = await fetch(`${API_BASE}/routes`, { signal: AbortSignal.timeout(3000) });
      if (routesRes.ok) {
        const json = await routesRes.json();
        const apiData = json.data || json;
        if (Array.isArray(apiData) && apiData.length > 0) {
          // Merge API data with rich fallbacks so images/tips are never missing
          setRoutes(apiData.map((r: any, idx: number) => ({
            ...r,
            cover_image: r.cover_image && !r.cover_image.includes('placehold.co') 
              ? r.cover_image 
              : INITIAL_ROUTES[idx % INITIAL_ROUTES.length]?.cover_image || INITIAL_ROUTES[0].cover_image,
            tips: r.tips && r.tips.length > 0 ? r.tips : (INITIAL_ROUTES[idx % INITIAL_ROUTES.length]?.tips || ['Llevar agua']),
            guides: r.guides && r.guides.length > 0 ? r.guides : [INITIAL_GUIDES[idx % INITIAL_GUIDES.length]],
          })));
          setApiConnected(true);
        }
      }

      // Fetch Zones
      const zonesRes = await fetch(`${API_BASE}/zones`, { signal: AbortSignal.timeout(3000) });
      if (zonesRes.ok) {
        const zJson = await zonesRes.json();
        const zData = zJson.data || zJson;
        if (Array.isArray(zData) && zData.length > 0) {
          setZones(zData);
        }
      }

      // Fetch Categories
      const catRes = await fetch(`${API_BASE}/categories`, { signal: AbortSignal.timeout(3000) });
      if (catRes.ok) {
        const cJson = await catRes.json();
        const cData = cJson.data || cJson;
        if (Array.isArray(cData) && cData.length > 0) {
          setCategories(cData);
        }
      }

      // Fetch Guides
      const guidesRes = await fetch(`${API_BASE}/guides`, { signal: AbortSignal.timeout(3000) });
      if (guidesRes.ok) {
        const gJson = await guidesRes.json();
        const gData = gJson.data || gJson;
        if (Array.isArray(gData) && gData.length > 0) {
          setGuides(gData.map((g: any, i: number) => ({
            ...g,
            photo_url: g.photo_url || INITIAL_GUIDES[i % INITIAL_GUIDES.length]?.photo_url,
            is_certified: true,
          })));
        }
      }
    } catch {
      // Backend starting or offline - fallback safely
      setApiConnected(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBackendData();
  }, []);

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  // Filtered Routes calculation
  const filteredRoutes = useMemo(() => {
    return routes.filter((r) => {
      // Search term
      const matchesSearch =
        searchTerm === '' ||
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.zone?.name && r.zone.name.toLowerCase().includes(searchTerm.toLowerCase()));

      // Difficulty
      const matchesDifficulty =
        selectedDifficulty === 'all' || r.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();

      // Category
      const matchesCategory =
        selectedCategory === 'all' || r.category?.slug === selectedCategory;

      // Zone
      const matchesZone =
        selectedZone === 'all' || r.zone?.slug === selectedZone;

      return matchesSearch && matchesDifficulty && matchesCategory && matchesZone && r.is_active;
    });
  }, [routes, searchTerm, selectedDifficulty, selectedCategory, selectedZone]);

  const favoriteRoutes = useMemo(() => {
    return routes.filter((r) => favoriteIds.includes(r.id));
  }, [routes, favoriteIds]);

  // Admin CRUD Handlers
  const handleAddRoute = (newRouteData: Partial<RouteItem>) => {
    const newId = routes.length > 0 ? Math.max(...routes.map(r => r.id)) + 1 : 1;
    const selectedZ = zones.find(z => z.id === newRouteData.zone_id) || zones[0];
    const selectedC = categories.find(c => c.id === newRouteData.category_id) || categories[0];

    const fullRoute: RouteItem = {
      id: newId,
      name: newRouteData.name || 'Nueva Ruta',
      slug: newRouteData.slug || `ruta-${newId}`,
      description: newRouteData.description || '',
      zone_id: newRouteData.zone_id || 1,
      category_id: newRouteData.category_id || 1,
      difficulty: newRouteData.difficulty || 'moderado',
      duration_minutes: newRouteData.duration_minutes || 120,
      distance_km: newRouteData.distance_km || 4.0,
      elevation_gain_m: newRouteData.elevation_gain_m || 200,
      start_lat: newRouteData.start_lat || 8.7800,
      start_lng: newRouteData.start_lng || -82.4400,
      cover_image: newRouteData.cover_image || 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=900&auto=format&fit=crop&q=80',
      tips: newRouteData.tips || ['Llevar agua y gorra'],
      is_active: true,
      zone: selectedZ,
      category: selectedC,
      guides: [guides[0]],
      images: [],
    };

    setRoutes(prev => [fullRoute, ...prev]);
  };

  const handleUpdateRoute = (id: number, updated: Partial<RouteItem>) => {
    setRoutes(prev =>
      prev.map(r => {
        if (r.id === id) {
          const selectedZ = zones.find(z => z.id === updated.zone_id) || r.zone;
          const selectedC = categories.find(c => c.id === updated.category_id) || r.category;
          return { ...r, ...updated, zone: selectedZ, category: selectedC };
        }
        return r;
      })
    );
  };

  const handleDeleteRoute = (id: number) => {
    if (window.confirm('¿Deseas eliminar esta ruta del catálogo?')) {
      setRoutes(prev => prev.filter(r => r.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favoriteIds.length}
        apiConnected={apiConnected}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <div>
            {/* Hero Banner with search & quick filter */}
            <Hero
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedDifficulty={selectedDifficulty}
              setSelectedDifficulty={setSelectedDifficulty}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={categories}
            />

            {/* Catalog Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              
              {/* Secondary Filter Row: Zones dropdown + count */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Resultados disponibles:
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                    {filteredRoutes.length} rutas encontradas
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Filtrar por Zona:</span>
                  </div>
                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold focus:outline-hidden focus:border-emerald-500 shadow-2xs"
                  >
                    <option value="all">Todas las Zonas de Chiriquí</option>
                    {zones.map((z) => (
                      <option key={z.id} value={z.slug}>
                        {z.name}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={fetchBackendData}
                    disabled={isLoading}
                    className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-2xs transition-all"
                    title="Recargar datos de la API"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-emerald-600' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Route Cards Grid */}
              {filteredRoutes.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 shadow-2xs">
                  <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-slate-900">No se encontraron rutas con estos filtros</h3>
                  <p className="text-xs text-slate-500 mt-1">Prueba seleccionando otra zona o borrando el término de búsqueda.</p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setSelectedDifficulty('all');
                      setSelectedZone('all');
                    }}
                    className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-xs"
                  >
                    Restablecer Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRoutes.map((route) => (
                    <RouteCard
                      key={route.id}
                      route={route}
                      isFavorite={favoriteIds.includes(route.id)}
                      onToggleFavorite={toggleFavorite}
                      onSelectRoute={setSelectedRoute}
                    />
                  ))}
                </div>
              )}

            </div>
          </div>
        )}

        {activeTab === 'map' && (
          <InteractiveMap
            routes={routes}
            zones={zones}
            onSelectRoute={setSelectedRoute}
          />
        )}

        {activeTab === 'guides' && (
          <GuideDirectory guides={guides} />
        )}

        {activeTab === 'favorites' && (
          <FavoritesView
            favoriteRoutes={favoriteRoutes}
            onToggleFavorite={toggleFavorite}
            onSelectRoute={setSelectedRoute}
            onExplore={() => setActiveTab('catalog')}
          />
        )}

        {activeTab === 'admin' && (
          <AdminRouteManager
            routes={routes}
            zones={zones}
            categories={categories}
            onAddRoute={handleAddRoute}
            onUpdateRoute={handleUpdateRoute}
            onDeleteRoute={handleDeleteRoute}
          />
        )}
      </main>

      {/* Route Detail Modal */}
      <RouteDetailModal
        route={selectedRoute}
        onClose={() => setSelectedRoute(null)}
        isFavorite={selectedRoute ? favoriteIds.includes(selectedRoute.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      {/* Academic Presentation Footer */}
      <footer className="mt-16 bg-white border-t border-slate-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-700/20">
                <Mountain className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base text-slate-900 block">Senderos · Chiriquí Explora</span>
                <span className="text-xs text-slate-500">Plataforma Digital de Senderismo & Ecoturismo Comunitario</span>
              </div>
            </div>

            <div className="text-xs text-slate-500 space-y-1">
              <p className="font-semibold text-slate-700">Fase 1 MVP · Arquitectura REST API (Laravel 13) + React Admin + Flutter Mobile</p>
              <p>Valle de Boquete · Volcán Barú · Tierras Altas · Cangilones de Gualaca · Caldera · Golfo de Chiriquí</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                Universidad / Presentación Académica
              </span>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;

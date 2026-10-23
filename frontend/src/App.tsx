import { useState, useEffect, useMemo } from 'react';
import type { RouteItem, Zone, Category, Guide } from './types';
import {
  INITIAL_ROUTES,
  INITIAL_ZONES,
  INITIAL_CATEGORIES,
  INITIAL_GUIDES,
  ROUTE_IMAGE_BY_SLUG,
} from './data/mockData';
import { Navbar, type NavTab } from './components/Navbar';
import { Hero } from './components/Hero';
import { RouteCard } from './components/RouteCard';
import { RouteDetailModal } from './components/RouteDetailModal';
import { InteractiveMap } from './components/InteractiveMap';
import { GuideDirectory } from './components/GuideDirectory';
import { FavoritesView } from './components/FavoritesView';
import { AdminRouteManager } from './components/AdminRouteManager';
import { Compass, RefreshCw, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

const API_BASE = 'http://localhost/api/v1';

type SortOption = 'default' | 'distance_asc' | 'elevation_desc' | 'duration_asc';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('catalog');

  // Core Data State
  const [routes, setRoutes] = useState<RouteItem[]>(INITIAL_ROUTES);
  const [zones, setZones] = useState<Zone[]>(INITIAL_ZONES);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [guides, setGuides] = useState<Guide[]>(INITIAL_GUIDES);

  // Filter & Sort State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [selectedRoute, setSelectedRoute] = useState<RouteItem | null>(null);

  // LocalStorage Favorites (Phase 1 — no account required)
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

  useEffect(() => {
    try {
      localStorage.setItem('chiriqui_favorites', JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  const enrichGuide = (g: any, index: number): Guide => {
    const match =
      INITIAL_GUIDES.find((ig) => ig.id === g.id || ig.name === g.name) ||
      INITIAL_GUIDES[index % INITIAL_GUIDES.length];

    return {
      id: g.id,
      name: g.name,
      phone: g.phone || match.phone,
      whatsapp: g.whatsapp || match.whatsapp || g.phone,
      bio: g.bio || match.bio,
      photo:
        g.photo && !g.photo.includes('placehold.co')
          ? g.photo
          : match.photo,
      specialty: g.specialty || match.specialty,
      zone_Focus: g.zone_Focus || match.zone_Focus,
      languages: g.languages || match.languages || ['Español', 'Inglés'],
      experience_years: g.experience_years || match.experience_years,
      certification: g.certification || match.certification,
    };
  };

  const enrichRoute = (r: any): RouteItem => {
    const fallbackRoute = INITIAL_ROUTES.find((ir) => ir.slug === r.slug || ir.id === r.id);
    const resolvedCover =
      r.cover_image && !r.cover_image.includes('placehold.co')
        ? r.cover_image
        : ROUTE_IMAGE_BY_SLUG[r.slug] ||
          fallbackRoute?.cover_image ||
          '/images/routes/sendero-los-quetzales.jpg';

    const rawGuides = Array.isArray(r.guides) && r.guides.length > 0
      ? r.guides.map((g: any, i: number) => enrichGuide(g, i))
      : fallbackRoute?.guides || [INITIAL_GUIDES[0]];

    const rawImages = Array.isArray(r.images) && r.images.length > 0
      ? r.images
          .map((img: any) => ({
            id: img.id,
            url:
              img.url && !img.url.includes('placehold.co')
                ? img.url
                : img.image_url && !img.image_url.includes('placehold.co')
                ? img.image_url
                : resolvedCover,
            caption: img.caption,
            sort_order: img.sort_order ?? 0,
          }))
      : fallbackRoute?.images || [{ id: r.id * 10, url: resolvedCover, sort_order: 0 }];

    return {
      ...r,
      zone_id: r.zone_id || r.zone?.id || fallbackRoute?.zone_id || 1,
      category_id: r.category_id || r.category?.id || fallbackRoute?.category_id || 1,
      cover_image: resolvedCover,
      tips: Array.isArray(r.tips) && r.tips.length > 0 ? r.tips : fallbackRoute?.tips || [],
      guides: rawGuides,
      images: rawImages,
    };
  };

  const fetchBackendData = async () => {
    setIsLoading(true);
    try {
      const [routesRes, zonesRes, catsRes, guidesRes] = await Promise.all([
        fetch(`${API_BASE}/routes?include_inactive=1`, { signal: AbortSignal.timeout(4000) }),
        fetch(`${API_BASE}/zones`, { signal: AbortSignal.timeout(4000) }),
        fetch(`${API_BASE}/categories`, { signal: AbortSignal.timeout(4000) }),
        fetch(`${API_BASE}/guides`, { signal: AbortSignal.timeout(4000) }),
      ]);

      if (routesRes.ok) {
        const rJson = await routesRes.json();
        const rData = rJson.data || rJson;
        if (Array.isArray(rData) && rData.length > 0) {
          setRoutes(rData.map(enrichRoute));
          setApiConnected(true);
        }
      }

      if (zonesRes.ok) {
        const zJson = await zonesRes.json();
        const zData = zJson.data || zJson;
        if (Array.isArray(zData) && zData.length > 0) {
          setZones(zData);
        }
      }

      if (catsRes.ok) {
        const cJson = await catsRes.json();
        const cData = cJson.data || cJson;
        if (Array.isArray(cData) && cData.length > 0) {
          setCategories(cData);
        }
      }

      if (guidesRes.ok) {
        const gJson = await guidesRes.json();
        const gData = gJson.data || gJson;
        if (Array.isArray(gData) && gData.length > 0) {
          setGuides(gData.map((g: any, idx: number) => enrichGuide(g, idx)));
        }
      }
    } catch {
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

  const activeCatalogRoutes = useMemo(() => routes.filter((r) => r.is_active), [routes]);

  // Featured routes for Hero spotlight (Barú, Quetzales, Boca Chica, Café)
  const featuredRoutes = useMemo(() => {
    const slugs = [
      'ascenso-al-volcan-baru',
      'sendero-los-quetzales',
      'boca-chica-y-sus-islas',
      'ruta-del-cafe-de-boquete',
    ];
    const found = slugs
      .map((s) => activeCatalogRoutes.find((r) => r.slug === s))
      .filter((r): r is RouteItem => Boolean(r));
    return found.length > 0 ? found : activeCatalogRoutes.slice(0, 4);
  }, [activeCatalogRoutes]);

  // Filtered and Sorted Routes
  const filteredRoutes = useMemo(() => {
    const list = activeCatalogRoutes.filter((r) => {
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        term === '' ||
        r.name.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term) ||
        (r.zone?.name && r.zone.name.toLowerCase().includes(term)) ||
        (r.category?.name && r.category.name.toLowerCase().includes(term));

      const matchesDifficulty =
        selectedDifficulty === 'all' ||
        r.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();

      const matchesCategory =
        selectedCategory === 'all' || r.category?.slug === selectedCategory;

      const matchesZone =
        selectedZone === 'all' || r.zone?.slug === selectedZone;

      return matchesSearch && matchesDifficulty && matchesCategory && matchesZone;
    });

    if (sortBy === 'distance_asc') {
      return [...list].sort((a, b) => a.distance_km - b.distance_km);
    }
    if (sortBy === 'elevation_desc') {
      return [...list].sort((a, b) => b.elevation_gain_m - a.elevation_gain_m);
    }
    if (sortBy === 'duration_asc') {
      return [...list].sort((a, b) => a.duration_minutes - b.duration_minutes);
    }
    return list;
  }, [
    activeCatalogRoutes,
    searchTerm,
    selectedDifficulty,
    selectedCategory,
    selectedZone,
    sortBy,
  ]);

  const favoriteRoutes = useMemo(
    () => routes.filter((r) => favoriteIds.includes(r.id)),
    [routes, favoriteIds]
  );

  // Categories that actually have routes or are primary
  const visibleCategories = useMemo(() => {
    return categories.filter((c) =>
      routes.some((r) => r.category?.slug === c.slug || r.category_id === c.id)
    );
  }, [categories, routes]);

  const hasActiveFilters =
    searchTerm !== '' ||
    selectedDifficulty !== 'all' ||
    selectedCategory !== 'all' ||
    selectedZone !== 'all';

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedDifficulty('all');
    setSelectedCategory('all');
    setSelectedZone('all');
    setSortBy('default');
  };

  // Admin CRUD handlers (persisting to PostgreSQL when connected)
  const handleAddRoute = async (newRouteData: Partial<RouteItem>) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_BASE}/routes`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(newRouteData),
        });
        if (res.ok) {
          const json = await res.json();
          const created = enrichRoute(json.data || json);
          setRoutes((prev) => [created, ...prev]);
          return;
        }
      } catch {
        // Fallback to local state below
      }
    }

    const newId = routes.length > 0 ? Math.max(...routes.map((r) => r.id)) + 1 : 1;
    const selectedZ = zones.find((z) => z.id === newRouteData.zone_id) || zones[0];
    const selectedC = categories.find((c) => c.id === newRouteData.category_id) || categories[0];

    const fullRoute: RouteItem = {
      id: newId,
      name: newRouteData.name || 'Nuevo Sendero',
      slug: newRouteData.slug || `sendero-${newId}`,
      description: newRouteData.description || '',
      zone_id: newRouteData.zone_id || 1,
      category_id: newRouteData.category_id || 1,
      difficulty: newRouteData.difficulty || 'moderado',
      duration_minutes: newRouteData.duration_minutes || 150,
      distance_km: newRouteData.distance_km || 4.5,
      elevation_gain_m: newRouteData.elevation_gain_m || 200,
      start_lat: newRouteData.start_lat || 8.783,
      start_lng: newRouteData.start_lng || -82.445,
      cover_image: newRouteData.cover_image || '/images/routes/sendero-los-quetzales.jpg',
      tips: newRouteData.tips || ['Llevar hidratación'],
      is_active: true,
      zone: selectedZ,
      category: selectedC,
      guides: [guides[0]],
      images: [],
    };

    setRoutes((prev) => [fullRoute, ...prev]);
  };

  const handleUpdateRoute = async (id: number, updated: Partial<RouteItem>) => {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_BASE}/routes/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(updated),
        });
        if (res.ok) {
          const json = await res.json();
          const saved = enrichRoute(json.data || json);
          setRoutes((prev) => prev.map((r) => (r.id === id ? saved : r)));
          return;
        }
      } catch {
        // Fallback to local state below
      }
    }

    setRoutes((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const selectedZ = updated.zone_id
            ? zones.find((z) => z.id === updated.zone_id) || r.zone
            : r.zone;
          const selectedC = updated.category_id
            ? categories.find((c) => c.id === updated.category_id) || r.category
            : r.category;
          return { ...r, ...updated, zone: selectedZ, category: selectedC };
        }
        return r;
      })
    );
  };

  const handleDeleteRoute = async (id: number) => {
    if (!window.confirm('¿Confirmas eliminar este sendero del catálogo?')) return;

    if (apiConnected) {
      try {
        await fetch(`${API_BASE}/routes/${id}`, {
          method: 'DELETE',
          headers: { Accept: 'application/json' },
        });
      } catch {
        // Continue removing from local state
      }
    }

    setRoutes((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#161C18] flex flex-col pb-16 md:pb-0">
      {/* Top & Mobile Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favoriteIds.length}
        routesCount={activeCatalogRoutes.length}
        apiConnected={apiConnected}
      />

      {/* Main Content View */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <div>
            {/* Editorial Hero & Featured Expedition */}
            <Hero
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              featuredRoutes={featuredRoutes}
              onSelectRoute={setSelectedRoute}
              onOpenMap={() => setActiveTab('map')}
            />

            {/* Main Catalog Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
              {/* Filter & Discovery Toolbar */}
              <div className="bg-white rounded-2xl border border-[#E2DDD2] p-4 sm:p-5 mb-8 shadow-2xs space-y-4">
                {/* Top Row: Category Pills */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-[#122B21] text-white shadow-2xs'
                        : 'bg-[#F6F4EF] text-[#3B443E] hover:bg-[#EAE6DC]'
                    }`}
                  >
                    Todos los Ecosistemas ({activeCatalogRoutes.length})
                  </button>

                  {visibleCategories.map((cat) => {
                    const count = activeCatalogRoutes.filter(
                      (r) => r.category?.slug === cat.slug
                    ).length;
                    const isSelected = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() =>
                          setSelectedCategory(isSelected ? 'all' : cat.slug)
                        }
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#122B21] text-white shadow-2xs'
                            : 'bg-[#F6F4EF] text-[#3B443E] hover:bg-[#EAE6DC]'
                        }`}
                      >
                        {cat.name} ({count})
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Row: Zone Dropdown, Difficulty Pills, Sort & Reset */}
                <div className="pt-3 border-t border-[#ECE8DF] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Zone Selector */}
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#5C6660] hidden sm:inline" />
                      <select
                        value={selectedZone}
                        onChange={(e) => setSelectedZone(e.target.value)}
                        aria-label="Filtrar por zona geográfica"
                        className="px-3 py-1.5 rounded-lg border border-[#DCD6C8] bg-[#F6F4EF] text-xs font-semibold text-[#161C18] focus:outline-hidden focus:border-[#122B21]"
                      >
                        <option value="all">Todas las Zonas Geográficas</option>
                        {zones
                          .filter((z) =>
                            activeCatalogRoutes.some((r) => r.zone?.slug === z.slug)
                          )
                          .map((z) => (
                            <option key={z.id} value={z.slug}>
                              Zona: {z.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    {/* Difficulty Pills */}
                    <div className="flex items-center gap-1 bg-[#F6F4EF] p-1 rounded-lg border border-[#E2DDD2]">
                      {(['all', 'fácil', 'moderado', 'difícil'] as const).map((dif) => (
                        <button
                          key={dif}
                          type="button"
                          onClick={() => setSelectedDifficulty(dif)}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                            selectedDifficulty === dif
                              ? 'bg-[#122B21] text-white'
                              : 'text-[#4A554E] hover:text-[#122B21]'
                          }`}
                        >
                          {dif === 'all' ? 'Todo nivel' : dif}
                        </button>
                      ))}
                    </div>

                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#C84B31] hover:bg-[#FDECE8] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Limpiar filtros</span>
                      </button>
                    )}
                  </div>

                  {/* Right Side: Count, Sort & Sync */}
                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="font-mono-tech text-xs text-[#545E57]">
                      Mostrando <strong>{filteredRoutes.length}</strong> de{' '}
                      {activeCatalogRoutes.length} rutas
                    </span>

                    <div className="flex items-center gap-1.5">
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#5C6660]" />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        aria-label="Ordenar rutas"
                        className="px-2.5 py-1.5 rounded-lg border border-[#DCD6C8] bg-[#F6F4EF] text-xs font-semibold text-[#161C18] focus:outline-hidden focus:border-[#122B21]"
                      >
                        <option value="default">Orden sugerido</option>
                        <option value="distance_asc">Menor distancia (km)</option>
                        <option value="elevation_desc">Mayor desnivel (+m)</option>
                        <option value="duration_asc">Menor duración</option>
                      </select>

                      <button
                        type="button"
                        onClick={fetchBackendData}
                        disabled={isLoading}
                        className="p-1.5 rounded-lg border border-[#DCD6C8] bg-[#F6F4EF] hover:bg-[#EAE6DC] text-[#2C3530] transition-colors cursor-pointer"
                        title="Sincronizar con servidor"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#C84B31]' : ''}`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Routes Grid */}
              {filteredRoutes.length === 0 ? (
                <div className="text-center py-14 bg-white rounded-2xl border border-[#E2DDD2] p-8 max-w-lg mx-auto">
                  <Compass className="w-10 h-10 text-[#6E7871] mx-auto mb-3" />
                  <h3 className="font-editorial text-xl font-semibold text-[#122B21]">
                    Sin coincidencias para estos criterios
                  </h3>
                  <p className="text-xs sm:text-sm text-[#545E57] mt-1">
                    Intenta ampliar la zona geográfica o restablecer los filtros de dificultad.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#122B21] text-white hover:bg-[#1D4032] transition-colors cursor-pointer"
                  >
                    Mostrar todas las rutas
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

              {/* Regional Zones Overview Strip */}
              <section className="mt-14 pt-10 border-t border-[#DFD9CC] text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                  <div>
                    <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C84B31] font-semibold">
                      REGIONALIZACIÓN BIOGEOGRÁFICA
                    </span>
                    <h2 className="font-editorial text-2xl font-semibold text-[#122B21] mt-0.5">
                      Zonas Explorables de la Provincia de Chiriquí
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('map')}
                    className="text-xs font-bold text-[#122B21] hover:text-[#C84B31] transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    Ver todas en el mapa topográfico &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {zones
                    .filter((z) =>
                      activeCatalogRoutes.some((r) => r.zone?.slug === z.slug)
                    )
                    .map((zone) => {
                      const zoneRoutes = activeCatalogRoutes.filter(
                        (r) => r.zone?.slug === zone.slug
                      );
                      const isActiveZone = selectedZone === zone.slug;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => {
                            setSelectedZone(isActiveZone ? 'all' : zone.slug);
                            window.scrollTo({ top: 380, behavior: 'smooth' });
                          }}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            isActiveZone
                              ? 'bg-[#122B21] text-white border-[#122B21] shadow-md'
                              : 'bg-white text-[#161C18] border-[#E2DDD2] hover:border-[#122B21]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3
                              className={`font-editorial text-lg font-semibold ${
                                isActiveZone ? 'text-white' : 'text-[#122B21]'
                              }`}
                            >
                              {zone.name}
                            </h3>
                            <span
                              className={`font-mono-tech text-xs px-2 py-0.5 rounded-md ${
                                isActiveZone
                                  ? 'bg-white/15 text-[#E9A178]'
                                  : 'bg-[#F6F4EF] text-[#2D6A4F]'
                              }`}
                            >
                              {zoneRoutes.length}{' '}
                              {zoneRoutes.length === 1 ? 'ruta' : 'rutas'}
                            </span>
                          </div>
                          <p
                            className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${
                              isActiveZone ? 'text-[#C2D1C8]' : 'text-[#545E57]'
                            }`}
                          >
                            {zone.description}
                          </p>
                        </button>
                      );
                    })}
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'map' && (
          <InteractiveMap
            routes={activeCatalogRoutes}
            zones={zones}
            onSelectRoute={setSelectedRoute}
          />
        )}

        {activeTab === 'guides' && (
          <GuideDirectory
            guides={guides}
            routes={activeCatalogRoutes}
            onSelectRoute={setSelectedRoute}
          />
        )}

        {activeTab === 'favorites' && (
          <FavoritesView
            favoriteRoutes={favoriteRoutes}
            onToggleFavorite={toggleFavorite}
            onClearFavorites={() => setFavoriteIds([])}
            onSelectRoute={setSelectedRoute}
            onExplore={() => setActiveTab('catalog')}
          />
        )}

        {activeTab === 'admin' && (
          <AdminRouteManager
            routes={routes}
            zones={zones}
            categories={categories}
            apiConnected={apiConnected}
            onAddRoute={handleAddRoute}
            onUpdateRoute={handleUpdateRoute}
            onDeleteRoute={handleDeleteRoute}
            onSelectRoute={setSelectedRoute}
          />
        )}
      </main>

      {/* Route Dossier Modal */}
      <RouteDetailModal
        route={selectedRoute}
        onClose={() => setSelectedRoute(null)}
        isFavorite={selectedRoute ? favoriteIds.includes(selectedRoute.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      {/* Clean Editorial Footer */}
      <footer className="mt-12 bg-[#122B21] text-[#C2D1C8] border-t border-[#234436] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#1C3D30] border border-[#2D5947] flex items-center justify-center text-[#F6F4EF]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 19L9.5 8L14 15L17.5 10L21 19H3Z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="17.5" cy="5.5" r="1.5" fill="#D96B43" stroke="none" />
                </svg>
              </div>
              <div>
                <span className="font-editorial text-lg font-semibold text-white block">
                  Chiriquí Explora · Proyecto Senderos
                </span>
                <span className="text-xs text-[#9AB0A4]">
                  Cartografía de Senderos, Condiciones de Montaña y Directorio de Guías Locales
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#A5B9AE]">
              <button
                type="button"
                onClick={() => setActiveTab('catalog')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Catálogo de Senderos
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('map')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Mapa Cartográfico
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('guides')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Guías Certificados
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('favorites')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Rutas Guardadas
              </button>
            </div>

            <div className="font-mono-tech text-[11px] text-[#8FA89B]">
              Provincia de Chiriquí, República de Panamá · WGS84
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

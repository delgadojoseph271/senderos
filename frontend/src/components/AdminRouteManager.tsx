import React, { useState } from 'react';
import type { RouteItem, Zone, Category, Difficulty } from '../types';
import { 
  Sliders, Plus, Edit2, Trash2, CheckCircle, XCircle 
} from 'lucide-react';

interface AdminRouteManagerProps {
  routes: RouteItem[];
  zones: Zone[];
  categories: Category[];
  onAddRoute: (route: Partial<RouteItem>) => void;
  onUpdateRoute: (id: number, route: Partial<RouteItem>) => void;
  onDeleteRoute: (id: number) => void;
}

export const AdminRouteManager: React.FC<AdminRouteManagerProps> = ({
  routes,
  zones,
  categories,
  onAddRoute,
  onUpdateRoute,
  onDeleteRoute,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<RouteItem | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [zoneId, setZoneId] = useState<number>(zones[0]?.id || 1);
  const [categoryId, setCategoryId] = useState<number>(categories[0]?.id || 1);
  const [difficulty, setDifficulty] = useState<Difficulty>('moderado');
  const [durationMinutes, setDurationMinutes] = useState(180);
  const [distanceKm, setDistanceKm] = useState(5.0);
  const [elevationGainM, setElevationGainM] = useState(300);
  const [startLat, setStartLat] = useState(8.7800);
  const [startLng, setStartLng] = useState(-82.4400);
  const [coverImage, setCoverImage] = useState('');
  const [tipsText, setTipsText] = useState('');

  const openCreateModal = () => {
    setEditingRoute(null);
    setName('');
    setDescription('');
    setZoneId(zones[0]?.id || 1);
    setCategoryId(categories[0]?.id || 1);
    setDifficulty('moderado');
    setDurationMinutes(180);
    setDistanceKm(5.0);
    setElevationGainM(300);
    setStartLat(8.7800);
    setStartLng(-82.4400);
    setCoverImage('');
    setTipsText('Llevar agua y protector solar\nIniciar temprano\nCalzado adecuado');
    setIsModalOpen(true);
  };

  const openEditModal = (route: RouteItem) => {
    setEditingRoute(route);
    setName(route.name);
    setDescription(route.description);
    setZoneId(route.zone_id);
    setCategoryId(route.category_id);
    setDifficulty(route.difficulty);
    setDurationMinutes(route.duration_minutes);
    setDistanceKm(route.distance_km);
    setElevationGainM(route.elevation_gain_m);
    setStartLat(route.start_lat);
    setStartLng(route.start_lng);
    setCoverImage(route.cover_image);
    setTipsText(route.tips ? route.tips.join('\n') : '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tips = tipsText
      .split('\n')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const payload: Partial<RouteItem> = {
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      description,
      zone_id: Number(zoneId),
      category_id: Number(categoryId),
      difficulty,
      duration_minutes: Number(durationMinutes),
      distance_km: Number(distanceKm),
      elevation_gain_m: Number(elevationGainM),
      start_lat: Number(startLat),
      start_lng: Number(startLng),
      cover_image: coverImage || 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=900&auto=format&fit=crop&q=80',
      tips,
      is_active: true,
    };

    if (editingRoute) {
      onUpdateRoute(editingRoute.id, payload);
    } else {
      onAddRoute(payload);
    }

    setIsModalOpen(false);
  };

  // Stats
  const totalRoutes = routes.length;
  const activeRoutes = routes.filter(r => r.is_active).length;
  const totalDistance = routes.reduce((acc, r) => acc + (r.distance_km || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Sliders className="w-6 h-6 text-slate-900" />
            Panel de Administración · Chiriquí Explora
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Control de inventario de senderos, métricas y configuración de endpoints REST.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all shrink-0 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar Nueva Ruta</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-400 block">Total de Rutas</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">{totalRoutes}</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-400 block">Rutas Publicadas</span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">{activeRoutes}</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-400 block">Zonas Geográficas</span>
          <span className="text-2xl font-black text-blue-600 mt-1 block">{zones.length}</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-400 block">Km de Senderos</span>
          <span className="text-2xl font-black text-purple-600 mt-1 block">{totalDistance.toFixed(1)} km</span>
        </div>
      </div>

      {/* Route Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">Inventario de Rutas y Senderos</h3>
          <span className="text-xs text-slate-400">{routes.length} registros</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Ruta</th>
                <th className="px-6 py-3">Zona</th>
                <th className="px-6 py-3">Categoría</th>
                <th className="px-6 py-3">Dificultad</th>
                <th className="px-6 py-3">Distancia / Tiempo</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {routes.map((route) => (
                <tr key={route.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={route.cover_image}
                      alt={route.name}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="font-bold text-slate-900 block">{route.name}</span>
                      <span className="text-[11px] text-slate-400">/{route.slug}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700">
                    {route.zone?.name || 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {route.category?.name || 'N/A'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="capitalize px-2 py-0.5 rounded-md text-xs font-bold bg-slate-100 text-slate-800">
                      {route.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {route.distance_km} km · {Math.floor(route.duration_minutes / 60)}h {route.duration_minutes % 60}m
                  </td>
                  <td className="px-6 py-4">
                    {route.is_active ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle className="w-3.5 h-3.5" /> Activa
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-400">
                        <XCircle className="w-3.5 h-3.5" /> Inactiva
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(route)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all"
                        title="Editar Ruta"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteRoute(route.id)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all"
                        title="Eliminar Ruta"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-black text-slate-900 mb-6">
              {editingRoute ? 'Editar Ruta Turística' : 'Agregar Nueva Ruta Turística'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nombre de la Ruta *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Sendero Las Cascadas de Boquete"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Descripción Completa *</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe la experiencia, flora, fauna y puntos destacados..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Zona Geográfica</label>
                  <select
                    value={zoneId}
                    onChange={(e) => setZoneId(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-emerald-500 font-medium"
                  >
                    {zones.map(z => (
                      <option key={z.id} value={z.id}>{z.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Categoría</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-emerald-500 font-medium"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Dificultad</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="fácil">Fácil</option>
                    <option value="moderado">Moderado</option>
                    <option value="difícil">Difícil</option>
                    <option value="experto">Experto</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Distancia (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tiempo (min)</label>
                  <input
                    type="number"
                    step="10"
                    required
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Desnivel (m)</label>
                  <input
                    type="number"
                    step="10"
                    required
                    value={elevationGainM}
                    onChange={(e) => setElevationGainM(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Latitud Inicio (GPS)</label>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={startLat}
                    onChange={(e) => setStartLat(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Longitud Inicio (GPS)</label>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={startLng}
                    onChange={(e) => setStartLng(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">URL Foto Portada</label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tips y Recomendaciones (una por línea)</label>
                <textarea
                  rows={3}
                  value={tipsText}
                  onChange={(e) => setTipsText(e.target.value)}
                  placeholder="Llevar impermeable&#10;Iniciar a las 6:00 AM&#10;Contratar guía local"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 font-medium"
                />
              </div>

              {/* Form buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-bold transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-md shadow-emerald-600/20"
                >
                  {editingRoute ? 'Guardar Cambios' : 'Crear Ruta'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import type { RouteItem, Zone, Category, Difficulty } from '../types';
import { Plus, Edit2, Trash2, CheckCircle2, XCircle, Eye, X } from 'lucide-react';

interface AdminRouteManagerProps {
  routes: RouteItem[];
  zones: Zone[];
  categories: Category[];
  apiConnected: boolean;
  onAddRoute: (route: Partial<RouteItem>) => Promise<void> | void;
  onUpdateRoute: (id: number, route: Partial<RouteItem>) => Promise<void> | void;
  onDeleteRoute: (id: number) => Promise<void> | void;
  onSelectRoute: (route: RouteItem) => void;
}

const PRESET_IMAGES = [
  { label: 'Bosque Nuboso (Quetzales)', url: '/images/routes/sendero-los-quetzales.jpg' },
  { label: 'Cumbre Volcán Barú', url: '/images/routes/ascenso-al-volcan-baru.jpg' },
  { label: 'Cascada Escondida', url: '/images/routes/cascada-escondida.jpg' },
  { label: 'Termales de Caldera', url: '/images/routes/termales-de-caldera.jpg' },
  { label: 'Finca Café Geisha', url: '/images/routes/ruta-del-cafe-de-boquete.jpg' },
  { label: 'Rafting Río Chiriquí', url: '/images/routes/rafting-en-rio-chiriqui.jpg' },
  { label: 'Playa Las Lajas', url: '/images/routes/playa-las-lajas.jpg' },
  { label: 'Islas Boca Chica', url: '/images/routes/boca-chica-y-sus-islas.jpg' },
  { label: 'Mirador Cerro Punta', url: '/images/routes/mirador-de-cerro-punta.jpg' },
  { label: 'Cascada Los Chorros', url: '/images/routes/cascada-los-chorros.jpg' },
];

export const AdminRouteManager: React.FC<AdminRouteManagerProps> = ({
  routes,
  zones,
  categories,
  apiConnected,
  onAddRoute,
  onUpdateRoute,
  onDeleteRoute,
  onSelectRoute,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<RouteItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [zoneId, setZoneId] = useState<number>(zones[0]?.id || 1);
  const [categoryId, setCategoryId] = useState<number>(categories[0]?.id || 1);
  const [difficulty, setDifficulty] = useState<Difficulty>('moderado');
  const [durationMinutes, setDurationMinutes] = useState(180);
  const [distanceKm, setDistanceKm] = useState(4.8);
  const [elevationGainM, setElevationGainM] = useState(240);
  const [startLat, setStartLat] = useState(8.785);
  const [startLng, setStartLng] = useState(-82.445);
  const [coverImage, setCoverImage] = useState(PRESET_IMAGES[0].url);
  const [tipsText, setTipsText] = useState('');

  const openCreateModal = () => {
    setEditingRoute(null);
    setName('');
    setDescription('');
    setZoneId(zones[0]?.id || 1);
    setCategoryId(categories[0]?.id || 1);
    setDifficulty('moderado');
    setDurationMinutes(180);
    setDistanceKm(4.8);
    setElevationGainM(240);
    setStartLat(8.785);
    setStartLng(-82.445);
    setCoverImage(PRESET_IMAGES[0].url);
    setTipsText(
      'Iniciar recorrido antes de las 7:30 AM\nPortar mínimo 1.5 litros de agua\nCalzado con suela de tracción para terreno húmedo'
    );
    setIsModalOpen(true);
  };

  const openEditModal = (route: RouteItem) => {
    setEditingRoute(route);
    setName(route.name);
    setDescription(route.description);
    setZoneId(route.zone_id || route.zone?.id || zones[0]?.id || 1);
    setCategoryId(route.category_id || route.category?.id || categories[0]?.id || 1);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const tips = tipsText
        .split('\n')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const payload: Partial<RouteItem> = {
        name,
        slug: name
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
        description,
        zone_id: Number(zoneId),
        category_id: Number(categoryId),
        difficulty,
        duration_minutes: Number(durationMinutes),
        distance_km: Number(distanceKm),
        elevation_gain_m: Number(elevationGainM),
        start_lat: Number(startLat),
        start_lng: Number(startLng),
        cover_image: coverImage || PRESET_IMAGES[0].url,
        tips,
        is_active: editingRoute ? editingRoute.is_active : true,
      };

      if (editingRoute) {
        await onUpdateRoute(editingRoute.id, payload);
      } else {
        await onAddRoute(payload);
      }
      setIsModalOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  const totalRoutes = routes.length;
  const activeRoutes = routes.filter((r) => r.is_active).length;
  const totalDistance = routes.reduce((acc, r) => acc + (r.distance_km || 0), 0);
  const maxElevation = routes.reduce((acc, r) => Math.max(acc, r.elevation_gain_m || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2DDD2]">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C84B31] font-semibold">
            GESTIÓN DE INVENTARIO · {apiConnected ? 'SINCRONIZADO CON POSTGRESQL' : 'MEMORIA LOCAL'}
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#122B21] mt-0.5">
            Panel de Administración de Senderos
          </h2>
          <p className="text-xs sm:text-sm text-[#545E57] mt-1">
            Registra nuevas rutas, actualiza coordenadas de inicio o edita fichas técnicas del catálogo turístico.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#122B21] hover:bg-[#1D4032] text-white shadow-xs transition-all shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#D96B43]" />
          <span>Registrar Nueva Ruta</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2DDD2]">
          <span className="text-[11px] font-mono-tech uppercase text-[#5C6660] block">
            Rutas Registradas
          </span>
          <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#122B21] mt-1 block">
            {totalRoutes}
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2DDD2]">
          <span className="text-[11px] font-mono-tech uppercase text-[#5C6660] block">
            Rutas Activas
          </span>
          <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2D6A4F] mt-1 block">
            {activeRoutes}
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2DDD2]">
          <span className="text-[11px] font-mono-tech uppercase text-[#5C6660] block">
            Distancia Trazada
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#122B21] mt-1 block">
            {totalDistance.toFixed(1)} km
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2DDD2]">
          <span className="text-[11px] font-mono-tech uppercase text-[#5C6660] block">
            Máximo Desnivel
          </span>
          <span className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#C84B31] mt-1 block">
            +{maxElevation} m
          </span>
        </div>
      </div>

      {/* Desktop Table (>= 768px) */}
      <div className="hidden md:block bg-white rounded-2xl border border-[#E2DDD2] overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#F6F4EF] text-[#4A554E] font-mono-tech text-[11px] uppercase tracking-wider border-b border-[#E2DDD2]">
              <tr>
                <th className="px-5 py-3.5">Sendero</th>
                <th className="px-4 py-3.5">Zona / Categoría</th>
                <th className="px-4 py-3.5">Nivel</th>
                <th className="px-4 py-3.5">Métricas</th>
                <th className="px-4 py-3.5">Coordenadas Inicio</th>
                <th className="px-4 py-3.5">Estado</th>
                <th className="px-5 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE8DF]">
              {routes.map((route) => (
                <tr key={route.id} className="hover:bg-[#FAF9F6] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={route.cover_image}
                        alt={route.name}
                        className="w-12 h-10 rounded-lg object-cover shrink-0 border border-black/10"
                      />
                      <div>
                        <span className="font-editorial font-semibold text-base text-[#122B21] block">
                          {route.name}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#6E7871]">
                          /{route.slug}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-[#161C18] block">
                      {route.zone?.name || 'Chiriquí'}
                    </span>
                    <span className="text-xs text-[#5C6660]">
                      {route.category?.name || 'Senderismo'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="capitalize px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#F6F4EF] border border-[#E2DDD2] text-[#2C3530]">
                      {route.difficulty}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono-tech text-xs text-[#2C3530]">
                    <div>{route.distance_km} km</div>
                    <div className="text-[#5C6660]">+{route.elevation_gain_m} m</div>
                  </td>
                  <td className="px-4 py-3.5 font-mono-tech text-xs text-[#4A554E]">
                    {route.start_lat.toFixed(4)}°N, {Math.abs(route.start_lng).toFixed(4)}°W
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateRoute(route.id, { is_active: !route.is_active })
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                        route.is_active
                          ? 'bg-[#E9F3EE] text-[#1B4332]'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                      title="Clic para alternar visibilidad pública"
                    >
                      {route.is_active ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Publicada
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> Oculta
                        </>
                      )}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onSelectRoute(route)}
                        className="p-2 rounded-lg text-[#4A554E] hover:text-[#122B21] hover:bg-[#EAE6DC] transition-colors cursor-pointer"
                        title="Previsualizar ficha"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(route)}
                        className="p-2 rounded-lg text-[#4A554E] hover:text-[#122B21] hover:bg-[#EAE6DC] transition-colors cursor-pointer"
                        title="Editar ruta"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRoute(route.id)}
                        className="p-2 rounded-lg text-[#4A554E] hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Eliminar ruta"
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

      {/* Mobile Inventory List (< 768px) */}
      <div className="md:hidden space-y-3">
        {routes.map((route) => (
          <div
            key={route.id}
            className="bg-white rounded-xl border border-[#E2DDD2] p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={route.cover_image}
                alt={route.name}
                className="w-14 h-14 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0">
                <span className="text-[11px] font-mono-tech text-[#C84B31] font-semibold">
                  {route.zone?.name} · {route.distance_km} km
                </span>
                <h4 className="font-editorial text-base font-semibold text-[#122B21] truncate">
                  {route.name}
                </h4>
                <span className="text-xs text-[#545E57] capitalize">
                  Nivel {route.difficulty} · +{route.elevation_gain_m} m
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => openEditModal(route)}
                className="p-2 rounded-lg bg-[#F6F4EF] text-[#122B21]"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onDeleteRoute(route.id)}
                className="p-2 rounded-lg bg-rose-50 text-rose-700"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0B1913]/75 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#F6F4EF] rounded-2xl p-5 sm:p-7 shadow-2xl border border-[#D5CFC2] max-h-[92vh] overflow-y-auto text-left">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2DDD2]">
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#122B21]">
                {editingRoute ? `Editar: ${editingRoute.name}` : 'Registrar Nuevo Sendero'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-[#EAE6DC] text-[#2C3530] hover:bg-[#122B21] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-[#122B21] mb-1">
                  Nombre de la Ruta *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Sendero El Pianista (Boquete)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD6C8] focus:outline-hidden focus:border-[#122B21] font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#122B21] mb-1">
                  Descripción Técnica y Paisajística *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe el ecosistema, tipo de terreno y atractivos principales..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD6C8] focus:outline-hidden focus:border-[#122B21] font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">
                    Zona Geográfica
                  </label>
                  <select
                    value={zoneId}
                    onChange={(e) => setZoneId(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD6C8] font-medium"
                  >
                    {zones.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">
                    Categoría Principal
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD6C8] font-medium"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">Dificultad</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#DCD6C8] font-medium"
                  >
                    <option value="fácil">Fácil</option>
                    <option value="moderado">Moderado</option>
                    <option value="difícil">Difícil</option>
                    <option value="experto">Experto</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">Distancia (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#DCD6C8] font-mono-tech"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">Duración (min)</label>
                  <input
                    type="number"
                    step="5"
                    required
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#DCD6C8] font-mono-tech"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">Desnivel (+m)</label>
                  <input
                    type="number"
                    step="5"
                    required
                    value={elevationGainM}
                    onChange={(e) => setElevationGainM(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#DCD6C8] font-mono-tech"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">
                    Latitud Inicio (WGS84)
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={startLat}
                    onChange={(e) => setStartLat(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD6C8] font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#122B21] mb-1">
                    Longitud Inicio (WGS84)
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={startLng}
                    onChange={(e) => setStartLng(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD6C8] font-mono-tech"
                  />
                </div>
              </div>

              {/* Image Selector with Preset Thumbnails */}
              <div>
                <label className="block font-semibold text-[#122B21] mb-1.5">
                  Fotografía de Portada (Seleccionar del archivo Chiriquí o ingresar URL)
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-2">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setCoverImage(preset.url)}
                      className={`relative w-20 h-13 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        coverImage === preset.url
                          ? 'border-[#C84B31] ring-2 ring-[#C84B31]/30'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                      title={preset.label}
                    >
                      <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="/images/routes/sendero-los-quetzales.jpg"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD6C8] font-mono-tech text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#122B21] mb-1">
                  Recomendaciones de Seguridad (una por línea)
                </label>
                <textarea
                  rows={3}
                  value={tipsText}
                  onChange={(e) => setTipsText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD6C8] font-medium"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-[#E2DDD2]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-[#4A554E] hover:bg-[#EAE6DC] font-semibold transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2.5 rounded-xl bg-[#122B21] hover:bg-[#1D4032] text-white font-semibold transition-colors shadow-xs cursor-pointer disabled:opacity-60"
                >
                  {isSaving
                    ? 'Guardando...'
                    : editingRoute
                    ? 'Guardar Cambios'
                    : 'Publicar Sendero'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

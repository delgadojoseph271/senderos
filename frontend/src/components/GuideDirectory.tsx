import React, { useState } from 'react';
import type { Guide, RouteItem } from '../types';
import { MessageCircle, ShieldCheck, Phone, Search, Globe, Compass, MapPin } from 'lucide-react';

interface GuideDirectoryProps {
  guides: Guide[];
  routes?: RouteItem[];
  onSelectRoute?: (route: RouteItem) => void;
}

export const GuideDirectory: React.FC<GuideDirectoryProps> = ({
  guides,
  routes = [],
  onSelectRoute,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuides = guides.filter((g) => {
    const term = searchTerm.toLowerCase();
    const langs = g.languages || ['Español'];
    return (
      g.name.toLowerCase().includes(term) ||
      (g.bio && g.bio.toLowerCase().includes(term)) ||
      (g.specialty && g.specialty.toLowerCase().includes(term)) ||
      (g.zone_Focus && g.zone_Focus.toLowerCase().includes(term)) ||
      langs.some((l) => l.toLowerCase().includes(term))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-left">
      {/* Directory Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#E2DDD2]">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#C84B31] font-semibold">
            RED DE GUIADO LOCAL · ATP &amp; MIAMBIENTE
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#122B21] mt-0.5">
            Guías de Campo e Intérpretes Locales
          </h2>
          <p className="text-xs sm:text-sm text-[#545E57] mt-1 max-w-2xl">
            Conecta directamente por WhatsApp con profesionales locales de Boquete, Cerro Punta, Gualaca y Boca Chica. Sin comisiones de plataforma ni registro obligatorio.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6660]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nombre, zona o especialidad..."
            className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-[#DCD6C8] rounded-xl text-xs sm:text-sm text-[#161C18] placeholder-[#6E7871] focus:outline-hidden focus:border-[#122B21] shadow-2xs"
          />
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => {
          const languages = guide.languages && guide.languages.length > 0 ? guide.languages : ['Español', 'Inglés'];
          const cleanWhatsapp = (guide.whatsapp || guide.phone || '').replace(/[^0-9]/g, '');
          const guideRoutes = routes.filter((r) =>
            r.guides?.some((rg) => rg.id === guide.id || rg.name === guide.name)
          );

          return (
            <article
              key={guide.id}
              className="bg-white rounded-2xl border border-[#E2DDD2] hover:border-[#122B21]/40 shadow-[0_2px_10px_rgba(18,43,33,0.04)] hover:shadow-[0_14px_32px_rgba(18,43,33,0.09)] transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div>
                {/* Profile Header */}
                <div className="flex items-start gap-4">
                  <img
                    src={
                      guide.photo ||
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
                    }
                    alt={guide.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-[#122B21]/20 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-editorial text-xl font-semibold text-[#122B21] truncate">
                        {guide.name}
                      </h3>
                    </div>

                    <p className="text-xs font-semibold text-[#C84B31] mt-0.5">
                      {guide.specialty || 'Guía Certificado de Naturaleza'}
                    </p>

                    <div className="flex items-center gap-1 text-[11px] font-mono-tech text-[#2D6A4F] mt-1">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {guide.certification || 'Acreditación Oficial ATP · Chiriquí'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="mt-4 text-xs sm:text-sm text-[#4A554E] leading-relaxed">
                  {guide.bio}
                </p>

                {/* Zone & Languages Metadata */}
                <div className="mt-4 pt-3.5 border-t border-[#ECE8DF] flex flex-wrap items-center justify-between gap-2 text-xs">
                  {guide.zone_Focus && (
                    <span className="inline-flex items-center gap-1 text-[#2C3530] font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#C84B31]" />
                      {guide.zone_Focus}
                    </span>
                  )}

                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#6E7871]" />
                    {languages.map((lang, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F6F4EF] text-[#3B443E] border border-[#E2DDD2]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Assigned Routes Chips */}
                {guideRoutes.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-[#ECE8DF]">
                    <span className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#6E7871] mb-1.5">
                      Rutas que lidera ({guideRoutes.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {guideRoutes.slice(0, 3).map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => onSelectRoute && onSelectRoute(r)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#EAE6DC]/70 hover:bg-[#122B21] text-[#122B21] hover:text-white transition-colors cursor-pointer"
                        >
                          <Compass className="w-3 h-3" />
                          <span className="truncate max-w-[160px]">{r.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Contact Footer */}
              <div className="mt-5 pt-4 border-t border-[#ECE8DF] flex items-center justify-between gap-3">
                <span className="font-mono-tech text-xs text-[#4A554E] flex items-center gap-1.5 font-medium">
                  <Phone className="w-3.5 h-3.5 text-[#122B21]" />
                  {guide.phone}
                </span>

                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                    `Hola ${guide.name}, encontré tu perfil en el directorio de Chiriquí Explora y quisiera consultar disponibilidad para una excursión guiada.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#1F6E4A] hover:bg-[#165337] transition-all shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contactar WhatsApp</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import type { Guide } from '../types';
import { Users, MessageCircle, Star, ShieldCheck, Phone, Search, Globe } from 'lucide-react';

interface GuideDirectoryProps {
  guides: Guide[];
}

export const GuideDirectory: React.FC<GuideDirectoryProps> = ({ guides }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuides = guides.filter((g) =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.languages.some(l => l.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Directory Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600" />
            Directorio Oficial de Guías Locales
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Fase 1: Contacto directo por WhatsApp con guías nativos y certificados por ATP de la provincia de Chiriquí.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por guía o idioma..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 shadow-2xs"
          />
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => (
          <div
            key={guide.id}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300 p-6 flex flex-col justify-between"
          >
            <div>
              {/* Header profile */}
              <div className="flex items-start gap-4">
                <div className="relative">
                  <img
                    src={guide.photo_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'}
                    alt={guide.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-sm"
                  />
                  {guide.is_certified && (
                    <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-emerald-600 text-white shadow-xs" title="Guía Certificado">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-slate-900 text-base">{guide.name}</h3>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{guide.rating || '4.9'}</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-semibold mt-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Acreditado ATP Chiriquí</span>
                  </span>
                </div>
              </div>

              {/* Bio */}
              <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {guide.bio}
              </p>

              {/* Languages */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-slate-400 mr-1" />
                {guide.languages.map((lang, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                <Phone className="w-3.5 h-3.5" />
                {guide.phone}
              </span>

              <a
                href={guide.whatsapp_url || `https://wa.me/${guide.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(guide.name)},%20vi%20tu%20perfil%20en%20Chiriquí%20Explora`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20 active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contactar WhatsApp</span>
              </a>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

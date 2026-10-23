# DOCUMENTO DE VISIÓN Y EVALUACIÓN CRÍTICA DE PROYECTO
## Chiriquí Explora (Plataforma Ecoturística y Guía Cartográfica Digital)
**Código interno:** `Senderos`  
**Versión del documento:** 1.0 — Fase 1 (MVP)  
**Fecha:** Octubre 2026  
**Área:** Ingeniería de Software / Turismo Sostenible  

---

## 1. Resumen Ejecutivo y Visión del Producto

### 1.1 Propósito
**Chiriquí Explora** es una solución digital integral (Web + Móvil + API RESTful) diseñada para centralizar, profesionalizar y democratizar el acceso a las rutas ecoturísticas y de montaña en la provincia de Chiriquí, República de Panamá.

### 1.2 Declaración de Visión
> *"Transformar la experiencia turística de aventura en Chiriquí mediante una plataforma tecnológica abierta, segura e informada, que conecte al explorador con la cartografía real de los senderos y con los guías locales nativos, sin barreras de entrada ni costes ocultos."*

### 1.3 Objetivos Estratégicos
1. **Democratizar el acceso a la información de campo:** Proporcionar fichas técnicas precisas (distancia en km, tiempo estimado, desnivel positivo acumulado, altitud y coordenadas WGS84 de las cabeceras de sendero).
2. **Promover la economía local:** Brindar un canal de contacto directo y sin intermediarios con los guías comunitarios de Boquete, Tierras Altas, Gualaca y David a través de WhatsApp.
3. **Fomentar la seguridad y prevención en montaña:** Informar sobre el clima de montaña en tiempo real y emitir recomendaciones de equipamiento técnico antes de emprender la expedición.

---

## 2. Arquitectura de la Solución (Fase 1 MVP)

La plataforma fue diseñada bajo un patrón de **arquitectura desacoplada de tres capas**:

```
[ App Móvil Flutter (iOS / Android / Web) ]      [ Web App Pública / Admin (React 19 + Vite) ]
                     \                                     /
                      \_________ HTTP / JSON REST ________/
                                       |
                         [ API Gateway Laravel 13 ]
                                       |
                   +-------------------+-------------------+
                   |                                       |
          [ PostgreSQL 18 ]                       [ Open-Meteo API ]
     (Rutas, Zonas, Guías, Caché)              (Telemetría de Montaña)
```

### Componentes Tecnológicos:
- **Backend**: Laravel 13 (PHP 8.3) con controladores REST API (`/api/v1`), recursos Eloquent tipados (`RouteResource`) y migraciones relacionales estrictas.
- **Frontend Web**: React 19, TypeScript, Tailwind CSS v4 y Leaflet para visualización geográfica.
- **Aplicación Móvil**: Flutter (Dart 3) con gestión de estado reactiva mediante Riverpod y mapas nativos mediante `flutter_map`.
- **Cartografía Independiente**: 100% libre de API Keys comerciales (OpenStreetMap, CARTO Voyager y Esri World Topographic).

---

## 3. Logros Alcanzados en el MVP

| Componente | Estado | Logro Técnico y Funcional |
|---|---|---|
| **Catálogo de Rutas** | ✅ 100% Operativo | 10 rutas emblemáticas de Chiriquí con fotografías de alta resolución reales y telemetría técnica completa. |
| **Cartografía WGS84** | ✅ 100% Operativo | Mapas interactivos con pines de cabecera (trailhead), 3 capas de visualización (urbana, curvas de nivel y satélite) y enlaces a GPS nativo. |
| **Telemetría Climática** | ✅ 100% Operativo | Conexión con Open-Meteo por zona geográfica, evaluando precipitación, temperatura y semáforo de riesgo climático. |
| **Directorio de Guías** | ✅ 100% Operativo | Perfiles con especialidad, idiomas y generación de mensajes WhatsApp dinámicos preformateados. |
| **Persistencia Local** | ✅ 100% Operativo | Sistema de rutas favoritas guardadas en el almacenamiento local del dispositivo sin forzar registro de cuenta. |
| **Cero Dependencia de Llaves** | ✅ 100% Operativo | Eliminación de tokens privativos (Mapbox), garantizando funcionamiento ininterrumpido a coste cero de licencias. |

---

## 4. Análisis Crítico: Fallos Detectados y Limitaciones Actuales

A pesar de cumplir con los objetivos del MVP, la evaluación de ingeniería y la prueba de campo identificaron las siguientes **debilidades técnicas y puntos ciegos**:

### 🔴 Fallo 1: Dependencia de Conectividad en Montaña (Ausencia de Modo Offline)
- **Problema**: La provincia de Chiriquí cuenta con áreas de montaña profunda (Parque Internacional La Amistad, faldas del Volcán Barú) donde la señal celular (LTE/3G) es nula. En la versión actual, si el usuario no cargó la ruta con antelación, no puede consultar los consejos de seguridad ni la telemetría.
- **Impacto**: Riesgo de desorientación para excursionistas en zonas remotas.

### 🔴 Fallo 2: Cartografía Limitada al Punto de Inicio (Falta de Trazado GPX)
- **Problema**: El sistema actual solo ubica el pin de inicio (*trailhead*), pero no grafica el trazado de la ruta poligonal (*track GPX/GeoJSON*) sobre el sendero ni su perfil altimétrico dinámico interactivo paso a paso.
- **Impacto**: El usuario debe recurrir a aplicaciones de terceros (Wikiloc, Strava) para seguir la senda.

### 🟡 Fallo 3: Validación Manual de Guías y Falta de Reseñas Comunitarias
- **Problema**: Los guías listados son estáticos en base de datos. No existe un portal donde el guía cargue su carnet de certificación de la Autoridad de Turismo de Panamá (ATP) o MiAmbiente, ni un sistema de calificaciones o comentarios de otros turistas.
- **Impacto**: Falta de retroalimentación comunitaria para premiar a los mejores profesionales.

### 🟡 Fallo 4: Desconexión con Alertas Oficiales de Emergencia (SINAPROC / MiAmbiente)
- **Problema**: El clima mostrado se basa únicamente en modelos matemáticos numéricos (Open-Meteo), pero no refleja alertas tempranas de bandera roja emitidas por SINAPROC o avisos de cierre temporal de senderos emitidos por el Ministerio de Ambiente.
- **Impacto**: Un sendero podría figurar como habilitado a pesar de estar cerrado por crecida de ríos o deslizamientos.

### 🟡 Fallo 5: Proceso de Reserva sin Pasarela de Pago Real
- **Problema**: El flujo de reserva en la app móvil genera un registro con estado simulado (`fake_paid`), sin integración de pagos locales (como Yappy Comercial o pasarelas locales panameñas).
- **Impacto**: No permite monetización directa de la plataforma ni cobro de seña para asegurar la asistencia al guía.

---

## 5. Plan de Mejora y Roadmap Evolutivo

### 🚀 Fase 2: Robustecimiento y Autonomía de Campo (Corto Plazo - 3 Meses)
1. **Soporte Offline Completo (PWA / SQLite & Hive)**:
   - Capacidad de *"Descargar Ficha para Expedición"* que almacene datos técnicos, teléfonos de emergencia y un recorte del mapa vectorial sin conexión.
2. **Visualizador de Tracks GPX y Perfil de Elevación**:
   - Renderizado de líneas poligonales en Leaflet y Flutter con gráfica interactiva de altitud vs. distancia.
3. **Portal de Autogestión de Guías Locales**:
   - Panel donde los guías puedan actualizar su disponibilidad semanal, tarifas por grupo e historial de rutas guiadas.

### 🌟 Fase 3: Ecosistema y Comercialización (Mediano Plazo - 6 Meses)
1. **Integración con Alertas Tempranas de SINAPROC**:
   - Webhook o scraper informativo que inhabilite automáticamente senderos cuando exista aviso de prevención climática.
2. **Pasarela de Pago y Monetización Sostenible**:
   - Cobro de depósito de reserva vía Yappy / Tarjeta, reteniendo una comisión de servicio del 8-10% para el mantenimiento de la infraestructura tecnológica.
3. **Botón de Asistencia / SOS de Campo**:
   - Función que genere un mensaje de auxilio preconfigurado por SMS con coordenadas GPS exactas para socorristas de los bomberos y SINAPROC de Boquete/Volcán.

---

## 6. Matriz de Riesgos y Mitigación

| Riesgo Identificado | Nivel | Estrategia de Mitigación |
|---|---|---|
| **Accidentes de turistas en senderos de alta montaña** | Alto | Implementar avisos obligatorios de descargo de responsabilidad y sugerir enfáticamente la contratación de guías en rutas clasificadas como "Difícil" o "Experto". |
| **Resistencia de guías locales a adoptar la plataforma** | Medio | Mantener el contacto vía WhatsApp directo sin comisiones en el directorio básico, ofreciendo valor añadido en visibilidad. |
| **Saturación o cuotas de servicios cartográficos** | Bajo | Mitigado en Fase 1 mediante el uso de OpenStreetMap y Esri libres de API Keys comerciales. |

---

## 7. Conclusión y Veredicto de Viabilidad

El proyecto **Chiriquí Explora (Senderos)** ha demostrado ser una iniciativa con **alta viabilidad técnica, impacto social positivo y relevancia turística** para la provincia de Chiriquí. 

La superación de los problemas de API keys comerciales fortalece la sostenibilidad del proyecto a coste casi nulo de mantenimiento. Al abordar los fallos identificados —principalmente el modo offline y la incorporación de archivos GPX— la plataforma estará lista para pasar de un prototipo académico destacado a un producto comercial de referencia nacional.

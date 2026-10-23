export type Difficulty = 'fácil' | 'moderado' | 'difícil' | 'experto';

export interface Zone {
  id: number;
  name: string;
  slug: string;
  description: string;
  lat?: number;
  lng?: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface Guide {
  id: number;
  name: string;
  phone: string;
  whatsapp?: string;
  bio: string;
  photo?: string;
  // Enriched UI metadata
  specialty?: string;
  zone_Focus?: string;
  languages?: string[];
  experience_years?: number;
  certification?: string;
}

export interface RouteImage {
  id: number;
  url?: string;
  image_url?: string;
  caption?: string;
  sort_order?: number;
}

export interface RouteItem {
  id: number;
  zone_id?: number;
  category_id?: number;
  name: string;
  slug: string;
  description: string;
  difficulty: Difficulty;
  duration_minutes: number;
  distance_km: number;
  elevation_gain_m: number;
  start_lat: number;
  start_lng: number;
  cover_image: string;
  tips: string[];
  is_active: boolean;
  zone?: Zone;
  category?: Category;
  images?: RouteImage[];
  guides?: Guide[];
}

export interface ZoneWeather {
  zone: string;
  zone_slug?: string;
  temp_c: number;
  rain_mm: number;
  risk_level: 'bajo' | 'medio' | 'alto';
  condition_label?: string;
  altitude_ref?: string;
  fetched_at?: string;
}

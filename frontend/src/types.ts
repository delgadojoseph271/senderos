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
  icon?: string;
}

export interface Guide {
  id: number;
  name: string;
  phone: string;
  whatsapp_url?: string;
  bio: string;
  languages: string[];
  rating?: number;
  photo_url?: string;
  is_certified?: boolean;
}

export interface RouteImage {
  id: number;
  image_url: string;
  caption?: string;
  order: number;
}

export interface RouteItem {
  id: number;
  zone_id: number;
  category_id: number;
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
  zone_slug: string;
  zone_name: string;
  temperature_c: number;
  condition: string;
  humidity: number;
  wind_kmh: number;
  forecast: string;
}

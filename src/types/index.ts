// Tipos principales de la aplicación

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  subscription_status: 'active' | 'cancelled' | 'expired' | 'none';
  subscription_end_date?: string;
  created_at: string;
}

export interface PropheticPoint {
  id: number;
  number: number;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  icon: string;
  cover_image?: string;
  video_url?: string;
  audio_url?: string;
  content: string;
  bible_verses: BibleVerse[];
  declarations: string[];
  pdf_url?: string;
  created_at: string;
}

export interface BibleVerse {
  reference: string;
  text: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  point_id: number;
  created_at: string;
}

export interface UserNote {
  id: string;
  user_id: string;
  point_id: number;
  content: string;
  updated_at: string;
}

export interface ReadingProgress {
  user_id: string;
  point_id: number;
  completed: boolean;
  last_viewed_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  published_at: string;
}

export interface SoundCloudEmbed {
  username: string;
  profile_url: string;
  title?: string;
  author_name?: string;
  author_url?: string;
  html: string | null;
  thumbnail_url?: string;
  fallback?: boolean;
}

export interface SpotifyPlaylist {
  id: string;
  title: string;
  thumbnail_url: string;
  url: string;
}

export interface WeatherData {
  temperature: number;
  weatherCode: number;
}

export interface FavoriteArtist {
  name: string;
  note: string;
}

export interface FavoriteTrack {
  title: string;
  artist: string;
  album?: string;
  artworkUrl?: string;
  previewUrl?: string;
  appleMusicUrl?: string;
}

export interface MusicCategory {
  name: string;
  tracks: readonly FavoriteTrack[];
}

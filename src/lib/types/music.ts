export interface FavoriteArtist {
  name: string;
  note: string;
}

export interface FavoriteTrack {
  title: string;
  artist: string;
  album?: string;
  itunesId?: number;
}

export interface MusicCategory {
  name: string;
  tracks: readonly FavoriteTrack[];
}

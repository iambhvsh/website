export interface ItunesMedia {
  artworkUrl: string;
  previewUrl: string;
  appleMusicUrl?: string;
  genre?: string;
  releaseYear?: string;
  durationText?: string;
}

export interface NowPlayingTrack {
  name: string;
  artist: string;
  album: string;
  date: string;
  url: string;
  artworkUrl: string;
  isLive: boolean;
}

export interface ListeningActivity {
  nowPlaying: NowPlayingTrack | null;
  lastPlayed: NowPlayingTrack | null;
}

export interface TrackLyrics {
  lines: string[];
  songUrl: string;
  submitterName: string;
  submitterUrl: string;
  source: 'unison' | 'lrclib';
}

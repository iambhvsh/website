import type { FavoriteArtist, MusicCategory } from '#lib/types/index.ts';

export const FAVORITE_ARTISTS: readonly FavoriteArtist[] = [
  {
    name: 'Lana Del Rey',
    note: 'Lana sings as if she is holding a fragile world in her hands, turning ache into something you want to linger inside forever. Where there is no remedy for memory and a face becomes a melody that never leaves your head, her voice stays gentle even when love is not enough and the road gets tough, making you believe someone could still hold you without hurting you.',
  },
  {
    name: 'Harris Jayaraj',
    note: 'Harris writes love the way monsoon rain pours inside the heart, quiet at first until a single flute note undoes you completely. From Annul Maelae, where a dewdrop rests upon a flame, to drifting like a leaf falling into the wave of a river, his melodies carry a tenderness that needs no translation, making you fall a little deeper with every bar.',
  },
];

export const MUSIC_CATEGORIES: readonly MusicCategory[] = [
  {
    name: 'Lana Del Rey',
    tracks: [
      {
        title: 'Video Games',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
      },
      {
        title: 'Born To Die',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
      },
      {
        title: 'Dark Paradise',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
      },
      {
        title: 'Diet Mountain Dew',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
      },
      {
        title: 'Summertime Sadness',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
      },
      {
        title: 'Young And Beautiful',
        artist: 'Lana Del Rey',
        album: 'The Great Gatsby',
      },
      {
        title: 'West Coast',
        artist: 'Lana Del Rey',
        album: 'Ultraviolence',
      },
      {
        title: 'Art Deco',
        artist: 'Lana Del Rey',
        album: 'Honeymoon',
      },
      {
        title: 'Salvatore',
        artist: 'Lana Del Rey',
        album: 'Honeymoon',
      },
      {
        title: 'White Mustang',
        artist: 'Lana Del Rey',
        album: 'Lust for Life',
      },
      {
        title: 'Cinnamon Girl',
        artist: 'Lana Del Rey',
        album: 'Norman Fucking Rockwell!',
      },
      {
        title: 'Say Yes To Heaven',
        artist: 'Lana Del Rey',
        album: 'Say Yes To Heaven - Single',
      },
      {
        title: 'Crazy For You',
        artist: 'Lana Del Rey',
      },
    ],
  },
  {
    name: 'Harris Jayaraj',
    tracks: [
      {
        title: 'Annul Maelae',
        artist: 'Harris Jayaraj',
        album: 'Vaaranam Aayiram',
        itunesId: 293940128,
      },
      {
        title: 'Nenjukkul Peidhidum',
        artist: 'Harris Jayaraj',
        album: 'Vaaranam Aayiram',
      },
      {
        title: 'Adiyae Kolluthey',
        artist: 'Harris Jayaraj',
        album: 'Vaaranam Aayiram',
        itunesId: 293940094,
      },
      {
        title: 'Anbe En Anbe',
        artist: 'Harris Jayaraj & Harish Raghavendra',
        album: 'Dhaam Dhoom',
      },
      {
        title: 'Unakkul Naane',
        artist: 'Harris Jayaraj & Bombay Jayashri',
        album: 'Patchai Kili Muthucharam',
      },
    ],
  },
  {
    name: 'Indie & Folk',
    tracks: [
      {
        title: 'Sweater Weather',
        artist: 'The Neighbourhood',
        album: 'I Love You.',
      },
      {
        title: 'Reflections',
        artist: 'The Neighbourhood',
        album: 'Hard To Imagine The Neighbourhood Ever Changing',
      },
      {
        title: 'Fourth Of July',
        artist: 'Sufjan Stevens',
        album: 'Carrie & Lowell',
      },
      {
        title: 'Mystery Of Love',
        artist: 'Sufjan Stevens',
        album: 'Call Me By Your Name',
      },
      {
        title: 'The Night We Met',
        artist: 'Lord Huron',
        album: 'Strange Trails',
      },
      {
        title: 'Gravity',
        artist: 'Leo Stannard & Frances',
        album: 'Gravity - Single',
      },
    ],
  },
  {
    name: 'Electronic & Pop',
    tracks: [
      {
        title: 'Birds Of A Feather',
        artist: 'Billie Eilish',
        album: 'HIT ME HARD AND SOFT',
      },
      {
        title: 'Something Just Like This',
        artist: 'The Chainsmokers & Coldplay',
        album: 'Memories...Do Not Open',
      },
      {
        title: 'My Life Is Going On',
        artist: 'Cecilia Krull',
        album: 'My Life Is Going On',
      },
      {
        title: 'Flower in a Hurricane',
        artist: 'Justice, Tame Impala, & SZA',
        itunesId: 6812477273,
      },
    ],
  },
  {
    name: 'Classic Rock & New Wave',
    tracks: [
      {
        title: 'Running Up That Hill',
        artist: 'Kate Bush',
        album: 'Hounds of Love',
      },
      {
        title: 'Iris',
        artist: 'The Goo Goo Dolls',
        album: 'Dizzy Up the Girl',
      },
      {
        title: 'Golden Brown',
        artist: 'The Stranglers',
        album: 'La Folie',
      },
    ],
  },
  {
    name: 'South Asian & OST',
    tracks: [
      {
        title: 'Soul Of Dia',
        artist: 'Sanjith Hegde & Chinmayi Sripada',
        album: 'Soul Of Dia',
      },
      {
        title: 'Neeve',
        artist: 'G.V. Prakash Kumar',
        album: 'Darling',
        itunesId: 1835641066,
      },
      {
        title: 'Mere Humsafar',
        artist: 'Yashal Shahid',
        album: 'Mere Humsafar',
      },
      {
        title: 'Rathinamo',
        artist: 'Saurav Srisan & Tanisha Gnanavel',
        album: 'Rathinamo',
      },
    ],
  },
];

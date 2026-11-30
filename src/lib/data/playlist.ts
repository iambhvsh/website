import type { FavoriteArtist, MusicCategory } from '#lib/types/index.ts';

export const MUSIC_PREFERENCES =
  'Lana Del Rey and Harris Jayaraj are two artists I keep coming back to. My favorite tracks range from indie and folk to classic rock, electronic pop, and South Asian film music.';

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
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/59/10/66/591066ea-3c85-3dfe-ef82-ffdbbcdfc8b9/12UMGIM00033.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/07/50/670750ec-42f9-fcf2-feef-9c4faa873ce8/mzaf_16864780503903222714.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/video-games/1779781213?i=1779781782',
      },
      {
        title: 'Born To Die',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/59/10/66/591066ea-3c85-3dfe-ef82-ffdbbcdfc8b9/12UMGIM00033.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/e3/76/72e376ca-73de-8756-f42a-d8c3e6a3267c/mzaf_10922690526896447259.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/born-to-die/1779781213?i=1779781768',
      },
      {
        title: 'Dark Paradise',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c5/df/dd/c5dfdd9c-24f2-de01-246c-fcc5e028f705/12UMGIM53864.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/1a/89/f61a892e-1c3d-a18b-5922-3f85b3092da9/mzaf_844242226017332868.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/dark-paradise/1442452465?i=1442452479',
      },
      {
        title: 'Diet Mountain Dew',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c5/df/dd/c5dfdd9c-24f2-de01-246c-fcc5e028f705/12UMGIM53864.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8f/cb/62/8fcb6247-9847-0c64-655c-244fcbea41b0/mzaf_3659575300871808067.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/diet-mountain-dew/1442452465?i=1442452473',
      },
      {
        title: 'Summertime Sadness',
        artist: 'Lana Del Rey',
        album: 'Born to Die',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c5/df/dd/c5dfdd9c-24f2-de01-246c-fcc5e028f705/12UMGIM53864.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/25/07/9d/25079dc2-d255-7a85-fb3d-821d75453b44/mzaf_9778637464091498458.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/summertime-sadness/1442452465?i=1442452725',
      },
      {
        title: 'Young And Beautiful',
        artist: 'Lana Del Rey',
        album: 'The Great Gatsby',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/da/0d/0d/da0d0d4f-f947-d34d-d069-61f6b4824e3f/13UMGIM46510.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b5/c2/30/b5c2308a-dfbc-b750-a629-df229f467136/mzaf_6577796842535512785.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/young-and-beautiful/1440832062?i=1440832246',
      },
      {
        title: 'West Coast',
        artist: 'Lana Del Rey',
        album: 'Ultraviolence',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/18/3f/ad/183fadf3-0d36-6db2-b733-d8f032654b07/14UMGIM20562.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9a/d4/ed/9ad4ed86-446e-f816-d0f3-e4a26cc75eb3/mzaf_5987177005357739611.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/west-coast/1440818509?i=1440818520',
      },
      {
        title: 'Art Deco',
        artist: 'Lana Del Rey',
        album: 'Honeymoon',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/86/95/94/869594a1-7ba8-8763-8130-57970329bd56/00602547578419.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/51/53/dd/5153dd10-542a-f3d2-ec7b-e32dbcd8b1b1/mzaf_1225729502891423140.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/art-deco/1442585685?i=1442585704',
      },
      {
        title: 'Salvatore',
        artist: 'Lana Del Rey',
        album: 'Honeymoon',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/86/95/94/869594a1-7ba8-8763-8130-57970329bd56/00602547578419.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/47/05/7a4705af-99f4-a8e2-d39e-340d78fabf09/mzaf_731168474353803770.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/salvatore/1442585685?i=1442585835',
      },
      {
        title: 'White Mustang',
        artist: 'Lana Del Rey',
        album: 'Lust for Life',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/fc/d3/81/fcd381c9-451f-0917-da01-06678a92b85c/17UMGIM90308.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/23/99/dd/2399dd79-d0fc-0534-aa13-be95de5b64d8/mzaf_8377941742904078872.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/white-mustang/1440899893?i=1440900264',
      },
      {
        title: 'Cinnamon Girl',
        artist: 'Lana Del Rey',
        album: 'Norman Fucking Rockwell!',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c6/5f/b9/c65fb9eb-da2f-89a9-b640-2fff1fc3a660/19UMGIM61350.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/61/6d/80616d56-8057-743f-b1d5-40c6926b1ad0/mzaf_15310435543583230596.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/cinnamon-girl/1474669063?i=1474669074',
      },
      {
        title: 'Say Yes To Heaven',
        artist: 'Lana Del Rey',
        album: 'Say Yes To Heaven - Single',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b2/20/8e/b2208e82-df49-5897-139d-39f4cdbc91a9/23UMGIM48049.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ca/f9/11/caf911f4-6ea5-6889-37ec-8d2a3d050fce/mzaf_11121553984364330632.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/say-yes-to-heaven/1688315711?i=1688315813',
      },
      {
        title: 'Crazy For You',
        artist: 'Lana Del Rey',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/21/ba/ce/21bacef9-f185-20d8-6be0-dc5becd7940d/075679545190.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/84/73/6784737e-5875-4046-f78c-5291d204bb7a/mzaf_12823824967988570603.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/crazy-for-you/6837496123?i=6837497374',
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
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0e/1b/c1/0e1bc194-973e-9e04-c8d9-b12cfbc71289/888880794635.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2b/49/f1/2b49f10d-d1f0-c47a-33ed-73930013b8d0/mzaf_11866781162057662458.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/annul-maelae/293939954?i=293940128',
      },
      {
        title: 'Nenjukkul Peidhidum',
        artist: 'Harris Jayaraj',
        album: 'Vaaranam Aayiram',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0e/1b/c1/0e1bc194-973e-9e04-c8d9-b12cfbc71289/888880794635.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/49/ae/0b49aecd-5257-1055-0317-99d86f9cefa8/mzaf_3285911832066680267.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/nenjukkul-peidhidum/293939954?i=293940095',
      },
      {
        title: 'Adiyae Kolluthey',
        artist: 'Harris Jayaraj',
        album: 'Vaaranam Aayiram',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0e/1b/c1/0e1bc194-973e-9e04-c8d9-b12cfbc71289/888880794635.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/73/6f/5c/736f5ce0-a165-3c8a-df8d-f60e33284c92/mzaf_7436437547758810354.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/adiyae-kolluthey/293939954?i=293940094',
      },
      {
        title: 'Anbe En Anbe',
        artist: 'Harris Jayaraj & Harish Raghavendra',
        album: 'Dhaam Dhoom',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/1f/d5/d0/1fd5d075-d99f-17d5-35f5-1e0f971dfc42/8904337239152.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/21/33/fd21332e-f16e-23ab-4ee1-f566c1ed55c7/mzaf_17845196496188581055.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/anbe-en-anbe/1705991577?i=1705991585',
      },
      {
        title: 'Unakkul Naane',
        artist: 'Harris Jayaraj & Bombay Jayashri',
        album: 'Patchai Kili Muthucharam',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/91/8e/5e/918e5e29-689b-e062-1bfe-5b1268aa6be2/828970076623.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/cc/e1/78cce15b-ede9-041d-bbbf-4a0c9668f0ec/mzaf_16687562035263996775.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/unakkul-naane/1842063092?i=1842063094',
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
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2f/8c/90/2f8c903f-6e84-b820-3ab6-d9ec0044267a/196871038430.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b0/38/0c/b0380cab-0f01-9988-e994-17920afba750/mzaf_3083289112228470832.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/sweater-weather/1682583963?i=1682584224',
      },
      {
        title: 'Reflections',
        artist: 'The Neighbourhood',
        album: 'Hard To Imagine The Neighbourhood Ever Changing',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/fc/d0/89/fcd0899c-2236-a726-9ce2-ebb110e2204d/886447414545.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/ef/23/a2ef23f1-c1c9-beea-405c-c7090446f869/mzaf_13397780695955177862.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/reflections/1440532502?i=1440532773',
      },
      {
        title: 'Fourth Of July',
        artist: 'Sufjan Stevens',
        album: 'Carrie & Lowell',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ba/61/bc/ba61bcaf-2034-f13e-6f66-fdb578d618dc/656605609966.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/06/1c/98061cc2-a2cb-7d0a-e68f-8356950a73ae/mzaf_3793087860127341148.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/fourth-of-july/955572616?i=955572623',
      },
      {
        title: 'Mystery Of Love',
        artist: 'Sufjan Stevens',
        album: 'Call Me By Your Name',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ef/bc/94/efbc94fd-c571-bba4-1df9-dc95f123c786/886446703435.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/00/26/5a00261d-fc3e-14cf-d2c9-70ad2b2f8433/mzaf_10489246178538726723.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/mystery-of-love/1304615360?i=1304616729',
      },
      {
        title: 'The Night We Met',
        artist: 'Lord Huron',
        album: 'Strange Trails',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/55/41/4a/55414a18-861a-79d1-e575-5bf8cf205dbe/886445056839_Cover.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/b4/f3/64b4f3e5-d4f9-ec10-e6af-b6c26bde9b47/mzaf_8621887946764980860.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/the-night-we-met/1806531135?i=1806531961',
      },
      {
        title: 'Gravity',
        artist: 'Leo Stannard & Frances',
        album: 'Gravity - Single',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/ce/2c/ef/ce2cef2c-058b-f34a-793a-7fea54ee7fa6/886446445762.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e0/d9/32/e0d9320d-b737-ee02-a12e-944ece342c68/mzaf_4340866369499355316.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/gravity/1221456471?i=1221457432',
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
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/31/d3/3431d34e-847f-5d66-df83-0bce688d997e/mzaf_18106743962423782018.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/birds-of-a-feather/1739659134?i=1739659142',
      },
      {
        title: 'Something Just Like This',
        artist: 'The Chainsmokers & Coldplay',
        album: 'Memories...Do Not Open',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/9d/56/6f/9d566f55-5253-bed6-5c31-df952dae649d/886446379289.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/7f/96/647f9601-aa94-3599-6c73-0143510b8b92/mzaf_13538528720942742126.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/something-just-like-this/1207120422?i=1207120448',
      },
      {
        title: 'My Life Is Going On',
        artist: 'Cecilia Krull',
        album: 'My Life Is Going On',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c0/82/bc/c082bc76-5275-98fb-8842-3e1b8d3c2026/8429006035908.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e2/6e/05/e26e0594-3ab3-e068-d81b-c2be00c1a308/mzaf_3692129303798161724.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/my-life-is-going-on-m%C3%BAsica-original-de-la-serie-de/1246764791?i=1246764809',
      },
      {
        title: 'Flower in a Hurricane',
        artist: 'Justice, Tame Impala, & SZA',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5d/d3/1c/5dd31c9c-1e1c-0bbc-104f-4a42e2bb4c59/075679556424.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6b/db/77/6bdb7742-9e6d-88b1-f950-8e4647a54873/mzaf_6079466096977070813.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/flower-in-a-hurricane/6812476961?i=6812477273',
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
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/62/97/32/62973286-5bb3-0de7-c051-8b2de8d95472/cover.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/c0/a8/21c0a8a9-dadf-55e5-aeba-50dcc704a736/mzaf_5583157979505295580.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/running-up-that-hill-a-deal-with-god-2018-remaster/1675560565?i=1675560578',
      },
      {
        title: 'Iris',
        artist: 'The Goo Goo Dolls',
        album: 'Dizzy Up the Girl',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2c/13/18/2c131801-00af-58b1-3cc2-13abf4ad5416/093624919162.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/60/17/35/60173512-3d5c-1d6f-549e-d8ddafa93e07/mzaf_5281658494050788067.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/iris/1109658139?i=1109658204',
      },
      {
        title: 'Golden Brown',
        artist: 'The Stranglers',
        album: 'La Folie',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/49/b1/36/49b136c1-10e1-89c8-aa3a-1aa00abcacc2/dj.nzpozdjn.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/83/3c/56833c7c-4faa-42d1-c753-d9fc776937cf/mzaf_10357563982067082373.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/golden-brown/696838485?i=696838901',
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
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/58/1a/02/581a02b9-681d-ecff-e1dc-126ef0148140/8904337208677.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/10/62/bf/1062bf3f-4bd0-7fdf-a85b-978f216d1dd7/mzaf_12788059118590502171.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/soul-of-dia-from-dia/1705905872?i=1705905873',
      },
      {
        title: 'Neeve',
        artist: 'G.V. Prakash Kumar',
        album: 'Darling',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4b/42/00/4b420039-10eb-0208-847e-922570c1ead6/3616401801329.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3f/08/35/3f08358e-d082-6702-1810-dd97a6e80d6b/mzaf_13411729643246299801.plus.aac.p.m4a',
        appleMusicUrl: 'https://music.apple.com/in/album/neeve/1835640877?i=1835641066',
      },
      {
        title: 'Mere Humsafar',
        artist: 'Yashal Shahid',
        album: 'Mere Humsafar',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/41/70/19/41701920-5ce2-22ca-9ce3-5870256c6866/859752774352_cover.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/5c/43/8c5c4362-3e4d-1626-3e38-96d3920b482e/mzaf_9832762757732913523.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/mere-humsafar-original-score-female-version/1603983143?i=1603983149',
      },
      {
        title: 'Rathinamo (Female Version)',
        artist: 'Saurav Srisan & Tanisha Gnanavel',
        album: 'Rathinamo (Female Version) - Single',
        artworkUrl:
          'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/75/57/ae/7557ae9a-a44e-6efc-7e3c-7f280c933bff/882197580165.jpg/160x160bb.jpg',
        previewUrl:
          'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/61/11/9b61113c-c6de-0531-36c1-6bbddbbf2db9/mzaf_9897174029371281265.plus.aac.p.m4a',
        appleMusicUrl:
          'https://music.apple.com/in/album/rathinamo-female-version/6815217600?i=6815217781',
      },
    ],
  },
];

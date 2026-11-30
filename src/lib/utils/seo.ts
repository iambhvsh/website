import { SITE, type RouteMeta } from '#lib/config/index.ts';
import {
  FAVORITE_ARTISTS,
  MUSIC_CATEGORIES,
  MUSIC_PREFERENCES,
  PROJECTS,
} from '#lib/data/index.ts';
import type { WritingPost } from '#lib/types/index.ts';

const ORIGIN = SITE.origin;

const person = {
  '@type': 'Person',
  '@id': `${ORIGIN}/#person`,
  name: SITE.fullName,
  givenName: 'Bhavesh',
  familyName: 'Patil',
  alternateName: SITE.handle,
  url: `${ORIGIN}/`,
  image: `${ORIGIN}/media/portrait.jpg`,
  email: `mailto:${SITE.email}`,
  jobTitle: 'Software Developer and UI Engineer',
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Software Developer',
    occupationalCategory: '15-1252.00',
    skills:
      'Svelte, TypeScript, React, Next.js, Tailwind CSS, Kotlin, Jetpack Compose, Material Design 3',
  },
  description:
    'IT student and developer in Chhatrapati Sambhajinagar, India building web interfaces, Android apps, developer tools, and small systems.',
  homeLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chhatrapati Sambhajinagar',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chhatrapati Sambhajinagar',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  nationality: {
    '@type': 'Country',
    name: 'India',
  },
  knowsLanguage: ['English', 'Hindi', 'Marathi'],
  knowsAbout: [
    'Svelte',
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Kotlin',
    'Jetpack Compose',
    'Android Development',
    'Material Design 3',
    'UI Engineering',
    'Developer Tools',
    'SwiftUI',
  ],
  sameAs: [SITE.githubUrl, 'https://linkedin.com/in/iambhvsh', SITE.writingUrl, SITE.lastfmUrl],
};

const website = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: `${ORIGIN}/`,
  name: SITE.fullName,
  inLanguage: 'en',
  description: 'Personal website, projects, writing, music, and setup of Bhavesh Patil (iambhvsh).',
  publisher: {
    '@id': `${ORIGIN}/#person`,
  },
};

const musicGroups = new Set([
  'Coldplay',
  'Justice',
  'Lord Huron',
  'Tame Impala',
  'The Chainsmokers',
  'The Goo Goo Dolls',
  'The Neighbourhood',
  'The Stranglers',
]);

function buildMusicCollections(canonicalUrl: string) {
  const artists = FAVORITE_ARTISTS.map(({ name, note }) => ({
    '@type': 'Person',
    '@id': `${canonicalUrl}#artist-${name.toLowerCase().replaceAll(' ', '-')}`,
    name,
    description: note,
  }));
  const artistsByName = new Map(artists.map((artist) => [artist.name, artist]));
  const tracks = MUSIC_CATEGORIES.flatMap(({ tracks }) => tracks);

  return [
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#artists`,
      name: 'Artists I love',
      description: MUSIC_PREFERENCES,
      itemListElement: artists.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item,
      })),
    },
    {
      '@type': 'MusicPlaylist',
      '@id': `${canonicalUrl}#favorites`,
      name: 'Favorite tracks',
      numTracks: tracks.length,
      track: {
        '@type': 'ItemList',
        itemListElement: tracks.map((track, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'MusicRecording',
            name: track.title,
            url: track.appleMusicUrl,
            byArtist: track.artist
              .split(/,|\s&\s/)
              .map((credit) => credit.trim())
              .filter(Boolean)
              .map((name) => {
                const artist = artistsByName.get(name);
                return artist
                  ? { '@id': artist['@id'] }
                  : { '@type': musicGroups.has(name) ? 'MusicGroup' : 'Person', name };
              }),
          },
        })),
      },
    },
  ];
}

export function buildRouteSchema(
  route: RouteMeta,
  canonicalUrl: string,
  writingPosts?: readonly WritingPost[]
): Record<string, unknown> | null {
  if (route.noindex) return null;
  if (route.id === 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        website,
        {
          '@type': 'ProfilePage',
          '@id': `${ORIGIN}/#profile`,
          url: canonicalUrl,
          name: route.title,
          isPartOf: { '@id': `${ORIGIN}/#website` },
          mainEntity: { '@id': `${ORIGIN}/#person` },
        },
      ],
    };
  }

  const pageLabel = route.title.replace(' - Bhavesh Patil', '');
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: pageLabel, item: canonicalUrl },
    ],
  };

  const pageTypeMap: Record<string, string> = {
    about: 'AboutPage',
    work: 'CollectionPage',
    writing: 'CollectionPage',
    music: 'CollectionPage',
    mac: 'WebPage',
    phone: 'WebPage',
  };

  const pageNode: Record<string, unknown> = {
    '@type': pageTypeMap[route.id] ?? 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: route.title,
    description: route.description,
    isPartOf: { '@id': `${ORIGIN}/#website` },
    about: { '@id': `${ORIGIN}/#person` },
    breadcrumb: { '@id': breadcrumb['@id'] },
  };

  if (route.id === 'work') {
    pageNode.mainEntity = {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#projects-list`,
      itemListElement: PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': project.url.startsWith('https://github.com/')
            ? 'SoftwareSourceCode'
            : 'CreativeWork',
          name: project.name,
          description: project.description,
          url: project.url,
          ...(project.url.startsWith('https://github.com/') ? { codeRepository: project.url } : {}),
          author: { '@id': `${ORIGIN}/#person` },
        },
      })),
    };
  }

  if (route.id === 'writing' && writingPosts?.length) {
    pageNode.mainEntity = {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#posts-list`,
      itemListElement: writingPosts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: post.title,
        url: post.link,
      })),
    };
  }

  if (route.id === 'music') {
    pageNode.mainEntity = buildMusicCollections(canonicalUrl);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, pageNode, breadcrumb],
  };
}

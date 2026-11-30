export const SITE = {
  origin: 'https://iambhvsh.in',
  brand: 'Bhavesh',
  fullName: 'Bhavesh Patil',
  initials: 'BP',
  handle: 'iambhvsh',
  email: 'iambhvsh@proton.me',
  location: 'Chhatrapati Sambhajinagar, India',
  githubUrl: 'https://github.com/iambhvsh',
  workUrl: 'https://work.iambhvsh.in',
  writingUrl: 'https://writing.iambhvsh.in',
  lastfmUrl: 'https://www.last.fm/user/iambhvsh',
  githubSponsorsUrl: 'https://github.com/sponsors/iambhvsh',
  buyMeACoffeeUrl: 'https://www.buymeacoffee.com/iambhvsh',
  get copyright(): string {
    return `© ${new Date().getUTCFullYear()} ${this.fullName} (${this.handle})`;
  },
} as const;

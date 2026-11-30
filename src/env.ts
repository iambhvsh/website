import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  LASTFM_API_KEY: { schema: (value) => value?.trim() },
});

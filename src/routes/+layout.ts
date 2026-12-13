import { dev } from '$app/env';
import { inject } from '@vercel/analytics';

// The package's SvelteKit helper (`injectAnalytics`) reads `$app/stores`, which SvelteKit 3
// removed. The plain `inject` loads the same Vercel script, which tracks page changes itself.
inject({ mode: dev ? 'development' : 'production', framework: 'sveltekit' });

export const prerender = true;

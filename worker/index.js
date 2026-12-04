/**
 * Cloudflare Worker: serves the site (static assets from dist/site) and the
 * progress sync API under /api/ (see worker/api.js), stored in D1.
 */
import { handleApi } from './api.js';
import { createD1Store } from './d1-store.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, createD1Store(env.DB));
      } catch (cause) {
        console.error('API error', cause);
        return new Response(JSON.stringify({ error: 'Server error' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};

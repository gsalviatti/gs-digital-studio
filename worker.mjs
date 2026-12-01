const stages = new Set(['builder_click', 'form_start', 'form_success', 'qa']);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/metrics') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response(null, {status: 405});
    if (request.headers.get('Origin') !== url.origin) return new Response(null, {status: 403});

    const stage = url.searchParams.get('stage');
    const language = url.searchParams.get('lang');
    if (!stages.has(stage) || (language !== 'en' && language !== 'pt')) {
      return new Response(null, {status: 400});
    }

    env.FUNNEL.writeDataPoint({blobs: [stage, language]});
    return new Response(null, {status: 204, headers: {'Cache-Control': 'no-store'}});
  }
};

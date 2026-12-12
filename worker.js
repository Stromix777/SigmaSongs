// Intermediario para el quiz: reenvía la consulta a AnimeThemes y agrega el permiso CORS.
export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Accept, Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "GET") return new Response("Método no permitido", { status: 405, headers: cors });

    const url = new URL(request.url);
    if (!url.pathname.startsWith("/animetheme")) {
      return new Response("Ruta no permitida", { status: 404, headers: cors });
    }

    const upstream = await fetch("https://api.animethemes.moe" + url.pathname + url.search, {
      headers: { Accept: "application/json" }
    });
    const headers = new Headers(upstream.headers);
    Object.entries(cors).forEach(([k, v]) => headers.set(k, v));
    return new Response(upstream.body, { status: upstream.status, headers });
  }
};

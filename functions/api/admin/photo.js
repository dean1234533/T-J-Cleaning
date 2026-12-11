import { authed } from '../../_lib.js';
export async function onRequestGet({ request, env }) {
  if (!authed(request, env)) return new Response('Unauthorised', { status: 401 });
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!/^[\w-]+\/\d\.(jpg|png|webp)$/.test(key) || !env.PHOTOS) return new Response('Not found', { status: 404 });
  const obj = await env.PHOTOS.get(key);
  if (!obj) return new Response('Not found', { status: 404 });
  return new Response(obj.body, { headers: { 'content-type': obj.httpMetadata?.contentType || 'image/jpeg', 'cache-control': 'private, no-store' } });
}

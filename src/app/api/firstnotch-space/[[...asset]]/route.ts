import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ROOT = path.join(process.cwd(), '.firstnotch-space-local', 'runtime');
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.ogg': 'audio/ogg', '.buf': 'application/octet-stream', '.exr': 'application/octet-stream',
};
const CSP = "default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: data:; worker-src 'self' blob:; frame-src 'self'; frame-ancestors 'self'; form-action 'none'; object-src 'none'; base-uri 'self'";

export async function GET(request: Request, { params }: { params: Promise<{ asset?: string[] }> }) {
  // Local research assets must never be served by a production build or a LAN host.
const isLocal =
  process.env.NODE_ENV === 'development' &&
  /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(
    request.headers.get('host') ?? ''
  );

const isPreview =
  process.env.VERCEL_ENV === 'preview' &&
  process.env.VERCEL_GIT_COMMIT_REF === 'web-dev-preview' &&
  process.env.NEXT_PUBLIC_SPACE_PREVIEW === '1';

const isProduction =
  process.env.VERCEL_ENV === 'production' &&
  process.env.VERCEL_GIT_COMMIT_REF === 'main' &&
  process.env.NEXT_PUBLIC_SPACE_PRODUCTION === '1';

if (!isLocal && !isPreview && !isProduction) {
  return new Response('Not found', { status: 404 });
}
  const { asset = [] } = await params;
  if (asset.some(part => !part || part === '.' || part === '..' || /[/\\:\x00]/.test(part))) return new Response('Not found', { status: 404 });
  let file = path.join(ROOT, ...asset);
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    const ext = path.extname(file).toLowerCase();
    if (!TYPES[ext]) return new Response('Not found', { status: 404 });
    const bytes = await readFile(file);
    const headers = new Headers({ 'Content-Type': TYPES[ext], 'Cache-Control':
  isPreview && ext !== '.html'
    ? 'private, max-age=86400'
    : 'no-store', 'X-Content-Type-Options': 'nosniff', 'Accept-Ranges': 'bytes' });
    if (ext === '.html') headers.set('Content-Security-Policy', CSP);
    const range = request.headers.get('range');
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match || (!match[1] && !match[2])) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.length}` } });
      const start = match[1] ? Number(match[1]) : Math.max(0, bytes.length - Number(match[2]));
      const end = match[1] && match[2] ? Math.min(Number(match[2]), bytes.length - 1) : bytes.length - 1;
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= bytes.length) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.length}` } });
      headers.set('Content-Range', `bytes ${start}-${end}/${bytes.length}`);
      headers.set('Content-Length', String(end - start + 1));
      return new Response(new Uint8Array(bytes.subarray(start, end + 1)), { status: 206, headers });
    }
    headers.set('Content-Length', String(bytes.length));
    return new Response(new Uint8Array(bytes), { headers });
  } catch { return new Response('Not found', { status: 404 }); }
}

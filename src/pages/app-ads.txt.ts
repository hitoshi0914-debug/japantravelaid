import type { APIRoute } from 'astro';
import { adsensePubId } from '../lib/adsense';

// AdMob（Android アプリの広告）の app-ads.txt。Google Play の掲載情報のウェブサイト（このサイト）の直下に置く必要がある。
// AdMob と AdSense は同じ Google アカウントなので、サイト運営者 ID（pub-…）は ads.txt と同じ。
export const GET: APIRoute = () =>
  new Response(adsensePubId ? `google.com, ${adsensePubId}, DIRECT, f08c47fec0942fa0\n` : '', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });

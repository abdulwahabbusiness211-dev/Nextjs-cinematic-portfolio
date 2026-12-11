import { NextResponse } from 'next/server';
async function verifyAdminToken(token, secretValue) {
  if (!token || !secretValue) return false;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const decode = (value) => {
      const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
      return atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
    };
    const signature = Uint8Array.from(decode(parts[2]), (char) => char.charCodeAt(0));
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secretValue),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      signature,
      new TextEncoder().encode(parts[0] + '.' + parts[1])
    );
    if (!valid) return false;
    const payload = JSON.parse(decode(parts[1]));
    return payload.admin === true && typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // ── Admin auth ──────────────────────────────────────────────────────────────
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get('admin_token')?.value;
    if (!token) return NextResponse.redirect(new URL('/admin/login', request.url));
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      const valid = await verifyAdminToken(token, process.env.JWT_SECRET || '');
      if (!valid) throw new Error('Invalid admin token');
    } catch {
      const res = NextResponse.redirect(new URL('/admin/login', request.url));
      res.cookies.delete('admin_token');
      return res;
    }
    return NextResponse.next();
  }

  // ── Coming soon gate ─────────────────────────────────────────────────────────
  // Skip: /coming-soon itself, /api/*, /_next/*, static files, and ALL bots/crawlers
  const ua = (request.headers.get('user-agent') || '').toLowerCase();
  const isBot =
    /bot|crawl|spider|slurp|googlebot|bingbot|yandex|baidu|duckduck|facebookexternalhit|twitterbot|linkedinbot|embedly|quora|pinterest|redditbot|applebot|gptbot|chatgpt-user|google-extended|anthropic|claudebot|perplexitybot|bytespider|ccbot|cohere-ai|ia_archiver|semrush|ahrefsbot|dotbot|rogerbot|seznambot|sogou|exabot|petalbot|mj12bot/i.test(ua);

  const skip =
    isBot ||
    pathname === '/coming-soon' ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.');

  if (!skip) {
    // Check bypass cookie first (avoids hitting DB on every request)
    const bypass = request.cookies.get('cs_bypass')?.value;
    const csPass = process.env.COMING_SOON_PASSWORD;
    if (!csPass || bypass !== csPass) {
      // Hit Supabase REST directly (edge-compatible, no SDK needed)
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/settings?key=eq.coming_soon&select=value`,
          {
            headers: {
              apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
              Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
            },
            cache: 'no-store',
          }
        );
        const [row] = await res.json();
        if (row?.value === true) {
          return NextResponse.redirect(new URL('/coming-soon', request.url));
        }
      } catch {
        // If Supabase unreachable, don't block the site
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.ico$).*)'],
};

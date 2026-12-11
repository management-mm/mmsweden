import { getSeoRedirectTarget } from '@lib/seoLegacyRedirects';
import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@i18n/config';

const intlMiddleware = createMiddleware({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
  localeDetection: false,
  alternateLinks: false,
});

function isProductDetailsPath(pathname: string): boolean {
  const segments = pathname.split('/').filter(Boolean);

  const hasLocale = SUPPORTED_LOCALES.some(locale => locale === segments[0]);

  const routeSegments = hasLocale ? segments.slice(1) : segments;

  return routeSegments.length === 4 && routeSegments[0] === 'all-products';
}

export default function proxy(request: NextRequest) {
  const url = new URL(request.url);

  const hostname =
    request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
    request.nextUrl.hostname;

  const isNavigation = request.method === 'GET' || request.method === 'HEAD';

  // Modern product pages must not be handled by legacy redirects.
  if (isProductDetailsPath(url.pathname)) {
    if (isNavigation && hostname.toLowerCase() === 'mmsweden.se') {
      url.hostname = 'www.mmsweden.se';
      return NextResponse.redirect(url, 301);
    }

    return intlMiddleware(request);
  }

  if (isNavigation) {
    const target = getSeoRedirectTarget(url, hostname);

    if (target) {
      return NextResponse.redirect(target, 301);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
    '/engelska.html',
    '/nyinkommit.html',
    '/begagnade-maskiner1.html',
    '/index.html',
    '/index.html/:path*',
    '/engelska.html/:path*',
    '/begagnade-maskiner1.html/:path*',
    '/:locale/index.html/:path*',
    '/:locale/engelska.html/:path*',
    '/:locale/begagnade-maskiner1.html/:path*',
  ],
};

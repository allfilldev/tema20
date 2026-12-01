import { NextResponse, type NextRequest } from 'next/server'

/**
 * ID tanpa prefix (di-rewrite ke /id/...), /id/... di-redirect 308 ke versi tanpa prefix,
 * /en/... lewat apa adanya.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/id' || pathname.startsWith('/id/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url, 308)
  }

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = `/id${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Aset, route non-halaman, dan OG image (path internal /id/opengraph-image) dilewatkan.
  matcher: [
    '/((?!_next|images|brand|spesifikasi|favicon.ico|icon.svg|apple-icon.png|sitemap.xml|robots.txt|(?:id|en)/opengraph-image).*)',
  ],
}

import { NextResponse } from 'next/server'
import { verifyJWT } from './src/lib/jwt'

export async function middleware(req) {
  const url = new URL(req.url)
  if (url.pathname.startsWith('/app')) {
    const token = req.cookies.get('glowmatch_auth')?.value
    if (!token) return NextResponse.redirect(new URL('/', req.url))
    try {
      await verifyJWT(token)
      return NextResponse.next()
    } catch (e) {
      const res = NextResponse.redirect(new URL('/', req.url))
      res.cookies.delete('glowmatch_auth')
      return res
    }
  }
  return NextResponse.next()
}

export const config = { matcher: ['/app/:path*'] }

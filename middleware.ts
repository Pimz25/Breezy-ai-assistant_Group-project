import NextAuth from 'next-auth'
import authConfig from './auth.config'

// Uses the Edge-compatible config only. Protected API routes check the
// session themselves with `auth()` from `@/auth`.
export const { auth: middleware } = NextAuth(authConfig)

export const config = {
  matcher: ['/api/:path*'],
}

import GitHub from 'next-auth/providers/github'
import Google from 'next-auth/providers/google'
import type { NextAuthConfig } from 'next-auth'

// Edge-compatible base configuration shared by `auth.ts` and `middleware.ts`.
// Do not import database or Node.js-only modules (Firestore, bcryptjs) here:
// the middleware runs in the Edge Runtime.
export default {
  providers: [GitHub, Google],
  pages: {
    signIn: '/',
  },
} satisfies NextAuthConfig

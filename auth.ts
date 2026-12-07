import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import authConfig from './auth.config'
import {
  createUser,
  getUserByEmailAndPassword,
  getUserByEmailAndProvider,
} from './utils/users-data'

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    ...authConfig.providers,
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials) return null

        const { email, password } = credentials

        const user = await getUserByEmailAndPassword(email as string, password as string)

        if (!user) {
          return null
        }

        return user
      },
    }),
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    async signIn({ user, account }) {
      const { name, email } = user
      let existedUser: any
      try {
        if ((account?.provider === 'google' || account?.provider === 'github') && user) {
          const provider = account.provider
          existedUser = await getUserByEmailAndProvider(email as string, provider)

          if (!existedUser) {
            // Create the account directly instead of calling our own API over HTTP,
            // so sign-in works on any host (not only http://localhost:3000).
            await createUser({ name: name as string, email: email as string, provider })
            existedUser = await getUserByEmailAndProvider(email as string, provider)
            if (!existedUser) throw new Error('Failed to create external account user')
          }

          ;(user as any).customUser = existedUser
        } else {
          // Handle credentials provider
          existedUser = await getUserByEmailAndProvider(email as string, 'credentials')
          ;(user as any).customUser = existedUser
        }
      } catch (error) {
        console.error('SignIn error:', error)
        return false
      }
      return true
    },

    async jwt({ token, user }) {
      if (user && (user as any).customUser) {
        const customUser = (user as any).customUser
        return {
          ...token,
          id: customUser.id,
        }
      }
      return token
    },

    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
        },
      }
    },
  },
})

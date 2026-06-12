import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { createServerClient } from './supabase'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user }) {
      try {
        const supabase = createServerClient()
        await supabase.from('users').upsert(
          {
            email: user.email,
            name: user.name,
            image: user.image,
          },
          { onConflict: 'email' }
        )
      } catch (_) {
        // Non-blocking — user still signs in
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email ?? undefined
        try {
          const supabase = createServerClient()
          const { data } = await supabase
            .from('users')
            .select('id')
            .eq('email', user.email)
            .single()
          token.uid = data?.id
        } catch (_) {}
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.uid as string
        session.user.email = token.email as string
      }
      return session
    },
  },
  pages: { signIn: '/auth/signin' },
})

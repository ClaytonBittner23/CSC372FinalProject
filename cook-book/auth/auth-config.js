import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { upsertUser } from "@/model/usersModel";


//handlers for API requests, auth to  make sure they are signed in, and signInOut to let them do so
export const { handlers, auth, signIn, signOut } = NextAuth({
  //tells to use GitHub as the login provider, and the id and secret are in my env file
  trustHost: true,
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],

  callbacks: {
    //Checks to make sure you are logged in to a valid github account
    async signIn({ account, profile }) {
      if (account?.provider !== "github" || !profile?.id) {
        return false;
      }
      
      //Allows to save the users info into Neon
      await upsertUser({
        githubId: String(profile.id),
        email: profile.email,
        name: profile.name ?? profile.login,
        avatarUrl: profile.avatar_url,
      });

      return true;
    },
    //stors the JsonWebToken
    async jwt({ token, account }) {
      if (account?.provider === "github") {
        token.githubId = account.providerAccountId;
      }
      return token;
    },
    //adds the github id from the webtoken so it can be used in the application
    async session({ session, token }) {
      if (session.user && token.githubId) {
        session.user.githubId = token.githubId;
      }
      return session;
    },
  },
});

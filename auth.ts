import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "./lib/db";
import { accounts, users, sessions } from "./lib/db/schema"; 

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db, {
    usersTable: users,
    accountsTable: accounts,
    sessionsTable: sessions, 
  }),
  secret: process.env.AUTH_SECRET, 
  providers: [
    GitHub,
    Google
  ],
  debug: true, 
});
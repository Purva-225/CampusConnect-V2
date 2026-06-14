// ============================================================
// CampusConnect v2 — Clerk Middleware
// File location in project: src/middleware.ts
//
// Ye file decide karti hai kaunse pages login ke bina khul
// sakte hain (public) aur kaunse protected hain.
// ============================================================

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Public routes — bina login ke accessible
const isPublicRoute = createRouteMatcher([
  "/",                  // landing page
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/opportunities(.*)", // roadmap public rakha hai (SEO ke liye accha)
  "/api/webhooks(.*)",  // Clerk webhooks
]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect(); // baaki sab routes pe login required
  }
});

export const config = {
  matcher: [
    // Next.js internals aur static files skip karo
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // API routes pe hamesha chale
    "/(api|trpc)(.*)",
  ],
};
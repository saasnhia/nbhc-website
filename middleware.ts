import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

/* Passe 11, R3 (« Anonyme partout », décision du fondateur du 10/12/2026) : la
   page du guide est retirée pour de bon. Elle répond 410 (« parti »), en
   français comme en anglais, et non 404 : les moteurs l'oublient plus vite. */
const GUIDE = /^\/(?:(?:fr|en)\/)?guide\/?$/;
const PARTI = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>NBHC</title></head><body style="font-family:system-ui,sans-serif;margin:15vh auto;max-width:34em;padding:0 20px;color:#16171A;background:#FBFBFA"><p>Cette page n'existe plus. / This page no longer exists.</p><p><a href="/fr">NBHC, accueil</a> · <a href="/en">NBHC, home</a></p></body></html>`;

export default function middleware(req: NextRequest) {
  if (GUIDE.test(req.nextUrl.pathname)) {
    return new NextResponse(PARTI, { status: 410, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });
  }
  return intl(req);
}

export const config = {
  // Match all pathnames except for:
  // - /api, /_next, /_vercel
  // - static files (with extension)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};

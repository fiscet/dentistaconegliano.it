import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Blocca a monte le sonde automatiche (scanner di vulnerabilita') che
// cercano percorsi tipici di WordPress/PHP/pannelli di amministrazione.
// Questi path non esistono sul sito (Next.js/Sanity), quindi finiscono
// sulla route dinamica catch-all `[slug]`. Se la richiesta e' una POST
// con header `next-action` (chiamata a una Server Action) Next.js prova
// a risolvere l'action id PRIMA di renderizzare la pagina: un id
// inventato/vecchio genera un 500 ("Failed to find Server Action")
// invece di un pulito 404. Rispondendo qui, prima che Next.js elabori
// la richiesta, evitiamo sia il 500 sia una query Sanity inutile.
const SCAN_PATTERN =
  /(\.(php|phtml|asp|aspx|jsp|cgi)$|\/(wp-admin|wp-login|wp-includes|wp-content|wordpress|xmlrpc\.php|administrator|phpmyadmin|pma)(\/|$)|^\/\.(env|git|aws|ssh)(\/|$))/i;

export function proxy(request: NextRequest) {
  if (SCAN_PATTERN.test(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 404 });
  }
  return NextResponse.next();
}

export const proxyConfig = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};

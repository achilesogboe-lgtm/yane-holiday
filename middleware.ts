import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match only actual page routes, exclude _next/static, _next/image, favicon, api, and files with extensions
  matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"],
};

import { origin, routes } from "./routes.json";

export function sitemap() {
  return routes.map((route) => `<url><loc>${origin}${route}</loc></url>`).join("\n");
}

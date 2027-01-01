import { siteUrl } from "./site-url";
import { projects } from "../profile";
export default function sitemap() {
  return [
    "",
    "/about",
    "/projects",
    ...projects.map((x) => "/projects/" + x.slug),
  ].map((path) => ({
    url: siteUrl + path,
  }));
}

import Portfolio from "../portfolio";
import { projects } from "../../profile";
import { notFound } from "next/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const path = (await params).path || [];
  if (
    path.length > 2 ||
    (path.length === 1 && !["projects", "about"].includes(path[0])) ||
    (path.length === 2 &&
      (path[0] !== "projects" || !projects.some((p) => p.slug === path[1])))
  )
    notFound();
  return (
    <Portfolio
      path={path}
      username={process.env.GITHUB_USERNAME || "hanyoung454"}
    />
  );
}

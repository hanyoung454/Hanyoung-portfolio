import snapshot from "../../../snapshot.json";
import { profile } from "../../../profile";
const login = process.env.GITHUB_USERNAME || profile.username;
const token = process.env.GITHUB_TOKEN;
async function request(path: string, query?: string) {
  const response = await fetch("https://api.github.com/" + path, {
    headers: {
      ...(token ? { Authorization: "Bearer " + token } : {}),
      "User-Agent": "Hanyoung-Portfolio",
    },
    ...(query
      ? {
          method: "POST",
          body: JSON.stringify({ query, variables: { login } }),
        }
      : {}),
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw Error(String(response.status));
  return response.json();
}
export async function GET() {
  const base = "users/" + login;
  try {
    const user = await request(base);
    const repos = [];
    for (
      let page = 1;
      page <= Math.max(1, Math.ceil(user.public_repos / 100));
      page++
    ) {
      const rows = await request(
        base +
          "/repos" +
          (user.public_repos <= 30 ? "" : "?per_page=100&page=" + page),
      );
      for (const {
        name,
        language,
        description,
        stargazers_count,
        forks_count,
        pushed_at,
        html_url,
        private: hidden,
      } of rows)
        if (!hidden)
          repos.push({
            name,
            language,
            description,
            stargazers_count,
            forks_count,
            pushed_at,
            html_url,
          });
    }
    const events = await request(base + "/events/public").catch(() => []);
    const activity = events
      .filter((e: any) =>
        ["PushEvent", "PullRequestEvent", "CreateEvent"].includes(e.type),
      )
      .slice(0, 5)
      .map((e: any) => ({
        kind: e.type.replace("Event", ""),
        name: e.repo.name,
        date: e.created_at.slice(0, 10),
      }));
    const languages: Record<string, number> = {};
    await Promise.all(
      repos.slice(0, 35).map(async (repo) => {
        const bytes = await request(
          "repos/" + login + "/" + repo.name + "/languages",
        ).catch(() => ({}));
        for (const key of Object.keys(bytes))
          languages[key] = (languages[key] || 0) + bytes[key];
      }),
    );
    let days = [],
      pins: string[] = [];
    if (token) {
      const data = await request(
        "graphql",
        "query($login:String!){user(login:$login){pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{name isPrivate}}} contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}",
      ).catch(() => null);
      const owner = data?.data?.user;
      if (owner) {
        days = owner.contributionsCollection.contributionCalendar.weeks.flatMap(
          (w: any) =>
            w.contributionDays.map((d: any) => [d.date, d.contributionCount]),
        );
        pins = owner.pinnedItems.nodes
          .filter((x: any) => !x.isPrivate)
          .map((x: any) => x.name);
      }
    }
    if (!days.length) {
      const html = await fetch(
        "https://github.com/users/" + login + "/contributions",
        { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
      )
        .then((r) => r.text())
        .catch(() => "");
      days = Array.from(
        html.matchAll(
          /data-date="([0-9-]+)"[^>]*><\/td>\s*<tool-tip[^>]*>([0-9,]+|No) contribution/g,
        ),
        (m) => [m[1], Number(m[2].replaceAll(",", "")) || 0],
      ).sort();
    }
    return Response.json(
      {
        user: {
          login,
          avatar_url: user.avatar_url,
          bio: user.bio,
          name: user.name,
          followers: user.followers,
          following: user.following,
          public_repos: user.public_repos,
        },
        repos,
        languages,
        days,
        pins,
        activity,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
        },
      },
    );
  } catch {
    return Response.json(
      login === snapshot.user.login
        ? { ...snapshot, saved: true }
        : { error: true },
    );
  }
}

"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Copy,
  Check,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
  Globe,
  UserRound,
  Link2,
} from "lucide-react";
import { profile as p, projects, Project } from "../profile";
import snapshot from "../snapshot.json";
import { studies } from "./studies";
type Data = {
  activity?: { kind: string; name: string; date: string }[];
  repos: typeof snapshot.repos;
  user: typeof snapshot.user;
  days: [string, number][];
  languages?: Record<string, number>;
  saved?: boolean;
  pins?: string[];
};
const sections = [
  "Home",
  "About",
  "Projects",
  "Stack",
  "GitHub",
  "Contact",
  "Career",
];
const labels: Record<string, string> = {
  About: "About Me",
  Stack: "Tech Stack",
};
function Graphic({ item }: { item: Project }) {
  if (item.image) return <img src={item.image} alt="" />;
  return (
    <svg className="plot" viewBox="0 0 320 320" aria-hidden="true">
      {Array.from({ length: 15 }, (_, i) => (
        <path
          key={i}
          d={"M0 " + i * 22 + "h320 M" + i * 22 + " 0v320"}
          stroke="white"
          opacity=".2"
        />
      ))}
      <path
        stroke="white"
        strokeWidth="5"
        fill="none"
        d="M0 170h48l15 -80 30 150 28 -110 30 40h35l20 -110 30 190 30 -80h54"
      />
    </svg>
  );
}
export default function Portfolio({
  path,
  username,
}: {
  path: string[];
  username: string;
}) {
  const [lang, setLang] = useState(0),
    [dark, setDark] = useState(false),
    [menu, setMenu] = useState(false),
    [active, setActive] = useState("Home"),
    [copied, setCopied] = useState(false);
  const [data, setData] = useState<Data | undefined>(() =>
      username === snapshot.user.login
        ? {
            user: snapshot.user,
            repos: snapshot.repos,
            days: snapshot.days as [string, number][],
            saved: true,
          }
        : undefined,
    ),
    [failed, setFailed] = useState(false);
  const [query, setQuery] = useState(""),
    [tag, setTag] = useState(""),
    [sort, setSort] = useState(""),
    [limit, setLimit] = useState(8);
  const tr = (ko: string, en: string) => (lang ? en : ko);
  const github = "https://github.com/" + username;
  const home = !path.length,
    detail = projects.find((x) => x.slug === path[1]);
  const repos = data?.repos || [];
  const repo = (item: Project) => repos.find((x) => x.name === item.name);
  useEffect(() => {
    setDark(localStorage.theme === "dark");
    setLang(Number(localStorage.language === "en"));
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    let disposed = false;
    fetch("/api/github", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((d) => {
        if (disposed) return;
        if (
          d.user?.login === username &&
          Array.isArray(d.repos) &&
          Array.isArray(d.days)
        )
          setData(d);
        else setFailed(true);
      })
      .catch(() => {
        if (!disposed) setFailed(true);
      })
      .finally(() => window.clearTimeout(timeout));
    function update() {
      const root = document.documentElement;
      root.style.setProperty(
        "--progress",
        (100 * scrollY) / Math.max(1, root.scrollHeight - innerHeight) + "%",
      );
      const current = sections
        .filter(
          (s) =>
            (document.getElementById(s)?.getBoundingClientRect().top ??
              Infinity) < 180,
        )
        .pop();
      setActive(
        scrollY + innerHeight >= root.scrollHeight - 3
          ? home
            ? "Career"
            : "Contact"
          : current || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      controller.abort();
      window.removeEventListener("scroll", update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang ? "en" : "ko";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [lang, dark]);
  const all: Project[] = [
    ...projects,
    ...repos
      .filter((r) => !projects.some((x) => x.name === r.name))
      .map((r) => ({
        name: r.name,
        slug: "",
        image: "",
        title: [r.name, r.name],
        description: [r.description || "", r.description || ""],
        category: r.language || "GitHub",
        tags: [],
      })),
  ];
  const tags = (item: Project) =>
    Array.from(
      new Set(
        [item.category, ...item.tags, repo(item)?.language].filter(
          Boolean,
        ) as string[],
      ),
    );
  const filtered = all.filter(
    (x) =>
      (!tag || tags(x).includes(tag)) &&
      [x.name, ...x.title, ...x.description, ...tags(x)]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  if (sort)
    filtered.sort((a, b) =>
      sort === "stars"
        ? (repo(b)?.stargazers_count || 0) - (repo(a)?.stargazers_count || 0)
        : (repo(b)?.pushed_at || "").localeCompare(repo(a)?.pushed_at || ""),
    );
  const [opened, setOpened] = useState<Project | undefined>(detail);
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (opened) {
      modal.current?.showModal();
      modal.current?.scrollTo(0, 0);
    }
  }, [opened]);
  function url(x: Project) {
    return x.repository || repo(x)?.html_url || github + "/" + x.name;
  }
  function content(x: Project) {
    const study = studies[x.slug];
    return (
      <>
        <div className="dialogHead">
          <h3 id="project-title">{x.title[lang]}</h3>
          <button
            aria-label={tr("닫기", "Close")}
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="report">
          <h4>{tr("프로젝트 소개", "Overview")}</h4>
          <p>{study?.intro[lang] || x.description[lang]}</p>
          <h4>{tr("사용 기술", "Technologies")}</h4>
          <div className="chips">
            {(study?.tools || tags(x)).map((t) => (
              <b key={t}>{t}</b>
            ))}
          </div>
          {study && (
            <>
              <h4>{tr("진행 과정", "Process")}</h4>
              <ol>
                {study.steps.map((step) => (
                  <li key={step[0]}>{step[lang]}</li>
                ))}
              </ol>
              <h4>{tr("결과", "Results")}</h4>
              <p>{study.result[lang]}</p>
              <figure>
                <figcaption>{study.caption[lang]}</figcaption>
                {study.image ? (
                  <img src={study.image} alt={study.caption[lang]} />
                ) : (
                  study.bars?.map((row) => (
                    <div className="measure" key={row[0]}>
                      {row[lang]}
                      <div>
                        <i style={{ width: row[2] + "%" }} />
                      </div>
                      {row[2]}%
                    </div>
                  ))
                )}
              </figure>
            </>
          )}
          {x.demo && (
            <a
              className="demoLink"
              href={x.demo}
              target="_blank"
              rel="noreferrer"
            >
              {tr("사이트 열기", "Visit site")}
              <ArrowUpRight />
            </a>
          )}
          <a
            href={x.slug === "ess" ? url(x) : url(x) + "#readme"}
            target="_blank"
            rel="noreferrer"
          >
            <Github />
            GitHub README
            <ArrowUpRight />
          </a>
        </div>
      </>
    );
  }
  function cards(items: Project[]) {
    return (
      <div className="cards">
        {items.map((x) => {
          return (
            <article key={x.name} data-project={x.slug}>
              <div className="cover">
                <button aria-haspopup="dialog" onClick={() => setOpened(x)}>
                  <Graphic item={x} />
                  <strong>{x.title[lang]}</strong>
                </button>
                <a
                  className="source"
                  href={url(x)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} />
                  GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    );
  }
  const days = data?.days || [];
  const languages = Object.entries(data?.languages || {}).sort(
    (a, b) => b[1] - a[1],
  );
  const bytes = languages.reduce((sum, x) => sum + x[1], 0);
  const resume = p.resume && (
    <a className="btn" href={p.resume} download>
      {tr("이력서", "Résumé")} ↓
    </a>
  );
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="brand" href="/">
            <Image
              src="/brand-210.png"
              alt={tr("이한영 홈", "Hanyoung Lee home")}
              width={401}
              height={241}
              unoptimized
            />
          </a>
          <nav className={menu ? "open" : ""}>
            {sections.map((s) => (
              <a
                key={s}
                className={
                  (home ? active === s : path[0] === s.toLowerCase())
                    ? "active"
                    : ""
                }
                href={"/#" + s}
                onClick={() => setMenu(false)}
              >
                {labels[s] || s}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              aria-label="Language"
              onClick={() => {
                localStorage.language = lang ? "ko" : "en";
                setLang(1 - lang);
              }}
            >
              <Globe size={17} />
              {lang ? "EN" : "KO"}
            </button>
            <button
              aria-label={tr("테마 변경", "Toggle theme")}
              onClick={() => {
                localStorage.theme = dark ? "light" : "dark";
                setDark(!dark);
              }}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="mobile"
              aria-label="Menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <dialog
          ref={modal}
          aria-labelledby="project-title"
          onClose={() => setOpened(undefined)}
        >
          {opened && content(opened)}
        </dialog>
        {home && (
          <section id="Home">
            <div className="intro">
              <h1>
                {p.english
                  .toLowerCase()
                  .replace(/\b[a-z]/g, (c) => c.toUpperCase())}
                <span>.</span>
              </h1>
              <p>{p.intro[lang]}</p>
              <div className="buttons">
                <a className="btn primary" href="#About">
                  {tr("살펴보기", "Explore")}
                  <ArrowDown />
                </a>
                <a className="btn" href={github}>
                  <Github />
                  GitHub
                  <ArrowUpRight size={15} />
                </a>
                {resume}
              </div>
            </div>
          </section>
        )}
        {(home || path[0] === "about") && (
          <section id="About">
            <h2>About Me</h2>
            <div className="profile">
              <div className="portrait">
                {p.photo ? (
                  <img src={p.photo} alt={p.name} />
                ) : (
                  <UserRound strokeWidth={1.1} />
                )}
              </div>
              <p className="profileBio">{p.bio[lang]}</p>
              <div className="identity">
                <div>{tr("세종대학교", "Sejong University")}</div>
                <h3>{lang ? p.english : p.name}</h3>
                <div className="personal">
                  <time dateTime="2002-02-10">{p.birthday}</time>
                  <div>{p.location[lang]}</div>
                </div>
              </div>
              <div className="facts">
                <a href={github}>
                  <Link2 aria-hidden="true" strokeWidth={3} />
                  GitHub
                </a>
                <a href={p.linkedin}>
                  <Link2 aria-hidden="true" strokeWidth={3} />
                  LinkedIn
                </a>
                <a href={"tel:" + p.phone}>
                  <strong>Tel.</strong> {p.phone}
                </a>
                <a href={"mailto:" + p.email}>
                  <strong>Mail.</strong> {p.email}
                </a>
              </div>
            </div>
          </section>
        )}
        {(home || path[0] === "projects") && (
          <section id="Projects">
            <div className="row">
              <h2>Projects</h2>
              {home && (
                <a href="/projects">
                  {tr("전체 보기", "View all")}
                  <ArrowRight />
                </a>
              )}
            </div>
            {!home && !detail && (
              <div className="buttons filters">
                <input
                  aria-label="Search"
                  placeholder={tr("프로젝트 검색", "Search projects")}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select
                  aria-label="Filter"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                >
                  <option value="">
                    {tr("전체 분야 및 기술", "All topics")}
                  </option>
                  {Array.from(new Set(all.flatMap(tags))).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <select
                  aria-label="Sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="">{tr("추천순", "Featured")}</option>
                  <option value="latest">{tr("최신순", "Latest")}</option>
                  <option value="stars">Stars</option>
                </select>
              </div>
            )}
            {cards(
              detail ? [detail] : home ? projects : filtered.slice(0, limit),
            )}
            {!home && !detail && !filtered.length && (
              <p>{tr("검색 결과가 없습니다.", "No results.")}</p>
            )}
            {!home && !detail && filtered.length > limit && (
              <button className="btn" onClick={() => setLimit(limit + 8)}>
                + More
              </button>
            )}
          </section>
        )}
        {(home || path[0] === "about") && (
          <section id="Stack">
            <h2>Tech Stack</h2>
            <div className="stackNote">
              {Object.entries(p.skills).map(([k, v]) => (
                <div className="skill" key={k}>
                  <small>{k}</small>
                  <div className="skillTags">
                    {v.map((t) => (
                      <b key={t}>{t}</b>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        {home && (
          <section id="GitHub">
            <div className="row">
              <h2>GitHub Activity</h2>
              <a href={github}>
                @{username}
                <ArrowUpRight />
              </a>
            </div>
            {!data ? (
              <p className={failed ? "" : "loading"}>
                {failed
                  ? tr("GitHub 연결 실패", "GitHub unavailable")
                  : "Loading…"}
              </p>
            ) : (
              <>
                {data.saved && (
                  <small>{tr("저장된 공개 데이터", "Saved public data")}</small>
                )}
                <div className="buttons">
                  <img className="avatar" src={data.user.avatar_url} alt="" />
                  {data.user.name || username} · {data.user.followers} followers
                  · {data.user.following} following
                </div>
                <p>{data.user.bio}</p>
                <div className="stats">
                  {Object.entries({
                    Repositories: data.user.public_repos,
                    Stars: repos.reduce((n, x) => n + x.stargazers_count, 0),
                    Forks: repos.reduce((n, x) => n + x.forks_count, 0),
                    Contributions: days.length
                      ? days.reduce((n, x) => n + x[1], 0)
                      : "–",
                  }).map(([k, v]) => (
                    <div key={k}>
                      {k}
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
                <div className="columns">
                  <div>
                    <h3>Recent updates</h3>
                    {data.activity?.map((e, i) => (
                      <a
                        className="update"
                        key={i}
                        href={"https://github.com/" + e.name}
                      >
                        {e.kind} · {e.name}
                        <small>{e.date}</small>
                      </a>
                    ))}
                    {[...repos]
                      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
                      .slice(0, 5)
                      .map((r) => (
                        <a className="update" key={r.name} href={r.html_url}>
                          {r.name}
                          <small>{r.pushed_at.slice(0, 10)}</small>
                        </a>
                      ))}
                  </div>
                  <div>
                    {!!languages.length && <h3>Languages</h3>}
                    {languages.slice(0, 6).map(([k, v]) => (
                      <div key={k}>
                        {k} · {((100 * v) / bytes).toFixed(1)}%
                        <progress value={v} max={bytes} />
                      </div>
                    ))}
                    {data.pins?.map((name) => (
                      <p key={name}>
                        <a href={github + "/" + name}>📌 {name}</a>
                      </p>
                    ))}
                  </div>
                </div>
              </>
            )}
          </section>
        )}
        <section id="Contact">
          <h2>Contact</h2>
          <div className="buttons">
            <a href={"mailto:" + p.email}>
              <Mail />
              {p.email}
            </a>
            <button
              aria-label="Copy email"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(p.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                } catch {
                  prompt("Email", p.email);
                }
              }}
            >
              {copied ? <Check /> : <Copy />}
            </button>
            <a href={github}>
              <Github />
              GitHub
            </a>
            <a href={p.linkedin}>
              <Linkedin />
              LinkedIn
            </a>
            {p.blog && <a href={p.blog}>Blog</a>}
            {resume}
          </div>
        </section>
        {home && (
          <section id="Career">
            <h2>Career</h2>
          </section>
        )}
        <footer className="row">
          © {new Date().getFullYear()} Hanyoung Lee
          <a href="#" aria-label="Top">
            <ArrowUp />
          </a>
        </footer>
      </main>
    </>
  );
}

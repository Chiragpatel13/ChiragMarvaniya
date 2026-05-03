import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Star, GitFork, Calendar, Code2 } from "lucide-react";

export const metadata = {
  title: "All Projects — Chirag Marvaniya",
  description: "A complete archive of all projects and repositories by Chirag Marvaniya.",
};

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  Solidity: "#AA6746",
  Shell: "#89e051",
};

async function getRepos() {
  try {
    // Add timestamp to bust cache when refresh=true
    const bustCache = "?timestamp=" + Date.now();
    const res = await fetch(
      "https://api.github.com/users/Chiragpatel13/repos?sort=updated&per_page=100" + bustCache,
      { next: { revalidate: 300 } } // revalidate every 5 minutes
    );
    if (!res.ok) throw new Error("GitHub API failed");
    const all = await res.json();
    // Filter out forks, the profile readme repo, and empty/test repos
    return all.filter(
      (r) =>
        !r.fork &&
        r.name !== "Chiragpatel13" &&
        r.name !== "skills-introduction-to-github" &&
        r.name !== "git-hindi"
    );
  } catch {
    return [];
  }
}

export default async function ArchivePage() {
  const repos = await getRepos();

  // Group by year
  const byYear = repos.reduce((acc, repo) => {
    const year = new Date(repo.created_at).getFullYear();
    if (!acc[year]) acc[year] = [];
    acc[year].push(repo);
    return acc;
  }, {});
  const years = Object.keys(byYear).sort((a, b) => b - a);

  return (
    <main className="min-h-screen bg-[#050d18] text-white font-syne selection:bg-[#7b2fff]/30">
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#7b2fff]/10 rounded-full blur-[150px]" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#00d4ff]/8 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">

        {/* Back Button */}
        <div className="flex items-center justify-between mb-16">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm tracking-widest uppercase font-bold transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>
          <form action="/archive" method="GET" className="flex items-center gap-2">
            <input type="hidden" name="refresh" value="true" />
            <button
              type="submit"
              className="inline-flex items-center gap-2 text-white/30 hover:text-white text-sm tracking-widest uppercase font-bold transition-colors group"
            >
              <Code2 className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              Refresh Data
            </button>
          </form>
        </div>

        {/* Header */}
        <div className="mb-20">
          <p className="text-xs tracking-[0.3em] text-[#7b2fff] uppercase font-bold mb-4 font-mono">
            github.com/Chiragpatel13
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] mb-6">
            All{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7b2fff] via-[#00d4ff] to-[#00ff88]">
              Projects
            </span>
          </h1>
          <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
            A complete archive of {repos.length} original repositories — from professional products to experiments and open-source contributions.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { label: "Repositories", value: repos.length },
              { label: "Languages", value: [...new Set(repos.map((r) => r.language).filter(Boolean))].length },
              { label: "Years Active", value: years.length },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">{stat.value}</span>
                <span className="text-white/40 text-xs tracking-widest uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden md:grid grid-cols-[80px_2fr_3fr_1fr_120px] gap-4 px-8 pb-4 text-white/30 text-[10px] tracking-[0.2em] uppercase font-bold font-mono">
          <span>Year</span>
          <span>Project</span>
          <span>Description</span>
          <span>Language</span>
          <span className="text-right">Links</span>
        </div>

        {/* Repo List — grouped by year */}
        <Suspense fallback={<div className="text-white/30 py-8 text-center animate-pulse">Loading archive data…</div>}>
          <div className="flex flex-col gap-4">
            {years.map((year) => (
              <div key={year} className="flex flex-col gap-4">
                {byYear[year].map((repo, idx) => (
                  <RepoRow key={repo.id} repo={repo} year={idx === 0 ? year : null} />
                ))}
              </div>
            ))}
          </div>
        </Suspense>

        {/* Footer link */}
        <div className="mt-24 pt-8 border-t border-white/10 flex items-center justify-between">
          <p className="text-white/30 text-sm">
            Data fetched live from GitHub API · Updates every hour
          </p>
          <a
            href="https://github.com/Chiragpatel13"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
          >
            <Github className="w-4 h-4" />
            View on GitHub
          </a>
        </div>
      </div>
    </main>
  );
}

function RepoRow({ repo, year }) {
  const langColor = LANG_COLORS[repo.language] || "#888";
  const createdYear = new Date(repo.created_at).getFullYear();

  return (
    <div className="group relative flex flex-col md:grid md:grid-cols-[80px_2fr_3fr_1fr_120px] gap-3 md:gap-4 px-6 md:px-8 py-6 bg-white/[0.015] hover:bg-white/[0.04] border border-white/[0.05] hover:border-white/[0.15] hover:shadow-[0_8px_30px_rgba(123,47,255,0.12)] transition-all duration-500 rounded-2xl md:rounded-[2rem] overflow-hidden cursor-default md:hover:scale-[1.01] transform-origin-center">
      
      {/* Background Hover Glow Sweep */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
           style={{ background: 'linear-gradient(90deg, rgba(123,47,255,0.05) 0%, rgba(0,212,255,0.05) 50%, rgba(0,255,136,0.05) 100%)' }} 
      />

      {/* Desktop Year */}
      <div className="hidden md:block text-white/20 group-hover:text-white/50 transition-colors text-sm font-mono font-bold tracking-widest self-center z-10">
        {year ?? ""}
      </div>

      {/* Header: Name + Mobile Year */}
      <div className="flex justify-between items-start md:block self-center z-10">
        <div>
          <p className="font-bold text-white/90 group-hover:text-[#00d4ff] transition-colors text-lg md:text-xl font-syne tracking-tight capitalize drop-shadow-sm">
            {repo.name.replace(/-/g, " ").replace(/_/g, " ")}
          </p>
          {(repo.stargazers_count > 0 || repo.forks_count > 0) && (
            <div className="flex items-center gap-4 mt-2">
              {repo.stargazers_count > 0 && (
                <span className="flex items-center gap-1.5 text-white/40 group-hover:text-yellow-400/80 transition-colors text-[11px] font-mono">
                  <Star className="w-3.5 h-3.5" /> {repo.stargazers_count}
                </span>
              )}
              {repo.forks_count > 0 && (
                <span className="flex items-center gap-1.5 text-white/40 group-hover:text-white/70 transition-colors text-[11px] font-mono">
                  <GitFork className="w-3.5 h-3.5" /> {repo.forks_count}
                </span>
              )}
            </div>
          )}
        </div>
        
        {/* Mobile Year Badge */}
        {year && (
          <div className="md:hidden text-[#7b2fff] text-[10px] font-mono font-bold tracking-widest px-3 py-1.5 rounded-full bg-[#7b2fff]/10 border border-[#7b2fff]/30 shadow-[0_0_10px_rgba(123,47,255,0.2)]">
            {year}
          </div>
        )}
      </div>

      {/* Description */}
      <div className="self-center mt-2 md:mt-0 z-10">
        <p className="text-white/40 group-hover:text-white/60 transition-colors text-sm md:text-[15px] leading-relaxed line-clamp-2 md:pr-6 font-light">
          {repo.description || (
            <span className="text-white/20 italic">No description provided</span>
          )}
        </p>
        {repo.topics?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {repo.topics.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-[9px] md:text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#7b2fff]/10 text-[#c084fc] border border-[#7b2fff]/20 group-hover:border-[#7b2fff]/40 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Footer for Mobile: Language + Links */}
      <div className="flex items-center justify-between md:contents mt-5 md:mt-0 pt-4 md:pt-0 border-t border-white/5 md:border-t-0 z-10">
        
        {/* Language */}
        <div className="self-center">
          {repo.language ? (
            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/5 w-fit border border-white/5 group-hover:border-white/10 transition-colors">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0 shadow-[0_0_8px_currentColor]"
                style={{ backgroundColor: langColor, color: langColor }}
              />
              <span className="text-white/60 group-hover:text-white/80 transition-colors text-[11px] md:text-xs font-mono font-medium">{repo.language}</span>
            </div>
          ) : (
            <span className="text-white/20 text-xs px-2">—</span>
          )}
        </div>

        {/* Links */}
        <div className="self-center flex items-center justify-end gap-3 md:gap-4">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 md:p-3 rounded-full bg-white/5 border border-white/5 hover:border-white/30 hover:bg-white/10 text-white/50 hover:text-white transition-all hover:scale-110"
            title="View Source on GitHub"
          >
            <Github className="w-4 h-4 md:w-5 md:h-5" />
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 md:p-3 rounded-full bg-white/5 border border-white/5 hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/10 text-white/50 hover:text-[#00d4ff] transition-all hover:scale-110 shadow-[0_0_0_rgba(0,212,255,0)] hover:shadow-[0_0_15px_rgba(0,212,255,0.4)]"
              title="View Live Demo"
            >
              <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
            </a>
          )}
        </div>

      </div>
    </div>
  );
}


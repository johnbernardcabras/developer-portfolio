import { useState, useEffect } from "react";
import { GitBranch, Star, ExternalLink, Globe } from "lucide-react";
import { PROFILE, FALLBACK_REPOS } from "../data/portfolioData";

const LIVE_LINKS = {
    "mimic-react": "https://johnbernardcabras.github.io/Mimic-React/",
};

export default function GithubRepos() {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLive, setIsLive] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function fetchRepos() {
            try {
                setLoading(true);
                const response = await fetch(
                    `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100`
                );
                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                const data = await response.json();
                const targetOrder = ["mimic-react", "developer-portfolio"];

                const matched = targetOrder
                    .map((targetName) =>
                        data.find((repo) => repo.name.toLowerCase() === targetName)
                    )
                    .filter(Boolean)
                    .map((repo) => ({
                        ...repo,
                        homepage: LIVE_LINKS[repo.name.toLowerCase()] || repo.homepage || "",
                    }));

                if (isMounted) {
                    setRepos(matched.length > 0 ? matched : FALLBACK_REPOS);
                    setIsLive(matched.length > 0);
                }
            } catch {
                if (isMounted) {
                    setRepos(FALLBACK_REPOS);
                    setIsLive(false);
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchRepos();
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section
            id="github"
            className="py-20 border-b border-neutral-200 dark:border-neutral-800"
        >
            <div className="flex items-center justify-between gap-4 mb-2">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    04 / Open Source
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400">
          <span
              className={`w-1.5 h-1.5 rounded-full ${
                  isLive ? "bg-emerald-500" : "bg-neutral-400"
              }`}
          />
                    {loading ? "Syncing..." : isLive ? "Live GitHub API" : "Repository Snapshot"}
        </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">
                Featured Repositories
            </h2>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[1, 2].map((n) => (
                        <div
                            key={n}
                            className="h-40 rounded-lg border border-neutral-200 dark:border-neutral-800 p-5 animate-pulse bg-neutral-50 dark:bg-neutral-900"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {repos.map((repo) => (
                        <div
                            key={repo.id}
                            className="flex flex-col justify-between rounded-lg border border-neutral-200 dark:border-neutral-800 p-5 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <a
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 font-mono text-sm font-semibold hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                    >
                                        <GitBranch className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                        {repo.name}
                                    </a>
                                    <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-500">
                    <Star className="w-3 h-3" />
                                        {repo.stargazers_count}
                  </span>
                                </div>

                                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                                    {repo.description || "Public repository on GitHub."}
                                </p>
                            </div>

                            <div className="flex items-center justify-between gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-800 font-mono text-xs">
                                <span className="text-neutral-500">{repo.language || "JavaScript"}</span>

                                <div className="flex items-center gap-3">
                                    <a
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 text-neutral-700 dark:text-neutral-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                    >
                                        <span>Repo</span>
                                        <ExternalLink className="w-3 h-3" />
                                    </a>

                                    {repo.homepage && (
                                        <a
                                            href={repo.homepage}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline"
                                        >
                                            <Globe className="w-3 h-3" />
                                            <span>Live Site</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

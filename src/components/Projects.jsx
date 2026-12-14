import { useState, useMemo, useRef } from "react";
import { Search, ArrowUpRight, X } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

const CATEGORIES = ["All", "Web Apps", "Cloud", "Hardware"];

function ProjectCard({ project, onSelect }) {
    const { title, category, summary, tags } = project;
    return (
        <article
            onClick={() => onSelect(project)}
            className="group cursor-pointer rounded-lg border border-neutral-200 dark:border-neutral-800 p-6 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
        >
            <div className="flex items-center justify-between gap-4 mb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {category}
        </span>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
            </div>

            <h3 className="text-lg font-semibold text-neutral-950 dark:text-white mb-2">{title}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                {summary}
            </p>

            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300"
                    >
            {tag}
          </span>
                ))}
            </div>
        </article>
    );
}

export default function Projects({ selectedCategory, onCategoryChange }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeProject, setActiveProject] = useState(null);
    const searchInputRef = useRef(null);

    const filteredProjects = useMemo(() => {
        return PROJECTS.filter((project) => {
            const matchesCategory =
                selectedCategory === "All" || project.category === selectedCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !q ||
                project.title.toLowerCase().includes(q) ||
                project.summary.toLowerCase().includes(q) ||
                project.tags.some((t) => t.toLowerCase().includes(q));
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <section id="projects" className="py-20 border-b border-neutral-200 dark:border-neutral-800">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                02 / Selected Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">Projects</h2>

            {/* Filter Tabs + Search Input */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => onCategoryChange(cat)}
                            className={`px-3 py-1.5 text-xs font-mono rounded border transition-colors ${
                                selectedCategory === cat
                                    ? "bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500 dark:text-neutral-950 dark:border-emerald-500 font-medium"
                                    : "border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-emerald-600 dark:hover:border-emerald-400"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="relative w-full sm:w-56">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter projects..."
                        aria-label="Search projects"
                        className="w-full pl-8 pr-3 py-1.5 text-xs font-mono rounded bg-transparent border border-neutral-300 dark:border-neutral-700 focus:border-emerald-600 dark:focus:border-emerald-400 outline-none"
                    />
                </div>
            </div>

            {/* Project List */}
            {filteredProjects.length === 0 ? (
                <div className="rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 p-8 text-center font-mono text-xs text-neutral-500">
                    No projects matched your current filter.
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} onSelect={setActiveProject} />
                    ))}
                </div>
            )}

            {/* Case-Study Details Modal */}
            {activeProject && (
                <div
                    onClick={() => setActiveProject(null)}
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-lg rounded-lg bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 p-6 sm:p-8 shadow-2xl"
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                                <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400 uppercase">
                                    {activeProject.category}
                                </p>
                                <h3 className="text-xl font-bold mt-1">{activeProject.title}</h3>
                            </div>
                            <button
                                onClick={() => setActiveProject(null)}
                                aria-label="Close modal"
                                className="p-1.5 rounded border border-neutral-300 dark:border-neutral-700 hover:border-emerald-600 dark:hover:border-emerald-400"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4 text-sm text-neutral-700 dark:text-neutral-300">
                            <div>
                                <h4 className="font-mono text-xs uppercase text-neutral-500 mb-1">Overview</h4>
                                <p className="leading-relaxed">{activeProject.summary}</p>
                            </div>
                            <div>
                                <h4 className="font-mono text-xs uppercase text-neutral-500 mb-1">
                                    System & Implementation
                                </h4>
                                <p className="leading-relaxed">{activeProject.architecture}</p>
                            </div>
                        </div>

                        {(activeProject.repoUrl || activeProject.liveUrl) && (
                            <div className="flex flex-wrap gap-3 mt-6">
                                {activeProject.repoUrl && (
                                    <a
                                        href={activeProject.repoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-4 py-2 text-xs font-mono font-medium rounded bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950"
                                    >
                                        Source Repository
                                    </a>
                                )}
                                {activeProject.liveUrl && (
                                    <a
                                        href={activeProject.liveUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-4 py-2 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 hover:border-emerald-600 dark:hover:border-emerald-400"
                                    >
                                        Live Preview
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}

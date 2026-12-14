import { useState, useEffect, useRef, useMemo } from "react";
import { Search, X } from "lucide-react";

const PROJECT_CATEGORIES = ["All", "Web Apps", "Cloud", "Hardware"];

const COMMAND_ACTIONS = [
    { id: "nav-hero", prefix: "Jump to", label: "Home", group: "Navigation", keywords: "top terminal cli", type: "scroll", target: "hero" },
    { id: "nav-about", prefix: "Jump to", label: "About & Skills", group: "Navigation", keywords: "stack background tech", type: "scroll", target: "about" },
    { id: "nav-projects", prefix: "Jump to", label: "Projects", group: "Navigation", keywords: "work portfolio apps", type: "scroll", target: "projects" },
    { id: "nav-certs", prefix: "Jump to", label: "Certifications", group: "Navigation", keywords: "credentials linkedin", type: "scroll", target: "certifications" },
    { id: "nav-github", prefix: "Jump to", label: "GitHub Repositories", group: "Navigation", keywords: "repos code source", type: "scroll", target: "github" },
    { id: "nav-contact", prefix: "Jump to", label: "Contact", group: "Navigation", keywords: "email linkedin message", type: "scroll", target: "contact" },
    { id: "filter-projects", prefix: "Filter", label: "Projects", group: "← → / A D", keywords: "filter all web apps cloud rpa hardware", type: "filter-bar" },
    { id: "toggle-theme", prefix: "Toggle", label: "Light / Dark Theme", group: "System", keywords: "mode color appearance", type: "theme" },
];

export default function CommandPalette({ isOpen, onClose, onSelectCategory, onToggleTheme }) {
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [filterIndex, setFilterIndex] = useState(0);
    const inputRef = useRef(null);

    const filteredActions = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return COMMAND_ACTIONS;
        return COMMAND_ACTIONS.filter(
            (action) =>
                action.label.toLowerCase().includes(q) ||
                action.prefix.toLowerCase().includes(q) ||
                action.group.toLowerCase().includes(q) ||
                action.keywords.toLowerCase().includes(q)
        );
    }, [query]);

    useEffect(() => {
        if (isOpen) {
            setQuery("");
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 10);
        }
    }, [isOpen]);

    useEffect(() => {
        setSelectedIndex(0);
        const q = query.trim().toLowerCase();
        if (!q) return;
        const matchedCatIdx = PROJECT_CATEGORIES.findIndex((cat) =>
            cat.toLowerCase().includes(q)
        );
        if (matchedCatIdx !== -1) {
            setFilterIndex(matchedCatIdx);
        }
    }, [query]);

    const executeAction = (action) => {
        if (!action) return;
        if (action.type === "scroll") {
            document.getElementById(action.target)?.scrollIntoView({ behavior: "smooth" });
        } else if (action.type === "filter-bar") {
            onSelectCategory(PROJECT_CATEGORIES[filterIndex]);
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        } else if (action.type === "theme") {
            onToggleTheme();
        }
        onClose();
    };

    const handleKeyDown = (e) => {
        const count = filteredActions.length;

        if (e.key === "Escape") {
            e.preventDefault();
            onClose();
            return;
        }

        if (count === 0) return;

        const currentAction = filteredActions[selectedIndex];
        const isFilterRow = currentAction?.type === "filter-bar";

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((prev) => (prev + 1) % count);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((prev) => (prev - 1 + count) % count);
        } else if (query === "" && (e.key === "s" || e.key === "S")) {
            e.preventDefault();
            setSelectedIndex((prev) => (prev + 1) % count);
        } else if (query === "" && (e.key === "w" || e.key === "W")) {
            e.preventDefault();
            setSelectedIndex((prev) => (prev - 1 + count) % count);
        } else if (isFilterRow && e.key === "ArrowRight") {
            e.preventDefault();
            setFilterIndex((prev) => (prev + 1) % PROJECT_CATEGORIES.length);
        } else if (isFilterRow && e.key === "ArrowLeft") {
            e.preventDefault();
            setFilterIndex((prev) => (prev - 1 + PROJECT_CATEGORIES.length) % PROJECT_CATEGORIES.length);
        } else if (isFilterRow && query === "" && (e.key === "d" || e.key === "D")) {
            e.preventDefault();
            setFilterIndex((prev) => (prev + 1) % PROJECT_CATEGORIES.length);
        } else if (isFilterRow && query === "" && (e.key === "a" || e.key === "A")) {
            e.preventDefault();
            setFilterIndex((prev) => (prev - 1 + PROJECT_CATEGORIES.length) % PROJECT_CATEGORIES.length);
        } else if (e.key === "Enter") {
            e.preventDefault();
            executeAction(currentAction);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                onKeyDown={handleKeyDown}
                className="w-full max-w-xl rounded-lg overflow-hidden bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 shadow-2xl"
            >
                {/* Top Instant-Search Header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
                    <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Type to jump or filter..."
                        aria-label="Search commands"
                        className="w-full bg-transparent font-mono text-xs sm:text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 outline-none"
                    />
                    <button
                        onClick={onClose}
                        aria-label="Close palette"
                        className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Full-Height Action List (No Scrollbar) */}
                <div className="py-1.5">
                    {filteredActions.length === 0 ? (
                        <div className="px-4 py-6 text-center font-mono text-xs text-neutral-500">
                            No matching commands for &quot;{query}&quot;
                        </div>
                    ) : (
                        filteredActions.map((action, idx) => {
                            const active = idx === selectedIndex;

                            if (action.type === "filter-bar") {
                                return (
                                    <div
                                        key={action.id}
                                        onMouseEnter={() => setSelectedIndex(idx)}
                                        onClick={() => executeAction(action)}
                                        className={`w-full flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 cursor-pointer font-mono text-xs transition-colors ${
                                            active
                                                ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950"
                                                : "text-neutral-700 dark:text-neutral-300"
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-center gap-1.5">
                      <span className={active ? "opacity-80" : "text-neutral-400 dark:text-neutral-500"}>
                        Filter:
                      </span>
                                            {PROJECT_CATEGORIES.map((cat, cIdx) => {
                                                const isCatSelected = cIdx === filterIndex;
                                                return (
                                                    <button
                                                        key={cat}
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setFilterIndex(cIdx);
                                                            onSelectCategory(cat);
                                                            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                                                            onClose();
                                                        }}
                                                        className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                                                            isCatSelected
                                                                ? active
                                                                    ? "bg-neutral-950 text-white dark:bg-neutral-950 dark:text-emerald-400 font-semibold"
                                                                    : "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950 font-semibold"
                                                                : active
                                                                    ? "opacity-75 hover:opacity-100"
                                                                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                                                        }`}
                                                    >
                                                        {cat}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        <span className="text-[10px] opacity-75">Project Filter</span>
                                    </div>
                                );
                            }

                            return (
                                <button
                                    key={action.id}
                                    onMouseEnter={() => setSelectedIndex(idx)}
                                    onClick={() => executeAction(action)}
                                    className={`w-full flex items-center justify-between px-4 py-2.5 text-left font-mono text-xs transition-colors ${
                                        active
                                            ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950"
                                            : "text-neutral-700 dark:text-neutral-300"
                                    }`}
                                >
                  <span>
                    <span className={active ? "opacity-80 mr-1.5" : "text-neutral-400 dark:text-neutral-500 mr-1.5"}>
                      {action.prefix}
                    </span>
                    <strong className="font-semibold tracking-tight">{action.label}</strong>
                  </span>
                                    <span className="text-[10px] opacity-75">{action.group}</span>
                                </button>
                            );
                        })
                    )}
                </div>

                {/* Clean Keycap Legend Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
                    <div className="flex flex-wrap items-center gap-3">
            <span>
              <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">↑↓</kbd>{" "}
                <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">W</kbd>
              <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 ml-0.5">S</kbd>{" "}
                Move
            </span>
                        <span>
              <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">←→</kbd>{" "}
                            <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">A</kbd>
              <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 ml-0.5">D</kbd>{" "}
                            Filter
            </span>
                        <span>
              <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">Enter</kbd>{" "}
                            Select
            </span>
                    </div>
                    <span>
            <kbd className="px-1 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">Esc</kbd>{" "}
                        Close
          </span>
                </div>
            </div>
        </div>
    );
}

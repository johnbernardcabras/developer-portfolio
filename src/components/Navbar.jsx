import { Home, User, FolderGit2, Award, GitBranch, Mail, Sun, Moon, Command } from "lucide-react";

const NAV_ITEMS = [
    { id: "hero", label: "Home", icon: Home },
    { id: "about", label: "About", icon: User },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "certifications", label: "Certs", icon: Award },
    { id: "github", label: "GitHub", icon: GitBranch },
    { id: "contact", label: "Contact", icon: Mail },
];

export default function Navbar({ activeSection, darkMode, onToggleTheme, onOpenPalette }) {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            {/* Desktop: Slim Left Icon Dock */}
            <aside className="hidden md:flex fixed top-0 left-0 h-screen w-[72px] flex-col items-center justify-between py-8 border-r border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm z-40">
                <button
                    onClick={() => scrollTo("hero")}
                    className="w-10 h-10 rounded-md border border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-mono text-xs font-bold tracking-tighter hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-400 dark:hover:text-neutral-950 transition-colors"
                    title="Back to top"
                >
                    JBC
                </button>

                <nav className="flex flex-col gap-3" aria-label="Primary Navigation">
                    {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                        const isActive = activeSection === id;
                        return (
                            <button
                                key={id}
                                onClick={() => scrollTo(id)}
                                title={label}
                                aria-label={label}
                                className={`group relative w-10 h-10 rounded-md flex items-center justify-center transition-colors ${
                                    isActive
                                        ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950"
                                        : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 px-2.5 py-1 rounded text-xs font-mono whitespace-nowrap bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950">
                  {label}
                </span>
                            </button>
                        );
                    })}
                </nav>

                <div className="flex flex-col gap-2">
                    <button
                        onClick={onOpenPalette}
                        title="Command Palette (/ or Ctrl+F)"
                        aria-label="Open Command Palette"
                        className="w-10 h-10 rounded-md flex items-center justify-center border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                    >
                        <Command className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onToggleTheme}
                        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        aria-label="Toggle Theme"
                        className="w-10 h-10 rounded-md flex items-center justify-center border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                    >
                        {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                </div>
            </aside>

            {/* Mobile & Tablet: Bottom Navigation Bar */}
            <nav
                className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm z-40 px-2 flex items-center justify-around"
                aria-label="Mobile Navigation"
            >
                {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                    const isActive = activeSection === id;
                    return (
                        <button
                            key={id}
                            onClick={() => scrollTo(id)}
                            className={`flex flex-col items-center justify-center gap-1 px-2 py-1.5 text-[10px] font-mono transition-colors ${
                                isActive
                                    ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                                    : "text-neutral-400 dark:text-neutral-500"
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            <span>{label}</span>
                        </button>
                    );
                })}
                <button
                    onClick={onToggleTheme}
                    aria-label="Toggle Theme"
                    className="flex flex-col items-center justify-center gap-1 px-2 py-1.5 text-[10px] font-mono text-neutral-500 dark:text-neutral-400"
                >
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>Theme</span>
                </button>
            </nav>
        </>
    );
}

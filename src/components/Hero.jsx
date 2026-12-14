import { useState, useRef } from "react";
import { ArrowDownRight, Terminal as TerminalIcon } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Hero({ onToggleTheme }) {
    const [imgError, setImgError] = useState(false);
    const [input, setInput] = useState("");
    const [history, setHistory] = useState([
        {
            type: "system",
            text: 'Welcome. Type "help" to view available commands.',
        },
    ]);
    const inputRef = useRef(null);

    const handleCommand = (e) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        if (!cmd) return;

        let output = "";
        switch (cmd) {
            case "help":
                output =
                    "Available commands: whoareyou | stack | projects | certs | github | contact | theme | clear";
                break;
            case "whoareyou":
                output =
                    "John Bernard S. Cabras — BSIT student at Asia Pacific College focused on full-stack web app development, AWS & Azure cloud infrastructure, RPA automation, and embedded hardware.";
                break;
            case "stack":
                output =
                    "Web Apps (HTML, CSS, JS, React, Flask) | Cloud (AWS, Azure, Linux) | Automation (Power Automate, SQL) | Hardware (Arduino, C++)";
                break;
            case "projects":
                output = "Scrolling to Featured Projects...";
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                break;
            case "certs":
                output = "Scrolling to Certifications...";
                document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" });
                break;
            case "github":
                output = `GitHub: ${PROFILE.githubUrl} (Repos: Mimic-React, developer-portfolio)`;
                break;
            case "contact":
                output = `Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedinUrl}`;
                break;
            case "theme":
                onToggleTheme();
                output = "Toggled light/dark theme.";
                break;
            case "clear":
                setHistory([]);
                setInput("");
                return;
            default:
                output = `Command not found: "${cmd}". Type "help" for available commands.`;
        }

        setHistory((prev) => [...prev, { type: "cmd", text: cmd }, { type: "out", text: output }]);
        setInput("");
    };

    return (
        <section id="hero" className="pt-16 md:pt-24 pb-20 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">
                        {PROFILE.school} • Portfolio
                    </p>
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white">
                        {PROFILE.name}
                    </h1>
                    <p className="mt-2 font-mono text-sm text-neutral-600 dark:text-neutral-400">
                        {PROFILE.role}
                    </p>
                </div>

                {/* Original Full-Color Portrait Slot */}
                <div className="shrink-0">
                    {!imgError ? (
                        <img
                            src={PROFILE.avatarPath}
                            alt={PROFILE.name}
                            onError={() => setImgError(true)}
                            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border-2 border-emerald-600/80 dark:border-emerald-400/80 shadow-sm"
                        />
                    ) : (
                        <div
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg border border-emerald-600 dark:border-emerald-400 flex flex-col items-center justify-center bg-neutral-100 dark:bg-neutral-900 text-center p-2"
                            title="Add public/avatar.jpg to display your photo"
                        >
                            <span className="font-mono text-sm font-bold">JBC</span>
                            <span className="font-mono text-[9px] text-neutral-500 mt-0.5">avatar.jpg</span>
                        </div>
                    )}
                </div>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-2xl mb-8">
                {PROFILE.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-14">
                <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-mono font-medium rounded-md bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950 hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-colors"
                >
                    <span>View Projects</span>
                    <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-mono rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                >
                    <span>Get in Touch</span>
                </a>
            </div>

            {/* Streamlined CLI Terminal */}
            <div
                onClick={() => inputRef.current?.focus()}
                className="rounded-lg overflow-hidden border border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 font-mono text-xs sm:text-sm cursor-text"
            >
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/70">
                    <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                        <TerminalIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>jbc@portfolio: ~</span>
                    </div>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400">type &quot;help&quot;</span>
                </div>

                <div className="p-4 space-y-2 max-h-56 overflow-y-auto">
                    {history.map((entry, index) => (
                        <div key={index} className="leading-relaxed">
                            {entry.type === "cmd" && (
                                <div className="text-neutral-950 dark:text-white font-semibold">
                                    <span className="text-emerald-600 dark:text-emerald-400 mr-2">$</span>
                                    {entry.text}
                                </div>
                            )}
                            {entry.type === "out" && (
                                <div className="text-neutral-600 dark:text-neutral-300 pl-4">{entry.text}</div>
                            )}
                            {entry.type === "system" && (
                                <div className="text-neutral-500 dark:text-neutral-400">{entry.text}</div>
                            )}
                        </div>
                    ))}

                    <form onSubmit={handleCommand} className="flex items-center pt-1">
                        <span className="text-emerald-600 dark:text-emerald-400 mr-2">$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="help"
                            aria-label="Terminal command input"
                            className="w-full bg-transparent outline-none text-neutral-950 dark:text-white placeholder:text-neutral-400"
                        />
                    </form>
                </div>
            </div>
        </section>
    );
}

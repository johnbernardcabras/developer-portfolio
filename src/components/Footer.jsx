import { PROFILE } from "../data/portfolioData";

export default function Footer() {
    return (
        <footer className="py-10 pb-24 md:pb-10 border-t border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>Press / or Ctrl+F for keyboard navigation</span>
        </footer>
    );
}

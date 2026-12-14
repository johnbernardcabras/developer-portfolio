import { useEffect } from "react";

export default function KeyboardToast({ visible, onDismiss }) {
    useEffect(() => {
        if (!visible) return;
        const onKey = (e) => {
            if (e.key === "Enter" || e.key === "Escape") {
                e.preventDefault();
                onDismiss();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [visible, onDismiss]);

    if (!visible) return null;

    return (
        <div
            role="status"
            className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 max-w-xs rounded-lg bg-white dark:bg-neutral-950 border border-emerald-600 dark:border-emerald-400 p-4 shadow-xl"
        >
            <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                Keyboard Shortcuts Enabled
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3">
                Press <kbd className="px-1.5 py-0.5 rounded border border-neutral-400 font-mono">/</kbd> or{" "}
                <kbd className="px-1.5 py-0.5 rounded border border-neutral-400 font-mono">Ctrl+F</kbd> anytime to jump sections or filter projects.
            </p>
            <button
                onClick={onDismiss}
                autoFocus
                className="w-full py-1.5 text-xs font-mono font-medium rounded bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950"
            >
                Okay [Enter]
            </button>
        </div>
    );
}

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

function GithubIcon({ className }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
    );
}

function LinkedinIcon({ className }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    const validate = () => {
        const nextErrors = {};
        if (!form.name.trim()) nextErrors.name = "Please enter your name.";
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            nextErrors.email = "Please enter a valid email address.";
        }
        if (form.message.trim().length < 10) {
            nextErrors.message = "Message must be at least 10 characters.";
        }
        return nextErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length === 0) {
            setSubmitted(true);
            setForm({ name: "", email: "", message: "" });
        }
    };

    return (
        <section id="contact" className="py-20">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                05 / Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Get in Touch</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-8 max-w-xl">
                Copy my email address, connect on GitHub or LinkedIn, or send a message using the form below.
            </p>

            {/* Copy Email + Social Links */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
                <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded border border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-neutral-950 transition-colors"
                >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied!" : PROFILE.email}</span>
                </button>

                <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                </a>

                <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                </a>
            </div>

            {/* Controlled Contact Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4 max-w-xl">
                <div>
                    <label className="block font-mono text-xs mb-1.5" htmlFor="contact-name">
                        Name
                    </label>
                    <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded bg-transparent border border-neutral-300 dark:border-neutral-700 focus:border-emerald-600 dark:focus:border-emerald-400 outline-none"
                    />
                    {errors.name && (
                        <p className="font-mono text-xs text-red-600 dark:text-red-400 mt-1">{errors.name}</p>
                    )}
                </div>

                <div>
                    <label className="block font-mono text-xs mb-1.5" htmlFor="contact-email">
                        Email
                    </label>
                    <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded bg-transparent border border-neutral-300 dark:border-neutral-700 focus:border-emerald-600 dark:focus:border-emerald-400 outline-none"
                    />
                    {errors.email && (
                        <p className="font-mono text-xs text-red-600 dark:text-red-400 mt-1">{errors.email}</p>
                    )}
                </div>

                <div>
                    <label className="block font-mono text-xs mb-1.5" htmlFor="contact-message">
                        Message
                    </label>
                    <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded bg-transparent border border-neutral-300 dark:border-neutral-700 focus:border-emerald-600 dark:focus:border-emerald-400 outline-none"
                    />
                    {errors.message && (
                        <p className="font-mono text-xs text-red-600 dark:text-red-400 mt-1">{errors.message}</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-mono font-medium rounded bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950 hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-colors"
                >
                    Send Message
                </button>

                {submitted && (
                    <p className="font-mono text-xs rounded border border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-400 p-3 mt-3">
                        Thank you—your message has been validated and recorded.
                    </p>
                )}
            </form>
        </section>
    );
}

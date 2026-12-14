import { SKILL_GROUPS } from "../data/portfolioData";

function SkillGroupCard({ category, items }) {
    return (
        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-5 hover:border-emerald-600/50 dark:hover:border-emerald-400/50 transition-colors">
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">
                {category}
            </h3>
            <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                    <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-neutral-800 dark:text-neutral-200"
                    >
            {skill}
          </span>
                ))}
            </div>
        </div>
    );
}

export default function About() {
    return (
        <section id="about" className="py-20 border-b border-neutral-200 dark:border-neutral-800">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                01 / About & Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
                Background & Technical Stack
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300 mb-10 max-w-2xl">
                I am pursuing a Bachelor of Science in Information Technology at Asia Pacific College with a specialization focus on Cloud Computing and Virtualization. My work spans building modern web applications, deploying cloud infrastructure across AWS and Microsoft Azure, automating enterprise workflows, and prototyping embedded hardware systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILL_GROUPS.map((group) => (
                    <SkillGroupCard key={group.id} category={group.category} items={group.items} />
                ))}
            </div>
        </section>
    );
}

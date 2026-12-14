export const PROFILE = {
    name: "John Bernard S. Cabras",
    school: "Asia Pacific College",
    role: "IT Student & Web Developer",
    tagline:
        "Building web applications, cloud infrastructure, and practical software systems with clean architecture.",
    location: "Metro Manila, Philippines",
    email: "johnbernardcabras@gmail.com",
    githubUsername: "johnbernardcabras",
    githubUrl: "https://github.com/johnbernardcabras",
    linkedinUrl: "https://www.linkedin.com",
    avatarPath: "./avatar.jpg",
};

export const SKILL_GROUPS = [
    {
        id: "web-dev",
        category: "Web Development",
        items: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS", "Figma"],
    },
    {
        id: "cloud-systems",
        category: "Cloud & Systems",
        items: ["AWS", "Microsoft Azure", "Linux (Fedora / Ubuntu / Kali)", "VirtualBox", "Cloudflare"],
    },
    {
        id: "programming-data",
        category: "Programming & Data",
        items: ["Python", "Java", "SQL", "MySQL Workbench", "Git & GitHub"],
    },
    {
        id: "automation-hardware",
        category: "Automation & Hardware",
        items: ["Power Automate Desktop", "Arduino", "Embedded Prototyping"],
    },
];

export const PROJECTS = [
    {
        id: "mimic-ai",
        title: "Mimic AI Learning Platform",
        category: "Web Apps",
        summary:
            "An interactive learning web application built around the Feynman Technique to help students explain concepts in simple, plain language.",
        architecture:
            "Designed the UI/UX wireframes in Figma and developed a modular single-page web application featuring structured study topics, interactive chat and voice sessions, topic discovery, and customizable user preferences.",
        tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Figma"],
        repoUrl: "",
        liveUrl: "",
    },
    {
        id: "developer-portfolio",
        title: "Personal Developer Portfolio",
        category: "Web Apps",
        summary:
            "A minimalist, keyboard-driven single-page developer portfolio featuring persistent dark and light themes, an interactive command palette, and live GitHub integration.",
        architecture:
            "Built with reusable components, localStorage theme persistence, keyboard command palette navigation (Ctrl+F / /), project filtering, and asynchronous GitHub REST API data fetching with fallback states.",
        tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
        repoUrl: "",
        liveUrl: "",
    },
    {
        id: "cloud-hosting",
        title: "Cloud Infrastructure and Web Hosting",
        category: "Cloud",
        summary:
            "Cloud compute provisioning, Linux server administration, and custom domain DNS management across cloud platforms.",
        architecture:
            "Configured virtual machines, firewall security rules, SSH access, and web server environments across AWS and Microsoft Azure, paired with Cloudflare DNS routing.",
        tags: ["AWS", "Microsoft Azure", "Linux", "Cloudflare"],
        repoUrl: "",
        liveUrl: "",
    },
    {
        id: "sensor-hardware",
        title: "Sensor and Hardware Prototyping",
        category: "Hardware",
        summary:
            "Microcontroller circuit prototyping with real-time sensor inputs and hardware output feedback.",
        architecture:
            "Assembled breadboard circuits with Arduino microcontrollers, digital and analog sensors, and serial monitor diagnostics to process real-time input thresholds.",
        tags: ["Arduino", "C++", "Embedded Systems", "Sensors"],
        repoUrl: "",
        liveUrl: "",
    },
];

export const FEATURED_CERTIFICATES = [
    {
        id: "sc-900",
        title: "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)",
        issuer: "Microsoft",
        date: "2026",
        imagePath: "./certs/sc-900.png",
        credentialId: "SC-900-MS-2026",
    },
];

export const ADDITIONAL_CERTIFICATES = [
    {
        id: "cloud-foundations",
        title: "Cloud Computing & Virtualization Foundations",
        issuer: "Asia Pacific College",
        date: "2026",
        imagePath: "./certs/cloud.png",
        credentialId: "APC-CLOUD-2026",
    },
];

export const FALLBACK_REPOS = [
    {
        id: 1,
        name: "Mimic-React",
        description: "Interactive Feynman Technique learning web application.",
        html_url: "https://github.com/johnbernardcabras/Mimic-React",
        homepage: "https://johnbernardcabras.github.io/Mimic-React/",
        language: "JavaScript",
        stargazers_count: 0,
    },
    {
        id: 2,
        name: "developer-portfolio",
        description: "Minimalist keyboard-driven personal developer portfolio SPA.",
        html_url: "https://github.com/johnbernardcabras/developer-portfolio",
        homepage: "",
        language: "JavaScript",
        stargazers_count: 0,
    },
];

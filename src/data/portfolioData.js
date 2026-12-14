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
        id: "web-dev",
        title: "Web Development Foundations",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/web-dev.png",
        credentialId: "LI-WEB-DEV-2026",
    },
    {
        id: "react",
        title: "React.js Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/react.png",
        credentialId: "LI-REACT-2026",
    },
    {
        id: "python",
        title: "Python Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/python.png",
        credentialId: "LI-PYTHON-2026",
    },
    {
        id: "databases",
        title: "Programming Foundations: Databases",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/databases.png",
        credentialId: "LI-DATABASES-2026",
    },
    {
        id: "git-github",
        title: "Git and GitHub Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/git-github.png",
        credentialId: "LI-GIT-GITHUB-2026",
    },
    {
        id: "coding-interview",
        title: "Python Data Structures for Coding Interviews",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/coding-interview.png",
        credentialId: "LI-CODING-INTERVIEW-2026",
    },
];

export const ADDITIONAL_CERTIFICATES = [
    {
        id: "python-linked-lists",
        title: "Python Data Structures: Linked Lists",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/python-linked-lists.png",
        credentialId: "LI-PY-LINKED-LISTS-2026",
    },
    {
        id: "python-stacks-queues",
        title: "Python Data Structures: Stacks, Queues, and Deques",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/python-stacks-queues.png",
        credentialId: "LI-PY-STACKS-QUEUES-2026",
    },
    {
        id: "python-trees",
        title: "Python Data Structures: Trees",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/python-trees.png",
        credentialId: "LI-PY-TREES-2026",
    },
    {
        id: "python-recursion",
        title: "Python: Recursion",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/python-recursion.png",
        credentialId: "LI-PY-RECURSION-2026",
    },
    {
        id: "python-nonprogrammers",
        title: "Python for Non-Programmers",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/python-nonprogrammers.png",
        credentialId: "LI-PY-NONPROGRAMMERS-2026",
    },
    {
        id: "blockchain",
        title: "Blockchain Basics",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/blockchain.png",
        credentialId: "LI-BLOCKCHAIN-2026",
    },
    {
        id: "working-smarter-m365",
        title: "Working Smarter with Microsoft 365",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/working-smarter-m365.png",
        credentialId: "LI-M365-SMARTER-2026",
    },
    {
        id: "team-collaboration",
        title: "Team Collaboration in Microsoft 365",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/team-collaboration.png",
        credentialId: "LI-M365-COLLAB-2026",
    },
    {
        id: "teams",
        title: "Microsoft Teams Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/teams.png",
        credentialId: "LI-TEAMS-2026",
    },
    {
        id: "sharepoint",
        title: "SharePoint Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/sharepoint.png",
        credentialId: "LI-SHAREPOINT-2026",
    },
    {
        id: "onedrive",
        title: "OneDrive Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/onedrive.png",
        credentialId: "LI-ONEDRIVE-2026",
    },
    {
        id: "excel",
        title: "Excel Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/excel.png",
        credentialId: "LI-EXCEL-2026",
    },
    {
        id: "word",
        title: "Word Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/word.png",
        credentialId: "LI-WORD-2026",
    },
    {
        id: "powerpoint",
        title: "PowerPoint Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/powerpoint.png",
        credentialId: "LI-POWERPOINT-2026",
    },
    {
        id: "outlook",
        title: "Outlook Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/outlook.png",
        credentialId: "LI-OUTLOOK-2026",
    },
    {
        id: "onenote",
        title: "OneNote Essential Training",
        issuer: "LinkedIn Learning",
        date: "2026",
        imagePath: "./certs/onenote.png",
        credentialId: "LI-ONENOTE-2026",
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

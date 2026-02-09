import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export const siteConfig = {
    name: "Creative Developer",
    title: "Creative Developer",
    description: "I build digital experiences that defy gravity.",
    email: "your.email@example.com",
    socials: [
        {
            name: "Github",
            href: "https://github.com/yourusername",
            icon: Github,
        },
        {
            name: "Linkedin",
            href: "https://linkedin.com/in/yourusername",
            icon: Linkedin,
        },
        {
            name: "Twitter",
            href: "https://twitter.com/yourusername",
            icon: Twitter,
        },
        {
            name: "Email",
            href: "mailto:your.email@example.com",
            icon: Mail,
        },
    ],
};

export const aboutData = {
    title: "Beyond the Pixel",
    description:
        "I don't just write code; I craft digital experiences that leave a lasting impression. Merging technical expertise with creative vision.",
    skills: [
        { name: "Frontend", level: 95, color: "bg-primary" },
        { name: "Backend", level: 85, color: "bg-secondary" },
        { name: "3D / WebGL", level: 70, color: "bg-accent" },
        { name: "UI/UX Design", level: 90, color: "bg-white" },
    ],
    features: [
        {
            title: "Modern Stack",
            description: "Next.js 15, React, TypeScript, and Tailwind CSS.",
        },
        {
            title: "High Performance",
            description: "Optimized for speed, accessibility, and SEO.",
        },
        {
            title: "Interactive 3D",
            description: "Immersive experiences using Three.js and R3F.",
        },
        {
            title: "Scalable Architecture",
            description: "Clean code structure designed for growth.",
        },
    ],
};

export const projectsData = [
    {
        title: "Neon Nexus",
        description:
            "A cyberpunk-inspired e-commerce platform with real-time 3D product previews and crypto payments.",
        tags: ["Next.js", "Three.js", "Solidity", "Tailwind"],
        image: "linear-gradient(to bottom right, #00ff9d, #00b8ff)",
        link: "#",
        github: "#",
    },
    {
        title: "Aether Chat",
        description:
            "Decentralized messaging app utilizing mesh networking for offline communication in remote areas.",
        tags: ["React Native", "WebRTC", "Node.js", "GraphQL"],
        image: "linear-gradient(to bottom right, #7000ff, #ff00ff)",
        link: "#",
        github: "#",
    },
    {
        title: "Vortex Vision",
        description:
            "AI-powered image analysis tool for detecting structural changes in satellite imagery over time.",
        tags: ["Python", "TensorFlow", "FastAPI", "React"],
        image: "linear-gradient(to bottom right, #ff4d4d, #f9cb28)",
        link: "#",
        github: "#",
    },
];

export const contactData = {
    title: "Let's Create Magic",
    description: "Have a crazy idea? Send me a message and let's bring it to life.",
};

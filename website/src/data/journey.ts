export type JourneyEntry = {
    id: number;
    title: string;
    years: string;
    summary: string;
    achievements?: string[];
    projects?: string[];
    current?: boolean;
    image?: string;
    imageAlt?: string;
    link?: string;
    emblem: string;
    courses?: string[];
}

export const journey:JourneyEntry[] = [
    {
        id: 0,
        title: "High School",
        years: "2019-2023",
        summary: "High school was my first introduction to real programming. In high school, I was introduced to web development using raw HTML and JavaScript, and Java in AP Computer Science. I worked with another classmate during my senior year to create Grumblr, which was an application designed to emulate Twitter, with posts, reactions, and comments, hosted on AWS. I also developed an interest in Chinese, and began taking courses for it.",
        projects: ["Web Based Blackjack", "Self Hosted Website", "Company Page Redesign", "Web Based Slots", "Grumblr"],
        emblem: "",
        courses: ["Computer Programming 1","Computer Programming 2","Computer Programming 3", "AP Computer Science", "Chinese I, II, III"]
    },
    {
        id: 1,
        title: "Freshman Year",
        years: "Aug. 2023-May 2024",
        summary: "With some introduction to computer science already under my belt, freshman year was a refresher. In this year, I brushed up on Java and got some experience working with Python.",
        projects: ["Java Command Line Blackjack", "Text Parsing"],
        emblem: "",
        courses: ["Computer Science 1", "Computer Science 2", "Elementary Mandarin Chinese I & II"]
    },
    {
        id: 2,
        title: "Sophomore Year",
        years: "Aug. 2024-May 2025",
        summary: "After taking the summer off from computer science to work, I was back into the full swing. This year got me into the weeds of computer science, teaching me algorithms, computer architecture, working with Assembly, and automata systems. It was in this year that I also joined Competitive Programming Club, where I competed it the Spring PACISE Programming Competition. Unfortunately, this year I was no longer able to continue my courses in Mandarin at West Chester.",
        projects: ["Maze Navigation", "Text Processing"],
        achievements: ["Participating in PACISE"],
        emblem: "",
        courses: ["Computer Science 3", "Computer Systems", "Data Structures & Algorithms", "Foundations of Computer Science", "Intermediate Mandarin Chinese I"]
    },
    {
        id: 3,
        title: "Summer 2025",
        years: "May 2025-Aug 2026",
        summary: "This summer marked my first internship, where I joined SAP's Student Training and Rotation (STAR) Program. In my first rotation, I worked alongside the CoE Datasphere team to create a Hiring Tool, which allowed for the easy organization of applicant data, heading the removal of the previously used spreadsheets. This summer also allowed me to take Data Communications and Networking, which introduced me to deeper ideas in computer science and made me more interested in how everything in tech worked. I additionally was able to participate in the STAR Hackathon, where my team placed 3rd with BudgeIT, a budgeting app designed to help users connect with their spending and find deals related to them.",
        projects: ["BudgeIT"],
        emblem: "",
        courses: ["Data Communications and Networking"]
    },
    {
        id: 4,
        title: "Junior Year",
        years: "Aug. 2025-May 2026",
        summary: "I continued working part-time with the CoE Datasphere team to help with development of the Hiring Tool throughout the school year. During the semester I helped build out the Frontend in SAP UI5 For React and the backend using PostgreSQL and Flask, hosted on the BTP platform. In my courses, I was able to begin playing with Haskell, neural networks, and developing a faux shell with cat, path and exit commands that worked in interactive and batch modes. I also participated in two programming competitions, and OwlHacks, where I worked with two other West Chester students to create a small React based game. I also began working with Docker, and took my first security courses, which opened my interest in cybersecurity.",
        projects: ["GRSH", "Album Bot", "Containerized Website", "Care Through the Cosmos"],
        achievements: ["Vice President of Men's Water Polo", "Secretary of Competitive Programming Club and Chinese Club", "OwlHacks 2025", "CCSCE Programming Competition", "Swarthmore Spring Programming Competition"],
        emblem: "",
        courses: ["Programming Langauge Concepts & Paradigms", "Operating Systems", "Computer Security & Ethics", "Computer Security", "Intro to Cloud Computing", "Artifical Intelligence", "Linear Algebra and Differential Equations"]
    },
    {
        id: 5,
        title: "Summer 2026",
        years: "May 2026-Aug. 2026",
        summary: "In the May of 2026, I rotated to SAP's Global Cloud Security Compliance (SGSC), where I joined the Software Development (SAE) team. Here, I helped develop key frontend features for the Attack Surface Management Suite (ASM), and developed various endpoints in Go in anticipation of their go live in March 2027. I also had the opportunity to mentor new STARs during their Hackathon. I was selected as head of the STAR Newsletter, where I made contact with STARs and stakeholders to update them on the happenings inside of the program.",
        achievements: ["STAR Newsletter Lead"],
        emblem: "",
    },
    {
        id: 6,
        title: "Senior Year",
        years: "Aug. 2025-May 2026",
        summary: "In my final year at West Chester, I was able to work with an external client and a team of students to develop an autonomous car, with LiDAR and camera detection. I worked specifically with motor development and tuning, along with camera detection and extensive documentation. I additionally developed a security log detection pipeline placed on Kubernetes. I also took Software Security which introduced me to low-level byte manipulation hacking, scripting, and reverse engineering and Malware Analysis, which deepened my understanding of reverse engineering. I am currently studying for the CompTIA Security+ exam, which I intend to take at the end of January 2027.",
        projects: ["Kubernetes Log Analysis", "Autonomous Vehicle"],
        achievements: ["CompTIA Security+", "President of Men's Water Polo", "Secretary of Competitive Programming Club, AI, Machine Learning and Data Science Club, and Chinese Club", "STAR Newsletter Lead"],
        emblem: "",
        courses: ["Software Security", "Software Engineering", "Cloud Engineering", "Malware Analysis"],
        current: true
    }
]
import { Icons } from "@/components/icons";
import { House, Library } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { PHP } from "@/components/ui/svgs/php";
import { Laravel } from "@/components/ui/svgs/laravel";
import { CodeIgniter } from "@/components/ui/svgs/codeigniter";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Tailwindcss } from "@/components/ui/svgs/tailwindcss";
import { Bootstrap } from "@/components/ui/svgs/bootstrap";
import { Expressjs } from "@/components/ui/svgs/expressjs";
import { Vuejs } from "@/components/ui/svgs/vuejs";
import { Flutter } from "@/components/ui/svgs/flutter";
import { Aspnet } from "@/components/ui/svgs/aspnet";
import { Csharp } from "@/components/ui/svgs/csharp";
import { Mysql } from "@/components/ui/svgs/mysql";

export const DATA = {
  name: "Muhammad Bintang Nugraha",
  initials: "MBN",
  url: "https://bintangnugraha.my.id",
  location: "Bogor, West Java, Indonesia",
  locationLink: "https://www.google.com/maps/place/Bogor,+West+Java",
  description: "Informatics Engineering graduate & Full-Stack Web Developer.",
  summary:
    "I'm **Muhammad Bintang Nugraha**, an Informatics Engineering graduate from [Universitas Pancasila](/#education) with a strong focus on Software Engineering and Web Development. Experienced in building web applications using PHP, JavaScript, TypeScript, Python, Laravel, CodeIgniter, React.js, Next.js, Node.js, and Tailwind CSS, backed by MySQL, PostgreSQL, and RESTful APIs. Previously worked as a [Website Developer at Maritim Muda Nusantara](/#work) and as a [Laboratory Assistant across three core courses](/#work), and earned [Best Team in the Bangkit Company Track Capstone Project](/#hackathons).",
  avatarUrl: "/picofme.webp",
  ogImage: "/og_image.webp",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: {
      order: 2,
      enabled: true,
      heading: "Work Experience",
      presentLabel: "Present",
    },
    education: { order: 3, enabled: true, heading: "Education" },
    skills: { order: 4, enabled: true, heading: "Skills" },
    projects: {
      order: 5,
      enabled: true,
      label: "My Projects",
      heading: "Check out my latest work",
      text: "I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.",
    },
    hackathons: {
      order: 6,
      enabled: true,
      label: "Achievements & Certifications",
      heading: "Milestones & Credentials",
      text: "Alongside academic and professional work, I completed intensive training programs, earned industry certifications, and collaborated on real-world capstone challenges.",
    },
    contact: {
      order: 7,
      enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text: "Open to opportunities in Software Engineering, Web Development, and IT-related roles. Feel free to reach out via LinkedIn or email directly.",
    },
  },
  skills: [
    { name: "JavaScript", icon: Javascript },
    { name: "TypeScript", icon: Typescript },
    { name: "PHP", icon: PHP },
    { name: "Python", icon: Python },
    { name: "C#", icon: Csharp },
    { name: "React.js", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Vue.js", icon: Vuejs },
    { name: "Tailwind CSS", icon: Tailwindcss },
    { name: "Bootstrap", icon: Bootstrap },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: Expressjs },
    { name: "Laravel", icon: Laravel },
    { name: "CodeIgniter", icon: CodeIgniter },
    { name: "ASP.NET", icon: Aspnet },
    { name: "Flutter", icon: Flutter },
    { name: "MySQL", icon: Mysql },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
  ],
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/blog", icon: Library, label: "Blog" },
  ],
  contact: {
    email: "muhammadbintangnugraha18@gmail.com",
    tel: "+62 851-5534-4998",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/bintangnugrahaa",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/bintangnugraha",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:muhammadbintangnugraha18@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Universitas Pancasila",
      href: "https://univpancasila.ac.id",
      badges: ["On-site / Hybrid"],
      location: "South Jakarta, DKI Jakarta, Indonesia",
      title:
        "Laboratory Assistant (Algorithms & Data Structures, Databases, Web Design)",
      logoUrl:
        "https://www.google.com/s2/favicons?domain=univpancasila.ac.id&sz=128",
      start: "Mar 2024",
      end: "Feb 2026",
      description:
        "Guided undergraduate students across three core courses: Databases (relational design, normalization, SQL with MySQL), Algorithms & Data Structures (C++), and Web Design (HTML5, CSS, JavaScript). Reviewed schemas, SQL queries, C++ implementations, and web projects, led hands-on debugging sessions, and collaborated with lecturers to prepare weekly lab materials, run practicums, and grade assessments.",
    },
    {
      company: "Maritim Muda Nusantara",
      href: "https://maritimmuda.id",
      badges: ["On-site"],
      location: "East Jakarta, DKI Jakarta, Indonesia",
      title: "Website Developer",
      logoUrl:
        "https://www.google.com/s2/favicons?domain=maritimmuda.id&sz=128",
      start: "Jan 2025",
      end: "Jun 2025",
      description:
        "Built and improved responsive core features for the national organization website, increasing mobile visits by ~30%. Managed daily administration, database maintenance, backups, and 20+ national event announcements with >99% uptime. Resolved recurring bugs and optimized web assets to cut average page load times from ~5s to under 3s, reduce reported errors by ~40%, and launch campaign updates in 1–2 days.",
    },
    {
      company: "Kelurahan Pondok Jaya",
      href: "#",
      badges: ["On-site"],
      location: "Depok, West Java, Indonesia",
      title: "IT Support",
      logoUrl: "https://www.google.com/s2/favicons?domain=depok.go.id&sz=128",
      start: "Jul 2021",
      end: "Oct 2021",
      description:
        "Diagnosed and resolved hardware, software, peripheral, and LAN/router connectivity issues for 10+ office staff. Led routine preventive maintenance, OS updates, and workstation tune-ups that cut overall system downtime by 40%, while assisting staff with daily office software and documenting recurring fixes.",
    },
  ],
  education: [
    {
      school: "Universitas Pancasila",
      href: "https://univpancasila.ac.id",
      degree: "Bachelor of Informatics Engineering",
      logoUrl:
        "https://www.google.com/s2/favicons?domain=univpancasila.ac.id&sz=128",
      start: "2022",
      end: "2026",
    },
    {
      school: "SMK TI Dwiguna",
      href: "https://smkdwiguna.sch.id",
      degree: "Vocational High School, Software Engineering",
      logoUrl:
        "https://www.google.com/s2/favicons?domain=smkdwiguna.sch.id&sz=128",
      start: "2019",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "School Tuition & Billing (SPP)",
      href: "https://spp.bintangnugraha.my.id",
      dates: "2026",
      active: true,
      description:
        "Developed a responsive school billing system featuring real-time financial dashboards, customizable invoice categories, and arrears tracking. Engineered an integrated cashier POS and automated reporting module for fast student lookup, cash payment processing, and revenue recapitulation.",
      technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://spp.bintangnugraha.my.id",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/spp.webp",
      video: "",
    },
    {
      title: "School Attendance",
      href: "https://absensi.bintangnugraha.my.id",
      dates: "2026",
      active: true,
      description:
        "Built a white-label school attendance platform supporting multi-modal scanning (USB RFID, QR Code, manual) and rate-limited WhatsApp Gateway parent notifications. Engineered automated attendance analytics for real-time discipline tracking, tardiness rankings, and periodic class reporting.",
      technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://absensi.bintangnugraha.my.id",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/absensi.webp",
      video: "",
    },
    {
      title: "Computer-Based Test (CBT)",
      href: "https://cbt.bintangnugraha.my.id",
      dates: "2026",
      active: true,
      description:
        "Created an end-to-end online examination platform featuring dynamic exam scheduling, question bank management, and secure token-based student access. Implemented live proctor monitoring, automated objective scoring, and dedicated manual essay grading workflows.",
      technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://cbt.bintangnugraha.my.id",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/cbt.webp",
      video: "",
    },
    {
      title: "Studio Booking",
      href: "https://github.com/bintangnugrahaa/studio-booking",
      dates: "2026",
      active: true,
      description:
        "Architected a self-service studio booking platform featuring real-time slot availability, double-booking prevention, and a centralized admin panel. Integrated instant Midtrans QRIS checkout alongside automated WhatsApp and email notifications powered by Rust and PostgreSQL.",
      technologies: [
        "Rust",
        "Axum",
        "PostgreSQL",
        "TypeScript",
        "Tailwind CSS",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/bintangnugrahaa/studio-booking",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/bookingstudio.webp",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Best Team — Bangkit Company Track Capstone Project",
      dates: "2025",
      location: "PT Amati Karya Indonesia",
      description:
        "Selected as the Best Team in the Bangkit Company Track Capstone Project in collaboration with PT Amati Karya Indonesia, applying technical and soft skills across learning paths to solve real-world industry challenges.",
      image: "https://www.google.com/s2/favicons?domain=amati.id&sz=128",
      win: "Best Team",
      links: [],
    },
    {
      title: "System Analyst Certification",
      dates: "Oct 2026 - Oct 2029",
      location: "Badan Nasional Sertifikasi Profesi (BNSP)",
      description:
        "National professional competency certification in System Analysis issued by Badan Nasional Sertifikasi Profesi (BNSP).",
      image: "https://www.google.com/s2/favicons?domain=bnsp.go.id&sz=128",
      links: [],
    },
    {
      title: "English Proficiency Test",
      dates: "Jul 2026 - Jan 2027",
      location: "Lembaga Indonesia Amerika (LIA)",
      description:
        "English language proficiency certification issued by Lembaga Indonesia Amerika (LIA).",
      image: "https://www.google.com/s2/favicons?domain=lia.or.id&sz=128",
      links: [],
    },
    {
      title: "Bangkit Academy",
      dates: "Sept 2024 - Jan 2025",
      location: "Led by Google, GoTo, and Traveloka",
      description:
        "Completed intensive technology training program led by Google, GoTo, and Traveloka, focusing on technical engineering skills, soft skills, and an industry capstone project.",
      image: "https://www.google.com/s2/favicons?domain=dicoding.com&sz=128",
      links: [],
    },
  ],
} as const;

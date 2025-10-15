import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import wartafenoImg from "@/public/images/project/wartefeno/1.png";
import siakadImg from "@/public/images/project/siakad/1.png";
import amikomImg from "@/public/images/project/amikom/1.png";
import hrtoolsImg from "@/public/images/project/hr-tools/1.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;
export const experiencesData = [
  {
    title: "Web Developer",
    location: "PT Permata Karya Jasa (PGN Grup)",
    description:
      "Developed and maintained various web-based systems using Laravel and YII Framework, including recruitment, procurement, and project budgeting platforms. Involved in the full development lifecycle — from system design and feature implementation to data integration and application performance optimization.",
    icon: React.createElement(CgWorkAlt),
    date: "Jan 2023 - Present",
  },
  {
    title: "Fullstack Developer",
    location: "PT Unzyp Solusi Teknologi",
    description:
      "Started as a Frontend Developer and advanced to Backend roles in a system consulting company, contributing to various projects including a TokoMutu System built with Laravel & React.js, company profile website from Figma designs, the MSIS Telkom system using a microservices architecture (Laravel & Flutter), and the Samsung Sales Kit application developed with Flutter.",
    icon: React.createElement(CgWorkAlt),
    date: "Mar 2022 - Des 2022",
  },
] as const;

export const projectsData = [
  {
    title: "E-Procurement Management System and Tendering",
    description:
      "A web-based system designed to digitize and simplify corporate procurement and tender processes. It manages the entire procurement cycle, from request creation to tender approval and evaluation, ensuring transparency, efficiency, and improved decision-making.",
    screenshots: [
      "images/project/perkasaeproc/eproc2.png",
      "images/project/perkasaeproc/eproc3.png",
      "images/project/perkasaeproc/eproc4.png",
    ],
    image: "images/project/perkasaeproc/eproc1.png",
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "/images/icon/javascript.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/mysql.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      "Procurement Requisition Management – ​​Create, track, and manage procurement requisitions digitally.",
      "Approval Workflow – Multi-level approval system for creator, reviewer, and verifier roles.",
      "Digital Forms & Reporting – Create digital procurement forms and procurement reports in real-time.",
      "User Roles & Access Control – Role-based authentication to ensure secure and structured data access.",
      "Tender Management – ​​Manage the e-tender process.",
    ],
    languages: ["Laravel 9", "JS", "Bootstrap 5", "MYSQL 8.0"],
  },
  {
    title: "Project Budget Management and Control System",
    description:
    "A project budgeting financial system designed to monitor, allocate, and control the overall project budget. This system helps ensure each project stays within its financial limits and provides real-time insights into budget expenditures and utilization.",
    screenshots: [
      "images/project/perkasapb/pb1.png",
      "images/project/perkasapb/pb2.png",
    ],
    image: "images/project/perkasapb/pb1.png",
    tech: [
      "/images/icon/yii.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/mysql.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      "Project Budget Planning : Determine and allocate a budget for each project.",
      "Automatic Budget Calculation : Automatically update the remaining budget based on payment transactions.",
      "Expense Tracking : Record and monitor project expenses in real-time for accurate financial control.",
      "Budget Reports : Display total budget, remaining budget, and actual budget.",
      "Notifications & Audit Trail : Automatic notifications and a complete activity log for transparent budget tracking.",
      "Approval Workflow System : Multi-level approval process for budget submissions and revisions.",
      "User Roles & Permissions : Role-based access control for finance, project managers, and administrators or support staff.",
    ],
    languages: ["YII Framework", "Bootstrap", "MYSQL 5.6"],
  },
  {
    title: "Revamp of the Perkasa Company Website",
    description:
      "A complete redesign and redevelopment of the company’s official website to enhance user experience, performance, and brand identity. The project focused on modernizing the interface, improving content management, and ensuring responsiveness across all devices.",
    screenshots: [
      "images/project/perkasacompro/compro2.png",
      "images/project/perkasacompro/compro1.png",
    ],
    image: "images/project/perkasacompro/compro2.png",
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "/images/icon/javascript.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/mysql.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      "",
    ],
    languages: ["Laravel 9", "JS", "Bootstrap 5"],
  },
  {
    title: "Career Perkasa",
    description:
      "A web-based recruitment management system designed to streamline the entire hiring process, from job posting to candidate onboarding. The platform enables HR teams to efficiently manage openings, applications, and offer stages within a single, integrated dashboard. Built using Laravel and company-provided templates,",
    screenshots: [
      "images/project/perkasacareer/career1.png",
    ],
    image: "images/project/perkasacareer/career1.png",
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "/images/icon/javascript.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/mysql.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      "Job Opening Management – ​​Create, update, and publish job openings dynamically.",
      "User & Role Management – ​​Manage admin, HR, and applicant roles with secure authentication and authorization.",
      "Candidate Status Workflow – Manage various recruitment stages such as screening, interviews, and offers with status updates.",
      "Digital Application Form – Collect detailed applicant biodata and documents through an online form.",
      "Notification & Email Integration – Schedule interviews and offer letters.",
      "Dashboard & Analytics – HR dashboard to monitor total applicants, active openings, and recruitment statistics.",
    ],
    languages: ["Laravel 9", "JS", "Bootstrap 4", "MYSQL 8.0"],
  },
  {
    title: "MHI Samsung Sales Kit",
    description:
      "A mobile application developed using Flutter to support sales and marketing teams in showcasing Samsung product catalogs, promotional materials, and interactive presentations.",
    screenshots: [
      "images/project/unzypsamsung/samsung2.png",
      "images/project/unzypsamsung/samsung1.jpeg",
    ],
    image: "images/project/unzypsamsung/samsung2.png",
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "/images/icon/flutter.svg",
      "/images/icon/javascript.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/postgresql.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      "Sliced frontend design from Figma into responsive UI components.",
      "Developed a CMS to manage product data, including features to display, add, update, and delete items.",
    ],
    languages: ["Laravel 9", "Flutter", "JS", "Bootstrap 4", "Postgresql"],
  },
  {
    title: "MSIS telkommetra",
    description:
      "An integrated enterprise web application designed to digitalize and streamline internal business processes across multiple divisions, including budgeting, cash management, procurement, finance, asset management, and master data. Built using a microservices architecture with Laravel for both backend and frontend, each module operates through its own independent API service, ensuring modularity, scalability, and ease of maintenance.",
    image: "images/project/unzyptelkom/telkom1.png",
    screenshots: [
      "images/project/unzyptelkom/telkom1.png",
    ],
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "/images/icon/javascript.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/oracle.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      "Modul Penganggaran – Merencanakan, mengalokasikan, dan memantau anggaran proyek atau departemen dengan sinkronisasi otomatis ke data keuangan terkait.",
      "Modul Pengadaan – Menangani seluruh siklus pengadaan mulai dari permintaan, persetujuan, pembuatan pesanan pembelian, hingga manajemen vendor.",
      "Manajemen Keuangan – Mengotomatiskan entri akuntansi, melacak pengeluaran dan pembayaran, serta menyediakan laporan keuangan yang transparan.",
      "Manajemen Aset – Mencatat dan memantau aset perusahaan, jadwal pemeliharaan, dan pelacakan penyusutan.",
      "Manajemen Data Master – Manajemen terpusat untuk entitas inti seperti vendor, pengguna, proyek, dan departemen.",
      "Layanan Mikro Modular – Setiap modul berkomunikasi melalui API RESTful, memungkinkan pengembangan dan penerapan yang independen.",
      "Alur Kerja Persetujuan – Proses persetujuan multi-level untuk penganggaran, pengadaan, dan aktivitas keuangan.",
    ],
    languages: ["Laravel 9", "JS", "Bootstrap 4", "Oracle"],
  },
  {
    title: "Revamp of the Unzyp Company Website",
    description:
      "A complete redesign and redevelopment of the company’s official website to enhance user experience, performance, and brand identity. The project focused on modernizing the interface, improving content management, and ensuring responsiveness across all devices.",
    screenshots: [
      "images/project/unzypcompro/unzypcompro.png",
    ],
    image: "images/project/unzypcompro/unzypcompro.png",
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "/images/icon/javascript.svg",
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
      "/images/icon/bootstrap.svg",
      "/images/icon/postgresql.svg",
    ],
    demoUrl: null,
    githubUrl: null,
    features: [
      null,
    ],
    languages: ["Laravel 9", "JS", "Tailwind", "Postgresql"],
  },
  {
    title: "TokoMutu",
    description:
      "TokoMutu is an online marketplace platform designed to connect buyers with verified sellers. Unlike typical e-commerce platforms, it focuses on showcasing products without an integrated payment gateway. Customers contact sellers directly through the provided contact information. The system is built with a Laravel backend (API-based) and a React.js frontend, ensuring fast performance, scalability, and modern UI interactivity.",
    screenshots: [
      "images/project/unzyptokomutu/tokomutu1.png",
    ],
    image: "images/project/unzyptokomutu/tokomutu1.png",
    tech: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
      "/images/icon/postgresql.svg",
    ],
    demoUrl: "https://tokomutu.com/",
    githubUrl: null,
    features: [
      "Product Management – ​​CRUD functionality for products, including categories, images, and descriptions.",
      "Seller and Customer Profiles",
      "API-Driven Architecture – Laravel provides a RESTful API used by the React.js frontend.",
      "Search & Filtering – Advanced filtering by category, product name, and seller.",
      "Responsive Frontend – Built with React.js for a dynamic and mobile-friendly user experience.",
      "Contact Integration – Buyers can contact sellers directly via phone, email, or WhatsApp link.",
      "Admin Dashboard – Manage users, products, and store listings efficiently.",
    ],
    languages: ["Laravel 8", "ReactJS", "Tailwind", "Postgresql"],
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "PHP",
  "JavaScript",
  "TypeScript",
  "Tailwind",
  "Bootstrap",
  "Codeigneter",
  "Laravel",
  "React",
  "MYSQL",
  "Git",
  // "Framer Motion",
] as const;

export const skilss = [
  {
    id: 2,
    imgUrl:
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
  },
  {
    id: 3,
    imgUrl: "/images/icon/bootstrap.svg",
  },
  {
    id: 8,
    imgUrl: "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg",
  },
  {
    id: 4,
    imgUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
  },
  {
    id: 5,
    imgUrl: "/images/icon/codeigniter.svg",
  },
  {
    id: 7,
    imgUrl: "/images/icon/mysql.svg",
  },

  {
    id: 9,
    imgUrl: "/images/icon/typescript.svg",
  },
  {
    id: 10,
    imgUrl: "/images/icon/javascript.svg",
  },
  {
    id: 1,
    imgUrl: "/images/icon/jquery-vertical.svg",
  },
  {
    id: 6,
    imgUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
  },
  // {
  //   id: 10,
  //   imgUrl:
  //     "https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg",
  // },
] as const;

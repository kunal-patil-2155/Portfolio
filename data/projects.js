export const projects = [
    {
        id: "imperialstay",
        title: "ImperialStay ERP",
        category: "Hospitality Management / Enterprise Web Application",
        status: "Built / In Development",
        tagline: "Luxury Hospitality. Intelligent Management.",
        shortDescription: "An enterprise hospitality web application prototype featuring a React 18 front-desk dashboard with room inventory and guest management, with Node.js/Express backend services and automated billing in active development.",
        technologies: [
            "React 18",
            "Vite",
            "React Router",
            "TanStack Query",
            "React Hook Form",
            "Yup",
            "Node.js (In Dev)",
            "Express (In Dev)",
            "MongoDB (In Dev)",
            "Mongoose (In Dev)",
            "JWT Auth (In Dev)",
            "Socket.IO (Planned)",
            "PDFKit (Planned)"
        ],
        features: [
            "Luxury hotel dashboard with dark-first cinematic aesthetic (Frontend Built)",
            "Interactive room inventory matrix and guest directory interface (Frontend Built)",
            "Schema-based form validation using Yup and React Hook Form (Frontend Built)",
            "Express REST API backend architecture and route scaffolding (In Development)",
            "MongoDB schema design with Mongoose models (In Development)",
            "JWT authentication and role-based access control middleware (In Development)",
            "Real-time housekeeping updates via Socket.IO (Planned)",
            "Automated PDF billing invoice generation (Planned)"
        ],
        image: "assets/images/projects/imperialstay/Customer Dashboard.jpeg",
        gallery: [
            { src: "assets/images/projects/imperialstay/Customer Dashboard.jpeg", title: "Customer Dashboard" },
            { src: "assets/images/projects/imperialstay/Booking & Check-in.jpeg", title: "Booking & Check-in" },
            { src: "assets/images/projects/imperialstay/Customer Directory.jpeg", title: "Customer Directory" },
            { src: "assets/images/projects/imperialstay/Customer Profile.jpeg", title: "Customer Profile" },
            { src: "assets/images/projects/imperialstay/Owner - Dashboard.jpeg", title: "Owner Dashboard" },
            { src: "assets/images/projects/imperialstay/Room Management.jpeg", title: "Room Management" }
        ],
        github: "",
        live: "",
        caseStudy: {
            overview: "ImperialStay ERP is a full-stack enterprise management system prototype engineered for luxury boutique hotels and resort properties, combining operational utility with a refined aesthetic.",
            problem: "Traditional hospitality management systems often suffer from outdated interfaces, steep learning curves, fragmented booking channels, and disconnected billing workflows that slow down front-desk operations.",
            concept: "Design and implement a unified enterprise web platform that couples high-density administrative workflows with an intuitive, luxury-grade design language.",
            solution: "A modern React 18 single-page application built on Vite for sub-second interactions, designed to connect with an Express/Node.js REST API and MongoDB for structured hotel operations.",
            architecture: "Frontend is fully implemented with React 18, Vite, React Router, and TanStack Query for cache management. The backend is currently in development as an Express REST API utilizing Mongoose for schema modeling, JWT cookie-based session security, and rate limiting.",
            uiux: "An editorial, dark-first dashboard interface prioritizing visual ergonomics, quick guest search, status-coded room matrix, and touch-friendly controls for front-desk tablets.",
            development: "Constructed modularly starting with frontend UI components, form validation schemas using Yup and React Hook Form. Backend API endpoints and database models are currently being built and tested in a local environment.",
            challenges: "Maintaining data synchronization across room availability matrices while preventing double-bookings during concurrent guest check-in processes.",
            solutions: "Designed transactional MongoDB updates and atomic reservation states on the backend, complemented by optimistic cache invalidation with React Query on the frontend.",
            testing: "Verified component rendering, responsive grid adaptation across desktop and tablet viewports, and local API route contract validation.",
            technologies: "CURRENT: React 18, Vite, React Router, TanStack Query, React Hook Form, Yup, Vanilla CSS. IN DEVELOPMENT: Node.js, Express, MongoDB, Mongoose, JWT. PLANNED: Socket.IO, PDFKit.",
            future: "Complete integration of real-time Socket.IO room status broadcasts, automated email booking confirmations via Nodemailer, and dynamic occupancy analytics."
        }
    },
    {
        id: "ledgexia",
        title: "Ledgexia",
        category: "Personal Finance Application / Local-first PWA",
        status: "Project / Development",
        tagline: "Personal Finance Intelligence Hub",
        shortDescription: "A privacy-first, offline-capable personal finance application engineered around client-side persistence, multi-account transactions, structured budget tracking, and category spending analytics.",
        technologies: [
            "HTML5",
            "CSS3",
            "Vanilla JavaScript (ESM)",
            "IndexedDB",
            "LocalStorage",
            "Service Workers",
            "PWA Manifest",
            "Puppeteer (Testing)"
        ],
        features: [
            "Comprehensive transaction logging with categorized tagging (Built)",
            "Monthly budget allocation and visual threshold monitoring (Built)",
            "Financial milestone and goal tracking with progress metrics (Built)",
            "Offline-first client-side data persistence via IndexedDB (Built)",
            "Progressive Web App installation and Service Worker asset caching (Built)",
            "Automated interaction testing and certification suite via Puppeteer (Built)",
            "Advanced spending pattern analytics and custom reporting (Planned)",
            "Encrypted data export and backup restoration (Planned)"
        ],
        image: "assets/images/projects/ledgexia/Dashboard.png",
        gallery: [
            { src: "assets/images/projects/ledgexia/Dashboard.png", title: "Financial Dashboard" },
            { src: "assets/images/projects/ledgexia/Transaction Ledger.jpeg", title: "Transaction Ledger" },
            { src: "assets/images/projects/ledgexia/Budgets.jpeg", title: "Monthly Budgets" },
            { src: "assets/images/projects/ledgexia/Goals.png", title: "Financial Goals" },
            { src: "assets/images/projects/ledgexia/Financial Reports Generator.png", title: "Financial Reports Generator" }
        ],
        github: "",
        live: "",
        caseStudy: {
            overview: "Ledgexia is an offline-capable personal finance application created to demonstrate that high-performance, data-dense financial tooling can exist entirely on the client without compromising user data privacy.",
            problem: "Most commercial personal finance tools mandate cloud accounts, third-party bank syncing, and persistent connectivity, introducing privacy risks, latency, and subscription friction for users who prefer local data ownership.",
            concept: "Engineer a local-first, zero-dependency Progressive Web Application that stores all financial records on the user's device with instantaneous load times and zero network overhead.",
            solution: "A modular Vanilla JavaScript ES Module architecture backed by IndexedDB for high-capacity structured data storage and Service Workers for resilient offline execution.",
            architecture: "Clean separation of concerns: Model layer wrapping IndexedDB transactions, reactive View controllers handling DOM mutation, and a custom pub/sub event bus coordinating UI updates.",
            uiux: "Dense, financial dashboard layout featuring high-contrast data tables, progress bars, and monospace financial figures formatted for rapid scanning.",
            development: "Developed using pure web standards without UI frameworks to ensure long-term stability, minimal bundle overhead (<50KB total footprint), and deep mastery of browser storage primitives.",
            challenges: "Managing asynchronous database transactions and maintaining atomic data integrity across simultaneous category recalculations without an ORM.",
            solutions: "Constructed a centralized database adapter with Promise-based transaction wrappers and state validation hooks before persisting records.",
            testing: "Implemented an automated test and verification suite using Puppeteer (`scripts/certify-interaction.mjs`) to test transaction entry, budget calculations, and offline storage limits.",
            technologies: "HTML5, CSS Variables, Vanilla JavaScript (ES6+ Modules), IndexedDB API, Service Worker API, Web App Manifest.",
            future: "Export/import encryption with Web Crypto API, advanced CSV bank statement parsing, and interactive SVG spending heatmaps."
        }
    },
    {
        id: "smart-coaching-class",
        title: "Smart Class Hub",
        category: "Education Management / Full-Stack Web Application",
        status: "In Development",
        tagline: "One connected platform for coaching class management.",
        shortDescription: "A web-based coaching class management platform that centralizes student records, academic configuration, authentication, and student-facing workflows through dedicated Owner and Student experiences.",
        technologies: [
            "HTML5",
            "CSS3",
            "Vanilla JavaScript (ES Modules)",
            "Firebase Authentication",
            "Cloud Firestore",
            "NoSQL Data Modeling",
            "Vercel"
        ],
        features: [
            "Firebase Authentication integration with user profile and role resolution (Built)",
            "Student account registration and account-claiming workflow (Built)",
            "Owner and Student role recognition with dedicated navigation experiences (Built)",
            "Dynamic dashboard routing through modular JavaScript page loaders (Built)",
            "Student directory and academic configuration modules in the application architecture (In Development)",
            "Daily attendance marking, fee payment tracking, and student attendance history (In Development)",
            "Broadcast announcements, study material distribution, and test/result workflows (In Development / Planned)"
        ],
        image: "assets/images/projects/smart-coaching-class/Admin Dashboard.png",
        gallery: [
            { src: "assets/images/projects/smart-coaching-class/Admin Dashboard.png", title: "Owner Dashboard" },
            { src: "assets/images/projects/smart-coaching-class/Academic Configurations.png", title: "Academic Configurations" },
            { src: "assets/images/projects/smart-coaching-class/Attendance.png", title: "Attendance Management" },
            { src: "assets/images/projects/smart-coaching-class/Batches.png", title: "Batch Allocation" },
            { src: "assets/images/projects/smart-coaching-class/Login Page.png", title: "Portal Authentication" },
            { src: "assets/images/projects/smart-coaching-class/Student Dashboard.png", title: "Student Dashboard" },
            { src: "assets/images/projects/smart-coaching-class/Student Page.png", title: "Student Directory" },
            { src: "assets/images/projects/smart-coaching-class/Student Profile.png", title: "Student Profile Record" },
            { src: "assets/images/projects/smart-coaching-class/Student Test Result.png", title: "Test Results & Evaluation" }
        ],
        github: "https://github.com/kunal-patil-2155/Smart-Coaching-Class-Management-System",
        live: "https://smartclasshub.vercel.app",
        caseStudy: {
            overview: "Smart Class Hub is a web-based coaching class management platform designed to digitize and centralize daily operational and academic workflows for coaching institutes through a unified Owner and Student operating model.",
            problem: "Coaching institutes often rely on fragmented manual tools—separate spreadsheets for student records, attendance, and fees, messaging apps for schedules and announcements, and paper-based test tracking—leading to record loss and administrative overhead.",
            concept: "Design a centralized web application around a two-role operating model (Owner and Student), where the Owner role unifies all management and teaching capabilities while students access a dedicated self-service portal.",
            solution: "A Single Page Application built with HTML5, CSS3, and Vanilla JavaScript ES Modules, integrated with Firebase Authentication and Cloud Firestore for cloud-backed data persistence and deployed on Vercel.",
            architecture: "Modular JavaScript SPA architecture with dynamic page-module loading for dashboard routing. Firebase Authentication handles sign-in and student account claiming, while Cloud Firestore stores user profiles, academic configurations, and student records. Role-based access is implemented in the application layer, with Firestore security rules alignment still in progress.",
            uiux: "Role-tailored navigation and dashboard layouts: an Owner workspace for managing academic configurations, batches, and student records, paired with a Student-facing experience for viewing profiles, attendance, and academic updates.",
            development: "Implemented core authentication, user profile and role resolution (Owner and Student), student account-claiming, and dynamic module routing, while continuing active development on attendance, fee, test, and announcement workflows.",
            challenges: "Modeling a flexible academic hierarchy (courses, years, semesters, batches, and subjects) in Cloud Firestore while keeping role resolution and security rules consistent across Owner and Student workflows.",
            solutions: "Structured hierarchical Firestore collections linking batches to courses and subjects, and separated Owner and Student navigation/routing in the JavaScript application layer while aligning backend security rules.",
            testing: "Manual verification of Firebase Authentication flows, Owner/Student role resolution, dynamic dashboard module loading, and responsive layout behavior across desktop and mobile viewports.",
            technologies: "HTML5, CSS3, Vanilla JavaScript (ES Modules), Firebase Authentication, Cloud Firestore, NoSQL Data Modeling, Vercel.",
            future: "Complete implementation of attendance, fee tracking, test/result evaluation, and announcement modules, and align deployed Firestore security rules with the Owner and Student role model."
        }
    }
];

const progress = document.getElementById("scroll-progress");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const contributionGrid = document.querySelector(".contribution-grid");
const resumeButton = document.getElementById("resumeDownload");

function updateScrollProgress() {
    const page = document.documentElement;
    const scrollable = page.scrollHeight - page.clientHeight;
    const progressWidth = scrollable > 0 ? (page.scrollTop / scrollable) * 100 : 0;
    progress.style.width = `${progressWidth}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

navToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
    });
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

const levels = [0, 1, 0, 2, 1, 3, 0, 1, 2, 0, 3, 1, 0, 2, 2, 1, 3, 0, 1, 2, 3, 1, 0, 2, 1, 3];

for (let index = 0; index < 130; index += 1) {
    const cell = document.createElement("span");
    const level = levels[(index * 7 + index) % levels.length];
    if (level > 0) {
        cell.className = `level-${level}`;
    }
    contributionGrid.appendChild(cell);
}

resumeButton.addEventListener("click", () => {
    const resume = `Ratna Srijan
Backend Developer | Java & Spring Boot Engineer
Email: srijanrat123@yahoo.com
LinkedIn: https://www.linkedin.com/in/ratna-srijan
GitHub: https://github.com/

SUMMARY
Computer Science student and backend development enthusiast building scalable backend systems, AI-powered platforms, developer tools, and SaaS applications. Focused on Java, Spring Boot, REST APIs, PostgreSQL, Redis, and production-oriented backend architecture.

SKILLS
Programming: Java, C++, Python, SQL, JavaScript
Backend: Spring Boot, REST APIs, JWT Authentication, Hibernate, JPA, Microservices
Databases: PostgreSQL, Redis, MySQL
DevOps & Tools: Docker, Git, GitHub, Linux, Maven

PROJECTS
AI-Powered Product Intelligence & DevOps Automation Platform
- Unified platform for product intelligence, architecture generation, workflow orchestration, DevOps automation, cost estimation, and AI-assisted decision-making.
- Tech: Java 21, Spring Boot, PostgreSQL, Redis, AI integrations, MCP architecture, Microservices.

NPC Training SaaS Platform
- Platform enabling gamers to train and customize intelligent NPC behavior through an easy-to-use interface.
- Focus: AI-powered interactions, user management, scalable backend architecture, SaaS model.

E-Commerce Platform
- Full-stack commerce platform featuring authentication, product catalog management, order processing, and secure transactions.

EXPERIENCE
Freelance Software Developer
- Built client projects from requirement gathering to delivery.
- Worked across full-stack development, deployment, maintenance, and iterative improvements.

LEARNING ROADMAP
Backend Engineering, Advanced Java, Spring Ecosystem, System Design, Distributed Systems, C++, Low-Latency Systems, Performance Engineering`;

    const blob = new Blob([resume], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Ratna-Srijan-Resume.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
});

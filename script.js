const progress = document.getElementById("scroll-progress");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const contributionGrid = document.querySelector(".contribution-grid");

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

if (contributionGrid) {
    for (let index = 0; index < 130; index += 1) {
        const cell = document.createElement("span");
        const level = levels[(index * 7 + index) % levels.length];
        if (level > 0) {
            cell.className = `level-${level}`;
        }
        contributionGrid.appendChild(cell);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    /* =====================
       SCROLL REVEAL
    ===================== */
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.2
    });

    sections.forEach(section => observer.observe(section));

    /* =====================
       MENU CLICK EFFECT
    ===================== */
    const menuLinks = document.querySelectorAll("nav a");

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            link.classList.add("active");

            setTimeout(() => {
                link.classList.remove("active");
            }, 200);
        });
    });

    /* =====================
       SCROLL PROGRESS BAR
    ===================== */
    const progressBar = document.getElementById("progress-bar");

    if (progressBar) {
        window.addEventListener("scroll", () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const progress = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = progress + "%";
        });
    }

});

/* =====================
   THEME SWITCHER
===================== */
function setTheme(theme) {
    document.body.classList.remove("dark", "blue", "purple");
    if (theme) {
        document.body.classList.add(theme);
    }
}
document.addEventListener("DOMContentLoaded", () => {

    const butterflyBtn = document.getElementById("butterflyBtn");

    if (!butterflyBtn) {
        console.error("Tombol kupu-kupu tidak ditemukan!");
        return;
    }

    butterflyBtn.addEventListener("click", () => {
        for (let i = 0; i < 8; i++) {
            createButterfly();
        }
    });

    function createButterfly() {
        const butterfly = document.createElement("div");
        butterfly.className = "butterfly";
        butterfly.innerText = "🦋";

        butterfly.style.left = Math.random() * window.innerWidth + "px";
        butterfly.style.top = window.innerHeight - 50 + "px";
        butterfly.style.animationDuration = 3 + Math.random() * 2 + "s";

        document.body.appendChild(butterfly);

        setTimeout(() => {
            butterfly.remove();
        }, 5000);
    }

});


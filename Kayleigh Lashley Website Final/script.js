// Kayleigh Lashley Portfolio - Interactive Y2K Engine

document.addEventListener("DOMContentLoaded", () => {
    const windowEl = document.getElementById("main-window");
    const btnMinimize = document.getElementById("btn-minimize");
    const btnMaximize = document.getElementById("btn-maximize");
    const btnRestore = document.getElementById("btn-restore");
    const themeToggle = document.getElementById("theme-toggle");
    const soundToggle = document.getElementById("sound-toggle");
    const clockEl = document.getElementById("taskbar-clock");
    const hitCounterEl = document.getElementById("hit-counter");

    // 1. Optional Retro Web Audio Chime (unlocked on user click)
    let soundEnabled = true;
    let audioCtx = null;

    function playBeep(freq = 520, duration = 0.06, type = "square") {
        if (!soundEnabled) return;
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            // Audio blocked or unsupported
        }
    }

    if (soundToggle) {
        soundToggle.addEventListener("click", () => {
            soundEnabled = !soundEnabled;
            soundToggle.textContent = soundEnabled ? "SFX: ON" : "SFX: OFF";
            if (soundEnabled) playBeep(660, 0.08);
        });
    }

    // 2. Y2K Theme Switcher (persists across pages)
    const themes = [
        { id: "oasis", label: "THEME: TROPICAL OASIS" },
        { id: "berry", label: "THEME: CYBER BERRY" },
        { id: "gameboy", label: "THEME: 8-BIT POCKET" }
    ];
    let savedTheme = localStorage.getItem("kl_portfolio_theme") || "oasis";
    let themeIndex = Math.max(0, themes.findIndex((t) => t.id === savedTheme));

    function applyTheme(idx) {
        const current = themes[idx];
        if (current.id === "oasis") {
            document.body.removeAttribute("data-theme");
        } else {
            document.body.setAttribute("data-theme", current.id);
        }
        if (themeToggle) themeToggle.textContent = current.label;
        localStorage.setItem("kl_portfolio_theme", current.id);
    }
    applyTheme(themeIndex);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            themeIndex = (themeIndex + 1) % themes.length;
            applyTheme(themeIndex);
            playBeep(587.33, 0.07);
        });
    }

    // 3. Window Controls (Minimize / Maximize / Restore)
    if (btnMinimize) {
        btnMinimize.addEventListener("click", () => {
            windowEl.classList.toggle("is-minimized");
            playBeep(330, 0.07);
        });
    }

    if (btnMaximize) {
        btnMaximize.addEventListener("click", () => {
            windowEl.classList.remove("is-minimized");
            windowEl.classList.toggle("is-maximized");
            playBeep(493.88, 0.07);
        });
    }

    if (btnRestore) {
        btnRestore.addEventListener("click", () => {
            windowEl.classList.remove("is-minimized", "is-maximized");
            windowEl.scrollIntoView({ behavior: "smooth" });
            playBeep(440, 0.07);
        });
    }

    // 4. Live Taskbar Clock
    function updateClock() {
        if (!clockEl) return;
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 5. Persistent Visitor Counter
    if (hitCounterEl) {
        let visits = parseInt(localStorage.getItem("kl_portfolio_visits") || "1337", 10);
        visits += 1;
        localStorage.setItem("kl_portfolio_visits", String(visits));
        hitCounterEl.textContent = "VISITORS: " + String(visits).padStart(6, "0");
    }

    // 6. Scroll Reveal & Active Nav Highlighting
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll("nav a");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
            }
        });
    }, { threshold: 0.1 });

    sections.forEach((sec) => revealObserver.observe(sec));



    navLinks.forEach((link) => {
        link.addEventListener("click", () => playBeep(523.25, 0.05));
    });

    // 7. Typewriter Hero Subtitle Effect
    const typewriterEl = document.getElementById("hero-typewriter");
    if (typewriterEl) {
        const fullText = typewriterEl.getAttribute("data-text") || "";
        typewriterEl.textContent = "";
        let i = 0;
        const timer = setInterval(() => {
            typewriterEl.textContent += fullText.charAt(i);
            i += 1;
            if (i >= fullText.length) {
                clearInterval(timer);
            }
        }, 22);
    }

    // 8. Interactive Artwork Lightbox Modal
    const modal = document.getElementById("artwork-modal");
    const modalImg = document.getElementById("modal-img");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalClose = document.getElementById("modal-close");
    const modalPrev = document.getElementById("modal-prev");
    const modalNext = document.getElementById("modal-next");

    const artCards = Array.from(document.querySelectorAll("[data-artwork]"));
    let activeArtIndex = 0;

    function openArtwork(index) {
        activeArtIndex = (index + artCards.length) % artCards.length;
        const card = artCards[activeArtIndex];
        const img = card.querySelector("img");
        modalImg.src = img.getAttribute("src");
        modalImg.alt = img.getAttribute("alt");
        modalTitle.textContent = card.getAttribute("data-title") || img.alt;
        modalDesc.textContent = card.getAttribute("data-desc") || "";
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        playBeep(659.25, 0.07);
    }

    function closeArtwork() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        playBeep(392.0, 0.06);
    }

    artCards.forEach((card, idx) => {
        card.addEventListener("click", () => openArtwork(idx));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openArtwork(idx);
            }
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeArtwork);
    if (modalPrev) modalPrev.addEventListener("click", () => openArtwork(activeArtIndex - 1));
    if (modalNext) modalNext.addEventListener("click", () => openArtwork(activeArtIndex + 1));

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeArtwork();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (!modal || !modal.classList.contains("open")) return;
        if (e.key === "Escape") closeArtwork();
        if (e.key === "ArrowLeft") openArtwork(activeArtIndex - 1);
        if (e.key === "ArrowRight") openArtwork(activeArtIndex + 1);
    });

    // 9. Interactive Contact Form Handler
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const senderName = document.getElementById("sender-name").value.trim() || "Friend";
            const senderEmail = document.getElementById("sender-email").value.trim();
            const senderMsg = document.getElementById("sender-message").value.trim();

            playBeep(523.25, 0.07);
            setTimeout(() => playBeep(659.25, 0.07), 80);
            setTimeout(() => playBeep(783.99, 0.12), 160);

            formFeedback.innerHTML = `TRANSMISSION SENT! Thanks, <strong>${escapeHtml(senderName)}</strong>! Your message is ready to send via your mail client or directly to <a href="mailto:kayleigh@example.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(senderName)}&body=${encodeURIComponent(senderMsg + "\n\nFrom: " + senderEmail)}" class="contact-link">kayleigh@example.com</a>.`;
            formFeedback.classList.add("show");
            contactForm.reset();
        });
    }

    function escapeHtml(str) {
        const div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }
});

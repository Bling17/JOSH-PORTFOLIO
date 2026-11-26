const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
        const icon = menuBtn.querySelector("i");
        if (nav.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });

    const navLinks = nav.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            const icon = menuBtn.querySelector("i");
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        });
    });
}

const creativeVideos = document.querySelectorAll(".creative-player video");
creativeVideos.forEach((video) => {
    const player = video.closest(".creative-player");
    const playButton = player.querySelector(".creative-play-button");
    const playbackStatus = player.querySelector(".creative-play-status");

    if (!video || !playButton || !playbackStatus) return;

    playButton.addEventListener("click", () => {
        playbackStatus.textContent = "";
        video.play().catch(() => {
            playButton.hidden = false;
            playbackStatus.textContent = "Playback could not start. Check that the MP4 file is present and try again.";
        });
    });

    video.addEventListener("play", () => {
        playButton.hidden = true;
        playbackStatus.textContent = "";
    });

    video.addEventListener("ended", () => {
        playButton.hidden = false;
    });

    video.addEventListener("error", () => {
        playButton.hidden = false;
        playbackStatus.textContent = `Video unavailable. Add ${video.getAttribute("src")} to enable playback.`;
    });
});

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll("nav a");

function updateActiveNavigation() {
    let currentSection = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 180;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);

const header = document.querySelector("header");

function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 50);
}

window.addEventListener("scroll", updateHeader);
window.addEventListener("load", updateHeader);

const topBtn = document.getElementById("topBtn");
if (topBtn) {
    window.addEventListener("scroll", () => {
        topBtn.style.display = window.scrollY > 500 ? "flex" : "none";
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const typingElement = document.getElementById("typing");
if (typingElement) {
    const words = [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "AI Video Creator"
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];
        const visibleText = deleting
            ? currentWord.substring(0, characterIndex)
            : currentWord.substring(0, characterIndex + 1);

        typingElement.textContent = visibleText;
        characterIndex += deleting ? -1 : 1;

        if (!deleting && characterIndex >= currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }

        if (deleting && characterIndex <= 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            characterIndex = 0;
        }

        const speed = deleting ? 55 : 110;
        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

const contactForm = document.getElementById("contactForm");
const contactSubmit = document.getElementById("contactSubmit");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = new FormData(contactForm);

        contactSubmit.disabled = true;
        contactSubmit.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <span>Sending...</span>
        `;

        if (formStatus) {
            formStatus.textContent = "";
            formStatus.className = "form-status";
        }

        try {
            const response = await fetch("https://formspree.io/f/xqpzbgnd", {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                if (formStatus) {
                    formStatus.textContent = "✓ Message sent successfully! I'll get back to you soon.";
                    formStatus.classList.add("success");
                }

                contactForm.reset();
                contactSubmit.innerHTML = `
                    <i class="fas fa-check"></i>
                    <span>Message Sent</span>
                `;

                setTimeout(() => {
                    contactSubmit.innerHTML = `
                        <i class="fas fa-paper-plane"></i>
                        <span>Send Message</span>
                    `;
                    contactSubmit.disabled = false;
                }, 4000);
            } else {
                throw new Error("Form submission failed.");
            }
        } catch (error) {
            if (formStatus) {
                formStatus.textContent = "Something went wrong. Please try again or email me directly.";
                formStatus.classList.add("error");
            }

            contactSubmit.innerHTML = `
                <i class="fas fa-paper-plane"></i>
                <span>Send Message</span>
            `;
            contactSubmit.disabled = false;
        }
    });
}

const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

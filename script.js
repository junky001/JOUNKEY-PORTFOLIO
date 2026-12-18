// =====================================
// SELECT ELEMENTS
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

// =====================================
// MOBILE MENU
// =====================================

function closeMenu() {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
    const isOpen = navLinks.classList.toggle("active");
    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
}

menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMenu();
});

navItems.forEach(function (item) {
    item.addEventListener("click", closeMenu);
});

document.addEventListener("click", function (e) {
    if (navLinks.classList.contains("active")) {
        const insideMenu = navLinks.contains(e.target);
        const insideBtn = menuBtn.contains(e.target);
        if (!insideMenu && !insideBtn) closeMenu();
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
        closeMenu();
        menuBtn.focus();
    }
});

window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && navLinks.classList.contains("active")) {
        closeMenu();
    }
});


// =====================================
// TYPING ANIMATION (always runs)
// =====================================

const typingText = document.getElementById("typing-text");

const words = [
    "Developer",
    "Graphic Designer",
    "Video Editor",
    "Creative Thinker"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;
let typingTimer = null;
let typingRunning = false;

function typeEffect() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentWord.substring(0, characterIndex);

    let speed = deleting ? 55 : 110;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1400;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 350;
    }

    typingTimer = setTimeout(typeEffect, speed);
}

function startTyping() {
    if (typingRunning) return;
    typingRunning = true;
    typeEffect();
}

function stopTyping() {
    typingRunning = false;
    clearTimeout(typingTimer);
}

// Start immediately on load
startTyping();

// Pause when tab hidden, resume when visible
document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
        stopTyping();
    } else {
        startTyping();
    }
});


// =====================================
// SKILLS PROGRESS ANIMATION
// =====================================

const skillsSection = document.querySelector("#skills");
const skillBars = document.querySelectorAll(".skill-progress-fill");

if (skillsSection && skillBars.length) {
    const skillObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    skillBars.forEach(function (bar) {
                        const level = bar.dataset.level;
                        bar.style.width = level + "%";
                    });
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.25 }
    );

    skillObserver.observe(skillsSection);
}


// =====================================
// SCROLL-REVEAL ANIMATIONS
// =====================================

const revealEls = document.querySelectorAll(".reveal, .reveal-card");

if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
        revealObserver.observe(el);
    });
}


// =====================================
// ACTIVE NAV LINK ON SCROLL
// =====================================

const sections = document.querySelectorAll("section[id]");
const navLinksAll = document.querySelectorAll(".nav-links a");

if (sections.length && navLinksAll.length) {
    const navObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute("id");

                    navLinksAll.forEach(function (link) {
                        const isCurrent = link.getAttribute("href") === "#" + currentId;
                        link.classList.toggle("active", isCurrent);
                        if (isCurrent) {
                            link.setAttribute("aria-current", "page");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                }
            });
        },
        {
            rootMargin: "-45% 0px -50% 0px",
            threshold: 0
        }
    );

    sections.forEach(function (sec) {
        navObserver.observe(sec);
    });
}


// =====================================
// BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
    }

    formStatus.textContent = "Sending your message...";
    formStatus.className = "";

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(
            "https://formspree.io/f/mbgoeooz",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        const result = await response.json();

        if (response.ok) {
            formStatus.textContent = "Message sent successfully! Thank you.";
            formStatus.className = "success";
            contactForm.reset();
        } else if (result.errors) {
            formStatus.textContent = result.errors
                .map(function (error) { return error.message; })
                .join(" ");
            formStatus.className = "error";
        } else {
            formStatus.textContent =
                "Submission failed. Please try again or email me directly.";
            formStatus.className = "error";
        }

    } catch (error) {
        console.error("Submission error:", error);
        formStatus.textContent =
            "Network error. Please check your connection.";
        formStatus.className = "error";

    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";
        }
    }
});

// SELECT HTML ELEMENTS

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

// MOBILE MENU FUNCTIONALITY

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// TYPING ANIMATION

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

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, characterIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    else if (deleting && characterIndex === 0) {
        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

// START ANIMATION

typeEffect();

// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// SKILLS PROGRESS ANIMATION

const skillsSection = document.querySelector("#skills");

const skillBars = document.querySelectorAll(
    ".skill-progress-fill"
);

const skillObserver = new IntersectionObserver(
    function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                skillBars.forEach(function(bar) {

                    const level = bar.dataset.level;

                    bar.style.width = level + "%";

                });

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.3
    }
);

skillObserver.observe(skillsSection);


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    formStatus.textContent = "Sending your message...";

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

        console.log("Formspree response:", result);
        console.log("Detailed errors:", JSON.stringify(result.errors, null, 2));
        console.log("HTTP status:", response.status);

        if (response.ok) {
            formStatus.textContent =
                "Message sent successfully! Thank you.";

            contactForm.reset();
        } else if (result.errors) {
            formStatus.textContent = result.errors
                .map(error => error.message)
                .join(" ");

        } else {
            formStatus.textContent =
                "Submission failed. Check the browser console for details.";
        }

    } catch (error) {
        console.error("Submission error:", error);

        formStatus.textContent =
            "Network error. Please check your connection.";
    }
});


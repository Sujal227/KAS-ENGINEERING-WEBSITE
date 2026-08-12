// =========================================
// REGISTER GSAP PLUGIN
// =========================================

gsap.registerPlugin(ScrollTrigger);

// =========================================
// LENIS
// =========================================

const lenis = new Lenis({
    autoRaf: true,
    duration: 1.2,
    smoothWheel: true
});

// Sync ScrollTrigger with Lenis
lenis.on("scroll", ScrollTrigger.update);

// =========================================
// PAGE LOAD ANIMATION
// =========================================

window.addEventListener("load", () => {

    const tl = gsap.timeline();

    tl.to(".loading-bar span", {
        width: "100%",
        duration: 1.2,
        ease: "power2.out"
    })

    .to("#loader", {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut"
    })

    .set("#loader", {
        display: "none"
    })

    .from(".navbar", {
        y: -100,
        opacity: 0,
        duration: 0.8
    })

    .from(".hero-tag", {
        y: 30,
        opacity: 0,
        duration: 0.6
    }, "-=0.3")

    .from(".hero-left h1", {
        y: 80,
        opacity: 0,
        duration: 0.8
    }, "-=0.3")

    .from(".hero-desc", {
        y: 40,
        opacity: 0,
        duration: 0.6
    }, "-=0.4")

    .from(".hero-buttons a", {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5
    }, "-=0.2");

});

// =========================================
// NAVBAR SCROLL EFFECT
// =========================================

const navbar = document.querySelector(".navbar");

lenis.on("scroll", ({ scroll }) => {

    if (scroll > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

// =========================================
// SECTION REVEAL
// =========================================

gsap.utils.toArray(".reveal").forEach((section) => {

    gsap.from(section, {

        y: 80,
        opacity: 0,
        duration: 1,

        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }

    });

});

// =========================================
// HERO PARALLAX
// =========================================

gsap.to("#hero", {

    backgroundPosition: "50% 60%",

    ease: "none",

    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }

});

gsap.from(".service-card", {

    opacity: 0,

    y: 60,

    duration: 0.8,

    stagger: 0.15,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".services-grid",

        start: "top 80%",

        toggleActions: "play none none reverse",

        invalidateOnRefresh: true

    }

});

gsap.from(".about-left",{

    x:-80,

    opacity:0,

    duration:1,

    scrollTrigger:{

        trigger:"#about",

        start:"top 75%"

    }

});

gsap.from(".about-right",{

    x:80,

    opacity:0,

    duration:1,

    scrollTrigger:{

        trigger:"#about",

        start:"top 75%"

    }

});

gsap.from(".about-card",{

    y:60,

    opacity:0,

    duration:1,

    delay:.4,

    ease:"power3.out",

    scrollTrigger:{

        trigger:"#about",

        start:"top 75%"

    }

});

gsap.from(".project-card",{

    y:80,

    opacity:0,

    stagger:.2,

    duration:.8,

    scrollTrigger:{

        trigger:"#projects",

        start:"top 75%"

    }

});

// =========================================
// PROJECTS ANIMATION
// =========================================

gsap.utils.toArray(".project").forEach((project) => {

    gsap.from(project, {

        opacity: 0,

        y: 100,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {

            trigger: project,

            start: "top 75%",

            toggleActions: "play none none reverse"

        }

    });

});

gsap.utils.toArray(".project-image img").forEach((image) => {

    gsap.from(image, {

        scale: 1.2,

        duration: 1.5,

        ease: "power2.out",

        scrollTrigger: {

            trigger: image,

            start: "top 80%",

            scrub: 1

        }

    });

});

gsap.utils.toArray(".project-info").forEach((info) => {

    gsap.from(info, {

        x: 80,

        opacity: 0,

        duration: 0.9,

        ease: "power3.out",

        scrollTrigger: {

            trigger: info,

            start: "top 80%"

        }

    });

});

gsap.from("#contact .contact-left",{

    x:-80,

    opacity:0,

    duration:1,

    scrollTrigger:{
        trigger:"#contact",
        start:"top 75%"
    }

});

gsap.from("#contact .contact-right",{

    x:80,

    opacity:0,

    duration:1,

    scrollTrigger:{
        trigger:"#contact",
        start:"top 75%"
    }

});

// =========================================
// BACK TO TOP
// =========================================

document
.getElementById("backToTop")
.addEventListener("click", () => {

    lenis.scrollTo(0);

});

window.addEventListener("scroll",()=>{

    let scroll =
        window.scrollY;

    let height =
        document.documentElement.scrollHeight -
        window.innerHeight;

    let percent =
        (scroll/height)*100;

    document.getElementById("progress-bar").style.width =
        percent+"%";

});

// =========================================
// DISCUSS YOUR PROJECT
// =========================================

document.querySelectorAll(".project-btn").forEach((button) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        const contactSection = document.querySelector("#contact");

        if (!contactSection) return;

        lenis.scrollTo(contactSection);

    });

});

// =========================================
// EMAILJS CONTACT FORM
// =========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const submitButton =
            contactForm.querySelector('button[type="submit"]');

        const originalText =
            submitButton.textContent;

        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

        emailjs.sendForm(
            "service_0sed79k",
            "template_duzttgh",
            contactForm
        )

        .then(() => {

            alert("Your enquiry has been sent successfully!");

            contactForm.reset();

            submitButton.textContent = "Message Sent!";

            setTimeout(() => {

                submitButton.textContent = originalText;

                submitButton.disabled = false;

            }, 2500);

        })

        .catch((error) => {

            console.error("EmailJS Error:", error);

            alert(
                "Sorry, your message could not be sent. Please try again."
            );

            submitButton.textContent = originalText;

            submitButton.disabled = false;

        });

    });

}

// =========================================
// LIGHT / DARK MODE
// =========================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    // Load saved theme
    const savedTheme = localStorage.getItem("kas-theme");

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        themeToggle.textContent = "☀️";

    }


    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const isLight =
            document.body.classList.contains("light-mode");


        if (isLight) {

            themeToggle.textContent = "☀️";

            localStorage.setItem(
                "kas-theme",
                "light"
            );

        } else {

            themeToggle.textContent = "🌙";

            localStorage.setItem(
                "kas-theme",
                "dark"
            );

        }

    });

}
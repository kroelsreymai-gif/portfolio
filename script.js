/* =========================
   CURSOR GLOW EFFECT
========================= */

const glow = document.querySelector(".cursor-glow");

if (glow) {

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

}


/* =========================
   FLOATING STICKERS PARALLAX
========================= */

const stickers = document.querySelectorAll(".about-sticker");

document.addEventListener("mousemove", (e) => {

    stickers.forEach((sticker, index) => {

        const speed = (index + 1) * 0.02;

        const x = (window.innerWidth / 2 - e.pageX) * speed;
        const y = (window.innerHeight / 2 - e.pageY) * speed;

        sticker.style.transform = ' translate(${x}px, ${y}px)';

    });

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    reveals.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("active");

        } else {

            element.classList.remove("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);


/* =========================
   SMOOTH SCROLL NAVBAR
========================= */

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================
   SKILL CARD HOVER EFFECT
========================= */

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform = 'rotateX(${-(y-rect.height/2)/20}deg) rotateY(${(x-rect.width/2)/20}deg)';

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "rotateX(0) rotateY(0)";

    });

});
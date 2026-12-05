// script.js - tagline, slider and button animation

// 1. Rotating tagline (Home page only)
const tagline = document.getElementById("tagline");

if (tagline !== null) {
    const lines = [
        "Branded Products on Offers",
        "Shop Smart... Save Smart!",
        "Quality Bhi... Savings Bhi!",
        "Kapde se Kirana tak, Sab Kuch Discount Par!",
        "Zyada Bachat... Zyada Khushiyan!"
    ];
    let lineIndex = 0;

    setInterval(function () {
        lineIndex = (lineIndex + 1) % lines.length;
        tagline.textContent = lines[lineIndex];
    }, 3000);
}

// 2. Deals slider (Home page only)
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let current = 0;

    // show one slide and hide the others
    function showSlide(number) {
        for (const slide of slides) {
            slide.classList.remove("show");
        }
        slides[number].classList.add("show");
    }

    document.getElementById("next-button").addEventListener("click", function () {
        current = (current + 1) % slides.length;
        showSlide(current);
    });

    document.getElementById("prev-button").addEventListener("click", function () {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    });

    // automatic sliding every 4 seconds
    setInterval(function () {
        current = (current + 1) % slides.length;
        showSlide(current);
    }, 4000);
}

// 3. Buttons pop whenever the page is scrolled
const allButtons = document.querySelectorAll(".btn-big, .small-btn");
let waiting = false;

window.addEventListener("scroll", function () {
    if (waiting === false) {
        waiting = true;
        for (const button of allButtons) {
            button.classList.add("pop");
        }
        // remove the class after the animation so it can play again
        setTimeout(function () {
            for (const button of allButtons) {
                button.classList.remove("pop");
            }
            waiting = false;
        }, 700);
    }
});

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
    }, 800);
});





const header = document.querySelector(".header");
const background = document.querySelector(".background");

window.addEventListener("scroll", function () {

    const rect = header.getBoundingClientRect();
    const screenHeight = window.innerHeight;

    let progress = 1 - (rect.top / screenHeight);

    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;

    /* IMAGE UNIQUEMENT */
    let imageProgress = Math.max((progress - 0.5) * 2, 0);

    background.style.opacity = imageProgress;
    background.style.transform = `scale(${1.2 - imageProgress * 0.2})`;

});







const cards = document.querySelectorAll(".story-card");
const origine = document.querySelector(".origine");

window.addEventListener("scroll", () => {

    const rect = origine.getBoundingClientRect();
    const totalScroll = origine.offsetHeight - window.innerHeight;

    let progress = (-rect.top / totalScroll);

    progress = Math.max(0, Math.min(progress, 1));

    let index;

    if (progress < 0.15) {
        index = 0;
    }
    else if (progress < 0.30) {
        index = 1;
    }
    else if (progress < 0.45) {
        index = 2;
    }
    else if (progress < 0.60) {
        index = 3;
    }
    else if (progress < 0.75) {
        index = 4;
    }
    else {
        index = 5; /* dernière phrase reste plus longtemps */
    }

    cards.forEach(card => card.classList.remove("active"));
    cards[index].classList.add("active");

});




const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.3
});

timelineItems.forEach((item) => {
    timelineObserver.observe(item);
});




const citation = document.querySelector(".citation-content");

const citationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            citation.classList.add("show");
        }
    });
}, {
    threshold: 0.4
});

citationObserver.observe(citation);

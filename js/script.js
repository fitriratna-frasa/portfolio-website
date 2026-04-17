const words = ["UI/UX Designer", "Web Development"];

let i = 0;
let j = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[i];

    j = isDeleting ? j - 1 : j + 1;

    document.getElementById("typed-text").textContent =
        currentWord.substring(0, j);

    if (!isDeleting && j === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);
}

document.addEventListener("DOMContentLoaded", typeEffect);
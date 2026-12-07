const images = [
    "images/bmw1.jpg",
    "images/audi.jpg",
    "images/benz1.jpg"
];

let index = 0;

const slide = document.getElementById("slide");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const dots = document.querySelectorAll(".dot");

function updateSlide() {

    slide.src = images[index];

    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    dots[index].classList.add("active");
}

next.addEventListener("click", function() {

    index++;

    if (index === images.length) {
        index = 0;
    }

    updateSlide();
});

prev.addEventListener("click", function() {

    index--;

    if (index < 0) {
        index = images.length -1;
    }

    updateSlide();
});
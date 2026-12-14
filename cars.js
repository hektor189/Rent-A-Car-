
const filterButtons = document.querySelectorAll(".filter-btn");
const carCards = document.querySelectorAll(".car-card");
const rentButtons = document.querySelectorAll(".rent-btn");

// Filter cars by category

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        carCards.forEach(function(car) {

            if (category === "all" || car.dataset.category === category) {

                car.style.display = "";

            } else {

                car.style.display = "none";

            }

        });

    });

});


// Rental request

rentButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const car = button.closest(".car-card");
        const carName = car.querySelector("h3").textContent;

        const subject = "Rental request - " + carName;

        const message =
            "Hello, I am interested in renting the " +
            carName +
            ". Please let me know its availability.";

        window.location.href =
            "mailto:Rentacarprishtina@gmail.com?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(message);

    });

});

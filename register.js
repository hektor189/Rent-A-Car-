const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const showPassword = document.getElementById("showPassword");
const showConfirmPassword = document.getElementById("showConfirmPassword");

const form = document.getElementById("registerForm");


showPassword.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        showPassword.textContent = "Hide";
    } else {
        password.type = "password";
        showPassword.textContent = "Show";
    }
});

showConfirmPassword.addEventListener("click", function() {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        showConfirmPassword.textContent = "Hide";
    } else {
        confirmPassword.type = "password";
        showConfirmPassword.textContent = "Show";
    }
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const errorMessage = document.getElementById("errorMessage");

    if (password.value !== confirmPassword.value) {
        errorMessage.textContent = "Passwords do not match.";
        return;
    }

    errorMessage.textContent = "";

    alert("Form validated successfully!");
});
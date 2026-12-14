const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const form = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

showPassword.addEventListener("click" , function(){
   if(password.type === "password"){
    password.type= "text";
    showPassword.textContent = "Hide";

    } else{
           password.type= "password";
    showPassword.textContent = "Show";
    }
    
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!password.value) {
        errorMessage.textContent = "Password not provided!";
        return;
    }
    errorMessage.textContent = "";
    window.location.href ="index.html"
  
});
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const form = document.getElementById("loginForm");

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

    if (!password) {
        errorMessage.textContent = "Password not provided!";
        return;
    }
    window.location.href ="index.html"
  
});
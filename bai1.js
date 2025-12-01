function login() {
    
    let username = document.getElementById("username");
    let password = document.getElementById("password");

    
    let userError = document.getElementById("userError");
    let passError = document.getElementById("passError");
    let welcomeMsg = document.getElementById("welcomeMsg");
    let invalidMsg = document.getElementById("invalidMsg");

    
    userError.innerText = "";
    passError.innerText = "";
    welcomeMsg.innerText = "";
    invalidMsg.innerText = "";
    username.classList.remove("error-border");
    password.classList.remove("error-border");

    let isValid = true;

    
    if (username.value.trim() === "") {
        userError.innerText = "Username must not be empty.";
        username.classList.add("error-border");
        isValid = false;
    }

    
    if (password.value.length < 6) {
        passError.innerText = "Password must be at least 6 characters.";
        password.classList.add("error-border");
        isValid = false;
    }

   
    if (isValid) {
        welcomeMsg.innerText = "Welcome, " + username.value + "!";
    } else {
        
        username.value = "";
        password.value = "";
        invalidMsg.innerText = "Invalid credentials. Please try again.";
    }
}

function toggleLoginPassword() {
    let pass = document.getElementById("loginPassword");
    pass.type = pass.type === "password" ? "text" : "password";
}

// Login validation
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();

    // Error fields
    let emailErr = document.getElementById("loginEmailError");
    let passErr = document.getElementById("loginPasswordError");

    emailErr.textContent = "";
    passErr.textContent = "";

    // Email checks
    if (email === "") {
        emailErr.textContent = "Email cannot be empty!";
        return false;
    }
    if (!email.includes("@") || !email.includes(".")) {
        emailErr.textContent = "Enter a valid email!";
        return false;
    }

    // Password checks
    if (password === "") {
        passErr.textContent = "Password cannot be empty!";
        return false;
    }
    if (password.length < 6) {
        passErr.textContent = "Password must be at least 6 characters!";
        return false;
    }

    localStorage.setItem("isLoggedIn", "true");
    alert("Login Successful!");
    window.location.href = "index1.html";
}
// function togglePassword() {
//     let pass = document.getElementById("password");
//     pass.type = pass.type === "password" ? "text" : "password";
// }

// document.getElementById("loginForm").addEventListener("submit", function(event){
//     event.preventDefault();

//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value.trim();

//     if(email === "" || password === ""){
//         document.getElementById("error").innerText = "Please fill all fields!";
//         return;
//     }

//     // Save login status
//     localStorage.setItem("isLoggedIn", "true");

//     // Redirect to HOME PAGE
//     window.location.href = "index1.html";
// });

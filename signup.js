function toggleSignupPassword() {
    let pass = document.getElementById("signupPassword");
    pass.type = pass.type === "password" ? "text" : "password";
}

function signupUser(event) {
    event.preventDefault();

    const passwordField = document.getElementById("signupPassword");
    const password = passwordField.value;

    const passwordRegex = /^(?=.[A-Za-z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%*?&]{8,12}$/;

    if (!passwordRegex.test(password)) {
        passwordField.classList.add("error");
        alert("Password must be 8 – 12 characters long and include alphabets, numbers, and special characters.");
        return false;
    } else {
        passwordField.classList.remove("error");
    }

    alert("Account Created Successfully!");
    window.location.href = "login.html";
    return true;
}
// function signupUser(event) {
//     event.preventDefault();

//     let name = document.getElementById("signupName").value;
//     let email = document.getElementById("signupEmail").value;
//     let password = document.getElementById("signupPassword").value;

//     let nameError = document.getElementById("nameError");
//     let emailError = document.getElementById("emailError");
//     let passwordError = document.getElementById("passwordError");

//     nameError.textContent = "";
//     emailError.textContent = "";
//     passwordError.textContent = "";

//     // Basic validation
//     if (name.trim() === "") {
//         nameError.textContent = "Please enter your name";
//         return false;
//     }
//     if (email.trim() === "") {
//         emailError.textContent = "Please enter your email";
//         return false;
//     }
//     if (password.trim() === "") {
//         passwordError.textContent = "Please enter a password";
//         return false;
//     }

//     // Save user data in localStorage (temporary)
//     let user = {
//         name: name,
//         email: email,
//         password: password
//     };

//     localStorage.setItem("user", JSON.stringify(user));

//     // Redirect to login page
//     alert("Signup successful! Redirecting to login...");
//     window.location.href = "login.html";

//     return true;
// }


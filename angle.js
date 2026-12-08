const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username.trim() === "" || password.trim() === "") {
        message.textContent = "Please fill in both fields.";
        return;
    }

    // Demo only: never transmit or store real passwords.
    message.textContent = "Demo login successful!";

    form.reset();
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    // Email validation
    if (!email.endsWith("@uppolice.in")) {
        message.style.color = "red";
        message.textContent = "Email must end with @uppolice.in";
        return;
    }

    // Simulate dummy API call
    message.style.color = "black";
    message.textContent = "Submitting...";

    setTimeout(() => {
        // Dummy success response
        message.style.color = "green";
        message.textContent = "Login successful!";

        // Optionally reset form
        document.getElementById("loginForm").reset();
    }, 1500);
});
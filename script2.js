function validate(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const messageDiv = document.getElementById("message");
    let message = '';

    if (!email || !password || !age) {
        messageDiv.textContent = "All fields are required.";
        return;
    }

    if (password.length < 8) {
        messageDiv.textContent = "Password must be at least 8 characters long.";
        return;
    }

    if (age < 18 || age > 100) {
        messageDiv.textContent = "Age must be between 18 and 100.";
        return;
    }

    messageDiv.textContent = "Form submitted successfully!";
}
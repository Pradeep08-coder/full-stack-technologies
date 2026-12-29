const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const formMessage = document.getElementById("formMessage");

// Display a field-specific error and highlight the input.
function showError(input, message) {
    document.getElementById(input.id + "Error").textContent = message;
    input.classList.toggle("invalid", message !== "");
}

// Validate the form fields.
function validateForm() {
    let isValid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (name.length < 2) {
        showError(nameInput, "Please enter a name with at least 2 characters.");
        isValid = false;
    } else {
        showError(nameInput, "");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError(emailInput, "Please enter a valid email address.");
        isValid = false;
    } else {
        showError(emailInput, "");
    }

    if (password.length < 8) {
        showError(passwordInput, "Password must contain at least 8 characters.");
        isValid = false;
    } else {
        showError(passwordInput, "");
    }

    if (confirmPassword === "" || confirmPassword !== password) {
        showError(confirmPasswordInput, "Passwords must match.");
        isValid = false;
    } else {
        showError(confirmPasswordInput, "");
    }

    return isValid;
}

// Form submit event: prevent page reload and validate the entered data.
form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
        formMessage.textContent = "Registration successful! All fields are valid.";
        formMessage.className = "form-message success";
        console.log("Validated registration:", {
            name: nameInput.value.trim(),
            email: emailInput.value.trim()
        });
    } else {
        formMessage.textContent = "Please correct the errors above.";
        formMessage.className = "form-message failure";
    }
});

// Clear validation messages when the form is reset.
form.addEventListener("reset", function () {
    setTimeout(function () {
        document.querySelectorAll(".error").forEach(function (element) {
            element.textContent = "";
        });

        document.querySelectorAll("input").forEach(function (input) {
            input.classList.remove("invalid");
        });

        formMessage.textContent = "";
        formMessage.className = "form-message";
    }, 0);
});

// Demonstrate input events by validating a field when the user leaves it.
[nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(function (input) {
    input.addEventListener("blur", function () {
        if (input.value.trim() !== "") {
            validateForm();
        }
    });
});

// Demonstrate click, mouseover and keyboard events.
const eventButton = document.getElementById("eventButton");
const eventText = document.getElementById("eventText");

eventButton.addEventListener("click", function () {
    eventText.textContent = "Click event detected!";
});

eventButton.addEventListener("mouseover", function () {
    eventText.textContent = "Mouseover event detected!";
});

eventButton.addEventListener("keydown", function (event) {
    eventText.textContent = "Keyboard event detected: " + event.key;
});

console.log("Day 6 - Events and Form Validation loaded successfully.");

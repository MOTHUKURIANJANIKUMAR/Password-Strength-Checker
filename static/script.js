
const passwordInput = document.getElementById("password");

const strengthText = document.getElementById("strengthText");

const strengthBar = document.getElementById("strengthBar");

const suggestionList = document.getElementById("suggestionList");

const togglePassword = document.getElementById("togglePassword");

const clearButton = document.getElementById("clearButton");

let requestNumber = 0;

// Show and hide password
togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Check password whenever user types
passwordInput.addEventListener("input", checkPassword);

async function checkPassword() {

    const password = passwordInput.value;

    const currentRequest = ++requestNumber;

    if (password.length === 0) {
        resetDisplay();
        return;
    }

    if (password.length > 256) {
        strengthText.textContent = "Maximum 256 characters";
        return;
    }

    try {

        const response = await fetch("/check", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                password: password
            })

        });

        const result = await response.json();

        if (currentRequest !== requestNumber) {
            return;
        }

        if (!response.ok) {
            strengthText.textContent = "Unable to check";
            return;
        }

        displayResult(result);

    } catch (error) {

        strengthText.textContent = "Server connection error";

    }

}

// Display password result
function displayResult(result) {

    strengthText.textContent = result.strength;

    const percentage = (result.score / 6) * 100;

    strengthBar.style.width = percentage + "%";

    const colors = {
        "Very Weak": "#dc2626",
        "Medium": "#f59e0b",
        "Strong": "#16a34a",
        "Very Strong": "#15803d"
    };

    strengthBar.style.background =
        colors[result.strength] || "#999";

    // Update password requirements
    const checkNames = {
        length: "length",
        uppercase: "uppercase",
        lowercase: "lowercase",
        number: "number",
        special: "special"
    };

    for (const key in checkNames) {

        const element = document.getElementById(checkNames[key]);

        if (result.checks[key]) {

            element.classList.add("valid");

            element.textContent = "✓ " + element.textContent.substring(2);

        } else {

            element.classList.remove("valid");

            element.textContent = "○ " + element.textContent.substring(2);

        }

    }

    // Display suggestions
    suggestionList.replaceChildren();

    if (result.suggestions.length === 0) {

        const item = document.createElement("li");
        item.textContent = "All basic requirements are satisfied.";
        suggestionList.appendChild(item);

    } else {

        result.suggestions.forEach(function (suggestion) {

            const item = document.createElement("li");

            item.textContent = suggestion;

            suggestionList.appendChild(item);

        });

    }

}

// Reset the screen
function resetDisplay() {

    strengthText.textContent = "Not Checked";

    strengthBar.style.width = "0%";

    strengthBar.style.background = "#dc2626";

    document.querySelectorAll(".requirements p").forEach(function (item) {

        item.classList.remove("valid");

        item.textContent = "○ " + item.textContent.substring(2);

    });

    suggestionList.replaceChildren();

    const item = document.createElement("li");

    item.textContent = "Enter a password to begin.";

    suggestionList.appendChild(item);

}

// Clear password
clearButton.addEventListener("click", function () {

    requestNumber++;

    passwordInput.value = "";

    resetDisplay();

    passwordInput.focus();

});
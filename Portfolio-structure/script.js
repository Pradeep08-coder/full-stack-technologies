
// P4 - Portfolio Dark Mode Toggle

const darkModeButton = document.getElementById("darkModeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    darkModeButton.textContent = "☀️ Light Mode";
}

darkModeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    darkModeButton.textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

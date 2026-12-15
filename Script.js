const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}

// Toggle Dark and Light Mode
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "🌙";
        localStorage.setItem("websiteTheme", "light");
    } else {
        themeToggle.textContent = "☀️";
        localStorage.setItem("websiteTheme", "dark");
    }

});
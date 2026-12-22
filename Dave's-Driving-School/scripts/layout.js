document.getElementById("header").innerHTML = `
    <header class="top-bar">

        <a href="./home.html" class="logo">
            Dave's Driving School
        </a>

        <nav class="nav-links">
            <a href="./home.html">Home</a>
            <a href="./price.html">Prices</a>
            <a href="./contact.html">Contact</a>
            <a href="./help.html">Help</a>
        </nav>

        <button class="theme-toggle" aria-label="Toggle dark mode">
            <img class="mode" src="../images/light-mode-icon.png" alt="">
        </button>

    </header>
`;

document.getElementById("footer").innerHTML = `
    <footer class="footer">
        <p>©2019 Dave's Driving School</p>
    </footer>
`;

const themeToggle = document.querySelector(".theme-toggle");
const modeIcon = document.querySelector(".mode");

let currentTheme = localStorage.getItem("theme") || "light";

function applyTheme() {
    document.documentElement.setAttribute("theme", currentTheme);

    themeToggle.setAttribute("aria-pressed", currentTheme === "dark");

    localStorage.setItem("theme", currentTheme);
}

themeToggle.addEventListener("click", function () {

    currentTheme = currentTheme === "light" ? "dark" : "light";

    applyTheme();

});

applyTheme();
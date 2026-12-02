// Dom Elements
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const searchForm = document.getElementById("searchForm");
const jobSearch = document.getElementById("jobSearch");
const locationInput = document.getElementById("location");
const jobType = document.getElementById("jobType");

// Dark / light 

function setThemeIcon(){
    if (themeBtn){
        themeBtn.textContent = document.body.classList.contains("dark-mode") ?  "☀️" : "🌙";
    }
}

if (localStorage.getItem("jobfinder-theme") === "dark") {
    document.body.classList.add("dark-mode");
}
setThemeIcon();


if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("jobfinder-theme", isDark ? "dark" : "light");
        setThemeIcon();
    });
}

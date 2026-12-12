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

// Mobile Menu

function closeMenu(){
    if(!navLinks || !menuBtn) return;
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
}

if ( menuBtn && navLinks){
    menuBtn.addEventListener("click", function(){
        navLinks.classList.toggle("active");
        menuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
     });

     navLinks.querySelectorAll("a").forEach(function (link){
        link.addEventListener("click",closeMenu);
     });

     window.addEventListener("resize", function () {
        if (window.innerWidth > 768) closeMenu();
     });
}

// Helpers

function safeParse(key, fallback){
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch  {
        return fallback;
    }
}

// escapeHtml

function escapeHtml(text){
    const div = document.createElement("div");
    div.textContent = text ?? "" ;
    return div.innerHTML;
}

// formatType

function formatType(type){
    return (type || "full_time")
    .replace(/_/g , "")
    .replace(/\b\w/g , function (c){
        return c.toUpperCase()
    });
}

// showMessage

function showMessage(container,text){
    container.innerHTML = `<p class = "status-message>${escapeHtml(text)}</p>`
}
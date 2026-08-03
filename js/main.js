// =====================================
// TravelHub Main JavaScript
// =====================================


// ===============================
// SERVICE TAB SWITCHING
// ===============================

const tabs = document.querySelectorAll(".tab-btn");
const forms = document.querySelectorAll(".search-form");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        const target = tab.dataset.target;

        // Remove Active Tab
        tabs.forEach(btn => {
            btn.classList.remove("active");
        });

        // Hide All Forms
        forms.forEach(form => {
            form.classList.remove("active-form");
        });

        // Active Tab
        tab.classList.add("active");

        // Show Selected Form
        document
            .getElementById(target)
            .classList.add("active-form");

    });

});


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("show");

    if (navbar.classList.contains("show")) {

        menuBtn.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});


// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "#ffffff";
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.08)";

        document.querySelectorAll(".navbar a").forEach(link => {
            link.style.color = "#222";
        });

        document.querySelector(".logo span").style.color = "#0d6efd";

    } else {

        header.style.background = "rgba(255,255,255,.10)";
        header.style.boxShadow = "none";

        document.querySelectorAll(".navbar a").forEach(link => {
            link.style.color = "#fff";
        });

        document.querySelector(".logo span").style.color = "#fff";

    }

});


// ===============================
// ACTIVE NAV LINK
// ===============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ===============================
// SEARCH BUTTON
// ===============================

forms.forEach(form => {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        if (form.id === "bus") {

            window.location.href = "buses.html";

        }

        else if (form.id === "hotel") {

            window.location.href = "hotel.html";

        }

        else if (form.id === "flight") {

            window.location.href = "flight.html";

        }

    });

});
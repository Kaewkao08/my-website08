'use strict'

const addEventOnElem = function(elum , type , callback) {
    if(elum.length > 1) {
        for(let i = 0 ; i < elum.length ; i++) {
            elum[i].addEventListener(type,callback);
        }
    } else {
        elum.addEventListener(type,callback);
    }
}

const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
}

addEventOnElem(navTogglers, "click", toggleNavbar)

const CloseNavbar = function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
}

addEventOnElem(navbarLinks, "click", CloseNavbar);

const header = document.querySelector("[data-header]");

const headerActive = function () {
    if (window.scrollY > 150) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
}

addEventOnElem(window, "scroll" , headerActive);

let lastScrollPos = 0;

const headerStricky = function () {
    if(lastScrollPos >= window.scrollY) {
        header.classList.remove("header-hide");
    } else {
        header.classList.add("header-hide");
    }

    lastScrollPos = window.scrollY
}

addEventOnElem(window, "scroll", headerStricky);

const section = document.querySelectorAll("[data-section]");

const scrollReveal = function () {
    for(let i = 0 ; i < section.length ; i++) {
        if(section[i].getBoundingClientRect().top < window.innerHeight / 2) {
            section[i].classList.add("active");
        } else {
             section[i].classList.add("active");
        }
    }
}

scrollReveal();

addEventOnElem(window, "scrollbar", scrollReveal);

const heroSlider = document.querySelector(".hero-slider");
const heroSlides = document.querySelectorAll(".hero-slider .scrollbar-item");

let heroIndex = 0;

setInterval(() => {
  heroIndex++;

  if (heroIndex >= heroSlides.length) {
    heroIndex = 0;
  }

  heroSlider.style.transform = `translateX(-${heroIndex * 100}%)`;
}, 4000); 



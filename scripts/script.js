/*
Author: Naomi Anthony
Date: 12/09/2026
File Name: script.js
Chapter 10 Update: Hamburger menu toggle function for mobile viewports.
*/

function hamburger() {
    var navlinks = document.getElementById("nav-links");
    if (navlinks.style.display === "block") {
        navlinks.style.display = "none";
    } else {
        navlinks.style.display = "block";
    }
}

// =========================
// NOVATECH HOME PAGE
// =========================

console.log("NovaTech website loaded successfully!");

/*
// Get Started button

const navButton = document.querySelector(".nav-btn");

navButton.addEventListener("click", function () {
    alert("Welcome to NovaTech Solutions!");
});


// Explore Services button

const primaryButton = document.querySelector(".primary-btn");

primaryButton.addEventListener("click", function () {
    alert("Our services section is coming soon!");
});


// View Projects button

const secondaryButton = document.querySelector(".secondary-btn");

secondaryButton.addEventListener("click", function () {
    alert("Our projects section is coming soon!");
});

*/

// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        contactForm.reset();

    });

}
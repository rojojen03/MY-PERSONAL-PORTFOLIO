
function showMessage() {
    document.getElementById("message").innerHTML =
        "Hello! Thank you for visiting my portfolio. Have a wonderful day! 💜";
}

function toggleMenu() {
    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");
}

// Close navigation menu after clicking a link
const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navbar")
            .classList.remove("active");
    });
});

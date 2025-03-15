document.addEventListener("DOMContentLoaded", function () {
    const scrollButton = document.getElementById("scrollButton");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 100) { // Si el usuario baja más de 100px
            scrollButton.style.opacity = "1";
            scrollButton.style.visibility = "visible";
        } else {
            scrollButton.style.opacity = "0";
            scrollButton.style.visibility = "hidden";
        }
    });
});
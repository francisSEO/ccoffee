document.addEventListener("DOMContentLoaded", function () {
  // 🔹 Navegación
  const navButton = document.querySelector(".nav__button");
  const closeButton = document.querySelector(".close-nav");
  const nav = document.querySelector(".nav");
  const navContent = document.querySelector(".nav__content");

  if (navButton && closeButton && nav && navContent) {
      navButton.addEventListener("click", function (event) {
          event.preventDefault();
          nav.style.display = "block";
          setTimeout(() => {
              navContent.style.display = "block";
              navContent.style.opacity = "1";
          }, 10);
      });

      closeButton.addEventListener("click", function (event) {
          event.preventDefault();
          navContent.style.opacity = "0";
          setTimeout(() => {
              navContent.style.display = "none";
              nav.style.display = "none";
          }, 300);
      });
  }



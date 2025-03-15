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

  // 🔹 Animación con Intersection Observer
  const sections = document.querySelectorAll(".section");

  if (sections.length > 0) {
      const observer = new IntersectionObserver(
          (entries) => {
              entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                      entry.target.classList.add("show");
                  }
              });
          },
          { threshold: 0.2 }
      );

      sections.forEach((section) => observer.observe(section));
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const navButton = document.querySelector(".nav__button");
  const nav = document.querySelector(".nav");
  const navContent = document.querySelector(".nav__content");
  const closeButton = document.querySelector(".close-nav");

  if (navButton && nav && navContent && closeButton) {
    // Configuración inicial
    nav.style.display = "none";
    
    // Función para abrir el menú
    const openMenu = () => {
      nav.style.display = "flex"; // Cambiado a flex
      nav.style.opacity = "1";
      document.body.style.overflow = "hidden"; // Prevenir scroll
    };

    // Función para cerrar el menú
    const closeMenu = () => {
      nav.style.opacity = "0";
      setTimeout(() => {
        nav.style.display = "none";
        document.body.style.overflow = ""; // Restaurar scroll
      }, 300);
    };

    // Event listeners
    navButton.addEventListener("click", function(e) {
      e.preventDefault();
      openMenu();
    });

    closeButton.addEventListener("click", function(e) {
      e.preventDefault();
      closeMenu();
    });

    // Cerrar menú al hacer click fuera del contenido
    nav.addEventListener("click", function(e) {
      if (e.target === nav) {
        closeMenu();
      }
    });

    // Cerrar menú con la tecla ESC
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && nav.style.display === "flex") {
        closeMenu();
      }
    });
  }
});



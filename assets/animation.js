  // Configuración del Intersection Observer
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // Añadir clase 'visible' cuando la sección entra en vista
        observer.unobserve(entry.target); // Dejar de observar la sección una vez que ha sido vista
      }
    });
  }, {
    threshold: 0.5 // La sección se considera visible cuando el 50% está en la vista
  });

  // Seleccionamos todas las secciones y las observamos
  const sections = document.querySelectorAll('.animation');
  sections.forEach(section => {
    observer.observe(section);
  });
document.addEventListener('DOMContentLoaded', function() {
    const typedTextSpan = document.getElementById("typed-text");
    if (!typedTextSpan) {
        console.error("No se encontró el elemento typed-text");
        return;
    }

    const words = [
        'CAFÉ',
        'CREATIVIDAD',
        'CAFÉ',
        'CALMA',
        'CÓRDOBA',
        'COMUNIDAD'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        console.log('Typing...');
        console.log('Word Index:', wordIndex);
        console.log('Current Word:', words[wordIndex]);
        console.log('Is Deleting:', isDeleting);

        const currentWord = words[wordIndex];

        if (isDeleting) {
            // Borrando caracteres
            charIndex--;
            typedTextSpan.textContent = currentWord.substring(0, charIndex);
        } else {
            // Escribiendo caracteres
            typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = 200;

        if (!isDeleting && charIndex === currentWord.length) {
            // Palabra completada, esperar antes de borrar
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // Iniciar el efecto
    type();
});
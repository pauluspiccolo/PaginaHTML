document.addEventListener('DOMContentLoaded', () => {

    // 1. Botón de saludo (Requisito de la rúbrica)
    const btnSaludo = document.getElementById('btnSaludo');
    btnSaludo.addEventListener('click', () => {
        alert('¡Hola! ¿Sabías que las manchas de cada jirafa son únicas, exactamente igual que las huellas dactilares humanas?');
    });

    // 2. Botón de cambio de color al azar (Requisito de la rúbrica)
    const btnColor = document.getElementById('btnColor');
    btnColor.addEventListener('click', () => {
        
        // Arreglo con colores temáticos de safari para no romper el diseño
        const coloresSafari = [
            '#fdf5e6', // Arena claro (Original)
            '#faedcb', // Amarillo pálido
            '#e9edc9', // Verde muy claro
            '#fcd5ce', // Atardecer suave
            '#ffdaaa'  // Naranja clarito
        ];
        
        // Elegimos un color al azar del arreglo
        const colorAleatorio = coloresSafari[Math.floor(Math.random() * coloresSafari.length)];
        
        // Lo aplicamos al fondo de la página
        document.body.style.backgroundColor = colorAleatorio;
    });

    // 3. Manejo de navegación para mostrar secciones
    const habitatLink = document.querySelector('a[href="#habitat"]');
    const curiosidadesLink = document.querySelector('a[href="#curiosidades"]');
    const inicioLink = document.querySelector('a[href="#inicio"]');

    const sections = document.querySelectorAll('.tarjeta-info');

    function showSection(sectionId) {
        sections.forEach(section => {
            if (section.id === sectionId) {
                section.classList.remove('oculto');
            } else {
                section.classList.add('oculto');
            }
        });
    }

    habitatLink.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('habitat');
    });

    curiosidadesLink.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('curiosidades');
    });

    inicioLink.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('inicio');
    });

});
document.addEventListener('DOMContentLoaded', (event) => {
    // Asegúrate de que el DOM esté completamente cargado
  
    // Selecciona todas las imágenes que deseas que sean clicables
    const imagenesClicables = document.querySelectorAll('.logos img');
  
    // Define las URLs a las que deseas que cada imagen redirija
    const urls = [
      'https://www.udg.mx/',
      'https://www.andares.com/',
      'https://ordena.pollopepe.com/es-MX'
    ];
  
    // Añade un evento 'click' a cada imagen
    imagenesClicables.forEach((imagen, index) => {
      imagen.addEventListener('click', () => {
        // Redirige a la URL correspondiente
        window.location.href = urls[index];
      });
    });
  });
  
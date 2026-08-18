// Ejemplo de JavaScript para abrir la Play Store o App Store

// Función para abrir la Play Store
function abrirPlayStore() {
    window.open('https://play.google.com/store/apps', '_blank');
  }
  
  // Función para abrir la App Store
  function abrirAppStore() {
    window.open('https://www.apple.com/mx/app-store/', '_blank');
  }
  
  // Agregar event listeners a tus botones
  document.querySelector('#boton-android').addEventListener('click', abrirPlayStore);
  document.querySelector('#boton-ios').addEventListener('click', abrirAppStore);
  
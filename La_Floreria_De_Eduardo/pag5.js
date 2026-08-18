// Inicializa un contador para llevar la cuenta de los formularios enviados
let formulariosEnviados = 0;

// Función para verificar si ambos formularios se han enviado y recargar la página
function verificarYRecargar() {
    if (formulariosEnviados === 2) {
        // Recarga la página
        window.location.reload();
    }
}

// Evento de envío para el formulario de suscripción
document.getElementById('form-suscripcion').addEventListener('submit', function(event) {
    event.preventDefault();
    var correo = document.getElementById('email-suscripcion').value;
    if(correo) {
        alert('Gracias por suscribirte, ' + correo + '!');
        // Incrementa el contador de formularios enviados
        formulariosEnviados++;
        // Verifica si es necesario recargar la página
        verificarYRecargar();
    } else {
        alert('Por favor, introduce tu correo electrónico para suscribirte.');
    }
});

// Evento de clic para el botón de enviar comentario
document.getElementById('btn-enviar-comentario').addEventListener('click', function() {
    var nombre = document.getElementById('nombre-usuario').value;
    var comentario = document.getElementById('nuevo-comentario').value;
    if(nombre && comentario) {
        alert('Gracias por tu comentario, ' + nombre + '!');
        // Incrementa el contador de formularios enviados
        formulariosEnviados++;
        // Verifica si es necesario recargar la página
        verificarYRecargar();
    } else {
        alert('Por favor, completa todos los campos para enviar tu comentario.');
    }
});

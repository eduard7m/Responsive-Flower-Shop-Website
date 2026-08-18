// Función para manejar el envío del formulario de contacto
function enviarFormularioContacto(event) {
    event.preventDefault(); // Evita que se recargue la página

    var nombre = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var mensaje = document.getElementById('message').value;
    
    // Validación simple de los campos
    if(nombre.trim() !== '' && mensaje.trim() !== '') {
        if (validarEmail(email)) {
            console.log('Mensaje enviado por', nombre, 'con el correo', email, ':', mensaje);
            alert('Mensaje enviado correctamente.');
            window.location.reload(); // Recargar la página
            // Aquí puedes agregar código para enviar el formulario a un servidor si lo deseas
        } else {
            alert('Por favor, ingresa un correo electrónico válido.');
        }
    } else {
        alert('Por favor, completa todos los campos antes de enviar.');
    }
}

// Función para validar el formato del correo electrónico
function validarEmail(email) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
}

// Agrega el evento de envío al formulario de contacto
document.getElementById('contact-form').addEventListener('submit', enviarFormularioContacto);

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
// Función para agregar productos al carrito
// Esta función debería estar en el archivo JS del catálogo, no en el archivo JS del carrito.
function agregarAlCarrito(idProducto) {
    // Encontrar el producto en el DOM
    const producto = document.getElementById(idProducto);
    const nombre = producto.querySelector('h3').textContent;
    const precioTexto = producto.querySelector('p:nth-of-type(2)').textContent;
    const precioLimpio = precioTexto.replace(/^\$\s*/, ''); // Eliminar el símbolo de moneda y espacios
    const precioNumerico = parseFloat(precioLimpio);

    if (isNaN(precioNumerico)) {
        console.error('El precio del producto no es un número válido:', precioTexto);
        return; // No agregar el producto si el precio no es válido
    }

    const imagen = producto.querySelector('img').src;

    // Crear un objeto con la información del producto
    const infoProducto = {
        id: idProducto,
        nombre: nombre,
        precio: precioNumerico, // Almacenar el precio como número
        imagen: imagen
    };

    // Agregar el producto al arreglo del carrito
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push(infoProducto);

    // Actualizar el carrito en el localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
}


// Función para actualizar el carrito en el localStorage
function actualizarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Función para cargar el carrito desde el localStorage al iniciar
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
    }
}

// Llamar a cargarCarrito al cargar la página
window.onload = cargarCarrito;
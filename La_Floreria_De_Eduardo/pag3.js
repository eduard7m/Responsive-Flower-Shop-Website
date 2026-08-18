document.addEventListener('DOMContentLoaded', function() {
    // Definir carritoContainer buscándolo en el DOM
    var carritoContainer = document.querySelector('.carrito-container');

    // Verificar si carritoContainer existe en el DOM
    if (carritoContainer) {
        mostrarCarrito();
    } else {
        console.error('El contenedor del carrito no se encontró en el DOM');
    }

    // Continuar con la lógica para el botón de finalizar compra
    var botonFinalizarCompra = document.getElementById('finalizar-compra');
    if (botonFinalizarCompra) {
        botonFinalizarCompra.addEventListener('click', function() {
            // Guardar el carrito en el historial antes de redirigir
            var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
            var historialCompras = JSON.parse(localStorage.getItem('historialCompras')) || [];
            historialCompras = historialCompras.concat(carrito);
            localStorage.setItem('historialCompras', JSON.stringify(historialCompras));
            
            // Limpiar el carrito
            localStorage.removeItem('carrito');
            
            // Redirigir a la página del historial de compras
            alert('Pedido completado');
            window.location.href = 'index7.html';
        });
    } else {
        console.error('El botón de finalizar compra no se encontró en el DOM');
    }
});

function mostrarCarrito() {
    var carritoContainer = document.querySelector('.carrito-container');
    if (carritoContainer) {
        const totalCarrito = document.getElementById('total-carrito');
        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        let total = 0;

        carritoContainer.innerHTML = '';

        carrito.forEach(producto => {
            const precioNumerico = parseFloat(producto.precio);
            const div = document.createElement('div');
            div.classList.add('producto-carrito');
            div.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}" class="img-pequena">
                <h3>${producto.nombre}</h3>
                <p class="precio-producto">$${!isNaN(precioNumerico) ? precioNumerico.toFixed(2) : 'Precio no disponible'}</p>
                <button class="btn-eliminar" onclick="eliminarDelCarrito('${producto.id}')">Eliminar</button>
            `;
            carritoContainer.appendChild(div);

            if (!isNaN(precioNumerico)) {
                total += precioNumerico;
            } else {
                console.error('Precio no válido para el producto:', producto.nombre);
            }
        });

        totalCarrito.textContent = `$${total.toFixed(2)}`;
    } else {
        console.error('El contenedor del carrito no se encontró en el DOM');
    }
}

function eliminarDelCarrito(idProducto) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito = carrito.filter(producto => producto.id !== idProducto);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    mostrarCarrito();
}

function agregarAlCarrito(producto) {
    const precioTexto = producto.querySelector('.precio-producto').textContent;
    const precioLimpio = precioTexto.replace(/^\$\s*/, ''); // Eliminar el símbolo de moneda y espacios
    const precioNumerico = parseFloat(precioLimpio);
    if (isNaN(precioNumerico)) {
        console.error('El precio del producto no es un número válido:', precioTexto);
        return;
    }

    const infoProducto = {
        id: producto.dataset.idProducto,
        nombre: producto.dataset.nombre,
        precio: precioNumerico,
        imagen: producto.dataset.imagen
    };

    var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push(infoProducto);
    localStorage.setItem('carrito', JSON.stringify(carrito));

    mostrarCarrito();
}

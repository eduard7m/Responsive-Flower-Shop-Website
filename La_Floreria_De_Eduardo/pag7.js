document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('historialCompras')) {
        var historialCompras = JSON.parse(localStorage.getItem('historialCompras'));

        historialCompras.forEach(function(articulo) {
            var div = document.createElement('div');
            div.classList.add('producto-historial');
            div.innerHTML = `
                <img src="${articulo.imagen}" alt="${articulo.nombre}" class="img-pequena">
                <h3>${articulo.nombre}</h3>
                <p class="precio-producto">$${articulo.precio.toFixed(2)}</p>
            `;
            document.getElementById('detalles-compras').appendChild(div);
        });
    }
});

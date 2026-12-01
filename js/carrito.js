const sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));

if (!sesion) {
    window.location.href = "index.html";
}

document.getElementById("usuario").textContent = `Hola, ${sesion.nombre}`;

document.getElementById("cerrarSesion").addEventListener("click", () => {
    sessionStorage.removeItem("sesionActiva");
    window.location.href = "index.html";
});

const tablaCarrito = document.getElementById("listaCarrito");
const textoSubtotal = document.getElementById("subtotal");
const textoIva = document.getElementById("iva");
const textoTotal = document.getElementById("total");
const btnVaciar = document.getElementById("vaciarCarrito");

// FUNCION MOSTRAR ARTICULOS Y CALCULAR SUBTOTAL E IVA
function mostrarCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carritoBelleza")) || [];
    let catalogo = JSON.parse(localStorage.getItem("productosBelleza")) || [];
    tablaCarrito.innerHTML = "";
    let subtotal = 0;

    if (carrito.length === 0) {
        tablaCarrito.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted py-4">Tu carrito está vacío.</td>
            </tr>
        `;
        textoSubtotal.textContent = "Subtotal: $0.00";
        textoIva.textContent = "IVA (16%): $0.00";
        textoTotal.textContent = "Total: $0.00";
        return;
    }

    carrito.forEach((producto, index) => {
        const precio = Number(producto.price) || 0;
        subtotal += precio;

        // Si el producto en el carrito no tiene imagen, la busca en el catálogo guardado
        const prodCatalogo = catalogo.find(p => p.id === producto.id);
        const imagen = producto.thumbnail || (prodCatalogo ? prodCatalogo.thumbnail : "");

        tablaCarrito.innerHTML += `
            <tr>
                <td class="text-center">
                    <img src="${imagen}" 
                         alt="${producto.title}" 
                         style="height: 55px; width: 55px; object-fit: contain;"
                         onerror="this.src='https://via.placeholder.com/55?text=Sin+Img'">
                </td>
                <td>${producto.title}</td>
                <td class="fw-bold" style="color: #d81b60;">$${precio.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm text-white" style="background-color: #ec407a;" onclick="eliminarDelCarrito(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    // CALCULAR IVA Y TOTAL
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    textoSubtotal.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
    textoIva.textContent = `IVA (16%): $${iva.toFixed(2)}`;
    textoTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// FUNCION QUE ELIMINA UN ARTICULO DEL CARRITO
function eliminarDelCarrito(index) {
    let carrito = JSON.parse(localStorage.getItem("carritoBelleza")) || [];
    carrito.splice(index, 1);
    localStorage.setItem("carritoBelleza", JSON.stringify(carrito));
    mostrarCarrito();
}

// BOTON DE VACIAR CARRITO
btnVaciar.addEventListener("click", () => {
    localStorage.removeItem("carritoBelleza");
    mostrarCarrito();
});

mostrarCarrito();

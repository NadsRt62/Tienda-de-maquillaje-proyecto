const sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));
if (!sesion) {
  window.location.href = "index.html";
}

document.getElementById("saludoUsuario").textContent = `Hola, ${sesion.nombre}`;

document.getElementById("btnCerrarSesion").addEventListener("click", () => {
  sessionStorage.removeItem("sesionActiva");
  window.location.href = "index.html";
});

const contenedorProductos = document.getElementById("contenedorProductos");
const buscador = document.getElementById("buscador");
const filtroDisponibles = document.getElementById("filtroDisponibles");
const contadorCarrito = document.getElementById("contadorCarrito");

let productos = [];
let carrito = JSON.parse(localStorage.getItem("carritoBelleza")) || [];

async function cargarProductos() {
  const guardados = localStorage.getItem("productosBelleza");
  if (guardados) {
    productos = JSON.parse(guardados);
    mostrarProductos(productos);
  } else {
    try {
      const respuesta = await fetch("https://dummyjson.com/products/category/beauty");
      const datos = await respuesta.json();
      productos = datos.products.map(p => ({
        id: p.id,
        title: p.title,
        price: p.price,
        stock: p.stock,
        disponible: p.stock > 0,
        thumbnail: p.thumbnail,
        description: p.description
      }));
      localStorage.setItem("productosBelleza", JSON.stringify(productos));
      mostrarProductos(productos);
    } catch (error) {
      contenedorProductos.innerHTML = `<p class="text-danger">Error al cargar los productos de la API.</p>`;
    }
  }
}

function mostrarProductos(lista) {
  contenedorProductos.innerHTML = "";
  if (lista.length === 0) {
    contenedorProductos.innerHTML = `<p class="text-muted">No se encontraron productos.</p>`;
    return;
  }

  lista.forEach((prod) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";

    const estaDisponible = prod.disponible && prod.stock > 0;

    col.innerHTML = `
      <article class="card h-100 shadow-sm border-0">
        <img src="${prod.thumbnail}" class="card-img-top" alt="${prod.title}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h2 class="h6 card-title fw-bold mb-0">${prod.title}</h2>
          </div>
          <p class="small text-muted flex-grow-1">${prod.description.slice(0, 75)}...</p>
          <p class="fs-5 fw-bold mb-2" style="color: #d81b60;">$${Number(prod.price).toFixed(2)}</p>
          <button class="btn btn-rosa btn-sm w-100"
            onclick="agregarAlCarrito(${prod.id})"
            ${!estaDisponible ? "disabled" : ""}>
            ${estaDisponible ? "Agregar al carrito" : "No disponible"}
          </button>
        </div>
      </article>
    `;
    contenedorProductos.appendChild(col);
  });
}

function aplicarFiltros() {
  const texto = buscador.value.toLowerCase();
  const soloDisp = filtroDisponibles.checked;

  const filtrados = productos.filter(p => {
    const coincideNombre = p.title.toLowerCase().includes(texto);
    const coincideDisp = soloDisp ? (p.disponible && p.stock > 0) : true;
    return coincideNombre && coincideDisp;
  });

  mostrarProductos(filtrados);
}

buscador.addEventListener("input", aplicarFiltros);
filtroDisponibles.addEventListener("change", aplicarFiltros);

function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  carrito.push({
    id: prod.id,
    title: prod.title,
    price: Number(prod.price)
  });

  localStorage.setItem("carritoBelleza", JSON.stringify(carrito));
  actualizarContador();
  alert(`"${prod.title}" agregado al carrito.`);
}

function actualizarContador() {
  contadorCarrito.textContent = carrito.length;
}

cargarProductos();
actualizarContador();
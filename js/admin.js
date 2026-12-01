//VERIFICAR ADMIN
const sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));
if (!sesion || sesion.rol !== "admin") {
  window.location.href = "index.html";
}

document.getElementById("btnCerrarSesion").addEventListener("click", () => {
  sessionStorage.removeItem("sesionActiva");
  window.location.href = "index.html";
});

const formProducto = document.getElementById("formProducto");
const tituloForm = document.getElementById("tituloForm");
const inputId = document.getElementById("prodId");
const inputTitulo = document.getElementById("titulo");
const inputPrecio = document.getElementById("precio");
const btnCancelar = document.getElementById("btnCancelar");
const tablaProductos = document.getElementById("tablaProductos");

let productos = JSON.parse(localStorage.getItem("productosBelleza")) || [];

function mostrarTabla() {
  tablaProductos.innerHTML = "";

  productos.forEach((prod) => {
    tablaProductos.innerHTML += `
      <tr>
        <td>${prod.title}</td>
        <td>$${Number(prod.price).toFixed(2)}</td>
        <td>
          <input type="checkbox" class="form-check-input" 
                 ${prod.disponible ? "checked" : ""} 
                 onchange="cambiarEstado(${prod.id})">
          <span class="ms-1 text-muted">${prod.disponible ? "Disponible" : "No disponible"}</span>
        </td>
        <td>
          <button class="btn btn-link btn-sm text-dark text-decoration-none p-0 me-3" 
                  onclick="editarProducto(${prod.id})">
            Editar
          </button>
          <button class="btn btn-link btn-sm text-danger text-decoration-none p-0" 
                  onclick="eliminarProducto(${prod.id})">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  });
}

formProducto.addEventListener("submit", (e) => {
  e.preventDefault();

  const idEditando = inputId.value;
  const titulo = inputTitulo.value.trim();
  const precio = Number(inputPrecio.value);

  if (idEditando) {
    const prod = productos.find(p => p.id == idEditando);
    if (prod) {
      prod.title = titulo;
      prod.price = precio;
    }
  } else {
    productos.push({
      id: Date.now(),
      title: titulo,
      price: precio,
      stock: 10,
      disponible: true,
      description: "Producto de maquillaje disponible en tienda.",
      thumbnail: "https://via.placeholder.com/150?text=Maquillaje"
    });
  }

  localStorage.setItem("productosBelleza", JSON.stringify(productos));
  limpiarFormulario();
  mostrarTabla();
});

function editarProducto(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  inputId.value = prod.id;
  inputTitulo.value = prod.title;
  inputPrecio.value = prod.price;
  tituloForm.textContent = "Editar Producto";
  btnCancelar.classList.remove("d-none");
}

function cambiarEstado(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  prod.disponible = !prod.disponible;
  localStorage.setItem("productosBelleza", JSON.stringify(productos));
  mostrarTabla();
}

function eliminarProducto(id) {
  productos = productos.filter(p => p.id !== id);
  localStorage.setItem("productosBelleza", JSON.stringify(productos));
  mostrarTabla();
}

function limpiarFormulario() {
  formProducto.reset();
  inputId.value = "";
  tituloForm.textContent = "Agregar Producto";
  btnCancelar.classList.add("d-none");
}

btnCancelar.addEventListener("click", limpiarFormulario);

mostrarTabla();

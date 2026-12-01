const loginForm = document.getElementById("loginForm");
const mensaje = document.getElementById("mensaje");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim().toLowerCase();
    const clave = document.getElementById("clave").value.trim();

    if (usuario === "admin" && clave === "1234") {
        sessionStorage.setItem("sesionActiva", JSON.stringify({ nombre: "Administradora", rol: "admin" }));
        window.location.href = "admin.html";
    } else if (usuario === "usuario" && clave === "1234") {
        sessionStorage.setItem("sesionActiva", JSON.stringify({ nombre: "Cliente", rol: "usuario" }));
        window.location.href = "tienda.html";
    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos";
    }
});
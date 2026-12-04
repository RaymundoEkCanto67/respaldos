let carrito = [];

document.addEventListener("DOMContentLoaded", function () {
    const controlActivo = (sessionStorage.getItem("usuarioActivo") || "").trim();
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    // Buscamos el usuario que coincida exactamente con el control activo
    const usuario = usuarios.find(u => String(u.control || "").trim() === controlActivo);

    const inputNombre = document.getElementById("checkoutNombre");
    const inputApellidoP = document.getElementById("checkoutApellidoP");
    const inputControl = document.getElementById("checkoutControl");

    // Bloqueamos siempre los campos para que no se puedan editar
    [inputNombre, inputApellidoP, inputControl].forEach(campo => {
        if (campo) {
            campo.readOnly = true;
            campo.disabled = true;
        }
    });

    if (usuario) {
        if (inputNombre) inputNombre.value = usuario.nombre || "";
        if (inputApellidoP) inputApellidoP.value = usuario.apellidoP || "";
        if (inputControl) inputControl.value = usuario.control || "";
    }
});

function agregarAlCarrito(nombreLibro, precio) {
    carrito.push({ nombre: nombreLibro, precio: precio });
    actualizarContador();
    alert(nombreLibro + " agregado al carrito.");
}

function actualizarContador() {
    document.getElementById("contadorCarrito").innerText = carrito.length;
}

function mostrarSeccion(seccion) {
    document.getElementById("seccionCatalogo").style.display = "none";
    document.getElementById("seccionCarrito").style.display = "none";
    document.getElementById("seccionComprobante").style.display = "none";

    if (seccion === "catalogo") {
        document.getElementById("seccionCatalogo").style.display = "block";
    } else if (seccion === "carrito") {
        cargarVistaCarrito();
        document.getElementById("seccionCarrito").style.display = "block";
    }
}

function cargarVistaCarrito() {
    let lista = document.getElementById("listaCarrito");
    lista.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
        lista.innerHTML = '<li class="list-group-item text-center text-muted">El carrito está vacío.</li>';
        document.getElementById("totalPagar").innerText = "$0.00 MXN";
        return;
    }

    carrito.forEach((item) => {
        total += item.precio;
        let li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `${item.nombre} <span class="badge bg-success rounded-pill">$${item.precio}.00 MXN</span>`;
        lista.appendChild(li);
    });

    document.getElementById("totalPagar").innerText = `$${total}.00 MXN`;
}

function procesarCompra(event) {
    event.preventDefault();

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    const controlActivo = (sessionStorage.getItem("usuarioActivo") || "").trim();
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const usuario = usuarios.find(u => String(u.control || "").trim() === controlActivo);

    let nombre = (usuario && usuario.nombre) || document.getElementById("checkoutNombre").value;
    let apellido = (usuario && usuario.apellidoP) || document.getElementById("checkoutApellidoP").value;
    let control = (usuario && usuario.control) || document.getElementById("checkoutControl").value;
    let pago = document.getElementById("metodoPago").value;
    let totalTexto = document.getElementById("totalPagar").innerText;

    document.getElementById("compNombreUsuario").innerText = nombre + " " + apellido;
    document.getElementById("compControlUsuario").innerText = control;
    document.getElementById("compMetodoPago").innerText = pago;
    document.getElementById("compTotal").innerText = totalTexto;

    document.getElementById("seccionCarrito").style.display = "none";
    document.getElementById("seccionComprobante").style.display = "block";
}

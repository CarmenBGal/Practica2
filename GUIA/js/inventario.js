const inventario = [];

function agregarProducto(nombre, precio, cantidad) {
    const nuevoProducto = {
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    };
    inventario.push(nuevoProducto);
    console.log(`Producto "${nombre}" agregado.`, inventario);
}

function calcularInversionTotal() {
    let total = 0;
    for (let i = 0; i < inventario.length; i++) {
        total += inventario[i].precio * inventario[i].cantidad;
    }
    return total;
}
const boton = document.getElementById("btnAgregar");
const displayTotal = document.getElementById("totalDisplay");
boton.addEventListener("click", function() {
    // Captura los valores de los inputs en el momento del click
    const nombreVal = document.getElementById("nombre").value;
    const precioVal = parseFloat(document.getElementById("precio").value);
    const cantidadVal = parseInt(document.getElementById("cantidad").value);

    // Valida que no estén vacíos
    if (nombreVal && precioVal && cantidadVal) {
        // llama a las funciones
        agregarProducto(nombreVal, precioVal, cantidadVal);
        
        // Calcula y actualiza el texto en el HTML
        const totalFinal = calcularInversionTotal();
        displayTotal.innerText = totalFinal.toFixed(2);

        //Limpia los campos después de agregar
        document.getElementById("nombre").value = "";
        document.getElementById("precio").value = "";
        document.getElementById("cantidad").value = "";
    } else {
        alert("Por favor, llena todos los campos correctamente.");
    }
});
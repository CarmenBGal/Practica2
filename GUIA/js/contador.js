const numeroDisplay = document.getElementById('numero');
const btnIncrementar = document.getElementById('btnIncrementar');

let contador = localStorage.getItem('contador_valor') || 0;

// Muestra el valor recuperado en el HTML inmediatamente
numeroDisplay.textContent = contador;
btnIncrementar.addEventListener('click', () => {
    // Incrementa la variable
    contador++;

    // Actualiza el texto en pantalla
    numeroDisplay.textContent = contador;

    // Guardar el nuevo valor en localStorage guarda todo como string o sea (texto)
    localStorage.setItem('contador_valor', contador);
});
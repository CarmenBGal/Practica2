const campo = document.getElementById("campoTexto");

campo.addEventListener("keydown", function(evento) {
    console.log("Tecla: " + evento.key + "  Codigo: " + evento.code);
});
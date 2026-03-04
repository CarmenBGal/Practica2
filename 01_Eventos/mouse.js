const caja = document.getElementById("caja");

caja.addEventListener("mouseover", function(){
    caja.style.backgroundColor = "orange";
});

caja.addEventListener("mouseout", function(){
    caja.style.backgroundColor = "gray";
});

const btn = document.getElementById("miboton");

btn.addEventListener("click", function (){
    console.log("Acción ejecutada una sola vez");
}, { once: true });
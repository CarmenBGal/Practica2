const usuario = {
    nombre: "Carmen",
    rol: "Desarrollador",
    saludar: function() {
        console.log("Hola soy " + this.nombre + " y soy " + this.rol);
    }
};

usuario.saludar();



const coche = {
    marca: "Jeep",
    modelo: "wrangler",
    encendido: "false",
    arrancar: function() {
        this.encendido = true;
        console.log("El coche esta encendido");
    }

}
console.log("Estado inicial: ", coche.encendido);
coche.arrancar();
console.log("Estado final: ", coche.encendido);
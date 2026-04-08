document.getElementById('formRegistro').addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('username').value;
    const p1 = document.getElementById('pass1').value;
    const p2 = document.getElementById('pass2').value;
    const errorUser = document.getElementById('errorUser');
    const errorPass = document.getElementById('errorPass');

    errorUser.textContent = "";
    errorPass.textContent = "";

    // Validación del Username con length
    if (user.length < 5) {
        errorUser.textContent = "El username debe tener al menos 5 caracteres.";
        return; 
    }

    // Validación de los Passwords y si son incorrectas se trae el errorPass para que este en rojo
    if (p1 !== p2) {
        errorPass.textContent = "Las contraseñas no coinciden.";
        return;
    }

    alert("¡Registro exitoso!");
});
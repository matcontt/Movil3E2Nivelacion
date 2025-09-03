const nombreUsuario = prompt("Por fa, dame tu nombre: ");
alert("Hola, "+nombreUsuario);
const parrafoSaludo = document.getElementById("saludo-personalizado");
parrafoSaludo.textContent = "¡Bienvenido/a, " + nombreUsuario + "!";
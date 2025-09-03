const usuariosData = [
    { id: 1, nombre: "Juan", apellido: "Pérez" },
    { id: 2, nombre: "María", apellido: "Gómez" },
    { id: 3, nombre: "Carlos", apellido: "Ruiz" },
    { id: 4, nombre: "Laura", apellido: "Díaz" }
];
const botonGenerar = document.getElementById('generar-nombres');
const listaNombres = document.getElementById('lista-nombres');
botonGenerar.addEventListener("click", () => {
    const nombresCompletos = usuariosData.map(usuario => `${usuario.nombre} ${usuario.apellido}`);
    listaNombres.innerHTML = "";

    nombresCompletos.forEach(nombreCompleto => {
        const li = document.createElement("li");
        li.textContent = nombreCompleto;
        listaNombres.appendChild(li);
    });

    console.log(nombresCompletos);
});
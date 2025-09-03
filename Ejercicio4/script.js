let tareas = [];
const botonAgregar = document.getElementById('agregar-tarea');
const listaTareasUl = document.getElementById('lista-tareas');
botonAgregar.addEventListener('click', () => {
    const nombreTarea = prompt('Ingresa el nombre de la nueva tarea: ');
    if (nombreTarea !== null && nombreTarea.trim() !== '') {
        tareas.push(nombreTarea);
        dibujarLista();
    }
});
function dibujarLista(){
    listaTareasUl.innerHTML = '';
    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];
        const li = document.createElement('li');
        li.textContent = tarea;
        listaTareasUl.appendChild(li);
    }
}

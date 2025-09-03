const listaDeTareas = [
    { id: 1, descripcion: "Comprar víveres", completada: false, urgente: true },//urgente
    { id: 2, descripcion: "Responder correos", completada: true, urgente: false },
    { id: 3, descripcion: "Terminar informe", completada: false, urgente: true },//urgente
    { id: 4, descripcion: "Llamar al banco", completada: false, urgente: false },//pendiente
    { id: 5, descripcion: "Planificar reunión", completada: true, urgente: true },//Urgente
    { id: 6, descripcion: "Pagar facturas", completada: false, urgente: true }
];
const botonMostrar = document.getElementById('mostrar-tareas-urgentes');
const listaTareas = document.getElementById('lista-tareas-urgentes');
botonMostrar.addEventListener("click", () => {
    const tareasUrgentes = listaDeTareas.filter(tarea => !tarea.completada && tarea.urgente);
    
    listaTareas.innerHTML = "";
    tareasUrgentes.forEach(tarea => {
        const li = document.createElement("li");
        li.textContent = tarea.descripcion;
        listaTareas.appendChild(li);
    });
    console.log(tareasUrgentes);
});

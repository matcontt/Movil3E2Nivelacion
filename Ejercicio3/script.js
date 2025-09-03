const cuerpo = document.body;
const botonRojo = document.getElementById('btn-rojo');
if(botonRojo){
    botonRojo.addEventListener('click', function(){
        cuerpo.style.backgroundColor = 'red';
    });
}
const botonAzul = document.getElementById('btn-azul');
if(botonAzul){
    botonAzul.addEventListener('click', function(){
        cuerpo.style.backgroundColor = 'blue';
    });
}
const botonVerde = document.getElementById('btn-verde');
if(botonVerde){
    botonVerde.addEventListener('click', function(){
        cuerpo.style.backgroundColor = 'green';
    });
}

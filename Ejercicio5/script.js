const botonSumar = document.getElementById('realizar-suma');
const parrafoResultado = document.getElementById('resultado-suma');
botonSumar.addEventListener('click', function() {
    const num1String = prompt('Ingresa el primer número:');
    const num2String = prompt('Ingresa el segundo número:');
    const num1 = parseInt(num1String);
    const num2 = parseInt(num2String);
    const suma = num1 + num2;
    parrafoResultado.textContent = 'El resultado es: ' + suma;

});
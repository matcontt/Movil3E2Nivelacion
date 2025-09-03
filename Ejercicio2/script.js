let contador = 0;
const elementoContador = document.getElementById('contador');
const botonIncrementar = document.getElementById('boton-incrementar');
const mapContainer = document.getElementById('map-container');

// Genera una latitud aleatoria entre -90 y 90 grados
function getRandomLatitude() {
    return (Math.random() * 180) - 90;
}

// Genera una longitud aleatoria entre -180 y 180 grados
function getRandomLongitude() {
    return (Math.random() * 360) - 180;
}

// Crea la URL para el mapa de Google Maps
function createMapUrl(lat, lng) {
    // La URL de Google Maps Embed con los parámetros de coordenadas
    // Usamos el parámetro 'q' para pasar la latitud y longitud
    return `https://www.google.com/maps/embed/v1/view?key=TU_CLAVE_DE_API_AQUI&center=${lat},${lng}&zoom=2&maptype=satellite`;
}

botonIncrementar.addEventListener('click', () => {
    // Incrementa el contador
    contador++;
    elementoContador.textContent = contador;

    // Genera coordenadas aleatorias
    const randomLat = getRandomLatitude();
    const randomLng = getRandomLongitude();
    
    // Crea la URL del mapa
    const mapUrl = createMapUrl(randomLat, randomLng);
    
    // Inserta el iframe en el contenedor del mapa
    mapContainer.innerHTML = `<iframe src="${mapUrl}" allowfullscreen="" loading="lazy"></iframe>`;
});

// 1. Localizar elementos en la página
const spanById = document.getElementById('mi-span');
console.log('getElementById:', spanById);

const h2ByTag = document.getElementsByTagName('h2');
console.log('getElementsByTagName:', h2ByTag);

const parrafosByClass = document.getElementsByClassName('parrafo');
console.log('getElementsByClassName:', parrafosByClass);

const firstParrafoQuery = document.querySelector('.parrafo');
console.log('querySelector:', firstParrafoQuery);

const allParrafosQuery = document.querySelectorAll('.parrafo');
console.log('querySelectorAll:', allParrafosQuery);

// 2. Trabajar con listas de elementos
const parrafosArray = Array.from(parrafosByClass);
parrafosArray.forEach((p, i) => {
    console.log(`Párrafo ${i + 1}:`, p);
});

// 3. Responder a acciones del usuario
const divSaludar = document.getElementById('div-saludar');
divSaludar.addEventListener('click', () => {
    alert('¡Hola, usuario!');
    console.log('Ancho del div:', divSaludar.offsetWidth + 'px');
});

// Campo password
const inputPassword = document.getElementById('input-nombre');
inputPassword.addEventListener('input', () => {
    if (inputPassword.value.length >= 8) {
        console.log('La contraseña cumple con al menos 8 caracteres.');
    } else {
        console.log('La contraseña NO cumple con al menos 8 caracteres.');
    }
});

// 4. Procesar un formulario con FormData
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData.entries());
    console.log('Datos del formulario:', dataObj);
});

// 5. Crear y agregar elementos nuevos
const contenedorTituloImagen = document.getElementById('contenedor-titulo-imagen');
const h3 = document.createElement('h3');
h3.textContent = 'Título automatico';
h3.classList.add('titulo-imagen', 'bold');
contenedorTituloImagen.appendChild(h3);

const contenedorImagen = document.getElementById('contenedor-imagen');
const img = document.createElement('img');
img.src = 'https://picsum.photos/150';
img.alt = 'Imagen de ejemplo';
img.width = 150;
contenedorImagen.appendChild(img);

// 6. Modificar clases y estilos
// Agregar clase 'bold' al primer h2 y removerla después de 2 segundos
const primerH2 = document.querySelector('h2');
primerH2.classList.add('bold');
setTimeout(() => {
    primerH2.classList.remove('bold');
}, 2000);

// Cambiar estilo directamente
primerH2.style.color = 'blue';
primerH2.style.border = '1px solid black';

// 7. Eliminar elementos del DOM
// Eliminar el botón "Saludar" después de 5 segundos
const btnSaludar = document.getElementById('btn-saludar');
setTimeout(() => {
    btnSaludar.remove();
    console.log('Botón "Saludar" eliminado del DOM.');
}, 5000);

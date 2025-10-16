'strict';
//Modales
//ModalBienvenida
const modalBienvenida = () => {
  document.getElementById('modalB').style.display = 'block';
  document.documentElement.style.overflow = 'hidden';

  document.getElementById('tituloEncabezado').style.animationPlayState =
    'paused';
  document.getElementById('subtituloEncabezado').style.animationPlayState =
    'paused';
};

const cerrarMB = () => {
  document.getElementById('modalB').style.display = 'none';
  document.documentElement.style.overflowX = 'hidden';
  document.documentElement.style.overflowY = 'auto';

  document.getElementById('tituloEncabezado').style.animationPlayState =
    'running';
  document.getElementById('subtituloEncabezado').style.animationPlayState =
    'running';
};

//Modal Formulario

const modalFormulario = () => {
  document.getElementById('modalF').style.display = 'block';
  document.documentElement.style.overflow = 'hidden';
  let message;

  //Imprimir mensaje en el modal del formulario capturando parte de la informancion

  let correo = document.getElementById('gmail').value;
  const checkForm = () => {
    if (!document.getElementById('gmail').checkValidity()) {
      message = 'Parece que debes de rellenar el correo';
      document.querySelector('#modalBoxF > p').innerHTML = message;
    } else {
      message =
        'Estimado/a potrillo/a su duda ha sido recibida, en breves trataremos de resolverla en el siguiente correo: ' +
        correo +
        ', muchisimas gracias por su tiempo.';

      document.querySelector('#modalBoxF > p').innerHTML = message;
    }
  };

  checkForm();
};

const cerrarMF = () => {
  document.getElementById('modalF').style.display = 'none';
  document.getElementById('gmail').value = '';
  document.getElementById('dudas').value = '';
  document.documentElement.style.overflowX = 'hidden';
  document.documentElement.style.overflowY = 'auto';
};

//Lightbox

let numI = 0;
let rutaImgs = [];
let imgs = document.getElementsByClassName('select');

const lightBox = (e) => {
  let rutaImgClickada = e.currentTarget.src;
  numI = rutaImgs.indexOf(rutaImgClickada);

  document.getElementById(
    'lightbox'
  ).innerHTML = `<img class='imgLB' src='${rutaImgs[numI]}'/>`;
  document.getElementById('modalL').style.display = 'block';
  document.documentElement.style.overflow = 'hidden';
};

const lightBoxOn = () => {
  // Limpiar el array para evitar duplicados
  rutaImgs = [];

  for (let i = 0; i < imgs.length; i++) {
    rutaImgs.push(imgs[i].src);
    imgs[i].addEventListener('click', lightBox);
  }
};

// Ejecuta la función después de que la página haya cargado
document.addEventListener('DOMContentLoaded', lightBoxOn);

const cerrarLB = () => {
  document.getElementById('modalL').style.display = 'none';
  document.documentElement.style.overflowY = 'auto';
  document.documentElement.style.overflowX = 'hidden';
};

//siguiente imagen
const nextImg = () => {
  //se incrementa el indice del array para cambiar de imagen
  numI++;
  if (numI == rutaImgs.length) {
    numI = 0;
  }
  document.getElementById('lightbox').innerHTML =
    " <img class='imgLB' src=' " + rutaImgs[numI] + "'  />";
};

const beforeImg = () => {
  //se decrementa el indice del array para cambiar de imagen
  numI--;
  if (numI < 0) {
    numI = rutaImgs.length - 1;
  }
  document.getElementById('lightbox').innerHTML =
    " <img class='imgLB' src=' " + rutaImgs[numI] + "'  />";
};

//Seleccion de pestañas

const seleccionPestanya = (id, clickado) => {
  const listPestanya = document.getElementsByClassName('contenedors');
  //Recorre el array con todos las clases e elimina la propiedad
  for (let i = 0; i < listPestanya.length; i++) {
    listPestanya[i].style.display = 'none';
  }
  //Añade la propiedad al elemento con el id que indiquemos
  document.getElementById(id).style.display = 'block';

  //Recorre el array con todos las clases e elimina la propiedad
  const pestanaClick = document.getElementsByClassName('enlaceservicio');
  for (let i = 0; i < pestanaClick.length; i++) {
    pestanaClick[i].classList.remove('pestanaOn');
  }

  //Añade la propiedad al elemento con el id que indiquemos
  document.getElementById(clickado).classList.add('pestanaOn');
};

//Ocultar menu al deslizar la pantalla

//Saber donde se encuentra el scroll previo
let previaScroll = document.documentElement.scrollTop;

//Funcion en la ventana al hacer scroll
window.onscroll = () => {
  esconderMostrarMenu();
};

let esconderMostrarMenu = () => {
  //Saber donde se encuentra el scroll previo
  let actualScroll = document.documentElement.scrollTop;
  if (previaScroll > actualScroll) {
    //Al subir muestra el menu
    document.querySelector('#cabecera').style.top = '0';
    if (actualScroll > 200) {
      //Al pasar el scroll de 200 todas las propiedades a su estado normal
      document.querySelector('#cabecera').style.height = '80px';
      document.querySelector('#logo').style.height = '5vh';
      document.querySelector('#logo').style.width = '5vw';
      document.querySelector('nav').style.paddingTop = '1.5rem';
      document.querySelector('#subMenu').style.top = '3rem';
    } else {
      //Al serel scroll menor 200 ajustamos las propiedades a su nuevo estado

      document.querySelector('#cabecera').style.height = '151px';
      document.querySelector('#logo').style.height = '11vh';
      document.querySelector('#logo').style.width = '13vw';
      document.querySelector('nav').style.paddingTop = '3.5rem';
      document.querySelector('#subMenu').style.top = '6rem';
    }
  } else {
    //Al bajar oculta el menu

    if (actualScroll < 200) {
      //Si el scroll es menor a 200 se esconde el header
      document.querySelector('#cabecera').style.height = '151px';
    } else {
      //Si el scroll es mayor a 200 se muestra el header
      document.querySelector('#cabecera').style.top = '-150px';
    }
  }
  //Actualizacion scroll
  previaScroll = actualScroll;
};

//Carrusel

let bgAcumulador = 0;

const carrusel = () => {
  let listaHeroImage = [
    "url('imagesdiseño/caballo.jpg')",
    "url('imagesdiseño/heroimg02.jpg')",
    "url('imagesdiseño/heroimage03.jpg')",
    "url('imagesdiseño/heroimg04.jpeg')",
  ];

  // Seleccionar el elemento
  let heroImage = document.querySelector('#heroimage1');

  // Aplicar una transición de opacidad
  heroImage.style.transition = 'opacity 1s ease-in-out';
  heroImage.style.opacity = 0; // Desvanece antes de cambiar la imagen

  setTimeout(() => {
    bgAcumulador++;
    if (bgAcumulador >= listaHeroImage.length) {
      bgAcumulador = 0;
    }

    // Cambiar la imagen después de que se haya desvanecido
    heroImage.style.backgroundImage =
      'linear-gradient(rgba(0, 0, 0, 0.54), rgba(0, 0, 0, 0.191)),' +
      listaHeroImage[bgAcumulador];

    heroImage.style.opacity = 1; // Volver a hacer visible con la nueva imagen
  }, 500); // Espera medio segundo para cambiar la imagen
};

//Acordeon
document.addEventListener('DOMContentLoaded', function () {
  let acc = document.querySelectorAll('.accordion');
  acc.forEach((button) => {
    button.addEventListener('click', function () {
      this.classList.toggle('activeAcordeon');
      let panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
});

//Tooltip

document.addEventListener('DOMContentLoaded', function () {
  // JavaScript para mostrar y ocultar el tooltip sin usar :hover en CSS
  const tooltipElement = document.querySelector('.tooltip');
  const tooltipText = tooltipElement.querySelector('.tooltiptext');

  tooltipElement.addEventListener('mouseenter', function () {
    tooltipText.style.visibility = 'visible';
    tooltipText.style.opacity = '1';
  });

  tooltipElement.addEventListener('mouseleave', function () {
    tooltipText.style.visibility = 'hidden';
    tooltipText.style.opacity = '0';
  });
});

//Paralax
window.addEventListener('scroll', function () {
  // Seleccionamos el contenedor con id 'paralax'
  const parallax = document.getElementById('paralax');

  // Obtenemos la posición actual del scroll (cuánto ha bajado)
  const scrollPosition = window.scrollY;

  // Aplicamos el efecto parallax utilizando translateY
  // Movemos el fondo en función del desplazamiento del scroll
  parallax.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
});

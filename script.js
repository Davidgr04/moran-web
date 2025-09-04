function toggleHistoria() {
  const contenido = document.getElementById("contenidoHistoria");
  const toggleTexto = document.getElementById("toggleTexto");

  if (contenido.classList.contains("oculto")) {
    contenido.classList.remove("oculto");
    toggleTexto.textContent = "[Ocultar]";
  } else {
    contenido.classList.add("oculto");
    toggleTexto.textContent = "[Ver más]";
  }
}


function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("activo");
}

// Cierra el menú al hacer clic en cualquier enlace
document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById("menu");
    menu.classList.remove("activo");
  });
});


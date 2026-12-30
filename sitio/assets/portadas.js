/* =========================================================
   E-Cars Bolivia · Portada
   Las imágenes o videos cambian uno tras otro al bajar por la página.

   Cada línea es una toma. Campos:
   video:    ruta de un clip .mp4 corto, sin sonido (opcional)
   foto:     imagen. Si hay video, es la imagen que se ve mientras carga
             y en celulares con animaciones desactivadas (obligatorio)
   titulo:   texto pequeño abajo a la derecha (opcional)
   texto:    segunda línea debajo del título (opcional)
   posicion: qué parte de la imagen se prioriza al recortar, ej. "center 40%" (opcional)
   fondo:      foto de fondo detrás del video en PC, horizontal 1600x900 (opcional)
   fondoMovil: la misma foto en vertical 720x1280 para celular (opcional)
               Las fotos de fondo salen de la carpeta Xiaomi, en assets/portada/fondos/

   Los clips actuales salen de Videos/xiaomi.mp4 y Videos/toyota.mp4,
   recortados, sin sonido y un poco en cámara lenta.
   Para una foto sin video: { foto: "assets/portada/mi-foto.jpg", titulo: "..." }
   ========================================================= */
window.PORTADAS = [
  { video: "assets/portada/xiaomi-yu7.mp4",       foto: "assets/portada/xiaomi-yu7.jpg",       titulo: "Xiaomi YU7 Pro",            texto: "SUV 100 % eléctrico",
    fondo: "assets/portada/fondos/fondo-1-pc.jpg", fondoMovil: "assets/portada/fondos/fondo-1-movil.jpg" },
  { video: "assets/portada/toyota-bz3x.mp4",      foto: "assets/portada/toyota-bz3x.jpg",      titulo: "Toyota bZ3X 520 Pro",       texto: "SUV 100 % eléctrico",
    fondo: "assets/portada/fondos/fondo-2-pc.jpg", fondoMovil: "assets/portada/fondos/fondo-2-movil.jpg" },
  { video: "assets/portada/toyota-bz5.mp4",       foto: "assets/portada/toyota-bz5.jpg",       titulo: "Toyota bZ5 550 Pro",        texto: "SUV 100 % eléctrico",
    fondo: "assets/portada/fondos/fondo-3-pc.jpg", fondoMovil: "assets/portada/fondos/fondo-3-movil.jpg" },
  { video: "assets/portada/cristo-15-anios.mp4",  foto: "assets/portada/cristo-15-anios.jpg",  titulo: "Entregas en Cochabamba",    texto: "Más de 15 años importando",
    fondo: "assets/portada/fondos/fondo-4-pc.jpg", fondoMovil: "assets/portada/fondos/fondo-4-movil.jpg" },
  { video: "assets/portada/cristo-confianza.mp4", foto: "assets/portada/cristo-confianza.jpg", titulo: "Importa con confianza",     texto: "Contrato notariado con la empresa",
    fondo: "assets/portada/fondos/fondo-5-pc.jpg", fondoMovil: "assets/portada/fondos/fondo-5-movil.jpg" }
];

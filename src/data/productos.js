// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: false,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: false,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: false,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  // --- 3 PRODUCTOS NUEVOS (PARTE B) ---
  {
    id: 7,
    nombre: "Guitarra de Cuenca",
    categoria: "Madera", // Categoría nueva
    precio: 185.0,
    imagen: "/img/guitarra.svg",
    descripcion: "Elaborada a mano en San Bartolomé con maderas finas seleccionadas.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Cinturón de cuero repujado",
    categoria: "Cuero", // Categoría nueva
    precio: 26.0,
    imagen: "/img/cinturon.svg",
    descripcion: "Cuero genuino curtido y labrado artesanalmente en Cotacachi y Cuenca.",
    destacado: true,
  },
  {
    id: 9,
    nombre: "Poncho de lana de borrego",
    categoria: "Textiles",
    precio: 55.0,
    imagen: "/img/abrigo.svg",
    descripcion: "Tejido en telar tradicional, abrigado y teñido con tintes naturales.",
    destacado: false,
  },
  // --- 2 PRODUCTOS NUEVOS (SEMANA 10) ---
  {
    id: 10,
    nombre: "Reloj con filigrana",
    categoria: "Joyería",
    precio: 75.0,
    imagen: "/img/reloj.svg",
    descripcion: "Esfera rodeada de finos detalles en plata 950 trabajada en Cuenca.",
    destacado: true,
  },
  {
    id: 11,
    nombre: "Chaqueta de cuero",
    categoria: "Cuero",
    precio: 120.0,
    imagen: "/img/chaqueta.svg",
    descripcion: "Confeccionada a mano, abrigada y con acabados duraderos.",
    destacado: true,
  },
];

// Convierte un texto en un "slug" para usarlo como id o ruta:
// "Cerámica" -> "ceramica" · "Joyería" -> "joyeria"
export function crearSlug(texto) {
  return texto
    .normalize("NFD") // separa la tilde de la letra: "é" -> "e" + "´"
    .replace(/[\u0300-\u036f]/g, "") // borra las tildes
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías SIN repetir, sacada de los productos.
// new Set() elimina los duplicados: si agregas un producto con una
// categoría nueva, aparece sola en la barra lateral.
export const categorias = [...new Set(productos.map((p) => p.categoria))];
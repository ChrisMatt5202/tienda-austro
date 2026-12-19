// =========================================================
// Tienda Austro · Datos de talleres artesanales
// Diseño Web · Semana 10 · Páginas dinámicas
// =========================================================
import { crearSlug } from "./productos.js";

export const artesanos = [
  {
    nombre: "Memoria del Barro",
    slug: crearSlug("Memoria del Barro"),
    ciudad: "Cuenca",
    especialidad: "Cerámica utilitaria y decorativa vidriada al horno",
    categoria: "Cerámica",
    trayectoria: "Más de 25 años de tradición familiar",
    historia:
      "Taller ubicado en Cuenca dedicado al torneado y esmaltado manual de piezas utilitarias y decorativas. Cada pieza se hornea a alta temperatura preservando técnicas ancestrales.",
  },
  {
    nombre: "Hilo de Plata",
    slug: crearSlug("Hilo de Plata"),
    ciudad: "Chordeleg",
    especialidad: "Joyería fina en plata y oro con hilos entrelazados",
    categoria: "Joyería",
    trayectoria: "Tercera generación de orfebres",
    historia:
      "Desde Chordeleg, este taller transforma hilos finísimos de plata 950 en aretes, relojes y accesorios únicos mediante la técnica de la filigrana hecha a mano.",
  },
  {
    nombre: "Tejido de Agua y Sol",
    slug: crearSlug("Tejido de Agua y Sol"),
    ciudad: "Sígsig",
    especialidad: "Sombreros de paja toquilla tejidos a mano",
    categoria: "Sombreros",
    trayectoria: "Tradición comunitaria del Austro",
    historia:
      "Artesanas y artesanos de Sígsig que tejen sombreros de paja toquilla frescos, livianos y enrollables, cuidando cada hebra desde la selección de la palma hasta el acabado final.",
  },
];
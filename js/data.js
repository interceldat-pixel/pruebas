/* ==========================================================
   INTERCEL — Datos del sitio
   Edita aquí precios, productos, planes y datos de contacto.
   Para usar una foto real en un producto agrega:  img: "img/archivo.png"
   ========================================================== */

const NEGOCIO = {
  nombre: "Intercel",
  whatsapp: "523931003000",           // 52 + número a 10 dígitos, sin espacios
  telefono: "393 100 3000",
  correo: "ventas@intercel.mx",
  direccion: "Av. Principal 123, Col. Centro",
  ciudad: "Ciudad, Estado",
  horario: "Lun a Sáb 10:00 – 20:00 · Dom 11:00 – 17:00",
  mapa: "https://maps.google.com/?q=Intercel"
};

/* Factor de financiamiento por plazo (meses). Total = (precio - enganche) × (1 + factor) */
const CREDITO = {
  plazos: [
    { meses: 6,  factor: 0.10 },
    { meses: 12, factor: 0.19 },
    { meses: 18, factor: 0.29 },
    { meses: 24, factor: 0.39 }
  ],
  engancheMin: 0.10   // 10 %
};

const PRODUCTOS = [
  /* ---------------- CELULARES ---------------- */
  {
    id: "iphone-17-pro", cat: "celulares", tipo: "phone", marca: "Apple",
    nombre: "iPhone 17 Pro", etiqueta: "Nuevo",
    lema: "Pro en todo lo que importa.",
    precio: 27999, antes: null,
    colores: [["Naranja cósmico", "#d9773a"], ["Azul profundo", "#2f3e5c"], ["Plata", "#dcdcd8"]],
    specs: ["Pantalla 6.3\" ProMotion 120 Hz", "Chip A19 Pro", "Triple cámara 48 MP", "256 GB"]
  },
  {
    id: "iphone-17", cat: "celulares", tipo: "phone", marca: "Apple",
    nombre: "iPhone 17", etiqueta: "Nuevo",
    lema: "Más brillante. Más rápido. Más tuyo.",
    precio: 19999, antes: null,
    colores: [["Lavanda", "#c9b8e8"], ["Salvia", "#b5c4a7"], ["Negro", "#2b2b2d"], ["Blanco", "#f1f1ef"]],
    specs: ["Pantalla 6.3\" 120 Hz", "Chip A19", "Cámara dual 48 MP", "256 GB"]
  },
  {
    id: "iphone-16e", cat: "celulares", tipo: "phone", marca: "Apple",
    nombre: "iPhone 16e", etiqueta: null,
    lema: "El iPhone para empezar con todo.",
    precio: 13499, antes: 14999,
    colores: [["Negro", "#232325"], ["Blanco", "#efefed"]],
    specs: ["Pantalla 6.1\" OLED", "Chip A18", "Cámara 48 MP", "128 GB"]
  },
  {
    id: "galaxy-s25-ultra", cat: "celulares", tipo: "phone", marca: "Samsung",
    nombre: "Galaxy S25 Ultra", etiqueta: "Más vendido",
    lema: "Con S Pen y zoom que llega lejos.",
    precio: 26499, antes: 29999,
    colores: [["Titanio gris", "#7d7f82"], ["Titanio azul", "#5b6b82"], ["Titanio negro", "#2a2a2c"]],
    specs: ["Pantalla 6.9\" QHD+", "Snapdragon 8 Elite", "Cámara 200 MP", "S Pen incluido"]
  },
  {
    id: "galaxy-s25", cat: "celulares", tipo: "phone", marca: "Samsung",
    nombre: "Galaxy S25", etiqueta: null,
    lema: "Compacto, potente y con Galaxy AI.",
    precio: 17999, antes: 19499,
    colores: [["Azul hielo", "#a9c3dc"], ["Menta", "#bfe0cf"], ["Grafito", "#3a3b3e"]],
    specs: ["Pantalla 6.2\" 120 Hz", "Snapdragon 8 Elite", "Triple cámara 50 MP", "256 GB"]
  },
  {
    id: "galaxy-a56", cat: "celulares", tipo: "phone", marca: "Samsung",
    nombre: "Galaxy A56 5G", etiqueta: "Oferta",
    lema: "Lo esencial, hecho increíble.",
    precio: 8499, antes: 9999,
    colores: [["Grafito", "#38393c"], ["Lila", "#c7b6d9"], ["Olivo", "#a7ad8f"]],
    specs: ["Pantalla 6.7\" Super AMOLED", "Exynos 1580", "Cámara 50 MP", "256 GB"]
  },
  {
    id: "motorola-edge-60", cat: "celulares", tipo: "phone", marca: "Motorola",
    nombre: "Motorola Edge 60 Pro", etiqueta: null,
    lema: "Pantalla curva y carga en minutos.",
    precio: 9999, antes: 11999,
    colores: [["Azul Pantone", "#2d4a73"], ["Uva", "#5d3a5a"], ["Verde", "#3f5b4d"]],
    specs: ["Pantalla 6.7\" pOLED curva", "Carga TurboPower 90 W", "Cámara 50 MP", "256 GB"]
  },
  {
    id: "moto-g-85", cat: "celulares", tipo: "phone", marca: "Motorola",
    nombre: "Moto g85 5G", etiqueta: "Oferta",
    lema: "Rinde todo el día, cuesta mucho menos.",
    precio: 4799, antes: 5999,
    colores: [["Azul cobalto", "#2f4f86"], ["Gris", "#5c5f63"]],
    specs: ["Pantalla 6.7\" pOLED", "Snapdragon 6s Gen 3", "Batería 5000 mAh", "256 GB"]
  },
  {
    id: "xiaomi-redmi-note-14", cat: "celulares", tipo: "phone", marca: "Xiaomi",
    nombre: "Redmi Note 14 Pro", etiqueta: null,
    lema: "200 MP en la palma de tu mano.",
    precio: 6999, antes: 7999,
    colores: [["Negro medianoche", "#1f2023"], ["Morado aurora", "#8a6bb3"], ["Azul océano", "#3a6e8f"]],
    specs: ["Pantalla 6.67\" AMOLED", "Cámara 200 MP", "Carga 45 W", "256 GB"]
  },
  {
    id: "honor-magic-7-lite", cat: "celulares", tipo: "phone", marca: "Honor",
    nombre: "Honor Magic7 Lite", etiqueta: null,
    lema: "Resistente y con batería para días.",
    precio: 5999, antes: 6999,
    colores: [["Negro titanio", "#2a2b2e"], ["Gris", "#9a9a98"]],
    specs: ["Pantalla 6.78\" AMOLED", "Batería 6600 mAh", "Cámara 108 MP", "256 GB"]
  },

  /* ---------------- TABLETS ---------------- */
  {
    id: "ipad-air", cat: "tablets", tipo: "tablet", marca: "Apple",
    nombre: "iPad Air", etiqueta: "Nuevo",
    lema: "Ligero. Potente. Listo para crear.",
    precio: 14999, antes: null,
    colores: [["Azul", "#8fa9c7"], ["Morado", "#b9a7cf"], ["Gris espacial", "#5e6064"]],
    specs: ["Pantalla 11\" Liquid Retina", "Chip M3", "Wi-Fi 6E", "128 GB"]
  },
  {
    id: "ipad", cat: "tablets", tipo: "tablet", marca: "Apple",
    nombre: "iPad", etiqueta: null,
    lema: "Todo lo que te encanta de iPad.",
    precio: 8999, antes: 9999,
    colores: [["Rosa", "#e7b9c4"], ["Amarillo", "#efd98a"], ["Plata", "#d9d9d6"]],
    specs: ["Pantalla 11\"", "Chip A16", "Touch ID", "128 GB"]
  },
  {
    id: "galaxy-tab-s10", cat: "tablets", tipo: "tablet", marca: "Samsung",
    nombre: "Galaxy Tab S10 FE", etiqueta: null,
    lema: "Pantalla grande, S Pen incluido.",
    precio: 9499, antes: 10999,
    colores: [["Gris", "#6b6d70"], ["Plata", "#cfd0cf"], ["Azul", "#9cb6cf"]],
    specs: ["Pantalla 10.9\" 90 Hz", "S Pen incluido", "IP68", "128 GB"]
  },
  {
    id: "redmi-pad-2", cat: "tablets", tipo: "tablet", marca: "Xiaomi",
    nombre: "Redmi Pad 2", etiqueta: "Oferta",
    lema: "Entretenimiento para toda la familia.",
    precio: 3999, antes: 4799,
    colores: [["Gris grafito", "#4b4d51"], ["Verde menta", "#b8d6c6"]],
    specs: ["Pantalla 11\" 2.5K", "4 bocinas Dolby Atmos", "Batería 9000 mAh", "128 GB"]
  },

  /* ---------------- ACCESORIOS ---------------- */
  {
    id: "airpods-pro", cat: "accesorios", tipo: "buds", marca: "Apple",
    nombre: "AirPods Pro 3", etiqueta: "Nuevo",
    lema: "Silencio cuando lo necesitas.",
    precio: 5499, antes: null,
    colores: [["Blanco", "#f4f4f2"]],
    specs: ["Cancelación activa de ruido", "Audio espacial", "Estuche USB-C", "Hasta 8 h"]
  },
  {
    id: "galaxy-buds", cat: "accesorios", tipo: "buds", marca: "Samsung",
    nombre: "Galaxy Buds3 FE", etiqueta: null,
    lema: "Sonido limpio, todo el día.",
    precio: 1999, antes: 2499,
    colores: [["Negro", "#2a2a2c"], ["Gris", "#bdbdbb"]],
    specs: ["Cancelación de ruido", "Hasta 30 h con estuche", "Resistentes a salpicaduras"]
  },
  {
    id: "apple-watch", cat: "accesorios", tipo: "watch", marca: "Apple",
    nombre: "Apple Watch SE", etiqueta: null,
    lema: "Tu salud, siempre a la vista.",
    precio: 5999, antes: 6499,
    colores: [["Medianoche", "#2a2c33"], ["Blanco estelar", "#e9e4da"]],
    specs: ["Caja 40 mm", "Detección de caídas", "Resistente al agua", "GPS"]
  },
  {
    id: "cargador-25w", cat: "accesorios", tipo: "charger", marca: "Intercel",
    nombre: "Cargador rápido 25 W", etiqueta: null,
    lema: "Carga al 50 % en 30 minutos.",
    precio: 349, antes: 449,
    colores: [["Blanco", "#f4f4f2"], ["Negro", "#2a2a2c"]],
    specs: ["USB-C Power Delivery", "Cable incluido", "Compatible iPhone y Android"]
  },
  {
    id: "funda-magsafe", cat: "accesorios", tipo: "case", marca: "Intercel",
    nombre: "Funda transparente MagSafe", etiqueta: null,
    lema: "Protege sin esconder tu color.",
    precio: 399, antes: null,
    colores: [["Transparente", "#dfe6ec"], ["Humo", "#6d7076"]],
    specs: ["Imanes MagSafe", "Esquinas reforzadas", "No se pone amarilla"]
  },
  {
    id: "bocina-bt", cat: "accesorios", tipo: "speaker", marca: "JBL",
    nombre: "JBL Flip 6", etiqueta: "Oferta",
    lema: "Llévate la fiesta a donde sea.",
    precio: 1899, antes: 2599,
    colores: [["Azul", "#2f5d9a"], ["Rojo", "#c0392b"], ["Negro", "#232323"]],
    specs: ["Resistente al agua IP67", "12 h de batería", "Bluetooth 5.1"]
  }
];

/* Planes de renta mensual — verifica precios vigentes antes de publicar */
const PLANES = [
  { nombre: "Telcel Libre 1", precio: 199, datos: "4 GB", extra: "Minutos y SMS ilimitados en México, EUA y Canadá", redes: true, destacado: false },
  { nombre: "Telcel Libre 2", precio: 299, datos: "8 GB", extra: "Minutos y SMS ilimitados en México, EUA y Canadá", redes: true, destacado: false },
  { nombre: "Telcel Libre 3", precio: 399, datos: "15 GB", extra: "Minutos y SMS ilimitados + Claro Video", redes: true, destacado: true },
  { nombre: "Telcel Libre 4", precio: 549, datos: "30 GB", extra: "Minutos y SMS ilimitados + Claro Video + Netflix básico", redes: true, destacado: false },
  { nombre: "Telcel Libre 5", precio: 799, datos: "Ilimitados*", extra: "Todo incluido + Max + Claro Música", redes: true, destacado: false }
];

/* Recargas Amigo — verifica vigencias y beneficios vigentes */
const RECARGAS = [
  { monto: 20,  vigencia: "1 día",   datos: "250 MB",  redes: true },
  { monto: 30,  vigencia: "3 días",  datos: "400 MB",  redes: true },
  { monto: 50,  vigencia: "7 días",  datos: "1 GB",    redes: true },
  { monto: 100, vigencia: "15 días", datos: "3 GB",    redes: true },
  { monto: 150, vigencia: "30 días", datos: "4.5 GB",  redes: true },
  { monto: 200, vigencia: "30 días", datos: "6 GB",    redes: true },
  { monto: 300, vigencia: "30 días", datos: "10 GB",   redes: true },
  { monto: 500, vigencia: "60 días", datos: "18 GB",   redes: true }
];

const OFERTAS = [
  { titulo: "Estrena con tu plan", texto: "Llévate un equipo nuevo desde $0 de enganche al contratar un Plan Telcel Libre a 24 meses.", cta: "Ver planes", link: "#planes", tono: "oscuro" },
  { titulo: "Doble de datos", texto: "En recargas de $200 o más recibes el doble de GB para redes sociales durante este mes.", cta: "Recargar", link: "#recargas", tono: "azul" },
  { titulo: "Trae tu equipo usado", texto: "Lo tomamos a cuenta de tu nuevo celular. Te lo valuamos en tienda en 10 minutos.", cta: "Cotizar", link: "#contacto", tono: "claro" },
  { titulo: "Portabilidad con regalo", texto: "Cámbiate a Telcel conservando tu número y llévate una funda y mica de regalo.", cta: "Quiero cambiarme", link: "#contacto", tono: "arena" }
];

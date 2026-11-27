export const WHATSAPP_PHONE = "51946195292";
export const WHATSAPP_DISPLAY = "+51 946 195 292";

export function whatsappLink(
  message = "Hola Deyssi, quiero cotizar fruta de Yauyos para mi negocio.",
) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export type Variety = {
  id: string;
  name: string;
  description: string;
  box: string;
  /** Box weight range in kg, when it is fixed. */
  boxKg?: [number, number];
  season: string;
  image: string;
};

export const varieties: Variety[] = [
  {
    id: "delicia",
    name: "Manzana Delicia",
    description: "Roja, dulce y jugosa, con excelente capacidad de conservación.",
    box: "Caja de 18 a 20 kg",
    boxKg: [18, 20],
    season: "Todo el año",
    image: "/apple-fuji.jpg",
  },
  {
    id: "santa-rosa",
    name: "Manzana Santa Rosa",
    description: "Verde, dulce y crujiente, con una presentación impecable.",
    box: "Caja de 18 a 20 kg",
    boxKg: [18, 20],
    season: "Todo el año",
    image: "/apple-golden.jpg",
  },
  {
    id: "winter",
    name: "Manzana Winter",
    description: "Suave y aromática, perfecta para el consumo diario.",
    box: "Caja de 18 a 20 kg",
    boxKg: [18, 20],
    season: "Todo el año",
    image: "/apple-gala.jpg",
  },
  {
    id: "granny",
    name: "Granny Smith",
    description: "Ácida y refrescante, ideal para repostería y consumo fresco.",
    box: "Caja de 18 a 20 kg",
    boxKg: [18, 20],
    season: "Todo el año",
    image: "/apple-granny.jpeg",
  },
  {
    id: "palta",
    name: "Palta",
    description:
      "Cremosa y nutritiva. Versátil en la cocina, de la ensalada a la preparación gourmet.",
    box: "Caja según temporada",
    season: "Según temporada",
    image: "/palta.jpg",
  },
  {
    id: "chirimoya",
    name: "Chirimoya",
    description:
      "Pulpa blanca y jugosa, con un dulzor natural que la hace una de las frutas más queridas del Perú.",
    box: "Caja según temporada",
    season: "Según temporada",
    image: "/chirimoya.jpg",
  },
];

export const MIN_BOXES = 10;

export const moments = [
  {
    title: "En el árbol",
    text: "La fruta madura en los valles de Yauyos, a más de 3.000 metros, con sol fuerte de día y frío de noche.",
    image: "/apple-redDelicious.jpg",
    alt: "Manzanas rojas maduras colgando del árbol",
  },
  {
    title: "La cosecha",
    text: "Cosechamos a mano y en su punto, cuando la fruta tiene el color y la firmeza que buscamos.",
    image: "/apples2.jpg",
    alt: "Mano sosteniendo dos manzanas recién cosechadas",
  },
  {
    title: "La selección",
    text: "Revisamos cada fruta una por una. Solo pasa la de primera calidad.",
    image: "/apples3.jpg",
    alt: "Canasta de manzanas seleccionadas",
  },
  {
    title: "En la caja",
    text: "Se empaca por variedad en cajas de 18 a 20 kg, lista para viajar sin maltratarse.",
    image: "/apples5.jpg",
    alt: "Manzana sobre una caja de madera con más manzanas",
  },
  {
    title: "Camino a Lima",
    text: "Bajamos de la sierra con la fruta fresca: llega con máximo cinco días de cosechada.",
    image: "/camino-nor-yauyos.jpg",
    alt: "Camino y laguna en la ruta a Nor Yauyos",
  },
  {
    title: "En tu puesto",
    text: "Entregamos en Lima entre 48 y 72 horas después de confirmar, en el horario que coordinemos.",
    image: "/apples1.jpg",
    alt: "Manzanas exhibidas en un puesto de fruta",
  },
];

export const testimonials = [
  {
    name: "María González",
    business: "Mercado de frutas",
    text: "Las manzanas de Deyssi son las mejores que he vendido. Mis clientes siempre regresan por más. La calidad es excepcional y la atención, personalizada.",
  },
  {
    name: "Carlos Mendoza",
    business: "Juguería Deli",
    text: "Trabajamos con Deyssi desde hace tres años. Su puntualidad en las entregas y la frescura de sus productos nos han ayudado a fidelizar clientes.",
  },
  {
    name: "Ana Rodríguez",
    business: "Distribuidora Norte",
    text: "La variedad y calidad de las paltas de Yauyos que ofrece Deyssi es incomparable. Recomiendo sus productos sin dudarlo.",
  },
];

export const faqs = [
  {
    q: "¿Cuál es el pedido mínimo?",
    a: "Diez cajas, unos 180 a 200 kg. Así mantenemos precios competitivos y garantizamos la frescura del producto.",
  },
  {
    q: "¿Hacen envíos a todo el país?",
    a: "Sí, entregamos en todo el Perú. Para pedidos al interior del país, coordínalo antes con nosotros por WhatsApp.",
  },
  {
    q: "¿Cuánto tardan las entregas?",
    a: "En Lima entregamos entre 48 y 72 horas después de confirmar el pedido, con horarios flexibles.",
  },
  {
    q: "¿Qué formas de pago aceptan?",
    a: "Efectivo contra entrega, transferencia bancaria, Yape y Plin. Para clientes frecuentes ofrecemos facilidades de pago.",
  },
  {
    q: "¿Garantizan la frescura?",
    a: "Sí. La fruta llega desde Yauyos con máximo cinco días de cosechada. Si no estás satisfecho con la calidad, la reponemos sin costo.",
  },
  {
    q: "¿Tienen fruta todo el año?",
    a: "Mantenemos stock de nuestras principales manzanas todo el año. La temporada alta va de marzo a agosto, cuando la calidad es excepcional.",
  },
];

export const PRODUCTOS = [
  // --- ZAPATILLAS ---
  {
    id: "zap-reebok-classic",
    categoria: "zapatillas",
    nombre: "Zapatillas Reebok Classic",
    precio: 23000,
    img: "reebok-classic.jpg",
  },
  {
    id: "zap-nb-574",
    categoria: "zapatillas",
    nombre: "Zapatillas New Balance 574",
    precio: 30000,
    img: "574.jpg",
  },
  {
    id: "zap-adidas-forum-low-blanca",
    categoria: "zapatillas",
    nombre: "Zapatillas Adidas Forum Low Blanca",
    precio: 38000,
    img: "adidas-forum-low-blanca.jpg",
  },
  {
    id: "zap-puma-bmw-motorsport",
    categoria: "zapatillas",
    nombre: "Zapatillas Puma BMW MotorSport Maco Negra",
    precio: 40000,
    img: "puma-bmw-motorsport.jpg",
  },
  {
    id: "zap-adidas-forum-low-mujer",
    categoria: "zapatillas",
    nombre: "Zapatillas Adidas Forum Low Mujer Blanca",
    precio: 35000,
    img: "adidas-forum-low-mujer.jpg",
  },
  {
    id: "zap-ojotas-reebok-classic",
    categoria: "zapatillas",
    nombre: "Ojotas Reebok Classic Unisex Negra",
    precio: 10000,
    img: "ojotas-reebok-classic.jpg",
  },

  // --- INDUMENTARIA ---
  {
    id: "ind-boxer-ua-pack3",
    categoria: "indumentaria",
    nombre: "Boxer Under Armour Set Pack 3",
    precio: 12000,
    img: "boxer-ua-pack3.jpg",
  },
  {
    id: "ind-short-lacoste",
    categoria: "indumentaria",
    nombre: "Short de Baño Lacoste",
    precio: 10000,
    img: "short-lacoste.jpg",
  },
  {
    id: "ind-remera-ua-camo",
    categoria: "indumentaria",
    nombre: "Remera Entrenamiento Under Armour",
    precio: 12000,
    img: "remera-ua-camo.jpg",
  },
  {
    id: "ind-buzo-lacoste-azul",
    categoria: "indumentaria",
    nombre: "Buzo Lacoste Azul",
    precio: 15000,
    img: "buzo-lacoste-azul.jpg",
  },
  {
    id: "ind-remera-ua-gris",
    categoria: "indumentaria",
    nombre: "Remera Entrenamiento Under Armour",
    precio: 11000,
    img: "remera-ua-gris.jpg",
  },
  {
    id: "ind-remera-fila-logo",
    categoria: "indumentaria",
    nombre: "Remera Fila Logotype",
    precio: 10000,
    img: "remera-fila-logo.jpg",
  },
  {
    id: "ind-remera-nike-blanca-w",
    categoria: "indumentaria",
    nombre: "Remera Nike Blanca W",
    precio: 6000,
    img: "remera-nike-blanca-w.jpg",
  },
  {
    id: "ind-remera-nike-negra-w",
    categoria: "indumentaria",
    nombre: "Remera Nike Negra W",
    precio: 6000,
    img: "remera-nike-negra-w.jpg",
  },
  {
    id: "ind-remera-ua-fast-blanca",
    categoria: "indumentaria",
    nombre: "Remera Entrenamiento Under Armour Fast Left Blanca",
    precio: 8000,
    img: "remera-ua-fast-blanca.jpg",
  },
  {
    id: "ind-remera-ua-fast-verde",
    categoria: "indumentaria",
    nombre: "Remera Entrenamiento Under Armour Fast Lest Verde",
    precio: 8000,
    img: "remera-ua-fast-verde.jpg",
  },
];

export const getProductosPorCategoria = (categoria) =>
  PRODUCTOS.filter((p) => p.categoria === categoria);

export const getProductoById = (id) =>
  PRODUCTOS.find((p) => p.id === id) || null;

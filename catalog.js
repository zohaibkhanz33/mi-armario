/* Ítems fijos del catálogo (fotos en /catalog) */
const EXTRA=[
 {
  "id": "k01",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Cronógrafo acero cuadrado (CD)",
  "d": "Cuarzo · esfera gris · brazalete de acero",
  "img": "catalog/reloj-cd-cronografo.jpg"
 },
 {
  "id": "k02",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Citizen Automatic Double Eagle",
  "d": "Automático · esfera azul · brazalete de acero",
  "img": "catalog/reloj-citizen-double-eagle.jpg"
 },
 {
  "id": "k03",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Reloj esqueleto azul",
  "d": "Esfera esqueleto · correa de piel azul",
  "img": "catalog/reloj-esqueleto-azul.jpg"
 },
 {
  "id": "k04",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Calvin Klein cuarzo",
  "d": "Caja oro rosa · esfera crema · correa marrón",
  "img": "catalog/reloj-calvin-klein.jpg"
 },
 {
  "id": "k05",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Orient cronógrafo dorado",
  "d": "Esfera crema · brazalete dorado",
  "img": "catalog/reloj-orient-dorado.jpg"
 },
 {
  "id": "k06",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Omax cuarzo esfera granate",
  "d": "Caja rectangular · brazalete de acero",
  "img": "catalog/reloj-omax-granate.jpg"
 },
 {
  "id": "k07",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Sveston Cruise",
  "d": "Esfera azul y crema · correa de piel verde",
  "img": "catalog/reloj-sveston-cruise.jpg"
 },
 {
  "id": "k08",
  "sec": "acc",
  "sub": "Relojes",
  "n": "Casio cuarzo negro",
  "d": "Esfera negra con índices dorados · brazalete negro",
  "img": "catalog/reloj-casio-negro.jpg"
 },
 {
  "id": "k09",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo plata con circonitas",
  "d": "Doble barra con pavé",
  "img": "catalog/anillo-plata-circonitas.jpg"
 },
 {
  "id": "k10",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo plata con piedra azul",
  "d": "Sello oval grabado",
  "img": "catalog/anillo-plata-piedra-azul.jpg"
 },
 {
  "id": "k11",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo negro con detalle cobre",
  "d": "Sello cuadrado",
  "img": "catalog/anillo-negro-cobre.jpg"
 },
 {
  "id": "k12",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo plata con piedra verde",
  "d": "Cabujón verde oscuro",
  "img": "catalog/anillo-plata-piedra-verde.jpg"
 },
 {
  "id": "k13",
  "sec": "acc",
  "sub": "Gafas",
  "n": "Gafas de sol marrón",
  "d": "Montura plana gruesa · lente marrón",
  "img": "catalog/gafas-sol-marron.jpg"
 },
 {
  "id": "k14",
  "sec": "acc",
  "sub": "Gafas",
  "n": "Gafas de sol negras",
  "d": "Montura wayfarer · lente oscura",
  "img": "catalog/gafas-sol-negras.jpg"
 },
 {
  "id": "k15",
  "sec": "acc",
  "sub": "Gafas",
  "n": "Gafas de montura negra",
  "d": "Puente doble · lente transparente",
  "img": "catalog/gafas-montura-negra.jpg"
 },
 {
  "id": "k16",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Alrayan 33",
  "d": "Frasco negro y dorado",
  "img": "catalog/perfume-alrayan-33.jpg"
 },
 {
  "id": "k17",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Imperative Homme",
  "d": "Hemani · edición limitada",
  "img": "catalog/perfume-imperative-homme.jpg"
 },
 {
  "id": "k18",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Rakeed",
  "d": "Edenrobe · frasco negro mate",
  "img": "catalog/perfume-rakeed-edenrobe.jpg"
 },
 {
  "id": "k19",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo plata con piedra marrón",
  "d": "Sello oval · cabujón marrón oscuro",
  "img": "catalog/anillo-plata-piedra-marron.jpg"
 },
 {
  "id": "k20",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo negro oxidado",
  "d": "Acabado envejecido · relieve irregular",
  "img": "catalog/anillo-negro-oxidado.jpg"
 },
 {
  "id": "k21",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Alianza plata mate con línea negra",
  "d": "Banda lisa",
  "img": "catalog/alianza-plata-linea-negra.jpg"
 },
 {
  "id": "k22",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Alianza plata mate con doble línea negra",
  "d": "Banda lisa",
  "img": "catalog/alianza-plata-doble-linea.jpg"
 },
 {
  "id": "k23",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Alianza trenzado celta bicolor",
  "d": "Interior dorado · dibujo trenzado",
  "img": "catalog/alianza-celta-bicolor.jpg"
 },
 {
  "id": "k24",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Alianza negra mate",
  "d": "Borde biselado",
  "img": "catalog/alianza-negra-mate.jpg"
 },
 {
  "id": "k25",
  "sec": "acc",
  "sub": "Anillos",
  "n": "Anillo sello negro",
  "d": "Piedra negra cuadrada · grabado",
  "img": "catalog/anillo-sello-negro-onix.jpg"
 },
 {
  "id": "k26",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Black Ziz (BN)",
  "d": "Eau de toilette · 100 ml",
  "img": "catalog/perfume-black-ziz.jpg"
 },
 {
  "id": "k27",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Islanders (Dorall Collection)",
  "d": "Eau de toilette · 30 ml",
  "img": "catalog/perfume-islanders-dorall.jpg"
 },
 {
  "id": "k28",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Jazz Aromatic",
  "d": "Eau de toilette for him · 100 ml · amaderada",
  "img": "catalog/perfume-jazz-aromatic.jpg"
 },
 {
  "id": "k29",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Chansy Dark Night",
  "d": "Eau de toilette · 100 ml",
  "img": "catalog/perfume-chansy-dark-night.jpg"
 },
 {
  "id": "k30",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "PS... Madrid",
  "d": "Frasco cuadrado · tapa negra",
  "img": "catalog/perfume-ps-madrid.jpg"
 },
 {
  "id": "k31",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "PS... Role Model",
  "d": "Eau de parfum · 50 ml",
  "img": "catalog/perfume-ps-role-model.jpg"
 },
 {
  "id": "k32",
  "sec": "perf",
  "sub": "Perfumes",
  "n": "Timeus (Edenrobe)",
  "d": "Degradado ámbar · tapa efecto madera",
  "img": "catalog/perfume-timeus-edenrobe.jpg"
 },
 {
  "id": "k33",
  "sec": "acc",
  "sub": "Pulseras",
  "n": "Pulsera de cuero trenzado negro",
  "d": "Placa de acero pulido",
  "img": "catalog/pulsera-cuero-trenzado-negro.jpg"
 }
];

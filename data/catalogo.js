/* ================================================================
   CATÁLOGO DE VECINOS BONATERRA — fuente única de datos.
   Lo usan: la página (index.html), la base de conocimientos del agente
   (kb/) y las imágenes para compartir (img/share/).
   Después de editar, corre:  python _tools/build.py
   ================================================================ */

const CATEGORIAS = [
  {id:"todos",    label:"Todo",               i:"layout-grid"},
  {id:"comida",   label:"Comida",             i:"utensils"},
  {id:"cafe",     label:"Café",               i:"coffee"},
  {id:"hogar",    label:"Hogar",              i:"house"},
  {id:"auto",     label:"Auto",               i:"car"},
  {id:"belleza",  label:"Belleza",            i:"scissors"},
  {id:"salud",    label:"Salud",              i:"stethoscope"},
  {id:"tienda",   label:"Papelería y regalos",i:"gift"},
  {id:"limpieza", label:"Tenis y accesorios", i:"footprints"},
  {id:"bebidas",  label:"Bebidas y licores",  i:"wine"},
  {id:"mercadito",label:"Mercadito",          i:"shopping-basket"},
];
const QUICK = ["Carne asada","Plomero","Cerveza","Inyección","Lavado de auto","Niñera","Minisplit","Tablaroca"];

const NEGOCIOS = [
  {
    id:"martinez-auto",
    nombre:"Autoservicio Martínez · Tu auto",
    responsable:"José Juan Martínez Velarde",
    categorias:["auto"],
    descripcion:"Lavado y detallado de autos a domicilio en Bonaterra.",
    imagen:"img/martinez-auto.jpg",
    tipo:"servicio",
    secciones:[
      {titulo:"Servicios para tu auto", items:[
        {n:"Lavado de carros"},{n:"Lavado de interiores"},{n:"Pulido y encerado"}]},
    ],
    nota:"Precio según cotización (tamaño del auto y servicio).",
    keywords:"carro coche auto camioneta lavado detallado interiores pulido encerado",
  },
  {
    id:"martinez-hogar",
    nombre:"Autoservicio Martínez · Tu hogar",
    responsable:"José Juan Martínez Velarde",
    categorias:["hogar"],
    descripcion:"Mantenimiento para tu casa: lavado de salas y tinacos, pintura e impermeabilización.",
    imagen:"img/martinez-hogar.jpg", logo:"#fdf6ee",
    tipo:"servicio",
    secciones:[
      {titulo:"Servicios para tu hogar", items:[
        {n:"Lavado de salas y sillas"},{n:"Lavado de tinacos y aljibes"},{n:"Pintura de casa"},{n:"Impermeabilización"}]},
    ],
    nota:"Precio según cotización.",
    keywords:"tinaco aljibe cisterna pintor pintura impermeabilizar impermeabilizacion goteras sala sillon sillas limpieza",
  },
  {
    id:"beauty-nini",
    nombre:"Beauty Nini Studio",
    categorias:["belleza"],
    descripcion:"Maquillaje profesional, peinados y uñas. Makeup artist & nails.",
    imagen:"img/beautynini.png", logo:"#5e3d38",
    instagram:"beautyninistudio",
    tipo:"cita",
    secciones:[
      {titulo:"Maquillaje y peinado", items:[
        {n:"Maquillaje social / glam", p:600},
        {n:"Ondas / alaciado (cabello corto a medio)", p:400},
        {n:"Ondas / alaciado (cabello largo o abundante)", p:500},
        {n:"Recogido / medio recogido", p:550},
        {n:"Maquillaje + ondas / alaciado", p:950}]},
      {titulo:"Uñas", items:[{n:"Uñas (precios por confirmar)"}]},
    ],
    keywords:"maquillaje makeup peinado uñas nails alaciado ondas boda xv graduacion evento",
  },
  {
    id:"matuclub",
    nombre:"MatuClub Coffee Bar",
    categorias:["cafe"],
    descripcion:"“Con fe y café todo se puede.” Café de especialidad, frappés, matcha y bebidas sin café.",
    imagen:"img/matuclub.jpg", logo:"#2b2e33",
    tipo:"pedido",
    carrito:true,
    secciones:[
      {titulo:"Bebidas calientes", items:[
        {n:"Americano",p:40},{n:"Latte",m:"Latte caliente",p:70},{n:"Latte de sabor",m:"Latte de sabor caliente",p:75},{n:"Capuchino",p:70},{n:"Chocolate",p:50}]},
      {titulo:"Bebidas frías", items:[
        {n:"Latte",m:"Latte frío",p:70},{n:"Latte de sabor",m:"Latte de sabor frío",p:75},{n:"White mokaccino",p:75},{n:"Mokaccino",p:75},
        {n:"Dirty matcha",p:110},{n:"Latte churro",p:105},{n:"Latte lotus",p:105}]},
      {titulo:"Frappés", items:[
        {n:"Frappé taro",p:80},{n:"Frappé galleta",p:80},{n:"Frappé vainilla",p:80},{n:"Frappé matcha",p:80},
        {n:"Frappé capuchino",p:80},{n:"Frappé caramelo",p:80},{n:"Frappé mazapán",p:80}]},
      {titulo:"Espresso tonic", items:[
        {n:"Clásico",m:"Espresso tonic clásico",p:70},{n:"Mango",m:"Espresso tonic mango",p:75},{n:"Maracuyá",m:"Espresso tonic maracuyá",p:75},{n:"Manzana verde",m:"Espresso tonic manzana verde",p:75}]},
      {titulo:"Sin café", items:[
        {n:"Matcha",p:85},{n:"Matcha sabor",p:90},{n:"Matcha frutos rojos",p:95},{n:"Matcha burberry",p:95},
        {n:"Chai",p:75},{n:"Chai de sabor",p:85},{n:"Taro",p:75}]},
      {titulo:"Extras", items:[
        {n:"Cold foam",p:15},{n:"Cold foam de sabor",p:20},{n:"Shot espresso",p:25},{n:"Leche de avena",p:15}]},
    ],
    nota:"Sabores para lattes: vainilla, caramelo, crema irlandesa, tiramisú, avellana, coco. Dinos el sabor en el chat.",
    keywords:"cafe coffee latte frappe matcha chai americano capuchino bebida",
  },
  {
    id:"bonne-papier",
    nombre:"Bonne Papier",
    categorias:["tienda"],
    descripcion:"Papelería y regalos.",
    imagen:"img/bonnepapier.png", logo:"#6e2f2f",
    tipo:"pedido",
    horario:[null,["09:30","20:00"],["09:30","20:00"],["09:30","20:00"],["09:30","20:00"],["09:30","20:00"],["10:00","17:00"]],
    secciones:[{titulo:"Productos", items:[{n:"Papelería y útiles escolares"},{n:"Regalos"},{n:"Otro (lo escribo en el chat)"}]}],
    keywords:"papeleria utiles escolares regalo cuaderno lapiz impresion",
  },
  {
    id:"corazon-contento",
    nombre:"Corazón Contento",
    categorias:["comida"],
    descripcion:"Comida casera con envío a domicilio. “Cocinamos con amor, para ti y tu familia.”",
    imagen:"img/corazoncontento.png",
    tipo:"pedido",
    ubicacion:"Plaza Comercial Bonacenter, local 3",
    pagos:["Efectivo","Tarjeta","Transferencia"],
    entrega:"Envío a domicilio",
    horario:[null,["08:00","17:00"],["08:00","17:00"],["08:00","17:00"],["08:00","17:00"],["08:00","17:00"],null],
    secciones:[{titulo:"Pedido", items:[{n:"Comida del día (pregunta el menú)"}]}],
    keywords:"comida casera corrida menu del dia caldo sopa almuerzo comida a domicilio",
  },
  {
    id:"dental-medina",
    nombre:"Medina Clínica Dental",
    categorias:["salud"],
    descripcion:"Odontología general y especializada para niños y adultos.",
    imagen:"img/dental.png",
    tipo:"cita",
    secciones:[{titulo:"Tratamientos", items:[
      {n:"Ortodoncia (brackets)"},{n:"Blanqueamiento"},{n:"Carillas"},{n:"Zirconias"},
      {n:"Rehabilitación"},{n:"Ortopedia"},{n:"Cirugía"},{n:"Revisión / limpieza"}]}],
    keywords:"dentista dental muelas brackets ortodoncia blanqueamiento limpieza carillas zirconia niños",
  },
  {
    id:"happy-burger",
    nombre:"Happy Burger",
    categorias:["comida"],
    descripcion:"Hamburguesas smash con carne premium y queso amarillo. “Don't worry, be happy.”",
    imagen:"img/happyburger.webp", logo:"#f5b21b",
    tipo:"pedido",
    carrito:true,
    pendiente:"Falta horario y ubicación",
    incluye:"Combo = hamburguesa + papas + refresco.",
    secciones:[
      {titulo:"Smash Burger", items:[
        {n:"Sola", d:"Carne + queso amarillo", m:"Smash Burger sola", p:69},
        {n:"En combo", m:"Smash Burger en combo", p:129}]},
      {titulo:"Happy Burger", items:[
        {n:"Sola", d:"Carne, queso amarillo y cebolla caramelizada", m:"Happy Burger sola", p:69},
        {n:"En combo", m:"Happy Burger en combo", p:129}]},
      {titulo:"American Burger", items:[
        {n:"Sola", d:"Carne, queso, cebolla caramelizada, lechuga, jitomate, cebolla y pepinillos", m:"American Burger sola", p:79},
        {n:"En combo", m:"American Burger en combo", p:139}]},
      {titulo:"Chicken Burger", items:[
        {n:"Sola", d:"Pollo, queso amarillo, lechuga, jitomate y cebolla", m:"Chicken Burger sola", p:79},
        {n:"En combo", m:"Chicken Burger en combo", p:139}]},
      {titulo:"Camarón Burger", items:[
        {n:"Sola", d:"Camarón, queso amarillo, lechuga, jitomate y cebolla", m:"Camarón Burger sola", p:125},
        {n:"En combo", m:"Camarón Burger en combo", p:185}]},
      {titulo:"Monster Burger", items:[
        {n:"Sola", d:"Doble carne, queso, tocino, lechuga, jitomate, cebolla y pepinillos", m:"Monster Burger sola", p:130},
        {n:"En combo", m:"Monster Burger en combo", p:189}]},
      {titulo:"Para compartir", items:[
        {n:"Mundial Box", d:"4 smash burgers + 300 g de papas fritas + 260 g de aros de cebolla", p:350},
        {n:"Boneless Mundialistas", d:"1 kg de boneless + 2 porciones de papas (300 g)", p:350}]},
      {titulo:"Extras", items:[
        {n:"Cambiar refresco por malteada", d:"Solo en combos", p:40}]},
    ],
    keywords:"hamburguesa burger smash boneless papas aros cebolla malteada combo camaron pollo comida rapida",
  },
  {
    id:"brillaxion",
    nombre:"Brillaxion",
    categorias:["limpieza"],
    descripcion:"Limpieza profesional de tenis y accesorios.",
    imagen:"img/brillaxion.jpg", logo:"#000000",
    tipo:"servicio",
    secciones:[{titulo:"Servicios", items:[{n:"Limpieza de tenis"},{n:"Limpieza de accesorios (gorras, bolsas…)"}]}],
    keywords:"tenis sneakers zapatos limpieza gorra bolsa accesorios",
  },
  {
    id:"don-carbon",
    nombre:"Don Carbón",
    categorias:["comida"],
    descripcion:"Carnes asadas al carbón por kilo o medio kilo, con todo y guarniciones. Envío gratis en Bonaterra.",
    imagen:"img/doncarbon.jpg",
    tipo:"pedido",
    carrito:true,
    entrega:"Envío gratis en Bonaterra",
    pagos:["Efectivo","Tarjeta"],
    promos:[{t:"Envío gratis en Bonaterra", d:"En cualquier pedido de carne asada."}],
    horario:[["12:00","16:00"],null,null,["12:00","16:00"],["12:00","16:00"],["12:00","16:00"],["12:00","16:00"]],
    incluye:"Cada kilo o medio kilo incluye: tortillas, cebollita asada, chiles toreados, salsas y 1 chorizo corona.",
    secciones:[
      {titulo:"Arrachera", items:[
        {n:"1 kg", m:"Arrachera 1 kg", p:240},
        {n:"½ kg", m:"Arrachera ½ kg", p:140}]},
      {titulo:"Tradicional (peinecillo o lomo)", items:[
        {n:"Peinecillo · 1 kg", m:"Tradicional peinecillo 1 kg", p:280},
        {n:"Peinecillo · ½ kg", m:"Tradicional peinecillo ½ kg", p:155},
        {n:"Lomo · 1 kg", m:"Tradicional lomo 1 kg", p:280},
        {n:"Lomo · ½ kg", m:"Tradicional lomo ½ kg", p:155}]},
      {titulo:"Sirloin", items:[
        {n:"1 kg", m:"Sirloin 1 kg", p:290},
        {n:"½ kg", m:"Sirloin ½ kg", p:165}]},
      {titulo:"Extras", items:[
        {n:"Chistorra", p:75},
        {n:"Papa con carne", p:90},
        {n:"Papa con queso y mantequilla", p:70},
        {n:"Frijoles puercos ½ L", m:"Frijoles puercos ½", p:50},
        {n:"Frijoles puercos ¼ L", m:"Frijoles puercos ¼", p:25},
        {n:"Chorizo corona (1 pz)", p:25},
        {n:"Tortillas extra (½ kg)", p:15}]},
    ],
    keywords:"carne asada carnes asadas arrachera sirloin sirlon peinecillo lomo carbon parrillada chistorra frijoles puercos domingo",
  },
  {
    id:"licorerias-herrera",
    nombre:"Licorerías Herrera",
    categorias:["bebidas"],
    descripcion:"Cerveza, vinos y licores con servicio a domicilio.",
    imagen:"img/licorerias-herrera.jpg",
    tipo:"pedido",
    entrega:"Servicio a domicilio",
    edad18:true,
    pendiente:"Falta lista de precios y horario",
    secciones:[{titulo:"¿Qué se te antoja?", items:[{n:"Cerveza"},{n:"Vinos"},{n:"Licores"}]}],
    nota:"Venta exclusiva a mayores de 18 años. Al entregar se pide identificación oficial.",
    keywords:"cerveza chelas cheve vino licor licores tequila whisky ron vodka mezcal brandy alcohol pisto deposito",
  },
  {
    id:"muros-plafones",
    nombre:"Muros & Plafones",
    responsable:"Misael González",
    categorias:["hogar"],
    descripcion:"Instalaciones de tablaroca: muros, plafones, closets, entrepaños y todo tipo de detalles.",
    imagen:"img/muros-plafones.jpg",
    tipo:"servicio",
    secciones:[{titulo:"Servicios", items:[
      {n:"Muro divisorio"},{n:"Plafón"},{n:"Closet"},{n:"Entrepaños y repisas"},{n:"Otros detalles en tablaroca"}]}],
    nota:"Precio según medidas. Puedes mandar fotos y medidas aproximadas por WhatsApp.",
    keywords:"tablaroca durock plafon plafones muro divisorio closet entrepaños repisas nicho panel rey yeso remodelacion",
  },
  {
    id:"brio-car-wash",
    nombre:"Brio Car Wash Móvil",
    categorias:["auto"],
    descripcion:"Lavado de autos a domicilio, exclusivo para Bonaterra. “Tú aprovechas tu tiempo, nosotros lavamos tu auto.”",
    imagen:"img/brio.jpg",
    tipo:"servicio",
    secciones:[{titulo:"Servicios", items:[
      {n:"Lavado exterior e interior"},{n:"Aspirado profundo"},{n:"Aromatización"},{n:"Brillo de llantas y plásticos"}]}],
    nota:"Precio según el tamaño del auto. Llegan a tu casa en moto.",
    keywords:"lavado auto carro coche car wash a domicilio aspirado interiores llantas",
  },
  {
    id:"jr-minisplit",
    nombre:"JR Minisplit y Refrigeración",
    responsable:"Ing. Juan Ramón Iñiguez Villa",
    categorias:["hogar"],
    descripcion:"Servicio, reparación y venta de minisplits residenciales y comerciales, y cuartos fríos. Garantía en sus trabajos.",
    imagen:"img/jr-minisplit.jpg", logo:"#ffffff",
    tipo:"servicio",
    secciones:[
      {titulo:"Minisplit", items:[
        {n:"Mantenimiento / limpieza"},{n:"No enfría o falla"},{n:"Instalación"},{n:"Venta de equipo nuevo"}]},
      {titulo:"Comercial", items:[{n:"Minisplit comercial"},{n:"Cuartos fríos"}]},
    ],
    keywords:"minisplit clima aire acondicionado refrigeracion mantenimiento instalacion cuarto frio tecnico",
  },
  {
    id:"cerrajeria-carrillo",
    nombre:"Cerrajería Carrillo",
    categorias:["hogar","auto"],
    descripcion:"Cerrajería 24 horas: apertura de autos y casas, instalación de chapas y más.",
    imagen:"img/cerrajeria-carrillo.jpg", logo:"#0b0b0b",
    tipo:"servicio",
    h24:true,
    secciones:[{titulo:"Servicios", items:[
      {n:"Me quedé afuera de mi casa"},{n:"Me quedé afuera de mi auto"},{n:"Instalación o cambio de chapa"},{n:"Otro"}]}],
    keywords:"cerrajero cerrajeria llave chapa abrir puerta auto casa 24 horas urgente",
  },
  {
    id:"mercadito",
    nombre:"Mercadito del Parque Lineal",
    categorias:["mercadito","comida"],
    descripcion:"Todos los miércoles en el Parque Lineal. Productos frescos y artesanales de vecinos.",
    icon:"shopping-basket",
    tipo:"pedido",
    ubicacion:"Parque Lineal, Bonaterra",
    soloDia:3, // miércoles
    pendiente:"Falta horario del mercadito",
    secciones:[{titulo:"Puestos", items:[
      {n:"Pan de masa madre"},{n:"Pasteles Dulce Deleite"},{n:"Frutas y verduras"},{n:"Quesos y lácteos"},{n:"Tamales"}]}],
    nota:"Puedes apartar tu pedido por WhatsApp y recogerlo el miércoles.",
    keywords:"mercado tianguis pan masa madre pastel postre fruta verdura queso lacteos tamales miercoles",
  },
];

/* ============ MEJORANDO LA CASA ============
   Catálogo de servicios del hogar. "prov" = ids de NEGOCIOS que lo ofrecen.
   Si no hay proveedor, la solicitud igual llega por WhatsApp y la plataforma consigue uno. */
const CASA = [
  {grupo:"Reparaciones y urgencias", gi:"siren", servicios:[
    {id:"plomeria", i:"droplet", n:"Plomería", d:"Fugas, WC, regaderas, llaves y tuberías.",
      p:["Fuga de agua","El WC no funciona o tira agua","Llave o regadera gotea","Instalar o cambiar muebles de baño","No llega agua / bomba o tinaco no llena","Cambio de tubería"], k:"plomero fontanero fuga agua baño wc taza regadera lavabo tuberia"},
    {id:"electricidad", i:"zap", n:"Electricista", d:"Apagones, contactos, lámparas y ventiladores.",
      p:["Se bota la pastilla / apagones","Contacto o apagador no sirve","Instalar lámpara o ventilador","Olor a quemado / cortocircuito","Ampliar o revisar instalación","Cambio de centro de carga"], k:"electricista luz electrico contacto apagador pastilla lampara ventilador corto"},
    {id:"cerrajeria", i:"key-round", n:"Cerrajería", d:"Aperturas, cambio de chapas y copias. Servicio 24 horas.", prov:["cerrajeria-carrillo"],
      p:["Me quedé afuera","Cambiar chapa o cilindro","Chapa de seguridad","Abrir caja fuerte o mueble"], k:"cerrajero llave chapa puerta abrir"},
    {id:"desazolve", i:"waves", n:"Desazolve y drenaje", d:"Drenajes tapados, registros y malos olores.",
      p:["Drenaje o coladera tapada","Registro desbordado","Malos olores","Limpieza preventiva de registros"], k:"desazolve drenaje tapado coladera registro olor caño"},
    {id:"gas", i:"flame", n:"Gas y calentadores", d:"Calentadores, boilers, fugas e instalaciones de gas.",
      p:["Huele a gas","El calentador no enciende","Instalar calentador / boiler","Cambio de mangueras o regulador"], k:"gas boiler calentador fuga estufa regulador agua caliente"},
    {id:"electrodomesticos", i:"washing-machine", n:"Reparación de electrodomésticos", d:"Lavadoras, refrigeradores, estufas y más.",
      p:["Lavadora","Secadora","Refrigerador","Estufa u horno","Microondas","Otro aparato"], k:"lavadora refri refrigerador estufa secadora reparacion tecnico linea blanca"},
  ]},
  {grupo:"Clima y confort", gi:"thermometer-snowflake", servicios:[
    {id:"minisplit", i:"air-vent", n:"Aire acondicionado / minisplit", d:"Limpieza, mantenimiento, instalación y recarga de gas.", prov:["jr-minisplit"],
      p:["Limpieza / mantenimiento","No enfría","Gotea agua","Instalar equipo nuevo","Recarga de gas","Hace ruido"], k:"minisplit clima aire acondicionado mantenimiento enfria"},
    {id:"mosquiteros", i:"bug", n:"Mosquiteros", d:"Mosquiteros nuevos y cambio de malla.",
      p:["Mosquiteros nuevos","Cambiar malla rota","Mosquitero para puerta"], k:"mosquitero malla moscos zancudos ventana"},
    {id:"persianas", i:"blinds", n:"Cortinas y persianas", d:"Instalación y reparación de persianas, cortinas y cortineros.",
      p:["Instalar persianas","Cortinas o cortineros","Reparar persiana"], k:"persiana cortina cortinero blackout"},
  ]},
  {grupo:"Mantenimiento", gi:"wrench", servicios:[
    {id:"pintura", i:"paint-roller", n:"Pintura", d:"Interiores, fachadas, bardas y herrería.", prov:["martinez-hogar"],
      p:["Interiores","Fachada","Barda","Rejas / herrería","Manchas de humedad"], k:"pintor pintura pintar fachada barda pared"},
    {id:"impermeabilizacion", i:"umbrella", n:"Impermeabilización", d:"Goteras, filtraciones y mantenimiento antes de lluvias.", prov:["martinez-hogar"],
      p:["Tengo goteras o filtraciones","Mantenimiento preventivo","Losa nueva"], k:"impermeabilizar impermeabilizante gotera techo losa humedad lluvia"},
    {id:"tinacos", i:"cylinder", n:"Lavado de tinacos y aljibes", d:"Limpieza y desinfección del agua de tu casa.", prov:["martinez-hogar"],
      p:["Lavar tinaco","Lavar aljibe / cisterna","Ambos"], k:"tinaco aljibe cisterna lavado agua limpieza"},
    {id:"fumigacion", i:"bug-off", n:"Fumigación y plagas", d:"Alacranes, cucarachas, hormigas, termitas y más.",
      p:["Alacranes","Cucarachas","Hormigas","Termitas","Mosquitos","Ratones"], k:"fumigar fumigacion plaga alacran cucaracha hormiga termita comejen raton"},
    {id:"jardineria", i:"trees", n:"Jardinería", d:"Corte de pasto, poda, riego y diseño de jardín.",
      p:["Corte de pasto","Poda de árboles o plantas","Sistema de riego","Diseño o arreglo de jardín","Retiro de ramas"], k:"jardinero jardin pasto poda arbol riego plantas"},
  ]},
  {grupo:"Limpieza", gi:"sparkles", servicios:[
    {id:"limpieza-hogar", i:"sparkles", n:"Limpieza del hogar", d:"Limpieza general, profunda o después de obra.",
      p:["Limpieza general","Limpieza profunda","Después de obra o mudanza","Planchado","Vidrios y ventanas"], k:"limpieza aseo señora muchacha limpiar casa planchar"},
    {id:"salas", i:"sofa", n:"Lavado de salas, colchones y alfombras", d:"Lavado de muebles tapizados a domicilio.", prov:["martinez-hogar"],
      p:["Sala","Sillas","Colchón","Alfombra o tapete"], k:"sala sillon sofa sillas colchon alfombra tapete lavado vapor"},
  ]},
  {grupo:"Mejoras y remodelación", gi:"hammer", servicios:[
    {id:"albanileria", i:"brick-wall", n:"Albañilería", d:"Ampliaciones, bardas, grietas y firmes.",
      p:["Ampliación / cuarto extra","Barda","Reparar grietas","Firme, banqueta o cochera"], k:"albañil albañileria construccion ampliacion barda grieta cemento"},
    {id:"pisos", i:"grid-3x3", n:"Pisos y azulejo", d:"Instalación y cambio de piso y azulejo.",
      p:["Instalar piso","Azulejo de baño o cocina","Reparar piezas levantadas o rotas"], k:"piso azulejo loseta porcelanato instalador"},
    {id:"tablaroca", i:"panels-top-left", n:"Tablaroca y plafones", d:"Muros divisorios, plafones, nichos y repisas.", prov:["muros-plafones"],
      p:["Muro divisorio","Plafón","Nichos o repisas","Reparación"], k:"tablaroca durock plafon muro nicho"},
    {id:"herreria", i:"fence", n:"Herrería", d:"Protecciones, puertas, portones y soldadura.",
      p:["Protecciones","Puerta o portón","Barandal","Pérgola","Reparación / soldadura"], k:"herrero herreria proteccion porton reja soldadura barandal"},
    {id:"carpinteria", i:"hammer", n:"Carpintería", d:"Closets, cocinas, puertas y reparación de muebles.",
      p:["Closet","Cocina integral","Puerta de madera","Reparar mueble"], k:"carpintero carpinteria closet cocina mueble madera puerta"},
    {id:"canceleria", i:"app-window", n:"Vidrio y aluminio", d:"Canceles de baño, ventanas, vidrios y espejos.",
      p:["Cancel de baño","Ventanas","Vidrio roto","Espejo"], k:"cancel canceleria aluminio vidrio ventana espejo vidriero"},
    {id:"techos", i:"tent", n:"Techos, toldos y pérgolas", d:"Techos de lámina o policarbonato, toldos y domos.",
      p:["Techo para cochera o patio","Toldo","Pérgola","Domo"], k:"techo toldo pergola domo policarbonato lamina sombra cochera"},
    {id:"solar", i:"sun", n:"Paneles y calentadores solares", d:"Ahorra en luz y gas con energía solar.",
      p:["Cotizar paneles solares","Calentador solar","Mantenimiento"], k:"panel paneles solares calentador solar ahorro luz cfe"},
  ]},
  {grupo:"Tecnología y seguridad", gi:"shield-check", servicios:[
    {id:"camaras", i:"cctv", n:"Cámaras y alarmas", d:"Instalación de cámaras, alarmas y timbres con video.",
      p:["Instalar cámaras","Revisar sistema existente","Alarma","Timbre con cámara / videoportero"], k:"camaras cctv seguridad alarma videoportero timbre"},
    {id:"internet", i:"wifi", n:"Internet y WiFi", d:"Mejora la señal en toda tu casa.",
      p:["El WiFi no llega a toda la casa","Instalar repetidor o mesh","Cableado de red"], k:"internet wifi señal red repetidor modem"},
    {id:"tv", i:"tv", n:"Instalación de TV y soportes", d:"Montaje de pantallas, ocultar cables y audio.",
      p:["Montar TV en pared","Ocultar cables","Barra de sonido / audio"], k:"tv pantalla television soporte montar"},
    {id:"porton", i:"door-open", n:"Motores para portón", d:"Instalación, reparación y controles.",
      p:["Instalar motor","Reparar motor","Controles adicionales"], k:"motor porton cochera control automatico"},
  ]},
  {grupo:"Pequeños arreglos y apoyo", gi:"hand-helping", servicios:[
    {id:"todologo", i:"wrench", n:"Maestro todólogo", d:"Pequeños arreglos: colgar, armar, ajustar.",
      p:["Colgar cuadros, repisas o espejos","Armar muebles","Arreglos menores varios"], k:"todologo handyman arreglos colgar armar muebles"},
    {id:"fletes", i:"truck", n:"Fletes y mudanzas", d:"Mudanzas, fletes y retiro de escombro o cacharros.",
      p:["Mudanza","Flete de muebles","Retiro de escombro","Retiro de cacharros"], k:"flete mudanza escombro cacharros camioneta"},
  ]},
];

const CUIDADOS = [
  {grupo:"Salud en casa", gi:"heart-pulse", servicios:[
    {id:"enfermeria", i:"heart-pulse", n:"Enfermería a domicilio", d:"Curaciones, signos vitales, sueros y cuidados postoperatorios.",
      aviso:"Te enviamos personal con cédula profesional de enfermería.",
      p:["Curación de herida","Toma de presión / glucosa","Retiro de puntos","Aplicación de suero","Cuidado postoperatorio","Sonda o cuidados especiales"], k:"enfermera enfermero curacion herida suero presion glucosa puntos sonda postoperatorio"},
    {id:"inyecciones", i:"syringe", n:"Aplicación de inyecciones", d:"Intramuscular, intravenosa o subcutánea, en tu casa.",
      aviso:"Es necesario tener la receta médica a la mano. Te la pediremos por WhatsApp.",
      p:["Intramuscular","Intravenosa","Subcutánea (insulina, etc.)","Tratamiento de varios días"], k:"inyeccion inyecciones inyectar aplicar ampolleta vacuna insulina antibiotico"},
    {id:"laboratorio", i:"test-tube", n:"Toma de muestras a domicilio", d:"Análisis de laboratorio sin salir de casa.",
      p:["Química sanguínea","Biometría hemática","Examen general de orina","Prueba de embarazo","Otro estudio"], k:"laboratorio analisis muestra sangre estudios quimica biometria orina"},
    {id:"medico", i:"stethoscope", n:"Consulta médica a domicilio", d:"Médico general en tu casa para ti o tu familia.",
      p:["Malestar general / fiebre","Infección (garganta, estómago…)","Seguimiento de enfermedad crónica","Certificado médico"], k:"doctor medico consulta enfermo fiebre gripa certificado"},
    {id:"fisioterapia", i:"activity", n:"Fisioterapia y rehabilitación", d:"Sesiones en casa para lesiones, dolor o recuperación.",
      p:["Lesión deportiva","Dolor de espalda o cuello","Rehabilitación después de cirugía","Movilidad de adulto mayor"], k:"fisioterapia fisio rehabilitacion terapia dolor espalda lesion masaje"},
    {id:"nutricion", i:"apple", n:"Nutrición", d:"Planes de alimentación para toda la familia.",
      p:["Plan de alimentación","Bajar de peso","Control de diabetes o presión","Nutrición infantil"], k:"nutriologa nutriologo nutricion dieta peso alimentacion"},
    {id:"psicologia", i:"brain", n:"Psicología", d:"Acompañamiento emocional presencial o en línea.",
      p:["Ansiedad o estrés","Terapia de pareja","Niños y adolescentes","Prefiero en línea"], k:"psicologo psicologa terapia ansiedad depresion emocional"},
  ]},
  {grupo:"Adultos mayores", gi:"hand-heart", servicios:[
    {id:"cuidador", i:"hand-heart", n:"Cuidador(a) de adulto mayor", d:"Compañía y cuidado por horas, turnos o de planta.",
      aviso:"Verificamos identidad, referencias y experiencia de cada cuidador(a).",
      p:["Por horas","Turno de día","Turno de noche","24 horas / de planta","Acompañamiento a citas médicas"], k:"cuidador cuidadora adulto mayor abuelito abuelita anciano acompañante"},
    {id:"equipo-medico", i:"accessibility", n:"Renta de equipo médico", d:"Sillas de ruedas, camas hospitalarias, oxígeno y más.",
      p:["Silla de ruedas","Cama hospitalaria","Concentrador de oxígeno","Andadera o bastón"], k:"renta silla ruedas cama hospital oxigeno andadera equipo medico"},
  ]},
  {grupo:"Niños", gi:"baby", servicios:[
    {id:"ninera", i:"baby", n:"Niñera", d:"Cuidado de tus hijos por horas, noches o fijo.",
      aviso:"Verificamos identidad y referencias. Puedes conocerla antes del servicio.",
      p:["Por unas horas","Noche / salida","Fija entre semana","Varios niños","Bebé (menos de 1 año)"], k:"niñera nana babysitter cuidar niños bebe"},
    {id:"tareas", i:"book-open", n:"Tareas y regularización", d:"Asesorías para primaria, secundaria, prepa e inglés.",
      p:["Primaria","Secundaria","Preparatoria","Inglés","Matemáticas"], k:"tareas maestra maestro asesoria regularizacion clases ingles matematicas"},
  ]},
  {grupo:"Mascotas", gi:"paw-print", servicios:[
    {id:"paseo-perros", i:"dog", n:"Paseo de perros", d:"Paseos diarios o algunos días a la semana.",
      p:["Paseo diario","Algunos días a la semana","Solo una vez","Perro grande o de energía alta"], k:"paseo perro perros pasear paseador mascota"},
    {id:"cuidado-mascotas", i:"cat", n:"Cuidado de mascotas", d:"Visitas en casa o pensión mientras viajas.",
      p:["Visitas mientras viajo","Pensión / hospedaje","Comida y agua","Gatos"], k:"cuidar mascota gato perro pension viaje vacaciones"},
    {id:"estetica-canina", i:"scissors", n:"Estética canina a domicilio", d:"Baño, corte, uñas y oídos sin salir de casa.",
      p:["Baño","Corte","Uñas y oídos","Desparasitación externa"], k:"estetica canina baño perro corte grooming"},
    {id:"veterinario", i:"paw-print", n:"Veterinario a domicilio", d:"Consultas, vacunas y desparasitación en casa.",
      p:["Consulta","Vacunas","Desparasitación","Urgencia"], k:"veterinario vet vacuna perro gato desparasitar"},
  ]},
];

/* Catálogos de servicios con el mismo flujo (elige → cuéntanos → te confirmamos) */
const CATALOGOS = {
  casa:{ titulo:"Mejorando la casa", icon:"hammer", grupos:CASA, cls:"",
    h1:"¿Qué le hace falta a tu casa?",
    p:"Plomería, electricidad, minisplit, jardín y mucho más. Si aún no tenemos a alguien fijo para lo que necesitas, te lo conseguimos.",
    ph:"Ej: fuga, no enfría, alacranes…", extra:"Ej: la fuga está debajo del lavabo de la cocina" },
  cuidados:{ titulo:"Salud y cuidados", icon:"heart-handshake", grupos:CUIDADOS, cls:"care",
    h1:"Cuidamos a los tuyos, aquí en Bonaterra.",
    p:"Enfermería, inyecciones, cuidado de adultos mayores, niñeras y mascotas. Personas verificadas y de confianza.",
    ph:"Ej: inyección, niñera, pasear perro…", extra:"Ej: es para mi mamá de 78 años, necesita turno de noche",
    alerta:true },
};
for (const [cid,c] of Object.entries(CATALOGOS)) for (const g of c.grupos) for (const sv of g.servicios) sv.cat = cid;
const SERV_ALL = Object.values(CATALOGOS).flatMap(c => c.grupos.flatMap(g => g.servicios));
const SERVICIOS_CASA = CASA.flatMap(g => g.servicios);

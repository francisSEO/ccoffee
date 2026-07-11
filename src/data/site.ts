
const MENUS = {
    spanish: "/assets/carta/carta-ccoffee-septiembre-2025.pdf",
    english: "/assets/carta/carta-ccoffee-septiembre-2025-ENG.pdf"
};

export const siteData = {
    general: {
        title: "C Coffe Córdoba - Cafetería de especialidad",
        description: "C Coffe - La esencia del café en cada molécula",
        email: "contacto@c-coffee.es",
        instagram: "https://www.instagram.com/ccoffee.cordoba/",
        address: {
            line1: "Calle Alfonso XIII",
            line2: "Córdoba, España",
            mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d369.5778015684231!2d-4.776779729525563!3d37.885459161840025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6cdf004c6df209%3A0x565b7bbe441e71b0!2sC%20Coffee%20C%C3%B3rdoba!5e0!3m2!1ses!2ses!4v1742542516914!5m2!1ses!2ses",
            mapLink: "https://www.google.com/maps/place//data=!4m2!3m1!1s0xd6cdf004c6df209:0x565b7bbe441e71b0?sa=X&ved=1t:8290&ictx=111"
        },
        menuLink: MENUS.spanish,
        menuLinkEng: MENUS.english,
        logoWhite: "/assets/logo/logo-white.svg",
        logoColor: "/assets/logo/logo.png"
    },
    nav: [
        { label: "Quiénes somos", href: "#quienes" },
        { label: "Dónde estamos", href: "#donde" },
        { label: "Ver carta", href: MENUS.spanish, target: "_blank" }
    ],
    hero: {
        titlePrefix: "LAS COSAS BUENAS EMPIEZAN CON ",
        typedWords: [
            'CAFÉ',
            'CREATIVIDAD',
            'CAFÉ',
            'CALMA',
            'CÓRDOBA',
            'COMUNIDAD'
        ],
        buttons: [
            { label: "Ver carta", href: MENUS.spanish, style: "primary" },
            { label: "English Menu", href: MENUS.english, style: "text" }
        ]
    },
    statement: {
        text: [
            "Este no es solo un café.",
            { text: "Tu espacio.", highlight: true },
            "Tu pausa.",
            { text: "Tu momento con C.", highlight: true }
        ]
    },
    principles: [
        { number: "1.", title: "Esencia y Origen" },
        { number: "2.", title: "Sostenibilidad" },
        { number: "3.", title: "Minimalismo y Modernidad" },
        { number: "4.", title: "Transformación" }
    ],
    features: {
        title: "Café \nde especialidad.",
        cards: [
            { title: "Pasión en cada taza", description: "Cada sorbo es una experiencia única, elaborada con dedicación." },
            { title: "Hecho con alma", description: "Seleccionamos los mejores granos para despertar tus sentidos." },
            { title: "Aroma único", description: "Disfruta del equilibrio perfecto entre aroma y sabor." },
            { title: "Tu pausa perfecta", description: "Un rincón acogedor para disfrutar sin prisas." }
        ]
    },
    // Composición tipo mosaico decorativa (solo relleno visual, sin ampliar).
    // Todas las fotos son verticales; el campo "span" opcional destaca algunas:
    //   'big'  -> ocupa 2 columnas y 2 filas (destacada grande)
    //   'tall' -> ocupa 2 filas (más alargada)
    //   (sin span) -> celda vertical normal
    gallery: [
        { src: "/assets/images/galeria/clientes-barra-ventana.jpg", span: "big", alt: "Dos clientas charlando en la barra junto al ventanal de C Coffee, bañadas por la luz del atardecer" },
        { src: "/assets/images/galeria/matcha-latte-helado.jpg", alt: "Matcha latte helado servido en un vaso alto con pajita metálica" },
        { src: "/assets/images/galeria/vasos-papel-logo.jpg", alt: "Torres de vasos de papel para llevar con el logotipo azul de C Coffee" },
        { src: "/assets/images/galeria/molinillo-cafe-molido.jpg", span: "tall", alt: "Molinillo dosificando café recién molido en el portafiltros de la máquina de espresso" },
        { src: "/assets/images/galeria/sandwich-mixto-queso.jpg", span: "tall", alt: "Sándwich mixto tostado de jamón con queso fundido y pan crujiente" },
        { src: "/assets/images/galeria/sandwich-carrot-cake.jpg", alt: "Sándwich mixto y una porción de carrot cake con nueces sobre una mesa de madera al sol" },
        { src: "/assets/images/galeria/escaparate-logo-clientes.jpg", alt: "Dos clientes conversando tras el escaparate de C Coffee con el logotipo y los valores de la marca" }
    ]
};

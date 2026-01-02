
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
    about: {
        image: "/assets/images/cafe-tarta.jpeg",
        text: "El carbono es la base de la vida. Es el elemento que une al universo con la tierra y a las estrellas con nosotros. Homenaje a lo esencial, lo puro y lo imprescindible. Precisión del alquimista. Conexión entre ciencia y naturaleza, tradición e innovación. El sabor, como el carbono, es el núcleo de todo."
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
    gallery: [
        // Puedes usar type: 'image' o 'instagram'.
        // Para instagram, usa la url del post o la url del embed (iframe).
        // Link del post: https://www.instagram.com/p/CodigodelPost/
        // Link del Iframe: https://www.instagram.com/p/CodigodelPost/embed
        { type: 'instagram', src: "https://www.instagram.com/reel/DS6_CEKjK8w/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/reel/DS2FgPIDNH_/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/reel/DSpcBN4iHki/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/reel/DSXiW9oDIO5/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/reel/DSaJbr0jErZ/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/p/DSF1NxODGtq/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/p/DR0JO2PDAk1/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/reel/DRKQyGpDEkn/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/p/DRIKHZADBGF/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" },
        { type: 'instagram', src: "https://www.instagram.com/reel/DPeKWsHDCqK/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" }
    ]
};

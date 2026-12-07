export interface Project {
  client: string;
  title: string;
  description: string;
  tags: string[];
  initials: string;
  image?: string;
  href?: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  step: string;
  title: string;
  description: string;
}

export const site = {
  name: "Marco Gomes",
  role: "Software Developer",
  website: { label: "marcogomesweb.com", href: "http://marcogomesweb.com/" },
  title: "Marco Gomes — Software Developer",
  description:
    "Desarrollo páginas web a medida, modernas y rápidas para convertir visitas en clientes.",
};

const WHATSAPP_NUMBER = "34603041952";
const WHATSAPP_MESSAGE = "Hola Marco, quiero información sobre una web para mi negocio.";

export const whatsapp = {
  label: "Abrir WhatsApp",
  number: "+34 603 041 952",
  href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
};

export const email = {
  label: "marcogomesr@gmail.com",
  href: "mailto:marcogomesr@gmail.com",
};

export const github = {
  label: "GitHub",
  href: "https://github.com/MarcoGomesr",
};

export const analytics = {
  gaId: "G-W9HM9GXHHK",
};

export const hero = {
  headline: "Transformo visitas en clientes",
  subheadline:
    "+10 años creando webs a medida, modernas y rápidas. Tecnología de alta calidad para negocios pequeños.",
  primary: { label: "Empezar proyecto", href: whatsapp.href },
};

export const cta = {
  title: "¿Listo para dar el siguiente paso?",
  text: "Converso visitas en clientes con webs que reflejan tu esencia y convierten interesados en conversaciones por WhatsApp.",
};

export const projects: Project[] = [
  {
    client: "Pezzo Pizza",
    title: "Ecommerce de pizza a domicilio",
    description:
      "Tienda online para pedir pizzas estofadas en Maracay: catálogo, carrito y pedidos, pensada para convertir cada visita en una venta.",
    tags: ["Ecommerce", "Pedidos online", "Responsive"],
    initials: "PZ",
    image: "pezzo.png",
  },
  {
    client: "London Film Premieres",
    title: "Guía de estrenos en Londres",
    description:
      "Sitio de contenidos sobre estrenos de cine en Londres: calendario, venues y guías para no perderse ningún evento en la alfombra roja.",
    tags: ["Contenido", "SEO", "Responsive"],
    initials: "LF",
    image: "london.png",
  },
  {
    client: "Yorkland Stone",
    title: "Restauración de piedra natural",
    description:
      "Web para una empresa de restauración de piedra en Londres: servicios, galería de trabajos y solicitud de presupuesto.",
    tags: ["Servicios", "Galería", "Responsive"],
    initials: "YS",
    image: "yorkland.png",
  },
  {
    client: "Atradius",
    title: "Portal de seguros corporativo",
    description:
      "Plataforma compartida por varias aplicaciones: tablas, filtros y formularios de varios pasos con reglas de negocio complejas.",
    tags: ["React", "TypeScript", "React Query"],
    initials: "AT",
  },
  {
    client: "BBC",
    title: "Productos digitales de medios",
    description:
      "Interfaces de alto tráfico para clientes de medios, con arquitectura de componentes reutilizable y carga optimizada.",
    tags: ["React", "GraphQL", "Webpack"],
    initials: "BB",
    image: "bbc.png",
    href: "http://bbc.co.uk/",
  },
  {
    client: "Open Ecommerce",
    title: "Tienda online a medida",
    description:
      "Comercio electrónico con catálogo, pagos y panel de administración, optimizado para móvil y buscadores.",
    tags: ["PHP", "WordPress", "Responsive"],
    initials: "OE",
    image: "open-ecommerce.png",
    href: "https://www.open-ecommerce.org/",
  },
];

export const services: Service[] = [
  {
    icon: "html",
    title: "Webs 100% a medida",
    description:
      "Nada de plantillas genéricas. Me apoyo en la IA, pero reviso cada línea pensando en tu negocio: +10 años creando webs que funcionan.",
  },
  {
    icon: "shield",
    title: "Seguridad de verdad",
    description:
      "Tu web y los datos de tus clientes, protegidos: HTTPS, formularios seguros y buenas prácticas desde el primer día.",
  },
  {
    icon: "chart",
    title: "Rápida y fácil de encontrar",
    description:
      "Carga al instante en el móvil y una estructura pensada para que te encuentren en Google. Menos espera, más clientes.",
  },
  {
    icon: "support",
    title: "Trato cercano, sin excusas",
    description:
      "Trabajo con el corazón, reviso todo yo mismo y estoy al otro lado cuando me necesitas. Mi objetivo es que acabes encantado.",
  },
];

export const problem = {
  eyebrow: "Seamos sinceros",
  lead: "Tu negocio es bueno. Tu Web no lo cuenta.",
  text: "El cliente te busca en el móvil, mira dos o tres resultados y decide en segundos. Si tu Web no le convence, no te llama para preguntar: se va con el siguiente.",
  cta: { label: "Quiero una Web que sí lo cuente", href: whatsapp.href },
  ctaNote: "O, si lo prefieres, escríbenos por WhatsApp.",
  items: [
    {
      number: "01",
      title: "No tienes Web.",
      description: "Quien te busca en Google encuentra a los que sí la tienen.",
    },
    {
      number: "02",
      title: "Tienes una Web de hace años.",
      description: "Se ve antigua, en el móvil peor, y transmite lo contrario de lo que eres.",
    },
    {
      number: "03",
      title: "Tu Web no deja escribirte.",
      description:
        "Sin WhatsApp a mano o con un formulario que falla, el cliente que quería contactarte se cansa.",
    },
  ],
};

export const process = {
  eyebrow: "Cómo funciona",
  title: "De tu mensaje a tu Web.",
  cta: { label: "Empezar por el paso 1", href: whatsapp.href },
  ctaNote: "Sin compromiso. O escríbenos por WhatsApp.",
  steps: [
    {
      step: "Paso 1",
      title: "Nos escribes.",
      description: "Por WhatsApp o email. Te contestamos el mismo día laborable.",
    },
    {
      step: "Paso 2",
      title: "Precio cerrado.",
      description: "Antes de empezar, con la cifra delante. Nada que no se haya hablado.",
    },
    {
      step: "Paso 3",
      title: "La montamos.",
      description: "De unos días a cuatro semanas, según las páginas y el contenido.",
    },
    {
      step: "Paso 4",
      title: "Funcionando.",
      description: "Satisfacción garantizada desde el primer día.",
    },
  ] satisfies Step[],
};

export const rating = {
  value: 4.5,
  score: "4,5",
};

export const testimonials = {
  eyebrow: "Reseñas",
  title: "Lo dicen los que ya pagan.",
  items: [
    "Súper contentos con el cambio de la web. por fin funciona bien y se ve moderna.",
    "Muy profesional, entienden a la perfección el proyecto que se les explica. Recomendable 100%",
    "Muy contento con el trabajo, en un mes ya se ven resultados. Muy atento y te ayuda en todo lo que necesites para tu negocio.",
  ],
};

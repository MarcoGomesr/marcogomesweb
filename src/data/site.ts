export interface Project {
  client: string;
  title: string;
  description: string;
  tags: string[];
  initials: string;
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

export interface Testimonial {
  quote: string;
  author: string;
  source?: string;
}

export const site = {
  name: "Marco Gomes",
  role: "Software Developer",
  website: { label: "marcogomesweb.com", href: "http://marcogomesweb.com/" },
  logo: "/images/logo-mark.png",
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
    client: "Conpend",
    title: "Panel de gestión de datos",
    description:
      "Aplicación interna con flujos asíncronos y datos en tiempo real, cubierta con pruebas unitarias y end-to-end.",
    tags: ["React", "Redux-Saga", "Playwright"],
    initials: "CP",
  },
  {
    client: "BBC",
    title: "Productos digitales de medios",
    description:
      "Interfaces de alto tráfico para clientes de medios, con arquitectura de componentes reutilizable y carga optimizada.",
    tags: ["React", "GraphQL", "Webpack"],
    initials: "BB",
  },
  {
    client: "Google",
    title: "Campañas y micrositios",
    description:
      "Desarrollo de experiencias web a medida para lanzamientos de producto, cuidadas al detalle en rendimiento y responsive.",
    tags: ["React", "SCSS", "Performance"],
    initials: "GO",
  },
  {
    client: "Vodafone",
    title: "Portal de clientes",
    description:
      "Rediseño de un portal de autoservicio: navegación más clara, componentes accesibles y despliegues continuos.",
    tags: ["React", "Design System", "CI/CD"],
    initials: "VO",
  },
  {
    client: "Open Ecommerce",
    title: "Tienda online a medida",
    description:
      "Comercio electrónico con catálogo, pagos y panel de administración, optimizado para móvil y buscadores.",
    tags: ["PHP", "WordPress", "Responsive"],
    initials: "OE",
  },
];

export const services: Service[] = [
  {
    icon: "html",
    title: "Webs 100% a medida",
    description:
      "Nada de plantillas ni copiar y pegar de IA. Escribo y reviso cada línea pensando en tu negocio: +10 años creando webs que funcionan.",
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
      description: "Por WhatsApp o por el formulario. Te contestamos el mismo día laborable.",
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
      description: "WhatsApp y formularios probados desde el primer día.",
    },
  ] satisfies Step[],
};

export const testimonials = {
  eyebrow: "Reseñas",
  title: "Lo dicen los que ya pagan.",
  rating: {
    value: 4.5,
    score: "4,5",
    label: "en Google. Y no son de mi madre.",
    href: "https://www.google.com/search?q=Altea+Seo",
  },
  items: [
    {
      quote:
        "Súper contentos con el cambio de la web. Los chicos de Altea Seo nos han dejado una página que por fin funciona bien y se ve moderna.",
      author: "LOMOSSO traiguera",
      source: "reseña en Google",
    },
    {
      quote:
        "Son muy profesionales, rápidos, eficaces y entienden a la perfección el proyecto que se les explica. Recomendable 100%.",
      author: "Katya Platero Burgos",
    },
    {
      quote:
        "Muy contento con Vicente en su trabajo en mi empresa con Google Maps, llevo un mes y los resultados se van viendo, muy amable, y te ayuda en todo lo que necesites para tu empresa o negocio.",
      author: "Jose Luis Martin",
    },
  ] satisfies Testimonial[],
};

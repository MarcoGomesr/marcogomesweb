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

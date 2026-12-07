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

export const whatsapp = {
  label: "Abrir WhatsApp",
  number: "+34 603 041 952",
  href: "https://wa.me/34603041952",
};

export const hero = {
  headline: "Transformo visitas en clientes",
  subheadline:
    "+10 años creando webs a medida, modernas y rápidas. Tecnología de alta calidad para negocios pequeños.",
  primary: { label: "Empezar proyecto", href: whatsapp.href },
  secondary: { label: "Ver proyectos", href: "#proyectos" },
};

export const cta = {
  title: "¿Listo para dar el siguiente paso?",
  text: "Converso visitas en clientes con webs que reflejan tu esencia y convierten interesados en conversaciones por WhatsApp.",
};

export const projects: Project[] = [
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
    icon: "gears",
    title: "Desarrollo web a medida",
    description:
      "Aplicaciones y sitios construidos con React, TypeScript y Astro, pensados para crecer sin reescribirlo todo.",
  },
  {
    icon: "layout",
    title: "Páginas que convierten",
    description:
      "Landing pages con un objetivo claro: captar contactos, vender o presentar tu servicio sin distracciones.",
  },
  {
    icon: "chart",
    title: "Rendimiento",
    description: "Carga rápida en móvil: menos espera, mejor posicionamiento y más conversiones.",
  },
  {
    icon: "responsive",
    title: "Diseño responsive",
    description:
      "Se ve y funciona igual de bien en móvil, tablet y escritorio, sin versiones recortadas.",
  },
  {
    icon: "seo",
    title: "SEO técnico",
    description:
      "Estructura, metadatos y contenido preparados para que tu negocio aparezca cuando lo buscan.",
  },
  {
    icon: "html",
    title: "Integraciones y APIs",
    description:
      "Conecto tu web con pagos, CRM, email o la API que necesites para automatizar el día a día.",
  },
  {
    icon: "screen",
    title: "Detalle pixel-perfect",
    description: "Diseño cuidado al detalle y nítido en pantallas de alta densidad.",
  },
  {
    icon: "support",
    title: "Soporte y mantenimiento",
    description: "Actualizaciones, mejoras y alguien al otro lado cuando lo necesitas.",
  },
];

import { assetUrl } from "../utils/assetUrl";
import { PROJECTS_DATA } from "./projects";

export type Language = "en" | "es";

export interface TranslatedProject {
  id: string;
  title: string;
  tags: string[];
  image: string;
  summary: string;
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
  codeSnippet: string;
}

export interface Translations {
  homePageTitle: string;
  header: {
    logo: string;
    socialAria: string;
    langToggleAria: string;
    skipToContent: string;
    opensInNewTab: string;
  };
  hero: {
    greetingLine1: string;
    greetingLine2: string;
    imPrefix: string;
    name: string;
    dot: string;
    bio: string;
    openTo: string;
    contactBtn: string;
    portraitAlt: string;
  };
  about: {
    sectionTitle: string;
    paragraphs: string[];
    facts: {
      label: string;
      value: string;
    }[];
    cvBtn: string;
    cvAria: string;
    cvHref: string;
  };
  experience: {
    sectionTitle: string;
    jobs: {
      dates: string;
      location: string;
      role: string;
      company: string;
      description: string;
      bullets: string[];
      stack: string;
    }[];
    earlierNote: string;
  };
  projects: {
    sectionTitle: string;
    intro: string;
    allTitle: string;
    allIntro: (count: number) => string;
    pageTitle: string;
    viewAllBtn: (count: number) => string;
    challengeBadge: string;
    viewProject: string;
    viewCode: string;
    tabDetails: string;
    tabImplementation: string;
    liveDemoLabel: string;
    githubLabel: string;
    inspectSource: string;
    backToPortfolio: string;
    projectOverview: string;
    architectureHighlights: string;
    coreSnippet: string;
    snippetSubtitle: (projectTitle: string) => string;
    copySnippet: string;
    copiedSnippet: string;
    specificationIndex: (index: number) => string;
    tablistAria: string;
    closeModal: string;
    liveSiteTooltip: string;
    githubTooltip: string;
    list: TranslatedProject[];
  };
  contact: {
    title: string;
    description: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    sendBtn: string;
    successMessage: (name: string) => string;
    submissionErrorMessage: string;
    errors: {
      required: string;
      invalidEmail: string;
    };
  };
  footer: {
    logo: string;
    designSystemBtn: string;
    socialAria: string;
  };
  designSystem: {
    title: string;
    subtitle: string;
    backBtn: string;
    colorTitle: string;
    typographyTitle: string;
    interactiveTitle: string;
    buttonIdle: string;
    buttonHover: string;
    textFieldActive: string;
    textFieldError: string;
    sampleErrorText: string;
    bodySample1: string;
    bodySample2: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    homePageTitle:
      "Barrie Freyre — Software Engineer | React · Angular · SaaS & B2B",
    header: {
      logo: "barriefreyre",
      socialAria: "Social media",
      langToggleAria: "Select language",
      skipToContent: "Skip to content",
      opensInNewTab: "opens in a new tab",
    },
    hero: {
      greetingLine1: "Nice to ",
      greetingLine2: "meet you! ",
      imPrefix: "I’m ",
      name: "Barrie Freyre",
      dot: ".",
      bio: "Based in Peru, I’m a software engineer with 15+ years helping teams build and modernize SaaS and B2B web products. I turn complex business rules into accessible, maintainable interfaces that hold up in production.",
      openTo: "Open to remote Senior Frontend / Software Engineer roles.",
      contactBtn: "CONTACT ME",
      portraitAlt: "Barrie Freyre portrait",
    },
    about: {
      sectionTitle: "About me",
      paragraphs: [
        "I’m a software engineer with 15+ years developing, maintaining, and modernizing web applications for SaaS platforms, B2B products, and enterprise business systems. My core is frontend engineering with React, Angular, TypeScript, and JavaScript, backed by hands-on Node.js/Express and REST API integration, plus earlier experience with C#, ASP.NET, PHP, and SOAP services.",
        "I’m especially useful in established products: understanding business rules, navigating large codebases, improving maintainability, and delivering practical changes alongside cross-functional teams.",
      ],
      facts: [
        { label: "Experience", value: "15+ years" },
        { label: "Location", value: "Lima, Peru · GMT-5" },
        {
          label: "Languages",
          value:
            "Spanish native · English B1 — technical reading & written async work",
        },
        { label: "Availability", value: "Remote · Full-time" },
        {
          label: "Focus",
          value: "Senior Frontend / Software Engineer",
        },
        { label: "Domain", value: "SaaS · B2B · Enterprise" },
      ],
      cvBtn: "DOWNLOAD CV",
      cvAria: "Download Barrie Freyre’s CV in English (PDF)",
      cvHref: assetUrl("/cv/barrie-freyre-cv-en.pdf"),
    },
    experience: {
      sectionTitle: "Experience",
      jobs: [
        {
          dates: "Sep 2020 – Aug 2024",
          location: "Remote (US)",
          role: "Senior Frontend Engineer",
          company: "EverCommerce / SalonBiz",
          description:
            "SaaS platform for beauty salons and spas covering appointment scheduling, point of sale, customer management, marketing, reporting and online booking. After SalonBiz was acquired by EverCommerce, I continued on the platform under an EverCommerce contract.",
          bullets: [
            "Developed and maintained features across the Angular appointment scheduling, customer, POS, reporting, marketing and configuration modules.",
            "Designed and implemented the Targeted List module, letting marketing teams segment customers with configurable criteria, save configurations and export data for targeted campaigns.",
            "Contributed to the React-based Online Booking platform inside an Nx monorepo, using Redux Toolkit for state management and building customer-facing features.",
            "Investigated and resolved production issues through frontend debugging and API response validation, working with backend engineers to keep applications stable.",
            "Worked day-to-day in English with US/UK-based teammates through Slack, tickets and written updates, reading technical documentation and reporting progress asynchronously.",
          ],
          stack:
            "Angular · React · TypeScript · RxJS · Nx · Redux Toolkit · REST APIs",
        },
        {
          dates: "Oct 2019 – Sep 2020",
          location: "Remote",
          role: "Senior Frontend Engineer",
          company: "SalonBiz",
          description:
            "Angular-based SaaS platform for beauty salons and spas, supporting appointment scheduling, customer management and daily salon operations.",
          bullets: [
            "Built and maintained frontend features for appointment scheduling, customer management and salon business workflows.",
            "Integrated frontend features with REST APIs, handling asynchronous data flows and communication with backend services.",
            "Refactored existing Angular modules, investigated frontend issues and resolved production defects to maintain application stability.",
            "Worked with product and development teams to translate business requirements into features and deliver incremental improvements.",
          ],
          stack: "Angular · TypeScript · JavaScript · REST APIs",
        },
        {
          dates: "Dec 2008 – Oct 2019",
          location: "Remote (Canada)",
          role: "Senior Web Development Engineer",
          company: "Nexolink Inc.",
          description:
            "B2B software for international payments and foreign exchange operations, including e2eFX, a financial services platform used for FX and payment workflows.",
          bullets: [
            "Developed and enhanced web application features for e2eFX, supporting foreign exchange operations and international payment workflows.",
            "Built and customized white-label applications that let clients configure branding, themes and application behavior.",
            "Integrated web applications with backend services through SOAP and REST APIs.",
            "Maintained and enhanced enterprise apps built with ASP.NET Web Forms, ASP Classic, PHP and WordPress, and supported production troubleshooting.",
          ],
          stack:
            "JavaScript · jQuery · HTML · CSS · ASP.NET · PHP · SOAP · REST APIs · SQL Server",
        },
      ],
      earlierNote: "Earlier experience and references available on request.",
    },
    projects: {
      sectionTitle: "Challenges & builds",
      intro:
        "Self-directed Frontend Mentor challenges. The brief and visual design come from the challenge; the architecture, implementation, accessibility and technical decisions are mine. Production work for companies is described under Experience and in my CV.",
      allTitle: "All challenges & builds",
      allIntro: (count) =>
        `The full archive: ${count} self-directed Frontend Mentor challenges. The brief and visual design come from each challenge; the architecture, implementation, accessibility and technical decisions are mine.`,
      pageTitle: "Challenges & builds — Barrie Freyre",
      viewAllBtn: (count) => `VIEW ALL ${count} CHALLENGES`,
      challengeBadge: "FRONTEND MENTOR CHALLENGE",
      viewProject: "VIEW PROJECT",
      viewCode: "VIEW CODE",
      tabDetails: "DETAILS",
      tabImplementation: "IMPLEMENTATION",
      liveDemoLabel: "LIVE DEMO",
      githubLabel: "GITHUB",
      inspectSource: "INSPECT SOURCE",
      backToPortfolio: "BACK TO PORTFOLIO",
      projectOverview: "Project Overview",
      architectureHighlights: "Key Architecture Highlights",
      coreSnippet: "Core Implementation Snippet",
      snippetSubtitle: (projectTitle: string) =>
        `Clean, accessible implementation from ${projectTitle}`,
      copySnippet: "COPY SNIPPET",
      copiedSnippet: "COPIED TO CLIPBOARD",
      specificationIndex: (index: number) => `0${index}. Specification`,
      tablistAria: "Project view mode",
      closeModal: "Close modal",
      liveSiteTooltip: "Visit live site (opens in new tab)",
      githubTooltip: "View GitHub repository (opens in new tab)",
      list: PROJECTS_DATA,
    },
    contact: {
      title: "Contact",
      description:
        "I would love to hear about your project and how I could help. Please fill in the form, and I’ll get back to you as soon as possible.",
      nameLabel: "Name",
      emailLabel: "Email address",
      messageLabel: "Message",
      namePlaceholder: "NAME",
      emailPlaceholder: "EMAIL",
      messagePlaceholder: "MESSAGE",
      sendBtn: "SEND MESSAGE",
      successMessage: (name: string) =>
        `Thank you, ${name}! Your message has been received and Barrie will get back to you soon.`,
      submissionErrorMessage:
        "Your message could not be sent. Please try again.",
      errors: {
        required: "Sorry, can't be empty",
        invalidEmail: "Sorry, invalid format here",
      },
    },
    footer: {
      logo: "barriefreyre",
      designSystemBtn: "Design System",
      socialAria: "Footer social media",
    },
    designSystem: {
      title: "portfolio",
      subtitle: "design system",
      backBtn: "BACK TO PORTFOLIO",
      colorTitle: "Color",
      typographyTitle: "Typography",
      interactiveTitle: "Interactive Elements",
      buttonIdle: "Button Idle",
      buttonHover: "Button Hover",
      textFieldActive: "Text Field Active",
      textFieldError: "Text Field Error",
      sampleErrorText: "Sorry, invalid format here",
      bodySample1:
        "This is Body (L). Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat.",
      bodySample2:
        "Sed egestas, ante et vulputate volutpat, eros pede semper est, vitae luctus metus libero eu augue. Morbi purus libero, faucibus adipiscing, commodo quis, gravida id, est. Sed lectus. Praesent elementum hendrerit tortor. Sed semper lorem at felis. Vestibulum volutpat.",
    },
  },
  es: {
    homePageTitle:
      "Barrie Freyre — Ingeniero de Software | React · Angular · SaaS y B2B",
    header: {
      logo: "barriefreyre",
      socialAria: "Redes sociales",
      langToggleAria: "Seleccionar idioma",
      skipToContent: "Saltar al contenido principal",
      opensInNewTab: "abre en una nueva pestaña",
    },
    hero: {
      greetingLine1: "¡Mucho ",
      greetingLine2: "gusto! ",
      imPrefix: "Soy ",
      name: "Barrie Freyre",
      dot: ".",
      bio: "Con base en Perú, soy ingeniero de software con más de 15 años ayudando a equipos a construir y modernizar productos web SaaS y B2B. Convierto reglas de negocio complejas en interfaces accesibles, mantenibles y confiables en producción.",
      openTo: "Abierto a roles remotos Senior Frontend / Software Engineer.",
      contactBtn: "CONTÁCTAME",
      portraitAlt: "Retrato de Barrie Freyre",
    },
    about: {
      sectionTitle: "Sobre mí",
      paragraphs: [
        "Soy ingeniero de software con más de 15 años desarrollando, manteniendo y modernizando aplicaciones web para plataformas SaaS, productos B2B y sistemas empresariales. Mi base es la ingeniería frontend con React, Angular, TypeScript y JavaScript, complementada con experiencia práctica en Node.js/Express e integración de APIs REST, además de experiencia previa con C#, ASP.NET, PHP y servicios SOAP.",
        "Soy especialmente útil en productos ya establecidos: entender reglas de negocio, moverme en codebases grandes, mejorar la mantenibilidad y entregar cambios prácticos junto a equipos multidisciplinarios.",
      ],
      facts: [
        { label: "Experiencia", value: "15+ años" },
        { label: "Ubicación", value: "Lima, Perú · GMT-5" },
        {
          label: "Idiomas",
          value:
            "Español nativo · Inglés B1 — lectura técnica y comunicación escrita async",
        },
        { label: "Disponibilidad", value: "Remoto · Tiempo completo" },
        {
          label: "Enfoque",
          value: "Senior Frontend / Software Engineer",
        },
        { label: "Dominio", value: "SaaS · B2B · Empresarial" },
      ],
      cvBtn: "DESCARGAR CV",
      cvAria: "Descargar el CV de Barrie Freyre en español (PDF)",
      cvHref: assetUrl("/cv/barrie-freyre-cv-es.pdf"),
    },
    experience: {
      sectionTitle: "Experiencia",
      jobs: [
        {
          dates: "Sep 2020 – Ago 2024",
          location: "Remoto (EE. UU.)",
          role: "Ingeniero Frontend Senior",
          company: "EverCommerce / SalonBiz",
          description:
            "Plataforma SaaS para salones de belleza y spas que cubre gestión de citas, punto de venta, clientes, marketing, reportes y reservas en línea. Tras la adquisición de SalonBiz por EverCommerce, continué en la plataforma bajo contrato con EverCommerce.",
          bullets: [
            "Desarrollé y mantuve funcionalidades en los módulos Angular de citas, clientes, POS, reportes, marketing y configuración.",
            "Diseñé e implementé el módulo Targeted List, que permite a marketing segmentar clientes con criterios configurables, guardar configuraciones y exportar datos para campañas dirigidas.",
            "Contribuí a la plataforma Online Booking basada en React dentro de un monorepositorio Nx, usando Redux Toolkit para el estado y construyendo funcionalidades de cara al cliente.",
            "Investigué y resolví incidencias en producción mediante depuración frontend y validación de respuestas de APIs, junto a ingenieros backend para mantener la estabilidad.",
            "Trabajé día a día en inglés con compañeros de EE. UU. y Reino Unido mediante Slack, tickets y actualizaciones escritas, leyendo documentación técnica y reportando avances de forma asíncrona.",
          ],
          stack:
            "Angular · React · TypeScript · RxJS · Nx · Redux Toolkit · APIs REST",
        },
        {
          dates: "Oct 2019 – Sep 2020",
          location: "Remoto",
          role: "Ingeniero Frontend Senior",
          company: "SalonBiz",
          description:
            "Plataforma SaaS basada en Angular para salones de belleza y spas, con soporte para gestión de citas, clientes y operaciones diarias del salón.",
          bullets: [
            "Desarrollé y mantuve funcionalidades frontend para la gestión de citas, clientes y flujos operativos del salón.",
            "Integré funcionalidades frontend con APIs REST, gestionando flujos asíncronos y la comunicación con servicios backend.",
            "Refactoricé módulos Angular existentes, investigué problemas frontend y resolví defectos en producción para mantener la estabilidad.",
            "Trabajé con equipos de producto y desarrollo para convertir requerimientos de negocio en funcionalidades y entregar mejoras incrementales.",
          ],
          stack: "Angular · TypeScript · JavaScript · APIs REST",
        },
        {
          dates: "Dic 2008 – Oct 2019",
          location: "Remoto (Canadá)",
          role: "Ingeniero Senior de Desarrollo Web",
          company: "Nexolink Inc.",
          description:
            "Software B2B para pagos internacionales y operaciones de cambio de divisas, incluyendo e2eFX, una plataforma de servicios financieros para flujos de FX y pagos.",
          bullets: [
            "Desarrollé y mejoré funcionalidades web de e2eFX, dando soporte a operaciones de cambio de divisas y flujos de pagos internacionales.",
            "Construí y personalicé aplicaciones white-label que permitían a los clientes configurar identidad visual, temas y comportamiento.",
            "Integré aplicaciones web con servicios backend mediante APIs SOAP y REST.",
            "Mantuve y mejoré aplicaciones empresariales heredadas con ASP.NET Web Forms, ASP Classic, PHP y WordPress, y brindé soporte en producción.",
          ],
          stack:
            "JavaScript · jQuery · HTML · CSS · ASP.NET · PHP · SOAP · APIs REST · SQL Server",
        },
      ],
      earlierNote:
        "Experiencia anterior y referencias disponibles a solicitud.",
    },
    projects: {
      sectionTitle: "Retos y desarrollos",
      intro:
        "Retos de Frontend Mentor resueltos por mi cuenta. El brief y el diseño visual vienen del reto; la arquitectura, la implementación, la accesibilidad y las decisiones técnicas son mías. El trabajo de producción para empresas está descrito en Experiencia y en mi CV.",
      allTitle: "Todos los retos y desarrollos",
      allIntro: (count) =>
        `El archivo completo: ${count} retos de Frontend Mentor resueltos por mi cuenta. El brief y el diseño visual vienen de cada reto; la arquitectura, la implementación, la accesibilidad y las decisiones técnicas son mías.`,
      pageTitle: "Retos y desarrollos — Barrie Freyre",
      viewAllBtn: (count) => `VER LOS ${count} RETOS`,
      challengeBadge: "RETO DE FRONTEND MENTOR",
      viewProject: "VER PROYECTO",
      viewCode: "VER CÓDIGO",
      tabDetails: "DETALLES",
      tabImplementation: "IMPLEMENTACIÓN",
      liveDemoLabel: "VER DEMO",
      githubLabel: "GITHUB",
      inspectSource: "INSPECCIONAR CÓDIGO",
      backToPortfolio: "VOLVER AL PORTAFOLIO",
      projectOverview: "Resumen del Proyecto",
      architectureHighlights: "Aspectos Clave de Arquitectura",
      coreSnippet: "Fragmento Principal de Implementación",
      snippetSubtitle: (projectTitle: string) =>
        `Implementación limpia y accesible de ${projectTitle}`,
      copySnippet: "COPIAR CÓDIGO",
      copiedSnippet: "¡COPIADO AL PORTAPAPELES!",
      specificationIndex: (index: number) => `0${index}. Especificación`,
      tablistAria: "Modo de visualización del proyecto",
      closeModal: "Cerrar ventana modal",
      liveSiteTooltip: "Visitar sitio en vivo (se abre en nueva pestaña)",
      githubTooltip: "Ver repositorio en GitHub (se abre en nueva pestaña)",
      list: [
        {
          id: "color-palette-generator",
          title: "GENERADOR DE PALETAS DE COLOR",
          tags: ["REACT", "ACCESSIBILITY", "VITE", "STORYBOOK"],
          image: assetUrl("/images/project_color_palette_generator.jpg"),
          summary:
            "Generador paintbox de cinco colores con modos aleatorio, monocromático, análogo, complementario y triádico, bloqueo por color, historial de deshacer y rehacer, y exportación en un clic a variables CSS, códigos hex, temas de Tailwind v4, enlaces compartibles y escalas de tonos 50–950.",
          highlights: [
            "Selección de tinta basada en contraste calculada por muestra, para que cada etiqueta hex siga siendo legible sobre colores impredecibles",
            "Motor de color puro y testeado con controles de separación de tono y contraste, y escalas OKLCH con mapeo de gamut para las rampas 50–950",
            "Diálogos nativos, popover y View Transitions API con anuncios en regiones live, stories de accesibilidad en Storybook y pruebas de navegador con Vitest",
          ],
          liveUrl: "https://dk4f9qeap2kyd.cloudfront.net/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-48-color-palette-generator/tree/master/proyect",
          codeSnippet: `function patternHue(
  mode: Exclude<PaletteMode, "random">,
  slot: number,
  anchorIndex: number,
  anchorHue: number,
): number {
  const distanceFromAnchor = (slot - anchorIndex + PALETTE_SIZE) % PALETTE_SIZE;
  switch (mode) {
    case "monochrome":
      return anchorHue;
    case "analogous":
      return anchorHue + (slot - anchorIndex) * 20;
    case "complementary":
      return distanceFromAnchor % 2 === 0 ? anchorHue : anchorHue + 180;
    case "triadic": {
      const offsets = [0, 120, 240, 0, 120] as const;
      return anchorHue + (offsets[distanceFromAnchor] ?? 0);
    }
  }
}`,
        },
        {
          id: "link-sharing-app",
          title: "LINK-SHARING APP",
          tags: ["REACT", "EXPRESS", "POSTGRESQL", "NX"],
          image: assetUrl("/images/project_link_sharing_app.jpg"),
          summary:
            "Plataforma full-stack para compartir enlaces construida en un monorepositorio Nx, con vista previa interactiva en dispositivo móvil en tiempo real, reordenamiento drag-and-drop, autenticación JWT y persistencia en PostgreSQL.",
          highlights: [
            "Monorepositorio Nx que orquesta React 19, API REST en Express y esquemas de validación compartidos en TypeScript",
            "Vista previa interactiva en maqueta de móvil sincronizada en tiempo real con validación dinámica de enlaces",
            "Conjunto exhaustivo de pruebas con tests unitarios en Vitest y flujos E2E en Cypress",
          ],
          liveUrl: "https://link-sharing-frontend.onrender.com/#/login",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-38-link-sharing-app",
          codeSnippet: `export function useLinkReorder(links: Link[], onReorder: (links: Link[]) => void) {
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(links);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    onReorder(items.map((item, idx) => ({ ...item, order: idx })));
  };
  return { handleDragEnd };
}`,
        },
        {
          id: "kanban-task-management",
          title: "GESTIÓN DE TAREAS KANBAN",
          tags: ["NEXT.JS", "STRAPI", "ZUSTAND", "REACT HOOK FORM"],
          image: assetUrl("/images/project_kanban_task_management_web_app.jpg"),
          summary:
            "Aplicación Kanban responsiva con múltiples tableros conectada a un CMS headless Strapi, gestión de estado reactiva con Zustand, seguimiento de subtareas y temas claro/oscuro.",
          highlights: [
            "Flujo de trabajo multi-columna con actualizaciones optimistas de estado mediante Zustand",
            "Validación robusta de formularios para tableros, columnas y subtareas con React Hook Form y Zod",
            "Integración con CMS headless Strapi REST API con jerarquías personalizadas de tableros persistentes",
          ],
          liveUrl: "https://frontend-mentor-exercise-41-kanban.vercel.app/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-41-kanban-task-management-web-app",
          codeSnippet: `export const useKanbanStore = create<KanbanState>((set) => ({
  boards: [],
  activeBoardId: null,
  moveTask: (taskId, sourceColId, targetColId, newIndex) =>
    set((state) => {
      const activeBoard = state.boards.find((b) => b.id === state.activeBoardId);
      if (!activeBoard) return state;
      const updatedColumns = transferTask(activeBoard.columns, taskId, sourceColId, targetColId, newIndex);
      return { boards: updateBoardColumns(state.boards, activeBoard.id, updatedColumns) };
    }),
}));`,
        },
        {
          id: "audiophile-ecommerce",
          title: "TIENDA E-COMMERCE AUDIOPHILE",
          tags: ["NEXT.JS", "REACT", "TAILWIND CSS", "STORYBOOK"],
          image: assetUrl("/images/project_audiophile_ecommerce_website.jpg"),
          summary:
            "Tienda e-commerce multi-página para equipos de audio de alta fidelidad construida con Next.js, Tailwind CSS, carrito de compras persistente y catálogo de componentes en Storybook.",
          highlights: [
            "Sistema de diseño modular documentado y probado en Storybook con soporte integral de accesibilidad",
            "Carrito de compras persistente con cálculo de impuestos (VAT), cantidades dinámicas y modal de checkout",
            "Elementos picture responsivos con dirección de arte para garantizar máxima fidelidad visual",
          ],
          liveUrl: "https://audiophile-e-commerce-website-web-a.vercel.app/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-42-audiophile-e-commerce-website",
          codeSnippet: `export function CartSummary({ items, shipping = 50 }: CartSummaryProps) {
  const subtotal = useMemo(() => items.reduce((acc, i) => acc + i.price * i.quantity, 0), [items]);
  const vat = Math.round(subtotal * 0.2);
  const grandTotal = subtotal + shipping;

  return (
    <div className="flex flex-col gap-2 p-6 bg-neutral-900 rounded-lg text-white">
      <div className="flex justify-between text-neutral-400"><span>TOTAL</span><span>$ {subtotal.toLocaleString()}</span></div>
      <div className="flex justify-between text-neutral-400"><span>VAT (INCLUDED)</span><span>$ {vat.toLocaleString()}</span></div>
      <div className="flex justify-between font-bold text-accent mt-4"><span>GRAND TOTAL</span><span>$ {grandTotal.toLocaleString()}</span></div>
    </div>
  );
}`,
        },
        {
          id: "currency-converter",
          title: "CONVERSOR DE DIVISAS",
          tags: ["NEXT.JS", "REACT", "ZUSTAND", "TAILWIND CSS"],
          image: assetUrl("/images/project_foreign_exchange_currency_converter.jpg"),
          summary:
            "Aplicación moderna de cambio de divisas con soporte de internacionalización (i18n), calculadora de conversión en tiempo real, gráficos de tasas históricas y caché de estado con Zustand.",
          highlights: [
            "Enrutamiento multi-idioma y localización (/en, /es) implementado directamente en Next.js",
            "Cliente API con Axios que implementa caché, conversiones con debounce y recuperación resiliente de errores",
            "Gráficos interactivos para comparar fluctuaciones de tasas en periodos de 30, 90 y 365 días",
          ],
          liveUrl:
            "https://foreign-exchange-currency-converter-eta.vercel.app/en",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-44-foreign-exchange-currency-converter",
          codeSnippet: `export async function convertCurrency(amount: number, from: string, to: string): Promise<ConversionResult> {
  const { data } = await apiClient.get<RateResponse>(\`/latest?from=\${from}&to=\${to}\`);
  const rate = data.rates[to];
  const converted = Number((amount * rate).toFixed(4));
  return { amount, from, to, rate, result: converted, timestamp: Date.now() };
}`,
        },
        {
          id: "galleria-slideshow",
          title: "GALERÍA DE ARTE SLIDESHOW",
          tags: ["ASTRO", "TAILWIND CSS", "TYPESCRIPT"],
          image: assetUrl("/images/project_art_gallery.jpg"),
          summary:
            "Galería de arte editorial con diseño Masonry de alto rendimiento construida con Astro y Tailwind CSS, con reproductor de diapositivas a pantalla completa y visor modal lightbox.",
          highlights: [
            "Arquitectura de islas Astro que ofrece carga inicial ultrarrápida sin sobrecarga innecesaria de JavaScript",
            "Cuadrícula masonry con columnas CSS que preserva las proporciones originales de cada obra pictórica",
            "Controlador de presentaciones accesible por teclado con barra de progreso fluida",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-27-galleria-slideshow-site/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-27-galleria-slideshow-site",
          codeSnippet: `---
import { paintings } from '../data/artworks';
const { currentSlideIndex = 0 } = Astro.props;
const current = paintings[currentSlideIndex];
const progressPercentage = ((currentSlideIndex + 1) / paintings.length) * 100;
---
<div class="slideshow-hud flex items-center justify-between border-t border-neutral-200 p-6">
  <div>
    <h2 class="font-bold text-lg text-black">{current.name}</h2>
    <p class="text-sm text-neutral-500">{current.artist.name}</p>
  </div>
  <div class="h-1 bg-neutral-200 fixed bottom-0 left-0 right-0">
    <div class="h-full bg-black transition-all duration-300" style={\`width: \${progressPercentage}%\`} />
  </div>
</div>`,
        },
        {
          id: "pomodoro-app",
          title: "APLICACIÓN POMODORO",
          tags: ["ASTRO", "TAILWIND CSS", "TYPESCRIPT"],
          image: assetUrl("/images/project_pomodoro.jpg"),
          summary:
            "Temporizador de productividad Pomodoro personalizable en Astro y Tailwind CSS con intervalos configurables, reloj circular SVG con cuenta regresiva y personalización de temas y fuentes.",
          highlights: [
            "Bucle de cuenta regresiva con web worker para evitar desaceleración del temporizador en pestañas inactivas",
            "Animación circular SVG con stroke-dashoffset calculando el porcentaje restante en tiempo real",
            "Modal de preferencias para seleccionar tipografía (Sans, Serif, Mono) y colores de énfasis",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-28-pomodoro-app/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-28-pomodoro-app",
          codeSnippet: `export function calculateSvgProgress(secondsLeft: number, totalSeconds: number, radius = 120): number {
  const circumference = 2 * Math.PI * radius;
  const progressRatio = secondsLeft / totalSeconds;
  return circumference * (1 - progressRatio);
}`,
        },
        {
          id: "entertainment-web-app",
          title: "APP WEB DE ENTRETENIMIENTO",
          tags: ["REACT", "REDUX", "TAILWIND CSS", "REACT ROUTER"],
          image: assetUrl("/images/project_entertainment_web_app.jpg"),
          summary:
            "Aplicación de catálogo de streaming y entretenimiento con React y Redux, búsqueda instantánea en tiempo real entre películas y series, filtros por categorías y gestión de marcadores guardados.",
          highlights: [
            "Redux Toolkit para gestionar el guardado de marcadores con sincronización en almacenamiento local",
            "Rieles de tarjetas accesibles por teclado y cuadrícula responsiva con Tailwind CSS",
            "Filtro de búsqueda en tiempo real con debounce que actualiza los resultados sin saltos visuales",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-34-entertainment-web-app/#/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-34-entertainment-web-app",
          codeSnippet: `export const entertainmentSlice = createSlice({
  name: 'entertainment',
  initialState,
  reducers: {
    toggleBookmark: (state, action: PayloadAction<string>) => {
      const item = state.media.find(m => m.id === action.payload);
      if (item) {
        item.isBookmarked = !item.isBookmarked;
        saveBookmarksToStorage(state.media.filter(m => m.isBookmarked).map(m => m.id));
      }
    },
  },
});`,
        },
        {
          id: "memory-game",
          title: "JUEGO DE MEMORIA",
          tags: ["ANGULAR", "NGRX", "RXJS", "SCSS"],
          image: assetUrl("/images/project_memory_game.jpg"),
          summary:
            "Juego de memoria interactivo desarrollado en Angular con gestión de estado en NgRx y flujos RxJS, tableros configurables (4x4 y 6x6), fichas de números o iconos y modo multijugador de 1 a 4 personas.",
          highlights: [
            "Máquina de estados reactiva con NgRx para rotación de turnos, conteo de pares y desempates",
            "Flujos reactivos de temporizador con RxJS para el modo individual y conteo de movimientos",
            "Animaciones 3D de volteo de tarjetas aceleradas por hardware con SCSS modular",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-33-memory-game/#/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-33-memory-game",
          codeSnippet: `@Component({
  selector: 'app-memory-board',
  templateUrl: './memory-board.component.html',
  styleUrls: ['./memory-board.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MemoryBoardComponent {
  cards$ = this.store.select(selectCards);
  isLocked$ = this.store.select(selectIsBoardLocked);

  onCardClick(cardIndex: number): void {
    this.store.dispatch(MemoryActions.flipCard({ cardIndex }));
  }
}`,
        },
        {
          id: "space-tourism-website",
          title: "SITIO WEB TURISMO ESPACIAL",
          tags: ["ASTRO", "TAILWIND CSS"],
          image: assetUrl("/images/project_space_tourism_multi_page_website.jpg"),
          summary:
            "Experiencia web inmersiva de turismo espacial y astronomía de múltiples páginas con pestañas interactivas para destinos planetarios, tripulación y tecnologías de lanzamiento.",
          highlights: [
            "Implementación accesible de pestañas (tablist/tabpanel) con navegación completa por teclado (WAI-ARIA)",
            "Diseño responsivo que alterna entre pestañas horizontales, paginación por puntos y selectores numéricos",
            "Arquitectura de Astro orientada a contenido con optimización de imágenes en formatos modernos (AVIF/WebP)",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-26-space-tourism-multi-page-website/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-26-space-tourism-multi-page-website",
          codeSnippet: `---
import Layout from '../layouts/Layout.astro';
import destinations from '../data/destinations.json';
const { destination = destinations[0] } = Astro.props;
---
<main class="destination-page min-h-screen bg-space-dark text-white px-6 md:px-24 py-12">
  <h1 class="font-barlow-condensed uppercase tracking-widest text-lg md:text-2xl text-neutral-400">
    <span class="font-bold text-neutral-600 mr-4">01</span> Pick your destination
  </h1>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
    <img src={destination.images.webp} alt={destination.name} class="mx-auto w-64 md:w-96 animate-spin-slow" />
    <article>
      <h2 class="font-bellefair text-7xl uppercase">{destination.name}</h2>
      <p class="font-barlow text-neutral-300 leading-relaxed mt-4">{destination.description}</p>
    </article>
  </div>
</main>`,
        },
        {
          id: "tic-tac-toe-game",
          title: "JUEGO TRES EN LÍNEA (TIC TAC TOE)",
          tags: ["JAVASCRIPT", "CSS", "LOCALSTORAGE"],
          image: assetUrl("/images/project_tic_tac_toe_game.jpg"),
          summary:
            "Juego clásico de Tres en Línea desarrollado con Vanilla JavaScript y CSS, con gestión de estado unidireccional inspirada en Redux, modo CPU con algoritmo Minimax invencible y persistencia local de puntuaciones.",
          highlights: [
            "Algoritmo de IA Minimax que garantiza un modo contra CPU desafiante e imbatible",
            "Flujo de estado unidireccional (acción -> reductor -> render) implementado puramente en JavaScript ES6+",
            "Navegación por teclado celda por celda y anuncios para lectores de pantalla",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-21-tic-tac-toe-game/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-21-tic-tac-toe-game",
          codeSnippet: `function minimax(board, depth, isMaximizing) {
  const winner = checkWinner(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;
  if (board.every(cell => cell !== null)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        bestScore = Math.max(bestScore, minimax(board, depth + 1, false));
        board[i] = null;
      }
    }
    return bestScore;
  }
}`,
        },
        {
          id: "loopstudios-landing-page",
          title: "LANDING PAGE DE LOOPSTUDIOS",
          tags: ["SASS", "HTML5", "JAVASCRIPT"],
          image: assetUrl("/images/project_loopstudios_landing_page.jpg"),
          summary:
            "Landing page responsiva para un estudio de realidad virtual construida con HTML semántico, arquitectura Sass modular 7-1 y JavaScript vanilla, con un hero a sangre de neón, una composición superpuesta de la intro, galería de creaciones en CSS Grid y menú móvil accesible.",
          highlights: [
            "Estructura Sass 7-1 modular con función rem(), mixins de breakpoints y grid-template-areas para componer las secciones superpuestas de intro y creaciones",
            "Galería en CSS Grid con columnas auto-fill minmax, tarjetas con aspect-ratio fijo, superposición atenuada al hover y cambio de color del título",
            "Menú móvil en JavaScript vanilla que sincroniza aria-expanded, bloquea el scroll del body y sustituye el icono hamburguesa por el de cierre",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-23-loopstudios-landing-page/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-23-loopstudios-landing-page",
          codeSnippet: `@include respondMinWidth(phone) {
  &__gallery {
    display: grid;
    grid-area: hero__gallery;
    grid-template-areas:
      "hero__section_title hero__see_all_link"
      "hero__gallery__list hero__gallery__list";

    &--list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(rem(256), 1fr));
      gap: rem(32);
    }
  }
}`,
        },
        {
          id: "body-mass-index-calculator",
          title: "CALCULADORA DE ÍNDICE DE MASA CORPORAL (IMC)",
          tags: ["JAVASCRIPT", "CSS", "HTML5"],
          image: assetUrl("/images/project_body_mass_index_calculator.jpg"),
          summary:
            "Calculadora de IMC responsiva construida con JavaScript vanilla y CSS, con selección de unidades métricas e imperiales, resultado en vivo con clasificación de peso y rango de peso saludable, y secciones fieles al diseño sobre hábitos y limitaciones del IMC.",
          highlights: [
            "Módulo de cálculo puro que aísla las fórmulas de IMC métricas e imperiales, las conversiones de unidades de altura y peso y el redondeo del rango saludable 18.5–24.9",
            "Máscara de entrada en eventos keydown e input que aplica límites de decimales por campo, un solo punto decimal y vuelve automáticamente a cero al salir de un campo vacío",
            "Resultados recalculados en vivo en cada keyup, con cambio de unidades que convierte y traslada los valores ingresados entre los fieldsets métrico e imperial",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-20-body-mass-index-calculator/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-20-body-mass-index-calculator",
          codeSnippet: `export const calculateImperialBMI = ({
  heightFt,
  heightIn,
  weightSt,
  weightLbs,
}) => {
  const totalHeightIn = heightFt * 12 + heightIn;
  const totalWeightLbs = weightSt * 14 + weightLbs;

  const bmi = (totalWeightLbs * 703) / totalHeightIn ** 2;

  return bmi === Infinity || Number.isNaN(bmi) ? 0 : bmi;
};

export const calculateMetricBMI = ({ heightCm, weightKg }) => {
  const heightM = heightCm / 100;
  const bmi = weightKg / heightM ** 2;

  return bmi === Infinity || Number.isNaN(bmi) ? 0 : bmi;
};`,
        },
        {
          id: "news-homepage",
          title: "PÁGINA DE INICIO DE NOTICIAS",
          tags: ["HTML5", "CSS", "CSS GRID", "ACCESSIBILITY"],
          image: assetUrl("/images/project_news_homepage.jpg"),
          summary:
            "Página de inicio de noticias sin JavaScript construida con HTML semántico y CSS artesanal, con un layout de tres columnas en CSS Grid usando áreas nombradas, un menú móvil solo con CSS activado por checkbox y overlay, y enlace de salto y utilidades de accesibilidad.",
          highlights: [
            "Layout de escritorio compuesto con CSS Grid y grid-template-areas (hero, news, featured-articles), un grid anidado de dos columnas para el hero desde 769px y un contenedor de 1100px de ancho máximo",
            "Navegación móvil implementada con un checkbox oculto y selectores hermanos: drawer deslizante, overlay de fondo y cambio de icono hamburguesa a cierre sin una línea de JavaScript",
            "Accesibilidad integrada con enlace para saltar al contenido visible al enfocar, helper visually-hidden, etiquetas ARIA y metadatos JSON-LD de schema.org Person",
          ],
          liveUrl:
            "https://barriedirk.github.io/frontend-mentor-exercise-18-news-homepage/",
          repoUrl:
            "https://github.com/barriedirk/frontend-mentor-exercise-18-news-homepage",
          codeSnippet: `.header__menu-toggle:checked ~ .header__menu--overlay {
  display: block;
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.header__menu-toggle:checked ~ .header__menu--wrapper {
  position: fixed;
  display: block;
}

.header__menu-toggle:checked ~ .header__menu--wrapper .header__menu {
  display: flex;
  margin-top: 80px;
}`,
        },
      ],
    },
    contact: {
      title: "Contacto",
      description:
        "Me encantaría conocer tu proyecto y cómo podría ayudarte. Por favor completa el formulario y te responderé a la brevedad.",
      nameLabel: "Nombre",
      emailLabel: "Correo electrónico",
      messageLabel: "Mensaje",
      namePlaceholder: "NOMBRE",
      emailPlaceholder: "CORREO ELECTRÓNICO",
      messagePlaceholder: "MENSAJE",
      sendBtn: "ENVIAR MENSAJE",
      successMessage: (name: string) =>
        `¡Muchas gracias, ${name}! Tu mensaje ha sido recibido y Barrie se pondrá en contacto pronto.`,
      submissionErrorMessage:
        "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
      errors: {
        required: "Disculpa, no puede estar vacío",
        invalidEmail: "Disculpa, formato inválido aquí",
      },
    },
    footer: {
      logo: "barriefreyre",
      designSystemBtn: "Sistema de Diseño",
      socialAria: "Redes sociales del pie de página",
    },
    designSystem: {
      title: "portafolio",
      subtitle: "sistema de diseño",
      backBtn: "VOLVER AL PORTAFOLIO",
      colorTitle: "Color",
      typographyTitle: "Tipografía",
      interactiveTitle: "Elementos Interactivos",
      buttonIdle: "Botón en Reposo",
      buttonHover: "Botón al Pasar el Cursor",
      textFieldActive: "Campo de Texto Activo",
      textFieldError: "Campo de Texto con Error",
      sampleErrorText: "Disculpa, formato inválido aquí",
      bodySample1:
        "Este es el Cuerpo (L). Espacio tipográfico legible con altura de línea equilibrada para párrafos de presentación y lectura en pantalla.",
      bodySample2:
        "Diseño basado en Space Grotesk con pesos Medium (500) y Bold (700). Cumple estrictamente con las proporciones y tokens del reto de Frontend Mentor.",
    },
  },
};

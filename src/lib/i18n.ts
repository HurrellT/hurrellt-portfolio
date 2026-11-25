export type Locale = "en" | "es";

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function localePath(locale: Locale, path = "/"): string {
  return locale === "en" ? path : `/es${path}`;
}

export const messages = {
  en: {
    siteTitle: "Tomás Hurrell Portfolio",
    greeting: "Hi! I'm Tomás Hurrell",
    introduction: [
      "A passionate Senior Software Engineer specialized in frontend architecture and product development, with years of experience building high-quality applications with OOP, React, Next.js, TypeScript, React Native and Expo, and vast experience in technical leadership, teaching, and mentoring.",
      "I care deeply about crafting beautiful, maintainable software with a strong focus on product, design, and user experience.",
      "Musician and photography aficionado.",
      "Always learning, always improving.",
    ],
    featuredWork: "Featured work",
    personalProjects: "Personal projects",
    experience: "Experience",
    website: "Website",
    source: "Source",
    sourceCode: "Source Code",
    credit: "Designed and built by me © - 2024",
    switchLanguage: "Switch to Spanish",
    theme: { toggle: "Toggle theme", light: "Light", dark: "Dark", system: "System" },
    backTo: "Back to",
    gallery: {
      title: "Screenshots",
      hint: "Select a screenshot to enlarge it.",
      carousel: "carousel",
      open: "Enlarge screenshot",
      close: "Close screenshot viewer",
      previous: "Previous screenshot",
      next: "Next screenshot",
      select: "Show screenshot",
      position: "{current} of {total}",
    },
  },
  es: {
    siteTitle: "Portfolio de Tomás Hurrell",
    greeting: "¡Hola! Soy Tomás Hurrell",
    introduction: [
      "Soy ingeniero de software sénior, especializado en arquitectura frontend y desarrollo de productos. Llevo años creando aplicaciones de alta calidad con programación orientada a objetos, React, Next.js, TypeScript, React Native y Expo. También tengo amplia experiencia en liderazgo técnico, docencia y mentoría.",
      "Me importa crear software atractivo y fácil de mantener, con especial atención al producto, el diseño y la experiencia de usuario.",
      "Músico y aficionado a la fotografía.",
      "Siempre aprendiendo, siempre mejorando.",
    ],
    featuredWork: "Trabajos destacados",
    personalProjects: "Proyectos personales",
    experience: "Experiencia",
    website: "Sitio web",
    source: "Código",
    sourceCode: "Código fuente",
    credit: "Diseñado y desarrollado por mí © - 2024",
    switchLanguage: "Cambiar a inglés",
    theme: { toggle: "Cambiar tema", light: "Claro", dark: "Oscuro", system: "Sistema" },
    backTo: "Volver a",
    gallery: {
      title: "Capturas de pantalla",
      hint: "Seleccioná una captura para ampliarla.",
      carousel: "carrusel",
      open: "Ampliar captura",
      close: "Cerrar visor de capturas",
      previous: "Captura anterior",
      next: "Captura siguiente",
      select: "Mostrar captura",
      position: "{current} de {total}",
    },
  },
};

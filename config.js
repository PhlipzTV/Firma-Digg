/**
 * ZENTRALE KONFIGURATION
 * Alles was pro Kunde individuell ist, steht hier drin.
 * Zum Umbauen auf einen neuen Kunden: nur diese Datei anpassen.
 */
const SITE_CONFIG = {
  // ---- Grunddaten ----
  companyName: "Musterfirma GmbH",
  tagline: "Ihr Partner für zuverlässige Lösungen – schnell, persönlich, professionell.",
  logoText: "Musterfirma",
  metaDescription: "Musterfirma GmbH – Ihr zuverlässiger Partner in der Region. Jetzt unverbindlich anfragen.",

  // ---- Farben (werden als CSS-Variablen gesetzt) ----
  colors: {
    primary: "#2563eb",
    primaryDark: "#1d4ed8",
    accent: "#f59e0b",
    dark: "#0f172a",
    light: "#f8fafc",
  },

  // ---- Hero-Bereich ----
  hero: {
    heading: "Willkommen bei Musterfirma",
    subheading: "Wir liefern Qualität, auf die Sie sich verlassen können.",
    ctaText: "Jetzt anfragen",
    ctaLink: "#kontakt",
    secondaryCtaText: "Leistungen ansehen",
    secondaryCtaLink: "#leistungen",
  },

  // ---- Über uns ----
  about: {
    heading: "Über uns",
    text: "Seit vielen Jahren stehen wir für Qualität, Zuverlässigkeit und persönlichen Service. Unser erfahrenes Team kümmert sich um Ihr Anliegen – schnell, ehrlich und auf Augenhöhe.",
    stats: [
      { number: "15+", label: "Jahre Erfahrung" },
      { number: "500+", label: "Zufriedene Kunden" },
      { number: "24/7", label: "Erreichbarkeit" },
    ],
  },

  // ---- Leistungen ----
  services: {
    heading: "Unsere Leistungen",
    subheading: "Das bieten wir Ihnen",
    items: [
      { icon: "🛠️", title: "Leistung Eins", text: "Kurze Beschreibung der ersten Dienstleistung, verständlich in ein bis zwei Sätzen." },
      { icon: "⚡", title: "Leistung Zwei", text: "Kurze Beschreibung der zweiten Dienstleistung, verständlich in ein bis zwei Sätzen." },
      { icon: "✅", title: "Leistung Drei", text: "Kurze Beschreibung der dritten Dienstleistung, verständlich in ein bis zwei Sätzen." },
      { icon: "📦", title: "Leistung Vier", text: "Kurze Beschreibung der vierten Dienstleistung, verständlich in ein bis zwei Sätzen." },
    ],
  },

  // ---- Galerie ----
  gallery: {
    heading: "Referenzen & Projekte",
    subheading: "Ein Einblick in unsere Arbeit",
    images: [
      { src: "https://placehold.co/600x450/2563eb/ffffff?text=Projekt+1", alt: "Projekt 1" },
      { src: "https://placehold.co/600x450/1d4ed8/ffffff?text=Projekt+2", alt: "Projekt 2" },
      { src: "https://placehold.co/600x450/f59e0b/0f172a?text=Projekt+3", alt: "Projekt 3" },
      { src: "https://placehold.co/600x450/0f172a/ffffff?text=Projekt+4", alt: "Projekt 4" },
      { src: "https://placehold.co/600x450/2563eb/ffffff?text=Projekt+5", alt: "Projekt 5" },
      { src: "https://placehold.co/600x450/1d4ed8/ffffff?text=Projekt+6", alt: "Projekt 6" },
    ],
  },

  // ---- Testimonials ----
  testimonials: {
    heading: "Das sagen unsere Kunden",
    items: [
      { text: "Absolut zuverlässig und schnell – wir sind rundum zufrieden!", author: "Anna Beispiel", role: "Stammkundin" },
      { text: "Sehr professionelle Beratung und faire Preise. Klare Empfehlung.", author: "Max Mustermann", role: "Geschäftsführer, Beispiel AG" },
      { text: "Von der Anfrage bis zur Umsetzung alles top organisiert.", author: "Sabine Muster", role: "Privatkundin" },
    ],
  },

  // ---- Preise ----
  pricing: {
    heading: "Unsere Pakete",
    subheading: "Transparente Preise ohne versteckte Kosten",
    plans: [
      { name: "Basis", price: "99€", period: "/ Projekt", features: ["Leistung A", "Leistung B", "E-Mail Support"], highlighted: false, ctaText: "Anfragen" },
      { name: "Standard", price: "199€", period: "/ Projekt", features: ["Alles aus Basis", "Leistung C", "Telefon-Support", "Express-Bearbeitung"], highlighted: true, ctaText: "Anfragen" },
      { name: "Premium", price: "349€", period: "/ Projekt", features: ["Alles aus Standard", "Leistung D", "Persönlicher Ansprechpartner", "Individuelle Beratung"], highlighted: false, ctaText: "Anfragen" },
    ],
  },

  // ---- FAQ ----
  faq: {
    heading: "Häufige Fragen",
    items: [
      { question: "Wie schnell erhalte ich eine Antwort?", answer: "In der Regel melden wir uns innerhalb von 24 Stunden bei Ihnen zurück." },
      { question: "Bieten Sie ein unverbindliches Erstgespräch an?", answer: "Ja, das erste Beratungsgespräch ist für Sie komplett kostenlos und unverbindlich." },
      { question: "In welchen Regionen sind Sie tätig?", answer: "Wir sind deutschlandweit für Sie im Einsatz, mit Schwerpunkt in Ihrer Region." },
      { question: "Welche Zahlungsmethoden werden akzeptiert?", answer: "Wir akzeptieren Überweisung, Rechnung sowie gängige Kartenzahlungen." },
    ],
  },

  // ---- Kontakt ----
  contact: {
    heading: "Kontaktieren Sie uns",
    subheading: "Wir freuen uns auf Ihre Anfrage",
    address: "Musterstraße 1, 12345 Musterstadt",
    phone: "+49 123 456789",
    email: "info@musterfirma.de",
    openingHours: "Mo–Fr: 08:00–18:00 Uhr",
  },

  // ---- Social Media (optional, leer lassen = ausgeblendet) ----
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  // ---- Footer ----
  footer: {
    copyrightName: "Musterfirma GmbH",
    imprintLink: "#",
    privacyLink: "#",
  },
};

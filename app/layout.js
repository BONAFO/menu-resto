
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = {
  name: "La Buena Mesa",
  title: "La Buena Mesa | Menú Digital",
  description:
    "Descubrí la carta de La Buena Mesa: cocina tradicional, sabores caseros y platos preparados para disfrutar.",
  url: "https://menu-resto-ten.vercel.app/",
  locale: "es_AR",
  image: "/icon.svg",
};

export const metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },

  description: SITE.description,

  applicationName: SITE.name,

  keywords: [
    "La Buena Mesa",
    "Menú digital",
    "Carta de restaurante",
    "Gastronomía",
    "Cocina tradicional",
    "Comida casera",
    "Platos para compartir",
    "Restaurante",
  ],

  authors: [{ name: "Bonafo" }],
  creator: "Bonafo",
  publisher: SITE.name,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.image,
        alt: "Identidad visual de La Buena Mesa",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.image],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

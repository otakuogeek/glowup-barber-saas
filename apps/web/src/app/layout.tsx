import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlowUp | Plataforma de Reservas para Belleza y Bienestar",
  description:
    "La plataforma SaaS todo-en-uno para barberías, salones, estilistas y profesionales del bienestar. Gestiona reservas, clientes y haz crecer tu negocio con herramientas impulsadas por IA.",
  keywords: [
    "reservas barbería",
    "gestión de salón",
    "SaaS belleza",
    "agenda de citas",
    "plataforma bienestar",
    "reservas peluquería",
  ],
  openGraph: {
    title: "GlowUp | Plataforma de Reservas para Belleza y Bienestar",
    description:
      "Plataforma inteligente de reservas para negocios de belleza y bienestar modernos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

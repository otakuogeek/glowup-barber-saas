import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* ─── Barra de Navegación ──────── */}
      <nav className="navbar" id="navbar">
        <div className="navbar-content">
          <Link href="/" className="navbar-brand">
            💈 GlowUp
          </Link>
          <div className="navbar-links">
            <a href="#funcionalidades">Funcionalidades</a>
            <a href="#precios">Precios</a>
            <a href="#testimonios">Testimonios</a>
            <a href="#contacto">Contacto</a>
          </div>
          <div className="navbar-actions">
            <Link href="/login" className="btn btn-ghost btn-sm" id="login-btn">
              Iniciar Sesión
            </Link>
            <Link href="/register" className="btn btn-primary btn-sm" id="register-btn">
              Prueba Gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Sección Hero ─────────────── */}
      <section className="hero-section" id="hero">
        <div className="hero-bg-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>
        <div className="hero-content">
          <div className="hero-text animate-fade-in-up">
            <h1>
              Eleva tu{" "}
              <span className="highlight">Negocio de Belleza</span> con
              Reservas Inteligentes
            </h1>
            <p>
              La plataforma todo-en-uno para barberías, salones, estilistas y
              profesionales del bienestar. Agenda con IA, integración con
              WhatsApp y landing pages personalizadas — todo en un solo lugar.
            </p>
            <div className="hero-cta">
              <Link href="/register" className="btn btn-primary btn-lg" id="hero-cta-primary">
                Comenzar Gratis
              </Link>
              <Link href="#funcionalidades" className="btn btn-secondary btn-lg" id="hero-cta-secondary">
                Ver Cómo Funciona
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat-item">
                <div className="hero-stat-value">2K+</div>
                <div className="hero-stat-label">Negocios Activos</div>
              </div>
              <div className="hero-stat-item">
                <div className="hero-stat-value">50K+</div>
                <div className="hero-stat-label">Reservas / Mes</div>
              </div>
              <div className="hero-stat-item">
                <div className="hero-stat-value">4.9★</div>
                <div className="hero-stat-label">Calificación Promedio</div>
              </div>
            </div>
          </div>
          <div className="hero-visual animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Image
              src="/hero-mockup.png"
              alt="Vista previa del Panel de GlowUp"
              width={540}
              height={400}
              className="hero-mockup"
              priority
            />
          </div>
        </div>
      </section>

      {/* ─── Sección de Funcionalidades ─── */}
      <section className="features-section" id="funcionalidades">
        <div className="section-header">
          <h2>
            Todo lo que Necesitas para{" "}
            <span className="text-gradient">Crecer</span>
          </h2>
          <p>
            Herramientas poderosas diseñadas específicamente para profesionales
            de belleza y bienestar.
          </p>
        </div>
        <div className="features-grid stagger-children">
          {funcionalidades.map((feature, index) => (
            <div
              key={index}
              className="feature-card animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Sección de Precios ──────────── */}
      <section className="pricing-section" id="precios">
        <div className="section-header">
          <h2>
            Precios <span className="text-gradient">Simples y Transparentes</span>
          </h2>
          <p>Comienza gratis. Actualiza cuando estés listo para crecer.</p>
        </div>
        <div className="pricing-grid">
          {planes.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card ${plan.featured ? "pricing-card-featured" : ""} animate-fade-in-up`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {plan.featured && (
                <div className="pricing-badge">Más Popular</div>
              )}
              <h3>{plan.name}</h3>
              <p className="text-muted text-sm">{plan.subtitle}</p>
              <div className="pricing-price">
                ${plan.price}
                <span>/mes</span>
              </div>
              <ul className="pricing-features">
                {plan.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
              <Link
                href="/register"
                className={`btn btn-full ${plan.featured ? "btn-primary" : "btn-secondary"}`}
                id={`pricing-cta-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Sección CTA Final ───────── */}
      <section
        style={{
          padding: "var(--space-24) var(--space-6)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #1a1035, var(--bg-primary))",
        }}
      >
        <div className="hero-bg-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <h2
            style={{
              fontSize: "var(--text-4xl)",
              marginBottom: "var(--space-4)",
            }}
          >
            ¿Listo para Transformar tu Negocio?
          </h2>
          <p
            style={{
              fontSize: "var(--text-lg)",
              color: "var(--text-secondary)",
              maxWidth: 540,
              margin: "0 auto var(--space-8)",
            }}
          >
            Únete a miles de profesionales de belleza que confían en GlowUp
            para gestionar sus citas y hacer crecer su base de clientes.
          </p>
          <Link href="/register" className="btn btn-primary btn-lg" id="final-cta-btn">
            Comienza tu Prueba Gratis Hoy
          </Link>
        </div>
      </section>

      {/* ─── Pie de Página ─────────────── */}
      <footer className="footer" id="contacto">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>💈 GlowUp</h3>
            <p>
              La plataforma inteligente de reservas construida para negocios de
              belleza y bienestar. Gestiona citas, haz crecer tu marca y
              deleita a tus clientes.
            </p>
          </div>
          <div className="footer-links">
            <h4>Producto</h4>
            <ul>
              <li><a href="#funcionalidades">Funcionalidades</a></li>
              <li><a href="#precios">Precios</a></li>
              <li><a href="#">Integraciones</a></li>
              <li><a href="#">API</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#">Nosotros</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Empleo</a></li>
              <li><a href="#">Contacto</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Soporte</h4>
            <ul>
              <li><a href="#">Centro de Ayuda</a></li>
              <li><a href="#">Documentación</a></li>
              <li><a href="#">Política de Privacidad</a></li>
              <li><a href="#">Términos de Servicio</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 GlowUp. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" style={{ color: "var(--text-tertiary)" }}>Twitter</a>
            <a href="#" style={{ color: "var(--text-tertiary)" }}>Instagram</a>
            <a href="#" style={{ color: "var(--text-tertiary)" }}>LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  );
}

// ─── Datos ────────────────────────────────────

const funcionalidades = [
  {
    icon: "📅",
    title: "Calendario de Reservas Inteligente",
    description:
      "Los clientes eligen un servicio, seleccionan una fecha, escogen un horario y ven el precio — todo en una interfaz de calendario intuitiva y moderna.",
  },
  {
    icon: "🤖",
    title: "Agente de Reservas con IA",
    description:
      "Deja que la IA gestione tus mensajes de WhatsApp. Nuestro agente agenda, reprograma y confirma citas automáticamente.",
  },
  {
    icon: "💈",
    title: "Soporte Multi-Negocio",
    description:
      "Ya seas un barbero independiente o una cadena de salones, gestiona múltiples locales, equipos y servicios desde un solo panel.",
  },
  {
    icon: "📱",
    title: "Integración con WhatsApp",
    description:
      "Conecta tu cuenta de WhatsApp Business directamente. Envía recordatorios, confirmaciones y chatea con clientes sin problemas.",
  },
  {
    icon: "🏠",
    title: "Reservas a Domicilio",
    description:
      "Los profesionales pueden ofrecer servicio a domicilio. Los clientes comparten su ubicación por mapa, y el sistema gestiona la ruta y el precio.",
  },
  {
    icon: "🎨",
    title: "Landing Pages Personalizadas",
    description:
      "Cada profesional y negocio obtiene una landing page auto-generada para promocionar sus servicios y mostrar su portafolio.",
  },
  {
    icon: "⭐",
    title: "Calificaciones y Reseñas",
    description:
      "Recopila opiniones de clientes después de cada visita. Construye tu reputación con reseñas y calificaciones auténticas.",
  },
  {
    icon: "📊",
    title: "Analíticas del Negocio",
    description:
      "Monitorea ingresos, servicios populares, horarios pico y retención de clientes con hermosos paneles en tiempo real.",
  },
  {
    icon: "🔔",
    title: "Recordatorios Inteligentes",
    description:
      "Reduce las inasistencias con recordatorios automáticos por correo, SMS y WhatsApp. Tus clientes nunca perderán una cita.",
  },
];

const planes = [
  {
    name: "Inicial",
    subtitle: "Para profesionales independientes",
    price: 19,
    featured: false,
    cta: "Comenzar Prueba Gratis",
    features: [
      "1 Perfil Profesional",
      "Reservas Ilimitadas",
      "Calendario y Agenda",
      "Gestión de Clientes",
      "Analíticas Básicas",
      "Recordatorios por Correo",
    ],
  },
  {
    name: "Profesional",
    subtitle: "Para negocios en crecimiento",
    price: 49,
    featured: true,
    cta: "Comenzar Ahora",
    features: [
      "Hasta 10 Profesionales",
      "2 Locales",
      "Agente de Reservas con IA",
      "Integración con WhatsApp",
      "Landing Pages Personalizadas",
      "Analíticas Avanzadas",
      "Soporte Prioritario",
    ],
  },
  {
    name: "Empresarial",
    subtitle: "Para cadenas de salones",
    price: 99,
    featured: false,
    cta: "Contactar Ventas",
    features: [
      "Profesionales Ilimitados",
      "Locales Ilimitados",
      "Dominio Personalizado",
      "Marca Blanca",
      "Acceso a API",
      "Gerente de Cuenta Dedicado",
      "Garantía SLA",
    ],
  },
];

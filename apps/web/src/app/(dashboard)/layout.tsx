"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Navegación dinámica basada en la ruta
  const isClient = pathname.startsWith("/client");
  const isProfessional = pathname.startsWith("/professional");

  let navItems = [
    { name: "Resumen", href: "/business", icon: "📊" },
    { name: "Calendario", href: "/business/calendar", icon: "📅" },
    { name: "Reservas", href: "/business/bookings", icon: "📋" },
    { name: "Personal", href: "/business/staff", icon: "👥" },
    { name: "Servicios", href: "/business/services", icon: "✂️" },
    { name: "Clientes", href: "/business/clients", icon: "👥" },
    { name: "Configuración", href: "/business/settings", icon: "⚙️" },
  ];

  if (isClient) {
    navItems = [
      { name: "Mi Actividad", href: "/client", icon: "📊" },
      { name: "Mis Citas", href: "/client/bookings", icon: "📅" },
      { name: "Favoritos", href: "/client/favorites", icon: "❤️" },
      { name: "Mi Perfil", href: "/client/profile", icon: "👤" },
    ];
  } else if (isProfessional) {
    navItems = [
      { name: "Mi Agenda", href: "/professional", icon: "📅" },
      { name: "Próximas Citas", href: "/professional/bookings", icon: "📋" },
      { name: "Mis Servicios", href: "/professional/services", icon: "✂️" },
      { name: "Configuración", href: "/professional/settings", icon: "⚙️" },
    ];
  }

  return (
    <div className="dashboard-layout">
      {/* ─── BARRA LATERAL (SIDEBAR) ──────────────── */}
      <aside className={`dashboard-sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <Link href="/business" className="sidebar-brand">
            💈 GlowUp
          </Link>
          <button
            className="btn btn-ghost btn-sm close-sidebar-btn"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-title">Panel de Negocio</div>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`sidebar-nav-item ${isActive ? "active" : ""}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile-summary">
            <div className="user-avatar">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
            </div>
            <div className="user-info">
              <div className="user-name">Carlos Salón</div>
              <div className="user-role">Dueño de Negocio</div>
            </div>
          </div>
          <button className="sidebar-nav-item logout-btn" style={{ marginTop: "1rem", color: "var(--color-danger-400)", background: "transparent", border: "none", width: "100%", justifyContent: "flex-start", cursor: "pointer" }}>
            <span className="nav-icon">🚪</span>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* ─── CONTENIDO PRINCIPAL ──────────────────── */}
      <main className="dashboard-main">
        {/* TOPBAR */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button
              className="btn btn-ghost btn-sm menu-btn"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Abrir menú"
            >
              ☰
            </button>
            <div className="topbar-search">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Buscar reservas, clientes..." className="input search-input" />
            </div>
          </div>
          
          <div className="topbar-right">
            <button className="btn btn-ghost btn-icon notification-btn">
              🔔
              <span className="notification-badge">3</span>
            </button>
            <div className="tenant-selector">
              <select className="input" style={{ padding: "0.25rem 2rem 0.25rem 0.5rem", height: "36px", backgroundColor: "var(--bg-tertiary)" }}>
                <option>Mi Salón Increíble</option>
                <option>Spa Central</option>
              </select>
            </div>
          </div>
        </header>

        {/* ÁREA DE CONTENIDO (PÁGINAS HIJAS) */}
        <div className="dashboard-content">
          {children}
        </div>
      </main>
      
      {/* OVERLAY PARA MÓVILES */}
      {isSidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default function BusinessDashboardPage() {
  return (
    <div className="dashboard-page animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-6)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Resumen del Negocio</h1>
          <p style={{ color: "var(--text-secondary)" }}>Echa un vistazo rápido al rendimiento de hoy.</p>
        </div>
        <div className="page-actions flex gap-3">
          <button className="btn btn-secondary">
            📅 Hoy: {new Date().toLocaleDateString("es-LA")}
          </button>
          <button className="btn btn-primary">
            + Nueva Reserva
          </button>
        </div>
      </div>

      {/* ─── TARJETAS DE MÉTRICAS (KPIs) ────────────── */}
      <div className="grid-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "var(--space-6)", marginBottom: "var(--space-8)" }}>
        
        <div className="card stat-card">
          <div className="stat-header flex justify-between items-center" style={{ marginBottom: "var(--space-2)" }}>
            <span className="stat-title" style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", fontWeight: 600 }}>Reservas Hoy</span>
            <div className="stat-icon" style={{ background: "rgba(108, 92, 231, 0.15)", color: "var(--color-primary-400)", padding: "var(--space-2)", borderRadius: "var(--radius-md)" }}>📅</div>
          </div>
          <div className="stat-content flex items-end justify-between">
            <span className="stat-value" style={{ fontSize: "var(--text-4xl)", fontWeight: 700 }}>14</span>
            <span className="stat-change text-success" style={{ fontSize: "var(--text-sm)", display: "flex", alignItems: "center", gap: "4px", background: "rgba(0, 184, 148, 0.1)", padding: "2px 8px", borderRadius: "100px" }}>
              ↑ 12%
            </span>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-header flex justify-between items-center" style={{ marginBottom: "var(--space-2)" }}>
            <span className="stat-title" style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", fontWeight: 600 }}>Ingresos Estimados</span>
            <div className="stat-icon" style={{ background: "rgba(0, 206, 201, 0.15)", color: "var(--color-secondary-400)", padding: "var(--space-2)", borderRadius: "var(--radius-md)" }}>💵</div>
          </div>
          <div className="stat-content flex items-end justify-between">
            <span className="stat-value" style={{ fontSize: "var(--text-4xl)", fontWeight: 700 }}>$850</span>
            <span className="stat-change text-success" style={{ fontSize: "var(--text-sm)", display: "flex", alignItems: "center", gap: "4px", background: "rgba(0, 184, 148, 0.1)", padding: "2px 8px", borderRadius: "100px" }}>
              ↑ 8%
            </span>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-header flex justify-between items-center" style={{ marginBottom: "var(--space-2)" }}>
            <span className="stat-title" style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", fontWeight: 600 }}>Nuevos Clientes</span>
            <div className="stat-icon" style={{ background: "rgba(253, 121, 168, 0.15)", color: "var(--color-accent-400)", padding: "var(--space-2)", borderRadius: "var(--radius-md)" }}>👥</div>
          </div>
          <div className="stat-content flex items-end justify-between">
            <span className="stat-value" style={{ fontSize: "var(--text-4xl)", fontWeight: 700 }}>3</span>
            <span className="stat-change text-success" style={{ fontSize: "var(--text-sm)", display: "flex", alignItems: "center", gap: "4px", background: "rgba(0, 184, 148, 0.1)", padding: "2px 8px", borderRadius: "100px" }}>
              ↑ 2 hoy
            </span>
          </div>
        </div>

      </div>

      {/* ─── TABLA DE PRÓXIMAS RESERVAS ────────────── */}
      <div className="card content-card" style={{ padding: "0" }}>
        <div className="card-header flex justify-between items-center" style={{ padding: "var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
          <h2 style={{ fontSize: "var(--text-xl)" }}>Próximas Citas</h2>
          <button className="btn btn-ghost btn-sm">Ver todas</button>
        </div>
        <div className="card-body" style={{ overflowX: "auto" }}>
          <table className="table" style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-tertiary)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Hora</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Cliente</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Servicio</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Profesional</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Estado</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: "09:00 AM", client: "Ana García", service: "Corte de Cabello", pro: "Carlos S.", status: "Confirmado", color: "success" },
                { time: "10:30 AM", client: "Luis Rodríguez", service: "Corte y Barba", pro: "Miguel T.", status: "A tiempo", color: "primary" },
                { time: "01:00 PM", client: "María López", service: "Coloración", pro: "Elena V.", status: "Pendiente", color: "warning" },
                { time: "03:00 PM", client: "Juan Pérez", service: "Masaje Relajante", pro: "Roberto R.", status: "Llegó", color: "secondary" },
              ].map((cita, i) => (
                <tr key={i} style={{ borderBottom: "1px solid var(--border-default)" }}>
                  <td style={{ padding: "var(--space-4) var(--space-6)", fontWeight: 600 }}>{cita.time}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                    <div className="flex items-center gap-3">
                      <div className="avatar" style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--bg-tertiary)", display: "grid", placeItems: "center" }}>
                        {cita.client.charAt(0)}
                      </div>
                      {cita.client}
                    </div>
                  </td>
                  <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--text-secondary)" }}>{cita.service}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--text-secondary)" }}>{cita.pro}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                    <span style={{ 
                      padding: "4px 10px", 
                      borderRadius: "100px", 
                      fontSize: "var(--text-xs)", 
                      fontWeight: 700,
                      background: `var(--color-${cita.color}-900)`,
                      color: `var(--color-${cita.color}-400)`,
                      border: `1px solid var(--color-${cita.color}-800)`
                    }}>
                      {cita.status}
                    </span>
                  </td>
                  <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                    <button className="btn btn-ghost btn-sm" style={{ padding: "4px" }}>⋮</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

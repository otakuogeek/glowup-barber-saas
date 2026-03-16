export default function ProfessionalDashboardPage() {
  return (
    <div className="dashboard-page animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-6)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Panel del Profesional</h1>
          <p style={{ color: "var(--text-secondary)" }}>Tu agenda y desempeño personal.</p>
        </div>
        <button className="btn btn-primary" style={{ background: "linear-gradient(135deg, rgba(85, 239, 196, 0.2), transparent)", color: "var(--color-success)", border: "1px solid var(--color-success)" }}>
          🟢 Estado: Activo y Disponible
        </button>
      </div>

      <div className="grid-cards" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-6)", marginBottom: "var(--space-8)" }}>
        <div className="card stat-card">
          <div className="stat-title" style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", fontWeight: 600 }}>Mis Citas Hoy</div>
          <div className="stat-value" style={{ fontSize: "var(--text-4xl)", fontWeight: 700, margin: "var(--space-2) 0" }}>8</div>
          <div className="stat-change text-primary" style={{ fontSize: "var(--text-sm)" }}>Quedan 5 por atender</div>
        </div>
        <div className="card stat-card">
          <div className="stat-title" style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", fontWeight: 600 }}>Mi Comisión (Día)</div>
          <div className="stat-value" style={{ fontSize: "var(--text-4xl)", fontWeight: 700, margin: "var(--space-2) 0" }}>$120</div>
          <div className="stat-change text-success" style={{ fontSize: "var(--text-sm)" }}>↑ 15% vs ayer</div>
        </div>
        <div className="card stat-card">
          <div className="stat-title" style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", fontWeight: 600 }}>Mi Calificación</div>
          <div className="stat-value" style={{ fontSize: "var(--text-4xl)", fontWeight: 700, margin: "var(--space-2) 0", color: "#fdcb6e" }}>4.9 ★</div>
          <div className="stat-change text-tertiary" style={{ fontSize: "var(--text-sm)" }}>Basado en 24 reviews</div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-header" style={{ padding: "var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
          <h2 style={{ fontSize: "var(--text-xl)" }}>Mi Horario de Hoy</h2>
        </div>
        
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[
            { time: "09:00 AM", client: "Ana G.", service: "Corte de Cabello", status: "Realizado" },
            { time: "10:30 AM", client: "Luis R.", service: "Barba", status: "En progreso" },
            { time: "12:00 PM", client: "Almuerzo", service: "Descanso", status: "Bloqueado", isBreak: true },
            { time: "01:00 PM", client: "María P.", service: "Coloración", status: "Pendiente" }
          ].map((c, i) => (
            <div key={i} style={{ 
              display: "grid", gridTemplateColumns: "120px 1fr 200px 120px", 
              padding: "var(--space-4) var(--space-6)", 
              borderBottom: "1px solid var(--border-default)",
              background: c.isBreak ? "var(--bg-tertiary)" : "transparent",
              opacity: c.isBreak ? 0.6 : 1
            }}>
              <div style={{ fontWeight: 600 }}>{c.time}</div>
              <div style={{ color: "var(--color-primary-400)", fontWeight: c.isBreak ? 400 : 600 }}>{c.client}</div>
              <div style={{ color: "var(--text-secondary)" }}>{c.service}</div>
              <div>
                <span style={{ 
                  padding: "4px 8px", borderRadius: "100px", fontSize: "10px", fontWeight: 700, textTransform: "uppercase",
                  background: c.status === "Realizado" ? "var(--color-success-900)" : c.status === "En progreso" ? "var(--color-primary-900)" : "var(--bg-tertiary)",
                  color: c.status === "Realizado" ? "var(--color-success-400)" : c.status === "En progreso" ? "var(--color-primary-400)" : "var(--text-secondary)"
                }}>
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

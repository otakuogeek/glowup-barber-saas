export default function ClientDashboardPage() {
  return (
    <div className="dashboard-page animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-6)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Mi Panel (Cliente)</h1>
          <p style={{ color: "var(--text-secondary)" }}>Gestiona tus próximas citas y revisa tu historial.</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "var(--space-6)", alignItems: "start" }}>
        
        {/* Mis Próximas Citas */}
        <div className="card" style={{ padding: "0" }}>
          <div className="card-header" style={{ padding: "var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
            <h2 style={{ fontSize: "var(--text-xl)" }}>Mis Próximas Citas</h2>
          </div>
          <div className="card-body" style={{ padding: "var(--space-6)" }}>
            {/* Tarjeta de Cita Actual */}
            <div style={{ 
              background: "linear-gradient(135deg, rgba(108, 92, 231, 0.1), rgba(253, 121, 168, 0.05))", 
              border: "1px solid var(--color-primary-500)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-5)",
              display: "flex", gap: "var(--space-4)",
              position: "relative", overflow: "hidden"
            }}>
              <div style={{ background: "var(--color-primary-500)", color: "white", borderRadius: "var(--radius-md)", padding: "var(--space-2) var(--space-4)", textAlign: "center", display: "grid", placeItems: "center" }}>
                <span style={{ fontSize: "var(--text-xs)", textTransform: "uppercase", fontWeight: 700 }}>Mar</span>
                <span style={{ fontSize: "var(--text-2xl)", fontFamily: "var(--font-display)", fontWeight: 800 }}>17</span>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-1)" }}>Mi Salón Increíble</h4>
                <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", marginBottom: "var(--space-3)" }}>
                  Corte de Cabello Clásico con Carlos Salón
                </div>
                <div style={{ display: "flex", gap: "var(--space-3)" }}>
                  <button className="btn btn-sm btn-outline">Re-agendar</button>
                  <button className="btn btn-sm" style={{ border: "1px solid var(--color-danger-500)", color: "var(--color-danger-500)" }}>Cancelar</button>
                </div>
              </div>
              <div style={{ position: "absolute", top: "var(--space-4)", right: "var(--space-6)", color: "var(--color-primary-400)", fontWeight: 700 }}>
                10:30 AM
              </div>
            </div>
          </div>
        </div>

        {/* Historial / Favoritos */}
        <div className="card" style={{ padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          <h3 style={{ fontSize: "var(--text-lg)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>Profesionales Favoritos</h3>
          
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--bg-tertiary)", display: "grid", placeItems: "center" }}>
              💇
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Carlos Salón</div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>5 visitas</div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ color: "var(--color-primary-400)" }}>Agendar</button>
          </div>

        </div>
      </div>
    </div>
  );
}

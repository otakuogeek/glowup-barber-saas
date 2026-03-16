export default function ClientBookingsPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header" style={{ marginBottom: "var(--space-8)" }}>
        <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Mis Citas</h1>
        <p style={{ color: "var(--text-secondary)" }}>Consulta tu historial de reservas y próximas citas.</p>
      </div>

      {/* Tabs / Filtros */}
      <div className="flex gap-4" style={{ marginBottom: "var(--space-6)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>
        <button className="btn btn-ghost" style={{ color: "var(--color-primary-400)", borderBottom: "2px solid var(--color-primary-400)", borderRadius: 0 }}>Próximas</button>
        <button className="btn btn-ghost" style={{ color: "var(--text-secondary)" }}>Historial</button>
        <button className="btn btn-ghost" style={{ color: "var(--text-secondary)" }}>Canceladas</button>
      </div>

      {/* Lista de Citas */}
      <div className="flex flex-col gap-4">
        {[
          { date: "17 Mar", time: "10:30 AM", salon: "Mi Salón Increíble", pro: "Carlos Salón", service: "Corte de Cabello Clásico", status: "Confirmado", color: "success" },
          { date: "24 Mar", time: "05:00 PM", salon: "Spa Belleza Total", pro: "Elena V.", service: "Masaje Relajante", status: "Pendiente", color: "warning" },
        ].map((cita, i) => (
          <div key={i} className="card flex justify-between items-center" style={{ padding: "var(--space-5)" }}>
            <div className="flex gap-6 items-center">
              <div style={{ background: "var(--bg-tertiary)", padding: "var(--space-3)", borderRadius: "var(--radius-lg)", textAlign: "center", minWidth: 80 }}>
                <div style={{ fontSize: "var(--text-xs)", textTransform: "uppercase", fontWeight: 700, color: "var(--text-tertiary)" }}>{cita.date.split(' ')[1]}</div>
                <div style={{ fontSize: "var(--text-xl)", fontFamily: "var(--font-display)", fontWeight: 800 }}>{cita.date.split(' ')[0]}</div>
              </div>
              
              <div>
                <h4 style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-1)" }}>{cita.service}</h4>
                <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", marginBottom: "var(--space-2)" }}>
                  🏢 {cita.salon} • ✂️ {cita.pro}
                </div>
                <div>
                  <span style={{ 
                    padding: "4px 10px", borderRadius: "100px", fontSize: "var(--text-xs)", fontWeight: 700,
                    background: `var(--color-${cita.color}-900)`, color: `var(--color-${cita.color}-400)`
                  }}>
                    {cita.status}
                  </span>
                  <span style={{ marginLeft: "var(--space-3)", color: "var(--text-tertiary)", fontSize: "var(--text-xs)" }}>
                    🕒 {cita.time}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <button className="btn btn-outline btn-sm">Re-agendar</button>
              <button className="btn btn-ghost btn-sm" style={{ color: "var(--color-danger-500)" }}>Cancelar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProfessionalBookingsPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header" style={{ marginBottom: "var(--space-8)" }}>
        <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Mis Citas Agendadas</h1>
        <p style={{ color: "var(--text-secondary)" }}>Consulta las reservas programadas con tus clientes.</p>
      </div>

      <div className="flex gap-4" style={{ marginBottom: "var(--space-6)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>
        <button className="btn btn-ghost" style={{ color: "var(--color-primary-400)", borderBottom: "2px solid var(--color-primary-400)", borderRadius: 0 }}>Hoy</button>
        <button className="btn btn-ghost" style={{ color: "var(--text-secondary)" }}>Próximos Días</button>
        <button className="btn btn-ghost" style={{ color: "var(--text-secondary)" }}>Cancelaciones</button>
      </div>

      <div className="flex flex-col gap-4">
        {[
          { time: "09:00 AM", client: "Ana García", service: "Corte de Cabello Clásico", duration: "30 min", status: "Confirmado", color: "success" },
          { time: "10:30 AM", client: "Luis Rodríguez", service: "Arreglo de Barba", duration: "20 min", status: "En Proceso", color: "primary" },
          { time: "03:00 PM", client: "Juan Pérez", service: "Coloración Completa", duration: "120 min", status: "Pendiente", color: "warning" },
        ].map((cita, i) => (
          <div key={i} className="card flex justify-between items-center" style={{ padding: "var(--space-5)" }}>
            <div className="flex gap-6 items-center flex-1">
              <div style={{ background: "rgba(108, 92, 231, 0.1)", color: "var(--color-primary-400)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)", textAlign: "center", minWidth: 100, fontWeight: 700, fontSize: "var(--text-lg)", fontFamily: "var(--font-display)" }}>
                {cita.time}
              </div>
              
              <div className="flex flex-col gap-1">
                <h4 style={{ fontSize: "var(--text-lg)", fontWeight: 600 }}>{cita.client}</h4>
                <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
                  ✂️ {cita.service} • ⏱️ {cita.duration}
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 items-center">
              <span style={{ 
                padding: "6px 14px", borderRadius: "100px", fontSize: "var(--text-xs)", fontWeight: 700,
                background: `var(--color-${cita.color}-900)`, color: `var(--color-${cita.color}-400)`
              }}>
                {cita.status}
              </span>
              <button className="btn btn-ghost" style={{ padding: "8px", borderRadius: "50%", background: "var(--bg-tertiary)" }}>
                ⋮
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

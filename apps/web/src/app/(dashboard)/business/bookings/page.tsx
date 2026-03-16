export default function BusinessBookingsPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-8)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Reservas Generales</h1>
          <p style={{ color: "var(--text-secondary)" }}>Busca, edita o cancela cualquier cita de tu negocio.</p>
        </div>
        <button className="btn btn-secondary flex items-center gap-2">📥 Exportar CSV</button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-header flex justify-between items-center" style={{ padding: "var(--space-4) var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
          <div className="topbar-search" style={{ width: 400 }}>
            <span className="search-icon" style={{ left: 16 }}>🔍</span>
            <input type="text" placeholder="Buscar por cliente, id de reserva..." className="input search-input" style={{ width: "100%" }} />
          </div>
          <div className="flex gap-2">
            <select className="input input-sm">
              <option>Estado: Todos</option>
              <option>Confirmado</option>
              <option>Pendiente</option>
            </select>
          </div>
        </div>

        <div className="card-body" style={{ overflowX: "auto" }}>
          <table className="table" style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg-tertiary)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", textTransform: "uppercase" }}>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Fecha</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Cliente</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Servicio</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Profesional</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Pago</th>
                <th style={{ padding: "var(--space-4) var(--space-6)" }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: "Hoy, 09:00 AM", client: "Ana García", service: "Corte Clásico", pro: "Carlos S.", price: "$15", status: "Confirmado", color: "success" },
                { date: "Hoy, 10:30 AM", client: "Luis Rodríguez", service: "Barba", pro: "Miguel T.", price: "$10", status: "En Proceso", color: "primary" },
                { date: "Hoy, 01:00 PM", client: "Cliente Invitado", service: "Coloración", pro: "Elena V.", price: "$60", status: "Pendiente", color: "warning" },
              ].map((cita, i) => (
                <tr key={i} style={{ borderBottom: "1px solid var(--border-default)", background: "var(--bg-primary)" }}>
                  <td style={{ padding: "var(--space-4) var(--space-6)", fontWeight: 600 }}>{cita.date}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)" }}>{cita.client}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--text-secondary)" }}>{cita.service}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)" }}>{cita.pro}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)", fontWeight: 700 }}>{cita.price}</td>
                  <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                    <span style={{ 
                      padding: "4px 10px", borderRadius: "100px", fontSize: "var(--text-xs)", fontWeight: 700,
                      background: `var(--color-${cita.color}-900)`, color: `var(--color-${cita.color}-400)`
                    }}>
                      {cita.status}
                    </span>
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

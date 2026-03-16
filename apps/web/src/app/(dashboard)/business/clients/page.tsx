export default function BusinessClientsPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-8)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Directorio de Clientes</h1>
          <p style={{ color: "var(--text-secondary)" }}>Base de datos de tus clientes y su historial.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn btn-secondary flex items-center gap-2">📥 Exportar Data</button>
          <button className="btn btn-primary">+ Nuevo Cliente</button>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="table" style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-tertiary)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", textTransform: "uppercase" }}>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Cliente</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Contacto</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Última Visita</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Total Gastado</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Ana García", email: "ana@cliente.com", phone: "+58 412 1112233", visit: "Ayer", spent: "$120.00" },
              { name: "Luis Rodríguez", email: "luis@cliente.com", phone: "+58 414 4445566", visit: "Hace 2 meses", spent: "$45.00" },
              { name: "Patricia S.", email: "patricia@empresa.com", phone: "+58 424 7778899", visit: "Nunca", spent: "$0.00" },
            ].map((cli, i) => (
              <tr key={i} style={{ borderBottom: "1px solid var(--border-default)", background: "var(--bg-primary)", cursor: "pointer", transition: "background 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-tertiary)"} onMouseLeave={(e) => e.currentTarget.style.background = "var(--bg-primary)"}>
                <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--color-primary-500)", color: "white", display: "grid", placeItems: "center", fontWeight: "bold" }}>
                      {cli.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{cli.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>Cliente Habitual</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
                  <div>{cli.email}</div>
                  <div>{cli.phone}</div>
                </td>
                <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--text-secondary)" }}>{cli.visit}</td>
                <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--color-primary-400)", fontWeight: 700 }}>{cli.spent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

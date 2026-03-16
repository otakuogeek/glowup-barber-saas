export default function BusinessServicesPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-8)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Catálogo de Servicios</h1>
          <p style={{ color: "var(--text-secondary)" }}>Define lo que ofreces y cuánto cuesta.</p>
        </div>
        <button className="btn btn-primary">+ Nuevo Servicio</button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-header flex justify-between" style={{ padding: "var(--space-4) var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
          <h2 style={{ fontSize: "var(--text-lg)" }}>Todos los Servicios</h2>
          <div className="topbar-search" style={{ width: 300 }}>
            <span className="search-icon" style={{ left: 16 }}>🔍</span>
            <input type="text" placeholder="Buscar por nombre..." className="input search-input" style={{ width: "100%" }} />
          </div>
        </div>
        
        <table className="table" style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg-tertiary)", color: "var(--text-secondary)", fontSize: "var(--text-sm)", textTransform: "uppercase" }}>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Nombre</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Categoría</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Duración</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Precio</th>
              <th style={{ padding: "var(--space-4) var(--space-6)" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Corte de Cabello Clásico", cat: "Cortes", time: "30 min", price: "$15.00" },
              { name: "Arreglo de Barba con Toalla Caliente", cat: "Barbería", time: "25 min", price: "$12.00" },
              { name: "Coloración Completa", cat: "Color", time: "120 min", price: "$60.00" },
            ].map((srv, i) => (
              <tr key={i} style={{ borderBottom: "1px solid var(--border-default)", background: "var(--bg-primary)" }}>
                <td style={{ padding: "var(--space-4) var(--space-6)", fontWeight: 600 }}>{srv.name}</td>
                <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                  <span style={{ padding: "2px 8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)", fontSize: "var(--text-xs)" }}>{srv.cat}</span>
                </td>
                <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--text-secondary)" }}>{srv.time}</td>
                <td style={{ padding: "var(--space-4) var(--space-6)", color: "var(--color-primary-400)", fontWeight: 700 }}>{srv.price}</td>
                <td style={{ padding: "var(--space-4) var(--space-6)" }}>
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm">Editar</button>
                    <button className="btn btn-ghost btn-sm" style={{ color: "var(--color-danger-500)" }}>Borrar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

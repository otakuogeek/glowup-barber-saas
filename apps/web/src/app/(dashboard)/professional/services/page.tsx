export default function ProfessionalServicesPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-8)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Mis Servicios</h1>
          <p style={{ color: "var(--text-secondary)" }}>Gestiona los servicios que ofreces a tus clientes.</p>
        </div>
        <button className="btn btn-primary">+ Agregar Servicio</button>
      </div>

      {/* Grid de Servicios */}
      <div className="grid-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "var(--space-6)" }}>
        {[
          { name: "Corte de Cabello Clásico", duration: "30 min", price: "$15", isActive: true },
          { name: "Arreglo de Barba con Toalla Caliente", duration: "25 min", price: "$12", isActive: true },
          { name: "Coloración Completa", duration: "120 min", price: "$60", isActive: false },
        ].map((srv, i) => (
          <div key={i} className="card flex flex-col justify-between" style={{ padding: "var(--space-6)", height: "100%", opacity: srv.isActive ? 1 : 0.6 }}>
            <div className="flex justify-between items-start" style={{ marginBottom: "var(--space-4)" }}>
              <div style={{ background: "var(--bg-tertiary)", padding: "12px", borderRadius: "50%", display: "inline-block", fontSize: "1.5rem" }}>
                ✂️
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <span style={{ fontSize: "12px", padding: "4px 8px", background: srv.isActive ? "var(--color-success-900)" : "var(--bg-tertiary)", color: srv.isActive ? "var(--color-success-400)" : "var(--text-tertiary)", borderRadius: "100px", fontWeight: "bold" }}>
                  {srv.isActive ? "ACTIVO" : "INACTIVO"}
                </span>
              </div>
            </div>
            
            <h3 style={{ fontSize: "var(--text-lg)", marginBottom: "8px" }}>{srv.name}</h3>
            
            <div className="flex justify-between items-center" style={{ borderTop: "1px solid var(--border-default)", paddingTop: "var(--space-4)", marginTop: "var(--space-4)" }}>
              <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>⏱️ {srv.duration}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--color-primary-400)" }}>
                {srv.price}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

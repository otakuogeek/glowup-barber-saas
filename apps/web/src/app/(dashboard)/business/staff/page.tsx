export default function BusinessStaffPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-8)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Gestión de Equipo</h1>
          <p style={{ color: "var(--text-secondary)" }}>Administra a tus profesionales y esteticistas.</p>
        </div>
        <button className="btn btn-primary">+ Invitar Profesional</button>
      </div>

      <div className="grid-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "var(--space-6)" }}>
        {[
          { name: "Miguel Torres", role: "Estilista Senior", bookings: 124, rating: 4.8, active: true },
          { name: "Elena Vargas", role: "Especialista en Color", bookings: 89, rating: 5.0, active: true },
          { name: "Juan C.", role: "Peluquero Jr", bookings: 12, rating: 4.2, active: false },
        ].map((staff, i) => (
          <div key={i} className="card" style={{ padding: "var(--space-6)", position: "relative", opacity: staff.active ? 1 : 0.6 }}>
            <div style={{ position: "absolute", top: "var(--space-4)", right: "var(--space-4)" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", display: "inline-block", background: staff.active ? "var(--color-success)" : "var(--color-danger-500)" }}></span>
            </div>
            
            <div className="flex items-center gap-4" style={{ marginBottom: "var(--space-4)" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--bg-tertiary)", display: "grid", placeItems: "center", fontSize: "2rem" }}>
                {staff.name.charAt(0)}
              </div>
              <div>
                <h3 style={{ fontSize: "var(--text-lg)", fontWeight: 600 }}>{staff.name}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>{staff.role}</p>
              </div>
            </div>

            <div className="flex justify-between" style={{ background: "var(--bg-tertiary)", padding: "var(--space-3)", borderRadius: "var(--radius-md)" }}>
              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700 }}>{staff.bookings}</div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>Citas Mes</div>
              </div>
              <div style={{ width: "1px", background: "var(--border-default)" }}></div>
              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "#fdcb6e" }}>★ {staff.rating}</div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>Reviews</div>
              </div>
            </div>

            <div className="flex gap-2" style={{ marginTop: "var(--space-4)" }}>
              <button className="btn btn-secondary btn-sm flex-1">Ver Perfil</button>
              <button className="btn btn-outline btn-sm">Horarios</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

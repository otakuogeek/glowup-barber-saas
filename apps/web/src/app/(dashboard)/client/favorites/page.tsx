export default function ClientFavoritesPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header" style={{ marginBottom: "var(--space-8)" }}>
        <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Mis Favoritos</h1>
        <p style={{ color: "var(--text-secondary)" }}>Negocios y profesionales que prefieres.</p>
      </div>

      <div className="grid-cards" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "var(--space-6)" }}>
        {[
          { name: "Carlos Salón", role: "Estilista Senior", business: "Mi Salón Increíble", avatar: "💇", rating: "4.9" },
          { name: "Roberto Ruiz", role: "Masajista", business: "Atención a Domicilio", avatar: "💆‍♂️", rating: "5.0" },
        ].map((fav, i) => (
          <div key={i} className="card" style={{ padding: "var(--space-6)", textAlign: "center", position: "relative" }}>
            <button style={{ position: "absolute", top: "var(--space-4)", right: "var(--space-4)", fontSize: "var(--text-xl)", background: "none", border: "none", cursor: "pointer" }}>❤️</button>
            
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "var(--bg-tertiary)", margin: "0 auto var(--space-4)", display: "grid", placeItems: "center", fontSize: "2rem" }}>
              {fav.avatar}
            </div>
            <h3 style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-1)" }}>{fav.name}</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", marginBottom: "var(--space-1)" }}>{fav.role}</p>
            <p style={{ color: "var(--text-tertiary)", fontSize: "var(--text-xs)", marginBottom: "var(--space-4)" }}>🏢 {fav.business}</p>
            
            <div className="flex justify-between items-center mt-4">
              <span style={{ color: "#fdcb6e", fontWeight: 700, fontSize: "var(--text-sm)" }}>★ {fav.rating}</span>
              <button className="btn btn-primary btn-sm">Agendar Cita</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BusinessSettingsPage() {
  return (
    <div className="animate-fade-in-up" style={{ maxWidth: 900 }}>
      <div className="page-header" style={{ marginBottom: "var(--space-8)" }}>
        <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Configuración General</h1>
        <p style={{ color: "var(--text-secondary)" }}>Ajustes de marca, locales y notificaciones automáticas.</p>
      </div>

      <div style={{ display: "flex", gap: "var(--space-8)" }}>
        {/* Menú lateral de configuración */}
        <div style={{ width: 250, display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
          <button className="btn btn-ghost" style={{ justifyContent: "flex-start", background: "rgba(108, 92, 231, 0.1)", color: "var(--color-primary-400)" }}>🏢 Perfil del Negocio</button>
          <button className="btn btn-ghost" style={{ justifyContent: "flex-start", color: "var(--text-secondary)" }}>📍 Locales y Sedes</button>
          <button className="btn btn-ghost" style={{ justifyContent: "flex-start", color: "var(--text-secondary)" }}>💬 Notificaciones (WhatsApp)</button>
          <button className="btn btn-ghost" style={{ justifyContent: "flex-start", color: "var(--text-secondary)" }}>💳 Pagos y Facturación</button>
        </div>

        {/* Contenedor principal de forms */}
        <div className="card flex-1" style={{ padding: "var(--space-6)" }}>
          <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "var(--space-6)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>
            Perfil del Negocio
          </h2>

          <form className="flex flex-col gap-6">
            <div className="grid-cards" style={{ gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)" }}>
              <div className="form-group flex flex-col gap-2">
                <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Nombre del Salón</label>
                <input type="text" className="input" defaultValue="Mi Salón Increíble" />
              </div>
              <div className="form-group flex flex-col gap-2">
                <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Dominio / Slug</label>
                <div className="flex items-center">
                  <span style={{ background: "var(--bg-tertiary)", padding: "10px", borderRadius: "var(--radius-md) 0 0 var(--radius-md)", color: "var(--text-tertiary)" }}>glowup.com/</span>
                  <input type="text" className="input" defaultValue="mi-salon" style={{ borderRadius: "0 var(--radius-md) var(--radius-md) 0" }} />
                </div>
              </div>
            </div>

            <div className="form-group flex flex-col gap-2">
              <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Descripción de la Página Pública</label>
              <textarea className="input" rows={4} defaultValue="El mejor salón de la ciudad especializado en cuidado masculino y barbería premium."></textarea>
            </div>

            <div className="form-group flex flex-col gap-2">
              <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Color de Marca Principal</label>
              <div className="flex gap-4">
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#6c5ce7", border: "2px solid white", outline: "2px solid var(--color-primary-500)", cursor: "pointer" }}></div>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e84393", border: "2px solid transparent", cursor: "pointer" }}></div>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#00b894", border: "2px solid transparent", cursor: "pointer" }}></div>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#0984e3", border: "2px solid transparent", cursor: "pointer" }}></div>
                <div style={{ width: 40, height: 40, borderRadius: "50%", border: "2px dashed var(--text-tertiary)", display: "grid", placeItems: "center", cursor: "pointer" }}>+</div>
              </div>
            </div>

            <div style={{ marginTop: "var(--space-6)", display: "flex", justifyContent: "flex-end", borderTop: "1px solid var(--border-default)", paddingTop: "var(--space-6)" }}>
              <button type="button" className="btn btn-primary disabled">
                Guardar Configuración
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

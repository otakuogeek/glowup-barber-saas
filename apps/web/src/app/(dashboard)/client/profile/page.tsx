export default function ClientProfilePage() {
  return (
    <div className="animate-fade-in-up" style={{ maxWidth: 800 }}>
      <div className="page-header" style={{ marginBottom: "var(--space-8)" }}>
        <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Mi Perfil</h1>
        <p style={{ color: "var(--text-secondary)" }}>Actualiza tu información personal y configuración.</p>
      </div>

      <div className="card" style={{ padding: "var(--space-6)" }}>
        <div className="flex items-center gap-6" style={{ marginBottom: "var(--space-8)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-6)" }}>
          <div style={{ width: 100, height: 100, borderRadius: "50%", background: "var(--bg-tertiary)", border: "2px solid var(--border-hover)", display: "grid", placeItems: "center", fontSize: "3rem" }}>
            👤
          </div>
          <div>
            <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "var(--space-2)" }}>Foto de Perfil</h2>
            <div className="flex gap-3">
              <button className="btn btn-primary btn-sm">Subir Nueva Foto</button>
              <button className="btn btn-ghost btn-sm" style={{ color: "var(--color-danger-500)" }}>Eliminar</button>
            </div>
          </div>
        </div>

        <form className="flex flex-col gap-6">
          <div className="grid-cards" style={{ gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)" }}>
            <div className="form-group flex flex-col gap-2">
              <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Nombre Completo</label>
              <input type="text" className="input" defaultValue="Ana García" />
            </div>
            <div className="form-group flex flex-col gap-2">
              <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Teléfono</label>
              <input type="tel" className="input" defaultValue="+58 412 1234567" />
            </div>
          </div>

          <div className="form-group flex flex-col gap-2">
            <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Correo Electrónico</label>
            <input type="email" className="input" defaultValue="ana@correo.com" readOnly style={{ opacity: 0.7 }} />
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>El correo no se puede cambiar directamente.</span>
          </div>

          <div className="form-group flex flex-col gap-2">
            <label style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Preferencias de Notificación</label>
            <div className="flex items-center gap-3" style={{ padding: "var(--space-3)", background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)" }}>
              <input type="checkbox" defaultChecked id="notif-whatsapp" />
              <label htmlFor="notif-whatsapp" style={{ fontSize: "var(--text-sm)" }}>Recibir recordatorios por WhatsApp</label>
            </div>
            <div className="flex items-center gap-3" style={{ padding: "var(--space-3)", background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)" }}>
              <input type="checkbox" defaultChecked id="notif-email" />
              <label htmlFor="notif-email" style={{ fontSize: "var(--text-sm)" }}>Recibir confirmaciones por correo</label>
            </div>
          </div>

          <div style={{ marginTop: "var(--space-4)", display: "flex", justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-primary">Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProfessionalSettingsPage() {
  return (
    <div className="animate-fade-in-up" style={{ maxWidth: 800 }}>
      <div className="page-header" style={{ marginBottom: "var(--space-8)" }}>
        <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Configuración de Profesional</h1>
        <p style={{ color: "var(--text-secondary)" }}>Administra tus horarios laborales y preferencias.</p>
      </div>

      <div className="card" style={{ padding: "var(--space-6)", marginBottom: "var(--space-6)" }}>
        <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "var(--space-6)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>
          Horario de Trabajo
        </h2>

        <div className="flex flex-col gap-4">
          {[
            { day: "Lunes", active: true, start: "09:00", end: "17:00" },
            { day: "Martes", active: true, start: "09:00", end: "17:00" },
            { day: "Miércoles", active: true, start: "09:00", end: "17:00" },
            { day: "Jueves", active: true, start: "09:00", end: "17:00" },
            { day: "Viernes", active: true, start: "09:00", end: "15:00" },
            { day: "Sábado", active: false, start: "00:00", end: "00:00" },
            { day: "Domingo", active: false, start: "00:00", end: "00:00" },
          ].map((schedule, i) => (
            <div key={i} className="flex justify-between items-center" style={{ background: "var(--bg-tertiary)", padding: "var(--space-3) var(--space-4)", borderRadius: "var(--radius-md)", opacity: schedule.active ? 1 : 0.5 }}>
              <div className="flex gap-4 items-center w-32">
                <input type="checkbox" defaultChecked={schedule.active} />
                <span style={{ fontWeight: 600 }}>{schedule.day}</span>
              </div>

              {schedule.active ? (
                <div className="flex gap-4 items-center">
                  <input type="time" className="input" defaultValue={schedule.start} style={{ padding: "4px 8px", background: "var(--bg-primary)" }} />
                  <span>hasta</span>
                  <input type="time" className="input" defaultValue={schedule.end} style={{ padding: "4px 8px", background: "var(--bg-primary)" }} />
                </div>
              ) : (
                <span style={{ color: "var(--text-tertiary)", fontSize: "var(--text-sm)", fontStyle: "italic" }}>Día libre</span>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: "var(--space-6)", display: "flex", justifyContent: "flex-end" }}>
          <button className="btn btn-primary">Guardar Horarios</button>
        </div>
      </div>

      <div className="card" style={{ padding: "var(--space-6)" }}>
        <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "var(--space-4)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>
          Opciones a Domicilio
        </h2>
        
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input type="checkbox" defaultChecked id="home-visits" />
            <label htmlFor="home-visits" style={{ fontWeight: 600 }}>Ofrezco servicio a domicilio</label>
          </div>
          
          <div className="form-group flex flex-col gap-2">
            <label style={{ fontSize: "var(--text-sm)" }}>Radio de Cobertura (Km)</label>
            <input type="number" className="input" defaultValue={15} style={{ maxWidth: 150 }} />
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>Distancia máxima a la que estás dispuesto a viajar para un cliente.</span>
          </div>
        </div>

        <div style={{ marginTop: "var(--space-6)", display: "flex", justifyContent: "flex-end" }}>
          <button className="btn btn-primary">Guardar Preferencias</button>
        </div>
      </div>
    </div>
  );
}

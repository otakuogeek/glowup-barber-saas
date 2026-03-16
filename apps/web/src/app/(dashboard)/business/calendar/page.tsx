"use client"
import { Calendar } from "../../../../../components/Calendar";

export default function BusinessCalendarPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: "var(--space-8)" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-1)" }}>Calendario del Negocio</h1>
          <p style={{ color: "var(--text-secondary)" }}>Visualiza la agenda general de todo tu equipo.</p>
        </div>
        <div className="flex gap-4">
          <select className="input" style={{ background: "var(--bg-tertiary)" }}>
            <option>Todos los locales</option>
            <option>Local Centro</option>
          </select>
          <button className="btn btn-primary">+ Nueva Reserva</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "350px 1fr", gap: "var(--space-6)", alignItems: "start" }}>
        
        <div className="flex flex-col gap-6">
          <Calendar selectedDate={new Date()} onSelectDate={() => {}} />
          
          <div className="card" style={{ padding: "var(--space-4)" }}>
            <h3 style={{ fontSize: "var(--text-md)", marginBottom: "var(--space-4)", fontWeight: 600 }}>Filtros</h3>
            <div className="flex flex-col gap-2">
              <label className="flex gap-2 items-center"><input type="checkbox" defaultChecked /> Carlos Salón (Tú)</label>
              <label className="flex gap-2 items-center"><input type="checkbox" defaultChecked /> Miguel Torres</label>
              <label className="flex gap-2 items-center"><input type="checkbox" defaultChecked /> Elena Vargas</label>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: 0, minHeight: 600 }}>
          <div className="card-header flex justify-between" style={{ padding: "var(--space-4) var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
            <h2 style={{ fontSize: "var(--text-lg)" }}>Horarios de Hoy</h2>
            <div className="flex bg-tertiary border-radius-md" style={{ background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)", padding: 4 }}>
              <button className="btn btn-ghost btn-sm" style={{ background: "var(--bg-primary)" }}>Día</button>
              <button className="btn btn-ghost btn-sm">Semana</button>
            </div>
          </div>
          
          <div style={{ padding: "var(--space-6)", textAlign: "center", color: "var(--text-tertiary)", paddingTop: "100px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "var(--space-4)" }}>📅</div>
            El calendario está sincronizado.<br />Selecciona un día para ver detalle por profesional.
          </div>
        </div>
      </div>
    </div>
  );
}

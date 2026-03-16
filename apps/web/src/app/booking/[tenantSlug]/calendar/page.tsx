"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar } from "../../../../components/Calendar";

export default function CalendarSelectionPage({ params }: { params: { tenantSlug: string } }) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeslots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", 
    "11:00 AM", "11:30 AM", "01:00 PM", "01:30 PM", 
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"
  ];

  return (
    <div>
      <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>Selecciona Fecha y Hora</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-8)" }}>Elige el momento que prefieras para tu cita.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)", alignItems: "start" }}>
        {/* Calendario Custom */}
        <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

        {/* Panel de Horarios */}
        <div className="card" style={{ padding: "var(--space-6)" }}>
          <h3 style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>Horarios Disponibles</span>
            {selectedDate && <span style={{ fontSize: "var(--text-sm)", color: "var(--color-primary-400)", fontWeight: 600 }}>
              {selectedDate.toLocaleDateString("es-LA", { weekday: "short", day: "numeric", month: "short" })}
            </span>}
          </h3>
          
          {!selectedDate ? (
            <div style={{ textAlign: "center", padding: "var(--space-10) 0", color: "var(--text-tertiary)" }}>
              <div style={{ fontSize: "var(--text-4xl)", marginBottom: "var(--space-4)" }}>👆</div>
              Selecciona un día en el calendario<br />para ver los horarios.
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
              {timeslots.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  style={{
                    padding: "var(--space-2) var(--space-4)", borderRadius: "var(--radius-md)", fontSize: "var(--text-sm)", fontWeight: 600,
                    border: selectedTime === time ? "1px solid var(--color-primary-500)" : "1px solid var(--border-default)",
                    background: selectedTime === time ? "var(--color-primary-500)" : "transparent",
                    color: selectedTime === time ? "white" : "var(--text-primary)",
                    cursor: "pointer", transition: "all 0.2s"
                  }}
                >
                  {time}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: "var(--space-10)", display: "flex", justifyContent: "space-between" }}>
        <Link href={`/booking/${params.tenantSlug}/professional`} className="btn btn-ghost">← Atrás</Link>
        <Link 
          href={`/booking/${params.tenantSlug}/confirm`} 
          className={`btn btn-primary ${!(selectedDate && selectedTime) ? "opacity-50 cursor-not-allowed" : ""}`}
          style={{ pointerEvents: !(selectedDate && selectedTime) ? "none" : "auto" }}
        >
          Siguiente: Resumen →
        </Link>
      </div>
    </div>
  );
}

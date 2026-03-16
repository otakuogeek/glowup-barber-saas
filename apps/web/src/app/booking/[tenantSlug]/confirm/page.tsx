"use client";

import Link from "next/link";
import { useState } from "react";

export default function ConfirmationPage({ params }: { params: { tenantSlug: string } }) {
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <div className="card text-center animate-fade-in-up" style={{ maxWidth: 500, margin: "0 auto", padding: "var(--space-12) var(--space-6)" }}>
        <div style={{ fontSize: "4rem", marginBottom: "var(--space-4)" }}>✅</div>
        <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>¡Cita Confirmada!</h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-8)" }}>
          Hemos agendado tu reserva y te enviamos un correo con los detalles.
        </p>
        <div style={{ background: "var(--bg-tertiary)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)", marginBottom: "var(--space-8)", textAlign: "left" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-2)" }}>
            <span style={{ color: "var(--text-tertiary)", fontSize: "var(--text-sm)" }}>Código Reserva:</span>
            <span style={{ fontWeight: 700, fontFamily: "var(--font-display)" }}>#GLOW-849X</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-tertiary)", fontSize: "var(--text-sm)" }}>Agregar a:</span>
            <span className="flex gap-2 text-primary" style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>
              <span style={{ cursor: "pointer" }}>Google Calendar</span> | <span style={{ cursor: "pointer" }}>Apple</span>
            </span>
          </div>
        </div>
        <Link href="/" className="btn btn-primary btn-full">Volver al Inicio</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
      <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>Verificar y Confirmar</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-8)" }}>Revisa los detalles de tu cita antes de agendarla.</p>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "var(--space-8)", alignItems: "start" }}>
        
        {/* Resumen */}
        <div className="card" style={{ padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          
          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "rgba(108, 92, 231, 0.15)", display: "grid", placeItems: "center", fontSize: "1.5rem" }}>📅</div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: "var(--space-1)" }}>Cuándo</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
                Mañana (17 de Marzo) a las 10:30 AM
              </div>
            </div>
          </div>

          <div style={{ height: 1, background: "var(--border-default)" }}></div>

          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "rgba(253, 121, 168, 0.15)", display: "grid", placeItems: "center", fontSize: "1.5rem" }}>✂️</div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: "var(--space-1)" }}>Servicio</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
                Corte de Cabello Clásico (30 min)
              </div>
            </div>
          </div>

          <div style={{ height: 1, background: "var(--border-default)" }}></div>

          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "rgba(0, 206, 201, 0.15)", display: "grid", placeItems: "center", fontSize: "1.5rem" }}>👤</div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: "var(--space-1)" }}>Profesional</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
                Carlos Salón • Mi Salón Increíble
              </div>
            </div>
          </div>
          
        </div>

        {/* Factura / Botón Confirmar */}
        <div className="card" style={{ padding: "0" }}>
          <div style={{ padding: "var(--space-6)", borderBottom: "1px solid var(--border-default)" }}>
            <h3 style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-4)" }}>Resumen de Pago</h3>
            
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-2)", fontSize: "var(--text-sm)" }}>
              <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
              <span>$15.00</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-4)", fontSize: "var(--text-sm)" }}>
              <span style={{ color: "var(--text-secondary)" }}>Impuestos</span>
              <span>$0.00</span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", paddingTop: "var(--space-4)", borderTop: "1px solid var(--border-default)" }}>
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "var(--text-2xl)", color: "var(--color-primary-400)" }}>
                $15.00
              </span>
            </div>
          </div>

          <div style={{ padding: "var(--space-6)" }}>
            <button 
              onClick={() => setTimeout(() => setConfirmed(true), 1500)}
              className="btn btn-primary btn-full btn-lg font-bold"
              id="confirm-btn"
            >
              Confirmar y Agendar
            </button>
            <p style={{ marginTop: "var(--space-4)", fontSize: "12px", color: "var(--text-tertiary)", textAlign: "center", lineHeight: 1.5 }}>
              Al agendar, aceptas nuestra política de cancelación de 2 horas previas.
            </p>
          </div>
        </div>

      </div>

      <div style={{ marginTop: "var(--space-10)" }}>
        <Link href={`/booking/${params.tenantSlug}/calendar`} className="btn btn-ghost">← Atrás</Link>
      </div>

    </div>
  );
}

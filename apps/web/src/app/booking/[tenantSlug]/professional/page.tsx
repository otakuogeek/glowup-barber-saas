"use client";

import Link from "next/link";
import { useState } from "react";

export default function ProfessionalSelectionPage({ params }: { params: { tenantSlug: string } }) {
  const [selectedPro, setSelectedPro] = useState<string | null>(null);

  const professionals = [
    { id: "any", name: "Cualquier Profesional", specialty: "El primero disponible", avatar: "⭐" },
    { id: "p1", name: "Carlos Salón", specialty: "Cortes Clásicos y Modernos", avatar: "💇" },
    { id: "p2", name: "Miguel Torres", specialty: "Especialista en Barbas", avatar: "🧔" },
  ];

  return (
    <div>
      <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>Selecciona tu Profesional</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-8)" }}>¿Con quién te gustaría atenderte?</p>

      <div className="grid-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--space-4)" }}>
        {professionals.map(pro => (
          <button
            key={pro.id}
            onClick={() => setSelectedPro(pro.id)}
            className={`card ${selectedPro === pro.id ? "animate-scale-in" : ""}`}
            style={{
              textAlign: "left", cursor: "pointer", display: "flex", gap: "var(--space-4)", alignItems: "center",
              border: selectedPro === pro.id ? "1px solid var(--color-primary-500)" : "1px solid var(--border-default)",
              padding: "var(--space-4)", transition: "all 0.2s"
            }}
          >
            <div style={{
              width: 56, height: 56, borderRadius: "var(--radius-full)", background: "var(--bg-tertiary)",
              display: "grid", placeItems: "center", fontSize: "var(--text-2xl)"
            }}>
              {pro.avatar}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "var(--text-md)", marginBottom: 2 }}>{pro.name}</div>
              <div style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)" }}>{pro.specialty}</div>
            </div>
          </button>
        ))}
      </div>

      <div style={{ marginTop: "var(--space-10)", display: "flex", justifyContent: "space-between" }}>
        <Link href={`/booking/${params.tenantSlug}`} className="btn btn-ghost">← Atrás</Link>
        <Link 
          href={`/booking/${params.tenantSlug}/calendar`} 
          className={`btn btn-primary ${!selectedPro ? "opacity-50 cursor-not-allowed" : ""}`}
          style={{ pointerEvents: !selectedPro ? "none" : "auto" }}
        >
          Siguiente: Fecha y Hora →
        </Link>
      </div>
    </div>
  );
}

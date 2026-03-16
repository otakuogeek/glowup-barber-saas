"use client";

import Link from "next/link";
import { useState } from "react";

export default function ServicesSelectionPage({ params }: { params: { tenantSlug: string } }) {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const categories = [
    { title: "Cortes y Peinados", 
      services: [
        { id: "s1", name: "Corte de Cabello Clásico", duration: "30 min", price: "$15" },
        { id: "s2", name: "Corte y Lavado Moderno", duration: "45 min", price: "$20" }
      ]
    },
    { title: "Barba", 
      services: [
        { id: "s3", name: "Arreglo de Barba con Toalla Caliente", duration: "25 min", price: "$12" },
        { id: "s4", name: "Ritual de Afeitado Completo", duration: "40 min", price: "$18" }
      ]
    }
  ];

  return (
    <div>
      <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>Selecciona un Servicio</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-8)" }}>Elige el servicio que deseas agendar hoy.</p>

      <div className="flex flex-col gap-8">
        {categories.map((cat, i) => (
          <div key={i}>
            <h3 style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-4)", color: "var(--text-secondary)", borderBottom: "1px solid var(--border-default)", paddingBottom: "var(--space-2)" }}>
              {cat.title}
            </h3>
            <div className="flex flex-col gap-3">
              {cat.services.map(srv => (
                <button
                  key={srv.id}
                  onClick={() => setSelectedService(srv.id)}
                  className={`card ${selectedService === srv.id ? "animate-scale-in" : ""}`}
                  style={{
                    textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
                    border: selectedService === srv.id ? "1px solid var(--color-primary-500)" : "1px solid var(--border-default)",
                    padding: "var(--space-4) var(--space-6)", transition: "all 0.2s"
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "var(--text-md)", marginBottom: 4 }}>{srv.name}</div>
                    <div style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)" }}>⏱️ {srv.duration}</div>
                  </div>
                  <div style={{ 
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-lg)", 
                    color: selectedService === srv.id ? "var(--color-primary-400)" : "var(--text-primary)" 
                  }}>
                    {srv.price}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "var(--space-10)", display: "flex", justifyContent: "space-between" }}>
        <button className="btn btn-ghost" disabled>← Atrás</button>
        <Link 
          href={`/booking/${params.tenantSlug}/professional`} 
          className={`btn btn-primary ${!selectedService ? "opacity-50 cursor-not-allowed" : ""}`}
          style={{ pointerEvents: !selectedService ? "none" : "auto" }}
        >
          Siguiente: Profesional →
        </Link>
      </div>
    </div>
  );
}

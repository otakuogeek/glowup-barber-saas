"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BookingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { tenantSlug: string };
}) {
  const pathname = usePathname();
  
  const steps = [
    { name: "Servicios", path: `/booking/${params.tenantSlug}` },
    { name: "Profesional", path: `/booking/${params.tenantSlug}/professional` },
    { name: "Fecha y Hora", path: `/booking/${params.tenantSlug}/calendar` },
    { name: "Confirmar", path: `/booking/${params.tenantSlug}/confirm` },
  ];

  const currentStepIndex = steps.findIndex(s => pathname === s.path) !== -1 ? steps.findIndex(s => pathname === s.path) : 0;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--bg-primary)" }}>
      <header style={{ 
        padding: "var(--space-4) var(--space-6)", 
        background: "rgba(255, 255, 255, 0.8)", 
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border-default)",
        position: "sticky", top: 0, zIndex: 50
      }}>
        <div style={{ maxWidth: "var(--container-md)", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--color-primary-400)", fontSize: "var(--text-xl)" }}>
            💈 GlowUp
          </Link>
          <div style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>
            Mi Salón Increíble
          </div>
        </div>
      </header>

      <main style={{ maxWidth: "var(--container-md)", margin: "var(--space-8) auto", padding: "0 var(--space-6)" }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: "var(--space-10)" }}>
          <div className="flex justify-between" style={{ marginBottom: "var(--space-2)", position: "relative" }}>
            <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 2, background: "var(--border-default)", zIndex: 0 }}></div>
            <div style={{ position: "absolute", top: "50%", left: 0, width: `${(currentStepIndex / (steps.length - 1)) * 100}%`, height: 2, background: "var(--color-primary-500)", zIndex: 1, transition: "width 0.3s" }}></div>
            
            {steps.map((step, index) => (
              <div key={index} style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)" }}>
                <div style={{ 
                  width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "10px", fontWeight: 700,
                  background: index <= currentStepIndex ? "var(--color-primary-500)" : "var(--bg-secondary)",
                  color: index <= currentStepIndex ? "white" : "var(--text-tertiary)",
                  border: index <= currentStepIndex ? "none" : "1px solid var(--border-default)",
                  transition: "all 0.3s"
                }}>
                  {index < currentStepIndex ? "✓" : index + 1}
                </div>
                <span style={{ 
                  fontSize: "var(--text-xs)", 
                  color: index <= currentStepIndex ? "var(--text-primary)" : "var(--text-tertiary)",
                  fontWeight: index === currentStepIndex ? 600 : 400
                }}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="animate-fade-in-up">
          {children}
        </div>
      </main>
    </div>
  );
}

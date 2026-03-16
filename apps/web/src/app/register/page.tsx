"use client";

import Link from "next/link";
import { useState } from "react";

type UserType = "CLIENT" | "PROFESSIONAL" | "BUSINESS_OWNER";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    businessName: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const tiposUsuario: { type: UserType; icon: string; title: string; desc: string }[] = [
    { type: "CLIENT", icon: "👤", title: "Cliente", desc: "Agenda citas en tus salones y profesionales favoritos" },
    { type: "PROFESSIONAL", icon: "✂️", title: "Profesional Independiente", desc: "Gestiona tu propia agenda, reservas y cartera de clientes" },
    { type: "BUSINESS_OWNER", icon: "🏢", title: "Negocio / Salón", desc: "Administra múltiples locales, personal y servicios" },
  ];

  return (
    <div className="auth-layout">
      <div className="auth-visual">
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "var(--space-8)" }}>
          <h2 style={{ fontSize: "var(--text-4xl)", color: "var(--text-primary)", marginBottom: "var(--space-4)" }}>
            Únete a <span className="text-gradient">GlowUp</span> Hoy
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-lg)", maxWidth: 400, margin: "0 auto" }}>
            Empieza a gestionar tu negocio de belleza o encuentra al profesional perfecto cerca de ti.
          </p>
        </div>
      </div>

      <div className="auth-form">
        <div className="auth-form-container animate-fade-in-up">
          <Link href="/" style={{ display: "inline-block", marginBottom: "var(--space-6)" }}>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-2xl)",
              fontWeight: 800,
              background: "linear-gradient(135deg, var(--color-primary-400), var(--color-accent-400))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              💈 GlowUp
            </span>
          </Link>

          {/* Indicador de Paso */}
          <div className="flex gap-2 items-center" style={{ marginBottom: "var(--space-6)" }}>
            <div style={{
              width: 32, height: 32, borderRadius: "var(--radius-full)",
              background: "var(--color-primary-500)", color: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "var(--text-sm)", fontWeight: 700,
            }}>1</div>
            <div style={{ flex: 1, height: 2, background: step >= 2 ? "var(--color-primary-500)" : "var(--border-default)", transition: "all 0.3s" }} />
            <div style={{
              width: 32, height: 32, borderRadius: "var(--radius-full)",
              background: step >= 2 ? "var(--color-primary-500)" : "var(--bg-tertiary)",
              color: step >= 2 ? "white" : "var(--text-tertiary)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "var(--text-sm)", fontWeight: 700,
              border: step >= 2 ? "none" : "1px solid var(--border-default)",
              transition: "all 0.3s",
            }}>2</div>
          </div>

          {step === 1 && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
                ¿Cómo usarás GlowUp?
              </h1>
              <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-6)" }}>
                Elige tu tipo de cuenta para comenzar.
              </p>

              <div className="flex flex-col gap-3">
                {tiposUsuario.map((ut) => (
                  <button
                    key={ut.type}
                    onClick={() => { setUserType(ut.type); setStep(2); }}
                    className={`card ${userType === ut.type ? "animate-scale-in" : ""}`}
                    id={`register-type-${ut.type.toLowerCase()}`}
                    style={{
                      cursor: "pointer", textAlign: "left",
                      display: "flex", gap: "var(--space-4)", alignItems: "center",
                      border: userType === ut.type ? "1px solid var(--color-primary-500)" : undefined,
                    }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: "var(--radius-lg)",
                      background: "linear-gradient(135deg, rgba(108,92,231,0.15), rgba(253,121,168,0.1))",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "var(--text-xl)", flexShrink: 0,
                    }}>{ut.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: 2 }}>{ut.title}</div>
                      <div style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>{ut.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <p style={{ marginTop: "var(--space-6)", fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
                ¿Ya tienes cuenta?{" "}
                <Link href="/login" style={{ color: "var(--color-primary-400)", fontWeight: 600 }}>Inicia sesión</Link>
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <button onClick={() => setStep(1)} className="btn btn-ghost btn-sm" style={{ marginBottom: "var(--space-4)" }}>
                ← Volver
              </button>
              <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
                Crea tu cuenta
              </h1>
              <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-6)" }}>
                {userType === "CLIENT" ? "Agenda citas fácilmente" : "Comienza a gestionar tu negocio"}
              </p>

              {/* Login Social */}
              <div className="flex gap-3" style={{ marginBottom: "var(--space-4)" }}>
                <button className="btn btn-secondary btn-full" id="google-register-btn" style={{ gap: "var(--space-2)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </button>
                <button className="btn btn-secondary btn-full" id="facebook-register-btn" style={{ gap: "var(--space-2)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Facebook
                </button>
              </div>

              <div className="flex items-center gap-4" style={{ margin: "var(--space-4) 0" }}>
                <div style={{ flex: 1, height: 1, background: "var(--border-default)" }} />
                <span style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>O</span>
                <div style={{ flex: 1, height: 1, background: "var(--border-default)" }} />
              </div>

              <form onSubmit={handleSubmit}>
                <div className="input-group" style={{ marginBottom: "var(--space-4)" }}>
                  <label className="input-label" htmlFor="reg-name">Nombre completo</label>
                  <input type="text" id="reg-name" className="input" placeholder="Juan Pérez" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>

                <div className="input-group" style={{ marginBottom: "var(--space-4)" }}>
                  <label className="input-label" htmlFor="reg-email">Correo electrónico</label>
                  <input type="email" id="reg-email" className="input" placeholder="tu@ejemplo.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                </div>

                <div className="input-group" style={{ marginBottom: "var(--space-4)" }}>
                  <label className="input-label" htmlFor="reg-phone">Número de teléfono</label>
                  <input type="tel" id="reg-phone" className="input" placeholder="+58 (412) 000-0000" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>

                {userType === "BUSINESS_OWNER" && (
                  <div className="input-group" style={{ marginBottom: "var(--space-4)" }}>
                    <label className="input-label" htmlFor="reg-business">Nombre del negocio</label>
                    <input type="text" id="reg-business" className="input" placeholder="Mi Salón Increíble" value={formData.businessName} onChange={(e) => setFormData({ ...formData, businessName: e.target.value })} required />
                  </div>
                )}

                <div className="input-group" style={{ marginBottom: "var(--space-6)" }}>
                  <label className="input-label" htmlFor="reg-password">Contraseña</label>
                  <input type="password" id="reg-password" className="input" placeholder="Mín. 8 caracteres" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required minLength={8} />
                </div>

                <button type="submit" className="btn btn-primary btn-full btn-lg" id="register-submit-btn" disabled={isLoading}>
                  {isLoading ? (
                    <span className="flex items-center gap-2"><span className="spinner spinner-sm" /> Creando cuenta...</span>
                  ) : "Crear Cuenta"}
                </button>
              </form>

              <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-xs)", color: "var(--text-tertiary)", textAlign: "center" }}>
                Al registrarte, aceptas nuestros Términos de Servicio y Política de Privacidad.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

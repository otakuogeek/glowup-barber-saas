"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: integrar con API
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="auth-layout">
      {/* Panel Visual Izquierdo */}
      <div className="auth-visual">
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "var(--space-8)" }}>
          <h2 style={{ fontSize: "var(--text-4xl)", color: "var(--text-primary)", marginBottom: "var(--space-4)" }}>
            Bienvenido de vuelta a{" "}
            <span className="text-gradient">GlowUp</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-lg)", maxWidth: 400, margin: "0 auto" }}>
            Gestiona tus reservas, haz crecer tu marca y deleita a tus clientes.
          </p>
          <div style={{ marginTop: "var(--space-10)", display: "flex", justifyContent: "center", gap: "var(--space-8)" }}>
            <div className="hero-stat-item">
              <div className="hero-stat-value" style={{ fontSize: "var(--text-2xl)" }}>📅</div>
              <div className="hero-stat-label">Reserva Inteligente</div>
            </div>
            <div className="hero-stat-item">
              <div className="hero-stat-value" style={{ fontSize: "var(--text-2xl)" }}>🤖</div>
              <div className="hero-stat-label">Agente IA</div>
            </div>
            <div className="hero-stat-item">
              <div className="hero-stat-value" style={{ fontSize: "var(--text-2xl)" }}>📱</div>
              <div className="hero-stat-label">WhatsApp</div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel del Formulario Derecho */}
      <div className="auth-form">
        <div className="auth-form-container animate-fade-in-up">
          <Link href="/" style={{ display: "inline-block", marginBottom: "var(--space-8)" }}>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-2xl)",
              fontWeight: "var(--font-extrabold)" as unknown as number,
              background: "linear-gradient(135deg, var(--color-primary-400), var(--color-accent-400))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              💈 GlowUp
            </span>
          </Link>

          <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>
            Inicia sesión en tu cuenta
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-8)" }}>
            ¿No tienes cuenta?{" "}
            <Link href="/register" style={{ color: "var(--color-primary-400)", fontWeight: 600 }}>
              Comienza tu prueba gratis
            </Link>
          </p>

          {/* Botones de Login Social */}
          <div className="flex gap-3" style={{ marginBottom: "var(--space-6)" }}>
            <button
              className="btn btn-secondary btn-full"
              id="google-login-btn"
              style={{ gap: "var(--space-3)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button
              className="btn btn-secondary btn-full"
              id="facebook-login-btn"
              style={{ gap: "var(--space-3)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>

          {/* Separador */}
          <div className="flex items-center gap-4" style={{ margin: "var(--space-6) 0" }}>
            <div style={{ flex: 1, height: 1, background: "var(--border-default)" }} />
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              o continúa con correo
            </span>
            <div style={{ flex: 1, height: 1, background: "var(--border-default)" }} />
          </div>

          {/* Formulario de Email/Contraseña */}
          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: "var(--space-4)" }}>
              <label className="input-label" htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                className="input"
                placeholder="tu@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group" style={{ marginBottom: "var(--space-2)" }}>
              <label className="input-label" htmlFor="password">Contraseña</label>
              <input
                type="password"
                id="password"
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end" style={{ marginBottom: "var(--space-6)" }}>
              <Link href="/forgot-password" style={{ fontSize: "var(--text-sm)", color: "var(--color-primary-400)" }}>
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full btn-lg"
              id="login-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="spinner spinner-sm" /> Iniciando sesión...
                </span>
              ) : (
                "Iniciar Sesión"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

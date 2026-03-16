"use client";

import { useState } from "react";

interface CalendarProps {
  onSelectDate: (date: Date) => void;
  selectedDate?: Date | null;
}

export function Calendar({ onSelectDate, selectedDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 }, (_, i) => i);

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === currentMonth.getMonth() && today.getFullYear() === currentMonth.getFullYear();
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && selectedDate.getMonth() === currentMonth.getMonth() && selectedDate.getFullYear() === currentMonth.getFullYear();
  };

  const isPast = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date < today;
  };

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString("es-LA", { month: "long", year: "numeric" });
  };

  return (
    <div className="calendar-container" style={{
      background: "var(--bg-secondary)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)",
      border: "1px solid var(--border-default)"
    }}>
      <div className="calendar-header flex items-center justify-between" style={{ marginBottom: "var(--space-6)" }}>
        <button onClick={prevMonth} className="btn btn-ghost btn-icon">←</button>
        <h3 style={{ textTransform: "capitalize", fontSize: "var(--text-lg)" }}>{getMonthName(currentMonth)}</h3>
        <button onClick={nextMonth} className="btn btn-ghost btn-icon">→</button>
      </div>

      <div className="calendar-grid" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "var(--space-2)", textAlign: "center" }}>
        {["L", "M", "X", "J", "V", "S", "D"].map(day => (
          <div key={day} style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)", fontWeight: 700, paddingBottom: "var(--space-2)" }}>{day}</div>
        ))}

        {blanks.map(blank => (
          <div key={`blank-${blank}`} className="calendar-cell blank"></div>
        ))}

        {days.map(day => {
          const past = isPast(day);
          const selected = isSelected(day);
          const today = isToday(day);

          return (
            <button
              key={day}
              disabled={past}
              onClick={() => !past && onSelectDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
              style={{
                aspectRatio: "1", borderRadius: "50%", display: "grid", placeItems: "center",
                fontSize: "var(--text-sm)", transition: "all 0.2s",
                background: selected ? "var(--color-primary-500)" : (today ? "rgba(108, 92, 231, 0.1)" : "transparent"),
                color: selected ? "white" : (past ? "var(--text-tertiary)" : "var(--text-primary)"),
                opacity: past ? 0.3 : 1, cursor: past ? "not-allowed" : "pointer",
                border: today && !selected ? "1px solid var(--color-primary-400)" : "1px solid transparent",
                fontWeight: selected || today ? 700 : 400
              }}
              onMouseEnter={(e) => { if (!past && !selected) e.currentTarget.style.background = "var(--bg-tertiary)"; }}
              onMouseLeave={(e) => { if (!past && !selected) e.currentTarget.style.background = today ? "rgba(108, 92, 231, 0.1)" : "transparent"; }}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

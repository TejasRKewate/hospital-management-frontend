import React from "react";
import "./Kpicard.css";

/**
 * Reusable KPI Card
 * Props:
 *  title: string
 *  value: string | number
 *  subtitle: string
 *  icon: string (emoji / node)
 *  tone: "green" | "amber" | "red" | "blue"
 *  trend: number e.g. 12 or -4  (optional)
 *  trendLabel: string e.g. "vs yesterday" (optional)
 *  onClick: optional
 */
export default function KpiCard({
  title,
  value,
  subtitle,
  icon = "📊",
  tone = "green",
  trend,
  trendLabel = "",
  onClick,
}) {
  const isUp = trend != null && trend >= 0;
  const isDown = trend != null && trend < 0;

  return (
    <article
      className={`kpi-card kpi-${tone} ${onClick ? "kpi-clickable" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) onClick();
      }}
    >
      <div className="kpi-card-top">
        <span className="kpi-card-title">{title}</span>
        <span className="kpi-card-icon" aria-hidden="true">{icon}</span>
      </div>

      <b className="kpi-card-value">{value}</b>

      <div className="kpi-card-meta">
        {trend != null && (
          <span className={`kpi-trend ${isUp ? "up" : ""} ${isDown ? "down" : ""}`}>
            {isUp ? "▲" : "▼"} {Math.abs(trend)}%
          </span>
        )}
        <small>{subtitle || trendLabel}</small>
      </div>
    </article>
  );
}

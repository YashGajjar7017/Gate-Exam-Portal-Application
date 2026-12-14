import React, { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, History, Timer } from "lucide-react";

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}h ${m}m ${rem}s`;
  if (m > 0) return `${m}m ${rem}s`;
  return `${rem}s`;
}

function formatShortDuration(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return s > 0 ? `${s}s` : "";
}

function formatTimeOfDay(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function StudyCalendarView({
  calendarData,
  sessionStartTime,
  elapsedSeconds,
  activeField,
  onRefresh,
}) {
  const [viewDate, setViewDate] = useState(() => new Date());
  const [selectedDateKey, setSelectedDateKey] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  const [nowClock, setNowClock] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNowClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    onRefresh && onRefresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dayMap = useMemo(() => {
    const m = new Map();
    for (const d of calendarData?.days || []) {
      m.set(d.dateKey, d);
    }
    return m;
  }, [calendarData]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleDateString([], { month: "long", year: "numeric" });
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const totalAppSeconds = useMemo(
    () => (calendarData?.days || []).reduce((acc, d) => acc + (d.totalSeconds || 0), 0),
    [calendarData]
  );

  const selectedDayData = dayMap.get(selectedDateKey);

  const cells = [];
  for (let i = 0; i < firstDayOffset; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Live Session Clock Strip */}
      <div className="glass-card prism-edge" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          <div>
            <span className="prism-tag blue">
              <Clock size={14} /> Live App Clock &amp; Study Time Tracker
            </span>
            <h1 style={{ margin: "8px 0 4px", fontSize: 25 }}>
              Study Calendar &amp; Session Activity Log
            </h1>
            <p style={{ margin: 0, fontSize: 13.5 }} className="prism-muted">
              Automatically logs when you start and close the app, writing daily study time into your persistent calendar.
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12 }} className="prism-muted">Current Wall Clock</div>
            <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "monospace" }}>
              {nowClock.toLocaleTimeString()}
            </div>
          </div>
        </div>

        <div className="prism-grid-4" style={{ marginTop: 18 }}>
          <div className="glass-subcard" style={{ padding: 14 }}>
            <div style={{ fontSize: 11.5 }} className="prism-muted">App Started At</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#0071e3", marginTop: 4 }}>
              {sessionStartTime ? sessionStartTime.toLocaleTimeString() : "—"}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">
              {sessionStartTime ? sessionStartTime.toLocaleDateString() : ""}
            </div>
          </div>

          <div className="glass-subcard" style={{ padding: 14 }}>
            <div style={{ fontSize: 11.5 }} className="prism-muted">Current Session Time</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#10b981", fontFamily: "monospace", marginTop: 4 }}>
              {formatDuration(elapsedSeconds)}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">Active Field: {activeField}</div>
          </div>

          <div className="glass-subcard" style={{ padding: 14 }}>
            <div style={{ fontSize: 11.5 }} className="prism-muted">Total Logged Study Time</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#6366f1", marginTop: 4 }}>
              {formatDuration(totalAppSeconds)}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">
              Across {(calendarData?.days || []).length} active day(s)
            </div>
          </div>

          <div className="glass-subcard" style={{ padding: 14 }}>
            <div style={{ fontSize: 11.5 }} className="prism-muted">Recorded Sessions</div>
            <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>
              {(calendarData?.recentSessions || []).length}
            </div>
            <div style={{ fontSize: 11.5 }} className="prism-muted">Auto-saved on close</div>
          </div>
        </div>
      </div>

      {/* Calendar + Selected Day Ledger */}
      <div className="prism-grid-2">
        <div className="glass-card" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
              <CalendarDays size={18} color="#0071e3" /> {monthName}
            </h3>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                className="btn-prism-glass btn-prism-sm"
                onClick={() => setViewDate(new Date(year, month - 1, 1))}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                className="btn-prism-glass btn-prism-sm"
                onClick={() => setViewDate(new Date())}
              >
                Today
              </button>
              <button
                className="btn-prism-glass btn-prism-sm"
                onClick={() => setViewDate(new Date(year, month + 1, 1))}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, textAlign: "center", fontSize: 11.5, fontWeight: 700, marginBottom: 6 }} className="prism-muted">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
            {cells.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} />;
              const dk = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const info = dayMap.get(dk);
              const secs = info?.totalSeconds || 0;
              const isSelected = selectedDateKey === dk;
              const intensity = Math.min(0.45, secs / 7200);
              return (
                <button
                  key={dk}
                  onClick={() => setSelectedDateKey(dk)}
                  style={{
                    minHeight: 56,
                    padding: 6,
                    borderRadius: 12,
                    border: isSelected ? "2px solid var(--prism-accent)" : "1px solid var(--glass-border)",
                    background:
                      secs > 0
                        ? `rgba(16, 185, 129, ${0.12 + intensity})`
                        : "var(--glass-surface-subtle)",
                    color: "var(--prism-ink)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ fontSize: 12.5, fontWeight: 700 }}>{day}</span>
                  {secs > 0 && (
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: "#10b981" }}>
                      {formatShortDuration(secs)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Session Log */}
        <div className="glass-card" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
              <History size={18} color="#6366f1" /> Sessions on {selectedDateKey}
            </h3>
            <span className="prism-tag green">
              <Timer size={13} /> Total: {formatDuration(selectedDayData?.totalSeconds || 0)}
            </span>
          </div>

          {!selectedDayData?.sessions?.length ? (
            <p className="prism-muted">No app sessions recorded for {selectedDateKey}.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 360, overflowY: "auto" }}>
              {selectedDayData.sessions.map((s) => (
                <div
                  key={s.sessionId}
                  className="glass-subcard"
                  style={{ padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}
                >
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700 }}>
                      {formatTimeOfDay(s.startedAt)} → {s.status === "active" ? "Active Now" : formatTimeOfDay(s.endedAt)}
                    </div>
                    <div style={{ fontSize: 12 }} className="prism-muted">
                      Field: <strong>{s.field}</strong> • Status: {s.status}
                    </div>
                  </div>
                  <span className="prism-tag blue">{formatDuration(s.durationSeconds)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

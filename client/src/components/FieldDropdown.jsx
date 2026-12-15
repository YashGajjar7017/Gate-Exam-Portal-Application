import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Layers, Search } from "lucide-react";

const CATEGORY_MAP = {
  Popular: new Set(["CS", "EE", "EC", "ME", "CE", "DA", "IN", "AE"]),
  Sciences: new Set(["MA", "PH", "CY", "BT", "XL", "ST", "GG", "ES", "EY"]),
  Humanities: new Set(["XH-C1", "XH-C2", "XH-C3", "XH-C4", "XH-C5", "XH-C6"]),
};

export default function FieldDropdown({ activeField, fieldsList = [], onSelect }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = fieldsList.find((f) => f.field === activeField);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fieldsList.filter((f) => {
      if (catFilter !== "All") {
        if (catFilter === "Other") {
          if (
            CATEGORY_MAP.Popular.has(f.field) ||
            CATEGORY_MAP.Sciences.has(f.field) ||
            CATEGORY_MAP.Humanities.has(f.field)
          )
            return false;
        } else if (!CATEGORY_MAP[catFilter]?.has(f.field)) {
          return false;
        }
      }
      if (!q) return true;
      return (
        f.field.toLowerCase().includes(q) ||
        (f.fieldName || "").toLowerCase().includes(q)
      );
    });
  }, [fieldsList, query, catFilter]);

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="btn-prism-glass btn-prism-sm"
        style={{
          padding: "6px 12px",
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          gap: 8,
          maxWidth: 260,
        }}
        title="Change GATE Subject / Field"
      >
        <Layers size={14} color="#0071e3" />
        <span style={{ fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {current ? `${current.field} — ${current.fieldName}` : `${activeField} — GATE 2027`}
        </span>
        <ChevronDown size={14} style={{ opacity: 0.7, flexShrink: 0 }} />
      </button>

      {open && (
        <div
          className="glass-card prism-edge"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            width: 380,
            maxWidth: "90vw",
            zIndex: 120,
            padding: 14,
            background: "var(--glass-surface-strong)",
          }}
        >
          <div style={{ position: "relative", marginBottom: 10 }}>
            <Search size={14} style={{ position: "absolute", left: 11, top: 11, opacity: 0.6 }} />
            <input
              className="prism-input"
              style={{ paddingLeft: 32, paddingTop: 8, paddingBottom: 8, fontSize: 13 }}
              placeholder="Search 35 GATE subjects (e.g. EE, EC, CS, ME)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>

          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
            {["All", "Popular", "Sciences", "Humanities", "Other"].map((c) => (
              <button
                key={c}
                type="button"
                className={`prism-pill ${catFilter === c ? "active" : ""}`}
                style={{ padding: "4px 10px", fontSize: 11.5 }}
                onClick={() => setCatFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={{ maxHeight: 310, overflowY: "auto", display: "flex", flexDirection: "column", gap: 5 }}>
            {filtered.length === 0 ? (
              <div style={{ padding: 14, textAlign: "center", fontSize: 12.5 }} className="prism-muted">
                No matching subject found.
              </div>
            ) : (
              filtered.map((f) => {
                const isSel = f.field === activeField;
                return (
                  <button
                    key={f.field}
                    type="button"
                    onClick={() => {
                      onSelect(f.field);
                      setOpen(false);
                    }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      width: "100%",
                      textAlign: "left",
                      padding: "8px 10px",
                      borderRadius: 11,
                      border: isSel ? "1.5px solid var(--prism-accent)" : "1px solid transparent",
                      background: isSel ? "rgba(0, 113, 227, 0.14)" : "var(--glass-surface-subtle)",
                      color: "var(--prism-ink)",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                        <span>{f.field}</span>
                        <span style={{ fontWeight: 500, opacity: 0.9, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {f.fieldName}
                        </span>
                      </div>
                      <div style={{ fontSize: 11 }} className="prism-muted">
                        {f.papers} PDFs • {f.questions} Qs
                        {f.topicCvAccuracy ? ` • ML ${(f.topicCvAccuracy * 100).toFixed(0)}%` : ""}
                      </div>
                    </div>
                    {isSel && <Check size={16} color="#0071e3" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

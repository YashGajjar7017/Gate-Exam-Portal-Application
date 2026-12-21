const API_BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getFields: () => request("/fields"),
  getHealth: (field = "CS") => request(`/health?field=${encodeURIComponent(field)}`),
  getSyllabus: (field = "CS") => request(`/syllabus?field=${encodeURIComponent(field)}`),
  getPapers: (field = "CS") => request(`/papers?field=${encodeURIComponent(field)}`),
  getPaperDetail: (paperId, field = "CS", includeOut = false) =>
    request(`/papers/${encodeURIComponent(paperId)}?field=${encodeURIComponent(field)}&includeOut=${includeOut ? "1" : "0"}`),
  solveAssist: (payload) =>
    request("/questions/solve-assist", { method: "POST", body: JSON.stringify(payload) }),
  getMlMetrics: (field = "CS") => request(`/ml/metrics?field=${encodeURIComponent(field)}`),
  classifyQuestion: (text) =>
    request("/ml/classify", { method: "POST", body: JSON.stringify({ text }) }),
  retrainMl: () => request("/ml/retrain", { method: "POST" }),
  startExam: (payload) =>
    request("/exams/start", { method: "POST", body: JSON.stringify(payload) }),
  saveExam: (attemptId, payload) =>
    request(`/exams/${encodeURIComponent(attemptId)}/save`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  submitExam: (attemptId, payload) =>
    request(`/exams/${encodeURIComponent(attemptId)}/submit`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getExamHistory: (field = null) =>
    request(`/exams/history${field ? `?field=${encodeURIComponent(field)}` : ""}`),
  getExamAttempt: (attemptId) => request(`/exams/${encodeURIComponent(attemptId)}`),
  getProgress: () => request("/progress"),
  saveProgress: (payload) =>
    request("/progress", { method: "POST", body: JSON.stringify(payload) }),
  startStudySession: (field = "CS") =>
    request("/sessions/start", { method: "POST", body: JSON.stringify({ field }) }),
  heartbeatStudySession: (sessionId, field) =>
    request("/sessions/heartbeat", { method: "POST", body: JSON.stringify({ sessionId, field }) }),
  endStudySession: (sessionId) =>
    request("/sessions/end", { method: "POST", body: JSON.stringify({ sessionId }) }),
  getStudyCalendar: () => request("/sessions/calendar"),
  getLicenseStatus: () => request("/license/status"),
  verifyLicense: (payload) =>
    request("/license/verify", { method: "POST", body: JSON.stringify(payload || {}) }),
  getVerificationReport: () => request("/verification-report"),
  getSystemMetrics: () => request("/system/metrics"),
  optimizeSystemMemory: () => request("/system/optimize", { method: "POST" }),
};

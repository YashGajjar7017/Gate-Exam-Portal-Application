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
  getHealth: () => request("/health"),
  getSyllabus: () => request("/syllabus"),
  getPapers: () => request("/papers"),
  getPaperDetail: (paperId, includeOut = false) =>
    request(`/papers/${encodeURIComponent(paperId)}?includeOut=${includeOut ? "1" : "0"}`),
  getMlMetrics: () => request("/ml/metrics"),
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
  getExamHistory: () => request("/exams/history"),
  getExamAttempt: (attemptId) => request(`/exams/${encodeURIComponent(attemptId)}`),
  getProgress: () => request("/progress"),
  saveProgress: (payload) =>
    request("/progress", { method: "POST", body: JSON.stringify(payload) }),
};

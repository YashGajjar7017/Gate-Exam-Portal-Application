import mongoose from "mongoose";

const SyllabusSectionSchema = new mongoose.Schema(
  {
    field: { type: String, required: true, default: "CS", index: true },
    code: { type: String, required: true, index: true },
    paper: { type: String, required: true },
    sectionNumber: { type: Number, required: true },
    title: { type: String, required: true },
    officialDescription: { type: String, default: "" },
    subtopics: [
      {
        name: String,
        topics: [String],
      },
    ],
    avgMarks: { type: Number, default: 5 },
    keywords: [String],
  },
  { timestamps: true }
);
SyllabusSectionSchema.index({ field: 1, code: 1 }, { unique: true });

const PaperSchema = new mongoose.Schema(
  {
    field: { type: String, required: true, default: "CS", index: true },
    fieldName: String,
    paperId: { type: String, required: true, index: true },
    year: { type: Number, required: true, index: true },
    session: { type: String, default: "CS" },
    fileName: String,
    pages: { type: Number, default: 0 },
    extractionMethod: { type: String, default: "pdftotext" },
    textChars: { type: Number, default: 0 },
    questionCount: { type: Number, default: 0 },
    inSyllabusCount: { type: Number, default: 0 },
    gaCount: { type: Number, default: 0 },
    csCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);
PaperSchema.index({ field: 1, paperId: 1 }, { unique: true });

const QuestionSchema = new mongoose.Schema(
  {
    qid: { type: String, required: true, unique: true, index: true },
    field: { type: String, required: true, default: "CS", index: true },
    paperId: { type: String, required: true, index: true },
    year: { type: Number, required: true, index: true },
    session: String,
    section: { type: String, required: true, index: true },
    sectionGroup: { type: String, enum: ["GA", "CORE"], default: "CORE" },
    qNum: { type: Number, required: true },
    qType: { type: String, enum: ["MCQ", "MSQ", "NAT"], default: "MCQ" },
    marks: { type: Number, default: 1 },
    negativeMarks: { type: Number, default: 0.33 },
    stem: { type: String, required: true },
    options: { type: Map, of: String, default: {} },
    answer: { type: String, default: null },
    keySource: { type: String, default: null },
    explanation: { type: String, default: null },
    syllabusCode: { type: String, index: true },
    syllabusTitle: String,
    mlConfidence: { type: Number, default: 0 },
    syllabusSimilarity: { type: Number, default: 0 },
    inSyllabus: { type: Boolean, default: true, index: true },
    outOfSyllabusReason: { type: String, default: null },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
  },
  { timestamps: true }
);

const ExamAttemptSchema = new mongoose.Schema(
  {
    attemptId: { type: String, required: true, unique: true, index: true },
    field: { type: String, default: "CS", index: true },
    fieldName: { type: String, default: "Computer Science & IT" },
    title: { type: String, required: true },
    mode: {
      type: String,
      enum: ["ml-mock-2027", "past-paper", "section-drill", "verified-mock"],
      required: true,
    },
    paperId: String,
    candidateName: { type: String, default: "John Smith" },
    status: { type: String, enum: ["in_progress", "submitted"], default: "in_progress" },
    durationSeconds: { type: Number, default: 180 * 60 },
    timeLeftSeconds: { type: Number, default: 180 * 60 },
    startedAt: { type: Date, default: Date.now },
    submittedAt: Date,
    questionIds: [String],
    questionsSnapshot: [mongoose.Schema.Types.Mixed],
    responses: { type: mongoose.Schema.Types.Mixed, default: {} },
    paletteStates: { type: mongoose.Schema.Types.Mixed, default: {} },
    scoreSummary: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

const PrepProgressSchema = new mongoose.Schema(
  {
    profileId: { type: String, required: true, unique: true, default: "default" },
    candidateName: { type: String, default: "John Smith" },
    selectedField: { type: String, default: "CS" },
    language: { type: String, default: "English" },
    onboardingCompleted: { type: Boolean, default: false },
    targetGoal: { type: String, default: "Top 500 AIR" },
    targetYear: { type: Number, default: 2027 },
    completedSteps: { type: [String], default: [] },
    completedTopics: { type: [String], default: [] },
    dailyGoalHours: { type: Number, default: 4 },
    contentSettings: {
      type: mongoose.Schema.Types.Mixed,
      default: {
        strictSyllabusOnly: true,
        defaultPaperView: "pdf-omr",
        defaultMockSize: 65,
        targetScore: 68,
        preferredTypes: ["MCQ", "MSQ", "NAT"],
        showConfidenceBadges: true,
        paperFontSize: 15,
      },
    },
  },
  { timestamps: true }
);

const StudySessionSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    dateKey: { type: String, required: true, index: true }, // YYYY-MM-DD
    field: { type: String, default: "CS" },
    startedAt: { type: Date, required: true },
    endedAt: { type: Date, required: true },
    durationSeconds: { type: Number, default: 0 },
    status: { type: String, enum: ["active", "closed"], default: "active" },
  },
  { timestamps: true }
);

const LicenseStateSchema = new mongoose.Schema(
  {
    profileId: { type: String, required: true, unique: true, default: "default" },
    serverUrl: String,
    licenseKeyMasked: String,
    verified: { type: Boolean, default: false },
    statusText: { type: String, default: "Not Verified" },
    credits: { type: Number, default: 0 },
    plan: { type: String, default: "Standard" },
    lastVerifiedAt: Date,
    lastResponse: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

export const SyllabusSection = mongoose.model("SyllabusSection", SyllabusSectionSchema);
export const Paper = mongoose.model("Paper", PaperSchema);
export const Question = mongoose.model("Question", QuestionSchema);
export const ExamAttempt = mongoose.model("ExamAttempt", ExamAttemptSchema);
export const PrepProgress = mongoose.model("PrepProgress", PrepProgressSchema);
export const StudySession = mongoose.model("StudySession", StudySessionSchema);
export const LicenseState = mongoose.model("LicenseState", LicenseStateSchema);

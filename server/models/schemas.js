import mongoose from "mongoose";

const SyllabusSectionSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, index: true },
    paper: { type: String, enum: ["GA", "CS"], required: true },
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

const PaperSchema = new mongoose.Schema(
  {
    paperId: { type: String, required: true, unique: true, index: true },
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

const QuestionSchema = new mongoose.Schema(
  {
    qid: { type: String, required: true, unique: true, index: true },
    paperId: { type: String, required: true, index: true },
    year: { type: Number, required: true, index: true },
    session: String,
    section: { type: String, enum: ["GA", "CS"], required: true, index: true },
    qNum: { type: Number, required: true },
    qType: { type: String, enum: ["MCQ", "MSQ", "NAT"], default: "MCQ" },
    marks: { type: Number, default: 1 },
    negativeMarks: { type: Number, default: 0.33 },
    stem: { type: String, required: true },
    options: { type: Map, of: String, default: {} },
    answer: { type: String, default: null },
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
    // status map per qid: not_visited | not_answered | answered | marked | answered_marked
    paletteStates: { type: mongoose.Schema.Types.Mixed, default: {} },
    scoreSummary: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

const PrepProgressSchema = new mongoose.Schema(
  {
    profileId: { type: String, required: true, unique: true, default: "default" },
    candidateName: { type: String, default: "John Smith" },
    targetYear: { type: Number, default: 2027 },
    completedSteps: { type: [String], default: [] },
    completedTopics: { type: [String], default: [] },
    dailyGoalHours: { type: Number, default: 4 },
  },
  { timestamps: true }
);

export const SyllabusSection = mongoose.model("SyllabusSection", SyllabusSectionSchema);
export const Paper = mongoose.model("Paper", PaperSchema);
export const Question = mongoose.model("Question", QuestionSchema);
export const ExamAttempt = mongoose.model("ExamAttempt", ExamAttemptSchema);
export const PrepProgress = mongoose.model("PrepProgress", PrepProgressSchema);

import { HydratedDocument, Schema, Types, model } from "mongoose";

export interface PracticeQuizAnswerRecord {
  questionId: Types.ObjectId;
  selectedOptionKeys: string[];
  isCorrect: boolean;
}

export interface PracticeQuiz {
  userId: Types.ObjectId;
  careerJourneyId: Types.ObjectId;
  skillCatalogId: Types.ObjectId;
  skillName: string;
  difficulty: string;
  questionIds: Types.ObjectId[];
  answers: PracticeQuizAnswerRecord[];
  totalQuestions: number;
  correctCount: number;
  scorePercentage: number | null;
  status: "IN_PROGRESS" | "COMPLETED";
  optedInToJourney: boolean;
  startedAt: Date;
  completedAt?: Date | null;
}

const PracticeQuizAnswerSchema = new Schema<PracticeQuizAnswerRecord>(
  {
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    selectedOptionKeys: { type: [String], default: [] },
    isCorrect: { type: Boolean, default: false },
  },
  { _id: false }
);

const PracticeQuizSchema = new Schema<PracticeQuiz>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    careerJourneyId: { type: Schema.Types.ObjectId, ref: "CareerJourney", required: true, index: true },
    skillCatalogId: { type: Schema.Types.ObjectId, ref: "SkillCatalog", required: true },
    skillName: { type: String, required: true },
    difficulty: { type: String, default: "ALL" },
    questionIds: { type: [Schema.Types.ObjectId], ref: "Question", default: [] },
    answers: { type: [PracticeQuizAnswerSchema], default: [] },
    totalQuestions: { type: Number, required: true },
    correctCount: { type: Number, default: 0 },
    scorePercentage: { type: Number, default: null },
    status: {
      type: String,
      enum: ["IN_PROGRESS", "COMPLETED"],
      default: "IN_PROGRESS",
    },
    optedInToJourney: { type: Boolean, default: false },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

PracticeQuizSchema.index({ userId: 1, careerJourneyId: 1, startedAt: -1 });

export type PracticeQuizDocument = HydratedDocument<PracticeQuiz>;
export const PracticeQuizModel = model<PracticeQuiz>("PracticeQuiz", PracticeQuizSchema);

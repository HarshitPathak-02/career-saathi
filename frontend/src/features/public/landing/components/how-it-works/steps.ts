import {
  Award,
  ClipboardCheck,
  Code2,
  Compass,
  ListChecks,
  Route,
} from "lucide-react";

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

export const STEPS: Step[] = [
  {
    id: 1,
    title: "Discover Your Ideal Direction",
    description:
      "Chat with our adaptive AI career counselor if you feel unsure, or directly pick your target track across Tech, Data, Design, Marketing, or UPSC / SSC CGL / CDS.",
    icon: Compass,
  },
  {
    id: 2,
    title: "Diagnose Skills & Build Your Roadmap",
    description:
      "Optionally upload your resume, complete your initial skill assessment, and get a tailored milestone roadmap matched to your timeline and daily hours.",
    icon: Route,
  },
  {
    id: 3,
    title: "Execute Daily Missions & Resources",
    description:
      "Follow focused 7-day missions with daily checklists, curated YouTube lectures, official documentation, and downloadable study notes.",
    icon: ListChecks,
  },
  {
    id: 4,
    title: "Drill in Coding, MCQ & Viva Labs",
    description:
      "Solve challenges in the in-browser code editor with AI mentor reviews, attempt subject-wise MCQ & PYQ quizzes, and sharpen explanations in voice or text drills.",
    icon: Code2,
  },
  {
    id: 5,
    title: "Weekly Reviews & Monthly Audits",
    description:
      "Complete Day-7 assessments and reflections to receive AI weekly reports and 28-day monthly progress audits that adapt your next mission.",
    icon: ClipboardCheck,
  },
  {
    id: 6,
    title: "Clear AI Mock Interviews & Certify",
    description:
      "Complete the 3-stage official AI Mock Interview battery, log external mocks, and earn Job/Exam Readiness certification or an adaptive remediation plan.",
    icon: Award,
  },
];

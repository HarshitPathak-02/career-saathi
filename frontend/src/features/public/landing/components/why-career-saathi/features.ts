import {
  Award,
  BarChart3,
  BookOpenCheck,
  Code2,
  Compass,
  Map,
} from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  highlight: string;
  icon: React.ElementType;
}

export const FEATURES: Feature[] = [
  {
    title: "Adaptive AI Career Discovery",
    highlight: "Clarity before commitment",
    description:
      "Not sure whether to pursue Software Engineering, Data Analytics, Design, or Government Exams like UPSC, SSC CGL, and CDS? Our conversational counselor adapts to your answers to recommend fitting tracks.",
    icon: Compass,
  },
  {
    title: "Personalized Roadmaps & Daily Missions",
    highlight: "Structured execution",
    description:
      "Your baseline assessment shapes a milestone roadmap broken into 7-day missions and daily checklists — paired with curated YouTube videos, official docs, and downloadable study notes.",
    icon: Map,
  },
  {
    title: "Coding Lab & MCQ Practice Bank",
    highlight: "Hands-on mastery",
    description:
      "Write and test code in an in-browser Monaco editor with AI code feedback, or drill subject-wise and previous-year MCQ quizzes with instant explanations across tech and exam tracks.",
    icon: Code2,
  },
  {
    title: "3-Stage AI Mock Interviews & Rubrics",
    highlight: "Real readiness battery",
    description:
      "Face dynamic probing follow-ups in role-aware AI mock interviews (Technical Architecture & Debugging, UPSC DAF Personality Test, CDS SSB, or SSC readiness) with multi-axis rubric scoring.",
    icon: Award,
  },
  {
    title: "Weekly Reviews & 28-Day Audits",
    highlight: "Continuously adaptive",
    description:
      "Combine Day-7 skill checks and confidence reflections to unlock AI weekly reports and monthly trajectory analytics that automatically reinforce weaker topics.",
    icon: BarChart3,
  },
  {
    title: "Multi-Track Career & Exam Support",
    highlight: "Tech & Civil Services",
    description:
      "Built for Backend & Frontend Developers, Data Analysts, UI/UX Designers, Digital Marketers, and Government & Civil Services aspirants preparing for UPSC CSE, SSC CGL, and CDS.",
    icon: BookOpenCheck,
  },
];

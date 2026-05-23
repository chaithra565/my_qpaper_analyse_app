export interface PaperMetadata {
  subject: string;
  class: string;
  year: number | null;
  set_code: string | null;
  total_marks: number;
  duration_mins: number;
}

export interface QuestionAnalysis {
  q_no: string;
  section: string;
  marks: number;
  difficulty: "Easy" | "Medium" | "Hard" | string;
  topic: string;
  question_type: string;
  keywords: string[];
  blooms_level: string;
}

export interface AnalysisSummary {
  total_questions: number;
  marks_distribution: { [key: string]: number };
  difficulty_split: {
    Easy: number;
    Medium: number;
    Hard: number;
  };
  most_tested_topics: string[];
  blooms_distribution: { [key: string]: number };
}

export interface PaperResultJSON {
  paper_metadata: PaperMetadata;
  questions: QuestionAnalysis[];
  analysis_summary: AnalysisSummary;
}

export interface ClassLesson {
  class_no: string;
  topic: string;
  lecture_brief: string;
  key_takeaways: string[];
}

export interface SyllabusAssessment {
  q_no: string;
  question: string;
  options: string[];
  correct_option_idx: number;
  explanation: string;
}

export interface SyllabusModule {
  unit_no: string;
  unit_title: string;
  summary_brief: string;
  classes: ClassLesson[];
  assessments: SyllabusAssessment[];
}

export interface SyllabusResultJSON {
  syllabus_metadata: {
    subject_name: string;
    degree_level: string;
    total_units: number;
  };
  modules: SyllabusModule[];
}


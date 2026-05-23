import React, { useState, useEffect } from "react";
import {
  Brain,
  LayoutDashboard,
  FileText,
  Filter,
  Download,
  AlertCircle,
  CheckCircle,
  Search,
  Sparkles,
  Printer,
  BookOpen,
  Award,
  Clock,
  ArrowUpRight,
  RefreshCw,
  Info,
  Layers,
  Copy,
  ChevronDown,
  ExternalLink,
  ClipboardList,
  AlertTriangle,
  Upload,
  MessageSquare,
  Send,
  Check,
  HelpCircle,
  Trophy,
  Trash2,
  Files,
  Plus
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

import { PaperResultJSON, QuestionAnalysis } from "./types";
import { SAMPLE_PAPERS } from "./data/samplePapers";

export default function App() {
  const [activeTab, setActiveTab2] = useState<"dashboard" | "questions" | "model-paper" | "assessment" | "notes" | "doubt-bot" | "report" | "syllabus">("dashboard");
  const [inputMode, setInputMode] = useState<"paper" | "syllabus">("paper");
  const [uploadedPapers, setUploadedPapers] = useState<Array<{ name: string; content: string; base64?: string; mimeType?: string }>>([]);
  const [paperText, setPaperText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [analysedResult, setAnalysedResult] = useState<PaperResultJSON | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [apiConfigured, setApiConfigured] = useState<boolean>(false);
  
  // Syllabus state variables
  const [syllabusText, setSyllabusText] = useState<string>("");
  const [loadingSyllabus, setLoadingSyllabus] = useState<boolean>(false);
  const [syllabusResult, setSyllabusResult] = useState<any | null>(null);
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number>(0);
  const [activeSyllabusTab, setActiveSyllabusTab] = useState<"classes" | "quizzes">("classes");
  const [syllabusQuizAnswers, setSyllabusQuizAnswers] = useState<{ [qIdx: string]: number }>({});
  const [syllabusQuizSubmitted, setSyllabusQuizSubmitted] = useState<boolean>(false);

  // Drag and Drop State
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Model Paper state
  const [modelPaper, setModelPaper] = useState<any | null>(null);
  const [generatingModelPaper, setGeneratingModelPaper] = useState<boolean>(false);
  const [expandedSolutions, setExpandedSolutions] = useState<{ [key: string]: boolean }>({});

  // Assessment Quiz state
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [generatingQuiz, setGeneratingQuiz] = useState<boolean>(false);
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<{ [qIdx: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Study Revision Notes state
  const [studyNotes, setStudyNotes] = useState<any[]>([]);
  const [generatingNotes, setGeneratingNotes] = useState<boolean>(false);

  // Doubt ChatBot state
  const [doubtMessages, setDoubtMessages] = useState<Array<{ role: "student" | "tutor"; content: string }>>([
    { role: "tutor", content: "Hi! I am PrepAI Tutor, your personalized academic coach. Ask any doubts about your question paper topics, definitions, formulas, or syllabus sections to get instant step-by-step guidance!" }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [sendingDoubt, setSendingDoubt] = useState<boolean>(false);

  // Student gamification and reward states
  const [studentXp, setStudentXp] = useState<number>(() => {
    const saved = localStorage.getItem("prepai_student_xp");
    return saved ? parseInt(saved, 10) : 180;
  });
  const [dailyStreak, setDailyStreak] = useState<number>(() => {
    const saved = localStorage.getItem("prepai_daily_streak");
    return saved ? parseInt(saved, 10) : 5;
  });
  const [completedMissions, setCompletedMissions] = useState<string[]>(() => {
    const saved = localStorage.getItem("prepai_completed_missions");
    return saved ? JSON.parse(saved) : ["upload_paper"];
  });
  const [xpToast, setXpToast] = useState<{ amount: number; reason: string } | null>(null);

  const gainXp = (amount: number, reason: string, missionKey?: string) => {
    setStudentXp(prev => {
      const nextXp = prev + amount;
      localStorage.setItem("prepai_student_xp", nextXp.toString());
      return nextXp;
    });
    setXpToast({ amount, reason });
    setTimeout(() => {
      setXpToast(null);
    }, 4500);

    if (missionKey) {
      setCompletedMissions(prev => {
        if (prev.includes(missionKey)) return prev;
        const next = [...prev, missionKey];
        localStorage.setItem("prepai_completed_missions", JSON.stringify(next));
        return next;
      });
    }
  };

  // Mascot interact quotes generator
  const getBuddyQuote = () => {
    const currentSubject = analysedResult?.paper_metadata?.subject || "Subject Course";
    
    switch (activeTab) {
      case "dashboard":
        return `🦉 "Look at those metrics, study master! In ${currentSubject}, ${analysedResult?.analysis_summary?.most_tested_topics?.[0] || 'core concepts'} is your highest priority topic. Let's master it together!"`;
      case "questions":
        return `🦉 "We parsed each sub-question's difficulty for you! Tap on any row to unlock detailed step-by-step guidance and Bloom's cognitive layers with PrepAI!"`;
      case "model-paper":
        return `🦉 "I dynamically synthesized original, high-fidelity model questions mirroring standard school boards and university rubrics! Try printing it for offline speed trials!"`;
      case "assessment":
        return `🦉 "Think your neurons are fully wired? Check out this custom interactive quiz to earn standard XP rewards and lock in memory formulas! Let's go!"`;
      case "notes":
        return `🦉 "Academic notes complete! I mapped the curriculum objectives of your core papers. High-yield points, schemas, and bullet revision lists are ready!"`;
      case "syllabus":
        return `🦉 "Syllabus mapping unlocked! We loaded curriculum modules, custom-tailored lectures and diagnostic tests sequentially. Zero details left behind!"`;
      case "doubt-bot":
        return `🦉 "I'm your 24/7 PrepAI personal tutor! Ask me to solve any questions, prove math formulas, or write code snippets. Type away!"`;
      default:
        return `🦉 "Great job keeping up the rhythm! Every question solved makes you 2% more confident for the finals!"`;
    }
  };

  // Study motivation companion triggers
  const getMotivationalTip = () => {
    const tips = [
      "Spacing is key: Review high-yield notes 15 minutes before bed! 🧠",
      "Recall over reading: Read a section, close the tab, and summarize it aloud! 🗣️",
      "Hydration and loops: Study for 25 minutes, stretch for 5! The Pomodoro method ⏳",
      "Doubt elimination: Never leave an incorrect quiz answer un-probed! Ask the Tutor Bot.",
      "Vaporize examiner traps: Pay close attention to Bloom's high-level 'Apply' and 'Analyze' tasks!"
    ];
    return tips[new Date().getMinutes() % tips.length];
  };

  // Helper calculation for student level
  const calcLevel = (xp: number) => {
    return Math.floor(xp / 100) + 1;
  };

  const getLevelTitle = (lvl: number) => {
    if (lvl <= 1) return "Freshman Apprentice 🎒";
    if (lvl === 2) return "Curriculum Miner 🔍";
    if (lvl === 3) return "Rigor Conqueror ⚡";
    if (lvl === 4) return "Exam Mastermind 🧙‍♂️";
    return "Academic Visionary 👑";
  };

  // Filtering and Searching states
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSection, setSelectedSection] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [selectedBloom, setSelectedBloom] = useState<string>("All");
  const [selectedQuestion, setSelectedQuestion] = useState<QuestionAnalysis | null>(null);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [copiedJson, setCopiedJson] = useState<boolean>(false);

  // Check if API key is configured on mount
  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch("/api/health");
        const data = await res.json();
        setApiConfigured(data.api_configured);
      } catch (err) {
        console.error("Health check error:", err);
        setApiConfigured(false);
      }
    }
    checkHealth();
    
    // Default load our pre-analyzed Science Paper to make the app interactive on startup!
    if (SAMPLE_PAPERS.length > 0) {
      setPaperText(SAMPLE_PAPERS[0].rawText);
      setAnalysedResult(SAMPLE_PAPERS[0].preAnalyzed);
      setUploadedPapers([
        { name: SAMPLE_PAPERS[0].name + ".txt", content: SAMPLE_PAPERS[0].rawText }
      ]);
    }

    // Fetch syllabus sample on mount
    async function fetchSyllabus() {
      try {
        const sRes = await fetch("/api/sample-syllabus");
        const sData = await sRes.json();
        setSyllabusResult(sData);
        setSyllabusText("Data Structures & Algorithms (CS-301) Syllabus:\n- Singly & Doubly Linked Lists\n- Stack/Queue expression parsing\n- Binary Trees and Traversals (In-Order, Pre-Order)");
      } catch (err) {
        console.error("Sample syllabus loading error", err);
      }
    }
    fetchSyllabus();
  }, []);

  // Analyze syllabus handler
  const handleAnalyzeSyllabus = async () => {
    if (!syllabusText.trim() || loadingSyllabus) return;
    setLoadingSyllabus(true);
    setSyllabusQuizAnswers({});
    setSyllabusQuizSubmitted(false);
    try {
      const res = await fetch("/api/analyze-syllabus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ syllabusText: syllabusText.trim() })
      });
      const data = await res.json();
      setSyllabusResult(data);
      setActiveSyllabusTab("classes");
      setActiveTab2("syllabus");
      gainXp(150, "Synced dynamic course modules and formulated customized academic lectures! 💡", "syllabus_sync");
    } catch (err) {
      console.error("Syllabus parse error", err);
    } finally {
      setLoadingSyllabus(false);
    }
  };

  const handleSelectSampleSyllabus = async (sampleType: "dsa" | "law" | "barch") => {
    setSyllabusQuizAnswers({});
    setSyllabusQuizSubmitted(false);
    
    if (sampleType === "dsa") {
      setSyllabusText("Data Structures & Algorithms (CS-301) Syllabus:\n- Singly & Doubly Linked Lists\n- Stack/Queue expression parsing\n- Binary Trees and Traversals (In-Order, Pre-Order)");
      try {
        const res = await fetch("/api/sample-syllabus");
        const data = await res.json();
        setSyllabusResult(data);
        setActiveTab2("syllabus");
      } catch (e) {
        console.error(e);
      }
    } else if (sampleType === "law") {
      setSyllabusText("LLB Constitutional Law I Syllabus:\n- Fundamental Rights (Article 12-35)\n- Directive Principles of State Policy\n- Federal Structure of Indian Constitution and Division of Powers");
      setLoadingSyllabus(true);
      try {
        const res = await fetch("/api/analyze-syllabus", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ syllabusText: "LLB Constitutional Law I Syllabus:\n- Fundamental Rights (Article 12-35)\n- Directive Principles of State Policy\n- Federal Structure of Indian Constitution and Division of Powers" })
        });
        const data = await res.json();
        setSyllabusResult(data);
        setActiveTab2("syllabus");
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingSyllabus(false);
      }
    } else if (sampleType === "barch") {
      setSyllabusText("B.Arch History of Architecture Syllabus:\n- Ancient Greek temple symmetries and columns (Doric, Ionic, Corinthian)\n- Roman vaults, domes, concrete breakthroughs, and the Pantheon architecture");
      setLoadingSyllabus(true);
      try {
        const res = await fetch("/api/analyze-syllabus", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ syllabusText: "B.Arch History of Architecture Syllabus:\n- Ancient Greek temple symmetries and columns (Doric, Ionic, Corinthian)\n- Roman vaults, domes, concrete breakthroughs, and the Pantheon architecture" })
        });
        const data = await res.json();
        setSyllabusResult(data);
        setActiveTab2("syllabus");
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingSyllabus(false);
      }
    }
  };

  // Fetch educational model paper
  const fetchModelPaper = async () => {
    if (!analysedResult) return;
    setGeneratingModelPaper(true);
    try {
      const res = await fetch("/api/generate-model-paper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paperContext: analysedResult })
      });
      const data = await res.json();
      setModelPaper(data);
      gainXp(120, "Synthesized dynamic examination worksheets mirroring authentic boards! 📜", "generate_model");
    } catch (err) {
      console.error("error fetching model paper", err);
    } finally {
      setGeneratingModelPaper(false);
    }
  };

  // Fetch interactive practice assessment test
  const fetchQuiz = async (force: boolean = false) => {
    if (!analysedResult) return;
    if (quizQuestions.length > 0 && !force) return;
    setGeneratingQuiz(true);
    try {
      const res = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topics: analysedResult.analysis_summary.most_tested_topics })
      });
      const data = await res.json();
      setQuizQuestions(data);
      setQuizAnswers({});
      setQuizSubmitted(false);
      setCurrentQuizIdx(0);
      gainXp(80, "Assembled interactive active recall test questions! ⚡", "generate_quiz");
    } catch (err) {
      console.error("error fetching quiz", err);
    } finally {
      setGeneratingQuiz(false);
    }
  };

  // Fetch structured revision notes
  const fetchNotes = async () => {
    if (!analysedResult) return;
    if (studyNotes.length > 0) return;
    setGeneratingNotes(true);
    try {
      const res = await fetch("/api/generate-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topics: analysedResult.analysis_summary.most_tested_topics })
      });
      const data = await res.json();
      setStudyNotes(data);
      gainXp(100, "Compiled concise study unit sheets and crucial equations list! 📚", "generate_notes");
    } catch (err) {
      console.error("error fetching study notes", err);
    } finally {
      setGeneratingNotes(false);
    }
  };

  // Chat message doubt clearing trigger
  const handleSendDoubt = async () => {
    if (!chatInput.trim() || sendingDoubt) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    
    const newMsgs = [...doubtMessages, { role: "student" as const, content: userMsg }];
    setDoubtMessages(newMsgs);
    setSendingDoubt(true);

    try {
      const endpointsMessages = newMsgs.map(m => ({
        role: m.role === "student" ? "user" : "assistant",
        content: m.content
      }));

      const res = await fetch("/api/study-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: endpointsMessages,
          paperContext: analysedResult
        })
      });
      const data = await res.json();
      setDoubtMessages([...newMsgs, { role: "tutor", content: data.text }]);
      gainXp(30, "Resolved an academic doubt with private PrepAI Coach! 💬", "bot_doubt");
    } catch (err) {
      console.error("error chatting with chatbot", err);
      setDoubtMessages([...newMsgs, { role: "tutor", content: "Sorry, I lost connection to the educational network. Please ask again!" }]);
    } finally {
      setSendingDoubt(false);
    }
  };

  // Auto-fetch related resource packages on Tab changes
  useEffect(() => {
    if (!analysedResult) return;
    if (activeTab === "model-paper" && !modelPaper) {
      fetchModelPaper();
    } else if (activeTab === "assessment" && quizQuestions.length === 0) {
      fetchQuiz();
    } else if (activeTab === "notes" && studyNotes.length === 0) {
      fetchNotes();
    }
  }, [activeTab, analysedResult]);

  // Clean custom study states whenever a brand new paper is loaded
  const clearStudyStates = () => {
    setModelPaper(null);
    setQuizQuestions([]);
    setStudyNotes([]);
    setDoubtMessages([
      { role: "tutor", content: "Hi! I am DoubtBuster, your CBSE/NCERT study partner. Double check your question paper outline and type any question or doubt here to get immediate step-by-step explanations!" }
    ]);
  };

  // Quick Select Sample Paper / Load multiple demo papers
  const handleSelectSample = (sampleId: string) => {
    const selected = SAMPLE_PAPERS.find(p => p.id === sampleId);
    if (selected) {
      setUploadedPapers([
        { name: selected.name + ".txt", content: selected.rawText }
      ]);
      setPaperText(selected.rawText);
      setAnalysedResult(selected.preAnalyzed);
      setErrorMsg(null);
      setSelectedQuestion(null);
      clearStudyStates();
    }
  };

  // Drag-and-drop file readers for multiple files
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFilesRead(files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFilesRead(files);
    }
  };

  const handleFilesRead = (files: FileList) => {
    const hasPdf = Array.from(files).some(f => f.name.toLowerCase().endsWith(".pdf"));
    const hasImage = Array.from(files).some(f => f.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(f.name));
    
    if (hasPdf || hasImage) {
      setLoading(true);
      setLoadingStep(hasPdf ? "Deconstructing PDF layout..." : "Optimizing image resolution for scanning...");
    }

    const promises = Array.from(files).map(file => {
      const isPdf = file.name.toLowerCase().endsWith(".pdf");
      const isImage = file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name);

      if (isPdf) {
        return new Promise<{ name: string; content: string; base64?: string; mimeType?: string }>(async (resolve) => {
          try {
            // Read PDF as base64 for multimodal scanning
            const base64Promise = new Promise<string>((resBase64) => {
              const r = new FileReader();
              r.onload = () => {
                const result = r.result as string;
                resBase64(result.split(",")[1] || "");
              };
              r.readAsDataURL(file);
            });

            // Also try to extract text digitally
            const arrayBuffer = await file.arrayBuffer();
            const pdfjsLib = (window as any).pdfjsLib;
            let fullText = "";
            if (pdfjsLib) {
              const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
              for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map((item: any) => item.str).join(" ");
                fullText += pageText + "\n";
              }
            } else {
              fullText = "[PDF.js library still loading. File is queued for multimodal visual scan]";
            }

            const base64Val = await base64Promise;
            resolve({
              name: file.name,
              content: fullText.trim() || "[Scanned PDF File - No digital text found. Gemini vision engine will scour the visual layout directly!]",
              base64: base64Val,
              mimeType: "application/pdf"
            });
          } catch (err: any) {
            console.error("PDF Parsing error:", err);
            try {
              const base64Val = await new Promise<string>((resBase64) => {
                const r = new FileReader();
                r.onload = () => {
                  const result = r.result as string;
                  resBase64(result.split(",")[1] || "");
                };
                r.readAsDataURL(file);
              });
              resolve({
                name: file.name,
                content: `[Digital extraction failed, but PDF binary is locked and ready for Gemini Vision Scanning: ${err.message || err}]`,
                base64: base64Val,
                mimeType: "application/pdf"
              });
            } catch (e) {
              resolve({
                name: file.name,
                content: `[Failed both text extraction and binary parsing: ${err.message || err}]`
              });
            }
          }
        });
      } else if (isImage) {
        return new Promise<{ name: string; content: string; base64?: string; mimeType?: string }>(resolve => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            const parts = result.split(",");
            const detectedMime = parts[0].match(/data:(.*?);/)?.[1] || file.type || "image/png";
            const base64 = parts[1] || "";
            resolve({
              name: file.name,
              content: `[Scanned Question Paper Image: ${file.name}. Visual layout containing graphics, diagrams, math vectors, or handwritten sheets will be scanned multimodally by PrepAI!]`,
              base64,
              mimeType: detectedMime
            });
          };
          reader.readAsDataURL(file);
        });
      } else {
        // Plain text files
        return new Promise<{ name: string; content: string; base64?: string; mimeType?: string }>(resolve => {
          const reader = new FileReader();
          reader.onload = (event) => {
            resolve({
              name: file.name,
              content: (event.target?.result as string) || ""
            });
          };
          reader.readAsText(file);
        });
      }
    });

    Promise.all(promises).then(newPapers => {
      setUploadedPapers(prev => {
        // Filter out matches by name to avoid exact duplicates
        const filteredPrev = prev.filter(p => !newPapers.some(np => np.name === p.name));
        const combined = [...filteredPrev, ...newPapers];
        // update paperText with concatenated version
        const combinedText = combined.map((p, idx) => `=== QUESTION PAPER ${idx + 1}: ${p.name} ===\n${p.content}`).join("\n\n");
        setPaperText(combinedText);
        return combined;
      });
      setErrorMsg(null);
      clearStudyStates();
      setLoading(false);
      setLoadingStep("");
    }).catch(err => {
      console.error(err);
      setLoading(false);
      setLoadingStep("");
    });
  };

  const handleDeleteUploadedPaper = (paperIndex: number) => {
    setUploadedPapers(prev => {
      const updated = prev.filter((_, idx) => idx !== paperIndex);
      const combinedText = updated.map((p, idx) => `=== QUESTION PAPER ${idx + 1}: ${p.name} ===\n${p.content}`).join("\n\n");
      setPaperText(combinedText);
      return updated;
    });
  };

  const handleClearAllPapers = () => {
    setUploadedPapers([]);
    setPaperText("");
  };

  // Perform Gemini AI Analysis on all uploaded question papers altogether
  const handleAnalyzePaper = async () => {
    const activeText = paperText.trim();

    if (!activeText) {
      setErrorMsg("Please upload at least one question paper or paste questions into the editor below to analyze altogether.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSelectedQuestion(null);

    // Dynamic logging effects for full-stack feedback
    const steps = [
      "Securing Secure Session...",
      "Parsing Multiple Question Papers...",
      "Merging Exam Structures & Sections...",
      "Identifying Question Sub-parts & Mark Scales...",
      "Mapping All Syllabus Topics...",
      "Scoring Cognitive Dimensions (Bloom's Taxonomy)...",
      "Drafting Integrated Diagnostic Advice...",
      "Formatting Unified Dashboard Metrics..."
    ];

    let currentStep = 0;
    setLoadingStep(steps[currentStep]);
    const interval = setInterval(() => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        setLoadingStep(steps[currentStep]);
      }
    }, 1500);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          paperText: activeText,
          files: uploadedPapers
            .filter(p => p.base64 && p.mimeType)
            .map(p => ({
              name: p.name,
              base64: p.base64,
              mimeType: p.mimeType
            }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // If forbidden or missing credentials, provide friendly diagnostic UI
        if (response.status === 403) {
          setErrorMsg(data.error || "Missing API Secret. Using high-quality offline data fallback.");
          if (data.fallbackData) {
            setAnalysedResult(data.fallbackData);
            clearStudyStates();
            gainXp(150, "Ingested academic paper successfully using diagnostic mode fallback! 📊", "upload_paper");
          }
        } else {
          throw new Error(data.error || data.details || "Failed to analyze paper.");
        }
      } else {
        setAnalysedResult(data);
        setErrorMsg(null);
        clearStudyStates();
        gainXp(150, "Multimodal scan complete! Extracted formulas, diagrams, and structures successfully! 🔬", "upload_paper");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "A secure connection timeout occurred during analysis.");
    } finally {
      clearInterval(interval);
      setLoading(false);
      setLoadingStep("");
    }
  };

  // Helpers for formatting metrics
  const copyToClipboard = (text: string, isJson: boolean = false) => {
    navigator.clipboard.writeText(text);
    if (isJson) {
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } else {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    }
  };

  const printWorksheet = () => {
    window.print();
  };

  // Process data for charts
  const getDifficultyChartData = () => {
    if (!analysedResult) return [];
    const split = analysedResult.analysis_summary.difficulty_split;
    return [
      { name: "Easy", value: split.Easy || 0, color: "#10B981" },
      { name: "Medium", value: split.Medium || 0, color: "#F59E0B" },
      { name: "Hard", value: split.Hard || 0, color: "#EF4444" }
    ].filter(item => item.value > 0);
  };

  const getMarksChartData = () => {
    if (!analysedResult) return [];
    const dist = analysedResult.analysis_summary.marks_distribution;
    return Object.entries(dist).map(([key, value]) => {
      const label = key.replace("_mark", " Mark").replace("mark", " Mark");
      return {
        name: label,
        Questions: value
      };
    });
  };

  const getBloomsChartData = () => {
    if (!analysedResult) return [];
    const dist = analysedResult.analysis_summary.blooms_distribution;
    return Object.entries(dist).map(([key, value]) => ({
      subject: key,
      value: value as number,
      fullMark: Math.max(...(Object.values(dist) as number[])) + 1
    }));
  };

  const totalQuestionsList = analysedResult?.questions || [];

  // Get unique filters
  const sections = ["All", ...Array.from(new Set(totalQuestionsList.map(q => q.section)))];
  const difficulties = ["All", "Easy", "Medium", "Hard"];
  const bloomsLevels = ["All", ...Array.from(new Set(totalQuestionsList.map(q => q.blooms_level)))];

  // Filtered Questions list
  const filteredQuestions = totalQuestionsList.filter(q => {
    const matchesSearch =
      q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.q_no.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesSection = selectedSection === "All" || q.section === selectedSection;
    const matchesDifficulty = selectedDifficulty === "All" || q.difficulty === selectedDifficulty;
    const matchesBloom = selectedBloom === "All" || q.blooms_level === selectedBloom;

    return matchesSearch && matchesSection && matchesDifficulty && matchesBloom;
  });

  // Dynamic advice points based on exam composition
  const getCoachingRemediationAdvice = () => {
    if (!analysedResult) return [];
    const metadata = analysedResult.paper_metadata;
    const summary = analysedResult.analysis_summary;
    const qList = analysedResult.questions;

    const adviceList = [];

    // Analyze topics vs marks
    const highTested = summary.most_tested_topics;
    adviceList.push({
      type: "highlight",
      title: "Primary Academic Priority",
      desc: `Focus remedial classrooms heavily on "${highTested[0] || 'Core Chapters'}" and "${highTested[1] || 'Secondary Units'}". These chapters comprise the significant high-weigthage components of this paper.`
    });

    // Check difficulty ratio
    const easyCount = summary.difficulty_split.Easy || 0;
    const mediumCount = summary.difficulty_split.Medium || 0;
    const hardCount = summary.difficulty_split.Hard || 0;
    const total = easyCount + mediumCount + hardCount;
    const hardRatio = (hardCount / (total || 1)) * 100;

    if (hardRatio > 30) {
      adviceList.push({
        type: "warn",
        title: "Rigorous Analytical Threshold",
        desc: `With ${hardCount} high-cognitive questions (${hardRatio.toFixed(0)}% of the paper), average scoring students will struggle with pacing. Implement targeted numerical drills and mock exams to foster test stamina.`
      });
    } else {
      adviceList.push({
        type: "success",
        title: "Balanced Syllabus Architecture",
        desc: "This paper maintains a standard bell-curve distribution. Students scoring heavily in Section A/B can be safely pushed into Advanced critical modeling practices."
      });
    }

    // Bloom's levels analysis
    const applyCount = summary.blooms_distribution?.Apply || 0;
    const analyzeCount = summary.blooms_distribution?.Analyze || 0;
    const createCount = summary.blooms_distribution?.Create || 0;
    const heavyApplication = applyCount + analyzeCount + createCount;

    if (heavyApplication > total / 2) {
      adviceList.push({
        type: "strategy",
        title: "Application-Centric Remediation",
        desc: "Over 50% of the questions require Application and Analysis (numericals, chemical derivations, or scenario proof modeling). Reduce rote learning assignments and double the frequency of active diagnostic workbook testing."
      });
    } else {
      adviceList.push({
        type: "strategy",
        title: "Conceptual Accuracy Focus",
        desc: "A significant portion of the paper focuses on fact memory and comprehension. Ensure complete coverage of standard definitions, NCERT direct exercises, and label identification flowcharts."
      });
    }

    return adviceList;
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] text-slate-800 flex flex-col font-sans selection:bg-indigo-100 print:bg-white print:text-black">
      
      {/* Dynamic ambient soft color backdrops for student inspiration */}
      <div className="absolute top-[120px] left-10 w-[450px] h-[450px] bg-violet-400/5 rounded-full blur-3xl pointer-events-none -z-10 animate-study-pulse"></div>
      <div className="absolute bottom-[200px] right-20 w-[500px] h-[500px] bg-cyan-400/5 rounded-full blur-3xl pointer-events-none -z-10 animate-study-pulse"></div>
      
      {/* Upper Navigation & Branding Header */}
      <header className="bg-white border-b border-slate-200/80 shadow-xs sticky top-0 z-40 print:hidden">
        <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-400"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-violet-650 via-indigo-600 to-cyan-500 text-white p-2.5 rounded-xl flex items-center justify-center shadow-md shadow-indigo-100">
              <Brain className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                PrepAI
                <span className="text-xs font-normal text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                  Global Curriculum Solver
                </span>
              </span>
              <p className="text-xs text-slate-500">AI Exam Analyzer & Lecture Mapper (CBSE, B.Tech, LLB, B.Arch, MBAs, and more)</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* API Status Badge */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-slate-100 rounded-lg px-3 py-1.5 border border-slate-200/60 text-xs text-slate-600">
              <span className={`h-2 w-2 rounded-full ${apiConfigured ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              <span>{apiConfigured ? 'Gemini Live Extractor Active' : 'Offline Demo Mode'}</span>
            </div>

            {/* Quick action: Print */}
            {analysedResult && (
              <button
                onClick={printWorksheet}
                className="inline-flex items-center space-x-1.5 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Worksheet</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col space-y-6">
        
        {/* Section: Text Ingestion & Sample Quick Selection - Hidden on Print */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden p-6 print:hidden">
          
          {/* Dual Input Mode Toggle Switch */}
          <div className="flex items-center space-x-1 border-b border-slate-200 mb-6">
            <button
              onClick={() => setInputMode("paper")}
              className={`pb-3 px-5 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 leading-none ${
                inputMode === "paper"
                  ? "border-indigo-600 text-indigo-700 font-extrabold"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Examine Exam Question Paper
            </button>
            <button
              onClick={() => setInputMode("syllabus")}
              className={`pb-3 px-5 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 leading-none ${
                inputMode === "syllabus"
                  ? "border-indigo-600 text-indigo-700 font-extrabold"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Map Course Syllabus ({syllabusResult ? "Syllabus Active" : "Provide Syllabus"})
            </button>
          </div>

          {inputMode === "paper" ? (
            <div>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-md font-semibold text-slate-900 flex items-center gap-2">
                    <Files className="h-4.5 w-4.5 text-indigo-600" />
                    Upload Question Papers
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    Upload one or more question papers (as .pdf, .txt, .json or text paper formats) to combine and analyze them altogether via Gemini.
                  </p>
                </div>

                {/* Quick Sample Selector */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-500 font-bold whitespace-nowrap">Load Demo Paper:</span>
                  <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                    {SAMPLE_PAPERS.map(paper => {
                      const isAdded = uploadedPapers.some(p => p.name === paper.name + ".txt");
                      return (
                        <button
                          key={paper.id}
                          type="button"
                          onClick={() => handleSelectSample(paper.id)}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                            isAdded
                              ? 'bg-indigo-50 text-indigo-700 font-bold'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {isAdded && <Check className="h-3 w-3" />}
                          {paper.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Column: File uploader and file manager state */}
                <div className="lg:col-span-5 flex flex-col space-y-4">
                  
                  {/* Drag and Drop Container: Occupies top flow of left column */}
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer ${
                      isDragging 
                        ? "border-indigo-500 bg-indigo-50/50 scale-[0.99]" 
                        : "border-slate-200 hover:border-slate-300 bg-slate-50/20"
                    }`}
                    onClick={() => document.getElementById("multi-paper-file-input")?.click()}
                  >
                    <input 
                      id="multi-paper-file-input"
                      type="file" 
                      multiple
                      accept=".txt,.json,.csv,.md,.pdf,.png,.jpg,.jpeg,.webp" 
                      className="hidden" 
                      onChange={handleFileInputChange} 
                    />
                    <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-3xs mb-2 text-indigo-600">
                      <Upload className="h-5 w-5 text-indigo-600 animate-bounce" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      Drag & Drop Question Papers or Photos
                    </span>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold leading-normal">
                      Supports Maths PDFs, scanned paper photos (PNG, JPG, WEBP), TXT, JSON, or MD. Click to browse.
                    </p>
                    
                    {isDragging && (
                      <span className="text-[10px] text-indigo-600 font-extrabold animate-pulse mt-2 bg-indigo-50 px-2 py-0.5 rounded">
                        Drop them now!
                      </span>
                    )}
                  </div>

                  {/* Uploaded Files Manager Panel */}
                  <div className="flex-1 flex flex-col justify-between border border-slate-200 rounded-xl p-4 bg-white shadow-3xs">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          Uploaded Files ({uploadedPapers.length})
                        </span>
                        {uploadedPapers.length > 0 && (
                          <button
                            type="button"
                            onClick={handleClearAllPapers}
                            className="text-[10px] font-extrabold text-rose-600 hover:text-rose-700 cursor-pointer"
                          >
                            Remove All
                          </button>
                        )}
                      </div>

                      {uploadedPapers.length === 0 ? (
                        <div className="py-6 text-center flex flex-col items-center justify-center">
                          <Files className="h-7 w-7 text-slate-300 stroke-1" />
                          <p className="text-[11px] text-slate-400 mt-1 font-bold">No question papers uploaded yet.</p>
                          <p className="text-[10px] text-slate-400 font-medium">Use drag-and-drop or select a demo above.</p>
                        </div>
                      ) : (
                        <div className="max-h-[148px] overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                          {uploadedPapers.map((paper, idx) => {
                            const isPdf = paper.name.toLowerCase().endsWith(".pdf");
                            const isEmptyText = !paper.content || paper.content.includes("[No text content") || paper.content.includes("[Error:") || paper.content.trim().length < 150;
                            return (
                              <div 
                                key={paper.name + idx}
                                className={`flex items-center justify-between p-2 hover:bg-slate-50 border rounded-xl group transition-all ${
                                  isEmptyText && isPdf 
                                    ? "bg-amber-50/40 border-amber-200" 
                                    : "bg-slate-50/50 border-slate-200/50"
                                }`}
                              >
                                <div className="flex items-center space-x-2 min-w-0">
                                  <div className={`p-1 bg-white rounded-lg border text-slate-500 shrink-0 shadow-3xs ${
                                    isEmptyText && isPdf ? "border-amber-200 animate-pulse" : "border-slate-200"
                                  }`}>
                                    <FileText className={`h-3.5 w-3.5 ${isEmptyText && isPdf ? "text-amber-600" : "text-indigo-600"}`} />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-bold text-slate-800 truncate leading-tight">
                                      {paper.name}
                                    </p>
                                    {isEmptyText && isPdf ? (
                                      <p className="text-[9px] text-amber-600 font-bold leading-none mt-0.5">
                                        ⚠️ Sparse / Scanned document
                                      </p>
                                    ) : (
                                      <p className="text-[9px] text-slate-400 font-extrabold leading-none mt-1 font-mono">
                                        {(paper.content?.length || 0).toLocaleString()} chars
                                      </p>
                                    )}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteUploadedPaper(idx)}
                                  className="p-1 text-slate-450 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer opacity-100 md:opacity-0 group-hover:opacity-100 focus:opacity-100"
                                  title="Delete file"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {uploadedPapers.length > 0 && (
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-450 font-semibold mt-2">
                        <span>
                          Total: <strong>{uploadedPapers.reduce((acc, p) => acc + (p.content?.length || 0), 0).toLocaleString()} chars</strong>
                        </span>
                        <span className="text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-150/40">
                          MASTER MULTI-FILE SET
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: High-fidelity Combined Text Editor */}
                <div className="lg:col-span-7 flex flex-col border border-slate-200 rounded-xl bg-slate-50 overflow-hidden shadow-3xs">
                  <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shrink-0">
                    <div className="flex items-center space-x-2">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                      </span>
                      <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-700">Question Paper Ingestion Console</h4>
                        <p className="text-[10px] text-slate-400 font-semibold">The exact text compiled and studied via Gemini AI</p>
                      </div>
                    </div>
                    {paperText.trim() && (
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-mono text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md font-bold">
                          {paperText.length.toLocaleString()} chars
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setPaperText("");
                            setUploadedPapers([]);
                          }}
                          className="text-[10px] font-extrabold text-slate-500 hover:text-rose-600 transition-colors"
                        >
                          Clear Text Console
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    {/* Multimodal scanning information notice */}
                    {uploadedPapers.some(p => p.base64 && p.mimeType) && (
                      <div className="mb-3.5 p-3.5 bg-indigo-50/95 border border-indigo-200/60 rounded-xl text-[11px] text-indigo-900 leading-relaxed font-semibold shadow-2xs">
                        <div className="flex items-start gap-2.5">
                          <Info className="h-4.5 w-4.5 text-indigo-600 shrink-0 mt-0.5 animate-pulse" />
                          <div>
                            <span className="font-extrabold text-indigo-950 block mb-0.5">✨ Advanced Multimodal Vision Active</span>
                            You have uploaded visual files ({uploadedPapers.filter(p => p.base64).map(p => p.name).join(", ")}). 
                            PrepAI will send both any selectable text AND the direct visual layout (including diagrams, circuits, drawings, math symbols, formulas, and custom fonts) to Gemini's vision pipelines for exact deep analysis.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Rich, beautiful terminal textarea */}
                    <div className="relative flex-1 flex flex-col group min-h-[190px]">
                      <textarea
                        className="w-full flex-1 min-h-[180px] bg-slate-900 text-slate-100 font-mono text-xs px-4 py-3.5 rounded-xl border border-slate-800 placeholder:text-slate-600 leading-relaxed focus:outline-hidden focus:ring-1 focus:ring-indigo-500 select-text"
                        placeholder={`Paste or refine questions directly inside this console. You can write, edit, and organize exam papers manually!

For example:
General Instructions:
1. Max Marks: 80, Duration: 3 Hours
2. Answer all questions.

Q1. Solve for x: 2x^2 + 5x - 3 = 0.
Q2. Prove that the angle in a semicircle is a right angle...`}
                        value={paperText}
                        onChange={(e) => setPaperText(e.target.value)}
                      />
                      <div className="absolute right-3.5 bottom-3.5 pointer-events-none text-[9px] text-slate-500 bg-slate-850 px-1.5 py-0.5 rounded border border-slate-700/60 font-mono text-right">
                        Direct Ingest Text Terminal
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-150">
                <div className="flex items-center space-x-2 text-xs text-slate-500">
                  <Info className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span>
                    Assembles all question structures, chapters, Bloom's cognitive taxonomy, and outputs dashboard metrics.
                  </span>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <button
                    onClick={handleAnalyzePaper}
                    disabled={loading || !paperText.trim()}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer shadow-xs hover:shadow-xs transition-all tracking-wide disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        <span>{loadingStep || "Analyzing Combined Papers..."}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-white" />
                        <span>Analyze Question Papers Altogether</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-md font-semibold text-slate-900 flex items-center gap-2">
                    <BookOpen className="h-4.5 w-4.5 text-indigo-600" />
                    2. Input Academic Syllabus
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    Provide syllabus guidelines for any university or school course (e.g. B.Tech Engineering, Law, Architecture, MBBS, school) to construct classes, takeaways, and quiz sheets.
                  </p>
                </div>

                {/* Syllabus Quick Sample Selector */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-500 font-bold whitespace-nowrap">Syllabus Template Demos:</span>
                  <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                    <button
                      type="button"
                      onClick={() => handleSelectSampleSyllabus("dsa")}
                      className="px-2.5 py-1 rounded-md text-[10px] font-extrabold transition-all cursor-pointer text-slate-600 hover:text-slate-950"
                    >
                      B.Tech DSA
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectSampleSyllabus("law")}
                      className="px-2.5 py-1 rounded-md text-[10px] font-extrabold transition-all cursor-pointer text-slate-600 hover:text-slate-950"
                    >
                      LLB Law
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectSampleSyllabus("barch")}
                      className="px-2.5 py-1 rounded-md text-[10px] font-extrabold transition-all cursor-pointer text-slate-600 hover:text-slate-950"
                    >
                      B.Arch History
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative rounded-xl border border-slate-200">
                <textarea
                  className="w-full h-44 bg-transparent p-4 pb-12 text-xs font-mono text-slate-700 leading-relaxed transition-all placeholder:text-slate-400 focus:outline-hidden"
                  placeholder={`Paste course study syllabus rules, topics, or chapters here, for example:
B.Tech CS-301 Data Structures and Algorithms
Module 1: Dynamic Allocation, Singly and Doubly Linked Lists
Module 2: Stacks and Queues with prefix expression evaluation
Module 3: BST, Tree traversals and balancing rotations`}
                  value={syllabusText}
                  onChange={(e) => setSyllabusText(e.target.value)}
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <div className="flex items-center space-x-2 text-xs text-slate-500">
                  <Info className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span>
                    Formulates dynamic lectures, notes, mastery guidelines, and unit evaluations synchronously.
                  </span>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <button
                    onClick={() => setSyllabusText("")}
                    disabled={loadingSyllabus}
                    className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    Clear Syllabus
                  </button>
                  <button
                    onClick={handleAnalyzeSyllabus}
                    disabled={loadingSyllabus || !syllabusText.trim()}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer shadow-sm hover:shadow-xs transition-all tracking-wide disabled:cursor-not-allowed"
                  >
                    {loadingSyllabus ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        <span>Formulating Syllabus Lectures...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Formulate Course & Lectures</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Global Error Notice */}
        {errorMsg && (
          <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-4 flex items-start space-x-3 text-amber-900 shadow-2xs print:hidden">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <span className="font-semibold block text-amber-950">Diagnostic API Status</span>
              <p className="mt-0.5 text-amber-800 leading-relaxed">{errorMsg}</p>
              {!apiConfigured && (
                <div className="mt-2.5 flex items-center space-x-2">
                  <span className="bg-amber-100 border border-amber-200 text-amber-900 px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider">
                    Testing on Static Analysis
                  </span>
                  <span className="text-amber-700">Explore pre-loaded datasets using loaded sample selectors.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analysis Dashboard Outcomes */}
        {(analysedResult || syllabusResult) ? (
          <div className="space-y-6">
            
            {/* Paper Header / Identity Spotlight Card */}
            <div className="bg-white border border-indigo-100 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 h-36 w-36 bg-indigo-50/40 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-indigo-50 text-indigo-700 p-3.5 rounded-2xl border border-indigo-100 select-none">
                  <span className="font-mono text-[9px] text-indigo-500 uppercase font-extrabold tracking-wider block">
                    {analysedResult ? "EXAM BLUEPRINT" : "SYLLABUS PLAN"}
                  </span>
                  <h3 className="font-bold text-md -mt-0.5 tracking-tight">
                    {analysedResult ? analysedResult.paper_metadata.class : (syllabusResult?.syllabus_metadata?.degree_level || "Any Subject")}
                  </h3>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-black tracking-tight text-slate-900">
                      {analysedResult 
                        ? `${analysedResult.paper_metadata.subject} Question Paper` 
                        : `${syllabusResult?.syllabus_metadata?.subject_name || "Syllabus Map Course"}`
                      }
                    </h1>
                    {(analysedResult?.paper_metadata?.year || syllabusResult?.academic_year) && (
                      <span className="bg-slate-100 border border-slate-200 text-slate-700 rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                        {analysedResult ? analysedResult.paper_metadata.year : (syllabusResult?.academic_year || "Current")}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs text-slate-500">
                    {analysedResult ? (
                      <>
                        <span className="flex items-center space-x-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          <span>Duration: <strong>{analysedResult.paper_metadata.duration_mins} Mins</strong></span>
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-200"></span>
                        <span className="flex items-center space-x-1.5">
                          <Award className="h-3.5 w-3.5 text-slate-400" />
                          <span>Total Syllabus Marks: <strong>{analysedResult.paper_metadata.total_marks} Marks</strong></span>
                        </span>
                        {analysedResult.paper_metadata.set_code && (
                          <>
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-200"></span>
                            <span>Set Code: <strong className="font-mono text-indigo-600 bg-indigo-50 px-1.5 py-0.5 border border-indigo-100 rounded">{analysedResult.paper_metadata.set_code}</strong></span>
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="flex items-center space-x-1.5">
                          <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                          <span>Modules Formulation: <strong>{syllabusResult?.modules?.length || 0} Dynamic Units</strong></span>
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-200"></span>
                        <span className="flex items-center space-x-1.5">
                          <Brain className="h-3.5 w-3.5 text-slate-400" />
                          <span>Classes & Diagnostic assessments compiled</span>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Student Gamification HUD - Hidden on Print */}
              <div className="bg-gradient-to-r from-violet-600 via-indigo-650 to-indigo-800 rounded-2xl p-6 text-white shadow-md border border-indigo-200/10 relative overflow-hidden print:hidden">
                <div className="absolute top-0 right-0 h-40 w-40 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl pointer-events-none"></div>
                <div className="absolute -bottom-10 -left-10 h-32 w-32 bg-indigo-400/10 rounded-full blur-xl pointer-events-none"></div>
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left side: AI Study Companion Mascot Buddy */}
                  <div className="lg:col-span-5 flex items-start space-x-4 bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/10 transition-all">
                    <div className="h-16 w-16 bg-white/15 text-white rounded-2xl flex items-center justify-center text-4xl shadow-sm border border-white/20 relative shrink-0 select-none animate-bounce">
                      🦉
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider">Brainor AI Companion</span>
                        <span className="text-[9px] bg-indigo-500/30 text-indigo-300 font-extrabold px-1.5 py-0.5 rounded border border-indigo-400/20 leading-none">Online Partner</span>
                      </div>
                      <p className="text-xs leading-relaxed font-semibold text-slate-100 italic transition-all duration-300">
                        {getBuddyQuote()}
                      </p>
                      <div className="text-[10px] text-indigo-300 font-bold flex items-center gap-1.5 select-none pt-0.5 border-t border-white/5 truncate">
                        <span>💡 Tip Tracker:</span>
                        <span className="text-slate-200 truncate font-semibold">{getMotivationalTip()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Student Progress Level Meter & XP Track */}
                  <div className="lg:col-span-4 space-y-3 px-1 lg:px-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-indigo-200 uppercase font-black tracking-wider">Academic Milestone Progress</div>
                        <h4 className="font-extrabold text-white text-xs tracking-tight truncate mt-0.5">
                          {getLevelTitle(calcLevel(studentXp))}
                        </h4>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] text-indigo-200 font-black uppercase tracking-wider leading-none">Student Level</div>
                        <span className="text-md font-black text-white block mt-0.5">Lvl {calcLevel(studentXp)}</span>
                      </div>
                    </div>

                    {/* Dynamic Progress Bar */}
                    {(() => {
                      const level = calcLevel(studentXp);
                      const currentLevelBaseXp = (level - 1) * 100;
                      const xpInCurrentLevel = studentXp - currentLevelBaseXp;
                      const percent = Math.min(Math.max(xpInCurrentLevel, 0), 100);
                      return (
                        <div className="space-y-1">
                          <div className="h-2.5 w-full bg-indigo-950/45 rounded-full p-0.5 overflow-hidden border border-white/10">
                            <div 
                              className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full transition-all duration-500 relative"
                              style={{ width: `${percent}%` }}
                            >
                              <span className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></span>
                            </div>
                          </div>
                          <div className="flex justify-between text-[9px] font-bold text-indigo-200 leading-none">
                            <span>{xpInCurrentLevel} / 100 XP gained</span>
                            <span>Next Level in {100 - xpInCurrentLevel} XP</span>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="flex items-center justify-between pt-1 border-t border-white/5">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm">🔥</span>
                        <span className="text-[11px] font-bold text-amber-300">{dailyStreak}-Day Study Streak!</span>
                      </div>
                      <button 
                        onClick={() => {
                          gainXp(15, "Engaged with Brainor Companion! 👋");
                          alert("🦉 Brainor has high-fived you! \"Consistency outperforms intelligence. Keep that study flame burning hot, future master!\" ✨");
                        }}
                        className="bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/25 text-white px-2.5 py-1 rounded-lg text-[9px] font-extrabold cursor-pointer transition-all uppercase tracking-wider"
                      >
                        🤝 Interact
                      </button>
                    </div>
                  </div>

                  {/* Right: Interactive Student Daily Missions checklist */}
                  <div className="lg:col-span-3 bg-indigo-950/30 p-4 rounded-xl border border-indigo-400/10 space-y-2.5 min-w-0">
                    <div className="flex justify-between items-center border-b border-white/5 pb-1">
                      <span className="text-[9px] font-black text-indigo-200 uppercase tracking-wider">Today's Study Quests</span>
                      <span className="text-[8px] bg-emerald-500/20 text-emerald-400 font-extrabold px-1 rounded border border-emerald-400/20 leading-none py-0.5">Active</span>
                    </div>

                    <div className="space-y-1.5 min-w-0">
                      {/* Mission 1 */}
                      <div className="flex items-center justify-between text-xs min-w-0 gap-1">
                        <span className="flex items-center space-x-1.5 truncate min-w-0">
                          {completedMissions.includes("upload_paper") ? (
                            <span className="text-emerald-400 font-bold">✓</span>
                          ) : (
                            <span className="text-indigo-400 font-medium font-mono text-[10px]">○</span>
                          )}
                          <span className={`truncate text-[11px] ${completedMissions.includes("upload_paper") ? "line-through text-indigo-300/60" : "text-indigo-100 font-medium"}`}>
                            Upload Question Paper
                          </span>
                        </span>
                        <span className="text-[9px] font-bold text-indigo-200 shrink-0 select-none font-mono">
                          +150XP
                        </span>
                      </div>

                      {/* Mission 2 */}
                      <div className="flex items-center justify-between text-xs min-w-0 gap-1">
                        <span className="flex items-center space-x-1.5 truncate min-w-0">
                          {completedMissions.includes("view_question_detail") ? (
                            <span className="text-emerald-400 font-bold">✓</span>
                          ) : (
                            <span className="text-indigo-400 font-medium font-mono text-[10px]">○</span>
                          )}
                          <span className={`truncate text-[11px] ${completedMissions.includes("view_question_detail") ? "line-through text-indigo-300/60" : "text-indigo-100 font-medium"}`}>
                            Inspect cognitive taxonomy
                          </span>
                        </span>
                        <span className="text-[9px] font-bold text-indigo-200 shrink-0 select-none font-mono">
                          +15XP
                        </span>
                      </div>

                      {/* Mission 3 */}
                      <div className="flex items-center justify-between text-xs min-w-0 gap-1">
                        <span className="flex items-center space-x-1.5 truncate min-w-0">
                          {completedMissions.includes("solve_quiz") ? (
                            <span className="text-emerald-400 font-bold">✓</span>
                          ) : (
                            <span className="text-indigo-400 font-medium font-mono text-[10px]">○</span>
                          )}
                          <span className={`truncate text-[11px] ${completedMissions.includes("solve_quiz") ? "line-through text-indigo-300/60" : "text-indigo-100 font-medium"}`}>
                            Submit Quiz assessment
                          </span>
                        </span>
                        <span className="text-[9px] font-bold text-indigo-200 shrink-0 select-none font-mono">
                          +100XP
                        </span>
                      </div>

                      {/* Mission 4 */}
                      <div className="flex items-center justify-between text-xs min-w-0 gap-1">
                        <span className="flex items-center space-x-1.5 truncate min-w-0">
                          {completedMissions.includes("bot_doubt") ? (
                            <span className="text-emerald-400 font-bold">✓</span>
                          ) : (
                            <span className="text-indigo-400 font-medium font-mono text-[10px]">○</span>
                          )}
                          <span className={`truncate text-[11px] ${completedMissions.includes("bot_doubt") ? "line-through text-indigo-300/60" : "text-indigo-100 font-medium"}`}>
                            Ask Coach any subject doubt
                          </span>
                        </span>
                        <span className="text-[9px] font-bold text-indigo-200 shrink-0 select-none font-mono">
                          +30XP
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* In-app Navigation tabs - Hidden on Print */}
              <div className="flex items-center bg-slate-100 p-1.5 rounded-xl border border-slate-200 print:hidden self-start md:self-auto overflow-x-auto w-full md:w-auto">
                {analysedResult && (
                  <>
                    <button
                      onClick={() => setActiveTab2("dashboard")}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                        activeTab === "dashboard"
                          ? "bg-white text-indigo-700 shadow-xs"
                          : "text-slate-600 hover:text-indigo-600"
                      }`}
                    >
                      <LayoutDashboard className="h-3.5 w-3.5" />
                      <span>Interactive Dashboard</span>
                    </button>
                    <button
                      onClick={() => setActiveTab2("questions")}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                        activeTab === "questions"
                          ? "bg-white text-indigo-700 shadow-xs"
                          : "text-slate-600 hover:text-indigo-600"
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Question Breakdown ({analysedResult.questions.length})</span>
                    </button>
                    <button
                      onClick={() => setActiveTab2("model-paper")}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                        activeTab === "model-paper"
                          ? "bg-white text-indigo-700 shadow-xs"
                          : "text-slate-600 hover:text-indigo-600"
                      }`}
                    >
                      <ClipboardList className="h-3.5 w-3.5 text-indigo-500" />
                      <span>Model Exam Paper</span>
                    </button>
                    <button
                      onClick={() => setActiveTab2("assessment")}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                        activeTab === "assessment"
                          ? "bg-white text-indigo-700 shadow-xs"
                          : "text-slate-600 hover:text-indigo-600"
                      }`}
                    >
                      <Trophy className="h-3.5 w-3.5 text-indigo-500" />
                      <span>Assessment Quiz</span>
                    </button>
                    <button
                      onClick={() => setActiveTab2("notes")}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                        activeTab === "notes"
                          ? "bg-white text-indigo-700 shadow-xs"
                          : "text-slate-600 hover:text-indigo-600"
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                      <span>Study Notes</span>
                    </button>
                    <button
                      onClick={() => setActiveTab2("report")}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                        activeTab === "report"
                          ? "bg-white text-indigo-700 shadow-xs"
                          : "text-slate-600 hover:text-indigo-600"
                      }`}
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Printable Worksheet</span>
                    </button>
                  </>
                )}
                {syllabusResult && (
                  <button
                    onClick={() => {
                      setActiveTab2("syllabus");
                      setActiveSyllabusTab("classes");
                    }}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                      activeTab === "syllabus"
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                        : "bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100"
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Syllabus Classes & Tests 💡</span>
                  </button>
                )}
                {analysedResult && (
                  <button
                    onClick={() => setActiveTab2("doubt-bot")}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                      activeTab === "doubt-bot"
                        ? "bg-white text-indigo-700 shadow-xs"
                        : "text-slate-600 hover:text-indigo-600"
                    }`}
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Doubt Bot Chat</span>
                  </button>
                )}
              </div>
            </div>

            {/* TAB CONTENT: 1. DASHBOARD */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 print:block">
                
                {/* Visual Statistics Asymmetrical Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  
                  {/* Item 1: Paper Metadata Bento Box */}
                  <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
                    <div>
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Paper Metadata</h3>
                      <div>
                        <div className="text-3xl font-black text-slate-800 tracking-tight leading-tight">{analysedResult.paper_metadata.subject}</div>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-800 rounded-lg text-xs font-bold">{analysedResult.paper_metadata.class}</span>
                          {analysedResult.paper_metadata.set_code && (
                            <span className="px-2.5 py-1 bg-indigo-100/60 text-indigo-700 border border-indigo-200/50 rounded-lg text-xs font-bold">Set {analysedResult.paper_metadata.set_code}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between border-t border-slate-100 pt-3 mt-4 text-xs font-medium">
                      <span className="text-slate-500">Year: <strong className="text-slate-800">{analysedResult.paper_metadata.year || "3-Hr Assessment"}</strong></span>
                      <span className="text-slate-500">Marks: <strong className="text-slate-800">{analysedResult.paper_metadata.total_marks || 100}</strong></span>
                    </div>
                  </div>

                  {/* Item 2: Difficulty Split Progress block */}
                  <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
                    <div>
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Difficulty Split</h3>
                      <div className="space-y-4">
                        {Object.entries(analysedResult.analysis_summary.difficulty_split).map(([diff, val]) => {
                          const total = analysedResult.analysis_summary.total_questions || 1;
                          const percent = Math.round(((val as number) / total) * 100);
                          const barColors: { [key: string]: string } = { Easy: "bg-emerald-500", Medium: "bg-amber-500", Hard: "bg-rose-500" };
                          return (
                            <div key={diff}>
                              <div className="flex justify-between text-xs font-bold mb-1 text-slate-700">
                                <span>{diff}</span>
                                <span>{percent}% ({val as number} items)</span>
                              </div>
                              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div className={`h-full ${barColors[diff] || 'bg-slate-500'}`} style={{ width: `${percent}%` }}></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 italic mt-3 text-center">
                      CBSE Standard Rigor Index calibration
                    </p>
                  </div>

                  {/* Item 3: Toughness & Rigor Rating Card */}
                  {(() => {
                    const easyCount = analysedResult.analysis_summary.difficulty_split.Easy || 0;
                    const mediumCount = analysedResult.analysis_summary.difficulty_split.Medium || 0;
                    const hardCount = analysedResult.analysis_summary.difficulty_split.Hard || 0;
                    const total = easyCount + mediumCount + hardCount || 1;
                    const score = Math.round(((easyCount * 2) + (mediumCount * 6) + (hardCount * 10)) / total * 10) / 10;
                    
                    let label = "Standard Medium";
                    let badgeColor = "text-amber-700 bg-amber-50 border-amber-200/60";
                    let progressColor = "bg-amber-500";
                    let desc = "Balanced cognitive loads suitable for standard school-level board prep.";
                    
                    if (score <= 4.5) {
                      label = "Baseline Easy";
                      badgeColor = "text-emerald-700 bg-emerald-50 border-emerald-200/60";
                      progressColor = "bg-emerald-500";
                      desc = "Heavily weighted towards direct recall-based questions and basic factual memory.";
                    } else if (score > 6.5 && score <= 8.5) {
                      label = "Rigorous Medium-Hard";
                      badgeColor = "text-orange-700 bg-orange-50 border-orange-200/60";
                      progressColor = "bg-orange-500";
                      desc = "High volume of application-based numeric calculations and conceptual derivations.";
                    } else if (score > 8.5) {
                      label = "Intensive Board Rigor";
                      badgeColor = "text-rose-700 bg-rose-50 border-rose-200/60";
                      progressColor = "bg-rose-500";
                      desc = "Exceptional conceptual depth requiring complex logical reasoning. Needs mock drills.";
                    }
                    
                    return (
                      <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all min-h-[220px]">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Toughness Rank Meter</h3>
                            <span className="text-[9px] text-slate-400 font-mono font-bold tracking-widest">CALIBRATED</span>
                          </div>
                          
                          <div className="mt-2 flex items-baseline space-x-1">
                            <span className="text-4xl font-black text-slate-800 tracking-tight">{score}</span>
                            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">/ 10 Score</span>
                          </div>
                          
                          <div className={`mt-2.5 inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg border text-[10px] font-extrabold ${badgeColor}`}>
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                            <span>{label}</span>
                          </div>
                          
                          <p className="text-[11px] text-slate-500 leading-normal mt-3 font-semibold">
                            {desc}
                          </p>
                        </div>
                        
                        <div className="mt-4 border-t border-slate-100 pt-3">
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full ${progressColor} transition-all duration-500`} style={{ width: `${score * 10}%` }}></div>
                          </div>
                          <div className="flex justify-between text-[8px] text-slate-400 uppercase font-black mt-1.5 leading-none">
                            <span>Easy (2.0)</span>
                            <span>Standard (6.0)</span>
                            <span>Rigor (10.0)</span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Item 4: Difficulty Distribution (Recharts Pie) */}
                  <div className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all min-h-[290px]">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Rigor Visualizer</h3>
                      <p className="text-[11px] text-slate-500">Interactive distribution meter.</p>
                    </div>

                    <div className="flex-1 flex items-center justify-center relative min-h-[140px] my-2">
                      <ResponsiveContainer width="100%" height={140}>
                        <PieChart>
                          <Pie
                            data={getDifficultyChartData()}
                            cx="50%"
                            cy="50%"
                            innerRadius={44}
                            outerRadius={62}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {getDifficultyChartData().map((entry: any, index: number) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ background: '#0F172A', color: '#fff', fontSize: '11px', borderRadius: '8px' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute text-center mt-[-4px]">
                        <span className="text-lg font-black text-slate-900">{analysedResult.analysis_summary.total_questions}</span>
                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Items</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1 border-t border-slate-100 pt-3">
                      {Object.keys(analysedResult.analysis_summary.difficulty_split).map((diff) => {
                        const val = analysedResult.analysis_summary.difficulty_split[diff as 'Easy' | 'Medium' | 'Hard'] || 0;
                        const colors: { [key: string]: string } = { Easy: "bg-emerald-500", Medium: "bg-amber-500", Hard: "bg-rose-500" };
                        const percent = ((val / (analysedResult.analysis_summary.total_questions || 1)) * 100).toFixed(0);
                        return (
                          <div key={diff} className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <span className={`h-1.5 w-1.5 rounded-full ${colors[diff]}`}></span>
                              <span className="text-[9px] text-slate-400 font-bold uppercase">{diff}</span>
                            </div>
                            <p className="text-xs font-black text-slate-800 mt-0.5">{val} ({percent}%)</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Item 5: Marks Patterns (Recharts Bar) */}
                  <div className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all min-h-[290px]">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Section Distribution</h3>
                      <p className="text-[11px] text-slate-500">Question counts sorted by standard mark categories.</p>
                    </div>

                    <div className="flex-1 flex items-center justify-center min-h-[140px] pt-4 my-2">
                      <ResponsiveContainer width="100%" height={140}>
                        <BarChart data={getMarksChartData()} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                          <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#64748B', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fontSize: 8, fill: '#64748B' }} axisLine={false} tickLine={false} />
                          <Tooltip cursor={{ fill: '#F1F5F9' }} contentStyle={{ background: '#0F172A', color: '#fff', fontSize: '11px', borderRadius: '8px' }} />
                          <Bar dataKey="Questions" fill="#4F46E5" radius={[4, 4, 0, 0]}>
                            {getMarksChartData().map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#4F46E5" : "#818CF8"} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="border-t border-slate-100 pt-3 text-center">
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold italic">
                        Dominant: {
                          Object.entries(analysedResult.analysis_summary.marks_distribution).sort((a,b) => (b[1] as number) - (a[1] as number))[0]?.[0].replace("_", " ")
                        }
                      </p>
                    </div>
                  </div>

                  {/* Item 6: Bloom's Distribution Pillar graph */}
                  <div className="md:col-span-4 bg-indigo-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between hover:bg-indigo-700 transition-all min-h-[290px]">
                    <div>
                      <h3 className="text-sm font-bold text-indigo-100 uppercase tracking-widest">Bloom's Distribution</h3>
                      <p className="text-xs text-indigo-200/80 mt-1">Measures core cognitive levels of tested sub-items.</p>
                    </div>

                    <div className="flex items-end justify-between gap-2.5 h-28 px-1 mt-4">
                      {Object.entries(analysedResult.analysis_summary.blooms_distribution).map(([level, count]) => {
                        const total = analysedResult.analysis_summary.total_questions || 1;
                        const percent = Math.round(((count as number) / total) * 100);
                        return (
                          <div key={level} className="w-full bg-indigo-400/40 rounded-t-lg relative group transition-all" style={{ height: `${percent || 15}%` }}>
                            <span className="absolute -top-5 left-0 w-full text-center text-[9px] font-black text-white">{percent}%</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between text-[8px] font-bold uppercase tracking-tight text-indigo-100 mt-3 border-t border-indigo-500/30 pt-2 shrink-0">
                      {Object.keys(analysedResult.analysis_summary.blooms_distribution).map(level => (
                        <span key={level} className="truncate max-w-[50px]">{level.substring(0, 6)}</span>
                      ))}
                    </div>
                  </div>

                  {/* Item 7: Top Tested Topics */}
                  <div className="md:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <Layers className="h-4.5 w-4.5 text-slate-500" />
                        Top Core Syllabus Focus Chapters
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        High-weightage components representing high-frequency NCERT curriculum areas.
                      </p>
                    </div>

                    <div className="space-y-3.5 my-4">
                      {analysedResult.analysis_summary.most_tested_topics.slice(0, 4).map((topic, index) => {
                        const countInTopic = analysedResult.questions.filter(q => q.topic.toLowerCase() === topic.toLowerCase() || q.topic.toLowerCase().includes(topic.toLowerCase())).length;
                        const totalMarksInTopic = analysedResult.questions
                          .filter(q => q.topic.toLowerCase() === topic.toLowerCase() || q.topic.toLowerCase().includes(topic.toLowerCase()))
                          .reduce((sum, q) => sum + q.marks, 0);

                        return (
                          <div key={topic} className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100/60 p-3.5 rounded-xl border border-slate-200/50 transition-all">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-grow min-w-0">
                              <span className="text-xs font-bold text-slate-800 block truncate leading-tight">
                                {topic}
                              </span>
                              <span className="text-[10px] text-slate-400 mt-1 block font-semibold">{countInTopic} Questions analyzed</span>
                            </div>
                            <div className="text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-extrabold rounded-lg shrink-0">
                              {totalMarksInTopic} Marks
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 flex items-start space-x-2">
                      <Info className="h-3.5 w-3.5 text-slate-400 mt-0.5 shrink-0" />
                      <p className="text-[10px] text-slate-500 leading-normal">
                        Calibrated automatically against NCERT chapters using live multi-variable mapping elements.
                      </p>
                    </div>
                  </div>

                  {/* Item 8: Tutoring Diagnostic Advice */}
                  <div className="md:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
                        PrepAI Tutoring Diagnostic Advice
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        High-quality diagnostic guides allowing coaching program leads to draft robust class remediation.
                      </p>
                    </div>

                    <div className="space-y-4 my-4 flex-1">
                      {getCoachingRemediationAdvice().slice(0, 3).map((item, index) => {
                        const styleMap: { [key: string]: { border: string, bg: string, text: string, titleText: string } } = {
                          highlight: { border: "border-indigo-100", bg: "bg-indigo-50/50", text: "text-indigo-800", titleText: "text-indigo-950" },
                          warn: { border: "border-amber-100", bg: "bg-amber-50/50", text: "text-amber-800", titleText: "text-amber-950" },
                          success: { border: "border-emerald-100", bg: "bg-emerald-50/50", text: "text-emerald-800", titleText: "text-emerald-950" },
                          strategy: { border: "border-slate-200", bg: "bg-slate-50", text: "text-slate-600", titleText: "text-slate-800" },
                        };
                        const currentStyle = styleMap[item.type] || styleMap.strategy;
                        return (
                          <div key={index} className={`border ${currentStyle.border} ${currentStyle.bg} rounded-xl p-3 text-xs flex items-start space-x-2.5`}>
                            <div className="mt-0.5 shrink-0">
                              {item.type === "warn" && <AlertTriangle className="h-4 w-4 text-amber-600" />}
                              {item.type === "highlight" && <Layers className="h-4 w-4 text-indigo-600" />}
                              {item.type === "success" && <CheckCircle className="h-4 w-4 text-emerald-600" />}
                              {item.type === "strategy" && <BookOpen className="h-4 w-4 text-slate-600" />}
                            </div>
                            <div>
                              <span className={`font-bold ${currentStyle.titleText} block`}>{item.title}</span>
                              <p className={`mt-0.5 ${currentStyle.text} leading-normal`}>{item.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Item 9: Direct Valid JSON Payload */}
                  <div className="md:col-span-12 bg-slate-900 border border-slate-950 rounded-2xl p-6 text-white/95 shadow-sm relative overflow-hidden mt-2">
                    <div className="absolute right-4 top-4 flex items-center space-x-2">
                      <button
                        onClick={() => copyToClipboard(JSON.stringify(analysedResult, null, 2), true)}
                        className="bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-lg px-2.5 py-1.5 text-[10px] font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
                      >
                        <Copy className="h-3 w-3" />
                        <span>{copiedJson ? 'Copied' : 'Copy Structured JSON'}</span>
                      </button>
                    </div>
                    
                    <span className="text-[9px] text-indigo-400 font-mono tracking-widest uppercase font-bold">structured board mapping</span>
                    <h3 className="text-xs font-bold text-white mt-1 font-sans">Full Extracted Payload Output</h3>
                    <p className="text-[11px] text-slate-400 mt-1 font-sans">Absolute machine-readable schema for modern LMS, CBSE diagnostics, or school performance trackers.</p>

                    <div className="mt-4 bg-slate-950/80 rounded-xl p-3 border border-slate-800 max-h-48 overflow-y-auto">
                      <pre className="text-[9px] font-mono text-emerald-400 leading-relaxed whitespace-pre-wrap select-all">
                        {JSON.stringify(analysedResult, null, 2)}
                      </pre>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB CONTENT: 2. QUESTIONS ANALYSIS GRID */}
            {activeTab === "questions" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Column left: Table Filters & Full list - 7 Columns */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 lg:col-span-8 space-y-4">
                  
                  {/* Title & Stats */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Complete Question Inventory Map</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Filter, search, and click questions to inspect coaching remediation guides.</p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full shrink-0">
                      Showing {filteredQuestions.length} of {totalQuestionsList.length} Items & Sub-parts
                    </span>
                  </div>

                  {/* Filter controls panel */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/60 text-xs">
                    
                    {/* Search topic/keywords */}
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block mb-1">Search Keywords/Chapters</span>
                      <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          type="text"
                          className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-2 py-1.5 focus:outline-hidden focus:border-indigo-500"
                          placeholder="Search 'refractive index'..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Section filter */}
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block mb-1">Syllabus Section</span>
                      <select
                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 focus:outline-hidden focus:border-indigo-500 cursor-pointer"
                        value={selectedSection}
                        onChange={(e) => setSelectedSection(e.target.value)}
                      >
                        {sections.map(s => (
                          <option key={s} value={s}>{s === "All" ? "All Sections" : `Section ${s}`}</option>
                        ))}
                      </select>
                    </div>

                    {/* Difficulty */}
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block mb-1">Rigor Level</span>
                      <select
                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 focus:outline-hidden focus:border-indigo-500 cursor-pointer"
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                      >
                        {difficulties.map(d => (
                          <option key={d} value={d}>{d === "All" ? "All Rigors" : d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Bloom's taxonomy */}
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block mb-1">Cognitive Level</span>
                      <select
                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 focus:outline-hidden focus:border-indigo-500 cursor-pointer"
                        value={selectedBloom}
                        onChange={(e) => setSelectedBloom(e.target.value)}
                      >
                        {bloomsLevels.map(b => (
                          <option key={b} value={b}>{b === "All" ? "All Bloom Tiers" : b}</option>
                        ))}
                      </select>
                    </div>

                  </div>

                  {/* List Table */}
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left text-xs text-slate-700 pb-2">
                      <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-semibold uppercase text-[10px]">
                        <tr>
                          <th className="py-2.5 px-3 whitespace-nowrap">Q No.</th>
                          <th className="py-2.5 px-3">Classifying Section</th>
                          <th className="py-2.5 px-3">Chapter/Concept Name</th>
                          <th className="py-2.5 px-3 text-right">Marks</th>
                          <th className="py-2.5 px-3 text-center">Rigor</th>
                          <th className="py-2.5 px-3">Bloom's</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium whitespace-nowrap">
                        {filteredQuestions.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="text-center py-10 text-slate-400">
                              No parsed questions match the active query descriptors.
                            </td>
                          </tr>
                        ) : (
                          filteredQuestions.map((q) => {
                            const difficultyBadge: { [key: string]: string } = {
                              Easy: "bg-emerald-50 text-emerald-700 border-emerald-100",
                              Medium: "bg-amber-50 text-amber-700 border-amber-100",
                              Hard: "bg-red-50 text-red-700 border-red-100"
                            };
                            return (
                              <tr
                                key={q.q_no}
                                onClick={() => setSelectedQuestion(q)}
                                className={`hover:bg-indigo-50/20 cursor-pointer select-none transition-colors ${
                                  selectedQuestion?.q_no === q.q_no ? "bg-indigo-50/60" : ""
                                }`}
                              >
                                <td className="py-3 px-3 font-bold text-slate-900 border-r border-slate-100">
                                  Q. {q.q_no}
                                </td>
                                <td className="py-3 px-3 italic">
                                  Section {q.section} ({q.question_type})
                                </td>
                                <td className="py-3 px-3 truncate max-w-[200px]" title={q.topic}>
                                  {q.topic}
                                </td>
                                <td className="py-3 px-3 text-right font-extrabold text-indigo-700">
                                  {q.marks} M
                                </td>
                                <td className="py-3 px-3 text-center">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${difficultyBadge[q.difficulty] || 'bg-slate-100 text-slate-700'}`}>
                                    {q.difficulty}
                                  </span>
                                </td>
                                <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">
                                  {q.blooms_level}
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Column right: Inspector Spotlight Drawer - 5 Columns */}
                <div className="lg:col-span-4 sticky top-24">
                  {selectedQuestion ? (
                    <div className="bg-white border-2 border-indigo-600 rounded-2xl shadow-md p-5 space-y-4">
                      
                      {/* Badge and Title */}
                      <div className="flex items-center justify-between border-b border-indigo-50 pb-3">
                        <div>
                          <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">
                            Cognitive Audit Card
                          </span>
                          <h4 className="text-md font-extrabold text-slate-900 mt-1">
                            Question {selectedQuestion.q_no} Detail Analysis
                          </h4>
                        </div>
                        <button
                          onClick={() => setSelectedQuestion(null)}
                          className="text-slate-400 hover:text-slate-600 font-bold text-xs px-2 py-1 bg-slate-100 rounded cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>

                      {/* Summary Data Grid */}
                      <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                          <span className="text-[10px] text-slate-400 block font-semibold">Weightage Allotted</span>
                          <span className="text-sm font-extrabold text-indigo-700">{selectedQuestion.marks} Marks</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                          <span className="text-[10px] text-slate-400 block font-semibold">Curriculum Section</span>
                          <span className="text-sm font-extrabold text-indigo-700">Sec {selectedQuestion.section}</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                          <span className="text-[10px] text-slate-400 block font-semibold">Cognitive Rigor</span>
                          <span className={`text-xs font-bold ${
                            selectedQuestion.difficulty === 'Hard' ? 'text-red-600' :
                            selectedQuestion.difficulty === 'Medium' ? 'text-amber-600' : 'text-emerald-600'
                          }`}>{selectedQuestion.difficulty} Scale</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                          <span className="text-[10px] text-slate-400 block font-semibold">Bloom's Taxonomy</span>
                          <span className="text-xs font-bold text-indigo-700">{selectedQuestion.blooms_level}</span>
                        </div>
                      </div>

                      {/* Extracted Core Chapter */}
                      <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-3.5">
                        <span className="text-[10px] text-indigo-600 uppercase font-bold tracking-wider">NCERT Chapter Linkage</span>
                        <h4 className="text-xs font-extrabold text-indigo-950 mt-1">{selectedQuestion.topic}</h4>
                      </div>

                      {/* Keywords Tested tags */}
                      <div className="space-y-1.5 leading-normal">
                        <span className="text-[10px] text-slate-400 font-bold block">Keywords & Target Concepts:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedQuestion.keywords.map((k, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-semibold bg-slate-100 hover:bg-slate-200 border border-slate-250 text-slate-700 px-2.5 py-1 rounded-md transition-all select-none"
                            >
                              {k}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* In-Depth Tutor Remediation Strategy advice */}
                      <div className="border-t border-slate-150 pt-3.5 space-y-2 leading-relaxed text-xs">
                        <span className="text-[10px] text-slate-400 font-bold block">Tutoring Diagnostic Strategy:</span>
                        <p className="text-slate-600 font-normal">
                          {selectedQuestion.difficulty === 'Hard' ? (
                            <span>This is a complex high-cognitive analytical task. Coaching classrooms must teach student derivation strategies. Highlight standard common student pitfalls such as wrong structural formatting, calculation slips, or unit sign notation errors. Use mock paper assignments.</span>
                          ) : selectedQuestion.difficulty === 'Medium' ? (
                            <span>A standard moderate problem. Ensures whether basic underlying diagrams, definitions, or equations are fully sound. Tutors should conduct quick 10-minute revision classes on this specific concept prior to assigning complete practice modules.</span>
                          ) : (
                            <span>Straightforward baseline check. Ideal for scoring safety under Section A. Ensure even scoring-deficient students get absolute scores here by highlighting definitions and practicing recall exercises frequently.</span>
                          )}
                        </p>
                      </div>

                    </div>
                  ) : (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center space-y-2 select-none">
                      <Brain className="h-8 w-8 text-slate-300 mx-auto" />
                      <p className="text-xs font-semibold text-slate-700">Detailed Inspect Panel</p>
                      <p className="text-[11px] text-slate-400 leading-normal">
                        Click on any question row in the curriculum inventory mapping table to fetch detailed NCERT connections and tutor strategic remedies.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB CONTENT: MODEL PAPER GENERATOR */}
            {activeTab === "model-paper" && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 h-32 w-32 bg-indigo-50/50 rounded-full blur-xl pointer-events-none"></div>
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-left space-y-1 max-w-xl">
                      <div className="flex items-center space-x-2">
                        <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">AI Studio Generation</span>
                        <span className="text-xs text-slate-400 font-semibold">• Model Board Paper Draft</span>
                      </div>
                      <h2 className="text-lg font-bold text-slate-900 leading-tight">Mock Practice Question Paper</h2>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        This customized exam is dynamically synthesized by AI based on your uploaded question paper. It mirrors the class ({analysedResult.paper_metadata.class}), subject ({analysedResult.paper_metadata.subject}), total marks ({analysedResult.paper_metadata.total_marks}), and section structures while presenting 100% original practice questions accompanied by direct solution rubrics!
                      </p>
                    </div>
                    <button
                      onClick={fetchModelPaper}
                      disabled={generatingModelPaper}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl px-4 py-2.5 flex items-center justify-center space-x-1.5 shadow-sm hover:shadow-md cursor-pointer select-none transition-all disabled:opacity-50 shrink-0"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${generatingModelPaper ? 'animate-spin' : ''}`} />
                      <span>{modelPaper ? "Regenerate Model Paper" : "Generate Model Paper"}</span>
                    </button>
                  </div>
                </div>

                {generatingModelPaper ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center space-y-4">
                    <RefreshCw className="h-10 w-10 text-indigo-500 animate-spin mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">PrepAI Exam Architect</h3>
                      <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
                        Synthesizing original Board questions, aligning NCERT syllabus balance, and compiling detailed marking schemes...
                      </p>
                    </div>
                  </div>
                ) : modelPaper ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-8" id="model-paper-container">
                    {/* Header Details */}
                    <div className="border-b border-dashed border-slate-200 pb-5 text-center space-y-2">
                      <span className="text-[10px] font-black tracking-widest text-indigo-600 uppercase font-mono bg-indigo-50 px-3 py-1 rounded border border-indigo-100">PrepAI Model Board Exam</span>
                      <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase mt-3">
                        {modelPaper.paper_metadata?.title || `${modelPaper.paper_metadata?.subject || analysedResult.paper_metadata.subject} MODEL WORKsheet`}
                      </h2>
                      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-2 text-xs font-bold text-slate-500">
                        <span>Class: <strong className="text-slate-800">{modelPaper.paper_metadata?.class || analysedResult.paper_metadata.class}</strong></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
                        <span>Marks: <strong className="text-slate-800">{modelPaper.paper_metadata?.total_marks || analysedResult.paper_metadata.total_marks} Marks</strong></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
                        <span>Duration: <strong className="text-slate-800">{modelPaper.paper_metadata?.duration_mins || analysedResult.paper_metadata.duration_mins} Mins</strong></span>
                      </div>
                    </div>

                    {/* Sections and Questions */}
                    <div className="space-y-8">
                      {modelPaper.sections?.map((sec: any, sIdx: number) => (
                        <div key={sec.name || sIdx} className="space-y-4">
                          <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4">
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide leading-none">{sec.name}</h3>
                            {sec.instruction && (
                              <p className="text-[11px] text-slate-500 mt-1.5 font-medium leading-normal">{sec.instruction}</p>
                            )}
                          </div>

                          <div className="divide-y divide-slate-100 space-y-4">
                            {sec.questions?.map((q: any, qIdx: number) => {
                              const qId = `${sIdx}-${q.q_no || qIdx}`;
                              const isExpanded = !!expandedSolutions[qId];
                              return (
                                <div key={qId} className="pt-4 space-y-3">
                                  <div className="flex justify-between items-start gap-4">
                                    <div className="flex items-start space-x-3 text-xs font-bold text-slate-800">
                                      <span className="bg-slate-100 text-slate-800 border border-slate-200 rounded px-2 py-0.5 font-mono text-center shrink-0">
                                        Q{q.q_no}
                                      </span>
                                      <div className="space-y-2">
                                        <p className="leading-relaxed text-slate-900 text-xs font-semibold">{q.question_text}</p>
                                        
                                        {q.options && q.options.length > 0 && (
                                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                            {q.options.map((opt: string, oIdx: number) => (
                                              <div key={oIdx} className="border border-slate-100 rounded-lg p-2.5 bg-slate-50/50 text-[11px] font-medium text-slate-600">
                                                {opt}
                                              </div>
                                            ))}
                                          </div>
                                        )}

                                        {q.topic && (
                                          <span className="inline-block text-[9px] font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded uppercase tracking-wider">
                                            Concept: {q.topic}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    <span className="text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-100 rounded px-2 py-0.5 shrink-0 select-none">
                                      {q.marks} Mark
                                    </span>
                                  </div>

                                  {/* Solution Expansion Controls */}
                                  <div className="pl-11">
                                    <button
                                      onClick={() => setExpandedSolutions({
                                        ...expandedSolutions,
                                        [qId]: !isExpanded
                                      })}
                                      className="inline-flex items-center space-x-1 py-1 px-2.5 rounded border border-slate-200 hover:border-indigo-400 text-[10px] font-bold text-slate-600 hover:text-indigo-600 cursor-pointer select-none transition-all shadow-3xs"
                                    >
                                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                                      <span>{isExpanded ? "Hide Solution Outline" : "View Marking Solution"}</span>
                                    </button>

                                    {isExpanded && (
                                      <div className="mt-3 bg-indigo-50/40 border border-indigo-100/60 rounded-xl p-4 text-[11px] leading-relaxed text-slate-600 font-medium">
                                        <span className="text-[9px] font-bold text-indigo-700 bg-indigo-100/50 px-1.5 py-0.5 rounded uppercase tracking-wider mb-2 inline-block">CBSE GRADING GUIDE</span>
                                        <p className="whitespace-pre-wrap">{q.solution}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Print/Download Model Paper CTA */}
                    <div className="pt-6 border-t border-slate-100 flex items-center justify-between print:hidden">
                      <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
                        <Info className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>Practice standard. All definitions adhere strictly to NCERT board directives.</span>
                      </div>
                      <button
                        onClick={() => window.print()}
                        className="bg-slate-900 hover:bg-slate-950 text-white font-semibold text-xs rounded-xl px-4 py-2 flex items-center justify-center space-x-1 cursor-pointer select-none shadow-3xs"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Print Model Paper</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
                    <ClipboardList className="h-10 w-10 text-slate-300 mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-700">Model Exam Paper Draft Pending</h3>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">
                        No model question paper is calculated for the active paper context. Press "Generate Model Paper" to start compilation.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: ASSESSMENT QUIZ */}
            {activeTab === "assessment" && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left space-y-1 max-w-xl">
                    <div className="flex items-center space-x-2">
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Active Evaluation</span>
                      <span className="text-xs text-slate-400 font-semibold">• MCQ Practice assessment</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 leading-tight">Board Practice Tests</h2>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Test your academic board readiness instantly! Based on the top topics on the analyzed paper, our assessment quiz builds 5 customized board-ready multiple-choice questions with instantaneous results and tutoring feedback logs.
                    </p>
                  </div>
                  <button
                    onClick={() => fetchQuiz(true)}
                    disabled={generatingQuiz}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl px-4 py-2.5 flex items-center justify-center space-x-1.5 shadow-sm hover:shadow-md cursor-pointer select-none transition-all disabled:opacity-50 shrink-0"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${generatingQuiz ? 'animate-spin' : ''}`} />
                    <span>Regenerate Test</span>
                  </button>
                </div>

                {generatingQuiz ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center space-y-4">
                    <RefreshCw className="h-10 w-10 text-indigo-500 animate-spin mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">PrepAI Evaluation Engine</h3>
                      <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
                        Spawning multiple-choice concepts, shuffling diagnostic options, and syncing definitions with NCERT boards...
                      </p>
                    </div>
                  </div>
                ) : quizQuestions.length > 0 ? (
                  <div className="max-w-xl mx-auto space-y-6">
                    {/* Progress tracking */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between leading-none font-semibold">
                      <span className="text-xs text-slate-500">Practice Score Progress</span>
                      <span className="text-xs text-indigo-600 font-mono">
                        Question {currentQuizIdx + 1} of {quizQuestions.length}
                      </span>
                    </div>

                    {/* Question Card rendering */}
                    {(() => {
                      const q = quizQuestions[currentQuizIdx];
                      const selectedOpt = quizAnswers[currentQuizIdx];
                      const hasAnswered = selectedOpt !== undefined;
                      const correctIdx = q.correctAnswer;
                      
                      return (
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
                          {/* Q-Number Badge and Topic */}
                          <div className="flex items-center justify-between">
                            <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-[10px] font-mono font-black rounded px-2 py-0.5 select-none leading-none">
                              QUESTION 0{currentQuizIdx + 1}
                            </span>
                            {q.topic && (
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                {q.topic}
                              </span>
                            )}
                          </div>

                          {/* Question text */}
                          <p className="text-sm font-bold text-slate-900 leading-normal pl-2">
                            {q.question}
                          </p>

                          {/* Interactive options */}
                          <div className="space-y-2 pt-2">
                            {q.options?.map((opt: string, oIdx: number) => {
                              const isSelected = selectedOpt === oIdx;
                              const isCorrect = correctIdx === oIdx;
                              
                              let btnClass = "border-slate-200 hover:border-slate-300 bg-slate-50/20";
                              if (hasAnswered) {
                                if (isCorrect) {
                                  btnClass = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                                } else if (isSelected) {
                                  btnClass = "border-rose-500 bg-rose-50 text-rose-950 font-bold animate-shake";
                                } else {
                                  btnClass = "border-slate-100 bg-slate-50/50 opacity-40 cursor-default";
                                }
                              }

                              return (
                                <button
                                  key={oIdx}
                                  disabled={hasAnswered}
                                  onClick={() => {
                                    setQuizAnswers({
                                      ...quizAnswers,
                                      [currentQuizIdx]: oIdx
                                    });
                                  }}
                                  className={`w-full text-left min-h-[44px] px-4 py-3 rounded-xl border text-xs leading-relaxed transition-all flex items-center justify-between cursor-pointer ${btnClass}`}
                                >
                                  <span>{opt}</span>
                                  {hasAnswered && isCorrect && (
                                    <Check className="h-4 w-4 text-emerald-600 shrink-0 ml-2" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Tutor detailed explanation block */}
                          {hasAnswered && (
                            <div className="bg-slate-900 text-white rounded-xl p-4 text-[11px] leading-relaxed font-semibold">
                              <span className="text-[9px] font-black text-indigo-300 tracking-wider block mb-1.5 uppercase font-mono">TUTOR DIAGNOSTIC REMEDY</span>
                              <p className="opacity-90 leading-normal">{q.explanation}</p>
                            </div>
                          )}

                          {/* Evaluated feedback controls */}
                          <div className="flex items-center justify-between border-t border-slate-100 pt-4 leading-none select-none shrink-0">
                            <button
                              disabled={currentQuizIdx === 0}
                              onClick={() => setCurrentQuizIdx(currentQuizIdx - 1)}
                              className="text-[11px] font-bold text-slate-500 hover:text-slate-800 disabled:opacity-40 cursor-pointer"
                            >
                              ← Previous Card
                            </button>

                            {currentQuizIdx < quizQuestions.length - 1 ? (
                              <button
                                disabled={!hasAnswered}
                                onClick={() => setCurrentQuizIdx(currentQuizIdx + 1)}
                                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 hover:shadow shadow-3xs text-white font-semibold text-xs rounded-lg px-4.5 py-2 cursor-pointer disabled:cursor-not-allowed transition-all"
                              >
                                Next Question →
                              </button>
                            ) : (
                              <button
                                disabled={!hasAnswered || quizSubmitted}
                                onClick={() => setQuizSubmitted(true)}
                                className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white font-semibold text-xs rounded-lg px-5 py-2 cursor-pointer"
                              >
                                Submit & See Score
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Results Dashboard Sheet */}
                    {quizSubmitted && (
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md text-center space-y-5 animate-slide-up">
                        <div className="h-12 w-12 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto select-none">
                          <Trophy className="h-6 w-6" />
                        </div>
                        
                        {(() => {
                          const total = quizQuestions.length;
                          let correctCount = 0;
                          quizQuestions.forEach((q, idx) => {
                            if (quizAnswers[idx] === q.correctAnswer) {
                              correctCount++;
                            }
                          });
                          
                          let feedback = "Review your results below to refine conceptual gaps before mock board tests!";
                          if (correctCount === total) {
                            feedback = "Exemplary Academic Mastery! You are highly prepared for these CBSE exam topics.";
                          } else if (correctCount >= 3) {
                            feedback = "Solid Performance. Minor conceptual gaps found. Re-study note briefs!";
                          }

                          return (
                            <div className="space-y-3">
                              <h3 className="text-md font-extrabold text-slate-900 leading-none">Assessment Complete!</h3>
                              <p className="text-xs text-slate-500 px-4 leading-normal">{feedback}</p>
                              
                              <div className="text-3xl font-black text-slate-800 tracking-tight leading-none mt-2">
                                {correctCount} / {total} Correct
                              </div>

                              <button
                                onClick={() => fetchQuiz(true)}
                                className="bg-slate-900 hover:bg-slate-950 font-bold text-xs text-white rounded-xl px-4.5 py-2.5 mt-3 select-none cursor-pointer inline-block"
                              >
                                Practice Again (Randomize Class Test)
                              </button>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
                    <Trophy className="h-10 w-10 text-slate-300 mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-700">Assessment Quiz Pending</h3>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">
                        No active testing model generated. Select 'Regenerate Test' to load live topic evaluation cards.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: STUDY NOTES */}
            {activeTab === "notes" && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left space-y-1 max-w-xl">
                    <div className="flex items-center space-x-2">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">High Yield Revision</span>
                      <span className="text-xs text-slate-400 font-semibold">• Study Revision notes</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 leading-tight">Master Study Revision Notes</h2>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Syllabus revision sheets compiled specifically for the high-weightage topics discovered in your uploaded exam paper. Read these definitions, equations, and critical exam hacks prior to testing yourself!
                    </p>
                  </div>
                </div>

                {generatingNotes ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center space-y-4">
                    <RefreshCw className="h-10 w-10 text-indigo-500 animate-spin mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">PrepAI Master Summarizer</h3>
                      <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
                        Extracting core NCERT definitions, organizing key chemical/mathematical formulas, and scripting board mastery questions...
                      </p>
                    </div>
                  </div>
                ) : studyNotes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {studyNotes.map((topicItem: any, idx: number) => (
                      <div key={topicItem.topic || idx} className="md:col-span-12 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 hover:border-slate-300 transition-all">
                        <div className="border-b border-indigo-100 pb-3 flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full"></span>
                            <h3 className="text-sm font-black text-slate-900 tracking-tight uppercase leading-none">{topicItem.topic}</h3>
                          </div>
                          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                            MODULE {idx + 1} SUMMARY
                          </span>
                        </div>

                        {/* Format Content block elegantly */}
                        <div className="space-y-4">
                          {topicItem.sections?.map((section: any, sIdx: number) => (
                            <div key={sIdx} className="space-y-2">
                              <h4 className="text-xs font-bold text-slate-800 border-l-2 border-indigo-500 pl-2 leading-none uppercase tracking-wide">{section.title}</h4>
                              {(() => {
                                const txt = section.content;
                                if (!txt) return null;
                                return txt.split("\n\n").map((para: string, pIdx: number) => {
                                  // Bullet formatting checks
                                  if (para.includes("\n* ") || para.includes("\n- ") || para.startsWith("* ") || para.startsWith("- ")) {
                                    const items = para.split(/\n[\*\-]\s+/).filter(Boolean);
                                    return (
                                      <ul key={pIdx} className="list-disc pl-5 space-y-1 pb-1 pt-0.5 leading-normal">
                                        {items.map((item, iIdx) => (
                                          <li key={iIdx} className="text-xs leading-relaxed text-slate-600 font-medium">
                                            {item.split("**").map((chunk, cIdx) => cIdx % 2 === 1 ? <strong className="font-extrabold text-slate-900" key={cIdx}>{chunk}</strong> : chunk)}
                                          </li>
                                        ))}
                                      </ul>
                                    );
                                  }
                                  
                                  // Regular paragraph with standard ** double-star bolding
                                  return (
                                    <p key={pIdx} className="text-xs leading-relaxed text-slate-600 font-semibold pl-1">
                                      {para.split("**").map((chunk: string, cIdx: number) => cIdx % 2 === 1 ? <strong className="font-black text-slate-900 bg-indigo-50/20 px-0.5" key={cIdx}>{chunk}</strong> : chunk)}
                                    </p>
                                  );
                                });
                              })()}
                            </div>
                          ))}
                        </div>

                        {/* Mastery high yield questions list */}
                        {topicItem.masteryQuestions && topicItem.masteryQuestions.length > 0 && (
                          <div className="mt-5 bg-slate-50 border border-slate-200/60 rounded-xl p-4.5 space-y-3.5">
                            <span className="text-[9px] font-black text-slate-500 tracking-wider block uppercase font-mono">Board Practice Mastery Items</span>
                            
                            {topicItem.masteryQuestions.map((mq: any, mqIdx: number) => (
                              <div key={mqIdx} className="text-xs pl-2.5 border-l border-slate-300 space-y-1.5 font-semibold">
                                <p className="text-slate-900 font-bold leading-normal">
                                  <strong>Q:</strong> {mq.q}
                                </p>
                                <p className="text-slate-600 leading-normal font-medium">
                                  <strong>Model Answer:</strong> {mq.ans}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
                    <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-700">Study Notes Pending</h3>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">
                        No revision sheets calculated yet. Connect your live key or select standard sample papers above to parse curriculum study notes.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: DOUBT CLEARING BOT */}
            {activeTab === "doubt-bot" && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left space-y-1 max-w-xl">
                    <div className="flex items-center space-x-2">
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Interactive Doubt Buster</span>
                      <span className="text-xs text-slate-400 font-semibold">• Smart doubt-clearing bot</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 leading-tight">DoubtBuster NCERT Study Bot</h2>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Clear your specific question paper doubts instantly! Ask our specialized bot to break down calculated formulas, solve particular questions, balance complex equations, or write structured explanations.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-4xl mx-auto">
                  
                  {/* Handy Suggested Actions */}
                  <div className="md:col-span-3 space-y-3 print:hidden order-last md:order-first">
                    <span className="text-[10px] font-black text-slate-400 tracking-wider uppercase font-mono block pl-1">Suggested doubts</span>
                    
                    <div className="flex flex-row md:flex-col overflow-x-auto gap-2 w-full whitespace-nowrap md:whitespace-normal pb-2 md:pb-0">
                      {[
                        "Explain the difference between esterification and saponification.",
                        "Explain single vs double displacement reactions.",
                        "What is electrical resistivity? List dependency factors.",
                        "Provide a formula sheet for convex mirror sign conventions."
                      ].map((hint, hIdx) => (
                        <button
                          key={hIdx}
                          onClick={() => setChatInput(hint)}
                          className="text-left w-full border border-slate-200 hover:border-indigo-400 p-3 rounded-xl bg-white text-[11px] leading-relaxed text-slate-600 hover:text-indigo-600 font-semibold transition-all cursor-pointer shadow-3xs hover:shadow-2xs block truncate shrink-0 max-w-[200px] md:max-w-none"
                        >
                          {hint}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Conversation Window */}
                  <div className="md:col-span-9 bg-white border border-slate-200 rounded-2xl h-[500px] shadow-xs flex flex-col justify-between overflow-hidden">
                    {/* Bot header indicator */}
                    <div className="bg-slate-50 border-b border-slate-200/60 p-4 shrink-0 flex items-center justify-between font-bold leading-none">
                      <div className="flex items-center space-x-2">
                        <span className="h-3 w-3 bg-emerald-500 rounded-full border-2 border-white inline-block animate-pulse"></span>
                        <div className="space-y-0.5">
                          <span className="text-xs text-slate-800 font-bold block">DoubtBuster Assistant</span>
                          <span className="text-[9px] text-slate-400 tracking-wide font-mono block">LIVE TEACHER persona</span>
                        </div>
                      </div>
                      <span className="text-[9px] text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                        {analysedResult.paper_metadata.subject} Syllabus Sync
                      </span>
                    </div>

                    {/* Messages Scroll pane */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 font-semibold text-xs leading-relaxed max-h-[380px]">
                      {doubtMessages.map((m, mIdx) => {
                        const isTutor = m.role === "tutor";
                        
                        return (
                          <div
                            key={mIdx}
                            className={`flex ${isTutor ? 'justify-start' : 'justify-end'} animate-fade-in`}
                          >
                            <div className={`max-w-[85%] rounded-2xl p-4 shadow-3xs leading-relaxed ${
                              isTutor 
                                ? 'bg-slate-100 text-slate-800' 
                                : 'bg-indigo-600 text-white'
                            }`}>
                              {isTutor && (
                                <span className="text-[8px] font-black tracking-widest text-indigo-600 block mb-1 uppercase font-mono">Tutor Bot</span>
                              )}
                              <p className="whitespace-pre-wrap">{m.content}</p>
                            </div>
                          </div>
                        );
                      })}

                      {sendingDoubt && (
                        <div className="flex justify-start animate-pulse">
                          <div className="bg-slate-100 rounded-2xl p-4 shadow-3xs text-slate-400 text-xs flex items-center space-x-2">
                            <span className="block italic">DoubtBuster is writing explanation steps...</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat inputs panel */}
                    <div className="bg-slate-50 border-t border-slate-200/60 p-3 shrink-0">
                      <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500/20 transition-all">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleSendDoubt();
                            }
                          }}
                          placeholder="Ask a doubt... (e.g. Solve Question 5 of my paper)"
                          className="flex-1 bg-transparent border-none text-xs text-slate-700 leading-relaxed outline-hidden focus:outline-hidden py-1.5 pr-2 placeholder:text-slate-400"
                        />
                        <button
                          onClick={handleSendDoubt}
                          disabled={!chatInput.trim() || sendingDoubt}
                          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white rounded-lg p-2 cursor-pointer shadow-3xs disabled:cursor-not-allowed transition-all"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: COURSE SYLLABUS CLASSES & EVALUATIONS */}
            {activeTab === "syllabus" && syllabusResult && (
              <div className="space-y-6">
                
                {/* Modules Selection Bento Row */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest font-mono block mb-3">
                    Curriculum Map & Units
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {syllabusResult.modules?.map((mod: any, index: number) => {
                      const isSelected = selectedModuleIdx === index;
                      return (
                        <button
                          key={mod.unit_no + "" + index}
                          onClick={() => {
                            setSelectedModuleIdx(index);
                            setSyllabusQuizAnswers({});
                            setSyllabusQuizSubmitted(false);
                          }}
                          className={`text-left p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                            isSelected
                              ? "border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-500/10 shadow-3xs"
                              : "border-slate-200 hover:border-slate-350 hover:bg-slate-50"
                          }`}
                        >
                          <div>
                            <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              isSelected ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"
                            }`}>
                              Unit {mod.unit_no}
                            </span>
                            <h3 className="font-bold text-xs text-slate-900 mt-2 leading-snug">
                              {mod.unit_title}
                            </h3>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed line-clamp-2">
                            {mod.summary_brief}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Module Detail Panel */}
                {(() => {
                  const currentModule = syllabusResult.modules?.[selectedModuleIdx] || syllabusResult.modules?.[0];
                  if (!currentModule) return null;

                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Module Summary & Nav Column */}
                      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs h-fit space-y-4">
                        <div className="border-b border-indigo-100 pb-3">
                          <span className="text-[10px] font-mono text-slate-400 font-extrabold tracking-wider block">
                            ACTIVE UNIT DETAIL
                          </span>
                          <h2 className="text-md font-extrabold text-slate-900 mt-1">
                            Unit {currentModule.unit_no}: {currentModule.unit_title}
                          </h2>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                          {currentModule.summary_brief}
                        </p>

                        {/* Switch mode inside selected Unit */}
                        <div className="flex flex-col gap-2 pt-2">
                          <button
                            onClick={() => setActiveSyllabusTab("classes")}
                            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer ${
                              activeSyllabusTab === "classes"
                                ? "bg-indigo-600 text-white shadow-3xs"
                                : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            <span className="flex items-center space-x-2">
                              <BookOpen className="h-4 w-4" />
                              <span>Syllabus Classes & Lessons</span>
                            </span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${activeSyllabusTab === "classes" ? "bg-indigo-700 text-indigo-50" : "bg-slate-200 text-slate-600"}`}>
                              {currentModule.classes?.length || 0}
                            </span>
                          </button>

                          <button
                            onClick={() => setActiveSyllabusTab("quizzes")}
                            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer ${
                              activeSyllabusTab === "quizzes"
                                ? "bg-indigo-600 text-white shadow-3xs"
                                : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            <span className="flex items-center space-x-2">
                              <Trophy className="h-4 w-4" />
                              <span>Diagnostic Assessments</span>
                            </span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${activeSyllabusTab === "quizzes" ? "bg-indigo-700 text-indigo-50" : "bg-slate-200 text-slate-600"}`}>
                              {currentModule.assessments?.length || 0}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Content Area Column */}
                      <div className="lg:col-span-8 space-y-4">
                        {activeSyllabusTab === "classes" ? (
                          <div className="space-y-4">
                            {currentModule.classes && currentModule.classes.length > 0 ? (
                              currentModule.classes.map((lesson: any, idx: number) => (
                                <div
                                  key={lesson.class_no || idx}
                                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:border-slate-350 transition-all space-y-3.5"
                                >
                                  <div className="flex items-center justify-between border-b border-indigo-50/60 pb-2">
                                    <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 border border-indigo-100 rounded text-[9px] font-extrabold tracking-wider uppercase">
                                      Class {lesson.class_no || (idx + 1)}
                                    </span>
                                    <span className="text-[10px] font-mono text-slate-400 font-semibold">LECTURE PLAN APPROVED</span>
                                  </div>

                                  <h3 className="text-sm font-black text-slate-900 tracking-tight leading-none uppercase">
                                    {lesson.topic}
                                  </h3>

                                  <p className="text-xs text-slate-600 leading-relaxed font-semibold pl-1 whitespace-pre-wrap">
                                    {lesson.lecture_brief}
                                  </p>

                                  {lesson.key_takeaways && lesson.key_takeaways.length > 0 && (
                                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/50 space-y-2.5">
                                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest font-mono block">
                                        Core Takeaway Milestones
                                      </span>
                                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs leading-none">
                                        {lesson.key_takeaways.map((takeaway: string, tIdx: number) => (
                                          <li key={tIdx} className="flex items-center space-x-2 font-semibold text-slate-700">
                                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 block shrink-0"></span>
                                            <span>{takeaway}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              ))
                            ) : (
                              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400 text-xs font-semibold">
                                No classes mapped in this module model.
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-6">
                            {currentModule.assessments && currentModule.assessments.length > 0 ? (
                              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
                                <div className="border-b border-indigo-100 pb-3 flex items-center justify-between">
                                  <div>
                                    <h3 className="font-extrabold text-sm text-slate-950 uppercase">
                                      Unit {currentModule.unit_no} evaluation
                                    </h3>
                                    <p className="text-[10px] text-slate-400 mt-0.5 font-bold">
                                      Answer the questions below to test your understanding of this module's topics.
                                    </p>
                                  </div>
                                </div>

                                <div className="space-y-6 divide-y divide-slate-150">
                                  {currentModule.assessments.map((qItem: any, qIdx: number) => {
                                    const hasAnswered = syllabusQuizAnswers[qItem.q_no] !== undefined;
                                    const selectedOption = syllabusQuizAnswers[qItem.q_no];
                                    const isCorrect = selectedOption === qItem.correct_option_idx;

                                    return (
                                      <div key={qItem.q_no || "" + qIdx} className={`space-y-3 ${qIdx > 0 ? "pt-6" : ""}`}>
                                        <div className="flex items-start gap-1.5">
                                          <span className="bg-slate-100 text-slate-705 rounded px-1.5 py-0.5 text-[10px] font-bold shrink-0 mt-0.5">
                                            Q{qItem.q_no || (qIdx + 1)}
                                          </span>
                                          <h4 className="text-xs font-bold text-slate-905 leading-relaxed">
                                            {qItem.question}
                                          </h4>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6">
                                          {qItem.options?.map((option: string, oIdx: number) => {
                                            const isThisSelected = selectedOption === oIdx;
                                            const isThisCorrect = oIdx === qItem.correct_option_idx;
                                            
                                            let optionClass = "border-slate-200 bg-white text-slate-705 hover:border-indigo-300";
                                            if (isThisSelected) {
                                              optionClass = "border-indigo-600 bg-indigo-50/50 text-indigo-900";
                                            }
                                            if (syllabusQuizSubmitted) {
                                              if (isThisCorrect) {
                                                optionClass = "border-emerald-600 bg-emerald-50 text-emerald-955 shadow-3xs font-extrabold";
                                              } else if (isThisSelected) {
                                                optionClass = "border-rose-300 bg-rose-50 text-rose-905";
                                              } else {
                                                optionClass = "border-slate-100 bg-slate-50/40 text-slate-400 pointer-events-none";
                                              }
                                            }

                                            return (
                                              <button
                                                key={oIdx}
                                                type="button"
                                                disabled={syllabusQuizSubmitted}
                                                onClick={() => {
                                                  setSyllabusQuizAnswers(prev => ({
                                                    ...prev,
                                                    [qItem.q_no]: oIdx
                                                  }));
                                                }}
                                                className={`text-left p-2.5 rounded-lg border text-xs font-bold cursor-pointer transition-all leading-normal flex items-start gap-2 ${optionClass}`}
                                              >
                                                <span className="bg-slate-100 text-[10px] font-bold rounded-full h-4 w-4 inline-flex items-center justify-center shrink-0 mt-0.5">
                                                  {String.fromCharCode(65 + oIdx)}
                                                </span>
                                                <span className="flex-1 font-semibold">{option}</span>
                                              </button>
                                            );
                                          })}
                                        </div>

                                        {syllabusQuizSubmitted && (
                                          <div className={`p-4 rounded-xl text-xs mt-3 ${isCorrect ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                                            <p className="font-extrabold">
                                              {isCorrect ? "✓ Correct Answer" : "✗ Incorrect Answer"}
                                            </p>
                                            <p className="text-[11px] leading-relaxed mt-1 whitespace-pre-wrap font-semibold">
                                              <strong>Tutor Explanation:</strong> {qItem.explanation}
                                            </p>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>

                                <div className="border-t border-slate-150 pt-5 flex items-center justify-between">
                                  <span className="text-xs text-slate-500 font-semibold">
                                    {Object.keys(syllabusQuizAnswers).length} of {currentModule.assessments.length} answered
                                  </span>

                                  {syllabusQuizSubmitted ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSyllabusQuizAnswers({});
                                        setSyllabusQuizSubmitted(false);
                                      }}
                                      className="bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs rounded-xl px-5 py-2.5 cursor-pointer shadow-3xs"
                                    >
                                      Practice Assessment Again
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      disabled={Object.keys(syllabusQuizAnswers).length < currentModule.assessments.length}
                                      onClick={() => setSyllabusQuizSubmitted(true)}
                                      className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold text-xs rounded-xl px-5 py-2.5 cursor-pointer shadow-3xs disabled:cursor-not-allowed"
                                    >
                                      Grade Diagnostic Test
                                    </button>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400 text-xs font-semibold">
                                No interactive module mock assessments mapped.
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })()}

              </div>
            )}

            {/* TAB CONTENT: 3. PRINT REPORT VIEW (Also customized to look amazing as a printed worksheets) */}
            {activeTab === "report" && (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs max-w-4xl mx-auto space-y-6 print:border-none print:shadow-none print:p-0">
                
                {/* Print Banner Actions - Hidden on Print */}
                <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
                  <div className="flex items-start space-x-3 text-xs">
                    <Printer className="h-5 w-5 text-indigo-600 col-span-1 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold text-indigo-950 block">Print Coaching Diagnostic Guide</span>
                      <p className="text-indigo-800 leading-relaxed mt-0.5 font-normal">
                        Generate a printed assessment dossier for classroom instructors. Includes systematic syllabus coverage audits, complete mark grids, and detailed question maps.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={printWorksheet}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg px-4 py-2 flex items-center justify-center space-x-1 px-4 py-2 shadow-xs cursor-pointer select-none whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    <span>Print Dossier Now</span>
                  </button>
                </div>

                {/* Printable Document Core */}
                <div className="space-y-8 text-slate-900 leading-relaxed" id="prep-doc-print">
                  
                  {/* Worksheet Header branding */}
                  <div className="border-b-2 border-indigo-600 pb-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 tracking-wider font-mono">ASSESSMENT INSIGHT STUDY</span>
                        <h2 className="text-2xl font-black tracking-tight text-slate-950 mt-1 uppercase">
                          {analysedResult.paper_metadata.subject} Question Paper Blueprint
                        </h2>
                        <span className="text-sm text-slate-600 block mt-1 font-semibold">
                          CBSE {analysedResult.paper_metadata.class} Exam Board Analyzer - Code {analysedResult.paper_metadata.set_code || "N/A"}
                        </span>
                      </div>
                      <div className="text-right text-xs">
                        <span className="text-xl font-bold block text-indigo-600">PrepAI</span>
                        <span className="text-slate-400 block tracking-wide mt-0.5 font-semibold">BOARD AUDIT ENGINE</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-xs bg-slate-50 p-4 border border-slate-200 rounded-xl leading-normal">
                      <div>
                        <span className="text-slate-400 font-semibold uppercase block text-[9px]">Syllabus/Curriculum</span>
                        <span className="font-bold text-slate-800">CBSE {analysedResult.paper_metadata.class}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold uppercase block text-[9px]">Exam Year Code</span>
                        <span className="font-bold text-slate-800">{analysedResult.paper_metadata.year || "Not Indicated"}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold uppercase block text-[9px]">Maximum Marks weight</span>
                        <span className="font-bold text-slate-800">{analysedResult.paper_metadata.total_marks} Marks</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold uppercase block text-[9px]">Duration / Hours</span>
                        <span className="font-bold text-slate-800">{analysedResult.paper_metadata.duration_mins} Mins ({analysedResult.paper_metadata.duration_mins / 60} Hrs)</span>
                      </div>
                    </div>
                  </div>

                  {/* Syllabus Weightage Diagnosis */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold border-b border-indigo-100 pb-2 flex items-center gap-1.5 uppercase text-indigo-950">
                      <Layers className="h-4.5 w-4.5 text-indigo-600 print:hidden" />
                      1. Syllabus Emphasis Breakdown
                    </h3>
                    <p className="text-xs text-slate-600 font-normal mt-1 leading-normal">
                      The curriculum emphasizes the following main target concepts as mapped against the NCERT textbook outline. Recommended to review these highly-tested chapters first during mock boards preparation.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                      {analysedResult.analysis_summary.most_tested_topics.map((t, i) => {
                        const marks = analysedResult.questions.filter(q => q.topic.toLowerCase() === t.toLowerCase() || q.topic.toLowerCase().includes(t.toLowerCase())).reduce((sum, q) => sum + q.marks, 0);
                        return (
                          <div key={t} className="border border-slate-200 rounded-xl p-3 bg-slate-50 text-xs flex flex-col justify-between">
                            <div>
                              <span className="text-slate-400 font-semibold block uppercase text-[8px] tracking-wider mb-1">Rank {i+1} Core Area</span>
                              <span className="font-bold text-slate-900 leading-normal block">{t}</span>
                            </div>
                            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 mt-3 px-2 py-0.5 rounded border border-indigo-100 w-fit">
                              {marks} Marks Allotted
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Core Diagnostic summary grids */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold border-b border-indigo-100 pb-2 uppercase text-indigo-950">
                      2. Paper Rigor and Complexity Diagnosis
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
                      
                      {/* Difficulty Stats */}
                      <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/40">
                        <span className="font-bold text-slate-800 mb-2 block text-[11px] uppercase tracking-wide">Rigor Splits</span>
                        <table className="w-full text-left font-medium">
                          <tbody>
                            <tr>
                              <td className="py-1">Easy Baseline:</td>
                              <td className="py-1 text-right font-bold text-slate-950">{analysedResult.analysis_summary.difficulty_split.Easy} Questions</td>
                            </tr>
                            <tr>
                              <td className="py-1">Medium Standard:</td>
                              <td className="py-1 text-right font-bold text-slate-900">{analysedResult.analysis_summary.difficulty_split.Medium} Questions</td>
                            </tr>
                            <tr>
                              <td className="py-1">Complex Analytical:</td>
                              <td className="py-1 text-right font-bold text-slate-900">{analysedResult.analysis_summary.difficulty_split.Hard} Questions</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Marks distribution */}
                      <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/40">
                        <span className="font-bold text-slate-800 mb-2 block text-[11px] uppercase tracking-wide">Question Splits</span>
                        <table className="w-full text-left font-medium">
                          <tbody>
                            {Object.entries(analysedResult.analysis_summary.marks_distribution).slice(0, 3).map(([k,v]) => (
                              <tr key={k}>
                                <td className="py-1 uppercase text-[10px]">{k.replace("_", " ")}:</td>
                                <td className="py-1 text-right font-bold text-slate-900">{v} Items</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Bloom stats */}
                      <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/40">
                        <span className="font-bold text-slate-800 mb-2 block text-[11px] uppercase tracking-wide">Primary Cognitive Level</span>
                        <table className="w-full text-left font-medium">
                          <tbody>
                            {Object.entries(analysedResult.analysis_summary.blooms_distribution).slice(0, 3).map(([k,v]) => (
                              <tr key={k}>
                                <td className="py-1">{k} Cognitive Count:</td>
                                <td className="py-1 text-right font-bold text-slate-900">{v} Items</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                    </div>
                  </div>

                  {/* Structured Question Print Outline */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold border-b border-indigo-100 pb-2 uppercase text-indigo-950">
                      3. Question-by-Question Diagnostic blueprint mapping
                    </h3>
                    
                    <div className="overflow-hidden border border-slate-200 rounded-xl text-xs leading-normal">
                      <table className="w-full text-left text-slate-700">
                        <thead className="bg-slate-100 text-slate-950 font-bold uppercase text-[9px] border-b border-slate-200 select-none">
                          <tr>
                            <th className="py-2 px-3 text-center">No.</th>
                            <th className="py-2 px-3">Mark</th>
                            <th className="py-2 px-3">Section</th>
                            <th className="py-2 px-3">Standard NCERT Chapter Topic</th>
                            <th className="py-2 px-3">Rigor</th>
                            <th className="py-2 px-3">Bloom's Tier</th>
                            <th className="py-2 px-3">Syllabus Core Tested Elements</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium">
                          {analysedResult.questions.map((q) => (
                            <tr key={q.q_no} className="hover:bg-slate-50">
                              <td className="py-2.5 px-3 font-bold text-slate-950 text-center">Q{q.q_no}</td>
                              <td className="py-2.5 px-3 text-indigo-700 font-extrabold text-center">{q.marks}M</td>
                              <td className="py-2.5 px-3 uppercase text-center font-semibold">Sec {q.section}</td>
                              <td className="py-2.5 px-3 font-semibold text-slate-900">{q.topic}</td>
                              <td className="py-2.5 px-3 font-semibold text-center">{q.difficulty}</td>
                              <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">{q.blooms_level}</td>
                              <td className="py-2.5 px-3 text-slate-500 leading-normal max-w-xs truncate">
                                {q.keywords.join(", ")}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Print Footer signatures */}
                  <div className="pt-8 border-t border-slate-200 grid grid-cols-2 gap-6 text-[10px] text-slate-400 font-semibold uppercase leading-normal">
                    <div>
                      <span className="block italic text-slate-500">PREPARED BY</span>
                      <span className="font-extrabold text-slate-800 block mt-1">PrepAI Automated Board Analyst System</span>
                      <span className="block mt-0.5">GENERATION LOCAL TIME: {new Date().toLocaleDateString()}</span>
                    </div>
                    <div className="text-right">
                      <span className="block italic text-slate-400 text-[9px] font-medium leading-none mb-1 text-center border-dashed border-b border-slate-200 w-32 ml-auto h-4"></span>
                      <span className="font-bold text-slate-705">COACHING ACADEMIC DIRECTOR SIGNATURE</span>
                    </div>
                  </div>

                </div>

              </div>
            )}

          </div>
        ) : (
          /* Blank Empty Splash state if no result parsed yet */
          <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center space-y-4 print:hidden">
            <div className="h-14 w-14 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto select-none">
              <Brain className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-md font-bold text-slate-900">No Assessment Data Rendered</h3>
              <p className="text-xs text-slate-500 leading-normal max-w-md mx-auto">
                Paste the raw text of a CBSE exam paper into the input area above and click "Extract & Analyze" to generate a comprehensive coaching analytics dashboard.
              </p>
            </div>
          </div>
        )}

      </main>

      {/* Aesthetic Footer Credit - Hidden on Print */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 print:hidden select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 BoardPrep Coaching Systems. All CBSE chapters synced to NCERT guidelines.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-905">Academic Privacy Document</span>
            <span className="text-slate-200">•</span>
            <span className="hover:text-slate-905">Syllabus Calibration Policies</span>
          </div>
        </div>
      </footer>

      {/* Floating XP Toast Notification */}
      {xpToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white rounded-2xl px-5 py-4.5 shadow-2xl flex items-center space-x-3.5 max-w-sm animate-bounce">
          <div className="h-10 w-10 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center font-black text-sm shrink-0 border border-indigo-500/30 animate-pulse select-none">
            ✨
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-black text-indigo-400 tracking-widest uppercase">STUDENT QUEST ACCOMPLISHED</div>
            <div className="text-xs font-extrabold text-slate-100 mt-0.5 leading-snug">{xpToast.reason}</div>
            <div className="text-[10px] text-slate-400 font-bold mt-1">+{xpToast.amount} XP added to your scholar score!</div>
          </div>
        </div>
      )}

    </div>
  );
}

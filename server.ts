import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure Gemini agent is registered
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Sample analysis to serve as a high-quality fallback or immediate demo
const sampleCBSEClass10Science = {
  "paper_metadata": {
    "subject": "Science",
    "class": "Class 10",
    "year": 2024,
    "set_code": "31/1/1",
    "total_marks": 80,
    "duration_mins": 180
  },
  "questions": [
    {
      "q_no": "1",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "Chemical Reactions and Equations",
      "question_type": "MCQ",
      "keywords": ["Displacement reaction", "Reactivity series", "Iron oxide"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "2",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "Acids, Bases and Salts",
      "question_type": "MCQ",
      "keywords": ["pH scale", "Acidic nature", "Neutralization"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "3",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "Metals and Non-metals",
      "question_type": "MCQ",
      "keywords": ["Amphoteric oxides", "Aluminum oxide", "Zinc oxide"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "4",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Carbon and its Compounds",
      "question_type": "MCQ",
      "keywords": ["Isomerism", "Butane isomers", "Saturated hydrocarbons"],
      "blooms_level": "Analyze"
    },
    {
      "q_no": "5",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "Life Processes",
      "question_type": "MCQ",
      "keywords": ["Photosynthesis", "Chlorophyll", "Stomatal pore"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "6",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Control and Coordination",
      "question_type": "MCQ",
      "keywords": ["Plant hormones", "Auxin", "Phototropism"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "7",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "How do Organisms Reproduce?",
      "question_type": "MCQ",
      "keywords": ["Asexual reproduction", "Binary fission", "Amoeba"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "8",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Light - Reflection and Refraction",
      "question_type": "MCQ",
      "keywords": ["Refractive index", "Snell's law", "Glass slab"],
      "blooms_level": "Apply"
    },
    {
      "q_no": "9",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "The Human Eye and the Colorful World",
      "question_type": "MCQ",
      "keywords": ["Myopia", "Concave lens", "Power of lens"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "10",
      "section": "A",
      "marks": 1,
      "difficulty": "Hard",
      "topic": "Electricity",
      "question_type": "MCQ",
      "keywords": ["Resistivity", "Series circuit", "Ohm's law"],
      "blooms_level": "Apply"
    },
    {
      "q_no": "11",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "Magnetic Effects of Electric Current",
      "question_type": "MCQ",
      "keywords": ["Field lines", "Solenoid", "Electromagnet"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "12",
      "section": "A",
      "marks": 1,
      "difficulty": "Easy",
      "topic": "Our Environment",
      "question_type": "MCQ",
      "keywords": ["Trophic levels", "Decomposers", "Ecosystem flow"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "13",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Life Processes",
      "question_type": "Assertion-Reason",
      "keywords": ["Renal filtration", "Glomerulus", "Urea excretion"],
      "blooms_level": "Analyze"
    },
    {
      "q_no": "14",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Heredity and Evolution",
      "question_type": "Assertion-Reason",
      "keywords": ["Monohybrid cross", "F2 generation", "Mendelian genetics"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "15",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Acids, Bases and Salts",
      "question_type": "Assertion-Reason",
      "keywords": ["Bleaching powder", "Calcium oxychloride", "Chlor-alkali process"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "16",
      "section": "A",
      "marks": 1,
      "difficulty": "Medium",
      "topic": "Electricity",
      "question_type": "Assertion-Reason",
      "keywords": ["Joule's heating effect", "Fuse wire", "Melting point"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "17",
      "section": "B",
      "marks": 2,
      "difficulty": "Medium",
      "topic": "Chemical Reactions and Equations",
      "question_type": "VSA",
      "keywords": ["Balanced chemical equation", "Combination reaction", "Calcium carbonate"],
      "blooms_level": "Apply"
    },
    {
      "q_no": "18",
      "section": "B",
      "marks": 2,
      "difficulty": "Medium",
      "topic": "Control and Coordination",
      "question_type": "VSA",
      "keywords": ["Synapse", "Neurotransmitters", "Nerve impulse"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "19",
      "section": "B",
      "marks": 2,
      "difficulty": "Easy",
      "topic": "Our Environment",
      "question_type": "VSA",
      "keywords": ["Biodegradable waste", "Decomposition", "Microorganisms"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "20",
      "section": "B",
      "marks": 2,
      "difficulty": "Medium",
      "topic": "Light - Reflection and Refraction",
      "question_type": "VSA",
      "keywords": ["Concave mirror", "Virtual image", "Magnification"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "21",
      "section": "B",
      "marks": 2,
      "difficulty": "Medium",
      "topic": "Carbon and its Compounds",
      "question_type": "VSA",
      "keywords": ["Homologous series", "Functional groups", "Alkanes"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "22a",
      "section": "C",
      "marks": 3,
      "difficulty": "Medium",
      "topic": "Metals and Non-metals",
      "question_type": "SA",
      "keywords": ["Roasting", "Calcination", "Carbonate ores"],
      "blooms_level": "Analyze"
    },
    {
      "q_no": "22b",
      "section": "C",
      "marks": 3,
      "difficulty": "Medium",
      "topic": "Metals and Non-metals",
      "question_type": "SA",
      "keywords": ["Thermite reaction", "Aluminum reduction", "Railway joints"],
      "blooms_level": "Apply"
    },
    {
      "q_no": "23",
      "section": "C",
      "marks": 3,
      "difficulty": "Medium",
      "topic": "Life Processes",
      "question_type": "SA",
      "keywords": ["Aerobic respiration", "Anaerobic respiration", "Mitochondria"],
      "blooms_level": "Analyze"
    },
    {
      "q_no": "24",
      "section": "C",
      "marks": 3,
      "difficulty": "Hard",
      "topic": "Electricity",
      "question_type": "SA",
      "keywords": ["Parallel combination", "Equivalent resistance", "Household circuits"],
      "blooms_level": "Analyze"
    },
    {
      "q_no": "25",
      "section": "C",
      "marks": 3,
      "difficulty": "Medium",
      "topic": "Magnetic Effects of Electric Current",
      "question_type": "SA",
      "keywords": ["Force on conductor", "Fleming's Left Hand Rule", "Magnetic field"],
      "blooms_level": "Apply"
    },
    {
      "q_no": "26",
      "section": "C",
      "marks": 3,
      "difficulty": "Hard",
      "topic": "Heredity and Evolution",
      "question_type": "SA",
      "keywords": ["Mendelian ratio", "Diheaded cross", "Law of segregation"],
      "blooms_level": "Evaluate"
    },
    {
      "q_no": "27",
      "section": "D",
      "marks": 5,
      "difficulty": "Hard",
      "topic": "Acids, Bases and Salts",
      "question_type": "LA",
      "keywords": ["Chlor-alkali process", "Sodium hydroxide", "Uses of chlorine"],
      "blooms_level": "Understand"
    },
    {
      "q_no": "28",
      "section": "D",
      "marks": 5,
      "difficulty": "Hard",
      "topic": "How do Organisms Reproduce?",
      "question_type": "LA",
      "keywords": ["Female reproductive system", "Fertilization", "Placenta"],
      "blooms_level": "Remember"
    },
    {
      "q_no": "29",
      "section": "D",
      "marks": 5,
      "difficulty": "Hard",
      "topic": "Light - Reflection and Refraction",
      "question_type": "LA",
      "keywords": ["Lens formula", "Convex lens description", "Ray diagram"],
      "blooms_level": "Create"
    },
    {
      "q_no": "30",
      "section": "E",
      "marks": 4,
      "difficulty": "Medium",
      "topic": "Carbon and its Compounds",
      "question_type": "Case-based",
      "keywords": ["Esterification", "Saponification", "Ethanol oxidation"],
      "blooms_level": "Analyze"
    },
    {
      "q_no": "31",
      "section": "E",
      "marks": 4,
      "difficulty": "Medium",
      "topic": "How do Organisms Reproduce?",
      "question_type": "Case-based",
      "keywords": ["Contraceptive methods", "Sex ratio", "STD awareness"],
      "blooms_level": "Evaluate"
    },
    {
      "q_no": "32",
      "section": "E",
      "marks": 4,
      "difficulty": "Medium",
      "topic": "The Human Eye and the Colorful World",
      "question_type": "Case-based",
      "keywords": ["Rainbow formation", "Dispersion of light", "Atmospheric refraction"],
      "blooms_level": "Understand"
    }
  ],
  "analysis_summary": {
    "total_questions": 32,
    "marks_distribution": {
      "1_mark": 16,
      "2_mark": 5,
      "3_mark": 7,
      "4_mark": 3,
      "5_mark": 3
    },
    "difficulty_split": {
      "Easy": 7,
      "Medium": 16,
      "Hard": 9
    },
    "most_tested_topics": [
      "Light - Reflection and Refraction",
      "Electricity",
      "Carbon and its Compounds"
    ],
    "blooms_distribution": {
      "Remember": 8,
      "Understand": 11,
      "Apply": 5,
      "Analyze": 5,
      "Evaluate": 2,
      "Create": 1
    }
  }
};

const sampleSyllabus = {
  "syllabus_metadata": {
    "subject_name": "Data Structures & Algorithms (CS-301)",
    "degree_level": "B.Tech Computer Science (3rd Sem)",
    "total_units": 2
  },
  "modules": [
    {
      "unit_no": "Unit I",
      "unit_title": "Linear Data Structures & Complexity Balance",
      "summary_brief": "Investigates contiguous vs linked lists, stacks, queues, and asymptotic metrics for runtime modeling.",
      "classes": [
        {
          "class_no": "Class 1.1",
          "topic": "Linked Lists (Singly & Doubly) and Traversals",
          "lecture_brief": "A Linked List is a linear data representation where memory is allocated dynamically as non-contiguous nodes. Each node stores a data element and a reference ('next') to the succeeding node. Basic operations include traversal (looping), insertion, and deletion. Traverse takes absolute O(N) time since we must walk sequentially from the head node.",
          "key_takeaways": [
            "Dynamic memory allocation eliminates the need to declare arrays with preset sizes.",
            "Deletions and insertions at known pointers run in O(1) constant time, unlike heavy array shifting.",
            "Retrieving elements by index requires O(N) linear time since sequential traversal is mandatory."
          ]
        },
        {
          "class_no": "Class 1.2",
          "topic": "Stacks, Queues, & Infix to Postfix parsing",
          "lecture_brief": "Stacks operate on LIFO (Last In First Out) principle using push/pop operations. Queues utilize FIFO (First In First Out) structures. Stacks are heavily utilized in compiler parenthesis matching, expression parsing (converting infix mathematical declarations like `A + B * C` to postfix format `A B C * +`), and recursion tracking.",
          "key_takeaways": [
            "Stacks are fundamental in CPU recursion, subroutine tracing, and back-button history structures.",
            "Queues serve as buffering pipes for asynchronous job schedulers and message pools."
          ]
        }
      ],
      "assessments": [
        {
          "q_no": "1",
          "question": "What is the time complexity of deleting the first node (head) of a Singly Linked List of size N?",
          "options": [
            "A) O(1)",
            "B) O(log N)",
            "C) O(N)",
            "D) O(N log N)"
          ],
          "correct_option_idx": 0,
          "explanation": "Deleting the head node only requires updating the head pointer to point to 'head.next', which is an O(1) constant time instruction."
        },
        {
          "q_no": "2",
          "question": "Which of the following data structures is most suitable for evaluating matching braces, parenthesis, and function scopes in compiler tokenizers?",
          "options": [
            "A) Queue",
            "B) Stack",
            "C) Binary Search Tree",
            "D) Hash Table"
          ],
          "correct_option_idx": 1,
          "explanation": "Stacks are perfectly suited for nested matches. As opening brackets are read they are pushed onto the Stack; closing brackets pop and verify symmetry."
        }
      ]
    },
    {
      "unit_no": "Unit II",
      "unit_title": "Trees & Hierarchical Binary Search Trees (BST)",
      "summary_brief": "Covers hierarchical nodes, binary search rules, tree traversal sequences (in-order, pre-order, post-order), and balanced search properties.",
      "classes": [
        {
          "class_no": "Class 2.1",
          "topic": "Binary Search Tree (BST) Ordering Laws and Rotations",
          "lecture_brief": "A Binary Search Tree dictates that for any node N, all values in its left subtree must be less than N, and all values in its right subtree must be greater than N. Performing an In-Order traversal (Left, Root, Right) of a BST always prints values in sorted ascending order. Skewed binary search trees behave like single lists and lose O(log N) search speeds.",
          "key_takeaways": [
            "In-Order traversal on a BST yields elements sorted in strictly ascending order.",
            "Average search, insertion, and deletion run in O(log N) but skewing degrades it to O(N).",
            "Height-balanced trees (like AVL or Red-Black trees) prevent skews with rotational pivots."
          ]
        }
      ],
      "assessments": [
        {
          "q_no": "3",
          "question": "Which node traversal sequence of a Binary Search Tree produces items in strictly ascending, sorted order?",
          "options": [
            "A) Pre-order",
            "B) In-order",
            "C) Post-order",
            "D) Level-order"
          ],
          "correct_option_idx": 1,
          "explanation": "The In-order traversal visits nodes in the order Left-Root-Right, which visits elements from lowest to highest in a standard BST."
        }
      ]
    }
  ]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser with 15MB limit for large textbook transcripts or PDF pastes
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true, limit: "15mb" }));

  // API Check Endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", api_configured: !!ai });
  });

  // Serve Sample Data immediately as a helper
  app.get("/api/sample", (req, res) => {
    res.json(sampleCBSEClass10Science);
  });

  // Serve Sample Syllabus Data
  app.get("/api/sample-syllabus", (req, res) => {
    res.json(sampleSyllabus);
  });

  // Post endpoint for analyzing subject syllabus
  app.post("/api/analyze-syllabus", async (req, res) => {
    const { syllabusText } = req.body;

    if (!syllabusText || syllabusText.trim().length === 0) {
      return res.status(400).json({ error: "No syllabus text provided." });
    }

    if (!ai) {
      return res.json(sampleSyllabus);
    }

    try {
      const prompt = `You are PrepAI Syllabus Expert, designed to extract structured learning plans and lectures from any subject syllabus (e.g. B.Tech, B.Arch, LLB, CBSE, medicine, degrees, certifications, and higher education courses).

Analyze the raw academic syllabus text provided below:
--- RAW SYLLABUS TEXT START ---
${syllabusText}
--- RAW SYLLABUS TEXT END ---

Extract structured units/modules, create 2 beautiful high-yield lecture briefings ('classes') for each unit, and draft 2 relevant multiple choice questions ('assessments') for each unit.

Output your response strictly as valid JSON following this schema:
{
  "syllabus_metadata": {
    "subject_name": "string (Subject/Course name, e.g., Constitutional Law, Object Oriented Programming, Calculus)",
    "degree_level": "string (Degree, level or target class, e.g., B.Tech Computer Science 3rd Sem, LLB 1st Year, Class 12 CBSE)",
    "total_units": number (total count of units/modules parsed)
  },
  "modules": [
    {
      "unit_no": "string (e.g., Unit I, Module 1, Chapter 1)",
      "unit_title": "string (Title of this unit module)",
      "summary_brief": "string (brief 1-2 sentence overview of this module's scope)",
      "classes": [
        {
          "class_no": "string (e.g., Class 1.1, Lesson 1.2)",
          "topic": "string (Specific concept/lecture topic name)",
          "lecture_brief": "string (A complete, detailed study brief/lesson overview explaining the core theory, rules, principles, formulas, definitions, or algorithms of this topic. Make it educational, rich, and high yield for exams)",
          "key_takeaways": ["array of 2-3 key takeaway bullet items summarizing insertion rules, laws, or formulas"]
        }
      ],
      "assessments": [
        {
          "q_no": "string (e.g., 1, 2, 3)",
          "question": "string (A targeted MCQ testing understanding of this module's concepts)",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correct_option_idx": number (0 for Option A, 1 for Option B, 2 for Option C, 3 for Option D),
          "explanation": "string (A comprehensive, reassuring explanation teaching why the option is correct)"
        }
      ]
    }
  ]
}

CRITICAL RULES:
- The syllabus may belong to ANY course field (B.Tech, B.Arch, LLB, Medicine/MBBS, Commerce, Arts, Certifications, etc.). Adjust your vocabulary, definitions, and lecture complexity appropriately!
- Ensure 'classes' lecturing briefs are substantial, highly informative, and easy to study.
- Ensure 'assessments' contain clear, correct single choices with detailed, tutor-grade feedback.
- Return ONLY valid JSON and absolutely nothing else. No markdown wraps. Ensure all brackets are perfectly closed. Use the model gemini-3.5-flash with responseMimeType: "application/json".`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.1,
          systemInstruction: "You are PrepAI Syllabus Expert, designed exclusively to analyze academic syllabi and output beautiful classroom modules in the requested strict JSON structure. Always return valid parsed JSON.",
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response content generated by Gemini AI.");
      }

      let cleanText = text.trim();
      if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/^```json\s*/, "");
        cleanText = cleanText.replace(/^```\s*/, "");
        cleanText = cleanText.replace(/\s*```$/, "");
      }
      cleanText = cleanText.trim();

      const parsedJSON = JSON.parse(cleanText);
      res.json(parsedJSON);

    } catch (err: any) {
      console.error("Gemini Syllabus API Error Analysis:", err);
      res.status(500).json({
        error: "Failed to analyze syllabus correctly or invalid format returned by AI.",
        details: err.message || String(err),
        fallback: sampleSyllabus
      });
    }
  });

  // Post endpoint which contacts Gemini API to safely analyze paper
  app.post("/api/analyze", async (req, res) => {
    const { paperText, files } = req.body;

    if ((!paperText || paperText.trim().length === 0) && (!files || files.length === 0)) {
      return res.status(400).json({ error: "No question paper text or visual files provided." });
    }

    if (!ai) {
      return res.status(403).json({
        error: "GEMINI_API_KEY is not configured in the application Secrets. Please add the Gemini API key in Settings > Secrets to enable live AI analysis.",
        fallbackData: sampleCBSEClass10Science
      });
    }

    try {
      const prompt = `You are PrepAI, a professional academic paper analysis system designed to extract deep high-fidelity structured analysis from ANY question paper (including Class 10/12 school boards, university-level sciences & humanities, B.Tech and engineering courses, Law/LLB, Medicine/MBBS, and state/national level exams written in regional Indian or international scripts).

Your analysis must handle the following nuances seamlessly and dynamically:

1. REGIONAL LANGUAGES & LITERATURE (Malayalam, Hindi, English, Sanskrit, etc.):
   - If the paper script is in a non-Latin format (like Malayalam, Devanagari/Hindi, Tamil, etc.), look at grammar (സന്ധികൾ, समास), comprehension passages, poetry, or matching subquestions.
   - TO PREVENT UI CRASHES: You MUST translate/transliterate the 'subject' name, 'topic' name, 'keywords', and 'blooms_level' into clean, professional, concise standard English (e.g. subject: "Malayalam", topic: "Grammar - Participle Sandhi", keywords: ["Vowel Elision", "Regional Grammar"]). Any other fields can stay bilingual or translated.
2. MATHEMATICS & QUANTITATIVE STEM (CBSE Boards, Calculus, Linear Algebra, discrete math, statistics):
   - EVERY equation, fraction simplify, solve for x, geometry proof, calculation, integration limit, or derivative is a valid question. Do NOT skip them because they are written in equations.
   - Assign appropriate, standard mathematical topic names (e.g., 'Calculus - Integration', 'Linear Algebra - Matrices', 'Algebra - Quadratic Equations', 'Trigonometry', 'Coordinate Geometry', 'Probability & Statistics').
   - If marks are omitted near questions, logically assign them based on traditional exams (e.g., MCQ = 1 mark, short proof/solve = 2 or 3 marks, long derivation/evaluation = 4 or 5 marks) so counts are never zero.
3. B.TECH ENGINEERING & TECH-HEAVY SUBJECTS (Computer Science, Mechanical, Civil, Electrical):
   - Map complex engineering concepts to high-yield core curriculum topics in English (e.g. 'Data Structures - Graphs', 'Theory of Computation - Finite Automata', 'Fluid Dynamics - Bernoulli Principle', 'Compiler Design - Parsing').
4. SPARSE & FRAGMENTED EXTRACTION ASSURANCE:
   - If spacing is fragmented (e.g., "Q 1 . f i n d  v a l u e  o f  x"), reconstruct the characters sequentially before analysis.
   - The 'questions' array and 'total_questions' MUST NEVER be empty (0 or null) if the raw context contains any readable characters or if visual files are shared. If no questions can be found explicitly, divide the text paragraphs or visual sections into distinct question items (e.g., "Q1", "Q2") and analyze them.
5. GRAPHICS, CIRCUITS & MATHEMATICAL VECTORS EXAM SCANNING:
   - You may be supplied with inlineData files containing scanned question images, screenshots, handwritten sheets, engineering diagrams/electrical circuits, logic gates, free body diagrams, or custom mathematical symbols and vector formats.
   - Analyze all visual content, figures, electrical schematics (e.g. resistor loops, voltage sources), or mechanics, and describe them in the question description or subquestions with standard English.
   - Reconstruct all formulas, equations, limits, matrices, or fractions from these visual sheets accurately into standard text annotations.

Raw text context to analyze:
--- QUESTION PAPER TEXT START ---
${paperText || ""}
--- QUESTION PAPER TEXT END ---

Extract structured analysis matching this JSON schema exactly:
{
  "paper_metadata": {
    "subject": "string - like Mathematics, Malayalam, English, Computer Science, Civics, Constitutional Law, Fluid Mechanics etc.",
    "class": "string - e.g. Class 10, B.Tech 3rd Semester, LLB 1st Year, MBBS, etc.", 
    "year": "number - like 2024, 2023, 2022 etc. Use null if not specified.",
    "set_code": "string or null - if mentioned like 55/1/1 or Code A",
    "total_marks": "number - sum of all question marks in this paper",
    "duration_mins": "number - total exam writing duration in minutes (e.g., 3 hours = 180, 2.5 hours = 150)"
  },
  "questions": [
    {
      "q_no": "string - the question number such as 1, 2, 3, 17a, 17b. Be precise.",
      "section": "string - A, B, C, D, E or section category",
      "marks": "number - marks allotted specifically to this item",
      "difficulty": "string - 'Easy', 'Medium', 'Hard'",
      "topic": "string - curriculum chapter or concept tested in English (e.g. 'Calculus - Integration', 'Grammar - Sandhi', 'Constitutional Law - Article 21')",
      "question_type": "string - 'MCQ', 'VSA' (Very Short Answer), 'SA' (Short Answer), 'LA' (Long Answer), 'Case-based', 'Assertion-Reason'",
      "keywords": ["array of 2-4 key technical terms, theories, concepts, or formulas tested. Must be in English"],
      "blooms_level": "string - 'Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'"
    }
  ],
  "analysis_summary": {
    "total_questions": "number - count of all questions including sub-parts analyzed (MUST match questions array length)",
    "marks_distribution": {
      "1_mark": "number - count of questions of 1 mark",
      "2_mark": "number - count of questions of 2 marks",
      "3_mark": "number - count of questions of 3 marks",
      "4_mark": "number - count of questions of 4 marks",
      "5_mark": "number - count of questions of 5 marks (or more)"
    },
    "difficulty_split": {
      "Easy": "number - total count of Easy questions",
      "Medium": "number - total count of Medium questions",
      "Hard": "number - total count of Hard questions"
    },
    "most_tested_topics": ["array of exactly top 3 unique topic names in English by total weightage of marks"],
    "blooms_distribution": {
      "Remember": "number - count of Remember questions",
      "Understand": "number - count of Understand questions",
      "Apply": "number - count of Apply questions",
      "Analyze": "number - count of Analyze questions (use 0 if none)",
      "Evaluate": "number - count of Evaluate questions (use 0 if none)",
      "Create": "number - count of Create questions (use 0 if none)"
    }
  }
}

CRITICAL RULES:
1. NEVER return an empty questions array. Sum up the provided context into distinct question nodes.
2. Subject, Topic, Keywords, and Blooms Level MUST be returned in professional, clean, concise English so the UI dashboard renders and groups metrics seamlessly.
3. In Mathematics or technical exams, treat every algebraic sum/proof/equation/algorithm as a valid question.
4. Total marks must equal the sum of all individual question marks, and summaries in analysis_summary must match the sums perfectly.
5. Return ONLY clean, valid JSON matching the schema, with no markdown code block wraps ('\`\`\`json') or surrounding conversation.`;

      const contentsParts: any[] = [
        { text: prompt }
      ];

      if (files && Array.isArray(files)) {
        for (const file of files) {
          if (file.base64 && file.mimeType) {
            contentsParts.push({
              inlineData: {
                data: file.base64,
                mimeType: file.mimeType
              }
            });
          }
        }
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: contentsParts },
        config: {
          responseMimeType: "application/json",
          temperature: 0.05,
          systemInstruction: "You are PrepAI, and you must extract questions from any subject paper (including Maths with equations and vectors, regional sciences, engineering B.Tech syllabi, hand-drawn circuits, or scanned photos) into the exact JSON schema provided, translating topics & structural fields strictly to English. Output only pure JSON.",
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response content generated by Gemini AI.");
      }

      // Clean Gemini Output if there's markdown code block wrappers
      let cleanText = text.trim();
      if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/^```json\s*/, "");
        cleanText = cleanText.replace(/^```\s*/, "");
        cleanText = cleanText.replace(/\s*```$/, "");
      }
      cleanText = cleanText.trim();

      const parsedJSON = JSON.parse(cleanText);
      res.json(parsedJSON);

    } catch (err: any) {
      console.error("Gemini API Error Analysis:", err);
      res.status(500).json({
        error: "Failed to analyze paper correctly or invalid format returned by AI.",
        details: err.message || String(err)
      });
    }
  });

  // Exhaustive Fallbacks for Offline Testing or when Live API Key is absent
  const fallbackModelPaper = {
    "paper_metadata": {
      "subject": "Science (Model Draft)",
      "class": "Class 10",
      "total_marks": 80,
      "duration_mins": 180,
      "year": 2026,
      "title": "PrepAI Ideal Science Model Question Paper"
    },
    "sections": [
      {
        "name": "Section A (Multiple Choice Questions)",
        "instruction": "Section A consists of multiple choice questions carrying 1 mark each. Choose the most appropriate option.",
        "questions": [
          {
            "q_no": "1",
            "marks": 1,
            "question_text": "What happens when dilute hydrochloric acid is added to iron filings? Choose the correct option.",
            "options": [
              "A) Hydrogen gas and iron chloride are produced.",
              "B) Chlorine gas and iron hydroxide are produced.",
              "C) No reaction takes place.",
              "D) Iron salt and water are produced."
            ],
            "topic": "Chemical Reactions and Equations",
            "solution": "A - Hydrogen gas and iron chloride are produced. Equation: Fe (s) + 2HCl (aq) → FeCl2 (aq) + H2 (g)"
          },
          {
            "q_no": "2",
            "marks": 1,
            "question_text": "Which of the following organic compounds is a saturated hydrocarbon with an isomer of butane?",
            "options": [
              "A) Propane",
              "B) 2-Methylpropane (Isobutane)",
              "C) Ethene",
              "D) 2-Butyne"
            ],
            "topic": "Carbon and its Compounds",
            "solution": "B - 2-methylpropane is a branched-chain saturated hydrocarbon and is a structural isomer of butane (C4H10)."
          },
          {
            "q_no": "3",
            "marks": 1,
            "question_text": "An object is placed at a distance of 10 cm in front of a convex mirror of focal length 15 cm. The position and nature of the image is:",
            "options": [
              "A) Virtual, upright, at 6 cm behind the mirror",
              "B) Real, inverted, at 6 cm behind the mirror",
              "C) Virtual, upright, at 30 cm behind the mirror",
              "D) Real, inverted, at 30 cm in front of the mirror"
            ],
            "topic": "Light - Reflection and Refraction",
            "solution": "A - Convex mirrors always form virtual and upright images. Using mirror formula 1/f = 1/v + 1/u, we get 1/15 = 1/v + 1/(-10) => 1/v = 1/15 + 1/10 = 5/30 = 2/6. Thus v = +6 cm."
          },
          {
            "q_no": "4",
            "marks": 1,
            "question_text": "Amphoteric oxides like Aluminum Oxide react with strong sodium hydroxide to yield:",
            "options": [
              "A) Sodium Aluminate and Hydrogen gas",
              "B) Sodium Aluminate and Water",
              "C) Aluminum hydroxide precipitate",
              "D) Sodium Oxide and Aluminum salt"
            ],
            "topic": "Metals and Non-metals",
            "solution": "B - Sodium Aluminate and Water. Equation: Al2O3 + 2NaOH → 2NaAlO2 + H2O."
          }
        ]
      },
      {
        "name": "Section B (Very Short Answer)",
        "instruction": "Very short answer questions of 2 marks each. Answer in 30-50 words.",
        "questions": [
          {
            "q_no": "5",
            "marks": 2,
            "question_text": "State two main reasons why copper wires are commonly used for domestic electrical power transmission.",
            "topic": "Electricity",
            "solution": "1. Copper has exceptionally low electrical resistivity, minimizing heat energy loss (I2R energy loss). 2. Copper is highly ductile and durable, allowing it to be easily drawn into flexible wires suitable for conduit piping."
          },
          {
            "q_no": "6",
            "marks": 2,
            "question_text": "What is synapse? Explain what happens to chemical signals on encountering a synapse.",
            "topic": "Control and Coordination",
            "solution": "A synapse is the microscopic gap between terminal branches of one neuron and the dendrites of the next. Chemical neurotransmitters are released by the synaptic knob, diffusing across the gap, triggering a fresh electrical impulse in the next neuron."
          }
        ]
      },
      {
        "name": "Section C (Short Answer Questions)",
        "instruction": "Short answer questions of 3 marks each. Answer in 50-80 words.",
        "questions": [
          {
            "q_no": "7",
            "marks": 3,
            "question_text": "Explain why the color of copper sulfate solution changes when an iron nail is dipped in it. Write the balanced chemical equation representing this behavior.",
            "topic": "Chemical Reactions and Equations",
            "solution": "Iron is more reactive than copper according to the activity series. Iron displaces copper from copper sulfate solution to create light-green ferrous sulfate, causing the blue copper sulfate color to fade. Balanced equation: Fe (s) + CuSO4 (aq) → FeSO4 (aq) + Cu (s)."
          },
          {
            "q_no": "8",
            "marks": 3,
            "question_text": "What is focal length? A concave lens has focal length of 15 cm. At what distance should the object from the lens be placed so that it forms an image at 10 cm from the lens?",
            "topic": "Light - Reflection and Refraction",
            "solution": "Focal length is the distance between the optical center and the principal focus. Lens Formula: 1/f = 1/v - 1/u. For a concave lens, f = -15 cm, v = -10 cm (virtual image). Thus: 1/(-15) = 1/(-10) - 1/u => 1/u = -1/10 + 1/15 = (-3 + 2)/30 = -1/30. Thus, object distance u = -30 cm (30 cm in front of the lens)."
          }
        ]
      },
      {
        "name": "Section D (Long Answer Questions)",
        "instruction": "Long answer questions of 5 marks each. Support with neat diagrams and chemical formulas.",
        "questions": [
          {
            "q_no": "9",
            "marks": 5,
            "question_text": "Explain the electrolysis of water with a labeled diagnostic schematic. Why is the volume of gas collected at one electrode double that of the other? Identify these gases.",
            "topic": "Chemical Reactions and Equations",
            "solution": "1. Water (H2O) contains Hydrogen and Oxygen in 2:1 ratio by volume. 2. During electrolysis: 2H2O → 2H2 (collected at Cathode) + O2 (collected at Anode). 3. Therefore, the volume of hydrogen collected at the cathode is exactly double the volume of oxygen collected at the anode."
          }
        ]
      }
    ]
  };

  const fallbackQuiz = [
    {
      "q_no": "1",
      "question": "Which of the following displacement reactions will occur successfully based on the reactivity series?",
      "options": [
        "Copper reacting with Ferrous Sulfate solution",
        "Zinc reacting with Magnesium Sulfate solution",
        "Iron reacting with Copper Sulfate solution",
        "Silver reacting with Sodium Chloride solution"
      ],
      "correctAnswer": 2,
      "explanation": "Iron is placed above Copper in the reactivity series, meaning it is more reactive and can displace copper from copper sulfate. Copper, safety-wise, cannot displace iron.",
      "topic": "Chemical Reactions and Equations"
    },
    {
      "q_no": "2",
      "question": "An electrical device of resistance 110 ohms is connected to a 220V power line. What is the current flowing through it?",
      "options": [
        "0.5 Amperes",
        "1.0 Amperes",
        "2.0 Amperes",
        "4.0 Amperes"
      ],
      "correctAnswer": 2,
      "explanation": "According to Ohm's Law: V = I * R => I = V / R. Here, potential difference V = 220V and R = 110 ohms. Therefore, current I = 220 / 110 = 2 Amperes.",
      "topic": "Electricity"
    },
    {
      "q_no": "3",
      "question": "Which functional group is characterized by a carbon oxygen double bond where the carbon is additionally linked to at least two other carbons?",
      "options": [
        "Aldehyde",
        "Carboxylic Acid",
        "Ketone",
        "Alcohol"
      ],
      "correctAnswer": 2,
      "explanation": "Ketones contain a carbonyl group (>C=O) bonded to two carbon atoms. Aldehydes differ because their carbonyl carbon is bonded to at least one hydrogen atom.",
      "topic": "Carbon and its Compounds"
    },
    {
      "q_no": "4",
      "question": "Where does fertilization take place inside the female human reproductive system?",
      "options": [
        "In the Uterus",
        "In the Ovary",
        "In the Fallopian tube (Oviduct)",
        "In the Vagina"
      ],
      "correctAnswer": 2,
      "explanation": "Human fertilization normally occurs in the Fallopian tube (Oviduct), where the sperm encounters the egg. The zygote then migrates to the uterus for implantation.",
      "topic": "How do Organisms Reproduce?"
    },
    {
      "q_no": "5",
      "question": "What kind of lens is required to correct a hypermetropic (farsighted) eye?",
      "options": [
        "Concave lens of suitable focal length",
        "Convex lens of suitable focal length",
        "Bifocal cylindrical lens",
        "Plano-concave diverging lens"
      ],
      "correctAnswer": 1,
      "explanation": "Hypermetropia is corrected using a convex (converging) lens. This lens helps focus incoming light rays exactly onto the retina, rather than behind the emotional plane.",
      "topic": "The Human Eye and the Colorful World"
    }
  ];

  const fallbackNotes = [
    {
      "topic": "Chemical Reactions and Equations",
      "sections": [
        {
          "title": "1. Key Reaction Types and Balanced Equations",
          "content": "Balanced chemical equations satisfy the **Law of Conservation of Mass** (total mass of reactants equals the total mass of products). Here are the primary high-yield types tested heavily in board exams:\n\n*   **Combination Reaction:** Two reactants combine to yield a single product.\n    *   Slaking of Lime: `CaO (s) + H2O (l) → Ca(OH)2 (aq) + Heat` (Exothermic energy release).\n*   **Decomposition Reactions:** A single compound splits into multiple simpler products. Highly important to remember:\n    *   `Thermal Decomposition (Ferrous Sulfate):` `2FeSO4 (s) + Heat (Green) → Fe2O3 (s) (Reddish Brown) + SO2 (g) + SO3 (g)` (Sufurous gas smell).\n    *   `Photolytic Decomposition (Silver Chloride):` `2AgCl (s) (White) + Sunlight → 2Ag (s) (Grey) + Cl2 (g)` (Used in classic monochrome photography)."
        },
        {
          "title": "2. Double Displacement Precipitation Mechanics",
          "content": "Double displacement reactions occur where two ionic compounds swap atoms to produce a precipitate or water, signaling high-fidelity double ion transport:\n\n*   `Sodium Sulfate and Barium Chloride:` `Na2SO4 (aq) + BaCl2 (aq) → BaSO4 (s) ↓ (Dense White Precipitate) + 2NaCl (aq)`."
        },
        {
          "title": "3. Critical Exam Hints & Shortcuts",
          "content": "*   **Cleaning Magnesium:** Mg is highly reactive and builds a protective basic magnesium carbonate cover when reacting with atmospheric moisture.Tutors advise using sandpaper to clean this shield beforehand to achieve clean ignition.\n*   **Amphoteric Oxides:** Aluminium Oxide (`Al2O3`) and Zinc Oxide (`ZnO`) are unique: they react with both strong acids (`HCl`) and strong bases (`NaOH`) to create corresponding metal salts and water molecules."
        }
      ],
      "masteryQuestions": [
        {
          "q": "Why is the respiration process labeled as exothermic in cell biochemistry?",
          "ans": "During cellular respiration, glucose is oxidized in the presence of oxygen within mitochondria, yielding carbon dioxide, water, and releasing a massive amount of chemical energy stored as ATP (Adenosine Triphosphate), making it highly exothermic."
        },
        {
          "q": "Balance this direct statement: 'Barium chloride reacts with aluminum sulfate to give aluminum chloride and a precipitate of barium sulfate.'",
          "ans": "3BaCl2 (aq) + Al2(SO4)3 (aq) → 2AlCl3 (aq) + 3BaSO4 (s) ↓"
        }
      ]
    },
    {
      "topic": "Electricity",
      "sections": [
        {
          "title": "1. Ohm's Law and Underlying Physical Hypotheses",
          "content": "Ohm's Law states that the current (`I`) traversing a metallic resistor is directly proportional to potential difference (`V`) applied across its edges, assuming ambient temperatures remain fully fixed:\n\n`V = I * R`, where `R` defines Electrical Resistance (measured in Ohm Ω)."
        },
        {
          "title": "2. Multi-Variable Dependencies of Resistance & Resistivity",
          "content": "Resistance depends on four physical attributes:\n1. Length (`L`): `R ∝ L` (Directly proportional).\n2. Cross-Sectional Area (`A`): `R ∝ 1/A` (Inversely proportional).\n3. Nature of material.\n4. Working Temperature.\n\nFormulation: `R = ρ * (L / A)`, where `ρ` represents **Resistivity** (Ohm-meter, Ω·m).\n\n*Crucial Exam Note:* Resistivity remains an intrinsic material constant. Halving length or pulling wires does NOT modify intrinsic resistivity `ρ` at a stable working temperature!"
        },
        {
          "title": "3. Commercial Wiring arrangements: Series vs. Parallel",
          "content": "*   **Series configurations:** `Rs = R1 + R2 + R3`. Current stays singular, volt limits separate. If one appliance breaks, the whole loop snaps open.\n*   **Parallel arrangements:** `1/Rp = 1/R1 + 1/R2 + 1/R3`. Voltage stays level (`220V`), while current distributes. Ideal for home circuitry to provide independent switches."
        }
      ],
      "masteryQuestions": [
        {
          "q": "Why does a heating wire element of an electric toaster glow while the copper power cord connecting it does not?",
          "ans": "According to Joule's Joule heating formula (`H = I2 * R * t`), heat release is directly proportional to localized resistance. The nichrome heating element has extremely high resistance, converting modern current into visible heat. Correspondingly, copper cords have negligible resistance and stay entirely cold."
        }
      ]
    },
    {
      "topic": "Light - Reflection and Refraction",
      "sections": [
        {
          "title": "1. Mirror Formula and Lens Sign Conventions",
          "content": "Following standard Cartesian coordinate rules, all distances are measured starting from the pole/optical center. Direction of direct incident light represents positive, opposite represents negative.\n\n*   **Mirror Equation:** `1/f = 1/v + 1/u` (Magnification: `m = -v/u = h_i / h_o`)\n*   **Lens Equation:** `1/f = 1/v - 1/u` (Magnification: `m = v/u = h_i / h_o`)\n\n**Quick sign rules:**\n*   Concave Mirror / Concave Lens: focal length `f` is ALWAYS negative.\n*   Convex Mirror / Convex Lens: focal length `f` is ALWAYS positive."
        },
        {
          "title": "2. Refractive Index and Light Dispersion Wave Mechanics",
          "content": "The refractive index is the ratio of speeds of light across borders: `n = c / v`.\nWhen light crosses boundaries, its frequency stays constant, but its wavelength and velocity change. When white light crosses a prism, different colors refract at varying angles, creating a beautiful spectrum."
        }
      ],
      "masteryQuestions": [
        {
          "q": "A convex lens forms a real and inverted image of a needle at a distance of 50 cm. Where is the needle placed if the image is same size as the target?",
          "ans": "Since the image of the needle is the same size, the object must be placed at 2F (twice the focal length) in front of the lens. u = -50 cm, v = +50 cm. Using the lens formula, we find f = +25 cm."
        }
      ]
    }
  ];

  // Post: Generate Model Question Paper
  app.post("/api/generate-model-paper", async (req, res) => {
    const { paperContext } = req.body;

    if (!ai) {
      return res.json(fallbackModelPaper);
    }

    try {
      const prompt = `You are a professional board exam designer. Based on this analyzed question paper:
${JSON.stringify(paperContext || {})}

Draft a complete, balanced, and unique Model Question Paper matching this data.
Verify:
1. Subject and class should align.
2. Structure sections and questions carefully (marks must add up appropriately).
3. Draft original questions mapping to similar core chapters, but completely original! Do NOT duplicate paper questions.
4. Provide a full detailed marking-scheme list or solution for each question.

Format as a strict JSON matching this structure:
{
  "paper_metadata": {
    "subject": "string",
    "class": "string",
    "total_marks": number,
    "duration_mins": number,
    "year": number,
    "title": "string"
  },
  "sections": [
    {
      "name": "string (e.g. Section A)",
      "instruction": "string",
      "questions": [
        {
          "q_no": "string",
          "marks": number,
          "question_text": "string",
          "options": ["optional array of 4 detailed options if is an MCQ/Assertion question, otherwise empty/null"],
          "topic": "string chapter topic",
          "solution": "detailed grading scheme and answers explanation"
        }
      ]
    }
  ]
}

Return ONLY clean valid JSON. No prefix markdown blocks, or surrounding commentary.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.3,
          systemInstruction: "You are PrepAI Exam Architect, designed exclusively to yield perfectly parsed JSON question paper schemas.",
        }
      });

      const text = response.text;
      let cleanText = text ? text.trim() : "";
      if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/^```json\s*/, "");
        cleanText = cleanText.replace(/^```\s*/, "");
        cleanText = cleanText.replace(/\s*```$/, "");
      }
      cleanText = cleanText.trim();

      const parsedJSON = JSON.parse(cleanText);
      res.json(parsedJSON);

    } catch (err: any) {
      console.error("Failed to generate model paper with Gemini:", err);
      res.json(fallbackModelPaper); // Safely return fallback
    }
  });

  // Post: Generate Assessment MCQ Quiz
  app.post("/api/generate-quiz", async (req, res) => {
    const { topics } = req.body;

    if (!ai) {
      return res.json(fallbackQuiz);
    }

    try {
      const prompt = `You are an expert educator. Based on these NCERT curriculum chapters tested in the question paper:
${JSON.stringify(topics || [])}

Generate an interactive assessment test comprising exactly 5 multiple choice questions.
1. Target core syllabus areas directly.
2. Provide exactly 4 high-quality response options.
3. Mark 'correctAnswer' index (0 for Option 1, 1 for Option 2, etc.).
4. Write a detailed, reassuring 'explanation' teaching the student exactly why it is correct.

Format output as a strict JSON array exactly matching this structure:
[
  {
    "q_no": "string",
    "question": "string",
    "options": ["string", "string", "string", "string"],
    "correctAnswer": number,
    "explanation": "string",
    "topic": "string"
  }
]

Return ONLY clean valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
          systemInstruction: "You are PrepAI Assessment Engine, designed exclusively to return arrays of multiple choice questions matching standard specifications.",
        }
      });

      const text = response.text;
      let cleanText = text ? text.trim() : "";
      if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/^```json\s*/, "");
        cleanText = cleanText.replace(/^```\s*/, "");
        cleanText = cleanText.replace(/\s*```$/, "");
      }
      cleanText = cleanText.trim();

      const parsedJSON = JSON.parse(cleanText);
      res.json(parsedJSON);

    } catch (err: any) {
      console.error("Failed to generate quiz with Gemini:", err);
      res.json(fallbackQuiz);
    }
  });

  // Post: Generate Revision Notes
  app.post("/api/generate-notes", async (req, res) => {
    const { topics } = req.body;

    if (!ai) {
      return res.json(fallbackNotes);
    }

    try {
      const prompt = `You are an expert tutor. Create super high-yield textbook revision notes corresponding to these high-frequency topics:
${JSON.stringify(topics || [])}

For each of the top topics, construct:
- Short descriptive overview, key definitions, and concepts (using markdown styling).
- Core equations, formulas, or standard list elements as relevant.
- Exactly 2 high-yield Mastery Questions with ideal, complete textbook answers.

Format output as a strict JSON array matching this structure:
[
  {
    "topic": "string (Topic Name)",
    "sections": [
      {
        "title": "string (e.g. Definitions / Key Equations)",
        "content": "detailed explanation string (supports markdown like bullets, bold, and equations)"
      }
    ],
    "masteryQuestions": [
      {
        "q": "string (Question)",
        "ans": "string (Answer)"
      }
    ]
  }
]

Return ONLY valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
          systemInstruction: "You are PrepAI Master Summarizer, returning highly detailed syllabus notes in JSON format.",
        }
      });

      const text = response.text;
      let cleanText = text ? text.trim() : "";
      if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/^```json\s*/, "");
        cleanText = cleanText.replace(/^```\s*/, "");
        cleanText = cleanText.replace(/\s*```$/, "");
      }
      cleanText = cleanText.trim();

      const parsedJSON = JSON.parse(cleanText);
      res.json(parsedJSON);

    } catch (err: any) {
      console.error("Failed to generate notes with Gemini:", err);
      res.json(fallbackNotes);
    }
  });

  // Post: Study DoubtBot
  app.post("/api/study-bot", async (req, res) => {
    const { messages, paperContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "No messages array provided." });
    }

    if (!ai) {
      // Offline local smart conversational resolver
      const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
      let answer = "I am running in Offline Demo Mode. Please connect your Gemini API key in **Settings > Secrets** to enable real-time responses! However, based on our Science database, I can answer common syllabus queries:\n\n";

      if (lastMsg.includes("esterification") || lastMsg.includes("saponification")) {
        answer += "**Esterification:** Reaction where an alcohol reacts with a carboxylic acid in the presence of an acid catalyst to produce a sweet-smelling compound called an ester. Equation:\n`CH3COOH + C2H5OH → CH3COOC2H5 + H2O`\n\n**Saponification:** Alkaline hydrolysis of an ester to yield back parent alcohol and sodium salt of carboxylic acid (which is soap!). Equation:\n`CH3COOC2H5 + NaOH → CH3COONa + C2H5OH`.";
      } else if (lastMsg.includes("displacement")) {
        answer += "**Displacement Reaction:** A chemical reaction where a highly reactive element takes the place of a less reactive element in its compound solution.\n*   *Single Displacement:* `Fe (s) + CuSO4 (aq) (Blue) → FeSO4 (aq) (Green) + Cu (s)`.\n*   *Double Displacement:* Precipitate production by exchange of ions, such as Barium Sulfate (BaSO4) precipitate.";
      } else if (lastMsg.includes("resistivity") || lastMsg.includes("resistance")) {
        answer += "**Resistance (R):** Opposes electric current. Measured in Ohms (Ω). Changes with length and thickness.\n**Resistivity (ρ):** The intrinsic electrical property of a unit substance. Stays identical for the same material at a fixed temperature, regardless of cutting or pulling the wire.";
      } else {
        answer += "Feel free to ask about chemical reactions, displacement reactions, resistivity formulas, convex mirror sign conventions, or biological reproduction! Connect your live API key to ask complex customized board doubts.";
      }

      return res.json({ text: answer });
    }

    try {
      const systemInstruction = `You are DoubtBuster, a world-class CBSE/NCERT curriculum doubt-clearing chatbot. 
A student is studying a parsed exam paper and asks a question. 
Here is their parsed question paper details:
${JSON.stringify(paperContext || {})}

Instructions:
1. Provide extremely clear, step-by-step coaching-style explanations.
2. Break down complex maths formulas, chemical balances, or ray diagram sign conventions clearly.
3. Be friendly, humble, encouraging, and highly educational. 
4. Keep the output neat using markdown (bullets, bolded keywords).`;

      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content || "" }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.3,
        }
      });

      res.json({ text: response.text || "No response generated." });

    } catch (err: any) {
      console.error("DoubtBot Error:", err);
      res.status(500).json({ error: "Study chatbot error.", details: err.message });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

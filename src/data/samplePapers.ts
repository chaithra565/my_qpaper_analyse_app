export interface SamplePaperOption {
  id: string;
  name: string;
  subject: string;
  level: string;
  year: number;
  rawText: string;
  preAnalyzed: any; // Stored pre-analyzed JSON so they don't even need an API key to test!
}

export const SAMPLE_PAPERS: SamplePaperOption[] = [
  {
    id: "science-10-2024",
    name: "CBSE Class 10 Science (2024)",
    subject: "Science",
    level: "Class 10",
    year: 2024,
    rawText: `General Instructions:
1. This question paper consists of 39 questions in 5 sections.
2. All questions are compulsory. However, an internal choice is provided inside some questions.
3. Section A consists of 20 objective-type questions carrying 1 mark each.
4. Section B consists of 6 Very Short Answer questions carrying 2 marks each.
5. Section C consists of 7 Short Answer questions carrying 3 marks each.
6. Section D consists of 3 Long Answer questions carrying 5 marks each.
7. Section E consists of 3 case-based integrated units of assessment of 4 marks each.

SECTION A
Q1. Iron nails dipped in copper sulphate solution turn brownish. This is due to:
(a) Displacement reaction
(b) Combination reaction
(c) Decomposition reaction
(d) Double displacement reaction

Q2. What is the pH of a neutral aqueous solution at 25°C?
(a) 1
(b) 7
(c) 14
(d) 0

Q3. Which of the following is an amphoteric oxide?
(a) Na2O
(b) SO2
(c) Al2O3
(d) CO2

Q4. Butane has how many structural isomers?
(a) 2
(b) 3
(c) 4
(d) 5

Q5. Chlorophyll in photosynthesis is used for:
(a) Absorbing light energy
(b) Breaking down water molecules
(c) Reducing carbon dioxide
(d) Excreting oxygen

Q6. Phototropic curvature in plants is primarily regulated by which hormone?
(a) Auxin
(b) Gibberellin
(c) Abscisic acid
(d) Cytokinin

Q7. Binary fission is found in:
(a) Hydra
(b) Amoeba
(c) Spirogyra
(d) Yeast

Q8. If refractive index of a glass slab is 1.5, what is speed of light inside it?
(a) 3 x 10^8 m/s
(b) 2 x 10^8 m/s
(c) 1.5 x 10^8 m/s
(d) 2.5 x 10^8 m/s

Q9. A student suffers from difficulty in reading the blackboard from last bench. What is this defect called, and which lens corrects it?
(a) Myopia, Concave lens
(b) Hypermetropia, Convex lens
(c) Presbyopia, Bifocal lens
(d) Astigmatism, Cylindrical lens

Q10. Three resistors of 6 ohms, 12 ohms, and 4 ohms are connected in parallel. Their equivalent resistance is:
(a) 22 ohms
(b) 2 ohms
(c) 4 ohms
(d) 6 ohms

Q11. The magnetic field lines inside a current-carrying solenoid represent:
(a) Circular loops
(b) Parallel straight lines
(c) Divergent loops
(d) Intersecting arches

Q12. What are decomposers primarily composed of:
(a) Microorganisms like bacteria and fungi
(b) Herbivores
(c) Autotrophs
(d) Primary consumers

Q13. Assertion (A): In human beings, the urine is temporarily stored in urinary bladder.
Reason (R): Urinary bladder is muscular structure under nervous control.
(a) Both A and R are true and R is correct explanation of A
(b) Both A and R are true but R is not correct explanation of A
(c) A is true but R is false
(d) A is false but R is true

Q14. Assertion (A): Mendel selected garden peas for his hybridisation experiments.
Reason (R): Garden pea has many distinct contrasting characters and is self-pollinating.
(a) Both A and R are true and R is correct explanation of A
(b) Both A and R are true but R is not correct explanation of A

Q15. Assertion (A): Bleaching powder is used for disinfecting drinking water.
Reason (R): Bleaching powder releases active sulfur on reacting with water.
(a) A is true but R is false
(b) Both A and R are true

Q16. Assertion (A): A safety fuse wire is connected in series with live wire in a house.
Reason (R): Fuse wire is made of a metal with high melting point.
(a) A is true but R is false

SECTION B
Q17. Write a balanced chemical equation for the combination reaction of quicklime with water. Write its key observation. (2 Marks)
Q18. Describe what is a synapse in the nervous system. Mention how nerve impulses cross this junction. (2 Marks)
Q19. Distinguish between biodegradable and non-biodegradable waste substances with one example of each. (2 Marks)
Q20. An object is placed at 15cm from a concave mirror. Calculate position of image if focal length is 10cm. (2 Marks)
Q21. What is a homologous series of carbon compounds? Give any two successive members of alkanes. (2 Marks)

SECTION C
Q22a. Contrast roasting and calcination of ores with representative chemical equations. (1.5 Marks)
Q22b. Why is a thermite reaction used to weld railway tracks? Write the reaction. (1.5 Marks)
Q23. Describe aerobic and anaerobic respiration pathways. Where does pyruvate breakdown occur in yeast? (3 Marks)
Q24. Show the derivation of equivalent resistance for three resistors connected in parallel with a neat circuit analysis layout. (3 Marks)
Q25. State Fleming's Left-Hand Rule. On what factors does the magnitude of force on a current-carrying conductor in a magnetic field depend? (3 Marks)
Q26. Describe Mendel's diheaded cross and how it leads to the formulation of the Law of Independent Assortment. (3 Marks)

SECTION D
Q27. Explain the Chlor-alkali process. Write the products formed at the anode and cathode. Give two uses of each product. (5 Marks)
Q28. With help of a neat diagram, write the parts and functions of female reproductive system in human beings. Explain role of placenta. (5 Marks)
Q29. An object 5cm high is held 25cm away from a converging lens of focal length 10cm. Find position, size, and nature of image. Draw a ray diagram. (5 Marks)

SECTION E
Q30. Case-based: Carbon and its compounds are crucial in our daily lives. Organic compounds undergo reactions like esterification and saponification.
(a) Write chemical equation for preparation of ethanoic acid ester from ethanol. (2 M)
(b) What is saponification? Write its reaction equation. (2 M)

Q31. Case-based: Reproductive health involves choices, contraception methods, and preventing sexually transmitted infections.
(a) Outline mechanical and chemical barrier contraceptive measures. (2 M)
(b) Why is preventing maternal STDs vital for fetal safety? (2 M)

Q32. Case-based: The atmospheric phenomenon of refraction, dispersion, and scattering gives rise to beautiful colors in sky.
(a) Explain why a rainbow is always formed in the direction opposite to that of the sun. (2 M)
(b) What is atmospheric dispersion? Explain why sky appears blue. (2 M)
`,
    preAnalyzed: {
      "paper_metadata": {
        "subject": "Science",
        "class": "Class 10",
        "year": 2024,
        "set_code": "31/1/1",
        "total_marks": 80,
        "duration_mins": 180
      },
      "questions": [
        { "q_no": "1", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Chemical Reactions and Equations", "question_type": "MCQ", "keywords": ["Displacement reaction", "Reactivity series", "Copper sulphate"], "blooms_level": "Understand" },
        { "q_no": "2", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Acids, Bases and Salts", "question_type": "MCQ", "keywords": ["pH scale", "Aqueous solution", "Neutralization"], "blooms_level": "Remember" },
        { "q_no": "3", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Metals and Non-metals", "question_type": "MCQ", "keywords": ["Amphoteric oxides", "Aluminum oxide", "Metal oxides"], "blooms_level": "Remember" },
        { "q_no": "4", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Carbon and its Compounds", "question_type": "MCQ", "keywords": ["Butane isomers", "Structural isomerism", "Hydrocarbons"], "blooms_level": "Analyze" },
        { "q_no": "5", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Life Processes", "question_type": "MCQ", "keywords": ["Photosynthesis", "Chlorophyll", "Light absorption"], "blooms_level": "Remember" },
        { "q_no": "6", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Control and Coordination", "question_type": "MCQ", "keywords": ["Auxin", "Phototropism", "Plant hormone"], "blooms_level": "Remember" },
        { "q_no": "7", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "How do Organisms Reproduce?", "question_type": "MCQ", "keywords": ["Binary fission", "Amoeba", "Asexual reproduction"], "blooms_level": "Remember" },
        { "q_no": "8", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Light - Reflection and Refraction", "question_type": "MCQ", "keywords": ["Refractive index", "Speed of light", "Glass slab"], "blooms_level": "Apply" },
        { "q_no": "9", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "The Human Eye and the Colorful World", "question_type": "MCQ", "keywords": ["Myopia", "Concave lens", "Vision correction"], "blooms_level": "Understand" },
        { "q_no": "10", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Electricity", "question_type": "MCQ", "keywords": ["Parallel resistors", "Equivalent resistance", "Ohm's law"], "blooms_level": "Apply" },
        { "q_no": "11", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Magnetic Effects of Electric Current", "question_type": "MCQ", "keywords": ["Magnetic field", "Solenoid", "Field lines"], "blooms_level": "Remember" },
        { "q_no": "12", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Our Environment", "question_type": "MCQ", "keywords": ["Decomposers", "Ecosystem", "Microorganisms"], "blooms_level": "Remember" },
        { "q_no": "13", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Life Processes", "question_type": "Assertion-Reason", "keywords": ["Urinary bladder", "Nervous control", "Excretory system"], "blooms_level": "Analyze" },
        { "q_no": "14", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Heredity and Evolution", "question_type": "Assertion-Reason", "keywords": ["Mendelian traits", "Garden peas", "Contrasting traits"], "blooms_level": "Understand" },
        { "q_no": "15", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Acids, Bases and Salts", "question_type": "Assertion-Reason", "keywords": ["Bleaching powder", "Water disinfection", "Chemical properties"], "blooms_level": "Understand" },
        { "q_no": "16", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Electricity", "question_type": "Assertion-Reason", "keywords": ["Safety fuse", "Melting point", "Series connection"], "blooms_level": "Understand" },
        { "q_no": "17", "section": "B", "marks": 2, "difficulty": "Medium", "topic": "Chemical Reactions and Equations", "question_type": "VSA", "keywords": ["Quicklime with water", "Balanced equation", "Heat release"], "blooms_level": "Apply" },
        { "q_no": "18", "section": "B", "marks": 2, "difficulty": "Medium", "topic": "Control and Coordination", "question_type": "VSA", "keywords": ["Synapse", "Nerve impulse", "Neurotransmitter"], "blooms_level": "Understand" },
        { "q_no": "19", "section": "B", "marks": 2, "difficulty": "Easy", "topic": "Our Environment", "question_type": "VSA", "keywords": ["Biodegradable waste", "Non-biodegradable waste", "Biodegradation"], "blooms_level": "Understand" },
        { "q_no": "20", "section": "B", "marks": 2, "difficulty": "Medium", "topic": "Light - Reflection and Refraction", "question_type": "VSA", "keywords": ["Mirror formula", "Concave mirror", "Image position"], "blooms_level": "Apply" },
        { "q_no": "21", "section": "B", "marks": 2, "difficulty": "Easy", "topic": "Carbon and its Compounds", "question_type": "VSA", "keywords": ["Homologous series", "Alkanes", "Saturated compounds"], "blooms_level": "Remember" },
        { "q_no": "22a", "section": "C", "marks": 3, "difficulty": "Medium", "topic": "Metals and Non-metals", "question_type": "SA", "keywords": ["Roasting", "Calcination", "Ore concentration"], "blooms_level": "Analyze" },
        { "q_no": "22b", "section": "C", "marks": 3, "difficulty": "Medium", "topic": "Metals and Non-metals", "question_type": "SA", "keywords": ["Thermite reaction", "Railway track welding", "Redox reaction"], "blooms_level": "Apply" },
        { "q_no": "23", "section": "C", "marks": 3, "difficulty": "Medium", "topic": "Life Processes", "question_type": "SA", "keywords": ["Aerobic respiration", "Anaerobic respiration", "Pyruvate break down"], "blooms_level": "Analyze" },
        { "q_no": "24", "section": "C", "marks": 3, "difficulty": "Hard", "topic": "Electricity", "question_type": "SA", "keywords": ["Resistors in parallel", "Parallel resistance formula", "Current division"], "blooms_level": "Analyze" },
        { "q_no": "25", "section": "C", "marks": 3, "difficulty": "Medium", "topic": "Magnetic Effects of Electric Current", "question_type": "SA", "keywords": ["Fleming's Left Hand rule", "Force on conductor", "Magnetic deflection"], "blooms_level": "Apply" },
        { "q_no": "26", "section": "C", "marks": 3, "difficulty": "Hard", "topic": "Heredity and Evolution", "question_type": "SA", "keywords": ["Dihybrid cross", "Law of Independent Assortment", "Genotypic ratio"], "blooms_level": "Evaluate" },
        { "q_no": "27", "section": "D", "marks": 5, "difficulty": "Hard", "topic": "Acids, Bases and Salts", "question_type": "LA", "keywords": ["Chlor-alkali process", "Electrolysis of brine", "Sodium hydroxide"], "blooms_level": "Evaluate" },
        { "q_no": "28", "section": "D", "marks": 5, "difficulty": "Hard", "topic": "How do Organisms Reproduce?", "question_type": "LA", "keywords": ["Female reproductive system", "Placenta functions", "Embryonic nutrients"], "blooms_level": "Understand" },
        { "q_no": "29", "section": "D", "marks": 5, "difficulty": "Hard", "topic": "Light - Reflection and Refraction", "question_type": "LA", "keywords": ["Lens formula", "Convex lens image", "Ray diagram guidelines"], "blooms_level": "Create" },
        { "q_no": "30", "section": "E", "marks": 4, "difficulty": "Medium", "topic": "Carbon and its Compounds", "question_type": "Case-based", "keywords": ["Esterification reaction", "Saponification reaction", "Soaps & Detergents"], "blooms_level": "Analyze" },
        { "q_no": "31", "section": "E", "marks": 4, "difficulty": "Medium", "topic": "How do Organisms Reproduce?", "question_type": "Case-based", "keywords": ["Contraceptive measures", "STI prevention", "Family planning"], "blooms_level": "Evaluate" },
        { "q_no": "32", "section": "E", "marks": 4, "difficulty": "Medium", "topic": "The Human Eye and the Colorful World", "question_type": "Case-based", "keywords": ["Sky blue scattering", "Rainbow formation", "Atmospheric refraction"], "blooms_level": "Understand" }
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
    }
  },
  {
    id: "maths-10-2024",
    name: "CBSE Class 10 Mathematics (2024)",
    subject: "Mathematics",
    level: "Class 10",
    year: 2024,
    rawText: `General Instructions:
1. This question paper has 5 Sections A, B, C, D and E.
2. Section A has 20 Multiple Choice Questions (MCQs) carrying 1 mark each.
3. Section B has 5 Short Answer-I (SA-I) questions carrying 2 marks each.
4. Section C has 6 Short Answer-II (SA-II) questions carrying 3 marks each.
5. Section D has 4 Long Answer (LA) questions carrying 5 marks each.
6. Section E has 3 Case-Based integrated units of assessment carrying 4 marks each.

SECTION A
Q1. The HCF of 96 and 404 is:
(a) 120
(b) 4
(c) 10
(d) 3

Q2. If one zero of the quadratic polynomial x^2 + 3x + k is 2, then the value of k is:
(a) 10
(b) -10
(c) -7
(d) -2

Q3. The pair of linear equations 2x + 3y = 5 and 4x + 6y = 15 has:
(a) Infinitely many solutions
(b) A unique solution
(c) No solution
(d) Two solutions

Q4. The discriminant of the quadratic equation 2x^2 - 4x + 3 = 0 is:
(a) -8
(b) 10
(c) 8
(d) 12

Q5. The 11th term of the A.P. -3, -1/2, 2, ... is:
(a) 28
(b) 22
(c) -38
(d) -46

Q6. Distance of point P(3, 4) from the origin is:
(a) 3 units
(b) 4 units
(c) 5 units
(d) 7 units

Q7. If sin A = 3/4, then cos A is:
(a) 7/16
(b) sqrt(7)/4
(c) 4/3
(d) sqrt(7)/3

SECTION B
Q21. Prove that 3 + 2\u221a5 is an irrational number. (2 Marks)
Q22. Find the coordinates of the point which divides the join of (-1, 7) and (4, -3) in ratio 2:3. (2 Marks)
Q23. In a circle of radius 21 cm, an arc subtends an angle of 60\u00b0 at the center. Find area of the sector. (2 Marks)

SECTION C
Q26. Find the zeroes of the quadratic polynomial 6x^2 - 3 - 7x and verify the relationship between zeroes and coefficients. (3 Marks)
Q27. Solve the system of equations graphically: 2x + y = 6 and 2x - y = 2. (3 Marks)
Q28. State and prove Basic Proportionality Theorem (Thales Theorem). (3 Marks)
`,
    preAnalyzed: {
      "paper_metadata": {
        "subject": "Mathematics",
        "class": "Class 10",
        "year": 2024,
        "set_code": "30/1/1",
        "total_marks": 80,
        "duration_mins": 180
      },
      "questions": [
        { "q_no": "1", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Real Numbers", "question_type": "MCQ", "keywords": ["HCF computation", "Prime factorization", "Euclid division"], "blooms_level": "Apply" },
        { "q_no": "2", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Polynomials", "question_type": "MCQ", "keywords": ["Zeroes of polynomial", "Quadratic values", "Substitution"], "blooms_level": "Apply" },
        { "q_no": "3", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Pair of Linear Equations in Two Variables", "question_type": "MCQ", "keywords": ["Intersecting lines", "Infinite solutions ratio", "Inconsistent equations"], "blooms_level": "Understand" },
        { "q_no": "4", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Quadratic Equations", "question_type": "MCQ", "keywords": ["Discriminant formula", "Roots nature", "Real and imaginary"], "blooms_level": "Remember" },
        { "q_no": "5", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Arithmetic Progressions", "question_type": "MCQ", "keywords": ["Nth term index", "Common difference", "A.P. sequences"], "blooms_level": "Apply" },
        { "q_no": "6", "section": "A", "marks": 1, "difficulty": "Easy", "topic": "Coordinate Geometry", "question_type": "MCQ", "keywords": ["Distance formula", "Origin coordinate", "Euclidean distance"], "blooms_level": "Apply" },
        { "q_no": "7", "section": "A", "marks": 1, "difficulty": "Medium", "topic": "Introduction to Trigonometry", "question_type": "MCQ", "keywords": ["Trigonometric identity", "Sine & Cosine ratio", "Pythagoras theorem"], "blooms_level": "Understand" },
        { "q_no": "21", "section": "B", "marks": 2, "difficulty": "Medium", "topic": "Real Numbers", "question_type": "SA", "keywords": ["Irrationality proof", "Contradiction technique", "Primes division"], "blooms_level": "Analyze" },
        { "q_no": "22", "section": "B", "marks": 2, "difficulty": "Medium", "topic": "Coordinate Geometry", "question_type": "SA", "keywords": ["Section formula", "Ratio division", "Internal section"], "blooms_level": "Apply" },
        { "q_no": "23", "section": "B", "marks": 2, "difficulty": "Medium", "topic": "Areas Related to Circles", "question_type": "SA", "keywords": ["Sector Area formula", "Arc subtended angle", "Circle radius"], "blooms_level": "Apply" },
        { "q_no": "26", "section": "C", "marks": 3, "difficulty": "Medium", "topic": "Polynomials", "question_type": "SA", "keywords": ["Middle term splitting", "Sum-product zeroes", "Coefficient verify"], "blooms_level": "Analyze" },
        { "q_no": "27", "section": "C", "marks": 3, "difficulty": "Medium", "topic": "Pair of Linear Equations in Two Variables", "question_type": "SA", "keywords": ["Graphical solution", "Intersect point", "Lines plotting"], "blooms_level": "Apply" },
        { "q_no": "28", "section": "C", "marks": 3, "difficulty": "Hard", "topic": "Triangles", "question_type": "SA", "keywords": ["Basic Proportionality", "Thales proof", "Similar triangles ratio"], "blooms_level": "Evaluate" }
      ],
      "analysis_summary": {
        "total_questions": 13,
        "marks_distribution": {
          "1_mark": 7,
          "2_mark": 3,
          "3_mark": 3,
          "4_mark": 0,
          "5_mark": 0
        },
        "difficulty_split": {
          "Easy": 4,
          "Medium": 8,
          "Hard": 1
        },
        "most_tested_topics": [
          "Polynomials",
          "Real Numbers",
          "Coordinate Geometry"
        ],
        "blooms_distribution": {
          "Remember": 1,
          "Understand": 2,
          "Apply": 7,
          "Analyze": 2,
          "Evaluate": 1,
          "Create": 0
        }
      }
    }
  }
];

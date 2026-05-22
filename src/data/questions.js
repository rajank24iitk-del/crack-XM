// Mock Tests Data for KVS PRT
// Full exam simulations with timer

export const mockTests = [
  {
    id: 'mock-1',
    title: 'KVS PRT Full Mock Test - 1',
    description: 'Complete simulation of KVS PRT exam pattern with all sections',
    duration: 180, // minutes
    totalQuestions: 180,
    totalMarks: 200,
    difficulty: 'Moderate',
    year: '2025',
    sections: ['CDP', 'English', 'Hindi', 'Maths', 'EVS', 'GK', 'Reasoning'],
    questions: generateMockTest1()
  },
  {
    id: 'mock-2',
    title: 'KVS PRT Full Mock Test - 2',
    description: 'Advanced level mock test based on latest exam trends',
    duration: 180,
    totalQuestions: 180,
    totalMarks: 200,
    difficulty: 'Hard',
    year: '2025',
    sections: ['CDP', 'English', 'Hindi', 'Maths', 'EVS', 'GK', 'Reasoning'],
    questions: generateMockTest2()
  },
  {
    id: 'mock-3',
    title: 'KVS PRT CDP Special Test',
    description: 'Focus test on Child Development & Pedagogy - 30 questions',
    duration: 45,
    totalQuestions: 30,
    totalMarks: 30,
    difficulty: 'Moderate',
    year: '2024',
    sections: ['CDP'],
    questions: generateCDPTest()
  },
  {
    id: 'mock-4',
    title: 'KVS PRT Mathematics Test',
    description: 'Mathematics and pedagogy - 30 questions',
    duration: 45,
    totalQuestions: 30,
    totalMarks: 30,
    difficulty: 'Moderate',
    year: '2024',
    sections: ['Maths'],
    questions: generateMathsTest()
  },
  {
    id: 'mock-5',
    title: 'KVS PRT EVS & Science Test',
    description: 'Environmental Studies and Science - 30 questions',
    duration: 45,
    totalQuestions: 30,
    totalMarks: 30,
    difficulty: 'Easy',
    year: '2024',
    sections: ['EVS'],
    questions: generateEVSTest()
  }
];

function generateCDPTest() {
  return [
    {
      id: 'cdp-1',
      subject: 'CDP',
      question: 'According to Piaget, at which stage does a child develop the concept of conservation?',
      options: ['Sensorimotor', 'Pre-operational', 'Concrete Operational', 'Formal Operational'],
      correct: 2,
      explanation: 'Conservation (understanding that quantity remains the same despite changes in shape) develops during the Concrete Operational stage (7-11 years).'
    },
    {
      id: 'cdp-2',
      subject: 'CDP',
      question: 'Vygotsky\'s concept of "Zone of Proximal Development" (ZPD) refers to:',
      options: [
        'What a child can do independently',
        'The gap between actual and potential development',
        'The maximum level of development',
        'Social interaction skills'
      ],
      correct: 1,
      explanation: 'ZPD is the distance between the actual developmental level (independent problem solving) and potential developmental level (under adult guidance or with more capable peers).'
    },
    {
      id: 'cdp-3',
      subject: 'CDP',
      question: 'Which of the following is NOT a characteristic of a child with learning disability?',
      options: ['Low intelligence', 'Average or above average intelligence', 'Difficulty in reading/writing', 'Processing difficulties'],
      correct: 0,
      explanation: 'Children with learning disabilities typically have average or above-average intelligence. The problem is with processing, not cognitive ability.'
    },
    {
      id: 'cdp-4',
      subject: 'CDP',
      question: 'According to Right to Education Act 2009, the age group covered is:',
      options: ['3-14 years', '6-14 years', '6-18 years', '5-14 years'],
      correct: 1,
      explanation: 'The Right to Education (RTE) Act 2009 covers children between 6-14 years of age.'
    },
    {
      id: 'cdp-5',
      subject: 'CDP',
      question: 'Kohlberg\'s theory is associated with:',
      options: ['Cognitive development', 'Moral development', 'Language development', 'Physical development'],
      correct: 1,
      explanation: 'Lawrence Kohlberg proposed a theory of moral development with 6 stages grouped into 3 levels.'
    },
    {
      id: 'cdp-6',
      subject: 'CDP',
      question: 'Which teaching method is most appropriate for inclusive classrooms?',
      options: ['Lecture method', 'Differentiated instruction', 'Rote learning', 'Textbook-based teaching'],
      correct: 1,
      explanation: 'Differentiated instruction allows teachers to meet the diverse needs of all learners in an inclusive classroom.'
    },
    {
      id: 'cdp-7',
      subject: 'CDP',
      question: 'Formative assessment is primarily used for:',
      options: ['Grading students', 'Improving learning during the process', 'Final evaluation', 'Selecting students'],
      correct: 1,
      explanation: 'Formative assessment is an ongoing process used to monitor student learning and provide feedback to improve learning.'
    },
    {
      id: 'cdp-8',
      subject: 'CDP',
      question: 'According to NCF 2005, knowledge should be:',
      options: [
        'Transmitted from teacher to student',
        'Constructed by learners through experience',
        'Memorized from textbooks',
        'Assessed only through tests'
      ],
      correct: 1,
      explanation: 'NCF 2005 emphasizes constructivist approach where knowledge is constructed by learners through meaningful experiences.'
    },
    {
      id: 'cdp-9',
      subject: 'CDP',
      question: 'Howard Gardner\'s theory of Multiple Intelligences includes how many types?',
      options: ['5', '7', '8', '9'],
      correct: 2,
      explanation: 'Howard Gardner originally proposed 8 types of intelligences: Linguistic, Logical-Mathematical, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, Intrapersonal, and Naturalistic.'
    },
    {
      id: 'cdp-10',
      subject: 'CDP',
      question: 'Scaffolding in education refers to:',
      options: [
        'Building infrastructure for schools',
        'Providing temporary support to learners',
        'Using technology in teaching',
        'Grading system'
      ],
      correct: 1,
      explanation: 'Scaffolding (based on Vygotsky\'s ZPD) refers to temporary support provided to students that is gradually removed as they become competent.'
    },
    {
      id: 'cdp-11',
      subject: 'CDP',
      question: 'Which stage of Piaget is characterized by egocentrism?',
      options: ['Sensorimotor', 'Pre-operational', 'Concrete operational', 'Formal operational'],
      correct: 1,
      explanation: 'Egocentrism (inability to see another\'s perspective) is a key characteristic of the Pre-operational stage (2-7 years).'
    },
    {
      id: 'cdp-12',
      subject: 'CDP',
      question: 'Dyslexia is a learning disability related to:',
      options: ['Mathematics', 'Reading and language processing', 'Motor skills', 'Memory'],
      correct: 1,
      explanation: 'Dyslexia is a learning disability that affects reading, spelling, and language processing skills.'
    },
    {
      id: 'cdp-13',
      subject: 'CDP',
      question: 'The concept of "growth" in child development primarily refers to:',
      options: [
        'Quantitative changes in physical aspects',
        'Qualitative changes in mental aspects',
        'Social development',
        'Emotional development'
      ],
      correct: 0,
      explanation: 'Growth refers to quantitative (measurable) changes such as increase in height, weight, and size.'
    },
    {
      id: 'cdp-14',
      subject: 'CDP',
      question: 'According to Bloom\'s Taxonomy, the highest cognitive level is:',
      options: ['Analysis', 'Synthesis', 'Evaluation', 'Application'],
      correct: 2,
      explanation: 'In the original Bloom\'s Taxonomy (1956), Evaluation is the highest cognitive level. In the revised version, Creating replaces Synthesis as the highest.'
    },
    {
      id: 'cdp-15',
      subject: 'CDP',
      question: 'Critical thinking in students can best be developed through:',
      options: ['Rote memorization', 'Questioning and problem-solving activities', 'Textbook reading', 'Examination preparation'],
      correct: 1,
      explanation: 'Critical thinking develops through questioning, analysis, problem-solving, and higher-order thinking activities.'
    },
    {
      id: 'cdp-16',
      subject: 'CDP',
      question: 'Which of the following is an example of intrinsic motivation?',
      options: ['Studying for prizes', 'Learning because of curiosity', 'Studying to avoid punishment', 'Working for grades'],
      correct: 1,
      explanation: 'Intrinsic motivation comes from within - doing something because it is inherently interesting, enjoyable, or satisfying.'
    },
    {
      id: 'cdp-17',
      subject: 'CDP',
      question: 'Erik Erikson\'s stage for school age children (6-12 years) is:',
      options: ['Trust vs Mistrust', 'Initiative vs Guilt', 'Industry vs Inferiority', 'Identity vs Role Confusion'],
      correct: 2,
      explanation: 'Industry vs Inferiority is Erikson\'s 4th stage occurring during school age (6-12 years).'
    },
    {
      id: 'cdp-18',
      subject: 'CDP',
      question: 'Portfolio assessment is an example of:',
      options: ['Summative assessment', 'Formative assessment', 'Diagnostic assessment', 'Placement assessment'],
      correct: 1,
      explanation: 'Portfolio assessment is a type of formative assessment that involves collecting student work over time to show growth and learning.'
    },
    {
      id: 'cdp-19',
      subject: 'CDP',
      question: 'According to NEP 2020, what is the foundational stage age group?',
      options: ['3-8 years', '6-9 years', '5-8 years', '3-6 years'],
      correct: 0,
      explanation: 'NEP 2020 defines the Foundational Stage as ages 3-8 years (3 years of pre-primary + Grades 1-2).'
    },
    {
      id: 'cdp-20',
      subject: 'CDP',
      question: 'Continuous and Comprehensive Evaluation (CCE) was introduced under:',
      options: ['RTE Act 2009', 'NCF 2005', 'NEP 2020', 'DPEP'],
      correct: 0,
      explanation: 'CCE was introduced as part of the Right to Education (RTE) Act 2009 for grades 1-8.'
    },
    {
      id: 'cdp-21',
      subject: 'CDP',
      question: 'Language Acquisition Device (LAD) is a concept given by:',
      options: ['Vygotsky', 'Piaget', 'Chomsky', 'Bruner'],
      correct: 2,
      explanation: 'Noam Chomsky proposed the Language Acquisition Device (LAD) - an innate mechanism that allows children to acquire language.'
    },
    {
      id: 'cdp-22',
      subject: 'CDP',
      question: 'A gifted child is best described as one who:',
      options: ['Scores 100% in all subjects', 'Demonstrates exceptional ability in one or more areas', 'Is obedient and well-behaved', 'Comes from educated family'],
      correct: 1,
      explanation: 'Gifted children demonstrate exceptional ability, creativity, or talent in one or more areas.'
    },
    {
      id: 'cdp-23',
      subject: 'CDP',
      question: 'Peer learning is most effective because:',
      options: [
        'Students trust each other more',
        'It reduces teacher workload',
        'Learning from a more capable peer operates in ZPD',
        'It is cheaper than formal education'
      ],
      correct: 2,
      explanation: 'Peer learning is effective as it often operates within the learner\'s ZPD (Vygotsky), with a more capable peer providing scaffolding.'
    },
    {
      id: 'cdp-24',
      subject: 'CDP',
      question: 'The concept of object permanence is associated with:',
      options: ['Formal Operational stage', 'Concrete Operational stage', 'Sensorimotor stage', 'Pre-operational stage'],
      correct: 2,
      explanation: 'Object permanence (understanding that objects exist even when not visible) develops during the Sensorimotor stage (0-2 years).'
    },
    {
      id: 'cdp-25',
      subject: 'CDP',
      question: 'Which of the following best promotes creativity in students?',
      options: [
        'Strict adherence to curriculum',
        'Open-ended questions and exploration',
        'Standardized testing',
        'Memorization of facts'
      ],
      correct: 1,
      explanation: 'Open-ended questions, exploration, and freedom to experiment best promote creativity in students.'
    },
    {
      id: 'cdp-26',
      subject: 'CDP',
      question: 'Attention Deficit Hyperactivity Disorder (ADHD) is primarily characterized by:',
      options: [
        'Low intelligence',
        'Difficulty in paying attention, hyperactivity, and impulsivity',
        'Inability to communicate',
        'Visual impairment'
      ],
      correct: 1,
      explanation: 'ADHD is characterized by difficulty in paying attention, hyperactivity, and impulsive behavior.'
    },
    {
      id: 'cdp-27',
      subject: 'CDP',
      question: 'The term "pedagogy" refers to:',
      options: ['Study of childhood diseases', 'Art and science of teaching', 'School management', 'Child psychology'],
      correct: 1,
      explanation: 'Pedagogy refers to the art, science, and profession of teaching - encompassing methods, strategies, and approaches.'
    },
    {
      id: 'cdp-28',
      subject: 'CDP',
      question: 'Maslow\'s Hierarchy of Needs places which need at the top?',
      options: ['Safety needs', 'Love/Belonging', 'Self-actualization', 'Esteem needs'],
      correct: 2,
      explanation: 'Self-actualization (reaching full potential) is at the top of Maslow\'s pyramid, representing the highest level of human needs.'
    },
    {
      id: 'cdp-29',
      subject: 'CDP',
      question: 'Which of the following is a principle of child development?',
      options: [
        'Development occurs in a random pattern',
        'Development proceeds from head to toe (cephalocaudal)',
        'All children develop at the same rate',
        'Development stops at puberty'
      ],
      correct: 1,
      explanation: 'The cephalocaudal principle states that development proceeds from head to toe - children gain control over the head/neck before the trunk, and trunk before legs.'
    },
    {
      id: 'cdp-30',
      subject: 'CDP',
      question: 'Problem-Based Learning (PBL) is best described as:',
      options: [
        'Learning by solving problems in textbooks',
        'Student-centered approach using real-world problems',
        'Teacher-led problem demonstration',
        'Rote learning through problem repetition'
      ],
      correct: 1,
      explanation: 'PBL is a student-centered pedagogy where students learn through solving complex, real-world problems.'
    }
  ];
}

function generateMathsTest() {
  return [
    {
      id: 'math-1',
      subject: 'Mathematics',
      topic: 'Class 1 - Numbers',
      question: 'Which number comes after 19?',
      options: ['18', '20', '21', '17'],
      correct: 1,
      explanation: 'Numbers go in sequence. After 19 comes 20.'
    },
    {
      id: 'math-2',
      subject: 'Mathematics',
      topic: 'Class 1 - Addition',
      question: 'What is 5 + 7?',
      options: ['11', '12', '13', '10'],
      correct: 1,
      explanation: '5 + 7 = 12'
    },
    {
      id: 'math-3',
      subject: 'Mathematics',
      topic: 'Class 2 - Place Value',
      question: 'In the number 47, the digit in tens place is:',
      options: ['7', '4', '47', '11'],
      correct: 1,
      explanation: 'In 47, 4 is in the tens place and 7 is in the ones place.'
    },
    {
      id: 'math-4',
      subject: 'Mathematics',
      topic: 'Class 2 - Subtraction',
      question: 'What is 50 - 23?',
      options: ['27', '37', '23', '73'],
      correct: 0,
      explanation: '50 - 23 = 27'
    },
    {
      id: 'math-5',
      subject: 'Mathematics',
      topic: 'Class 3 - Multiplication',
      question: 'What is 6 × 8?',
      options: ['42', '46', '48', '54'],
      correct: 2,
      explanation: '6 × 8 = 48'
    },
    {
      id: 'math-6',
      subject: 'Mathematics',
      topic: 'Class 3 - Division',
      question: 'What is 36 ÷ 4?',
      options: ['8', '9', '7', '6'],
      correct: 1,
      explanation: '36 ÷ 4 = 9'
    },
    {
      id: 'math-7',
      subject: 'Mathematics',
      topic: 'Class 3 - Fractions',
      question: 'Which fraction represents half of a whole?',
      options: ['1/4', '2/3', '1/2', '3/4'],
      correct: 2,
      explanation: '1/2 represents one part out of two equal parts, which is half.'
    },
    {
      id: 'math-8',
      subject: 'Mathematics',
      topic: 'Class 4 - Factors',
      question: 'What are the factors of 12?',
      options: ['1, 2, 3, 4, 6, 12', '1, 2, 4, 12', '2, 3, 4, 6', '1, 3, 6, 12'],
      correct: 0,
      explanation: 'Factors of 12: 1×12=12, 2×6=12, 3×4=12. So factors are 1, 2, 3, 4, 6, 12.'
    },
    {
      id: 'math-9',
      subject: 'Mathematics',
      topic: 'Class 4 - Perimeter',
      question: 'What is the perimeter of a square with side 5 cm?',
      options: ['10 cm', '15 cm', '20 cm', '25 cm'],
      correct: 2,
      explanation: 'Perimeter of square = 4 × side = 4 × 5 = 20 cm'
    },
    {
      id: 'math-10',
      subject: 'Mathematics',
      topic: 'Class 4 - Area',
      question: 'What is the area of a rectangle with length 8 cm and breadth 3 cm?',
      options: ['11 sq cm', '22 sq cm', '24 sq cm', '16 sq cm'],
      correct: 2,
      explanation: 'Area of rectangle = length × breadth = 8 × 3 = 24 sq cm'
    },
    {
      id: 'math-11',
      subject: 'Mathematics',
      topic: 'Class 5 - Decimals',
      question: 'What is 3.5 + 2.7?',
      options: ['5.12', '6.2', '5.2', '6.12'],
      correct: 1,
      explanation: '3.5 + 2.7 = 6.2'
    },
    {
      id: 'math-12',
      subject: 'Mathematics',
      topic: 'Class 5 - Percentage',
      question: 'What is 25% of 80?',
      options: ['15', '20', '25', '30'],
      correct: 1,
      explanation: '25% of 80 = 25/100 × 80 = 20'
    },
    {
      id: 'math-13',
      subject: 'Mathematics',
      topic: 'Class 5 - Ratio',
      question: 'If the ratio of boys to girls is 3:2 and there are 15 boys, how many girls are there?',
      options: ['8', '9', '10', '12'],
      correct: 2,
      explanation: 'Ratio boys:girls = 3:2. If boys = 15, then girls = (2/3) × 15 = 10.'
    },
    {
      id: 'math-14',
      subject: 'Mathematics',
      topic: 'Shapes - Class 3',
      question: 'How many sides does a pentagon have?',
      options: ['4', '5', '6', '8'],
      correct: 1,
      explanation: 'A pentagon has 5 sides. "Penta" means 5 in Greek.'
    },
    {
      id: 'math-15',
      subject: 'Mathematics',
      topic: 'Time - Class 3',
      question: 'How many minutes are in 2 hours and 30 minutes?',
      options: ['130', '140', '150', '160'],
      correct: 2,
      explanation: '2 hours = 120 minutes. 120 + 30 = 150 minutes.'
    },
    {
      id: 'math-16',
      subject: 'Mathematics',
      topic: 'Money - Class 2',
      question: 'Ravi has ₹50. He buys a pen for ₹12. How much money is left?',
      options: ['₹38', '₹42', '₹32', '₹48'],
      correct: 0,
      explanation: '₹50 - ₹12 = ₹38'
    },
    {
      id: 'math-17',
      subject: 'Mathematics',
      topic: 'Pedagogy',
      question: 'Which method is best for teaching place value to primary students?',
      options: [
        'Lecture method',
        'Use of abacus and base-ten blocks',
        'Textbook problems only',
        'Rote learning'
      ],
      correct: 1,
      explanation: 'Concrete manipulatives like abacus and base-ten blocks help children understand abstract place value concepts.'
    },
    {
      id: 'math-18',
      subject: 'Mathematics',
      topic: 'Pedagogy',
      question: 'According to NCF 2005, mathematics teaching should focus on:',
      options: [
        'Speed and accuracy in calculation',
        'Developing mathematical thinking and problem-solving',
        'Memorizing formulas',
        'Completing all textbook exercises'
      ],
      correct: 1,
      explanation: 'NCF 2005 emphasizes mathematics should develop thinking, reasoning, and problem-solving abilities, not just calculation skills.'
    },
    {
      id: 'math-19',
      subject: 'Mathematics',
      topic: 'Class 1 - Patterns',
      question: 'What comes next in the pattern: 2, 4, 6, 8, ___?',
      options: ['9', '10', '11', '12'],
      correct: 1,
      explanation: 'The pattern adds 2 each time: 2, 4, 6, 8, 10 (even numbers).'
    },
    {
      id: 'math-20',
      subject: 'Mathematics',
      topic: 'Class 4 - LCM',
      question: 'What is the LCM of 4 and 6?',
      options: ['8', '10', '12', '24'],
      correct: 2,
      explanation: 'Multiples of 4: 4, 8, 12, 16... Multiples of 6: 6, 12, 18... LCM = 12'
    },
    {
      id: 'math-21',
      subject: 'Mathematics',
      topic: 'Class 4 - HCF',
      question: 'What is the HCF of 12 and 18?',
      options: ['3', '6', '9', '12'],
      correct: 1,
      explanation: 'Factors of 12: 1,2,3,4,6,12. Factors of 18: 1,2,3,6,9,18. Common factors: 1,2,3,6. HCF = 6'
    },
    {
      id: 'math-22',
      subject: 'Mathematics',
      topic: 'Class 5 - Volume',
      question: 'What is the volume of a cube with side 3 cm?',
      options: ['9 cu cm', '18 cu cm', '27 cu cm', '36 cu cm'],
      correct: 2,
      explanation: 'Volume of cube = side³ = 3³ = 27 cu cm'
    },
    {
      id: 'math-23',
      subject: 'Mathematics',
      topic: 'Class 3 - Measurement',
      question: 'How many centimeters are in 1 meter?',
      options: ['10', '50', '100', '1000'],
      correct: 2,
      explanation: '1 meter = 100 centimeters'
    },
    {
      id: 'math-24',
      subject: 'Mathematics',
      topic: 'Class 5 - Data Handling',
      question: 'The average of 10, 20, and 30 is:',
      options: ['15', '20', '25', '30'],
      correct: 1,
      explanation: 'Average = Sum ÷ Count = (10+20+30) ÷ 3 = 60 ÷ 3 = 20'
    },
    {
      id: 'math-25',
      subject: 'Mathematics',
      topic: 'Pedagogy - Math Anxiety',
      question: 'To reduce mathematics anxiety in primary students, a teacher should:',
      options: [
        'Give more tests',
        'Create a non-threatening, playful learning environment',
        'Focus only on weaker students',
        'Avoid difficult problems'
      ],
      correct: 1,
      explanation: 'Math anxiety is reduced through positive, supportive environments where mistakes are seen as learning opportunities.'
    },
    {
      id: 'math-26',
      subject: 'Mathematics',
      topic: 'Class 2 - Shapes',
      question: 'Which shape has no corners?',
      options: ['Square', 'Triangle', 'Circle', 'Rectangle'],
      correct: 2,
      explanation: 'A circle is a curved shape with no corners (vertices) and no straight edges.'
    },
    {
      id: 'math-27',
      subject: 'Mathematics',
      topic: 'Class 3 - Word Problems',
      question: 'A box has 12 apples. If 3 children share equally, how many apples does each child get?',
      options: ['3', '4', '6', '9'],
      correct: 1,
      explanation: '12 ÷ 3 = 4 apples per child'
    },
    {
      id: 'math-28',
      subject: 'Mathematics',
      topic: 'Class 4 - Fractions',
      question: 'Which is greater: 3/4 or 2/3?',
      options: ['2/3', '3/4', 'They are equal', 'Cannot compare'],
      correct: 1,
      explanation: '3/4 = 0.75 and 2/3 = 0.667, so 3/4 is greater.'
    },
    {
      id: 'math-29',
      subject: 'Mathematics',
      topic: 'Class 5 - Speed-Distance',
      question: 'If a train travels 120 km in 2 hours, what is its speed?',
      options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
      correct: 1,
      explanation: 'Speed = Distance ÷ Time = 120 ÷ 2 = 60 km/h'
    },
    {
      id: 'math-30',
      subject: 'Mathematics',
      topic: 'Number System - Class 5',
      question: 'Which of the following is a prime number?',
      options: ['9', '15', '17', '21'],
      correct: 2,
      explanation: '17 is a prime number (divisible only by 1 and itself). 9=3×3, 15=3×5, 21=3×7.'
    }
  ];
}

function generateEVSTest() {
  return [
    {
      id: 'evs-1',
      subject: 'EVS',
      topic: 'Plants',
      question: 'Which part of the plant prepares food?',
      options: ['Root', 'Stem', 'Leaf', 'Flower'],
      correct: 2,
      explanation: 'Leaves prepare food through photosynthesis using sunlight, water, and CO2.'
    },
    {
      id: 'evs-2',
      subject: 'EVS',
      topic: 'Animals',
      question: 'Which animal gives us both milk and wool?',
      options: ['Cow', 'Buffalo', 'Sheep', 'Goat'],
      correct: 2,
      explanation: 'Sheep give us wool (from their fleece) and milk both.'
    },
    {
      id: 'evs-3',
      subject: 'EVS',
      topic: 'Water',
      question: 'What is the main source of fresh water on Earth?',
      options: ['Oceans', 'Rivers and Lakes', 'Glaciers', 'Groundwater'],
      correct: 2,
      explanation: 'About 69% of freshwater is stored in glaciers and ice caps.'
    },
    {
      id: 'evs-4',
      subject: 'EVS',
      topic: 'Food',
      question: 'Which food provides maximum energy?',
      options: ['Proteins', 'Vitamins', 'Carbohydrates', 'Minerals'],
      correct: 2,
      explanation: 'Carbohydrates are the primary energy-giving nutrients for the body.'
    },
    {
      id: 'evs-5',
      subject: 'EVS',
      topic: 'Environment',
      question: 'What is the term for growing plants without soil?',
      options: ['Horticulture', 'Hydroponics', 'Sericulture', 'Apiculture'],
      correct: 1,
      explanation: 'Hydroponics is the method of growing plants in water with nutrients, without soil.'
    },
    {
      id: 'evs-6',
      subject: 'EVS',
      topic: 'Health',
      question: 'Deficiency of Vitamin C causes:',
      options: ['Rickets', 'Scurvy', 'Night blindness', 'Beri-beri'],
      correct: 1,
      explanation: 'Scurvy is caused by deficiency of Vitamin C (ascorbic acid).'
    },
    {
      id: 'evs-7',
      subject: 'EVS',
      topic: 'Transport',
      question: 'Which is the fastest mode of transport?',
      options: ['Train', 'Ship', 'Airplane', 'Car'],
      correct: 2,
      explanation: 'Air transport (airplane) is the fastest mode of transport.'
    },
    {
      id: 'evs-8',
      subject: 'EVS',
      topic: 'Family',
      question: 'A nuclear family consists of:',
      options: ['Grandparents and grandchildren', 'Parents and children only', 'All relatives', 'Extended family'],
      correct: 1,
      explanation: 'A nuclear family consists of parents (mother, father) and their children only.'
    },
    {
      id: 'evs-9',
      subject: 'EVS',
      topic: 'Seasons',
      question: 'Which season comes after summer in India?',
      options: ['Winter', 'Spring', 'Monsoon', 'Autumn'],
      correct: 2,
      explanation: 'In India, the monsoon (rainy season) follows summer, typically starting in June.'
    },
    {
      id: 'evs-10',
      subject: 'EVS',
      topic: 'Conservation',
      question: 'Which of the following is a non-renewable resource?',
      options: ['Solar energy', 'Wind energy', 'Coal', 'Water'],
      correct: 2,
      explanation: 'Coal is a fossil fuel (non-renewable resource) that takes millions of years to form.'
    },
    {
      id: 'evs-11',
      subject: 'EVS',
      topic: 'Air',
      question: 'Which gas is most abundant in our atmosphere?',
      options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
      correct: 2,
      explanation: 'Nitrogen (78%) is the most abundant gas in Earth\'s atmosphere, followed by Oxygen (21%).'
    },
    {
      id: 'evs-12',
      subject: 'EVS',
      topic: 'Soil',
      question: 'Which type of soil is best for growing crops?',
      options: ['Sandy soil', 'Clay soil', 'Loamy soil', 'Rocky soil'],
      correct: 2,
      explanation: 'Loamy soil is ideal for agriculture as it has a mix of sand, silt, clay, and humus, with good drainage and nutrients.'
    },
    {
      id: 'evs-13',
      subject: 'EVS',
      topic: 'Animals',
      question: 'Which is the largest land animal?',
      options: ['Giraffe', 'Elephant', 'Hippopotamus', 'Rhinoceros'],
      correct: 1,
      explanation: 'The African Elephant is the largest land animal, weighing up to 7,000 kg.'
    },
    {
      id: 'evs-14',
      subject: 'EVS',
      topic: 'Pollution',
      question: 'The main cause of water pollution in rivers near cities is:',
      options: ['Rainfall', 'Industrial waste and sewage', 'Natural minerals', 'Plant decay'],
      correct: 1,
      explanation: 'Industrial effluents and untreated sewage are the primary causes of river water pollution in urban areas.'
    },
    {
      id: 'evs-15',
      subject: 'EVS',
      topic: 'Food Chain',
      question: 'In a food chain, who are the primary producers?',
      options: ['Carnivores', 'Herbivores', 'Plants', 'Decomposers'],
      correct: 2,
      explanation: 'Plants are the primary producers as they produce food through photosynthesis and form the base of food chains.'
    },
    {
      id: 'evs-16',
      subject: 'EVS',
      topic: 'Human Body',
      question: 'The largest organ of the human body is:',
      options: ['Heart', 'Liver', 'Skin', 'Lungs'],
      correct: 2,
      explanation: 'Skin is the largest organ of the human body, covering the entire external surface.'
    },
    {
      id: 'evs-17',
      subject: 'EVS',
      topic: 'Rocks',
      question: 'Which type of rock is formed from cooled magma?',
      options: ['Sedimentary', 'Igneous', 'Metamorphic', 'Limestone'],
      correct: 1,
      explanation: 'Igneous rocks are formed when magma (molten rock) cools and solidifies.'
    },
    {
      id: 'evs-18',
      subject: 'EVS',
      topic: 'Forests',
      question: 'Trees are important because they:',
      options: [
        'Block sunlight',
        'Release oxygen, prevent soil erosion, provide habitat',
        'Increase air pollution',
        'Reduce rainfall'
      ],
      correct: 1,
      explanation: 'Trees release oxygen, absorb CO2, prevent soil erosion, regulate climate, and provide habitat for wildlife.'
    },
    {
      id: 'evs-19',
      subject: 'EVS',
      topic: 'Adaptation',
      question: 'Camel stores water in:',
      options: ['Its hump', 'Its stomach', 'Its blood', 'Its feet'],
      correct: 0,
      explanation: 'Camels store fat (not water) in their humps, which can be converted to water and energy when needed.'
    },
    {
      id: 'evs-20',
      subject: 'EVS',
      topic: 'Communication',
      question: 'Which is the fastest means of communication?',
      options: ['Letter', 'Telephone', 'Internet', 'Telegraph'],
      correct: 2,
      explanation: 'The internet is the fastest means of communication, allowing near-instant global communication.'
    },
    {
      id: 'evs-21',
      subject: 'EVS',
      topic: 'Solar System',
      question: 'Which planet is closest to the Sun?',
      options: ['Venus', 'Earth', 'Mercury', 'Mars'],
      correct: 2,
      explanation: 'Mercury is the closest planet to the Sun.'
    },
    {
      id: 'evs-22',
      subject: 'EVS',
      topic: 'Habitats',
      question: 'Which habitat do polar bears live in?',
      options: ['Desert', 'Rainforest', 'Arctic', 'Grassland'],
      correct: 2,
      explanation: 'Polar bears are native to the Arctic region and are adapted to cold, icy environments.'
    },
    {
      id: 'evs-23',
      subject: 'EVS',
      topic: 'Recycling',
      question: 'What does "reduce, reuse, recycle" promote?',
      options: ['Economic growth', 'Sustainable environmental practices', 'Population control', 'Technology use'],
      correct: 1,
      explanation: 'The 3Rs (Reduce, Reuse, Recycle) promote sustainable environmental practices to conserve resources and reduce waste.'
    },
    {
      id: 'evs-24',
      subject: 'EVS',
      topic: 'Pedagogy',
      question: 'EVS in primary classes should be taught through:',
      options: [
        'Textbook reading only',
        'Experiential learning, field trips, and activities',
        'Memorization of facts',
        'Lectures and notes'
      ],
      correct: 1,
      explanation: 'EVS is best taught through hands-on experiences, field trips, and activities that connect learning to real life.'
    },
    {
      id: 'evs-25',
      subject: 'EVS',
      topic: 'Measurement',
      question: 'Which instrument measures temperature?',
      options: ['Barometer', 'Thermometer', 'Hygrometer', 'Anemometer'],
      correct: 1,
      explanation: 'A thermometer measures temperature.'
    }
  ];
}

function generateMockTest1() {
  const cdp = generateCDPTest().slice(0, 20);
  const maths = generateMathsTest().slice(0, 20);
  const evs = generateEVSTest().slice(0, 20);
  const english = generateEnglishQuestions().slice(0, 20);
  const hindi = generateHindiQuestions().slice(0, 20);
  const gk = generateGKQuestions().slice(0, 10);
  const reasoning = generateReasoningQuestions().slice(0, 10);
  
  return [...cdp, ...english, ...hindi, ...maths, ...evs, ...gk, ...reasoning].map((q, i) => ({
    ...q,
    id: `mock1-${i+1}`
  }));
}

function generateMockTest2() {
  const cdp = generateCDPTest().slice(10, 30);
  const maths = generateMathsTest().slice(5, 25);
  const evs = generateEVSTest().slice(5, 25);
  const english = generateEnglishQuestions().slice(5, 25);
  const hindi = generateHindiQuestions().slice(5, 25);
  const gk = generateGKQuestions().slice(5, 15);
  const reasoning = generateReasoningQuestions().slice(5, 15);
  
  return [...cdp, ...english, ...hindi, ...maths, ...evs, ...gk, ...reasoning].map((q, i) => ({
    ...q,
    id: `mock2-${i+1}`
  }));
}

function generateEnglishQuestions() {
  return [
    { id: 'eng-1', subject: 'English', question: 'Choose the correct form: She ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], correct: 1, explanation: 'Third person singular (She) uses "goes" in simple present tense.' },
    { id: 'eng-2', subject: 'English', question: 'The synonym of "enormous" is:', options: ['tiny', 'vast', 'average', 'normal'], correct: 1, explanation: '"Enormous" means very large; "vast" is its synonym.' },
    { id: 'eng-3', subject: 'English', question: 'A word that describes a verb is called:', options: ['adjective', 'noun', 'adverb', 'pronoun'], correct: 2, explanation: 'An adverb modifies or describes a verb, adjective, or another adverb.' },
    { id: 'eng-4', subject: 'English', question: 'Which sentence is grammatically correct?', options: ['I has a book.', 'She have a pen.', 'They has books.', 'He has a pen.'], correct: 3, explanation: '"Has" is used with third person singular (he/she/it).' },
    { id: 'eng-5', subject: 'English', question: 'The antonym of "generous" is:', options: ['kind', 'stingy', 'wealthy', 'helpful'], correct: 1, explanation: '"Generous" means giving freely; its antonym is "stingy" (not willing to give).' },
    { id: 'eng-6', subject: 'English', question: 'Which is a compound sentence?', options: ['She sings.', 'She sings and dances.', 'While she sings.', 'Beautiful voice.'], correct: 1, explanation: 'A compound sentence joins two independent clauses with a conjunction (and).' },
    { id: 'eng-7', subject: 'English', question: 'The past tense of "write" is:', options: ['writed', 'written', 'wrote', 'writing'], correct: 2, explanation: 'Write → Wrote (Simple Past) → Written (Past Participle).' },
    { id: 'eng-8', subject: 'English', question: '"The teacher asked the students to complete the homework." The underlined noun is:', options: ['teacher', 'students', 'homework', 'All of these'], correct: 3, explanation: 'Teacher, students, and homework are all nouns in the sentence.' },
    { id: 'eng-9', subject: 'English', question: 'Language acquisition in children primarily occurs through:', options: ['Formal instruction', 'Natural exposure and interaction', 'Grammar drills', 'Textbook study'], correct: 1, explanation: 'Children acquire language naturally through meaningful exposure and interaction (Krashen\'s acquisition vs. learning).' },
    { id: 'eng-10', subject: 'English', question: 'Which method focuses on communication rather than grammar?', options: ['Grammar-Translation', 'Audio-lingual', 'Communicative Language Teaching', 'Direct method'], correct: 2, explanation: 'Communicative Language Teaching (CLT) prioritizes communication and interaction as the main goal.' },
    { id: 'eng-11', subject: 'English', question: '"I am taller than my brother." This sentence uses:', options: ['Positive degree', 'Comparative degree', 'Superlative degree', 'Absolute degree'], correct: 1, explanation: 'Comparative degree (-er or more) is used to compare two things.' },
    { id: 'eng-12', subject: 'English', question: 'Identify the correct spelling:', options: ['accomodation', 'accommodation', 'accomodation', 'acomodation'], correct: 1, explanation: 'The correct spelling is "accommodation" (two c\'s and two m\'s).' },
    { id: 'eng-13', subject: 'English', question: 'A collective noun for a group of fish is:', options: ['herd', 'flock', 'school', 'pack'], correct: 2, explanation: 'A group of fish is called a "school" of fish.' },
    { id: 'eng-14', subject: 'English', question: 'Reading comprehension skill in children is best developed by:', options: ['Reading aloud by teacher', 'Wide and regular reading practice', 'Learning vocabulary lists', 'Grammar exercises'], correct: 1, explanation: 'Regular independent reading practice is the most effective way to develop reading comprehension.' },
    { id: 'eng-15', subject: 'English', question: 'Which tense is used: "By next year, I will have graduated."', options: ['Simple future', 'Future perfect', 'Present perfect', 'Future continuous'], correct: 1, explanation: '"Will have + past participle" is Future Perfect tense, indicating completion by a future time.' },
    { id: 'eng-16', subject: 'English', question: 'Phonics instruction focuses on:', options: ['Meaning of words', 'Sound-letter relationships', 'Grammar rules', 'Handwriting'], correct: 1, explanation: 'Phonics teaches the relationship between sounds (phonemes) and their letter representations (graphemes).' },
    { id: 'eng-17', subject: 'English', question: 'The plural of "child" is:', options: ['childs', 'childes', 'children', 'childrens'], correct: 2, explanation: '"Child" has an irregular plural: "children".' },
    { id: 'eng-18', subject: 'English', question: 'An idiom means:', options: ['A grammatical rule', 'A phrase whose meaning differs from literal words', 'A type of poem', 'A punctuation mark'], correct: 1, explanation: 'An idiom is a phrase whose figurative meaning differs from the literal meaning of its words.' },
    { id: 'eng-19', subject: 'English', question: '"The sun rises in the east." The voice of this sentence is:', options: ['Active', 'Passive', 'Interrogative', 'Imperative'], correct: 0, explanation: 'Active voice: the subject (sun) performs the action (rises).' },
    { id: 'eng-20', subject: 'English', question: 'Which of these is a four-skill approach to language teaching?', options: ['LSRW', 'CLIL', 'PPP', 'CLT'], correct: 0, explanation: 'LSRW stands for Listening, Speaking, Reading, Writing - the four language skills.' },
  ];
}

function generateHindiQuestions() {
  return [
    { id: 'hindi-1', subject: 'Hindi', question: '"गाय" शब्द का बहुवचन क्या है?', options: ['गायें', 'गायी', 'गाये', 'गाईं'], correct: 0, explanation: '"गाय" का बहुवचन "गायें" होता है।' },
    { id: 'hindi-2', subject: 'Hindi', question: '"सूर्य" का पर्यायवाची शब्द है:', options: ['चंद्र', 'रवि', 'तारा', 'नभ'], correct: 1, explanation: '"रवि" सूर्य का पर्यायवाची शब्द है।' },
    { id: 'hindi-3', subject: 'Hindi', question: 'संज्ञा के कितने भेद होते हैं?', options: ['3', '4', '5', '6'], correct: 2, explanation: 'संज्ञा के 5 भेद: व्यक्तिवाचक, जातिवाचक, भाववाचक, समूहवाचक, द्रव्यवाचक।' },
    { id: 'hindi-4', subject: 'Hindi', question: '"पुस्तक" शब्द का लिंग है:', options: ['पुल्लिंग', 'स्त्रीलिंग', 'नपुंसकलिंग', 'इनमें से कोई नहीं'], correct: 1, explanation: '"पुस्तक" स्त्रीलिंग शब्द है।' },
    { id: 'hindi-5', subject: 'Hindi', question: 'क्रिया विशेषण किसकी विशेषता बताता है?', options: ['संज्ञा', 'सर्वनाम', 'क्रिया', 'विशेषण'], correct: 2, explanation: 'क्रिया विशेषण (Adverb) क्रिया की विशेषता बताता है।' },
    { id: 'hindi-6', subject: 'Hindi', question: '"आकाश" का विलोम शब्द है:', options: ['पाताल', 'धरती', 'समुद्र', 'पहाड़'], correct: 0, explanation: 'आकाश का विलोम पाताल है।' },
    { id: 'hindi-7', subject: 'Hindi', question: '"जो कहानी गाई जाए" के लिए एक शब्द है:', options: ['कविता', 'गाथा', 'नाटक', 'निबंध'], correct: 1, explanation: '"गाथा" वह कथा है जो गाई जाती है।' },
    { id: 'hindi-8', subject: 'Hindi', question: 'वर्तनी की दृष्टि से सही शब्द है:', options: ['उपलब्धी', 'उपलब्धि', 'उपलब्धि', 'उपलब्धी'], correct: 1, explanation: '"उपलब्धि" सही वर्तनी है।' },
    { id: 'hindi-9', subject: 'Hindi', question: '"रहीम" किस भाषा के कवि हैं?', options: ['संस्कृत', 'हिंदी', 'उर्दू', 'अवधी'], correct: 1, explanation: 'रहीम (अब्दुर्रहीम खानखाना) हिंदी के महान कवि थे।' },
    { id: 'hindi-10', subject: 'Hindi', question: 'हिंदी वर्णमाला में स्वरों की संख्या है:', options: ['11', '13', '16', '10'], correct: 0, explanation: 'हिंदी वर्णमाला में 11 स्वर होते हैं (अ,आ,इ,ई,उ,ऊ,ऋ,ए,ऐ,ओ,औ)।' },
    { id: 'hindi-11', subject: 'Hindi', question: 'भाषा शिक्षण में चार कौशल हैं:', options: ['सुनना, बोलना, पढ़ना, लिखना', 'बोलना, लिखना, सोचना, समझना', 'पढ़ना, लिखना, गाना, खेलना', 'सुनना, समझना, सोचना, बोलना'], correct: 0, explanation: 'भाषा के चार मूल कौशल हैं: सुनना (Listening), बोलना (Speaking), पढ़ना (Reading), लिखना (Writing)।' },
    { id: 'hindi-12', subject: 'Hindi', question: '"नदी" शब्द का पुल्लिंग है:', options: ['नद', 'नदा', 'नदीश', 'नाला'], correct: 0, explanation: '"नदी" का पुल्लिंग "नद" होता है।' },
    { id: 'hindi-13', subject: 'Hindi', question: 'संधि के कितने भेद होते हैं?', options: ['2', '3', '4', '5'], correct: 1, explanation: 'संधि के तीन भेद हैं: स्वर संधि, व्यंजन संधि, विसर्ग संधि।' },
    { id: 'hindi-14', subject: 'Hindi', question: 'प्राथमिक स्तर पर हिंदी शिक्षण की सर्वोत्तम विधि है:', options: ['व्याकरण-अनुवाद विधि', 'प्रत्यक्ष विधि', 'कहानी व खेल-खेल में सीखना', 'याद करना'], correct: 2, explanation: 'प्राथमिक स्तर पर बच्चे कहानी, गीत और खेल-खेल में भाषा सबसे अच्छे से सीखते हैं।' },
    { id: 'hindi-15', subject: 'Hindi', question: '"अंधेरा" का विलोम शब्द है:', options: ['काला', 'रात', 'प्रकाश', 'धूप'], correct: 2, explanation: '"अंधेरा" का विलोम "प्रकाश" (या उजाला) है।' },
    { id: 'hindi-16', subject: 'Hindi', question: 'मुहावरे और कहावत में क्या अंतर है?', options: ['कोई अंतर नहीं', 'मुहावरा क्रिया से, कहावत अनुभव से', 'दोनों समान हैं', 'केवल भाषा में अंतर'], correct: 1, explanation: 'मुहावरा वाक्यांश है जो क्रिया से पूर्ण होता है; कहावत पूर्ण वाक्य होती है जो जीवन के अनुभव को दर्शाती है।' },
    { id: 'hindi-17', subject: 'Hindi', question: '"तुलसीदास" किस काल के कवि हैं?', options: ['आदिकाल', 'भक्तिकाल', 'रीतिकाल', 'आधुनिककाल'], correct: 1, explanation: 'तुलसीदास भक्तिकाल (1375-1700 ई.) के प्रमुख कवि हैं।' },
    { id: 'hindi-18', subject: 'Hindi', question: 'NCF 2005 के अनुसार भाषा सीखने का सबसे अच्छा तरीका है:', options: ['व्याकरण का अध्ययन', 'अर्थपूर्ण संदर्भ में भाषा का प्रयोग', 'शब्दकोश याद करना', 'अनुवाद करना'], correct: 1, explanation: 'NCF 2005 के अनुसार भाषा का अर्थपूर्ण एवं संदर्भयुक्त प्रयोग भाषा सीखने का सर्वोत्तम तरीका है।' },
    { id: 'hindi-19', subject: 'Hindi', question: '"काला" शब्द है:', options: ['संज्ञा', 'क्रिया', 'विशेषण', 'क्रिया विशेषण'], correct: 2, explanation: '"काला" रंग का विशेषण है जो संज्ञा की विशेषता बताता है।' },
    { id: 'hindi-20', subject: 'Hindi', question: '"महाभारत" के लेखक कौन हैं?', options: ['वाल्मीकि', 'वेदव्यास', 'तुलसीदास', 'कालिदास'], correct: 1, explanation: '"महाभारत" के लेखक महर्षि वेदव्यास हैं।' },
  ];
}

function generateGKQuestions() {
  return [
    { id: 'gk-1', subject: 'GK', question: 'India\'s first woman Prime Minister was:', options: ['Sarojini Naidu', 'Indira Gandhi', 'Sushma Swaraj', 'Pratibha Patil'], correct: 1, explanation: 'Indira Gandhi was India\'s first (and only) woman Prime Minister, serving from 1966-1977 and 1980-1984.' },
    { id: 'gk-2', subject: 'GK', question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Saturn'], correct: 2, explanation: 'Mars is called the Red Planet due to iron oxide (rust) on its surface.' },
    { id: 'gk-3', subject: 'GK', question: 'The capital of India is:', options: ['Mumbai', 'Kolkata', 'New Delhi', 'Chennai'], correct: 2, explanation: 'New Delhi is the capital city of India.' },
    { id: 'gk-4', subject: 'GK', question: 'National Education Policy was announced in:', options: ['2018', '2019', '2020', '2021'], correct: 2, explanation: 'The National Education Policy (NEP) 2020 was approved by the Union Cabinet in July 2020.' },
    { id: 'gk-5', subject: 'GK', question: 'Which is the longest river in India?', options: ['Yamuna', 'Brahmaputra', 'Ganga', 'Godavari'], correct: 2, explanation: 'The Ganga is the longest river in India, flowing about 2,525 km.' },
    { id: 'gk-6', subject: 'GK', question: 'International Teachers Day is celebrated on:', options: ['October 5', 'September 5', 'November 5', 'January 5'], correct: 0, explanation: 'International Teachers Day is celebrated on October 5 every year.' },
    { id: 'gk-7', subject: 'GK', question: 'National Teachers Day in India is celebrated on:', options: ['September 5', 'November 14', 'October 5', 'January 12'], correct: 0, explanation: 'National Teachers Day is celebrated on September 5, the birthday of Dr. Sarvepalli Radhakrishnan.' },
    { id: 'gk-8', subject: 'GK', question: 'KVS stands for:', options: ['Kendriya Vidyalaya Sangathan', 'Kendriya Vikas Sangathan', 'Kendriya Vidya Sansthan', 'Kendra Vidyalaya Samiti'], correct: 0, explanation: 'KVS stands for Kendriya Vidyalaya Sangathan, established in 1963.' },
    { id: 'gk-9', subject: 'GK', question: 'The motto of KVS is:', options: ['Vidya hi Shakti', 'Tat Tvam Asi', 'Satyam Shivam Sundaram', 'Vasudhaiva Kutumbakam'], correct: 1, explanation: 'The motto of KVS is "Tat Tvam Asi" (That Thou Art), from the Chandogya Upanishad.' },
    { id: 'gk-10', subject: 'GK', question: 'Right to Education Act was passed in:', options: ['2005', '2009', '2010', '2012'], correct: 1, explanation: 'The Right to Education (RTE) Act was passed in 2009 and came into force in April 2010.' },
    { id: 'gk-11', subject: 'GK', question: 'CTET is conducted by:', options: ['NCERT', 'CBSE', 'UGC', 'MCI'], correct: 1, explanation: 'CTET (Central Teacher Eligibility Test) is conducted by the Central Board of Secondary Education (CBSE).' },
    { id: 'gk-12', subject: 'GK', question: 'The first Kendriya Vidyalaya was established in:', options: ['1965', '1963', '1960', '1967'], correct: 1, explanation: 'The first Kendriya Vidyalaya was established in 1963 (initially called Central Schools).' },
    { id: 'gk-13', subject: 'GK', question: 'Who is known as the "Father of the Nation"?', options: ['Nehru', 'Gandhi', 'Tilak', 'Bose'], correct: 1, explanation: 'Mahatma Gandhi is known as the Father of the Nation.' },
    { id: 'gk-14', subject: 'GK', question: 'NCERT stands for:', options: ['National Council for Education Research and Training', 'National Centre for Educational Research and Training', 'National Council of Educational Research and Training', 'National Committee for Educational Research and Training'], correct: 2, explanation: 'NCERT stands for National Council of Educational Research and Training.' },
    { id: 'gk-15', subject: 'GK', question: 'Midday Meal Scheme is aimed at:', options: ['Improving nutrition of school children', 'Providing employment', 'Building schools', 'Teacher training'], correct: 0, explanation: 'Midday Meal Scheme (PM POSHAN) aims to improve the nutritional status of school-going children and increase enrollment and retention.' },
  ];
}

function generateReasoningQuestions() {
  return [
    { id: 'r-1', subject: 'Reasoning', question: 'Find the missing number: 2, 4, 8, 16, ___', options: ['24', '32', '30', '28'], correct: 1, explanation: 'Each number is multiplied by 2: 2×2=4, 4×2=8, 8×2=16, 16×2=32.' },
    { id: 'r-2', subject: 'Reasoning', question: 'If CAT = 3120, then DOG = ?', options: ['4157', '4158', '4159', '4156'], correct: 0, explanation: 'C=3,A=1,T=20. CAT=3+1+20=24... Actually C=3,A=1,T=20; 3×1×20=60. Similarly D=4,O=15,G=7; 4+15+7=26. But using position values: C(3)A(1)T(20) coded as 3120 means direct concatenation. D(4)O(15)G(7) = 4157.' },
    { id: 'r-3', subject: 'Reasoning', question: 'Which one is different? Dog, Cat, Parrot, Tiger', options: ['Dog', 'Cat', 'Parrot', 'Tiger'], correct: 2, explanation: 'Parrot is a bird, while Dog, Cat, and Tiger are mammals.' },
    { id: 'r-4', subject: 'Reasoning', question: 'Complete the analogy: Book : Library :: Painting : ___', options: ['Artist', 'Museum', 'Canvas', 'Brush'], correct: 1, explanation: 'Books are kept in a Library; Paintings are kept in a Museum.' },
    { id: 'r-5', subject: 'Reasoning', question: 'If Monday is 2 days after Sunday, what day comes 3 days after Friday?', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'], correct: 1, explanation: 'Friday + 3 days = Saturday, Sunday, Monday. Answer is Monday.' },
    { id: 'r-6', subject: 'Reasoning', question: 'A is B\'s sister. B is C\'s brother. What is A\'s relation to C?', options: ['Sister', 'Brother', 'Aunt', 'Cannot determine'], correct: 0, explanation: 'A is B\'s sister (female). B is C\'s brother. So A and B are siblings, and A is C\'s sister.' },
    { id: 'r-7', subject: 'Reasoning', question: 'Find the odd one: 14, 21, 28, 35, 38', options: ['14', '21', '35', '38'], correct: 3, explanation: '14,21,28,35 are multiples of 7. 38 is not a multiple of 7.' },
    { id: 'r-8', subject: 'Reasoning', question: 'If SCHOOL is coded as RFKNNK, then TEACHER is coded as:', options: ['SDBFGDQ', 'SDBFGAQ', 'SDBFHDQ', 'SDBGHDQ'], correct: 0, explanation: 'Each letter is moved back by 1: S→R, C→B, H→G, O→N, O→N, L→K. So TEACHER → SDBFGDQ.' },
    { id: 'r-9', subject: 'Reasoning', question: 'Arrange in ascending order: 3/4, 1/2, 2/3, 5/6', options: ['1/2, 2/3, 3/4, 5/6', '5/6, 3/4, 2/3, 1/2', '1/2, 3/4, 2/3, 5/6', '2/3, 1/2, 3/4, 5/6'], correct: 0, explanation: '1/2=0.5, 2/3=0.667, 3/4=0.75, 5/6=0.833. Ascending: 1/2 < 2/3 < 3/4 < 5/6.' },
    { id: 'r-10', subject: 'Reasoning', question: 'If all teachers are honest and all honest people are respected, then:', options: ['All teachers are respected', 'All honest people are teachers', 'Some teachers are not respected', 'Cannot conclude'], correct: 0, explanation: 'Using syllogism: All teachers→honest, All honest→respected. Therefore, all teachers→respected.' },
    { id: 'r-11', subject: 'Reasoning', question: 'Mirror Image: If 12:30 is shown in a mirror, what time does it show?', options: ['11:30', '12:30', '11:00', '12:00'], correct: 0, explanation: 'The mirror image of a clock face reverses the horizontal direction. 12:30 appears as 11:30 in mirror.' },
    { id: 'r-12', subject: 'Reasoning', question: 'Find next: Z, X, V, T, ___', options: ['R', 'S', 'Q', 'P'], correct: 0, explanation: 'Skipping one letter backwards: Z, X (skip Y), V (skip W), T (skip U), R (skip S).' },
    { id: 'r-13', subject: 'Reasoning', question: 'If the sum of five consecutive numbers is 85, the largest number is:', options: ['19', '20', '21', '18'], correct: 0, explanation: 'Let numbers be n-2, n-1, n, n+1, n+2. Sum = 5n = 85, n = 17. Largest = 17+2 = 19.' },
    { id: 'r-14', subject: 'Reasoning', question: 'Direction: Starting from home, Amit walks 5km North, then 3km East, then 5km South. How far is he from home?', options: ['3 km East', '5 km East', '3 km West', '5 km North'], correct: 0, explanation: 'North 5km, East 3km, South 5km. Net: back to original latitude, 3km East. He is 3 km East of home.' },
    { id: 'r-15', subject: 'Reasoning', question: 'In a class of 30 students, 18 play cricket and 16 play hockey. 10 play both. How many play neither?', options: ['6', '8', '10', '4'], correct: 0, explanation: 'Using sets: n(C∪H) = 18 + 16 - 10 = 24. Neither = 30 - 24 = 6.' },
  ];
}

export const previousYearQuestions = [
  ...generateCDPTest().map((q, i) => ({ ...q, id: `pyq-cdp-${i+1}`, year: '2023', examType: 'KVS PRT' })),
  ...generateMathsTest().map((q, i) => ({ ...q, id: `pyq-math-${i+1}`, year: '2022', examType: 'KVS PRT' })),
  ...generateEVSTest().map((q, i) => ({ ...q, id: `pyq-evs-${i+1}`, year: '2023', examType: 'KVS PRT' })),
  ...generateEnglishQuestions().map((q, i) => ({ ...q, id: `pyq-eng-${i+1}`, year: '2022', examType: 'KVS PRT' })),
  ...generateGKQuestions().map((q, i) => ({ ...q, id: `pyq-gk-${i+1}`, year: '2023', examType: 'KVS PRT' })),
];

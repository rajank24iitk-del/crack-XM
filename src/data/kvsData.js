// KVS PRT MCQ Question Bank
// Subjects: Child Development & Pedagogy, English, Hindi, EVS, Maths, GK/Current Affairs

export const kvsSubjects = [
  {
    id: 'cdp',
    name: 'Child Development & Pedagogy',
    shortName: 'CDP',
    icon: '🧠',
    color: '#6C63FF',
    gradient: 'linear-gradient(135deg, #6C63FF 0%, #8B83FF 100%)',
    description: 'Child psychology, development theories, teaching-learning process, inclusive education',
    topics: [
      'Growth & Development', 'Piaget Theory', 'Vygotsky Theory', 'Kohlberg Theory',
      'Learning Theories', 'Motivation', 'Inclusive Education', 'Assessment & Evaluation',
      'NCF 2005', 'NEP 2020', 'RTI Act 2009', 'Intelligence & Creativity'
    ],
    questionCount: 30,
    weightage: '30 marks in exam'
  },
  {
    id: 'english',
    name: 'English Language',
    shortName: 'English',
    icon: '📖',
    color: '#FF6B6B',
    gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)',
    description: 'Grammar, comprehension, pedagogy of language teaching',
    topics: [
      'Grammar', 'Reading Comprehension', 'Vocabulary', 'Language Skills',
      'Pedagogy of English', 'Language Acquisition', 'Error Analysis', 'Writing Skills'
    ],
    questionCount: 30,
    weightage: '30 marks in exam'
  },
  {
    id: 'hindi',
    name: 'Hindi Language',
    shortName: 'Hindi',
    icon: '🔤',
    color: '#FF9F43',
    gradient: 'linear-gradient(135deg, #FF9F43 0%, #FECA57 100%)',
    description: 'व्याकरण, पठन-कौशल, हिंदी शिक्षण शास्त्र',
    topics: [
      'व्याकरण', 'पठन बोध', 'शब्द भंडार', 'रचनात्मक लेखन',
      'हिंदी शिक्षण', 'भाषा अधिग्रहण', 'त्रुटि विश्लेषण', 'काव्य शास्त्र'
    ],
    questionCount: 30,
    weightage: '30 marks in exam'
  },
  {
    id: 'maths',
    name: 'Mathematics',
    shortName: 'Maths',
    icon: '📐',
    color: '#4ECDC4',
    gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A0A0 100%)',
    description: 'Primary level mathematics (Class 1-5), pedagogy of mathematics',
    topics: [
      'Numbers & Operations', 'Shapes & Space', 'Measurement', 'Data Handling',
      'Patterns', 'Fractions', 'Money', 'Time', 'Pedagogy of Mathematics'
    ],
    questionCount: 30,
    weightage: '30 marks in exam',
    ncertBooks: [
      { class: 1, title: 'Joyful Mathematics - Class 1', url: 'https://ncert.nic.in/textbook/pdf/iemh1dd.pdf', driveLink: 'https://drive.google.com/file/d/1-ncert-class1-maths/view' },
      { class: 2, title: 'Math-Magic - Class 2', url: 'https://ncert.nic.in/textbook/pdf/iemh2dd.pdf', driveLink: 'https://drive.google.com/file/d/1-ncert-class2-maths/view' },
      { class: 3, title: 'Math-Magic - Class 3', url: 'https://ncert.nic.in/textbook/pdf/iemh3dd.pdf', driveLink: 'https://drive.google.com/file/d/1-ncert-class3-maths/view' },
      { class: 4, title: 'Math-Magic - Class 4', url: 'https://ncert.nic.in/textbook/pdf/iemh4dd.pdf', driveLink: 'https://drive.google.com/file/d/1-ncert-class4-maths/view' },
      { class: 5, title: 'Math-Magic - Class 5', url: 'https://ncert.nic.in/textbook/pdf/iemh5dd.pdf', driveLink: 'https://drive.google.com/file/d/1-ncert-class5-maths/view' }
    ]
  },
  {
    id: 'evs',
    name: 'Environmental Studies',
    shortName: 'EVS',
    icon: '🌿',
    color: '#2ECC71',
    gradient: 'linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)',
    description: 'Environmental concepts, ecology, social science for primary classes',
    topics: [
      'Food & Nutrition', 'Plants & Animals', 'Water', 'Weather & Climate',
      'Family & Society', 'Transport & Communication', 'Conservation', 'Pedagogy of EVS'
    ],
    questionCount: 30,
    weightage: '30 marks in exam'
  },
  {
    id: 'gk',
    name: 'General Knowledge & Current Affairs',
    shortName: 'GK/CA',
    icon: '🌍',
    color: '#9B59B6',
    gradient: 'linear-gradient(135deg, #9B59B6 0%, #8E44AD 100%)',
    description: 'General awareness, current affairs, India & world affairs',
    topics: [
      'History', 'Geography', 'Polity', 'Economy', 'Science & Tech',
      'Sports', 'Awards', 'Current Affairs 2024-25', 'International Affairs'
    ],
    questionCount: 10,
    weightage: '10 marks in exam'
  },
  {
    id: 'reasoning',
    name: 'Reasoning & Mental Ability',
    shortName: 'Reasoning',
    icon: '🧩',
    color: '#E74C3C',
    gradient: 'linear-gradient(135deg, #E74C3C 0%, #C0392B 100%)',
    description: 'Logical reasoning, mental ability, data interpretation',
    topics: [
      'Series', 'Analogy', 'Classification', 'Coding-Decoding',
      'Blood Relations', 'Direction Test', 'Puzzles', 'Data Interpretation'
    ],
    questionCount: 10,
    weightage: '10 marks in exam'
  }
];

export const kvsExamPattern = {
  parts: [
    { name: 'Part I', subject: 'Language Proficiency (English & Hindi)', marks: 40, questions: 40, time: null },
    { name: 'Part II', subject: 'General Awareness & Reasoning', marks: 20, questions: 20, time: null },
    { name: 'Part III', subject: 'Subject Specific (Maths + EVS)', marks: 60, questions: 60, time: null },
    { name: 'Part IV', subject: 'Child Development & Pedagogy (including subject pedagogy)', marks: 80, questions: 80, time: null },
  ],
  totalMarks: 200,
  totalQuestions: 180,
  duration: 180, // minutes
  negativeMarking: false,
  passingMarks: 90,
  medium: 'English / Hindi'
};

export const kvsOfficialLinks = {
  notification: 'https://kvsangathan.nic.in/RecruitmentNotice/Rect-Advt-KVS-PRT-2024.pdf',
  eligibility: 'https://kvsangathan.nic.in',
  syllabus: 'https://kvsangathan.nic.in/RecruitmentNotice/Syllabus-PRT.pdf',
  officialSite: 'https://kvsangathan.nic.in',
  applyLink: 'https://recruitment.kvs.gov.in'
};

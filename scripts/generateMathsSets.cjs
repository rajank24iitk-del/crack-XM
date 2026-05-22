const fs = require('fs');
const path = require('path');

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateSet(setId, generatorFunc) {
  const qs = [];
  for (let i = 0; i < 25; i++) {
    const q = generatorFunc(i);
    // Ensure uniqueness or just push
    q.id = `${setId}-${i + 1}`;
    q.subject = 'Mathematics';
    qs.push(q);
  }
  return qs;
}

// Helpers for options
function makeOptions(correctVal, ...wrongVals) {
  const opts = [correctVal, ...wrongVals];
  // shuffle
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return {
    options: opts.map(String),
    correct: opts.indexOf(correctVal)
  };
}

const sets = {};

// 1. numbers-cls1
sets['numbers-cls1'] = generateSet('numbers-cls1', (i) => {
  const type = rand(0, 2);
  if (type === 0) {
    const n = rand(5, 48);
    const opts = makeOptions(n + 1, n - 1, n + 2, n + 10);
    return {
      topic: 'Numbers (Class 1)',
      question: `Which number comes just after ${n}?`,
      ...opts,
      explanation: `Numbers go in sequence. After ${n} comes ${n + 1}.`
    };
  } else if (type === 1) {
    const n = rand(10, 50);
    const opts = makeOptions(n - 1, n + 1, n - 2, n - 10);
    return {
      topic: 'Numbers (Class 1)',
      question: `Which number comes just before ${n}?`,
      ...opts,
      explanation: `Numbers go in sequence. Before ${n} comes ${n - 1}.`
    };
  } else {
    const n = rand(10, 90);
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const opts = makeOptions(`${tens} tens and ${ones} ones`, `${ones} tens and ${tens} ones`, `${n} tens`, `${tens} ones`);
    return {
      topic: 'Numbers (Class 1)',
      question: `How many tens and ones are there in ${n}?`,
      ...opts,
      explanation: `In ${n}, the first digit represents tens (${tens}) and the second represents ones (${ones}).`
    };
  }
});

// 2. addition-cls1
sets['addition-cls1'] = generateSet('addition-cls1', (i) => {
  const isAdd = rand(0, 1) === 0;
  if (isAdd) {
    const a = rand(1, 15);
    const b = rand(1, 10);
    const ans = a + b;
    const opts = makeOptions(ans, ans + 1, ans - 1, ans + 2);
    return {
      topic: 'Addition & Subtraction (Class 1)',
      question: `What is ${a} + ${b}?`,
      ...opts,
      explanation: `${a} + ${b} = ${ans}`
    };
  } else {
    const a = rand(5, 20);
    const b = rand(1, a - 1);
    const ans = a - b;
    const opts = makeOptions(ans, ans + 1, ans - 1, ans + 2);
    return {
      topic: 'Addition & Subtraction (Class 1)',
      question: `What is ${a} - ${b}?`,
      ...opts,
      explanation: `${a} - ${b} = ${ans}`
    };
  }
});

// 3. shapes-cls1
const shapeNames = ['Circle', 'Square', 'Triangle', 'Rectangle'];
sets['shapes-cls1'] = generateSet('shapes-cls1', (i) => {
  const type = rand(0, 2);
  if (type === 0) {
    const s = shapeNames[rand(0, 3)];
    const qMap = {
      'Circle': { q: 'Which shape has no corners?', ans: 'Circle' },
      'Square': { q: 'Which shape has 4 equal sides?', ans: 'Square' },
      'Triangle': { q: 'Which shape has 3 sides?', ans: 'Triangle' },
      'Rectangle': { q: 'Which shape has 4 sides, with opposite sides equal?', ans: 'Rectangle' }
    };
    const opts = makeOptions(qMap[s].ans, ...shapeNames.filter(x => x !== qMap[s].ans));
    return {
      topic: 'Shapes & Space (Class 1)',
      question: qMap[s].q,
      ...opts,
      explanation: `A ${qMap[s].ans.toLowerCase()} fits this description perfectly.`
    };
  } else {
    const objMap = {
      'Coin': 'Circle',
      'Book': 'Rectangle',
      'Dice face': 'Square',
      'Slice of pizza': 'Triangle'
    };
    const obj = Object.keys(objMap)[rand(0, 3)];
    const ans = objMap[obj];
    const opts = makeOptions(ans, ...shapeNames.filter(x => x !== ans));
    return {
      topic: 'Shapes & Space (Class 1)',
      question: `A ${obj.toLowerCase()} looks most like which shape?`,
      ...opts,
      explanation: `A ${obj.toLowerCase()} typically takes the shape of a ${ans.toLowerCase()}.`
    };
  }
});

// 4. numbers-cls2
sets['numbers-cls2'] = generateSet('numbers-cls2', (i) => {
  const n = rand(100, 999);
  const type = rand(0, 2);
  if (type === 0) {
    const h = Math.floor(n / 100);
    const opts = makeOptions(h, h + 1, h * 10, h * 100);
    return {
      topic: 'Place Value & Numbers (Class 2)',
      question: `What is the face value of the digit in the hundreds place for the number ${n}?`,
      ...opts,
      explanation: `In ${n}, the digit in the hundreds place is ${h}.`
    };
  } else if (type === 1) {
    const h = Math.floor(n / 100);
    const t = Math.floor((n % 100) / 10);
    const o = n % 10;
    const exp = `${h * 100} + ${t * 10} + ${o}`;
    const w1 = `${h * 100} + ${o * 10} + ${t}`;
    const w2 = `${t * 100} + ${h * 10} + ${o}`;
    const w3 = `${h * 10} + ${t * 10} + ${o}`;
    const opts = makeOptions(exp, w1, w2, w3);
    return {
      topic: 'Place Value & Numbers (Class 2)',
      question: `What is the expanded form of ${n}?`,
      ...opts,
      explanation: `${n} can be expanded as ${h} hundreds, ${t} tens, and ${o} ones.`
    };
  } else {
    const a = rand(100, 500);
    const b = rand(501, 999);
    const opts = makeOptions('>', '<', '=', '+');
    return {
      topic: 'Place Value & Numbers (Class 2)',
      question: `Which sign correctly compares the numbers: ${a} ___ ${b}?`,
      ...makeOptions('<', '>', '=', '+'),
      explanation: `${a} is less than ${b}.`
    };
  }
});

// 5. operations-cls2
sets['operations-cls2'] = generateSet('operations-cls2', (i) => {
  const type = rand(0, 1);
  if (type === 0) {
    const a = rand(20, 80);
    const b = rand(10, 90);
    const ans = a + b;
    const opts = makeOptions(ans, ans + 10, ans - 10, ans + 2);
    return {
      topic: 'Operations (Class 2)',
      question: `Raju has ${a} apples and gets ${b} more. How many apples does he have in total?`,
      ...opts,
      explanation: `Total apples = ${a} + ${b} = ${ans}`
    };
  } else {
    const a = rand(50, 150);
    const b = rand(10, a - 10);
    const ans = a - b;
    const opts = makeOptions(ans, ans + 10, ans - 10, ans + 2);
    return {
      topic: 'Operations (Class 2)',
      question: `A shop had ${a} pencils. ${b} were sold. How many are left?`,
      ...opts,
      explanation: `Pencils left = ${a} - ${b} = ${ans}`
    };
  }
});

// 6. money-cls2
sets['money-cls2'] = generateSet('money-cls2', (i) => {
  const r1 = rand(10, 50);
  const r2 = rand(5, 30);
  const type = rand(0, 1);
  if (type === 0) {
    const ans = r1 + r2;
    const opts = makeOptions(`₹${ans}`, `₹${ans + 5}`, `₹${ans - 5}`, `₹${ans + 10}`);
    return {
      topic: 'Money & Time (Class 2)',
      question: `You buy a toy for ₹${r1} and a notebook for ₹${r2}. How much do you spend in total?`,
      ...opts,
      explanation: `Total spend = ${r1} + ${r2} = ₹${ans}`
    };
  } else {
    const total = rand(50, 100);
    const spend = rand(10, total - 10);
    const left = total - spend;
    const opts = makeOptions(`₹${left}`, `₹${left + 10}`, `₹${left - 10}`, `₹${total + spend}`);
    return {
      topic: 'Money & Time (Class 2)',
      question: `You have a ₹${total} note. You spend ₹${spend}. How much change will you get back?`,
      ...opts,
      explanation: `Change = ${total} - ${spend} = ₹${left}`
    };
  }
});

// 7. multiplication-cls3
sets['multiplication-cls3'] = generateSet('multiplication-cls3', (i) => {
  const type = rand(0, 1);
  if (type === 0) {
    const a = rand(2, 12);
    const b = rand(3, 10);
    const ans = a * b;
    const opts = makeOptions(ans, ans + a, ans - b, ans + 2);
    return {
      topic: 'Multiplication & Division (Class 3)',
      question: `What is ${a} × ${b}?`,
      ...opts,
      explanation: `${a} × ${b} = ${ans}`
    };
  } else {
    const b = rand(2, 9);
    const ans = rand(3, 12);
    const a = b * ans;
    const opts = makeOptions(ans, ans + 1, ans - 1, ans + 2);
    return {
      topic: 'Multiplication & Division (Class 3)',
      question: `What is ${a} ÷ ${b}?`,
      ...opts,
      explanation: `${a} ÷ ${b} = ${ans}`
    };
  }
});

// 8. fractions-cls3
sets['fractions-cls3'] = generateSet('fractions-cls3', (i) => {
  const denoms = [2, 3, 4, 5, 8, 10];
  const d = denoms[rand(0, denoms.length - 1)];
  const n = rand(1, d - 1);
  const type = rand(0, 1);
  if (type === 0) {
    const opts = makeOptions(`${n}/${d}`, `${d}/${n}`, `${n + 1}/${d}`, `${n}/${d + 1}`);
    return {
      topic: 'Fractions (Class 3)',
      question: `If a pizza is cut into ${d} equal pieces and you eat ${n} pieces, what fraction did you eat?`,
      ...opts,
      explanation: `You ate ${n} out of ${d} pieces, which is ${n}/${d}.`
    };
  } else {
    const opts = makeOptions(`${n}/${d}`, `${n + 1}/${d}`, `${n - 1 > 0 ? n - 1 : 1}/${d}`, `1/${d}`);
    return {
      topic: 'Fractions (Class 3)',
      question: `Which fraction represents ${n} out of ${d} equal parts?`,
      ...opts,
      explanation: `The numerator is ${n} and the denominator is ${d}, making it ${n}/${d}.`
    };
  }
});

// 9. measurement-cls3
sets['measurement-cls3'] = generateSet('measurement-cls3', (i) => {
  const type = rand(0, 2);
  if (type === 0) {
    const m = rand(2, 15);
    const cm = m * 100;
    const opts = makeOptions(`${cm} cm`, `${cm / 10} cm`, `${cm * 10} cm`, `${m} cm`);
    return {
      topic: 'Measurement (Class 3)',
      question: `How many centimeters are there in ${m} meters?`,
      ...opts,
      explanation: `1 meter = 100 centimeters. So, ${m} meters = ${m} × 100 = ${cm} cm.`
    };
  } else if (type === 1) {
    const kg = rand(3, 12);
    const g = kg * 1000;
    const opts = makeOptions(`${g} g`, `${g / 10} g`, `${g / 100} g`, `${kg * 100} g`);
    return {
      topic: 'Measurement (Class 3)',
      question: `Convert ${kg} kg to grams.`,
      ...opts,
      explanation: `1 kg = 1000 g. So, ${kg} kg = ${kg} × 1000 = ${g} g.`
    };
  } else {
    const l = rand(2, 9);
    const ml = l * 1000;
    const opts = makeOptions(`${ml} ml`, `${ml / 10} ml`, `${l * 100} ml`, `${ml * 10} ml`);
    return {
      topic: 'Measurement (Class 3)',
      question: `How many milliliters are in ${l} liters?`,
      ...opts,
      explanation: `1 liter = 1000 milliliters. So, ${l} liters = ${l * 1000} ml.`
    };
  }
});

// 10. factors-cls4
sets['factors-cls4'] = generateSet('factors-cls4', (i) => {
  const type = rand(0, 1);
  if (type === 0) {
    const nums = [12, 15, 18, 20, 24];
    const n = nums[rand(0, nums.length - 1)];
    const getFactors = (num) => {
      const f = [];
      for (let j = 1; j <= num; j++) if (num % j === 0) f.push(j);
      return f.join(', ');
    };
    const ans = getFactors(n);
    const w1 = getFactors(n - 2);
    const w2 = getFactors(n + 1);
    const w3 = getFactors(n + 2);
    const opts = makeOptions(ans, w1 || '1, 2, 3', w2 || '1, 5', w3 || '1, 2');
    return {
      topic: 'Factors & Multiples (Class 4)',
      question: `What are all the factors of ${n}?`,
      ...opts,
      explanation: `The numbers that divide ${n} perfectly are ${ans}.`
    };
  } else {
    const n = rand(3, 9);
    const ans = [n, n * 2, n * 3, n * 4].join(', ');
    const opts = makeOptions(ans, [n, n * 2, n * 4, n * 5].join(', '), [n * 2, n * 3, n * 4, n * 5].join(', '), [1, 2, 3, 4].map(x => x * (n + 1)).join(', '));
    return {
      topic: 'Factors & Multiples (Class 4)',
      question: `What are the first 4 multiples of ${n}?`,
      ...opts,
      explanation: `The multiples are ${n}×1, ${n}×2, ${n}×3, ${n}×4, which are ${ans}.`
    };
  }
});

// 11. geometry-cls4
sets['geometry-cls4'] = generateSet('geometry-cls4', (i) => {
  const type = rand(0, 1);
  if (type === 0) {
    const s = rand(4, 15);
    const ans = 4 * s;
    const opts = makeOptions(`${ans}`, `${s * s}`, `${ans + 2}`, `${ans - 2}`);
    return {
      topic: 'Geometry - Area & Perimeter (Class 4)',
      question: `What is the perimeter of a square with a side length of ${s} cm?`,
      ...opts,
      explanation: `Perimeter of a square = 4 × side = 4 × ${s} = ${ans} cm.`
    };
  } else {
    const l = rand(5, 20);
    const b = rand(2, 10);
    const ans = l * b;
    const opts = makeOptions(`${ans}`, `${2 * (l + b)}`, `${ans + 5}`, `${ans - 5}`);
    return {
      topic: 'Geometry - Area & Perimeter (Class 4)',
      question: `What is the area of a rectangle with length ${l} cm and breadth ${b} cm?`,
      ...opts,
      explanation: `Area = length × breadth = ${l} × ${b} = ${ans} sq cm.`
    };
  }
});

// 12. fractions-decimals-cls4
sets['fractions-decimals-cls4'] = generateSet('fractions-decimals-cls4', (i) => {
  const denoms = [10, 100];
  const d = denoms[rand(0, 1)];
  const n = d === 10 ? rand(1, 9) : rand(11, 99);
  const ans = (n / d).toString();
  const opts = makeOptions(ans, (n / 1000).toString(), (n / (d === 10 ? 100 : 10)).toString(), (n + 1 / d).toString());
  return {
    topic: 'Fractions & Decimals (Class 4)',
    question: `Write the fraction ${n}/${d} as a decimal.`,
    ...opts,
    explanation: `${n} divided by ${d} is ${ans}.`
  };
});

// 13. decimals-cls5
sets['decimals-cls5'] = generateSet('decimals-cls5', (i) => {
  const type = rand(0, 1);
  if (type === 0) {
    const a = rand(10, 50) / 10;
    const b = rand(10, 50) / 10;
    const ans = (a + b).toFixed(1);
    const opts = makeOptions(ans, (a + b + 0.1).toFixed(1), (a + b - 0.1).toFixed(1), (a + b + 1).toFixed(1));
    return {
      topic: 'Decimals & Percentages (Class 5)',
      question: `What is ${a.toFixed(1)} + ${b.toFixed(1)}?`,
      ...opts,
      explanation: `${a.toFixed(1)} + ${b.toFixed(1)} = ${ans}`
    };
  } else {
    const p = [10, 20, 25, 50, 75][rand(0, 4)];
    const val = rand(2, 10) * 10;
    const ans = (p / 100) * val;
    const opts = makeOptions(ans, ans + 10, ans - 5, ans * 2);
    return {
      topic: 'Decimals & Percentages (Class 5)',
      question: `What is ${p}% of ${val}?`,
      ...opts,
      explanation: `${p}% of ${val} = (${p}/100) × ${val} = ${ans}`
    };
  }
});

// 14. ratio-cls5
sets['ratio-cls5'] = generateSet('ratio-cls5', (i) => {
  const r1 = rand(2, 5);
  const r2 = rand(2, 5);
  const multiplier = rand(2, 6);
  const v1 = r1 * multiplier;
  const ans = r2 * multiplier;
  const opts = makeOptions(ans, ans + multiplier, ans - multiplier, ans * 2);
  return {
    topic: 'Ratio & Proportion (Class 5)',
    question: `The ratio of boys to girls in a class is ${r1}:${r2}. If there are ${v1} boys, how many girls are there?`,
    ...opts,
    explanation: `Since ${r1} parts = ${v1}, 1 part = ${multiplier}. So ${r2} parts = ${r2} × ${multiplier} = ${ans} girls.`
  };
});

// 15. data-cls5
sets['data-cls5'] = generateSet('data-cls5', (i) => {
  const nums = Array.from({ length: 4 }, () => rand(10, 30));
  const sum = nums.reduce((a, b) => a + b, 0);
  const ans = sum / 4;
  const opts = makeOptions(ans, ans + 2, ans - 2, sum);
  return {
    topic: 'Data Handling (Class 5)',
    question: `What is the average of ${nums.join(', ')}?`,
    ...opts,
    explanation: `Average = Sum / Count = ${sum} / 4 = ${ans}.`
  };
});

// 16. pedagogy-maths
const pedQList = [
  "According to NCF 2005, the main goal of mathematics education in school is to:",
  "Which of the following is most appropriate for introducing the concept of fractions to primary students?",
  "A teacher uses Dienes blocks (Base-ten blocks). Which concept is best taught using this?",
  "Mathematics anxiety is most commonly caused by:",
  "The most effective way to teach geometry in primary classes is through:",
  "Which of the following is an open-ended question?",
  "In primary classes, shapes should be introduced through:",
  "Formative assessment in mathematics primarily focuses on:",
  "According to Piaget, primary school children (7-11 years) are in which stage of cognitive development?",
  "Which of the following represents a constructivist approach in a mathematics classroom?",
  "What is the best way to handle a student's repeated calculation errors?",
  "Which teaching aid is most useful for demonstrating the concept of symmetry?",
  "To teach the concept of 'measurement', a teacher should first:",
  "A student writes 'forty-two' as '402'. The teacher should:",
  "Mental math activities in primary classes help in:",
  "Which is NOT a characteristic of a good mathematics textbook?",
  "Word problems in mathematics at the primary level are introduced to:",
  "Which approach is best for teaching 'addition of money'?",
  "What is the purpose of using a Geo-board in a math class?",
  "According to Vygotsky's theory, mathematics learning happens best through:",
  "To assess a student's understanding of place value, which question is best?",
  "A teacher asks students to sort leaves collected from the playground. This activity develops:",
  "Which concept cannot be effectively taught using an abacus?",
  "In mathematics teaching, 'heuristics' refers to:",
  "Which of the following aligns with the recommendations of NEP 2020 for foundational mathematics?"
];

const pedA = [
  { c: "Mathematize the child's thought processes", w: ["Prepare for exams", "Calculate faster", "Memorize formulas"] },
  { c: "Paper folding activities and real-life objects", w: ["Writing definitions", "Solving textbook problems", "Using number lines only"] },
  { c: "Place value and arithmetic operations", w: ["Fractions", "Geometry", "Data handling"] },
  { c: "Fear of failure and emphasis on rote learning", w: ["Lack of intelligence", "Too many games", "Visual learning"] },
  { c: "Handling concrete 2D and 3D objects", w: ["Memorizing definitions", "Drawing on board only", "Reading textbook"] },
  { c: "Write two numbers whose sum is 15", w: ["What is 7 + 8?", "What is the perimeter of a 4x4 square?", "Multiply 3 by 5"] },
  { c: "Sorting and classifying everyday objects", w: ["Memorizing properties", "Drawing them precisely", "Calculating area"] },
  { c: "Identifying learning gaps and improving teaching", w: ["Ranking students", "Final grading", "Promoting to next class"] },
  { c: "Concrete Operational", w: ["Sensorimotor", "Pre-operational", "Formal Operational"] },
  { c: "Students exploring patterns and deriving rules", w: ["Teacher solving problems on board", "Students copying answers", "Rote memorization of tables"] },
  { c: "Analyze the errors to understand the misconception", w: ["Punish the student", "Give more practice of the same type", "Ignore it"] },
  { c: "Paper folding and ink blots", w: ["Number line", "Abacus", "Base-ten blocks"] },
  { c: "Use non-standard units (handspan, footsteps)", w: ["Introduce standard units (cm, m)", "Give formula for conversion", "Solve textbook questions"] },
  { c: "Use place value manipulatives to clarify the concept", w: ["Mark it wrong and move on", "Tell the correct spelling", "Give 10 similar problems"] },
  { c: "Developing estimation and fast calculation skills", w: ["Memorizing steps", "Writing neatly", "Solving complex equations"] },
  { c: "Focusing heavily on abstract algorithms without context", w: ["Connecting concepts to daily life", "Providing varied exercises", "Using illustrations"] },
  { c: "Connect mathematical concepts to real-life situations", w: ["Improve reading skills", "Make math difficult", "Test vocabulary"] },
  { c: "Role-playing a shopping activity with fake currency", w: ["Writing additions on board", "Memorizing currency values", "Reading textbook examples"] },
  { c: "Teaching properties of 2D shapes and area/perimeter", w: ["Teaching fractions", "Teaching place value", "Teaching volume of 3D shapes"] },
  { c: "Social interaction and peer scaffolding", w: ["Isolated drill practice", "Watching videos alone", "Silent reading"] },
  { c: "Explain the difference between the 5 in 52 and the 5 in 25", w: ["Write 50 in words", "What comes after 99?", "Add 10 and 20"] },
  { c: "Classification and pattern recognition skills", w: ["Measurement skills", "Addition skills", "Geometry skills"] },
  { c: "Complex 3D geometry", w: ["Addition", "Place value", "Subtraction"] },
  { c: "A problem-solving approach where students discover solutions", w: ["Memorizing steps", "Teacher-led lecture", "Using calculators"] },
  { c: "Play-based, activity-based, and discovery-based learning", w: ["Rote memorization of tables", "Strict examination from Class 1", "Reducing math periods"] }
];

sets['pedagogy-maths'] = generateSet('pedagogy-maths', (i) => {
  const q = pedQList[i % pedQList.length];
  const item = pedA[i % pedA.length];
  const opts = makeOptions(item.c, ...item.w);
  return {
    topic: 'Pedagogy of Mathematics',
    question: q,
    ...opts,
    explanation: `This aligns with modern constructivist and activity-based learning approaches for primary mathematics.`
  };
});

const fileContent = `// Auto-generated mathematics practice sets for Crack-XM
export const mathsPracticeData = ${JSON.stringify(sets, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, '../src/data/mathsPracticeSets.js'), fileContent, 'utf-8');
console.log('Maths practice sets generated successfully!');

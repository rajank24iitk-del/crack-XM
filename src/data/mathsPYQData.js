// Mathematics PYQ Data for KVS PRT — Class 1 to 5
// Organized topic-wise; within each topic, questions are tagged by year and class

export const mathsPYQTopics = [
  {
    id: 'numbers',
    name: 'Numbers & Number System',
    icon: '🔢',
    description: 'Place value, comparison, ordering, Roman numerals, large numbers (Class 1–5)',
    questions: [
      { id: 'mq-num-2024-1', year: '2024', class: 2, question: 'What is the place value of digit 6 in the number 364?', options: ['6', '60', '600', '6000'], correct: 1, explanation: 'In 364, digit 6 is in the tens place. Place value = 6 × 10 = 60.' },
      { id: 'mq-num-2024-2', year: '2024', class: 4, question: 'Which of the following is a prime number?', options: ['27', '51', '57', '53'], correct: 3, explanation: '53 is divisible only by 1 and itself. 27=3³, 51=3×17, 57=3×19.' },
      { id: 'mq-num-2023-1', year: '2023', class: 1, question: 'Which number comes just before 50?', options: ['51', '49', '48', '52'], correct: 1, explanation: 'The number just before 50 is 49 (predecessor of 50).' },
      { id: 'mq-num-2023-2', year: '2023', class: 3, question: 'The number 4,572 in words is:', options: ['Four hundred fifty-two', 'Four thousand five hundred seventy-two', 'Forty-five seventy-two', 'Four thousand five hundred two'], correct: 1, explanation: '4,572 = four thousand five hundred seventy-two.' },
      { id: 'mq-num-2023-3', year: '2023', class: 5, question: 'Which of the following is a composite number?', options: ['2', '3', '7', '9'], correct: 3, explanation: '9 = 3 × 3, so it has factors other than 1 and itself, making it composite.' },
      { id: 'mq-num-2022-1', year: '2022', class: 2, question: 'Even numbers between 11 and 19 are:', options: ['12, 14, 16, 18', '11, 13, 15, 17, 19', '10, 12, 14, 16', '12, 14, 16, 18, 20'], correct: 0, explanation: 'Even numbers between 11 and 19 (exclusive): 12, 14, 16, 18.' },
      { id: 'mq-num-2022-2', year: '2022', class: 4, question: 'What is the Roman numeral for 49?', options: ['XLIX', 'IL', 'VIIII', 'XXXXIX'], correct: 0, explanation: '49 = 40 + 9 = XL + IX = XLIX. The subtraction rule applies: XL = 40, IX = 9.' },
      { id: 'mq-num-2022-3', year: '2022', class: 5, question: 'The predecessor of 10,000 is:', options: ['10,001', '9,999', '9,000', '10,100'], correct: 1, explanation: 'The predecessor (number before) 10,000 is 9,999.' },
      { id: 'mq-num-2019-1', year: '2019', class: 3, question: 'How many tens are there in 430?', options: ['4', '3', '43', '430'], correct: 2, explanation: '430 ÷ 10 = 43. There are 43 tens in 430.' },
      { id: 'mq-num-2019-2', year: '2019', class: 4, question: 'The largest 4-digit number is:', options: ['1000', '9000', '9999', '1001'], correct: 2, explanation: 'The largest 4-digit number is 9999 (all digits are 9).' },
      { id: 'mq-num-2019-3', year: '2019', class: 1, question: 'Which number is greater: 38 or 83?', options: ['38', '83', 'Both are equal', 'Cannot compare'], correct: 1, explanation: 'Comparing tens digit: 8 > 3, so 83 > 38.' },
      { id: 'mq-num-2018-1', year: '2018', class: 5, question: 'A number divisible by both 2 and 3 is always divisible by:', options: ['5', '6', '7', '9'], correct: 1, explanation: 'If a number is divisible by 2 and 3, their LCM is 6, so the number must be divisible by 6.' },
    ]
  },
  {
    id: 'operations',
    name: 'Operations: Add, Subtract, Multiply & Divide',
    icon: '➕',
    description: 'Arithmetic operations and word problems (Class 1–5)',
    questions: [
      { id: 'mq-op-2024-1', year: '2024', class: 1, question: '8 + 7 = ?', options: ['14', '15', '16', '17'], correct: 1, explanation: '8 + 7 = 15. Count on from 8: 9,10,11,12,13,14,15.' },
      { id: 'mq-op-2024-2', year: '2024', class: 3, question: '24 × 5 = ?', options: ['100', '110', '120', '130'], correct: 2, explanation: '24 × 5 = 24 × 5. Since 24 × 10 = 240, 24 × 5 = 120.' },
      { id: 'mq-op-2023-1', year: '2023', class: 2, question: '73 − 28 = ?', options: ['45', '55', '35', '65'], correct: 0, explanation: '73 − 28: Borrow from tens. 13 − 8 = 5, 6 − 2 = 4. Answer: 45.' },
      { id: 'mq-op-2023-2', year: '2023', class: 4, question: '256 ÷ 8 = ?', options: ['30', '32', '34', '28'], correct: 1, explanation: '256 ÷ 8 = 32. (8 × 30 = 240, 256 − 240 = 16, 16 ÷ 8 = 2. Total = 32.)' },
      { id: 'mq-op-2023-3', year: '2023', class: 5, question: 'Simplify using BODMAS: 4 + 3 × 2 − 1', options: ['13', '9', '6', '14'], correct: 1, explanation: 'BODMAS: First multiply 3 × 2 = 6. Then: 4 + 6 − 1 = 9.' },
      { id: 'mq-op-2022-1', year: '2022', class: 2, question: 'A shopkeeper had 85 mangoes. He sold 47. How many are left?', options: ['38', '48', '42', '32'], correct: 0, explanation: '85 − 47 = 38 mangoes remaining.' },
      { id: 'mq-op-2022-2', year: '2022', class: 3, question: 'What is 6 × 9 + 4?', options: ['58', '78', '54', '60'], correct: 0, explanation: 'BODMAS: 6 × 9 = 54 first, then 54 + 4 = 58.' },
      { id: 'mq-op-2022-3', year: '2022', class: 4, question: '1000 − 378 = ?', options: ['621', '622', '628', '632'], correct: 1, explanation: '1000 − 378 = 622. (999 − 378 = 621, +1 = 622).' },
      { id: 'mq-op-2019-1', year: '2019', class: 3, question: '125 × 8 = ?', options: ['900', '1000', '1050', '1100'], correct: 1, explanation: '125 × 8 = 1000. (100 × 8 = 800, 25 × 8 = 200, total = 1000).' },
      { id: 'mq-op-2019-2', year: '2019', class: 5, question: 'The product of two numbers is 144 and one number is 12. The other number is:', options: ['10', '11', '12', '13'], correct: 2, explanation: 'Other number = 144 ÷ 12 = 12.' },
      { id: 'mq-op-2019-3', year: '2019', class: 1, question: 'Which is true? 7 + 3 ___ 8 + 2', options: ['7+3 > 8+2', '7+3 < 8+2', '7+3 = 8+2', 'Cannot compare'], correct: 2, explanation: '7 + 3 = 10 and 8 + 2 = 10. Both are equal.' },
      { id: 'mq-op-2018-1', year: '2018', class: 4, question: 'A farmer has 3 fields. Each produces 245 kg of wheat. Total production is:', options: ['725 kg', '735 kg', '745 kg', '755 kg'], correct: 1, explanation: '245 × 3 = 735 kg.' },
    ]
  },
  {
    id: 'fractions',
    name: 'Fractions, Decimals & Percentages',
    icon: '½',
    description: 'Equivalent fractions, comparison, decimals, percentages (Class 3–5)',
    questions: [
      { id: 'mq-frac-2024-1', year: '2024', class: 4, question: 'Which fraction is equivalent to 2/3?', options: ['4/5', '6/9', '4/7', '3/5'], correct: 1, explanation: '6/9 = 6÷3 / 9÷3 = 2/3. Both have the same value.' },
      { id: 'mq-frac-2024-2', year: '2024', class: 5, question: '0.25 × 4 = ?', options: ['0.1', '1', '10', '0.01'], correct: 1, explanation: '0.25 × 4 = 1.00 = 1. (Since 25 × 4 = 100, shift decimal: 1.00)' },
      { id: 'mq-frac-2023-1', year: '2023', class: 3, question: 'A cake is cut into 8 equal pieces. Ravi eats 3 pieces. What fraction did he eat?', options: ['3/8', '5/8', '1/3', '3/5'], correct: 0, explanation: 'Ravi ate 3 out of 8 equal pieces = 3/8.' },
      { id: 'mq-frac-2023-2', year: '2023', class: 5, question: 'What is 3/4 of 200?', options: ['100', '150', '175', '160'], correct: 1, explanation: '3/4 × 200 = (3 × 200) ÷ 4 = 600 ÷ 4 = 150.' },
      { id: 'mq-frac-2023-3', year: '2023', class: 4, question: 'Which fraction is greater: 5/8 or 3/4?', options: ['5/8', '3/4', 'Both equal', 'Cannot compare'], correct: 1, explanation: '3/4 = 6/8. Since 6/8 > 5/8, the fraction 3/4 is greater.' },
      { id: 'mq-frac-2022-1', year: '2022', class: 5, question: 'Express 75% as a fraction in lowest terms:', options: ['75/100', '3/5', '3/4', '7/10'], correct: 2, explanation: '75/100 = 75÷25 / 100÷25 = 3/4.' },
      { id: 'mq-frac-2022-2', year: '2022', class: 4, question: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/3', '2/4'], correct: 1, explanation: 'LCM of 2 and 4 is 4. 1/2 = 2/4. So 2/4 + 1/4 = 3/4.' },
      { id: 'mq-frac-2022-3', year: '2022', class: 5, question: 'Arrange in ascending order: 0.3, 0.03, 0.33, 0.303', options: ['0.03 < 0.3 < 0.303 < 0.33', '0.3 < 0.03 < 0.33 < 0.303', '0.33 < 0.303 < 0.3 < 0.03', '0.03 < 0.303 < 0.33 < 0.3'], correct: 0, explanation: 'Converting: 0.03 < 0.300 < 0.303 < 0.330. So: 0.03 < 0.3 < 0.303 < 0.33.' },
      { id: 'mq-frac-2019-1', year: '2019', class: 3, question: '1/4 of 12 = ?', options: ['2', '3', '4', '6'], correct: 1, explanation: '1/4 × 12 = 12 ÷ 4 = 3.' },
      { id: 'mq-frac-2019-2', year: '2019', class: 5, question: '2.5 + 3.75 = ?', options: ['6.0', '6.25', '5.25', '6.5'], correct: 1, explanation: '2.50 + 3.75 = 6.25.' },
      { id: 'mq-frac-2018-1', year: '2018', class: 4, question: 'A rope is 3/5 m. Another is 2/5 m. Total length = ?', options: ['5/10 m', '1 m', '6/10 m', '5/25 m'], correct: 1, explanation: '3/5 + 2/5 = 5/5 = 1 m.' },
      { id: 'mq-frac-2018-2', year: '2018', class: 5, question: '15% of 500 = ?', options: ['50', '60', '70', '75'], correct: 3, explanation: '15% of 500 = (15/100) × 500 = 7500/100 = 75.' },
    ]
  },
  {
    id: 'geometry',
    name: 'Geometry, Shapes & Measurement',
    icon: '📐',
    description: 'Shapes, area, perimeter, volume, angles, symmetry (Class 1–5)',
    questions: [
      { id: 'mq-geo-2024-1', year: '2024', class: 3, question: 'How many sides does a hexagon have?', options: ['5', '6', '7', '8'], correct: 1, explanation: 'A hexagon has 6 sides. "Hex" means six in Greek.' },
      { id: 'mq-geo-2024-2', year: '2024', class: 4, question: 'Area of a rectangle with length 12 cm and breadth 5 cm:', options: ['34 sq cm', '60 sq cm', '17 sq cm', '70 sq cm'], correct: 1, explanation: 'Area = length × breadth = 12 × 5 = 60 sq cm.' },
      { id: 'mq-geo-2023-1', year: '2023', class: 2, question: 'Which of the following is a 3D shape?', options: ['Square', 'Triangle', 'Cube', 'Circle'], correct: 2, explanation: 'A cube is a 3-dimensional shape with 6 faces, 12 edges and 8 vertices.' },
      { id: 'mq-geo-2023-2', year: '2023', class: 5, question: 'Area of a triangle with base 8 cm and height 6 cm:', options: ['24 sq cm', '48 sq cm', '14 sq cm', '28 sq cm'], correct: 0, explanation: 'Area of triangle = ½ × base × height = ½ × 8 × 6 = 24 sq cm.' },
      { id: 'mq-geo-2023-3', year: '2023', class: 4, question: 'Perimeter of a square with side 9 cm:', options: ['18 cm', '27 cm', '36 cm', '81 cm'], correct: 2, explanation: 'Perimeter of square = 4 × side = 4 × 9 = 36 cm.' },
      { id: 'mq-geo-2022-1', year: '2022', class: 1, question: 'Which shape has no corners?', options: ['Rectangle', 'Triangle', 'Square', 'Circle'], correct: 3, explanation: 'A circle is a perfectly round shape with no corners (vertices) and no straight sides.' },
      { id: 'mq-geo-2022-2', year: '2022', class: 3, question: '1 km = ?', options: ['100 m', '1000 m', '500 m', '10 m'], correct: 1, explanation: '1 kilometre = 1000 metres. "Kilo" means thousand.' },
      { id: 'mq-geo-2022-3', year: '2022', class: 5, question: 'Volume of a cube with side 4 cm:', options: ['16 cu cm', '48 cu cm', '64 cu cm', '96 cu cm'], correct: 2, explanation: 'Volume of cube = side³ = 4³ = 4 × 4 × 4 = 64 cu cm.' },
      { id: 'mq-geo-2019-1', year: '2019', class: 3, question: 'A line that divides a figure into two equal halves is called:', options: ['Perpendicular', 'Line of symmetry', 'Diagonal', 'Radius'], correct: 1, explanation: 'A line of symmetry divides a figure into two mirror-image halves.' },
      { id: 'mq-geo-2019-2', year: '2019', class: 4, question: 'A triangle with all sides equal is called:', options: ['Scalene', 'Isosceles', 'Equilateral', 'Right-angled'], correct: 2, explanation: 'An equilateral triangle has all three sides equal and all angles = 60°.' },
      { id: 'mq-geo-2019-3', year: '2019', class: 2, question: 'How many corners does a rectangle have?', options: ['2', '3', '4', '5'], correct: 2, explanation: 'A rectangle has 4 corners (right angles).' },
      { id: 'mq-geo-2018-1', year: '2018', class: 5, question: 'The diameter of a circle is 14 cm. Its radius is:', options: ['7 cm', '14 cm', '28 cm', '21 cm'], correct: 0, explanation: 'Radius = Diameter ÷ 2 = 14 ÷ 2 = 7 cm.' },
    ]
  },
  {
    id: 'data',
    name: 'Data Handling & Patterns',
    icon: '📊',
    description: 'Mean, median, mode, range, bar graphs, pictographs, patterns (Class 4–5)',
    questions: [
      { id: 'mq-data-2024-1', year: '2024', class: 5, question: 'The mode of 3, 5, 3, 7, 3, 5, 8 is:', options: ['5', '7', '3', '8'], correct: 2, explanation: 'Mode is the most frequently occurring value. 3 appears 3 times, which is the highest frequency.' },
      { id: 'mq-data-2024-2', year: '2024', class: 4, question: 'In a bar graph, the height of each bar represents:', options: ['Categories', 'Frequency or value', 'Time', 'Days of week'], correct: 1, explanation: 'The height (or length) of a bar in a bar graph represents the frequency or value of that category.' },
      { id: 'mq-data-2023-1', year: '2023', class: 5, question: 'Average of 20, 30, 40, 50 is:', options: ['30', '35', '40', '45'], correct: 1, explanation: 'Average = Sum ÷ Count = (20+30+40+50) ÷ 4 = 140 ÷ 4 = 35.' },
      { id: 'mq-data-2023-2', year: '2023', class: 4, question: 'What comes next in the pattern: 3, 6, 9, 12, ___?', options: ['13', '14', '15', '16'], correct: 2, explanation: 'The pattern adds 3 each time (multiples of 3). After 12 comes 15.' },
      { id: 'mq-data-2022-1', year: '2022', class: 5, question: 'Which type of graph uses a circle divided into sectors?', options: ['Bar graph', 'Line graph', 'Pie chart', 'Pictograph'], correct: 2, explanation: 'A pie chart (circle graph) uses a circle divided into sectors to represent proportional data.' },
      { id: 'mq-data-2022-2', year: '2022', class: 4, question: 'In a pictograph ☀ = 5 children. If there are 4 ☀, how many children?', options: ['4', '5', '15', '20'], correct: 3, explanation: '4 symbols × 5 children each = 20 children.' },
      { id: 'mq-data-2019-1', year: '2019', class: 5, question: 'The median of 5, 8, 3, 7, 4 (when arranged in order) is:', options: ['3', '5', '7', '4'], correct: 1, explanation: 'Arranged: 3, 4, 5, 7, 8. The middle value (3rd of 5) is 5.' },
      { id: 'mq-data-2019-2', year: '2019', class: 4, question: 'Complete the pattern: 1, 4, 9, 16, ___', options: ['20', '24', '25', '36'], correct: 2, explanation: 'This is the sequence of perfect squares: 1², 2², 3², 4², 5² = 25.' },
      { id: 'mq-data-2018-1', year: '2018', class: 5, question: 'Range of 12, 7, 3, 18, 5 is:', options: ['11', '15', '10', '18'], correct: 1, explanation: 'Range = Highest − Lowest = 18 − 3 = 15.' },
      { id: 'mq-data-2018-2', year: '2018', class: 4, question: 'Tally mark IIII (four strokes crossed by one) represents:', options: ['4', '5', '6', '3'], correct: 1, explanation: 'In tally marks, 4 vertical lines crossed by 1 diagonal line = 5.' },
    ]
  },
  {
    id: 'money-time',
    name: 'Money, Time & Calendar',
    icon: '🕐',
    description: 'Currency, clock reading, calendar, word problems (Class 1–3)',
    questions: [
      { id: 'mq-mt-2024-1', year: '2024', class: 2, question: 'Priya has 3 notes of ₹10 and 5 coins of ₹2. How much money?', options: ['₹35', '₹38', '₹40', '₹45'], correct: 2, explanation: '3 × ₹10 = ₹30, 5 × ₹2 = ₹10. Total = ₹30 + ₹10 = ₹40.' },
      { id: 'mq-mt-2023-1', year: '2023', class: 1, question: 'How many months are in a year?', options: ['10', '11', '12', '13'], correct: 2, explanation: 'There are 12 months in a year, from January to December.' },
      { id: 'mq-mt-2023-2', year: '2023', class: 2, question: 'A clock shows 3:00. What time will it be after 2 hours?', options: ['4:00', '5:00', '6:00', '7:00'], correct: 1, explanation: '3:00 + 2 hours = 5:00.' },
      { id: 'mq-mt-2022-1', year: '2022', class: 3, question: 'Arjun bought a pen for ₹15 and a notebook for ₹35. He paid ₹100. Change received:', options: ['₹50', '₹60', '₹40', '₹55'], correct: 0, explanation: 'Total cost = ₹15 + ₹35 = ₹50. Change = ₹100 − ₹50 = ₹50.' },
      { id: 'mq-mt-2022-2', year: '2022', class: 2, question: 'How many days are in February in a leap year?', options: ['28', '29', '30', '31'], correct: 1, explanation: 'In a leap year, February has 29 days (occurs every 4 years).' },
      { id: 'mq-mt-2022-3', year: '2022', class: 1, question: 'Morning time is expressed as:', options: ['PM', 'AM', 'Either', 'Neither'], correct: 1, explanation: 'AM (Ante Meridiem) refers to the time from midnight to noon — the morning period.' },
      { id: 'mq-mt-2019-1', year: '2019', class: 3, question: '2 hours 30 minutes = ___ minutes', options: ['130', '140', '150', '160'], correct: 2, explanation: '2 hours = 120 min. 120 + 30 = 150 minutes.' },
      { id: 'mq-mt-2019-2', year: '2019', class: 2, question: '1 rupee = ___ paise', options: ['10', '50', '100', '1000'], correct: 2, explanation: '1 Rupee = 100 Paise.' },
      { id: 'mq-mt-2018-1', year: '2018', class: 3, question: 'Meena earns ₹250 per day. How much does she earn in a week?', options: ['₹1500', '₹1750', '₹2000', '₹2250'], correct: 1, explanation: '₹250 × 7 days = ₹1750.' },
      { id: 'mq-mt-2018-2', year: '2018', class: 2, question: 'Which month always has 31 days?', options: ['February', 'April', 'June', 'January'], correct: 3, explanation: 'January always has 31 days. April, June have 30 days; February has 28 or 29.' },
    ]
  },
  {
    id: 'factors',
    name: 'Factors, Multiples, LCM & HCF',
    icon: '🔗',
    description: 'Divisibility, factors, multiples, prime factorization, LCM & HCF (Class 4–5)',
    questions: [
      { id: 'mq-fac-2024-1', year: '2024', class: 4, question: 'HCF of 24 and 36 is:', options: ['6', '8', '12', '18'], correct: 2, explanation: 'Factors of 24: 1,2,3,4,6,8,12,24. Factors of 36: 1,2,3,4,6,9,12,18,36. HCF = 12.' },
      { id: 'mq-fac-2024-2', year: '2024', class: 5, question: 'LCM of 6, 8, 12 is:', options: ['24', '48', '36', '96'], correct: 0, explanation: 'LCM of 6,8,12 = 24. (24 is divisible by 6, 8 and 12).' },
      { id: 'mq-fac-2023-1', year: '2023', class: 4, question: 'Which of the following is a multiple of 7?', options: ['45', '49', '51', '52'], correct: 1, explanation: '49 = 7 × 7. So 49 is a multiple of 7.' },
      { id: 'mq-fac-2023-2', year: '2023', class: 4, question: 'All factors of 18 are:', options: ['1, 2, 3, 6, 9, 18', '1, 2, 9, 18', '2, 3, 6, 9', '1, 3, 6, 9, 18'], correct: 0, explanation: '1×18, 2×9, 3×6 all equal 18. So factors: 1, 2, 3, 6, 9, 18.' },
      { id: 'mq-fac-2022-1', year: '2022', class: 5, question: 'HCF of two numbers is 6, LCM is 36, one number is 12. The other is:', options: ['18', '24', '36', '6'], correct: 0, explanation: 'Product of two numbers = HCF × LCM = 6 × 36 = 216. Other = 216 ÷ 12 = 18.' },
      { id: 'mq-fac-2022-2', year: '2022', class: 4, question: 'How many factors does 16 have?', options: ['3', '4', '5', '6'], correct: 2, explanation: 'Factors of 16: 1, 2, 4, 8, 16 — that is 5 factors.' },
      { id: 'mq-fac-2019-1', year: '2019', class: 4, question: 'Common multiples of 4 and 6 less than 30 are:', options: ['12, 24', '12, 24, 36', '6, 12, 24', '4, 12, 24'], correct: 0, explanation: 'LCM of 4 and 6 = 12. Multiples: 12, 24 (36 is not less than 30).' },
      { id: 'mq-fac-2019-2', year: '2019', class: 5, question: 'Prime factorisation of 60 is:', options: ['2 × 3 × 10', '2² × 3 × 5', '4 × 15', '2 × 30'], correct: 1, explanation: '60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5 = 2² × 3 × 5.' },
      { id: 'mq-fac-2018-1', year: '2018', class: 4, question: 'Which of the following is a factor of 100?', options: ['7', '13', '25', '9'], correct: 2, explanation: '100 ÷ 25 = 4 exactly. So 25 is a factor of 100.' },
      { id: 'mq-fac-2018-2', year: '2018', class: 5, question: 'The HCF of two co-prime numbers is always:', options: ['0', '1', '2', 'Their product'], correct: 1, explanation: 'Co-prime numbers share no common factor other than 1. So their HCF is always 1.' },
    ]
  },
]

export const mathsNCERTBooks = [
  { class: 1, title: 'Joyful Mathematics', subtitle: 'Class 1 — NEP 2020 Aligned', color: '#6C63FF', downloadUrl: 'https://ncert.nic.in/textbook/pdf/aemh1dd.pdf', url: 'https://ncert.nic.in/textbook.php?aemh1=0-13', chapters: ['Shapes Around Us', 'Numbers 1 to 9', 'Addition', 'Subtraction', 'Numbers 10 to 20', 'Fun with Numbers'] },
  { class: 2, title: 'Math-Magic', subtitle: 'Class 2', color: '#FF6B6B', downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh2dd.pdf', url: 'https://ncert.nic.in/textbook.php?bemh1=0-13', chapters: ['What is Long, What is Round?', 'Counting in Groups', 'How Much Can You Carry?', 'Counting in Tens', 'Patterns', 'Footprints'] },
  { class: 3, title: 'Math-Magic', subtitle: 'Class 3', color: '#4ECDC4', downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh3dd.pdf', url: 'https://ncert.nic.in/textbook.php?cemh1=0-13', chapters: ['Where to Look From?', 'Fun with Numbers', 'Give and Take', 'Long and Short', 'Shapes and Designs', 'Fun with Give and Take'] },
  { class: 4, title: 'Math-Magic', subtitle: 'Class 4', color: '#2ECC71', downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh4dd.pdf', url: 'https://ncert.nic.in/textbook.php?demh1=0-13', chapters: ['Building with Bricks', 'Long and Short', 'A Trip to Bhopal', 'Tick-Tick-Tick', 'The Way the World Looks', 'The Junk Seller', 'Jugs and Mugs', 'Carts and Wheels'] },
  { class: 5, title: 'Math-Magic', subtitle: 'Class 5', color: '#9B59B6', downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh5dd.pdf', url: 'https://ncert.nic.in/textbook.php?eemh1=0-13', chapters: ['The Fish Tale', 'Shapes and Angles', 'How Many Squares?', 'Parts and Wholes', 'Does it Look the Same?', "Be My Multiple, I'll be Your Factor"] },
]

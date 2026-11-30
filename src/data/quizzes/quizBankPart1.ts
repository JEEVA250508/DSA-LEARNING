import { QuizQuestion } from '../../types/dsa';

export const QUIZ_BANK_PART_1: Record<string, QuizQuestion[]> = {
  'dsa-fundamentals': [
    {
      id: 'fund-q1',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the primary role of a Data Structure in a computer program?',
        ta: 'கணினி நிரலில் தரவு கட்டமைப்பின் (Data Structure) முக்கியப் பணி என்ன?',
      },
      options: [
        { en: 'To organize and store data efficiently for specific operations', ta: 'குறிப்பிட்ட செயல்பாடுகளுக்கு ஏற்ப தரவைத் திறமையாக ஒழுங்கமைத்துச் சேமிப்பது' },
        { en: 'To increase the brightness of the computer display', ta: 'கணினித் திரையின் ஒளியை அதிகரிப்பது' },
        { en: 'To convert Python code directly into electricity', ta: 'பைதான் நிரலை நேரடியாக மின்சாரமாக மாற்றுவது' },
        { en: 'To delete unused files from the operating system', ta: 'இயக்க முறைமையிலிருந்து தேவையற்ற கோப்புகளை நீக்குவது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about how books are arranged in a library so you can find one fast.',
        ta: 'நூலகத்தில் புத்தகங்களை விரைவாகக் கண்டறிய எவ்வாறு அடுக்கி வைக்கிறோம் என்று சிந்தியுங்கள்.',
      },
      explanation: {
        en: 'A data structure organizes data in memory so operations like searching, inserting, or updating run efficiently.',
        ta: 'தரவு கட்டமைப்பு நினைவகத்தில் தரவை ஒழுங்கமைத்து, தேடுதல், சேர்த்தல் மற்றும் புதுப்பித்தல் போன்றவற்றை விரைவாகச் செய்ய உதவுகிறது.',
      },
    },
    {
      id: 'fund-q2',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which statement best defines an Algorithm?',
        ta: 'வழிமுறை (Algorithm) என்பதை மிகச் சரியாக விளக்கும் கூற்று எது?',
      },
      options: [
        { en: 'A finite step-by-step procedure to solve a well-defined problem', ta: 'ஒரு சிக்கலைத் தீர்க்கும் வரையறுக்கப்பட்ட படிப்படியான செயல்முறை' },
        { en: 'A random collection of variables without any logic', ta: 'தர்க்கம் இல்லாத மாறிகளின் தொகுப்பு' },
        { en: 'A hardware chip inside the CPU cache', ta: 'CPU-வுக்குள் இருக்கும் ஒரு வன்பொருள் சில்லு' },
        { en: 'An infinite loop that never stops running', ta: 'எப்போதும் நிற்காமல் ஓடும் முடிவற்ற சுழற்சி' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'An algorithm is like a cooking recipe: clear steps that always terminate with a result.',
        ta: 'சமையல் குறிப்பு போல: தெளிவான படிகளைக் கொண்டு ஒரு முடிவைத் தரும் செயல்முறை.',
      },
      explanation: {
        en: 'Every valid algorithm takes input, follows unambiguous finite steps, and terminates with the desired output.',
        ta: 'சரியான வழிமுறை என்பது உள்ளீட்டைப் பெற்று, தெளிவான வரையறுக்கப்பட்ட படிகளைப் பின்பற்றி வெளியீட்டைத் தருகிறது.',
      },
    },
    {
      id: 'fund-q3',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which real-world scenario best matches a First-In, First-Out (FIFO) Queue data structure?',
        ta: 'முதலில் வந்தவர் முதலில் செல்லும் (FIFO) வரிசை அமைப்புக்குப் பொருத்தமான நிஜ வாழ்க்கை உதாரணம் எது?',
      },
      options: [
        { en: 'People waiting in line at a railway ticket counter', ta: 'ரயில் டிக்கெட் கவுண்டரில் வரிசையில் நிற்கும் மக்கள்' },
        { en: 'A pile of dinner plates stacked vertically where you take the top one', ta: 'மேலிருந்து ஒன்றொன்றாக எடுக்கும் தட்டுகளின் அடுக்கு' },
        { en: 'A dictionary sorted alphabetically from A to Z', ta: 'A முதல் Z வரை அடுக்கப்பட்ட அகராதி' },
        { en: 'A family tree diagram showing grandparents and grandchildren', ta: 'தாத்தா பாட்டி முதல் பேரக்குழந்தைகள் வரையிலான குடும்ப மரம்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Who gets served first at a fair ticket counter?',
        ta: 'டிக்கெட் கவுண்டரில் முதலில் நின்றவருக்குத் தானே முதலில் டிக்கெட் கிடைக்கும்?',
      },
      explanation: {
        en: 'At a ticket counter, the first person to join the queue is served first — classic FIFO behavior.',
        ta: 'டிக்கெட் வரிசையில் முதலில் வந்தவருக்கு முதலில் சேவை வழங்கப்படும்; இதுவே FIFO வரிசையின் அடிப்படை.',
      },
    },
    {
      id: 'fund-q4',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'In computer memory, what is a memory address?',
        ta: 'கணினி நினைவகத்தில் (Memory) நினைவக முகவரி (Memory Address) என்றால் என்ன?',
      },
      options: [
        { en: 'A unique numeric location identifier for each byte/slot in RAM', ta: 'RAM-இல் உள்ள ஒவ்வொரு இடத்தையும் அடையாளம் காணும் தனிப்பட்ட எண்' },
        { en: 'The brand name of the RAM module', ta: 'RAM சில்லுவின் தயாரிப்பு பெயர்' },
        { en: 'The internet IP address of the user', ta: 'பயனரின் இணைய IP முகவரி' },
        { en: 'The number of lines in a source code file', ta: 'நிரல் கோப்பில் உள்ள வரிகளின் எண்ணிக்கை' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think of house numbers on a long street of lockers.',
        ta: 'நீண்ட தெருவில் உள்ள வீடுகளின் எண்களைப் போல நினைத்துக் கொள்ளுங்கள்.',
      },
      explanation: {
        en: 'Each slot in RAM has a unique address so the CPU can read or write data directly.',
        ta: 'RAM-இல் உள்ள ஒவ்வொரு பெட்டிக்கும் தனி முகவரி இருப்பதால் CPU நேரடியாகத் தரவைப் படிக்கவோ எழுதவோ முடியும்.',
      },
    },
    {
      id: 'fund-q5',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What will this simple Python variable swap algorithm print?',
        ta: 'இந்த எளிய பைதான் மதிப்பு மாற்றும் நிரல் என்ன வெளியீட்டைத் தரும்?',
      },
      codeSnippet: `a = 10
b = 25
temp = a
a = b
b = temp
print(a, b)`,
      options: [
        { en: '25 10', ta: '25 10' },
        { en: '10 25', ta: '10 25' },
        { en: '10 10', ta: '10 10' },
        { en: '25 25', ta: '25 25' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Follow temp step by step: temp saves 10 before a becomes 25.',
        ta: 'temp-இல் 10 சேமிக்கப்படுகிறது; பிறகு a என்பது 25 ஆகிறது; இறுதியில் b என்பது temp (10) ஆகிறது.',
      },
      explanation: {
        en: 'temp holds 10, a receives b (25), and b receives temp (10). So print(a, b) outputs 25 10.',
        ta: 'temp-இல் 10 சேமிக்கப்பட்டு, a-க்கு 25 மற்றும் b-க்கு 10 மாற்றப்படுகிறது. எனவே 25 10 என அச்சாகும்.',
      },
    },
    {
      id: 'fund-q6',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Find the logical bug in this attempt to swap x and y without a temporary variable:',
        ta: 'தற்காலிக மாறி (temp) இல்லாமல் x மற்றும் y மதிப்புகளை மாற்ற முயலும் இந்த நிரலில் உள்ள தவறு என்ன?',
      },
      codeSnippet: `x = 5
y = 9
x = y
y = x
print(x, y)`,
      options: [
        { en: 'x = y overwrites x’s original value (5) before y can copy it, printing 9 9', ta: 'x = y என்பது x-இன் பழைய மதிப்பான 5-ஐ அழித்துவிடுவதால் 9 9 என வெளியாகும்' },
        { en: 'Python does not allow assigning y to x', ta: 'பைத்தானில் y-ஐ x-க்கு மாற்ற முடியாது' },
        { en: 'print(x, y) causes a syntax error', ta: 'print(x, y) தொடரியல் பிழையைத் தரும்' },
        { en: 'x and y must be strings to be swapped', ta: 'மாற்ற வேண்டுமெனில் x மற்றும் y சரங்களாக இருக்க வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Trace the value of x right after line 3.',
        ta: 'வரி 3 இயங்கிய உடனே x-இன் மதிப்பு என்னவாக மாறுகிறது என்று பாருங்கள்.',
      },
      explanation: {
        en: 'Once x = y runs, both x and y hold 9, so the original 5 is lost forever unless saved first.',
        ta: 'x = y இயங்கியதும் x-இன் பழைய மதிப்பு 5 மறைந்துவிடும். அதனால் y = x செய்யும்போது இரண்டும் 9 ஆகிவிடும்.',
      },
    },
    {
      id: 'fund-q7',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why do engineers prefer an O(log n) or O(n) algorithm over an O(n²) algorithm for large datasets?',
        ta: 'பெரிய தரவுத் தொகுப்புகளுக்கு பொறியாளர்கள் ஏன் O(n²) விட O(log n) அல்லது O(n) வழிமுறையைத் தேர்ந்தெடுக்கிறார்கள்?',
      },
      options: [
        { en: 'Because operations grow much slower as input size n increases, saving huge time', ta: 'உள்ளீடு n அதிகரிக்கும்போது செயல்பாடுகள் மிக மெதுவாக வளர்ந்து நேரத்தை மிச்சப்படுத்தும்' },
        { en: 'Because O(n²) algorithms cannot run on 64-bit CPUs', ta: 'O(n²) வழிமுறைகள் 64-பிட் CPU-இல் இயங்காது என்பதால்' },
        { en: 'Because O(log n) always uses zero memory bytes', ta: 'O(log n) எப்போதும் 0 பைட் நினைவகத்தையே எடுக்கும் என்பதால்' },
        { en: 'Because O(n²) only works with negative numbers', ta: 'O(n²) எதிர்மறை எண்களுக்கு மட்டுமே வேலை செய்யும் என்பதால்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Compare 1,000,000 steps vs 1,000,000² = 1,000,000,000,000 steps.',
        ta: '10 லட்சம் படிகளையும், 10 லட்சம் × 10 லட்சம் படிகளையும் ஒப்பிட்டுப் பாருங்கள்.',
      },
      explanation: {
        en: 'For n = 100,000, O(n) does ~10⁵ operations while O(n²) does ~10¹⁰ operations — seconds vs hours.',
        ta: 'n = 100,000 எனில் O(n) ஒரு லட்சம் படிகளில் முடியும்; ஆனால் O(n²) ஆயிரம் கோடி படிகளை எடுக்கும்.',
      },
    },
    {
      id: 'fund-q8',
      type: 'real-world',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Your app needs to support instant "Undo" (Ctrl+Z) for the user’s most recent edits. Which structure fits best?',
        ta: 'ஒரு செயலியில் பயனரின் சமீபத்திய மாற்றத்தை உடனடியாக "Undo" செய்ய எந்த தரவு அமைப்பு சிறந்தது?',
      },
      options: [
        { en: 'Stack (Last-In, First-Out)', ta: 'அடுக்கு - Stack (கடைசியில் வந்தது முதலில் செல்லும்)' },
        { en: 'Queue (First-In, First-Out)', ta: 'வரிசை - Queue (முதலில் வந்தது முதலில் செல்லும்)' },
        { en: 'Unsorted Linked List', ta: 'வரிசைப்படுத்தப்படாத இணைக்கப்பட்ட பட்டியல்' },
        { en: '2D Matrix', ta: 'இரு பரிமாண அணி (2D Matrix)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'When you press Undo, do you revert your very first edit or your very last edit?',
        ta: 'Undo அழுத்தும்போது முதலில் செய்த மாற்றம் போகுமா அல்லது கடைசியாகச் செய்த மாற்றம் போகுமா?',
      },
      explanation: {
        en: 'A Stack always pops the most recently pushed action first (LIFO), making Undo O(1).',
        ta: 'Stack கடைசியாகச் சேர்க்கப்பட்ட செயலை முதலில் வெளியேற்றும் (LIFO), எனவே Undo செய்ய மிகவும் பொருத்தமானது.',
      },
    },
    {
      id: 'fund-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Complete the missing Python expression to compute the sum of 1 to n in O(1) time without a loop:',
        ta: 'சுழற்சி (Loop) இல்லாமல் O(1) நேரத்தில் 1 முதல் n வரையிலான கூட்டுத்தொகையைக் கணக்கிடும் பைதான் கோவையை எழுதுக:',
      },
      codeSnippet: `def sum_to_n(n):
    return ____`,
      codePlaceholder: 'n * (n + 1) // 2',
      acceptedCodeAnswers: [
        'n*(n+1)//2',
        '(n*(n+1))//2',
        'n*(n+1)/2',
        'int(n*(n+1)/2)',
      ],
      options: [
        { en: 'n * (n + 1) // 2', ta: 'n * (n + 1) // 2' },
        { en: 'n * n // 2', ta: 'n * n // 2' },
        { en: 'n + (n - 1) // 2', ta: 'n + (n - 1) // 2' },
        { en: '2 * n + 1', ta: '2 * n + 1' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Use Gauss’s arithmetic series formula with integer division (//).',
        ta: 'கணிதத்தின் காஸ் (Gauss) சூத்திரத்தை முழு எண் வகுத்தல் (//) கொண்டு எழுதுங்கள்.',
      },
      explanation: {
        en: 'n * (n + 1) // 2 computes the sum of the first n natural numbers in constant O(1) time.',
        ta: 'n * (n + 1) // 2 என்ற சூத்திரம் எந்த n மதிப்புக்கும் ஒரே படியில் O(1) நேரத்தில் விடையைத் தரும்.',
      },
    },
    {
      id: 'fund-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'Which pair correctly separates Linear Data Structures from Non-Linear Data Structures?',
        ta: 'நேரியல் (Linear) மற்றும் நேரியல்-அல்லாத (Non-Linear) தரவு கட்டமைப்புகளைச் சரியாகப் பிரிக்கும் இணை எது?',
      },
      options: [
        { en: 'Linear: Array, Stack · Non-Linear: Tree, Graph', ta: 'நேரியல்: Array, Stack · நேரியல்-அல்லாத: Tree, Graph' },
        { en: 'Linear: Tree, Graph · Non-Linear: Array, Queue', ta: 'நேரியல்: Tree, Graph · நேரியல்-அல்லாத: Array, Queue' },
        { en: 'Linear: Integer, Float · Non-Linear: String, Char', ta: 'நேரியல்: Integer, Float · நேரியல்-அல்லாத: String, Char' },
        { en: 'Linear: Graph, Heap · Non-Linear: Linked List, Stack', ta: 'நேரியல்: Graph, Heap · நேரியல்-அல்லாத: Linked List, Stack' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Linear structures store elements sequentially in a single line; non-linear structures branch.',
        ta: 'நேரியல் அமைப்புகள் வரிசையாகச் சேமிக்கும்; நேரியல்-அல்லாதவை கிளைகளாகப் பிரியும்.',
      },
      explanation: {
        en: 'Arrays, Linked Lists, Stacks, and Queues arrange items sequentially (linear), whereas Trees and Graphs form hierarchical or networked branches (non-linear).',
        ta: 'Array, Stack போன்றவை ஒரே வரிசையில் அமைந்தவை (Linear); Tree மற்றும் Graph கிளைகளாக அமைந்தவை (Non-Linear).',
      },
    },
  ],

  arrays: [
    {
      id: 'arr-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'In 0-indexed arrays, what is the index of the first and last element of an array of length 6?',
        ta: '0-அடிப்படை குறியீட்டு வரிசையில் (0-indexed array), 6 உறுப்புகள் கொண்ட வரிசையின் முதல் மற்றும் கடைசி குறியீடுகள் என்ன?',
      },
      options: [
        { en: 'First: 0, Last: 5', ta: 'முதல்: 0, கடைசி: 5' },
        { en: 'First: 1, Last: 6', ta: 'முதல்: 1, கடைசி: 6' },
        { en: 'First: 0, Last: 6', ta: 'முதல்: 0, கடைசி: 6' },
        { en: 'First: -1, Last: 5', ta: 'முதல்: -1, கடைசி: 5' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Count 6 steps starting from 0: 0, 1, 2, 3, 4, ...',
        ta: '0-இல் இருந்து 6 எண்களை எண்ணிப் பாருங்கள்: 0, 1, 2, 3, 4, ...',
      },
      explanation: {
        en: 'Zero-based indexing starts at 0 and ends at n - 1, which is 6 - 1 = 5.',
        ta: 'குறியீடு 0-இல் தொடங்குவதால் n உறுப்புகளுக்குக் கடைசி குறியீடு n - 1 அதாவது 5 ஆகும்.',
      },
    },
    {
      id: 'arr-q2',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Why does accessing arr[i] in an array take O(1) constant time?',
        ta: 'வரிசையில் arr[i] மதிப்பை எடுப்பது ஏன் O(1) நிலையான நேரத்தில் நடக்கிறது?',
      },
      options: [
        { en: 'Elements sit in contiguous memory, so address = base + i × element_size', ta: 'உறுப்புகள் தொடர்ச்சியான நினைவகத்தில் உள்ளதால் முகவரியை ஒரே கணக்கீட்டில் அறியலாம்' },
        { en: 'The CPU always scans from index 0 up to index i', ta: 'CPU எப்போதும் 0-இல் இருந்து i வரை ஒவ்வொன்றாகத் தேடும்' },
        { en: 'Arrays automatically sort themselves before every read', ta: 'ஒவ்வொரு வாசிப்புக்கும் முன் வரிசை தானாகவே வரிசைப்படுத்தப்படும்' },
        { en: 'Arrays compress every number into 1 bit', ta: 'வரிசை அனைத்து எண்களையும் 1 பிட்டாகச் சுருக்கிவிடும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think of contiguous lockers of identical width.',
        ta: 'ஒரே அகலம் கொண்ட அடுத்தடுத்த பெட்டிகளின் முகவரியைக் கணக்கிடுவது போல.',
      },
      explanation: {
        en: 'Because array elements occupy contiguous memory blocks of equal size, direct arithmetic jumps straight to arr[i].',
        ta: 'தொடர்ச்சியான ஒரே அளவு நினைவகப் பெட்டிகள் என்பதால் base + i × size என்ற எளிய கணக்கீட்டில் உடனே அணுகலாம்.',
      },
    },
    {
      id: 'arr-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does this Python array traversal print?',
        ta: 'இந்த பைதான் வரிசை நிரல் என்ன வெளியீட்டை அச்சிடும்?',
      },
      codeSnippet: `nums = [4, 7, 2, 9, 5]
total = 0
for x in nums:
    if x > 4:
        total += x
print(total)`,
      options: [
        { en: '21', ta: '21' },
        { en: '27', ta: '27' },
        { en: '25', ta: '25' },
        { en: '16', ta: '16' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Only numbers strictly greater than 4 (7, 9, 5) are added.',
        ta: '4-ஐ விடப் பெரிய எண்கள் (7, 9, 5) மட்டுமே கூட்டப்படும்.',
      },
      explanation: {
        en: '7 + 9 + 5 = 21. Notice 4 is skipped because the condition is x > 4, not x >= 4.',
        ta: '4-ஐ விடப் பெரிய எண்களான 7 + 9 + 5 = 21 என்பது வெளியீடாகும்.',
      },
    },
    {
      id: 'arr-q4',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which real-world data is best stored directly in a fixed-size 1D array?',
        ta: 'நிலையான அளவு கொண்ட 1D வரிசையில் (Array) சேமிக்க மிகச் சிறந்த நிஜ உலகத் தரவு எது?',
      },
      options: [
        { en: 'Hourly temperature readings for 24 hours of a day', ta: 'ஒரு நாளின் 24 மணி நேர வெப்பநிலை அளவுகள்' },
        { en: 'A global social network of billions of friends', ta: 'கோடிக்கணக்கான நண்பர்களைக் கொண்ட சமூக வலைப்பின்னல்' },
        { en: 'Browser Back/Forward history stack', ta: 'உலாவியின் பின்/முன் வரலாறு' },
        { en: 'Hierarchical folder structure on a hard drive', ta: 'வன்வட்டின் கோப்புறை (Folder) படிநிலை அமைப்பு' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Which option has a known fixed count and direct index lookup by hour (0..23)?',
        ta: 'எதில் நிலையான எண்ணிக்கையும் 0 முதல் 23 வரை குறியீடு மூலம் நேரடி அணுகலும் உள்ளது?',
      },
      explanation: {
        en: '24 hourly readings map cleanly to indices 0–23 in a fixed array with instant O(1) lookup by hour.',
        ta: '24 மணி நேர அளவுகளை 0 முதல் 23 வரையிலான குறியீடுகளில் சேமித்து உடனடியாக எடுக்கலாம்.',
      },
    },
    {
      id: 'arr-q5',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity to find the maximum element in an unsorted array of n integers?',
        ta: 'வரிசைப்படுத்தப்படாத n எண்கள் கொண்ட வரிசையில் மிகப்பெரிய எண்ணைக் கண்டறிய எவ்வளவு நேரம் ஆகும்?',
      },
      options: [
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Since it is unsorted, could the maximum be at the very last index?',
        ta: 'வரிசைப்படுத்தப்படாததால் மிகப்பெரிய எண் கடைசி இடத்திலும் இருக்கலாம் அல்லவா?',
      },
      explanation: {
        en: 'You must inspect every element at least once to be sure none is larger, taking O(n) time.',
        ta: 'ஒவ்வொரு உறுப்பையும் குறைந்தது ஒரு முறையாவது பார்க்க வேண்டும் என்பதால் O(n) நேரம் எடுக்கும்.',
      },
    },
    {
      id: 'arr-q6',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Identify the error in this C++ loop that tries to print every element of arr:',
        ta: 'arr-இன் அனைத்து உறுப்புகளையும் அச்சிட முயலும் இந்த C++ சுழற்சியில் உள்ள பிழை என்ன?',
      },
      codeSnippet: `int arr[4] = {10, 20, 30, 40};
for (int i = 0; i <= 4; i++) {
    cout << arr[i] << " ";
}`,
      options: [
        { en: 'Out-of-bounds access at i = 4 (condition should be i < 4)', ta: 'i = 4 ஆகும்போது வரம்பு மீறிய அணுகல் ஏற்படும் (i < 4 என இருக்க வேண்டும்)' },
        { en: 'Arrays in C++ must start at index 1', ta: 'C++ வரிசைகள் குறியீடு 1-இல் தொடங்க வேண்டும்' },
        { en: 'cout cannot print integers', ta: 'cout முழு எண்களை அச்சிடாது' },
        { en: 'int arr[4] can only hold 3 elements', ta: 'int arr[4] என்பது 3 உறுப்புகளை மட்டுமே சேமிக்கும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Valid indices for size 4 are 0, 1, 2, 3.',
        ta: 'அளவு 4 கொண்ட வரிசையின் சரியான குறியீடுகள் 0, 1, 2, 3 மட்டுமே.',
      },
      explanation: {
        en: 'Using i <= 4 accesses arr[4], which is outside the array bounds (undefined behavior). Use i < 4.',
        ta: 'i <= 4 என்பதால் arr[4] அணுகப்பட்டு வரம்பு மீறிய பிழை ஏற்படும். i < 4 என எழுத வேண்டும்.',
      },
    },
    {
      id: 'arr-q7',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why does inserting a new element at index 0 of a static array take O(n) time?',
        ta: 'நிலையான வரிசையின் தொடக்கத்தில் (index 0) ஒரு புதிய உறுப்பைச் சேர்ப்பதற்கு ஏன் O(n) நேரம் ஆகிறது?',
      },
      options: [
        { en: 'All n existing elements must shift one position to the right to make room', ta: 'இடம் உருவாக்க ஏற்கனவே உள்ள அனைத்து n உறுப்புகளையும் வலப்புறம் நகர்த்த வேண்டும்' },
        { en: 'The compiler must re-install Python', ta: 'நிரல் மொழிபெயர்ப்பி மீண்டும் நிறுவப்பட வேண்டும்' },
        { en: 'Index 0 is read-only in all languages', ta: 'அனைத்து மொழிகளிலும் index 0 மாற்ற முடியாதது' },
        { en: 'It performs Binary Search twice before inserting', ta: 'சேர்ப்பதற்கு முன் இரு முறை இருமத் தேடல் செய்ய வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about squeezing into the very front of a packed row of chairs.',
        ta: 'நெருக்கமாக அமர்ந்திருக்கும் நாற்காலி வரிசையில் முதலில் அமர எல்லோரும் நகர வேண்டும்.',
      },
      explanation: {
        en: 'To place a value at index 0 without overwriting data, every element from index n-1 down to 0 shifts right by 1.',
        ta: 'தரவு அழியாமல் இருக்க அனைத்து உறுப்புகளையும் வலப்புறம் ஒரு இடம் நகர்த்த வேண்டும்; இதற்கு O(n) நேரம் ஆகும்.',
      },
    },
    {
      id: 'arr-q8',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the final array after running this in-place reversal logic?',
        ta: 'இந்த இடத்திலேயே தலைகீழாக்கும் (in-place reversal) நிரல் இயங்கிய பிறகு வரிசை என்னவாக இருக்கும்?',
      },
      codeSnippet: `arr = [10, 20, 30, 40, 50]
left, right = 0, len(arr) - 1
while left < right:
    arr[left], arr[right] = arr[right], arr[left]
    left += 1
    right -= 1
print(arr)`,
      options: [
        { en: '[50, 40, 30, 20, 10]', ta: '[50, 40, 30, 20, 10]' },
        { en: '[10, 20, 30, 40, 50]', ta: '[10, 20, 30, 40, 50]' },
        { en: '[50, 20, 30, 40, 10]', ta: '[50, 20, 30, 40, 10]' },
        { en: '[40, 50, 30, 10, 20]', ta: '[40, 50, 30, 10, 20]' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Step 1 swaps 10 & 50; Step 2 swaps 20 & 40; then left == right stops.',
        ta: 'படி 1: 10, 50 இடமாறும். படி 2: 20, 40 இடமாறும். நடுவில் உள்ள 30 அப்படியே இருக்கும்.',
      },
      explanation: {
        en: 'Two pointers walk inward, swapping outer pairs until they meet at index 2, reversing the entire array in O(1) space.',
        ta: 'இரு சுட்டிகள் உள்ளே நகர்ந்து ஜோடிகளை இடமாற்றுவதால் முழு வரிசையும் தலைகீழாக மாறும்.',
      },
    },
    {
      id: 'arr-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Complete the missing line to track the running maximum value while scanning arr:',
        ta: 'வரிசையைப் படிக்கும்போது மிகப்பெரிய மதிப்பைக் கண்டறியும் விடுபட்ட நிபந்தனையை நிரப்புக:',
      },
      codeSnippet: `max_val = arr[0]
for num in arr:
    if ____:
        max_val = num`,
      codePlaceholder: 'num > max_val',
      acceptedCodeAnswers: ['num>max_val', 'max_val<num'],
      options: [
        { en: 'num > max_val', ta: 'num > max_val' },
        { en: 'num < max_val', ta: 'num < max_val' },
        { en: 'num == max_val', ta: 'num == max_val' },
        { en: 'arr[0] > num', ta: 'arr[0] > num' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'When should max_val be updated to num?',
        ta: 'எப்போது max_val-ஐ num ஆக மாற்ற வேண்டும்?',
      },
      explanation: {
        en: 'If the current num is strictly greater than max_val, update max_val = num.',
        ta: 'தற்போதைய எண் num என்பது max_val-ஐ விடப் பெரியதாக இருந்தால் மட்டுமே max_val-ஐ மாற்ற வேண்டும்.',
      },
    },
    {
      id: 'arr-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'Suppose an integer array starts at memory address 1000, and each integer takes 4 bytes. What is the address of arr[3]?',
        ta: 'ஒரு முழு எண் வரிசை முகவரி 1000-இல் தொடங்கி, ஒவ்வொரு எண்ணும் 4 பைட்டுகள் எடுத்தால் arr[3]-இன் முகவரி என்ன?',
      },
      options: [
        { en: '1012', ta: '1012' },
        { en: '1003', ta: '1003' },
        { en: '1016', ta: '1016' },
        { en: '1008', ta: '1008' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Use address = base + (index × bytes_per_element).',
        ta: 'சூத்திரம்: முகவரி = தொடக்க முகவரி + (குறியீடு × பைட் அளவு).',
      },
      explanation: {
        en: '1000 + (3 × 4) = 1012. Indices 0, 1, 2 occupy bytes 1000–1011, so index 3 begins at 1012.',
        ta: '1000 + (3 × 4) = 1012. குறியீடுகள் 0, 1, 2 ஆகியவை 1000–1011 வரை எடுத்துக் கொள்ளும்.',
      },
    },
  ],

  strings: [
    {
      id: 'str-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'How is a String represented internally in most programming languages?',
        ta: 'பெரும்பாலான நிரலாக்க மொழிகளில் சரம் (String) உள்ளே எவ்வாறு சேமிக்கப்படுகிறது?',
      },
      options: [
        { en: 'As an indexed sequence/array of characters', ta: 'குறியீடுகள் கொண்ட எழுத்துக்களின் வரிசையாக' },
        { en: 'As a single floating-point decimal number', ta: 'ஒற்றை தசம எண்ணாக' },
        { en: 'As a linked graph of images', ta: 'படங்களின் வரைபடமாக' },
        { en: 'As a boolean true/false flag', ta: 'உண்மை/பொய் மதிப்பாக' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'You can read s[0] to get the first letter of a string s.',
        ta: 's[0] என எழுதி முதல் எழுத்தை எடுக்க முடிகிறது அல்லவா?',
      },
      explanation: {
        en: 'A string is essentially a sequence of characters stored at consecutive indices starting from 0.',
        ta: 'சரம் என்பது 0-இல் தொடங்கும் தொடர்ச்சியான குறியீடுகளில் சேமிக்கப்பட்ட எழுத்துக்களின் வரிசையாகும்.',
      },
    },
    {
      id: 'str-q2',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does this Python string snippet output?',
        ta: 'இந்த பைதான் சர நிரலின் வெளியீடு என்ன?',
      },
      codeSnippet: `word = "MASTERY"
print(word[0], word[-1], len(word))`,
      options: [
        { en: 'M Y 7', ta: 'M Y 7' },
        { en: 'M R 6', ta: 'M R 6' },
        { en: 'A Y 7', ta: 'A Y 7' },
        { en: 'M Y 6', ta: 'M Y 6' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'word[0] is the first letter, word[-1] is the last letter, and count letters in MASTERY.',
        ta: 'word[0] முதல் எழுத்து, word[-1] கடைசி எழுத்து, MASTERY-இல் 7 எழுத்துக்கள் உள்ளன.',
      },
      explanation: {
        en: 'word[0] = "M", word[-1] = "Y", and "MASTERY" has 7 characters.',
        ta: 'முதல் எழுத்து M, கடைசி எழுத்து Y, மொத்த நீளம் 7 ஆகும்.',
      },
    },
    {
      id: 'str-q3',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which word is a Palindrome?',
        ta: 'பின்வரும் சொற்களில் எது பாலிண்ட்ரோம் (Palindrome)?',
      },
      options: [
        { en: 'LEVEL', ta: 'LEVEL' },
        { en: 'BINARY', ta: 'BINARY' },
        { en: 'STACK', ta: 'STACK' },
        { en: 'QUEUE', ta: 'QUEUE' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'A palindrome reads identically forward and backward.',
        ta: 'முன்னிருந்து படித்தாலும் பின்னிருந்து படித்தாலும் ஒரே மாதிரி வர வேண்டும்.',
      },
      explanation: {
        en: 'Reversing "LEVEL" produces "LEVEL" again, making it a palindrome.',
        ta: '"LEVEL" என்ற சொல்லைத் திருப்பிப் படித்தாலும் "LEVEL" என்றே வரும்.',
      },
    },
    {
      id: 'str-q4',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Where are String algorithms used every day in software?',
        ta: 'மென்பொருட்களில் தினமும் சர வழிமுறைகள் (String Algorithms) எங்கே பயன்படுகின்றன?',
      },
      options: [
        { en: 'Search bar matching, spell checking, and password validation', ta: 'தேடல் பெட்டி பொருத்தம், எழுத்துப்பிழை திருத்தம் மற்றும் கடவுச்சொல் சரிபார்ப்பு' },
        { en: 'Measuring CPU fan RPM hardware voltage', ta: 'CPU விசிறியின் மின்னழுத்தத்தை அளவிட' },
        { en: 'Charging a smartphone battery faster', ta: 'பேட்டரியை வேகமாக சார்ஜ் செய்ய' },
        { en: 'Formatting a physical USB plastic casing', ta: 'USB பிளாஸ்டிக் உறை தயாரிக்க' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Every time you type text into a search box or login form, string checks run.',
        ta: 'தேடல் பெட்டியில் தட்டச்சு செய்யும்போதும் கடவுச்சொல் சரிபார்க்கும்போதும் பயன்படுகிறது.',
      },
      explanation: {
        en: 'Text search, autocomplete, validation rules, and DNA sequence analysis all rely on string processing.',
        ta: 'உரைத் தேடல், எழுத்துப்பிழை சரிபார்ப்பு, கடவுச்சொல் விதிகள் ஆகியவை சர வழிமுறைகளைச் சார்ந்தவை.',
      },
    },
    {
      id: 'str-q5',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does ASCII / Unicode provide for characters in a string?',
        ta: 'சரத்தில் உள்ள எழுத்துக்களுக்கு ASCII / Unicode எதை வழங்குகிறது?',
      },
      options: [
        { en: 'A standard numeric code representing each character', ta: 'ஒவ்வொரு எழுத்துக்கும் ஒரு நிலையான எண் குறியீடு' },
        { en: 'A 3D animation effect for fonts', ta: 'எழுத்துக்களுக்கான 3D அனிமேஷன்' },
        { en: 'Automatic translation into every language', ta: 'அனைத்து மொழிகளுக்கும் தானியங்கி மொழிபெயர்ப்பு' },
        { en: 'A compression ratio of 90%', ta: '90% தரவுச் சுருக்கம்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'For example, uppercase "A" has ASCII value 65.',
        ta: 'உதாரணமாக "A" என்பதற்கு ASCII எண் 65 ஆகும்.',
      },
      explanation: {
        en: 'Computers only store numbers; ASCII and Unicode map characters like "A" or "அ" to unique numeric codes.',
        ta: 'கணினி எண்களை மட்டுமே புரிந்துகொள்ளும்; ASCII மற்றும் Unicode எழுத்துக்களை எண்களாக மாற்றுகின்றன.',
      },
    },
    {
      id: 'str-q6',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why does this Python code raise a TypeError?',
        ta: 'இந்த பைதான் நிரல் ஏன் TypeError பிழையைத் தருகிறது?',
      },
      codeSnippet: `s = "hello"
s[0] = "H"
print(s)`,
      options: [
        { en: 'Strings in Python are immutable, so individual characters cannot be modified in place', ta: 'பைத்தானில் சரங்கள் மாற்ற முடியாதவை (immutable); நேரடியாக s[0]-ஐ மாற்ற முடியாது' },
        { en: 'Strings cannot start with a lowercase letter', ta: 'சரங்கள் சிறிய எழுத்தில் தொடங்க முடியாது' },
        { en: 'Double quotes are invalid in Python', ta: 'பைத்தானில் இரட்டை மேற்கோள் செல்லாது' },
        { en: 's[0] accesses the last character instead of the first', ta: 's[0] கடைசி எழுத்தைக் குறிக்கும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Contrast Python strings with mutable lists/arrays or C++ std::string.',
        ta: 'பைத்தான் சரங்கள் ஒருமுறை உருவாக்கப்பட்டால் உள்ளே மாற்ற முடியாது.',
      },
      explanation: {
        en: 'Python (and Java) strings are immutable. To capitalize the first letter, create a new string: "H" + s[1:].',
        ta: 'பைத்தான் மற்றும் ஜாவா சரங்கள் மாற்ற முடியாதவை. புதிய சரமாக "H" + s[1:] என உருவாக்க வேண்டும்.',
      },
    },
    {
      id: 'str-q7',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the output of this vowel-counting loop?',
        ta: 'உயிரெழுத்துக்களை (vowels) எண்ணும் இந்த நிரலின் வெளியீடு என்ன?',
      },
      codeSnippet: `text = "algorithm"
count = 0
for ch in text:
    if ch in "aeiou":
        count += 1
print(count)`,
      options: [
        { en: '3', ta: '3' },
        { en: '2', ta: '2' },
        { en: '4', ta: '4' },
        { en: '9', ta: '9' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Check each letter of "algorithm": a, l, g, o, r, i, t, h, m.',
        ta: '"algorithm" என்பதில் உள்ள a, o, i ஆகியவற்றை எண்ணுங்கள்.',
      },
      explanation: {
        en: 'The vowels in "algorithm" are a, o, and i — total 3.',
        ta: '"algorithm" சொல்லில் a, o, i என மொத்தம் 3 உயிரெழுத்துக்கள் உள்ளன.',
      },
    },
    {
      id: 'str-q8',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity of concatenating a single character n times inside a loop in Java using immutable String (s += ch)?',
        ta: 'ஜாவாவில் மாற்ற முடியாத String-இல் சுழற்சிக்குள் n முறை எழுத்துக்களைச் சேர்த்தால் (s += ch) நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(n²) because each concatenation copies the growing string', ta: 'O(n²) — ஏனெனில் ஒவ்வொரு முறையும் முழுச் சரமும் புதிதாக நகலெடுக்கப்படும்' },
        { en: 'O(1) regardless of n', ta: 'n எவ்வளவாக இருந்தாலும் O(1)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(√n)', ta: 'O(√n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: '1 + 2 + 3 + ... + n copies are made unless you use StringBuilder.',
        ta: 'StringBuilder பயன்படுத்தாவிட்டால் 1 + 2 + ... + n முறை நகலெடுக்கப்படும்.',
      },
      explanation: {
        en: 'Because strings are immutable, repeated += creates copies of length 1, 2, ..., n, totaling O(n²). Use StringBuilder or list.join() for O(n).',
        ta: 'சரம் மாற்ற முடியாததால் ஒவ்வொரு + செயல்பாடும் புதிய நகலை உருவாக்கி O(n²) நேரத்தை எடுக்கும்.',
      },
    },
    {
      id: 'str-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Write the missing return condition in Python to check if two strings s1 and s2 are Anagrams (contain the same characters with the same counts):',
        ta: 'இரு சரங்கள் s1 மற்றும் s2 ஆகியவை Anagram-களா (ஒரே எழுத்துக்களை ஒரே எண்ணிக்கையில் கொண்டுள்ளதா) எனச் சரிபார்க்கும் பைதான் கோவையை எழுதுக:',
      },
      codeSnippet: `def is_anagram(s1, s2):
    return ____`,
      codePlaceholder: 'sorted(s1) == sorted(s2)',
      acceptedCodeAnswers: [
        'sorted(s1)==sorted(s2)',
        'sorted(s2)==sorted(s1)',
      ],
      options: [
        { en: 'sorted(s1) == sorted(s2)', ta: 'sorted(s1) == sorted(s2)' },
        { en: 'len(s1) == len(s2)', ta: 'len(s1) == len(s2)' },
        { en: 's1 == s2[::-1]', ta: 's1 == s2[::-1]' },
        { en: 's1[0] == s2[0]', ta: 's1[0] == s2[0]' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'If you sort the letters of "listen" and "silent", both become "eilnst".',
        ta: '"listen" மற்றும் "silent" எழுத்துக்களை வரிசைப்படுத்தினால் இரண்டும் ஒன்றாக மாறும்.',
      },
      explanation: {
        en: 'sorted(s1) == sorted(s2) compares the sorted character lists (or you can count frequencies with a hash map in O(n)).',
        ta: 'sorted(s1) == sorted(s2) இரு சரங்களின் எழுத்துக்களையும் வரிசைப்படுத்திச் சரிபார்க்கிறது.',
      },
    },
    {
      id: 'str-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'Using two pointers (left = 0, right = n - 1), what is the space complexity of checking whether a string is a palindrome?',
        ta: 'இரு சுட்டிகளைப் (left = 0, right = n - 1) பயன்படுத்தி ஒரு சரம் பாலிண்ட்ரோமா எனச் சரிபார்க்கும் இட சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(1) extra space', ta: 'O(1) கூடுதல் இடம்' },
        { en: 'O(n) extra space', ta: 'O(n) கூடுதல் இடம்' },
        { en: 'O(n²) extra space', ta: 'O(n²) கூடுதல் இடம்' },
        { en: 'O(log n) extra space', ta: 'O(log n) கூடுதல் இடம்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Do two pointer indices allocate a new reversed copy of the string?',
        ta: 'இரு சுட்டிகளைப் பயன்படுத்தும்போது சரத்தின் புதிய நகலை உருவாக்க வேண்டுமா?',
      },
      explanation: {
        en: 'Two pointers only keep two integer indices (left and right), checking characters in place with O(1) auxiliary space.',
        ta: 'புதிய சரம் உருவாக்காமல் left, right என்ற இரு எண்களை மட்டுமே பயன்படுத்துவதால் O(1) கூடுதல் இடம் போதுமானது.',
      },
    },
  ],

  'linear-search': [
    {
      id: 'lin-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'How does Linear Search find a target value in an array?',
        ta: 'நேரியல் தேடல் (Linear Search) ஒரு வரிசையில் இலக்கு மதிப்பை எவ்வாறு தேடுகிறது?',
      },
      options: [
        { en: 'It checks each element one by one from start to end until found', ta: 'தொடக்கம் முதல் இறுதி வரை ஒவ்வொரு உறுப்பையும் ஒன்றன் பின் ஒன்றாகச் சரிபார்க்கும்' },
        { en: 'It always starts at the middle and halves the array', ta: 'எப்போதும் நடுவிலிருந்து தொடங்கி வரிசையைப் பாதியாகப் பிரிக்கும்' },
        { en: 'It sorts the array first using Bubble Sort', ta: 'முதலில் வரிசையை Bubble Sort மூலம் வரிசைப்படுத்தும்' },
        { en: 'It jumps randomly to different indices', ta: 'சீரற்ற முறையில் குறியீடுகளுக்குத் தாவும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Linear means walking along a straight line, element by element.',
        ta: 'நேரியல் என்பது வரிசையாக ஒவ்வொரு அடியாகச் செல்வதாகும்.',
      },
      explanation: {
        en: 'Linear Search inspects index 0, 1, 2, ... sequentially until it matches the target or reaches the end.',
        ta: 'நேரியல் தேடல் 0, 1, 2... என ஒவ்வொரு குறியீட்டையும் வரிசையாகப் பார்த்து இலக்கைத் தேடுகிறது.',
      },
    },
    {
      id: 'lin-q2',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Does Linear Search require the input array to be sorted?',
        ta: 'நேரியல் தேடலுக்கு உள்ளீட்டு வரிசை வரிசைப்படுத்தப்பட்டு (Sorted) இருக்க வேண்டுமா?',
      },
      options: [
        { en: 'No, it works on both sorted and unsorted arrays', ta: 'இல்லை, வரிசைப்படுத்தப்பட்ட மற்றும் வரிசைப்படுத்தப்படாத இரண்டிலும் வேலை செய்யும்' },
        { en: 'Yes, it fails completely on unsorted arrays', ta: 'ஆம், வரிசைப்படுத்தப்படாத வரிசையில் வேலை செய்யாது' },
        { en: 'Yes, and all elements must be unique', ta: 'ஆம், மேலும் அனைத்து எண்களும் தனித்தனியாக இருக்க வேண்டும்' },
        { en: 'Only if the array has more than 100 elements', ta: '100-க்கு மேல் உறுப்புகள் இருந்தால் மட்டுமே' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Because it checks every single element, order does not stop it from finding a match.',
        ta: 'எல்லா உறுப்புகளையும் பார்ப்பதால் வரிசை அமைப்பு தேவையில்லை.',
      },
      explanation: {
        en: 'Linear Search makes no assumptions about order, making it the go-to choice for small or unsorted datasets.',
        ta: 'வரிசைப்படுத்தப்பட்டிருக்க வேண்டிய அவசியம் இல்லாததே நேரியல் தேடலின் முக்கிய நன்மையாகும்.',
      },
    },
    {
      id: 'lin-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What index will Linear Search return for target = 30 in [12, 45, 30, 18, 30]?',
        ta: '[12, 45, 30, 18, 30] என்ற வரிசையில் 30-ஐ நேரியல் தேடல் மூலம் தேடினால் எந்தக் குறியீடு திரும்ப வரும்?',
      },
      options: [
        { en: '2', ta: '2' },
        { en: '4', ta: '4' },
        { en: '3', ta: '3' },
        { en: '-1', ta: '-1' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Standard Linear Search returns on the very first match.',
        ta: 'வழக்கமான நேரியல் தேடல் முதல் முறை பொருந்தியவுடனே குறியீட்டைத் திருப்பிவிடும்.',
      },
      explanation: {
        en: 'Index 0 is 12, index 1 is 45, index 2 is 30 — it returns 2 immediately upon matching.',
        ta: 'குறியீடு 2-இல் முதல் 30 கிடைப்பதால் உடனடியாக 2 எனத் திருப்பி அனுப்பும்.',
      },
    },
    {
      id: 'lin-q4',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the Best-Case time complexity of Linear Search?',
        ta: 'நேரியல் தேடலின் சிறந்த நிலை (Best-Case) நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(1) — when the target is at index 0', ta: 'O(1) — இலக்கு முதல் இடமான index 0-இல் இருக்கும்போது' },
        { en: 'O(n) — always checks every element', ta: 'O(n) — எப்போதும் எல்லா உறுப்புகளையும் பார்க்கும்' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'How many checks are needed if the very first element matches the target?',
        ta: 'முதல் உறுப்பே இலக்காக இருந்தால் எத்தனை முறை சரிபார்க்க வேண்டும்?',
      },
      explanation: {
        en: 'If arr[0] == target, only 1 comparison is performed, giving O(1) best-case time.',
        ta: 'arr[0] மதிப்பே இலக்காக இருந்தால் ஒரே ஒப்பீட்டில் முடிந்துவிடும்; எனவே O(1).',
      },
    },
    {
      id: 'lin-q5',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'In which situation is Linear Search actually the right choice?',
        ta: 'எந்த சூழ்நிலையில் நேரியல் தேடல் உண்மையில் சரியான தேர்வாக இருக்கும்?',
      },
      options: [
        { en: 'Searching an unsorted list of 15 recent grocery items', ta: 'வரிசைப்படுத்தப்படாத 15 மளிகைப் பொருட்கள் பட்டியலில் தேடும்போது' },
        { en: 'Searching 1 billion sorted user IDs every millisecond', ta: '100 கோடி வரிசைப்படுத்தப்பட்ட பயனர் எண்களில் மில்லிசெகண்டில் தேடும்போது' },
        { en: 'Finding shortest GPS driving route on a city map', ta: 'நகர வரைபடத்தில் குறுகிய GPS பாதையைக் கண்டறிய' },
        { en: 'Validating balanced parentheses in a compiler', ta: 'நிரலில் அடைப்புக்குறிகளைச் சரிபார்க்க' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Sorting takes O(n log n); for a tiny one-time unsorted list, scanning directly is faster.',
        ta: 'சிறிய, வரிசைப்படுத்தப்படாத பட்டியலை வரிசைப்படுத்துவதை விட நேரடியாகத் தேடுவதே எளிது.',
      },
      explanation: {
        en: 'For small or unsorted lists searched once, O(n) scan beats the overhead of sorting first.',
        ta: 'சிறிய அல்லது வரிசைப்படுத்தப்படாத பட்டியலுக்கு வரிசைப்படுத்தும் நேரத்தைச் சேமித்து நேரியல் தேடல் சிறப்பாகச் செயல்படும்.',
      },
    },
    {
      id: 'lin-q6',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Spot the bug in this Linear Search function:',
        ta: 'இந்த நேரியல் தேடல் செயல்பாட்டில் உள்ள பிழையைக் கண்டறிக:',
      },
      codeSnippet: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
        else:
            return -1`,
      options: [
        { en: 'The else: return -1 exits on the very first mismatch at index 0', ta: 'else: return -1 என்பது index 0 பொருந்தாவிட்டாலே சுழற்சியை நிறுத்தி -1 தரும்' },
        { en: 'range(len(arr)) skips the last element', ta: 'range(len(arr)) கடைசி உறுப்பை விட்டுவிடும்' },
        { en: 'return i should be return arr[i]', ta: 'return i என்பதற்குப் பதிலாக return arr[i] இருக்க வேண்டும்' },
        { en: 'Python cannot compare integers with ==', ta: 'பைத்தானில் == பயன்படுத்த முடியாது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'What happens if target is at index 2 and arr[0] != target?',
        ta: 'இலக்கு index 2-இல் இருந்து, arr[0] பொருந்தவில்லை என்றால் என்ன நடக்கும்?',
      },
      explanation: {
        en: 'return -1 must be placed AFTER the entire for loop finishes, not inside an else branch on the first iteration.',
        ta: 'return -1 முழு சுழற்சியும் முடிந்த பிறகே வர வேண்டும்; else-க்குள் இருந்தால் முதல் உறுப்பு பொருந்தாததுமே வெளியேறிவிடும்.',
      },
    },
    {
      id: 'lin-q7',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'How many comparisons does Linear Search perform when searching for 99 in [5, 11, 23, 44, 60, 72]?',
        ta: '[5, 11, 23, 44, 60, 72] வரிசையில் 99-ஐத் தேடும்போது நேரியல் தேடல் எத்தனை ஒப்பீடுகள் செய்யும்?',
      },
      options: [
        { en: '6 comparisons, then returns -1', ta: '6 ஒப்பீடுகள் செய்து, பின்னர் -1 தரும்' },
        { en: '3 comparisons, then returns -1', ta: '3 ஒப்பீடுகள் செய்து, பின்னர் -1 தரும்' },
        { en: '1 comparison, then returns -1', ta: '1 ஒப்பீடு செய்து, பின்னர் -1 தரும்' },
        { en: '7 comparisons, then crashes', ta: '7 ஒப்பீடுகள் செய்து பிழை தரும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: '99 is not in the array of 6 elements.',
        ta: '99 என்ற எண் 6 உறுப்புகள் கொண்ட வரிசையில் இல்லை.',
      },
      explanation: {
        en: 'When the target is absent, Linear Search checks all 6 elements (worst case) before concluding -1.',
        ta: 'இலக்கு வரிசையில் இல்லாதபோது அனைத்து 6 உறுப்புகளையும் சரிபார்த்த பிறகே -1 எனத் தரும்.',
      },
    },
    {
      id: 'lin-q8',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the auxiliary Space Complexity of iterative Linear Search?',
        ta: 'சுழற்சி (Iterative) நேரியல் தேடலின் கூடுதல் இட சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Does Linear Search allocate a new array proportional to n?',
        ta: 'நேரியல் தேடல் n அளவுக்குப் புதிய வரிசையை உருவாக்குகிறதா?',
      },
      explanation: {
        en: 'It only uses a single loop index variable i, requiring constant O(1) auxiliary space.',
        ta: 'ஒரே ஒரு குறியீட்டு மாறி (i) மட்டுமே தேவைப்படுவதால் O(1) இட சிக்கல்தன்மை ஆகும்.',
      },
    },
    {
      id: 'lin-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Complete the Sentinel Linear Search or standard check condition inside the loop to return i when target is found:',
        ta: 'சுழற்சிக்குள் இலக்கு கண்டறியப்பட்டால் குறியீடு i-ஐத் திருப்பும் if நிபந்தனையை நிரப்புக:',
      },
      codeSnippet: `def search(nums, target):
    for i, val in enumerate(nums):
        if ____:
            return i
    return -1`,
      codePlaceholder: 'val == target',
      acceptedCodeAnswers: ['val==target', 'target==val', 'nums[i]==target', 'target==nums[i]'],
      options: [
        { en: 'val == target', ta: 'val == target' },
        { en: 'i == target', ta: 'i == target' },
        { en: 'val != target', ta: 'val != target' },
        { en: 'val > target', ta: 'val > target' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Compare the element value (val) with target, not the index i.',
        ta: 'குறியீடு i-ஐ அல்ல, மதிப்பு val-ஐ target உடன் ஒப்பிடவும்.',
      },
      explanation: {
        en: 'val == target checks whether the current element equals the target and returns its index i.',
        ta: 'val == target என்பது தற்போதைய உறுப்பு இலக்குக்குச் சமமா எனச் சரிபார்த்து குறியீட்டைத் தருகிறது.',
      },
    },
    {
      id: 'lin-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'If a target element is equally likely to be at any position in an array of n elements (and is definitely present), what is the average number of comparisons in Linear Search?',
        ta: 'n உறுப்புகள் கொண்ட வரிசையில் இலக்கு எங்கேனும் கட்டாயம் இருந்தால், நேரியல் தேடலில் சராசரியாக எத்தனை ஒப்பீடுகள் தேவைப்படும்?',
      },
      options: [
        { en: '(n + 1) / 2 comparisons, which is O(n)', ta: '(n + 1) / 2 ஒப்பீடுகள் — இதுவும் O(n) ஆகும்' },
        { en: 'log₂(n) comparisons', ta: 'log₂(n) ஒப்பீடுகள்' },
        { en: 'Always exactly 2 comparisons', ta: 'எப்போதும் 2 ஒப்பீடுகள் மட்டுமே' },
        { en: 'n² / 2 comparisons', ta: 'n² / 2 ஒப்பீடுகள்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Average of 1, 2, 3, ..., n.',
        ta: '1 முதல் n வரையிலான எண்களின் சராசரி மதிப்பு.',
      },
      explanation: {
        en: 'The average of 1..n is (n + 1) / 2. Dropping constant factors still yields O(n) average-case time complexity.',
        ta: '1 முதல் n வரையிலான சராசரி (n + 1) / 2 ஆகும்; Big-O முறையில் இது O(n) எனப்படும்.',
      },
    },
  ],

  'binary-search': [
    {
      id: 'bin-q1',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the mandatory prerequisite before applying Binary Search on an array?',
        ta: 'ஒரு வரிசையில் இருமத் தேடல் (Binary Search) பயன்படுத்துவதற்கு முன் இருக்க வேண்டிய கட்டாய நிபந்தனை என்ன?',
      },
      options: [
        { en: 'The array must be sorted', ta: 'வரிசை கண்டிப்பாக வரிசைப்படுத்தப்பட்டு (Sorted) இருக்க வேண்டும்' },
        { en: 'The array length must be a prime number', ta: 'வரிசையின் நீளம் பகா எண்ணாக இருக்க வேண்டும்' },
        { en: 'All values must be positive', ta: 'அனைத்து மதிப்புகளும் நேர்மறையாக இருக்க வேண்டும்' },
        { en: 'The array must contain duplicate numbers', ta: 'வரிசையில் ஒரே எண் பலமுறை இருக்க வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Without order, how would you know whether to discard the left half or right half?',
        ta: 'வரிசைப்படுத்தப்படாமல் இருந்தால் இடது பாதியை விடுவதா வலது பாதியை விடுவதா என எப்படித் தெரியும்?',
      },
      explanation: {
        en: 'Binary Search relies on monotonic sorted order to safely discard half the search space after comparing mid.',
        ta: 'வரிசைப்படுத்தப்பட்டிருந்தால் மட்டுமே நடு மதிப்பை வைத்து இடது அல்லது வலது பாதியைத் தவிர்க்க முடியும்.',
      },
    },
    {
      id: 'bin-q2',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'In each step of Binary Search, how much of the remaining search space is eliminated (if not found at mid)?',
        ta: 'இருமத் தேடலின் ஒவ்வொரு படியிலும் நடு மதிப்பு இலக்கு இல்லையெனில் எவ்வளவு பகுதி நீக்கப்படுகிறது?',
      },
      options: [
        { en: 'Half (50%) of the remaining search space', ta: 'மீதமுள்ள தேடல் பகுதியில் பாதி (50%)' },
        { en: 'Only 1 element', ta: '1 உறுப்பு மட்டுமே' },
        { en: '10% of the array', ta: 'வரிசையின் 10%' },
        { en: 'The entire array', ta: 'முழு வரிசையும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'That is why it is called "Binary" (divide into two halves).',
        ta: 'இரண்டாகப் பிரிப்பதால் தான் இது "இருமத்" தேடல் எனப்படுகிறது.',
      },
      explanation: {
        en: 'Every comparison cuts the active search interval [low, high] in half, giving O(log n) time.',
        ta: 'ஒவ்வொரு ஒப்பீடும் தேடல் வரம்பை பாதியாகக் குறைப்பதால் O(log n) வேகம் கிடைக்கிறது.',
      },
    },
    {
      id: 'bin-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'In arr = [10, 20, 30, 40, 50, 60, 70], if low = 0 and high = 6, what is the first mid index checked?',
        ta: 'arr = [10, 20, 30, 40, 50, 60, 70] வரிசையில் low = 0, high = 6 எனில் முதலில் சரிபார்க்கப்படும் mid குறியீடு எது?',
      },
      options: [
        { en: 'mid = 3 (value 40)', ta: 'mid = 3 (மதிப்பு 40)' },
        { en: 'mid = 4 (value 50)', ta: 'mid = 4 (மதிப்பு 50)' },
        { en: 'mid = 2 (value 30)', ta: 'mid = 2 (மதிப்பு 30)' },
        { en: 'mid = 0 (value 10)', ta: 'mid = 0 (மதிப்பு 10)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Calculate (0 + 6) // 2.',
        ta: '(0 + 6) // 2 கணக்கிடுங்கள்.',
      },
      explanation: {
        en: '(0 + 6) // 2 = 3, and arr[3] is 40.',
        ta: '(0 + 6) // 2 = 3; எனவே குறியீடு 3-இல் உள்ள 40 முதலில் சோதிக்கப்படும்.',
      },
    },
    {
      id: 'bin-q4',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which everyday activity mirrors Binary Search?',
        ta: 'இருமத் தேடலைப் போன்ற அன்றாடச் செயல் எது?',
      },
      options: [
        { en: 'Opening a thick paper dictionary near the middle and flipping left or right alphabetically', ta: 'அகராதியை நடுவில் திறந்து, சொல்லுக்கு ஏற்ப இடது அல்லது வலது பக்கங்களுக்குச் செல்வது' },
        { en: 'Checking every single page of a book starting from page 1', ta: 'புத்தகத்தின் 1-ஆம் பக்கத்திலிருந்து ஒவ்வொரு பக்கமாகத் தேடுவது' },
        { en: 'Washing dishes in the order they were stacked', ta: 'அடுக்கப்பட்ட பாத்திரங்களைக் கழுவுவது' },
        { en: 'Waiting in a supermarket billing queue', ta: 'பில்லிங் வரிசையில் காத்திருப்பது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think of how you jump to the middle of an alphabetically sorted book.',
        ta: 'அகராதியில் ஒரு வார்த்தையைத் தேட நடுப் பக்கத்தைத் திறப்பது போல.',
      },
      explanation: {
        en: 'A dictionary is sorted alphabetically; opening near the middle lets you eliminate half the pages immediately.',
        ta: 'அகராதி அகரவரிசையில் உள்ளதால் நடுவில் திறந்து பாதிப் பக்கங்களை உடனடியாகத் தவிர்க்கலாம்.',
      },
    },
    {
      id: 'bin-q5',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the Worst-Case time complexity of Binary Search for n elements?',
        ta: 'n உறுப்புகளுக்கு இருமத் தேடலின் மோசமான நிலை (Worst-Case) நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n log n)', ta: 'O(n log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Even in the worst case, you halve the range until 1 element remains.',
        ta: 'மோசமான நிலையிலும் ஒவ்வொரு முறையும் பாதியாகக் குறைகிறது.',
      },
      explanation: {
        en: 'Halving n down to 1 takes at most ⌊log₂(n)⌋ + 1 steps, which is O(log n).',
        ta: 'n-ஐப் பாதியாகக் குறைத்துக் கொண்டே சென்றால் அதிகபட்சம் log₂(n) படிகளே ஆகும்.',
      },
    },
    {
      id: 'bin-q6',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Find the subtle bug in this Binary Search loop:',
        ta: 'இந்த இருமத் தேடல் சுழற்சியில் உள்ள நுட்பமான பிழையைக் கண்டறிக:',
      },
      codeSnippet: `while low < high:
    mid = (low + high) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
return -1`,
      options: [
        { en: 'Using low < high skips checking the final element when low == high', ta: 'low < high என்பதால் low == high ஆகும்போது கடைசி உறுப்பு சோதிக்கப்படாமல் -1 வரும்' },
        { en: 'low = mid + 1 should be low = mid - 1', ta: 'low = mid + 1 என்பது low = mid - 1 ஆக இருக்க வேண்டும்' },
        { en: 'high = mid - 1 should be high = mid + 1', ta: 'high = mid - 1 என்பது high = mid + 1 ஆக இருக்க வேண்டும்' },
        { en: 'mid should be (low * high) // 2', ta: 'mid என்பது (low * high) // 2 ஆக இருக்க வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Trace searching for [10] (length 1) with low = 0, high = 0.',
        ta: '[10] என்ற 1 உறுப்பு வரிசையில் low = 0, high = 0 என வைத்து இயக்கிப் பாருங்கள்.',
      },
      explanation: {
        en: 'When low == high, there is still 1 valid element to inspect. Standard Binary Search requires while low <= high.',
        ta: 'low == high நிலையில் இன்னும் ஒரு உறுப்பு மீதமுள்ளது. எனவே while low <= high என இருக்க வேண்டும்.',
      },
    },
    {
      id: 'bin-q7',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'At most how many comparisons does Binary Search need to search 1,024 sorted elements?',
        ta: '1,024 வரிசைப்படுத்தப்பட்ட உறுப்புகளில் தேட இருமத் தேடலுக்கு அதிகபட்சம் எத்தனை ஒப்பீடுகள் தேவைப்படும்?',
      },
      options: [
        { en: 'About 11 comparisons (since 2¹⁰ = 1024)', ta: 'சுமார் 11 ஒப்பீடுகள் (2¹⁰ = 1024 என்பதால்)' },
        { en: '512 comparisons', ta: '512 ஒப்பீடுகள்' },
        { en: '1,024 comparisons', ta: '1,024 ஒப்பீடுகள்' },
        { en: '100 comparisons', ta: '100 ஒப்பீடுகள்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'What power of 2 equals 1024?',
        ta: '2-இன் எத்தனையாவது அடுக்கு 1024?',
      },
      explanation: {
        en: 'log₂(1024) = 10, so it takes at most 11 comparisons compared to 1,024 in Linear Search.',
        ta: '2¹⁰ = 1024 என்பதால் அதிகபட்சம் 11 ஒப்பீடுகளில் விடை கிடைத்துவிடும்.',
      },
    },
    {
      id: 'bin-q8',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why do Java and C++ programmers often write mid = low + (high - low) / 2 instead of (low + high) / 2?',
        ta: 'Java மற்றும் C++ நிரலாளர்கள் ஏன் (low + high) / 2 என்பதற்குப் பதிலாக low + (high - low) / 2 என எழுதுகிறார்கள்?',
      },
      options: [
        { en: 'To prevent 32-bit signed integer overflow when low + high exceeds INT_MAX', ta: 'low + high மதிப்பு 32-பிட் முழு எண் வரம்பை (INT_MAX) தாண்டி Overflow ஆவதைத் தடுக்க' },
        { en: 'Because / 2 only works with subtraction', ta: 'கழித்தல் இருந்தால் மட்டுமே / 2 வேலை செய்யும்' },
        { en: 'To make the algorithm run in O(1) time', ta: 'வழிமுறையை O(1) நேரத்தில் இயக்க' },
        { en: 'To sort negative numbers automatically', ta: 'எதிர்மறை எண்களைத் தானாக வரிசைப்படுத்த' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about what happens in 32-bit int if low = 1.5 billion and high = 1.5 billion.',
        ta: 'low மற்றும் high இரண்டும் மிகப் பெரிய எண்களாக இருந்தால் கூட்டும்போது வரம்பு மீறும்.',
      },
      explanation: {
        en: 'In fixed-width integers (C++/Java), low + high can overflow past 2³¹-1; low + (high - low) / 2 gives the exact same midpoint safely.',
        ta: 'C++/Java-வில் low + high வரம்பைத் தாண்டலாம்; low + (high - low) / 2 என்பது பாதுகாப்பாக அதே நடுக் குறியீட்டைத் தரும்.',
      },
    },
    {
      id: 'bin-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Complete the missing update line when arr[mid] < target in Binary Search:',
        ta: 'இருமத் தேடலில் arr[mid] < target எனும்போது தேடலை வலது பாதியில் தொடர விடுபட்ட வரியை எழுதுக:',
      },
      codeSnippet: `if arr[mid] == target:
    return mid
elif arr[mid] < target:
    ____
else:
    high = mid - 1`,
      codePlaceholder: 'low = mid + 1',
      acceptedCodeAnswers: ['low=mid+1'],
      options: [
        { en: 'low = mid + 1', ta: 'low = mid + 1' },
        { en: 'low = mid - 1', ta: 'low = mid - 1' },
        { en: 'high = mid + 1', ta: 'high = mid + 1' },
        { en: 'low = high', ta: 'low = high' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Since arr[mid] is smaller than target, target must lie strictly to the right of mid.',
        ta: 'arr[mid] இலக்கை விடச் சிறியது என்பதால் இலக்கு mid-க்கு வலப்புறம் இருக்க வேண்டும்.',
      },
      explanation: {
        en: 'Because arr[mid] < target, everything at or left of mid is too small, so set low = mid + 1.',
        ta: 'arr[mid] சிறியதாக இருப்பதால் mid மற்றும் இடது பகுதியைத் தவிர்த்து low = mid + 1 என மாற்ற வேண்டும்.',
      },
    },
    {
      id: 'bin-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'Why is Binary Search generally NOT efficient on a standard Singly Linked List even if its values are sorted?',
        ta: 'மதிப்புகள் வரிசைப்படுத்தப்பட்டிருந்தாலும், ஒற்றை இணைக்கப்பட்ட பட்டியலில் (Linked List) இருமத் தேடல் ஏன் திறமையாக இருக்காது?',
      },
      options: [
        { en: 'Finding the middle node takes O(n) traversal because there is no O(1) random index access', ta: 'குறியீடு மூலம் O(1) நேரத்தில் நடுக் கணுவை அணுக முடியாது; நடந்து செல்ல O(n) நேரம் ஆகும்' },
        { en: 'Linked Lists cannot store integers', ta: 'இணைக்கப்பட்ட பட்டியலில் முழு எண்களைச் சேமிக்க முடியாது' },
        { en: 'Linked Lists automatically reverse themselves', ta: 'இணைக்கப்பட்ட பட்டியல் தானாகத் தலைகீழாக மாறிவிடும்' },
        { en: 'Binary Search only works on strings', ta: 'இருமத் தேடல் சரங்களுக்கு மட்டுமே வேலை செய்யும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Can you jump directly to node[mid] in a Linked List without walking from head?',
        ta: 'இணைக்கப்பட்ட பட்டியலில் தலையிலிருந்து நடக்காமல் நேரடியாக நடுக் கணுவுக்குத் தாவ முடியுமா?',
      },
      explanation: {
        en: 'Without O(1) random access, reaching mid takes O(n) hops each step, degrading overall search to O(n).',
        ta: 'நேரடி அணுகல் இல்லாததால் ஒவ்வொரு முறையும் நடுக் கணுவை அடைய O(n) நேரம் ஆகிவிடும்.',
      },
    },
  ],
};

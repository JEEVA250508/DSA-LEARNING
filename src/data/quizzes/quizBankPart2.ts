import { QuizQuestion } from '../../types/dsa';

export const QUIZ_BANK_PART_2: Record<string, QuizQuestion[]> = {
  'bubble-sort': [
    {
      id: 'bub-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does Bubble Sort compare and swap in each inner step?',
        ta: 'குமிழி வரிசைப்படுத்தல் (Bubble Sort) ஒவ்வொரு உள் படியிலும் எதை ஒப்பிட்டு இடமாற்றுகிறது?',
      },
      options: [
        { en: 'Two adjacent elements (arr[j] and arr[j + 1])', ta: 'அருகருகே உள்ள இரண்டு உறுப்புகள் (arr[j] மற்றும் arr[j + 1])' },
        { en: 'Only the first and last elements', ta: 'முதல் மற்றும் கடைசி உறுப்புகள் மட்டுமே' },
        { en: 'The middle element with index 0', ta: 'நடு உறுப்புடன் குறியீடு 0' },
        { en: 'Random elements from two different arrays', ta: 'வெவ்வேறு வரிசைகளில் உள்ள சீரற்ற உறுப்புகள்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Neighbors side-by-side are compared if left > right.',
        ta: 'பக்கத்து பக்கத்து உறுப்புகள் ஒப்பிடப்படுகின்றன.',
      },
      explanation: {
        en: 'Bubble Sort repeatedly compares adjacent elements and swaps them when out of order.',
        ta: 'Bubble Sort அருகருகே உள்ள உறுப்புகளை ஒப்பிட்டு, இடது பெரியதாக இருந்தால் இடமாற்றுகிறது.',
      },
    },
    {
      id: 'bub-q2',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'After the very first full pass of ascending Bubble Sort on an array of n elements, which element is guaranteed to be in its final sorted position?',
        ta: 'ஏறுவரிசை Bubble Sort-இன் முதல் முழுச் சுற்று முடிந்ததும், எந்த உறுப்பு நிச்சயமாகத் தனது இறுதி இடத்தை அடைந்திருக்கும்?',
      },
      options: [
        { en: 'The largest element at the end (index n - 1)', ta: 'மிகப்பெரிய உறுப்பு கடைசி இடத்தில் (index n - 1)' },
        { en: 'The smallest element at the end', ta: 'மிகச்சிறிய உறுப்பு கடைசி இடத்தில்' },
        { en: 'The median element at index 0', ta: 'நடு மதிப்பு குறியீடு 0-இல்' },
        { en: 'No element is guaranteed to be placed', ta: 'எந்த உறுப்பும் சரியான இடத்தில் இருக்காது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Just like a heavy/big bubble rising to the top, the largest value moves right each swap.',
        ta: 'பெரிய குமிழி மேலே செல்வது போல மிகப்பெரிய எண் இறுதிக்குச் சென்றுவிடும்.',
      },
      explanation: {
        en: 'The largest element gets carried rightward in every comparison until it settles at index n - 1.',
        ta: 'முதல் சுற்றில் மிகப்பெரிய எண் ஒவ்வொரு ஒப்பீட்டிலும் வலப்புறம் நகர்ந்து கடைசி இடத்தில் நிலைபெறும்.',
      },
    },
    {
      id: 'bub-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does the array [5, 1, 4, 2] look like right after Pass 1 of ascending Bubble Sort?',
        ta: '[5, 1, 4, 2] என்ற வரிசையில் ஏறுவரிசை Bubble Sort-இன் முதல் சுற்றுக்குப் பிறகு வரிசை எப்படி இருக்கும்?',
      },
      options: [
        { en: '[1, 4, 2, 5]', ta: '[1, 4, 2, 5]' },
        { en: '[1, 2, 4, 5]', ta: '[1, 2, 4, 5]' },
        { en: '[5, 4, 2, 1]', ta: '[5, 4, 2, 1]' },
        { en: '[1, 5, 4, 2]', ta: '[1, 5, 4, 2]' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Trace Pass 1: (5,1)->swap [1,5,4,2]; (5,4)->swap [1,4,5,2]; (5,2)->swap...',
        ta: 'படி 1: 5&1 இடமாறும் -> 5&4 இடமாறும் -> 5&2 இடமாறும்.',
      },
      explanation: {
        en: '5 swaps past 1, then 4, then 2, yielding [1, 4, 2, 5] at the end of Pass 1.',
        ta: 'முதல் சுற்றில் 5 என்பது 1, 4, 2 ஆகியவற்றைத் தாண்டி இறுதிக்குச் சென்று [1, 4, 2, 5] ஆகும்.',
      },
    },
    {
      id: 'bub-q4',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the Worst-Case time complexity of Bubble Sort?',
        ta: 'Bubble Sort-இன் மோசமான நிலை (Worst-Case) நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n log n)', ta: 'O(n log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Two nested loops each running up to n times.',
        ta: 'ஒன்றினுள் ஒன்றாக இரண்டு சுழற்சிகள் n முறை இயங்குகின்றன.',
      },
      explanation: {
        en: 'On a reverse-sorted array, Bubble Sort performs ~n(n-1)/2 comparisons and swaps, which is O(n²).',
        ta: 'தலைகீழாக வரிசைப்படுத்தப்பட்ட வரிசையில் சுமார் n²/2 ஒப்பீடுகள் நடைபெறுவதால் O(n²) ஆகும்.',
      },
    },
    {
      id: 'bub-q5',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Why is Bubble Sort rarely used for sorting millions of records in production?',
        ta: 'மில்லியன் கணக்கான தரவுகளை வரிசைப்படுத்த Bubble Sort ஏன் நடைமுறையில் அரிதாகவே பயன்படுத்தப்படுகிறது?',
      },
      options: [
        { en: 'Its O(n²) comparisons and frequent swaps make it far slower than O(n log n) algorithms', ta: 'இதன் O(n²) ஒப்பீடுகளும் அதிக இடமாற்றங்களும் O(n log n) விட மிக மெதுவானவை' },
        { en: 'It cannot sort numbers larger than 100', ta: '100-க்கு மேல் உள்ள எண்களை வரிசைப்படுத்த முடியாது' },
        { en: 'It deletes duplicate values automatically', ta: 'ஒரே மாதிரி மதிப்புகளைத் தானாக நீக்கிவிடும்' },
        { en: 'It requires O(n³) extra RAM', ta: 'O(n³) கூடுதல் நினைவகம் தேவைப்படும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Compare 10⁶ log(10⁶) ≈ 2×10⁷ vs (10⁶)² = 10¹².',
        ta: 'ஒரு மில்லியன் உறுப்புகளுக்கு n² என்பது ஒரு லட்சம் கோடி படிகள் ஆகும்.',
      },
      explanation: {
        en: 'Quadratic O(n²) scaling becomes unacceptably slow on large arrays compared to Merge Sort or Quick Sort.',
        ta: 'பெரிய தரவுகளுக்கு O(n²) மிகவும் மெதுவாக இயங்கும் என்பதால் Merge Sort போன்ற O(n log n) முறைகள் பயன்படுகின்றன.',
      },
    },
    {
      id: 'bub-q6',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'How does adding a boolean `swapped` flag improve Bubble Sort’s Best-Case time complexity?',
        ta: '`swapped` என்ற பூலியன் கொடியைச் (flag) சேர்ப்பது Bubble Sort-இன் சிறந்த நிலை நேரத்தை எவ்வாறு மேம்படுத்துகிறது?',
      },
      options: [
        { en: 'If no swaps occur during a full pass, the array is already sorted so it stops early in O(n)', ta: 'ஒரு முழுச் சுற்றில் எந்த இடமாற்றமும் நடக்கவில்லை என்றால் வரிசை முடிந்துவிட்டது என O(n)-இல் நின்றுவிடும்' },
        { en: 'It drops the worst-case complexity to O(log n)', ta: 'மோசமான நிலையை O(log n) ஆகக் குறைக்கும்' },
        { en: 'It eliminates the inner loop completely', ta: 'உள் சுழற்சியை முழுமையாக நீக்கிவிடும்' },
        { en: 'It makes the space complexity O(n)', ta: 'இட சிக்கல்தன்மையை O(n) ஆக மாற்றும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about running Bubble Sort on [1, 2, 3, 4, 5].',
        ta: '[1, 2, 3, 4, 5] ஏற்கனவே வரிசையாக இருந்தால் முதல் சுற்றில் swap நடக்குமா?',
      },
      explanation: {
        en: 'When the input is already sorted, Pass 1 makes 0 swaps; breaking early reduces Best-Case time from O(n²) to O(n).',
        ta: 'ஏற்கனவே வரிசையாக இருக்கும்போது 0 இடமாற்றங்கள் மட்டுமே நடக்கும்; உடனே நிறுத்துவதால் Best Case O(n) ஆகிறது.',
      },
    },
    {
      id: 'bub-q7',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Find the bug in this Bubble Sort inner loop:',
        ta: 'இந்த Bubble Sort உள் சுழற்சியில் உள்ள பிழையைக் கண்டறிக:',
      },
      codeSnippet: `for i in range(n):
    for j in range(n):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
      options: [
        { en: 'IndexError when j == n - 1 because arr[j + 1] accesses arr[n] out of bounds', ta: 'j == n - 1 ஆகும்போது arr[j + 1] என்பது வரம்பைத் தாண்டி IndexError தரும்' },
        { en: 'arr[j] > arr[j + 1] sorts in descending order instead of ascending', ta: 'arr[j] > arr[j + 1] இறங்குவரிசையில் வரிசைப்படுத்தும்' },
        { en: 'Tuple swapping does not work in Python', ta: 'பைத்தானில் tuple இடமாற்றம் வேலை செய்யாது' },
        { en: 'Outer loop must start at 1', ta: 'வெளி சுழற்சி 1-இல் தொடங்க வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Look at range(n) and arr[j + 1] when j reaches the last index n - 1.',
        ta: 'j மதிப்பு n - 1 ஆகும்போது j + 1 என்பது n ஆகிவிடும்.',
      },
      explanation: {
        en: 'The inner loop bound must be range(0, n - i - 1) so j + 1 never exceeds n - 1.',
        ta: 'j + 1 வரம்பை மீறாமல் இருக்க உள் சுழற்சி range(n - i - 1) வரை மட்டுமே இயங்க வேண்டும்.',
      },
    },
    {
      id: 'bub-q8',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Is standard Bubble Sort a "stable" sorting algorithm, and why?',
        ta: 'வழக்கமான Bubble Sort ஒரு நிலையான (Stable) வரிசைப்படுத்தும் வழிமுறையா? ஏன்?',
      },
      options: [
        { en: 'Yes, because it only swaps when arr[j] > arr[j + 1], keeping equal elements in original order', ta: 'ஆம், arr[j] > arr[j + 1] எனும்போது மட்டுமே மாற்றுவதால் சம மதிப்புகளின் வரிசை மாறாது' },
        { en: 'No, because equal elements swap continuously', ta: 'இல்லை, சம மதிப்புகள் தொடர்ந்து இடமாறும்' },
        { en: 'No, because it uses recursion', ta: 'இல்லை, அது மறுநிகழ்வைப் பயன்படுத்துகிறது' },
        { en: 'Yes, only when the array size is even', ta: 'ஆம், வரிசை அளவு இரட்டை எண்ணாக இருந்தால் மட்டுமே' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'What happens if arr[j] == arr[j + 1] with strict >?',
        ta: 'இரு எண்கள் சமமாக இருக்கும்போது strict > நிபந்தனை இடமாற்றுமா?',
      },
      explanation: {
        en: 'Equal keys do not trigger a swap under strict (>), so their relative input order is preserved.',
        ta: 'சம மதிப்புகளுக்கு இடமாற்றம் நடக்காததால் அவற்றின் அசல் வரிசை பாதுகாக்கப்படுகிறது.',
      },
    },
    {
      id: 'bub-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Fill in the missing Python inner-loop range expression so Bubble Sort avoids redundant checks on the already-sorted suffix:',
        ta: 'ஏற்கனவே வரிசைப்படுத்தப்பட்ட கடைசி உறுப்புகளைத் தவிர்க்க உள் சுழற்சியின் range() உள்ளீட்டை எழுதுக:',
      },
      codeSnippet: `n = len(arr)
for i in range(n - 1):
    for j in range(____):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
      codePlaceholder: 'n - i - 1',
      acceptedCodeAnswers: ['n-i-1', 'n-1-i', '0,n-i-1', '0,n-1-i'],
      options: [
        { en: 'n - i - 1', ta: 'n - i - 1' },
        { en: 'n + i', ta: 'n + i' },
        { en: 'i + 1', ta: 'i + 1' },
        { en: 'n', ta: 'n' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'After i passes, the last i elements are already in place, and we access j + 1.',
        ta: 'i சுற்றுகளுக்குப் பிறகு கடைசி i உறுப்புகள் சரியான இடத்தில் இருக்கும்.',
      },
      explanation: {
        en: 'range(n - i - 1) skips the i largest elements settled at the end and keeps j + 1 inside bounds.',
        ta: 'n - i - 1 என்பது இறுதியில் நிலைபெற்ற i உறுப்புகளைத் தவிர்த்து, வரம்பு மீறாமல் பாதுகாக்கும்.',
      },
    },
    {
      id: 'bub-q10',
      type: 'predict-output',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'Exactly how many swaps does Bubble Sort perform on the completely reversed array [4, 3, 2, 1]?',
        ta: 'முழுமையாகத் தலைகீழாக உள்ள [4, 3, 2, 1] வரிசையை ஏறுவரிசையாக்க Bubble Sort மொத்தம் எத்தனை இடமாற்றங்கள் (Swaps) செய்யும்?',
      },
      options: [
        { en: '6 swaps', ta: '6 இடமாற்றங்கள்' },
        { en: '4 swaps', ta: '4 இடமாற்றங்கள்' },
        { en: '3 swaps', ta: '3 இடமாற்றங்கள்' },
        { en: '10 swaps', ta: '10 இடமாற்றங்கள்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'In a reverse-sorted array of length 4, every pair is inverted: n(n-1)/2.',
        ta: 'சூத்திரம்: n(n-1)/2, இங்கே n = 4.',
      },
      explanation: {
        en: 'Pass 1 does 3 swaps, Pass 2 does 2 swaps, Pass 3 does 1 swap: 3 + 2 + 1 = 6 swaps.',
        ta: 'முதல் சுற்று 3 + இரண்டாம் சுற்று 2 + மூன்றாம் சுற்று 1 = மொத்தம் 6 இடமாற்றங்கள்.',
      },
    },
  ],

  'selection-sort': [
    {
      id: 'sel-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the core idea of Selection Sort (ascending)?',
        ta: 'தேர்வு வரிசைப்படுத்தலின் (Selection Sort - ஏறுவரிசை) அடிப்படைக் கருத்து என்ன?',
      },
      options: [
        { en: 'Find the minimum element in the unsorted part and swap it to the front of that part', ta: 'வரிசைப்படுத்தப்படாத பகுதியில் மிகச்சிறிய உறுப்பைத் தேர்ந்தெடுத்து அதன் தொடக்கத்துடன் இடமாற்றுவது' },
        { en: 'Swap adjacent elements whenever left > right', ta: 'அருகருகே உள்ள உறுப்புகளை மட்டும் இடமாற்றுவது' },
        { en: 'Split the array randomly into three piles', ta: 'வரிசையைச் சீரற்ற முறையில் மூன்று பகுதிகளாகப் பிரிப்பது' },
        { en: 'Compare only the first and middle elements', ta: 'முதல் மற்றும் நடு உறுப்புகளை மட்டுமே ஒப்பிடுவது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'You "select" the smallest remaining item each round.',
        ta: 'ஒவ்வொரு சுற்றிலும் மிகச்சிறிய மதிப்பைத் "தேர்வு" செய்கிறீர்கள்.',
      },
      explanation: {
        en: 'Selection Sort scans the unsorted suffix for the minimum index and performs one swap to place it at i.',
        ta: 'வரிசைப்படுத்தப்படாத பகுதியில் மிகச்சிறிய எண்ணின் குறியீட்டைக் கண்டறிந்து i-ஆவது இடத்திற்குக் கொண்டு வருகிறது.',
      },
    },
    {
      id: 'sel-q2',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the array [29, 10, 14, 37, 13] after Pass 1 (i = 0) of Selection Sort?',
        ta: '[29, 10, 14, 37, 13] வரிசையில் Selection Sort முதல் சுற்று (i = 0) முடிந்ததும் வரிசை எப்படி இருக்கும்?',
      },
      options: [
        { en: '[10, 29, 14, 37, 13]', ta: '[10, 29, 14, 37, 13]' },
        { en: '[10, 13, 14, 29, 37]', ta: '[10, 13, 14, 29, 37]' },
        { en: '[13, 10, 14, 37, 29]', ta: '[13, 10, 14, 37, 29]' },
        { en: '[10, 14, 29, 37, 13]', ta: '[10, 14, 29, 37, 13]' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'The smallest element in the array is 10 at index 1; swap index 0 and index 1.',
        ta: 'மிகச்சிறிய எண் 10 (குறியீடு 1) என்பது குறியீடு 0-இல் உள்ள 29 உடன் இடமாறும்.',
      },
      explanation: {
        en: 'min_idx is 1 (value 10). Swapping arr[0] (29) and arr[1] (10) produces [10, 29, 14, 37, 13].',
        ta: 'மிகச்சிறிய எண் 10 முதல் இடத்திற்கு வந்து 29 உடன் இடமாறி [10, 29, 14, 37, 13] கிடைக்கும்.',
      },
    },
    {
      id: 'sel-q3',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'At most how many swaps does Selection Sort perform to sort an array of n elements?',
        ta: 'n உறுப்புகள் கொண்ட வரிசையை வரிசைப்படுத்த Selection Sort அதிகபட்சம் எத்தனை இடமாற்றங்கள் (Swaps) செய்யும்?',
      },
      options: [
        { en: 'At most n - 1 swaps — O(n) swaps total', ta: 'அதிகபட்சம் n - 1 இடமாற்றங்கள் — மொத்தம் O(n)' },
        { en: 'n² swaps', ta: 'n² இடமாற்றங்கள்' },
        { en: '0 swaps', ta: '0 இடமாற்றங்கள்' },
        { en: 'n log n swaps', ta: 'n log n இடமாற்றங்கள்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'It performs at most ONE swap per outer loop iteration.',
        ta: 'வெளி சுழற்சியின் ஒவ்வொரு சுற்றுக்கும் அதிகபட்சம் 1 இடமாற்றம் மட்டுமே செய்கிறது.',
      },
      explanation: {
        en: 'Selection Sort minimizes memory writes by doing at most 1 swap per pass (n - 1 total).',
        ta: 'ஒவ்வொரு சுற்றிலும் ஒரே ஒரு முறை மட்டுமே இடமாற்றுவதால் அதிகபட்சம் n - 1 இடமாற்றங்களே நிகழும்.',
      },
    },
    {
      id: 'sel-q4',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'When could Selection Sort be preferred over Bubble Sort?',
        ta: 'Bubble Sort-ஐ விட Selection Sort எப்போது சிறந்ததாக இருக்கும்?',
      },
      options: [
        { en: 'When writing/swapping elements in memory is very expensive (e.g. flash memory writes)', ta: 'நினைவகத்தில் எழுதுவது/இடமாற்றுவது அதிக செலவு மிக்கதாக இருக்கும்போது' },
        { en: 'When the array has 10 million elements and needs O(n log n) speed', ta: 'ஒரு கோடி உறுப்புகளுக்கு O(n log n) வேகம் தேவைப்படும்போது' },
        { en: 'When the array is already sorted and we want O(n) time', ta: 'வரிசை ஏற்கனவே வரிசையாக இருந்து O(n) நேரம் தேவைப்படும்போது' },
        { en: 'When we need guaranteed stability without extra space', ta: 'கூடுதல் இடமின்றி நிலைத்தன்மை (Stability) கட்டாயம் தேவைப்படும்போது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Selection Sort makes far fewer swaps than Bubble Sort.',
        ta: 'Selection Sort மிகக் குறைவான இடமாற்றங்களையே செய்கிறது.',
      },
      explanation: {
        en: 'Because Selection Sort makes at most O(n) swaps, it minimizes expensive write operations.',
        ta: 'குறைவான இடமாற்றங்கள் (O(n)) செய்வதால் நினைவக எழுதுதல் செலவு குறையும்.',
      },
    },
    {
      id: 'sel-q5',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the auxiliary Space Complexity of Selection Sort?',
        ta: 'Selection Sort-இன் கூடுதல் இட சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'It sorts in place using only i, j, and min_idx.',
        ta: 'இடத்திலேயே (in-place) i, j, min_idx ஆகிய மாறிகளை மட்டுமே பயன்படுத்துகிறது.',
      },
      explanation: {
        en: 'Selection Sort is an in-place algorithm using O(1) extra memory.',
        ta: 'புதிய வரிசை ஏதும் உருவாக்காததால் O(1) இட சிக்கல்தன்மை கொண்டது.',
      },
    },
    {
      id: 'sel-q6',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is Selection Sort’s Best-Case time complexity even if the input array is ALREADY sorted?',
        ta: 'உள்ளீட்டு வரிசை ஏற்கனவே வரிசைப்படுத்தப்பட்டிருந்தாலும் Selection Sort-இன் சிறந்த நிலை (Best-Case) நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'Still O(n²) because it always scans the entire remaining unsorted part to verify the minimum', ta: 'இன்னும் O(n²) தான் — ஏனெனில் சிறிய எண்ணை உறுதிசெய்ய மீதமுள்ள அனைத்தையும் சோதிக்கும்' },
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Unlike optimized Bubble Sort or Insertion Sort, Selection Sort has no early-exit mechanism.',
        ta: 'Selection Sort-இல் முன்கூட்டியே நிறுத்தும் வழி இல்லை; எல்லா ஒப்பீடுகளையும் செய்தே தீரும்.',
      },
      explanation: {
        en: 'Selection Sort always performs n(n-1)/2 comparisons regardless of initial order, so Best = Average = Worst = O(n²).',
        ta: 'வரிசை எப்படி இருந்தாலும் n(n-1)/2 ஒப்பீடுகளைச் செய்வதால் சிறந்த நிலையிலும் O(n²) நேரமே ஆகும்.',
      },
    },
    {
      id: 'sel-q7',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What bug exists in this Selection Sort code?',
        ta: 'இந்த Selection Sort நிரலில் உள்ள பிழை என்ன?',
      },
      codeSnippet: `for i in range(n - 1):
    min_idx = i
    for j in range(i + 1, n):
        if arr[j] < arr[min_idx]:
            min_idx = j
            arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
      options: [
        { en: 'Swapping happens INSIDE the inner loop on every update instead of ONCE after the inner loop ends', ta: 'உள் சுழற்சி முடிந்த பிறகு 1 முறை இடமாற்றுவதற்குப் பதிலாக உள் சுழற்சிக்குள்ளேயே இடமாற்றுகிறது' },
        { en: 'j should start at 0 instead of i + 1', ta: 'j என்பது 0-இல் தொடங்க வேண்டும்' },
        { en: 'arr[j] < arr[min_idx] should be arr[j] == arr[min_idx]', ta: 'arr[j] == arr[min_idx] என இருக்க வேண்டும்' },
        { en: 'min_idx should start at 0', ta: 'min_idx என்பது 0-இல் தொடங்க வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Check indentation of the swap line!',
        ta: 'இடமாற்றும் வரியின் இடைவெளியை (indentation) கவனியுங்கள்!',
      },
      explanation: {
        en: 'Swapping inside the inner loop ruins min_idx tracking and causes extra swaps. Dedent the swap outside the j loop.',
        ta: 'இடமாற்றம் உள் சுழற்சிக்கு வெளியே வர வேண்டும்; உள்ளே இருந்தால் தவறான உறுப்புகள் இடமாறும்.',
      },
    },
    {
      id: 'sel-q8',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'How many total comparisons are executed by Selection Sort on an array of 5 elements?',
        ta: '5 உறுப்புகள் கொண்ட வரிசையில் Selection Sort மொத்தம் எத்தனை ஒப்பீடுகள் (Comparisons) செய்யும்?',
      },
      options: [
        { en: '10 comparisons', ta: '10 ஒப்பீடுகள்' },
        { en: '5 comparisons', ta: '5 ஒப்பீடுகள்' },
        { en: '25 comparisons', ta: '25 ஒப்பீடுகள்' },
        { en: '4 comparisons', ta: '4 ஒப்பீடுகள்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: '4 + 3 + 2 + 1 = ?',
        ta: '4 + 3 + 2 + 1 எவ்வளவு?',
      },
      explanation: {
        en: 'n(n - 1) / 2 = 5 × 4 / 2 = 10 comparisons.',
        ta: '5 × 4 / 2 = 10 ஒப்பீடுகள் நடைபெறும்.',
      },
    },
    {
      id: 'sel-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Complete the missing inner comparison condition to sort in ASCENDING order using Selection Sort:',
        ta: 'Selection Sort-இல் ஏறுவரிசையில் வரிசைப்படுத்த விடுபட்ட ஒப்பீட்டு நிபந்தனையை எழுதுக:',
      },
      codeSnippet: `for i in range(n - 1):
    min_idx = i
    for j in range(i + 1, n):
        if ____:
            min_idx = j
    arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
      codePlaceholder: 'arr[j] < arr[min_idx]',
      acceptedCodeAnswers: ['arr[j]<arr[min_idx]', 'arr[min_idx]>arr[j]'],
      options: [
        { en: 'arr[j] < arr[min_idx]', ta: 'arr[j] < arr[min_idx]' },
        { en: 'arr[j] > arr[min_idx]', ta: 'arr[j] > arr[min_idx]' },
        { en: 'arr[j] < arr[i]', ta: 'arr[j] < arr[i]' },
        { en: 'j < min_idx', ta: 'j < min_idx' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Compare the element at j against the current smallest known element at min_idx (NOT arr[i]).',
        ta: 'arr[j]-ஐ தற்போதைய மிகச்சிறிய உறுப்பு arr[min_idx] உடன் ஒப்பிடவும்.',
      },
      explanation: {
        en: 'arr[j] < arr[min_idx] updates min_idx whenever a smaller candidate is found.',
        ta: 'arr[j] < arr[min_idx] எனும்போது புதிய சிறிய எண் கிடைத்துவிட்டதால் min_idx புதுப்பிக்கப்படும்.',
      },
    },
    {
      id: 'sel-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'Why is standard in-place Selection Sort considered UNSTABLE?',
        ta: 'வழக்கமான இடத்திலேயே இயங்கும் Selection Sort ஏன் நிலையற்ற (Unstable) வழிமுறை எனப்படுகிறது?',
      },
      options: [
        { en: 'Long-distance swapping can jump an earlier equal element past a later equal element', ta: 'தொலைதூர இடமாற்றத்தால் முந்தைய சம மதிப்பு, பிந்தைய சம மதிப்பைத் தாண்டிச் செல்ல நேரிடலாம்' },
        { en: 'It uses random numbers to pick pivots', ta: 'சீரற்ற எண்களைப் பயன்படுத்துகிறது' },
        { en: 'It fails on negative integers', ta: 'எதிர்மறை எண்களில் தோல்வியடைகிறது' },
        { en: 'It requires O(n) auxiliary space', ta: 'O(n) கூடுதல் இடம் தேவைப்படுகிறது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Trace [4a, 4b, 2]: in Pass 1, 4a swaps with 2, landing AFTER 4b -> [2, 4b, 4a].',
        ta: '[4a, 4b, 2] வரிசையில் 4a-வும் 2-வும் இடமாறினால் [2, 4b, 4a] என 4a பின்னால் போய்விடும்!',
      },
      explanation: {
        en: 'Because Selection Sort swaps non-adjacent elements across the array, relative order of equal keys can flip (e.g., [4a, 4b, 2] -> [2, 4b, 4a]).',
        ta: 'தொலைவில் உள்ள உறுப்புகளை இடமாற்றுவதால் சம மதிப்புகளின் அசல் வரிசை மாற வாய்ப்புள்ளது.',
      },
    },
  ],

  'insertion-sort': [
    {
      id: 'ins-q1',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which everyday activity directly matches how Insertion Sort works?',
        ta: 'செருகல் வரிசைப்படுத்தலின் (Insertion Sort) செயல்பாட்டுடன் நேரடியாகப் பொருந்தும் அன்றாடச் செயல் எது?',
      },
      options: [
        { en: 'Sorting playing cards in your hand one card at a time into the right spot', ta: 'கையில் உள்ள சீட்டுகளை ஒவ்வொன்றாகச் சரியான இடத்தில் செருகி அடுக்குவது' },
        { en: 'Flipping a coin to decide order', ta: 'நாணயம் சுண்டி வரிசைப்படுத்துவது' },
        { en: 'Scanning every name in a phonebook from Z to A', ta: 'தொலைபேசிப் புத்தகத்தை Z முதல் A வரை பார்ப்பது' },
        { en: 'Pushing plates onto a stack without looking', ta: 'பார்க்காமல் தட்டுகளை அடுக்குவது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'You keep the cards on the left sorted and slide each new card left until it fits.',
        ta: 'இடப்புறம் உள்ள சீட்டுகள் வரிசையாக இருக்கும்; புதிய சீட்டை அதன் இடத்தில் செருகுவோம்.',
      },
      explanation: {
        en: 'Insertion Sort grows a sorted left prefix one element at a time by shifting larger items right and inserting the key.',
        ta: 'இடதுபுறம் வரிசைப்படுத்தப்பட்ட பகுதியில் ஒவ்வொரு புதிய உறுப்பையும் சரியான இடத்தில் செருகுகிறது.',
      },
    },
    {
      id: 'ins-q2',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'At which index does the outer loop of Insertion Sort typically start?',
        ta: 'Insertion Sort-இன் வெளி சுழற்சி பொதுவாக எந்தக் குறியீட்டில் (index) தொடங்குகிறது?',
      },
      options: [
        { en: 'Index 1 (since a 1-element prefix at index 0 is trivially sorted)', ta: 'குறியீடு 1 (index 0-இல் உள்ள ஒற்றை உறுப்பு ஏற்கனவே வரிசையாக இருப்பதால்)' },
        { en: 'Index 0', ta: 'குறியீடு 0' },
        { en: 'Index n - 1', ta: 'குறியீடு n - 1' },
        { en: 'Index n // 2', ta: 'குறியீடு n // 2' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'A single element by itself is already sorted.',
        ta: 'ஒரே ஒரு உறுப்பு தனியாக இருந்தால் அது ஏற்கனவே வரிசையில் உள்ளது.',
      },
      explanation: {
        en: 'Element 0 starts as the sorted subarray of size 1, so Insertion Sort begins picking keys from index 1.',
        ta: 'முதல் உறுப்பு (index 0) ஏற்கனவே வரிசையில் உள்ளதாகக் கொண்டு index 1 முதல் செருகத் தொடங்கும்.',
      },
    },
    {
      id: 'ins-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Given arr = [8, 3, 5, 2], what is arr after inserting key = 5 (at i = 2)?',
        ta: 'arr = [8, 3, 5, 2] வரிசையில் i = 1 முடிந்து [3, 8, 5, 2] ஆன பிறகு, key = 5 (i = 2) செருகப்பட்டால் வரிசை என்னவாகும்?',
      },
      options: [
        { en: '[3, 5, 8, 2]', ta: '[3, 5, 8, 2]' },
        { en: '[2, 3, 5, 8]', ta: '[2, 3, 5, 8]' },
        { en: '[3, 8, 5, 2]', ta: '[3, 8, 5, 2]' },
        { en: '[5, 3, 8, 2]', ta: '[5, 3, 8, 2]' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: '8 shifts right to index 2, and 5 lands between 3 and 8.',
        ta: '8 வலப்புறம் நகர்ந்து 5 என்பது 3-க்கும் 8-க்கும் இடையில் அமரும்.',
      },
      explanation: {
        en: 'After i=1 gives [3, 8, 5, 2], inserting 5 shifts 8 right and places 5 at index 1 -> [3, 5, 8, 2].',
        ta: '8 வலப்புறம் நகர்த்தப்பட்டு 5 அதன் இடத்தில் செருகப்படுவதால் [3, 5, 8, 2] கிடைக்கும்.',
      },
    },
    {
      id: 'ins-q4',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the Best-Case time complexity of Insertion Sort (when the array is already sorted)?',
        ta: 'வரிசை ஏற்கனவே வரிசைப்படுத்தப்பட்டிருக்கும்போது Insertion Sort-இன் சிறந்த நிலை நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(log n)', ta: 'O(log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Each element compares once with its left neighbor and never shifts!',
        ta: 'ஒவ்வொரு உறுப்பும் இடது பக்கத்து எண்ணுடன் ஒரே ஒரு முறை ஒப்பிட்டு நகராமல் நின்றுவிடும்.',
      },
      explanation: {
        en: 'On an already-sorted array, the inner while condition fails immediately at every i, doing only n - 1 comparisons -> O(n).',
        ta: 'ஏற்கனவே வரிசையில் இருந்தால் உள் சுழற்சி இயங்காது; n - 1 ஒப்பீடுகளுடன் O(n) நேரத்தில் முடியும்.',
      },
    },
    {
      id: 'ins-q5',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the Worst-Case time complexity of Insertion Sort?',
        ta: 'Insertion Sort-இன் மோசமான நிலை (Worst-Case) நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n log n)', ta: 'O(n log n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about a reverse-sorted array where every new key shifts all the way to index 0.',
        ta: 'தலைகீழ் வரிசையில் ஒவ்வொரு புதிய உறுப்பும் 0 வரை நகர வேண்டும்.',
      },
      explanation: {
        en: 'When reverse sorted, each element shifts across the entire sorted prefix: 1 + 2 + ... + (n-1) = O(n²).',
        ta: 'தலைகீழ் வரிசையில் ஒவ்வொரு உறுப்பும் முழு இடது பகுதியையும் நகர்த்துவதால் O(n²) நேரம் எடுக்கும்.',
      },
    },
    {
      id: 'ins-q6',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Find the bug in this Insertion Sort implementation:',
        ta: 'இந்த Insertion Sort நிரலில் உள்ள பிழையைக் கண்டறிக:',
      },
      codeSnippet: `for i in range(1, len(arr)):
    key = arr[i]
    j = i - 1
    while j >= 0 and arr[j] > key:
        arr[j + 1] = arr[j]
        j -= 1
    arr[j] = key`,
      options: [
        { en: 'The final placement should be arr[j + 1] = key, not arr[j] = key', ta: 'இறுதியில் key-ஐ arr[j]-இல் அல்லாமல் arr[j + 1]-இல் வைக்க வேண்டும்' },
        { en: 'j should be initialized to i + 1', ta: 'j என்பது i + 1 எனத் தொடங்க வேண்டும்' },
        { en: 'while condition should be j > 1', ta: 'while நிபந்தனை j > 1 என இருக்க வேண்டும்' },
        { en: 'key should be arr[0]', ta: 'key என்பது arr[0] ஆக இருக்க வேண்டும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'What happens if j decrements to -1? arr[-1] in Python writes to the END of the array!',
        ta: 'j மதிப்பு -1 ஆகும்போது arr[-1] என்பது வரிசையின் கடைசி இடமாக மாறிவிடும்!',
      },
      explanation: {
        en: 'After the while loop decrements j past the insertion point, the open slot is at j + 1, not j.',
        ta: 'சுழற்சி முடிந்ததும் சரியான காலி இடம் j + 1 ஆகும்; arr[j] எழுதினால் தவறான இடத்தில் சேமிக்கப்படும்.',
      },
    },
    {
      id: 'ins-q7',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why do hybrid production algorithms like Timsort (used in Python and Java) switch to Insertion Sort for small subarrays?',
        ta: 'Python மற்றும் Java பயன்படுத்தும் Timsort போன்ற நவீன வழிமுறைகள் ஏன் சிறிய துணை வரிசைகளுக்கு Insertion Sort-ஐப் பயன்படுத்துகின்றன?',
      },
      options: [
        { en: 'Insertion Sort has very low overhead, is cache-friendly, and runs in O(n) on nearly sorted data', ta: 'குறைந்த கூடுதல் செலவு, Cache-க்கு உகந்தது மற்றும் கிட்டத்தட்ட வரிசையான தரவில் O(n) வேகத்தில் இயங்குவதால்' },
        { en: 'Because Merge Sort cannot sort fewer than 100 elements', ta: 'Merge Sort 100-க்குக் குறைவான உறுப்புகளை வரிசைப்படுத்தாது என்பதால்' },
        { en: 'Because Insertion Sort works in O(1) for any n', ta: 'Insertion Sort எந்த n-க்கும் O(1) நேரத்தில் இயங்கும் என்பதால்' },
        { en: 'Because it needs O(n²) extra memory', ta: 'அதற்கு O(n²) கூடுதல் நினைவகம் தேவை என்பதால்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about small slices (size 16–32) and nearly-sorted runs.',
        ta: 'சிறிய அளவுகளில் (16–32) குறைந்த சுமை மற்றும் கிட்டத்தட்ட வரிசையான தரவில் மிக வேகம்.',
      },
      explanation: {
        en: 'For small n (typically <= 32) and nearly sorted runs, Insertion Sort beats recursive algorithms due to minimal overhead and sequential cache access.',
        ta: 'சிறிய துணை வரிசைகளிலும் பாதி வரிசையான தரவிலும் Insertion Sort மிகக் குறைந்த நேரத்தில் இயங்கும்.',
      },
    },
    {
      id: 'ins-q8',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Is Insertion Sort stable and in-place?',
        ta: 'Insertion Sort நிலையானதா (Stable) மற்றும் இடத்திலேயே இயங்கக்கூடியதா (In-place)?',
      },
      options: [
        { en: 'Yes, it is both stable (when using >) and in-place with O(1) extra space', ta: 'ஆம், இது நிலையானது (> பயன்படுத்தும்போது) மற்றும் O(1) இடத்தில் இயங்கக்கூடியது' },
        { en: 'Neither stable nor in-place', ta: 'இரண்டுமே இல்லை' },
        { en: 'Stable, but requires O(n) extra space', ta: 'நிலையானது, ஆனால் O(n) கூடுதல் இடம் தேவை' },
        { en: 'In-place, but unstable', ta: 'இடத்திலேயே இயங்கும், ஆனால் நிலையற்றது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Equal values stop shifting when arr[j] == key under arr[j] > key.',
        ta: 'arr[j] > key நிபந்தனையில் சம மதிப்புகள் ஒன்றை ஒன்று தாண்டாது.',
      },
      explanation: {
        en: 'It shifts only elements strictly greater than key (preserving equal-key order) and sorts inside the original array with O(1) space.',
        ta: 'சம மதிப்புகளைத் தாண்டாததால் நிலையானது; கூடுதல் வரிசை இல்லாததால் O(1) இடத்தில் இயங்குகிறது.',
      },
    },
    {
      id: 'ins-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Complete the missing while-loop condition in Insertion Sort:',
        ta: 'Insertion Sort-இன் விடுபட்ட while சுழற்சி நிபந்தனையை எழுதுக:',
      },
      codeSnippet: `for i in range(1, len(arr)):
    key = arr[i]
    j = i - 1
    while ____:
        arr[j + 1] = arr[j]
        j -= 1
    arr[j + 1] = key`,
      codePlaceholder: 'j >= 0 and arr[j] > key',
      acceptedCodeAnswers: [
        'j>=0andarr[j]>key',
        'arr[j]>keyandj>=0',
      ],
      options: [
        { en: 'j >= 0 and arr[j] > key', ta: 'j >= 0 and arr[j] > key' },
        { en: 'j > 0 and arr[j] < key', ta: 'j > 0 and arr[j] < key' },
        { en: 'j >= 0 or arr[j] > key', ta: 'j >= 0 or arr[j] > key' },
        { en: 'j <= n and arr[j] == key', ta: 'j <= n and arr[j] == key' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Check bounds first (j >= 0) AND whether arr[j] is strictly greater than key.',
        ta: 'முதலில் j >= 0 என வரம்பைச் சரிபார்த்து, arr[j] > key எனச் சோதிக்க வேண்டும்.',
      },
      explanation: {
        en: 'j >= 0 prevents negative-index wraparound in Python, and arr[j] > key shifts elements larger than key rightward.',
        ta: 'j >= 0 என்பது வரம்புக்குள்ளும், arr[j] > key என்பது பெரிய எண்களை வலப்புறம் நகர்த்தவும் உதவுகிறது.',
      },
    },
    {
      id: 'ins-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'How does the total number of shifts in Insertion Sort relate to "inversions" in the input array?',
        ta: 'Insertion Sort செய்யும் மொத்த நகர்வுகளின் (Shifts) எண்ணிக்கை வரிசையில் உள்ள "தலைகீழ் இணைகளுடன்" (Inversions) எவ்வாறு தொடர்புடையது?',
      },
      options: [
        { en: 'Total shifts equals the exact number of inversions (pairs where i < j and arr[i] > arr[j])', ta: 'மொத்த நகர்வுகள் சரியாக வரிசையில் உள்ள தலைகீழ் இணைகளின் எண்ணிக்கைக்குச் சமம்' },
        { en: 'Total shifts is always double the array length', ta: 'மொத்த நகர்வுகள் எப்போதும் வரிசை நீளத்தின் இருமடங்கு' },
        { en: 'Total shifts is unrelated to inversions', ta: 'எந்தத் தொடர்பும் இல்லை' },
        { en: 'Total shifts equals log₂(n)', ta: 'மொத்த நகர்வுகள் log₂(n) ஆகும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Every time an element moves left past a larger element, one inversion is resolved.',
        ta: 'ஒவ்வொரு நகர்வும் ஒரு தவறான ஜோடியைச் சரிசெய்கிறது.',
      },
      explanation: {
        en: 'Each shift resolves exactly one inverted pair. Thus, if an array has k inversions (nearly sorted), Insertion Sort runs in O(n + k) time!',
        ta: 'ஒவ்வொரு நகர்வும் ஒரு தலைகீழ் ஜோடியைச் சரிசெய்வதால் k தலைகீழ் இணைகள் இருந்தால் O(n + k) நேரத்தில் முடியும்.',
      },
    },
  ],

  'basic-time-complexity': [
    {
      id: 'time-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does Big-O notation primarily measure?',
        ta: 'Big-O குறியீடு முதன்மையாக எதை அளவிடுகிறது?',
      },
      options: [
        { en: 'How an algorithm’s operations grow as input size n gets very large (upper bound)', ta: 'உள்ளீடு n பெரிதாகும்போது வழிமுறையின் செயல்பாடுகள் எவ்வாறு வளர்கின்றன (மேல் வரம்பு)' },
        { en: 'Exact execution time in milliseconds on a specific laptop', ta: 'ஒரு குறிப்பிட்ட கணினியில் ஆகும் துல்லியமான மில்லிசெகண்ட் நேரம்' },
        { en: 'The number of lines of comments in code', ta: 'நிரலில் உள்ள விளக்க வரிகளின் எண்ணிக்கை' },
        { en: 'The internet speed required to download a library', ta: 'நூலகத்தைப் பதிவிறக்கத் தேவையான இணைய வேகம்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Big-O ignores hardware differences and looks at growth rate vs n.',
        ta: 'வன்பொருளைப் பொருட்படுத்தாமல் உள்ளீடு n-ஐப் பொறுத்த வளர்ச்சி விகிதத்தைப் பார்க்கிறது.',
      },
      explanation: {
        en: 'Big-O expresses asymptotic growth rate with respect to input size n, independent of CPU speed.',
        ta: 'CPU வேகத்தைச் சாராமல், உள்ளீடு n அதிகரிக்கும்போது நேரம் எவ்வாறு வளர்கிறது என்பதை Big-O காட்டுகிறது.',
      },
    },
    {
      id: 'time-q2',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Which growth order goes strictly from FASTEST to SLOWEST for large n?',
        ta: 'பெரிய n மதிப்புக்கு மிக வேகமானதிலிருந்து மிக மெதுவானது வரையிலான சரியான வரிசை எது?',
      },
      options: [
        { en: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²)', ta: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²)' },
        { en: 'O(n²) < O(n) < O(log n) < O(1)', ta: 'O(n²) < O(n) < O(log n) < O(1)' },
        { en: 'O(n) < O(1) < O(n²) < O(log n)', ta: 'O(n) < O(1) < O(n²) < O(log n)' },
        { en: 'O(log n) < O(1) < O(n log n) < O(n)', ta: 'O(log n) < O(1) < O(n log n) < O(n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Constant (1) is fastest; nested quadratic (n²) is slowest here.',
        ta: 'நிலையான O(1) மிக வேகமானது; இருமடி O(n²) இதில் மிக மெதுவானது.',
      },
      explanation: {
        en: 'As n grows, O(1) stays flat, O(log n) barely grows, O(n) grows linearly, and O(n²) explodes quadratically.',
        ta: 'n அதிகரிக்கும்போது O(1) மாறாது; O(log n) மிக மெதுவாகவும், O(n²) மிக வேகமாகவும் வளரும்.',
      },
    },
    {
      id: 'time-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity of this Python function?',
        ta: 'இந்த பைதான் செயல்பாட்டின் நேர சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `def get_middle(arr):
    mid = len(arr) // 2
    return arr[mid]`,
      options: [
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Are there any loops or recursion here?',
        ta: 'இதில் ஏதேனும் சுழற்சி (Loop) உள்ளதா?',
      },
      explanation: {
        en: 'Computing len(arr)//2 and indexing arr[mid] each take constant time regardless of array size -> O(1).',
        ta: 'சுழற்சி இல்லாமல் நேரடியாக நடு உறுப்பை எடுப்பதால் இது O(1) நேரத்தில் முடியும்.',
      },
    },
    {
      id: 'time-q4',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity of this nested loop?',
        ta: 'இந்த உள்ளமைக்கப்பட்ட (Nested) சுழற்சியின் நேர சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `for i in range(n):
    for j in range(n):
        print(i, j)`,
      options: [
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(2n)', ta: 'O(2n)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'For each of the n outer iterations, the inner loop runs n times.',
        ta: 'வெளி சுழற்சியின் ஒவ்வொரு n சுற்றிலும் உள் சுழற்சி n முறை ஓடுகிறது.',
      },
      explanation: {
        en: 'n × n = n² print operations, which is O(n²).',
        ta: 'மொத்த செயல்பாடுகள் n × n = n² என்பதால் நேர சிக்கல்தன்மை O(n²).',
      },
    },
    {
      id: 'time-q5',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Suppose an algorithm has 3n² + 50n + 200 operations. How is it simplified in Big-O?',
        ta: 'ஒரு வழிமுறைக்கு 3n² + 50n + 200 செயல்பாடுகள் தேவைப்பட்டால், Big-O-வில் அது எவ்வாறு சுருக்கப்படும்?',
      },
      options: [
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(3n²)', ta: 'O(3n²)' },
        { en: 'O(n² + n)', ta: 'O(n² + n)' },
        { en: 'O(200)', ta: 'O(200)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Drop constant multipliers (3, 50, 200) and keep only the dominant highest-order term.',
        ta: 'மாறிலி எண்களை நீக்கி, மிக வேகமாக வளரும் பெரிய அடுக்கை மட்டும் வைத்துக் கொள்ளுங்கள்.',
      },
      explanation: {
        en: 'Big-O drops constants and lower-order terms because n² dominates 50n + 200 as n grows large.',
        ta: 'n பெரிதாகும்போது n² மற்ற பகுதிகளை விட மிகப் பெரியதாகும்; மாறிலிகள் நீக்கப்பட்டு O(n²) எனப்படும்.',
      },
    },
    {
      id: 'time-q6',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity of this loop where i doubles each step?',
        ta: 'ஒவ்வொரு படியிலும் i இரட்டிப்பாகும் இந்த சுழற்சியின் நேர சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `i = 1
while i < n:
    print(i)
    i *= 2`,
      options: [
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(1)', ta: 'O(1)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'i takes values 1, 2, 4, 8, 16, ..., 2ᵏ < n.',
        ta: 'i மதிப்புகள் 1, 2, 4, 8, ... என 2-இன் அடுக்காகப் போகின்றன.',
      },
      explanation: {
        en: 'Doubling i each step reaches n in k steps where 2ᵏ ≈ n, so k ≈ log₂(n) -> O(log n).',
        ta: 'ஒவ்வொரு படியிலும் மதிப்பு இரட்டிப்பாவதால் 2ᵏ = n என்ற நிலையில் log₂(n) படிகளே எடுக்கும்.',
      },
    },
    {
      id: 'time-q7',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity of two SEPARATE sequential loops (not nested)?',
        ta: 'ஒன்றன்பின் ஒன்றாக (Nested இல்லாமல்) வரும் இரண்டு தனித்தனி சுழற்சிகளின் நேர சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `for i in range(n):
    sum_a += arr[i]
for j in range(n):
    sum_b += arr[j]`,
      options: [
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(1)', ta: 'O(1)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Sequential loops ADD: n + n = 2n. What happens to the constant 2 in Big-O?',
        ta: 'தனித்தனி சுழற்சிகள் கூட்டப்படும்: n + n = 2n.',
      },
      explanation: {
        en: 'n + n = 2n operations; dropping the constant 2 leaves O(n), not O(n²).',
        ta: 'n + n = 2n செயல்பாடுகள்; மாறிலி 2-ஐ நீக்கினால் O(n) கிடைக்கும்.',
      },
    },
    {
      id: 'time-q8',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'A student claimed this loop runs in O(n) because there is only one loop. What is the actual complexity and why?',
        ta: 'ஒரு மாணவர் இந்த சுழற்சி O(n) என்கிறார். இதன் உண்மையான சிக்கல்தன்மை என்ன, ஏன்?',
      },
      codeSnippet: `for i in range(n):
    if i in my_list:  # my_list has length n
        count += 1`,
      options: [
        { en: 'O(n²) because `i in my_list` performs an O(n) linear scan on each iteration', ta: 'O(n²) — ஏனெனில் `i in my_list` ஒவ்வொரு சுற்றிலும் O(n) தேடல் செய்கிறது' },
        { en: 'O(1) because `in` is a single keyword', ta: 'O(1) — `in` என்பது ஒரு சொல் மட்டுமே என்பதால்' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n) is completely correct', ta: 'O(n) என்பது முற்றிலும் சரி' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Hidden work inside a built-in operator still counts!',
        ta: 'உள்ளமைந்த `in` செயலியின் உள்ளே நடக்கும் வேலையையும் கணக்கிட வேண்டும்!',
      },
      explanation: {
        en: 'Checking membership in a Python list takes O(n) linear search; doing it n times makes the loop O(n²). Using a set makes it O(n).',
        ta: 'பட்டியலில் `in` தேடல் O(n) நேரம் எடுக்கும்; n முறை செய்வதால் O(n²) ஆகிவிடும்.',
      },
    },
    {
      id: 'time-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'In Big-O notation, what is the simplified time complexity of: for i in range(n): for j in range(i): count += 1? Write as O(...).',
        ta: 'for i in range(n): for j in range(i): count += 1 என்ற முக்கோண சுழற்சியின் Big-O நேர சிக்கல்தன்மையை O(...) வடிவில் எழுதுக:',
      },
      codeSnippet: `count = 0
for i in range(n):
    for j in range(i):
        count += 1`,
      codePlaceholder: 'O(n^2)',
      acceptedCodeAnswers: ['o(n^2)', 'o(n²)', 'o(n*n)', 'o(n**2)'],
      options: [
        { en: 'O(n^2)', ta: 'O(n^2)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n log n)', ta: 'O(n log n)' },
        { en: 'O(log n)', ta: 'O(log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Total steps = 0 + 1 + 2 + ... + (n - 1) = n(n - 1)/2.',
        ta: '0 + 1 + 2 + ... + (n - 1) = n(n - 1)/2.',
      },
      explanation: {
        en: 'n(n - 1)/2 = (n² - n)/2, whose dominant term is n², giving O(n²).',
        ta: 'n(n - 1)/2 என்பதில் பெரிய அடுக்கு n² என்பதால் இது O(n²) ஆகும்.',
      },
    },
    {
      id: 'time-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'What is the time complexity of: for i in range(n): for j in range(m): print(i, j) when n and m are independent inputs?',
        ta: 'n மற்றும் m ஆகியவை தனித்தனி உள்ளீடுகள் எனில்: for i in range(n): for j in range(m): print(i, j) என்பதன் நேர சிக்கல்தன்மை என்ன?',
      },
      options: [
        { en: 'O(n * m)', ta: 'O(n * m)' },
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(n + m)', ta: 'O(n + m)' },
        { en: 'O(m²)', ta: 'O(m²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'n and m might be completely different sizes (e.g., n = 100000, m = 3).',
        ta: 'n மற்றும் m வெவ்வேறு மதிப்புகளாக இருக்கலாம்.',
      },
      explanation: {
        en: 'Never assume two independent dimensions are equal; the outer loop runs n times and inner m times -> O(n * m).',
        ta: 'இரண்டு தனித்தனி அளவுகள் என்பதால் மொத்தப் படிகள் n × m -> O(n * m) ஆகும்.',
      },
    },
  ],

  'basic-space-complexity': [
    {
      id: 'spc-q1',
      type: 'mcq',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is "Auxiliary Space" in algorithm analysis?',
        ta: 'வழிமுறைப் பகுப்பாய்வில் "கூடுதல் இடம்" (Auxiliary Space) என்றால் என்ன?',
      },
      options: [
        { en: 'Extra temporary memory used by the algorithm excluding the input itself', ta: 'உள்ளீட்டுத் தரவைத் தவிர்த்து, வழிமுறை இயங்கப் பயன்படுத்தும் கூடுதல் தற்காலிக நினைவகம்' },
        { en: 'The hard disk storage size of the video tutorial', ta: 'வீடியோ பாடத்தின் வன்தட்டு அளவு' },
        { en: 'Only the memory used by the input array', ta: 'உள்ளீட்டு வரிசை எடுக்கும் நினைவகம் மட்டுமே' },
        { en: 'The monitor screen resolution', ta: 'திரையின் தெளிவுத்திறன் (Resolution)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Total Space = Input Space + Auxiliary Space.',
        ta: 'மொத்த இடம் = உள்ளீட்டு இடம் + கூடுதல் இடம்.',
      },
      explanation: {
        en: 'Auxiliary space measures the temporary memory allocated by the algorithm (variables, helper arrays, call stack) beyond the input.',
        ta: 'உள்ளீட்டைத் தவிர்த்து நிரல் உருவாக்கும் தற்காலிக மாறிகள், துணை வரிசைகள் மற்றும் Stack இடமே Auxiliary Space ஆகும்.',
      },
    },
    {
      id: 'spc-q2',
      type: 'concept',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What does an "In-Place" algorithm mean?',
        ta: '"In-Place" வழிமுறை என்றால் என்ன?',
      },
      options: [
        { en: 'It modifies or processes data using O(1) (constant) extra space', ta: 'O(1) நிலையான கூடுதல் நினைவகத்தை மட்டுமே பயன்படுத்தித் தரவைச் செயல்படுத்தும்' },
        { en: 'It copies the entire array into 10 new arrays', ta: 'முழு வரிசையையும் 10 புதிய வரிசைகளில் நகலெடுக்கும்' },
        { en: 'It must be stored in cloud storage', ta: 'கிளவுட் சேமிப்பகத்தில் இருக்க வேண்டும்' },
        { en: 'It never uses any variables', ta: 'எந்த மாறியையும் பயன்படுத்தாது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Bubble Sort, Selection Sort, and Insertion Sort are all in-place.',
        ta: 'Bubble Sort, Selection Sort ஆகியவை புதிய வரிசை உருவாக்காமல் உள்ளேயே வரிசைப்படுத்தும்.',
      },
      explanation: {
        en: 'In-place algorithms operate directly on the input structure using a fixed, constant O(1) amount of extra memory.',
        ta: 'புதிய பெரிய வரிசைகளை உருவாக்காமல் O(1) கூடுதல் இடத்தில் இயங்கும் வழிமுறைகள் In-place எனப்படும்.',
      },
    },
    {
      id: 'spc-q3',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the auxiliary space complexity of this sum function?',
        ta: 'இந்த கூட்டுத்தொகைச் செயல்பாட்டின் கூடுதல் இட சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `def array_sum(arr):
    total = 0
    for x in arr:
        total += x
    return total`,
      options: [
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(log n)', ta: 'O(log n)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Only total and loop variable x are created.',
        ta: 'total மற்றும் x என்ற இரு எளிய மாறிகள் மட்டுமே உள்ளன.',
      },
      explanation: {
        en: 'Whether arr has 5 items or 5 million items, only total and x are allocated -> O(1) auxiliary space.',
        ta: 'வரிசை எவ்வளவு பெரிதாக இருந்தாலும் total மற்றும் x மட்டுமே தேவைப்படுவதால் O(1).',
      },
    },
    {
      id: 'spc-q4',
      type: 'predict-output',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'What is the auxiliary space complexity of creating a doubled copy of an array of size n?',
        ta: 'அளவு n கொண்ட வரிசையின் இரட்டிப்பு நகலைப் புதிதாக உருவாக்கும் இதன் கூடுதல் இட சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `def make_double(arr):
    result = []
    for x in arr:
        result.append(x * 2)
    return result`,
      options: [
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(1)', ta: 'O(1)' },
        { en: 'O(log n)', ta: 'O(log n)' },
        { en: 'O(n²)', ta: 'O(n²)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'result grows to hold n elements.',
        ta: 'புதிய result வரிசை n உறுப்புகளைச் சேமிக்கும் அளவுக்கு வளர்கிறது.',
      },
      explanation: {
        en: 'result allocates n new elements proportional to input size n, taking O(n) auxiliary space.',
        ta: 'உள்ளீடு n-க்கு ஏற்ப n புதிய இடங்களை result வரிசை எடுப்பதால் O(n) இட சிக்கல்தன்மை.',
      },
    },
    {
      id: 'spc-q5',
      type: 'real-world',
      difficulty: 'easy',
      answerMode: 'mcq',
      question: {
        en: 'Where does Space Complexity matter MOST in real engineering?',
        ta: 'உண்மையான பொறியியலில் இட சிக்கல்தன்மை (Space Complexity) எங்கே மிகவும் முக்கியமானது?',
      },
      options: [
        { en: 'Embedded devices, microcontrollers, mobile apps, and huge server workloads with limited RAM', ta: 'குறைந்த RAM கொண்ட நுண்கட்டுப்படுத்திகள், மொபைல் செயலிகள் மற்றும் பெரிய சர்வர்கள்' },
        { en: 'Changing font size in a CSS file', ta: 'CSS கோப்பில் எழுத்து அளவை மாற்ற' },
        { en: 'Choosing variable names like a vs b', ta: 'மாறிகளுக்கு a அல்லது b எனப் பெயர் வைக்க' },
        { en: 'Writing single-line comments', ta: 'ஒற்றை வரி விளக்கக் குறிப்புகள் எழுத' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think of devices with tight RAM limits or cloud bills charged by gigabytes of memory.',
        ta: 'குறைந்த RAM உள்ள சாதனங்களிலும் பெரிய தரவு சர்வர்களிலும் நினைவகம் விலைமதிப்பற்றது.',
      },
      explanation: {
        en: 'Excessive memory allocation triggers Out-Of-Memory crashes on embedded/mobile devices and increases cloud RAM costs.',
        ta: 'அதிக நினைவகம் பயன்படுத்தினால் சிறிய சாதனங்கள் செயலிழக்கலாம் மற்றும் சர்வர் செலவு அதிகரிக்கும்.',
      },
    },
    {
      id: 'spc-q6',
      type: 'concept',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why can recursive functions consume more space than iterative loops for the exact same task?',
        ta: 'ஒரே செயலுக்குச் சுழற்சியை (Loop) விட மறுநிகழ்வுச் செயல்பாடுகள் (Recursion) ஏன் அதிக நினைவகத்தை எடுக்கலாம்?',
      },
      options: [
        { en: 'Each active recursive call adds a stack frame to the Call Stack until the base case returns', ta: 'ஒவ்வொரு மறுநிகழ்வு அழைப்பும் Call Stack-இல் ஒரு புதிய சட்டத்தைச் (Frame) சேர்ப்பதால்' },
        { en: 'Recursion duplicates the CPU core', ta: 'மறுநிகழ்வு CPU-வை இரட்டிப்பாக்கும்' },
        { en: 'Loops do not use RAM at all', ta: 'சுழற்சிகள் RAM-ஐப் பயன்படுத்துவதே இல்லை' },
        { en: 'Recursion converts integers into strings', ta: 'மறுநிகழ்வு எண்களைச் சரங்களாக மாற்றும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Every unfinished function call must remember its local variables and return address on the stack.',
        ta: 'முடியாத ஒவ்வொரு செயல்பாட்டு அழைப்பும் Call Stack-இல் சேமிக்கப்பட வேண்டும்.',
      },
      explanation: {
        en: 'A recursion depth of d holds d stack frames simultaneously in memory -> O(d) call-stack space.',
        ta: 'ஆழம் d வரை செல்லும் மறுநிகழ்வு ஒரே நேரத்தில் d Call Stack சட்டங்களை வைத்திருப்பதால் O(d) இடம் எடுக்கும்.',
      },
    },
    {
      id: 'spc-q7',
      type: 'predict-output',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'What is the space complexity of allocating an n × n 2D grid (matrix) of integers?',
        ta: 'n × n அளவு கொண்ட 2D அணி (Matrix) உருவாக்குவதன் இட சிக்கல்தன்மை என்ன?',
      },
      codeSnippet: `grid = [[0] * n for _ in range(n)]`,
      options: [
        { en: 'O(n²)', ta: 'O(n²)' },
        { en: 'O(n)', ta: 'O(n)' },
        { en: 'O(2n)', ta: 'O(2n)' },
        { en: 'O(1)', ta: 'O(1)' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'There are n rows and each row stores n zeros.',
        ta: 'n வரிசைகளில் ஒவ்வொன்றிலும் n மதிப்புகள் உள்ளன.',
      },
      explanation: {
        en: 'n rows × n columns = n² total cells stored in memory -> O(n²) space.',
        ta: 'மொத்தப் பெட்டிகள் n × n = n² என்பதால் O(n²) இட சிக்கல்தன்மை ஆகும்.',
      },
    },
    {
      id: 'spc-q8',
      type: 'find-error',
      difficulty: 'medium',
      answerMode: 'mcq',
      question: {
        en: 'Why will calling countdown(100000) raise a RecursionError (Stack Overflow) while a while-loop works?',
        ta: 'countdown(100000) அழைக்கும்போது ஏன் Stack Overflow பிழை ஏற்படுகிறது, ஆனால் while சுழற்சி எளிதாக இயங்குகிறது?',
      },
      codeSnippet: `def countdown(n):
    if n == 0:
        return
    countdown(n - 1)`,
      options: [
        { en: 'countdown(n) uses O(n) call-stack frames, exceeding the call stack limit; a loop uses O(1) space', ta: 'countdown(n) என்பது O(n) Call Stack இடத்தை எடுத்து வரம்பை மீறுகிறது; சுழற்சி O(1) இடம் மட்டுமே எடுக்கும்' },
        { en: 'Python cannot subtract 1 inside a function', ta: 'செயல்பாட்டுக்குள் 1-ஐக் கழிக்க முடியாது' },
        { en: 'n == 0 is never reached for 100000', ta: '100000-க்கு n == 0 எப்போதும் வராது' },
        { en: 'A while-loop uses O(n²) space', ta: 'while சுழற்சி O(n²) இடம் எடுக்கும்' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: '100,000 nested stack frames vs 1 frame with 1 variable.',
        ta: '1,00,000 Call Stack சட்டங்கள் vs ஒரே ஒரு மாறி கொண்ட சுழற்சி.',
      },
      explanation: {
        en: 'Recursive countdown builds 100,000 stacked frames (O(n) space) exceeding the stack limit, whereas a loop reuses 1 variable in O(1) space.',
        ta: 'மறுநிகழ்வு ஒரு லட்சம் சட்டங்களை அடுக்குவதால் Stack Overflow ஆகிறது; சுழற்சி O(1) இடத்தில் இயங்கும்.',
      },
    },
    {
      id: 'spc-q9',
      type: 'coding-logic',
      difficulty: 'hard',
      answerMode: 'code',
      question: {
        en: 'Rewrite the extra-array reversal below so it reverses arr IN-PLACE with O(1) space by completing the swap line:',
        ta: 'புதிய வரிசை உருவாக்காமல் O(1) இடத்தில் arr-ஐத் தலைகீழாக்க விடுபட்ட இடமாற்று வரியை எழுதுக:',
      },
      codeSnippet: `l, r = 0, len(arr) - 1
while l < r:
    ____
    l += 1
    r -= 1`,
      codePlaceholder: 'arr[l], arr[r] = arr[r], arr[l]',
      acceptedCodeAnswers: [
        'arr[l],arr[r]=arr[r],arr[l]',
        'arr[r],arr[l]=arr[l],arr[r]',
      ],
      options: [
        { en: 'arr[l], arr[r] = arr[r], arr[l]', ta: 'arr[l], arr[r] = arr[r], arr[l]' },
        { en: 'arr[l] = arr[r]', ta: 'arr[l] = arr[r]' },
        { en: 'arr.append(arr[l])', ta: 'arr.append(arr[l])' },
        { en: 'arr = arr[::-1]', ta: 'arr = arr[::-1]' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Swap elements at index l and index r in Python.',
        ta: 'பைத்தானில் arr[l] மற்றும் arr[r] மதிப்புகளை ஒரே வரியில் இடமாற்றுங்கள்.',
      },
      explanation: {
        en: 'Swapping arr[l] and arr[r] in place avoids allocating a second O(n) list like arr[::-1] does.',
        ta: 'arr[l], arr[r] = arr[r], arr[l] என்பது புதிய வரிசை இல்லாமல் O(1) இடத்தில் தலைகீழாக்குகிறது.',
      },
    },
    {
      id: 'spc-q10',
      type: 'concept',
      difficulty: 'hard',
      answerMode: 'mcq',
      question: {
        en: 'What is a "Time-Space Trade-off" in Data Structures and Algorithms?',
        ta: 'தரவு கட்டமைப்புகளில் "நேர-இட பரிமாற்றம்" (Time-Space Trade-off) என்றால் என்ன?',
      },
      options: [
        { en: 'Using extra memory (like a Hash Map or cache) to make an algorithm run much faster', ta: 'வழிமுறையை மிக வேகமாக இயக்கக் கூடுதல் நினைவகத்தை (உதாரணமாக Hash Map) பயன்படுத்துவது' },
        { en: 'Deleting code to shrink file size on disk', ta: 'கோப்பு அளவைக் குறைக்க நிரலை நீக்குவது' },
        { en: 'Always making both time and space O(n²)', ta: 'நேரம் மற்றும் இடம் இரண்டையும் O(n²) ஆக்குவது' },
        { en: 'Running algorithms only at night', ta: 'வழிமுறைகளை இரவில் மட்டுமே இயக்குவது' },
      ],
      correctOptionIndex: 0,
      hint: {
        en: 'Think about storing precomputed answers (e.g., Prefix Sum or Memoization) to avoid recomputing.',
        ta: 'விடைகளை நினைவகத்தில் சேமித்து வைத்து நேரத்தை மிச்சப்படுத்துவது.',
      },
      explanation: {
        en: 'Engineers often trade O(n) extra memory (e.g., hash tables, prefix sums, DP tables) to drop runtime from O(n²) down to O(n) or O(1).',
        ta: 'கூடுதல் நினைவகம் செலவழித்து நேரத்தைக் குறைப்பதே (எ.கா. Hashing, Memoization) நேர-இட பரிமாற்றமாகும்.',
      },
    },
  ],
};

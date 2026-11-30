import { LessonContent } from '../../types/dsa';
import { QUIZ_BANK_PART_2 } from '../quizzes/quizBankPart2';

export const COMPLEXITY_LESSONS: Record<string, LessonContent> = {
  'basic-time-complexity': {
    topicId: 'basic-time-complexity',
    definition: {
      en: 'Time Complexity measures how the number of elementary operations executed by an algorithm grows as the input size n increases, expressed asymptotically using Big-O notation.',
      ta: 'நேர சிக்கல்தன்மை (Time Complexity) என்பது உள்ளீட்டு அளவு n அதிகரிக்கும்போது ஒரு வழிமுறை செய்யும் அடிப்படைச் செயல்பாடுகளின் எண்ணிக்கை எவ்வாறு வளர்கிறது என்பதை Big-O குறியீட்டில் அளவிடுவதாகும்.',
    },
    concept: {
      summary: {
        en: 'Wall-clock seconds vary across laptops and languages, so computer scientists count growth rate relative to input size n. We drop constant multipliers and smaller terms to focus on the dominant scaling curve: O(1), O(log n), O(n), O(n log n), and O(n²).',
        ta: 'கணினி வேகத்தைப் பொருத்து வினாடிகள் மாறும் என்பதால், n அளவைப் பொறுத்த வளர்ச்சி விகிதத்தையே அளவிடுகிறோம். மாறிலிகளைத் தவிர்த்து O(1), O(log n), O(n), O(n log n), O(n²) எனப் பிரிக்கிறோம்.',
      },
      keyPoints: [
        {
          en: 'O(1) Constant: Independent of n (e.g., array index read arr[i]).',
          ta: 'O(1) மாறிலி நேரம்: n எவ்வளவு பெரிதானாலும் ஒரே படி (எ.கா: arr[i]).',
        },
        {
          en: 'O(log n) Logarithmic: Cuts work in half each step (e.g., Binary Search).',
          ta: 'O(log n) மடக்கை நேரம்: ஒவ்வொரு படியிலும் பாதி வேலை குறையும் (இருமத் தேடல்).',
        },
        {
          en: 'O(n) Linear vs O(n²) Quadratic: Single loop over n vs nested loop over n × n.',
          ta: 'O(n) நேரியல் vs O(n²) இருமடி: ஒற்றைச் சுழற்சி vs ஒன்றினுள் ஒன்றான இரட்டைச் சுழற்சி.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Comparing Delivery Routes as Orders Grow',
          ta: 'ஆர்டர்கள் அதிகரிக்கும்போது டெலிவரி நேரம்',
        },
        description: {
          en: 'Checking your own receipt is O(1). Scanning 1,000 invoices one-by-one is O(n). Comparing every invoice against every other invoice is O(n²) = 1,000,000 checks.',
          ta: 'உங்கள் ரசீதைப் பார்ப்பது O(1). 1,000 ரசீதுகளை ஒவ்வொன்றாகப் பார்ப்பது O(n). ஒவ்வொன்றையும் மற்ற எல்லாவற்றுடனும் ஒப்பிடுவது O(n²) = 10 லட்சம் சோதனைகள்.',
        },
        takeaway: {
          en: 'Algorithmic growth determines whether software stays fast at scale.',
          ta: 'தரவு பெரிதாகும்போது வழிமுறையின் வளர்ச்சி விகிதமே வேகத்தைத் தீர்மானிக்கும்.',
        },
      },
      {
        title: {
          en: '10⁸ Operations Per Second Rule',
          ta: 'வினாடிக்கு 10⁸ செயல்பாடுகள் விதி',
        },
        description: {
          en: 'Modern CPUs run roughly 10⁸ basic operations per second: for n = 10⁵, O(n) finishes in ~1 ms while O(n²) takes ~100 seconds!',
          ta: 'நவீன CPU வினாடிக்கு சுமார் 10 கோடி படிகள் செய்யும்: n = 10⁵ எனில் O(n) 1 மில்லிசெகண்டில் முடியும், ஆனால் O(n²) ~100 வினாடிகள் எடுக்கும்!',
        },
        takeaway: {
          en: 'Knowing Big-O lets you predict performance before writing code.',
          ta: 'குறியீடு எழுதும் முன்பே அதன் வேகத்தை Big-O மூலம் கணிக்கலாம்.',
        },
      },
    ],
    visualization: {
      mode: 'time-complexity',
      initialData: [1, 4, 8, 16, 32, 64],
      description: {
        en: 'Compare operation counts across O(1), O(log n), O(n), and O(n²) interactively as input size n scales up.',
        ta: 'உள்ளீட்டு அளவு n அதிகரிக்கும்போது O(1), O(log n), O(n), O(n²) படிகள் எவ்வாறு வளர்கின்றன என்பதை ஒப்பிட்டுப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def demo_complexities(arr):
    n = len(arr)

    # O(1) Constant
    first = arr[0]

    # O(n) Linear
    total = 0
    for x in arr:
        total += x

    # O(n^2) Quadratic pairs
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            pairs += 1

    return first, total, pairs

print(demo_complexities([10, 20, 30, 40, 50]))`,
        output: `(10, 150, 10)`,
        lineExplanations: [
          { lineNumber: 5, code: '    first = arr[0]', explanation: { en: 'O(1): Executes in 1 direct step.', ta: 'O(1): ஒரே படியில் நேரடியாக முடிகிறது.' } },
          { lineNumber: 9, code: '    for x in arr:', explanation: { en: 'O(n): Visits each of n items once.', ta: 'O(n): n உறுப்புகளையும் ஒருமுறை பார்க்கிறது.' } },
          { lineNumber: 14, code: '    for i in range(n): for j in range(i + 1, n):', explanation: { en: 'O(n²): Triangular nested loop performs n(n-1)/2 checks.', ta: 'O(n²): இரட்டைச் சுழற்சி n(n-1)/2 படிகளைச் செய்கிறது.' } },
        ],
      },
      java: {
        code: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        int n = arr.length;

        int first = arr[0]; // O(1)

        int total = 0;      // O(n)
        for (int x : arr) total += x;

        int pairs = 0;      // O(n^2)
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                pairs++;
            }
        }
        System.out.println(first + " " + total + " " + pairs);
    }
}`,
        output: `10 150 10`,
        lineExplanations: [
          { lineNumber: 6, code: 'int first = arr[0];', explanation: { en: 'Constant time O(1) lookup.', ta: 'மாறிலி நேரம் O(1) வாசிப்பு.' } },
          { lineNumber: 9, code: 'for (int x : arr) total += x;', explanation: { en: 'Linear O(n) scan.', ta: 'நேரியல் O(n) பயணம்.' } },
          { lineNumber: 12, code: 'for (int i = 0; i < n; i++) for (int j = i + 1; ...)', explanation: { en: 'Quadratic O(n²) pair enumeration.', ta: 'இருமடி O(n²) ஜோடி எண்ணிக்கை.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;

    int first = arr[0]; // O(1)
    int total = 0;
    for (int i = 0; i < n; i++) total += arr[i]; // O(n)

    int pairs = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            pairs++; // O(n^2)

    cout << first << " " << total << " " << pairs << endl;
    return 0;
}`,
        output: `10 150 10`,
        lineExplanations: [
          { lineNumber: 8, code: 'int first = arr[0];', explanation: { en: 'O(1) single memory read.', ta: 'O(1) ஒற்றை நினைவக வாசிப்பு.' } },
          { lineNumber: 10, code: 'for (int i = 0; i < n; i++) total += arr[i];', explanation: { en: 'O(n) linear loop.', ta: 'O(n) நேரியல் சுழற்சி.' } },
          { lineNumber: 13, code: 'for (int i...) for (int j...)', explanation: { en: 'O(n²) dominant term.', ta: 'O(n²) மிகப்பெரிய வளர்ச்சிப் பகுதி.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(n log n)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      metrics: [
        { label: 'Constant', value: 'O(1)', note: { en: '1 step for any n', ta: 'எந்த n-க்கும் 1 படி' } },
        { label: 'Logarithmic', value: 'O(log n)', note: { en: '~20 steps for n = 10⁶', ta: '10⁶-க்கு ~20 படிகள்' } },
        { label: 'Quadratic', value: 'O(n²)', note: { en: 'Nested loops scale rapidly', ta: 'இரட்டைச் சுழற்சி மிக வேகமாக உயரும்' } },
      ],
      explanation: {
        en: 'Always identify the dominant loop structure: sequential blocks add (take max), while nested loops multiply.',
        ta: 'அடுத்தடுத்து வரும் சுழற்சிகளில் பெரியதை எடுத்துக் கொள்ளுங்கள்; ஒன்றினுள் ஒன்றான சுழற்சிகளைப் பெருக்கவும்.',
      },
    },
    quiz: QUIZ_BANK_PART_2['basic-time-complexity'],
  },

  'basic-space-complexity': {
    topicId: 'basic-space-complexity',
    definition: {
      en: 'Space Complexity measures the total memory an algorithm requires relative to input size n, split into Input Space (storing the given data) and Auxiliary Space (extra temporary variables, helper arrays, and recursion call-stack frames).',
      ta: 'இட சிக்கல்தன்மை (Space Complexity) என்பது உள்ளீட்டு அளவு n-ஐப் பொறுத்து ஒரு வழிமுறை எடுத்துக்கொள்ளும் மொத்த நினைவகத்தை அளவிடுகிறது. இதில் உள்ளீட்டு இடமும் கூடுதல் தற்காலிக இடமும் (Auxiliary Space) அடங்கும்.',
    },
    concept: {
      summary: {
        en: 'When engineers say "O(1) space", they usually mean O(1) Auxiliary Space (in-place algorithms that only allocate a few scalar variables). Allocating a copy array takes O(n) space, an n × n matrix takes O(n²), and recursion of depth d takes O(d) call-stack frames.',
        ta: 'பொறியாளர்கள் "O(1) இடம்" எனும்போது கூடுதல் தற்காலிக இடத்தையே (Auxiliary Space) குறிப்பிடுகிறார்கள். புதிய வரிசை உருவாக்கினால் O(n), n × n அணி உருவாக்கினால் O(n²), மறுநிகழ்வு ஆழம் d எனில் O(d) Call Stack இடம் தேவை.',
      },
      keyPoints: [
        {
          en: 'In-Place O(1) Space: Reusing existing memory without allocating proportional copies.',
          ta: 'In-Place O(1) இடம்: புதிய நகல்கள் இல்லாமல் இருக்கும் இடத்திலேயே வேலை செய்தல்.',
        },
        {
          en: 'Call Stack Memory: Recursive depth d keeps d stack frames alive simultaneously -> O(d) space.',
          ta: 'Call Stack நினைவகம்: மறுநிகழ்வு ஆழம் d எனில் ஒரே நேரத்தில் d சட்டங்கள் அடுக்கப்படும்.',
        },
        {
          en: 'Time-Space Trade-off: Investing O(n) extra memory (e.g., Hash Map) often cuts runtime from O(n²) down to O(n).',
          ta: 'நேர-இட பரிமாற்றம்: O(n) கூடுதல் நினைவகம் செலவழித்து நேரத்தை O(n²)-இல் இருந்து O(n) ஆகக் குறைக்கலாம்.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Workbench Desk Size While Assembling Furniture',
          ta: 'வேலை மேசையின் இட அளவு',
        },
        description: {
          en: 'If you rearrange chairs directly in the living room, you use O(1) extra floor space. If you buy a second empty room just to copy the arrangement, you use O(n) extra space.',
          ta: 'அறையிலேயே நாற்காலிகளை மாற்றி அமைத்தால் கூடுதல் அறை தேவையில்லை (O(1)). நகலெடுக்க இன்னொரு அறை எடுத்தால் O(n) இடம் ஆகும்.',
        },
        takeaway: {
          en: 'In-place algorithms save scarce RAM on mobile and embedded systems.',
          ta: 'In-place வழிமுறைகள் மொபைல் மற்றும் சிறிய சாதனங்களின் RAM-ஐச் சேமிக்கும்.',
        },
      },
      {
        title: {
          en: 'Web Browser Caching (Time-Space Trade-off)',
          ta: 'உலாவி கேச் (Time-Space Trade-off)',
        },
        description: {
          en: 'Browsers store previously downloaded icons in RAM/disk (using extra space) so pages load instantaneously on revisit (saving time).',
          ta: 'உலாவிகள் படங்களை நினைவகத்தில் சேமித்து வைப்பதால் (கூடுதல் இடம்) அடுத்த முறை பக்கம் உடனே திறக்கிறது (நேர மிச்சம்).',
        },
        takeaway: {
          en: 'Smart extra memory usage dramatically accelerates repeat computations.',
          ta: 'புத்திசாலித்தனமான கூடுதல் நினைவகம் செயல்பாட்டு வேகத்தை பலமடங்கு உயர்த்தும்.',
        },
      },
    ],
    visualization: {
      mode: 'space-complexity',
      initialData: [10, 20, 30, 40, 50],
      description: {
        en: 'Compare O(1) in-place memory slots against O(n) auxiliary array allocation and O(n) recursive call-stack frames.',
        ta: 'O(1) இடத்திலேயே இயங்கும் நினைவகத்தையும், O(n) கூடுதல் வரிசை மற்றும் Call Stack இடத்தையும் ஒப்பிட்டுப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `# O(1) Auxiliary Space: In-place sum
def sum_in_place(arr):
    total = 0
    for x in arr:
        total += x
    return total

# O(n) Auxiliary Space: Allocates new list
def squares_copy(arr):
    result = []
    for x in arr:
        result.append(x * x)
    return result

nums = [2, 4, 6, 8]
print("Sum O(1) space:", sum_in_place(nums))
print("Squares O(n) space:", squares_copy(nums))`,
        output: `Sum O(1) space: 20
Squares O(n) space: [4, 16, 36, 64]`,
        lineExplanations: [
          { lineNumber: 3, code: '    total = 0', explanation: { en: 'Single scalar variable -> O(1) extra space.', ta: 'ஒற்றை மாறி மட்டுமே -> O(1) கூடுதல் இடம்.' } },
          { lineNumber: 10, code: '    result = []', explanation: { en: 'Allocates new list growing to length n -> O(n) extra space.', ta: 'n அளவுக்கு வளரும் புதிய பட்டியல் -> O(n) கூடுதல் இடம்.' } },
          { lineNumber: 12, code: '        result.append(x * x)', explanation: { en: 'Stores one new integer per input item.', ta: 'ஒவ்வொரு உள்ளீட்டுக்கும் புதிய மதிப்பைச் சேமிக்கிறது.' } },
        ],
      },
      java: {
        code: `import java.util.Arrays;

public class Main {
    static int sumInPlace(int[] arr) { // O(1) space
        int total = 0;
        for (int x : arr) total += x;
        return total;
    }

    static int[] squaresCopy(int[] arr) { // O(n) space
        int[] result = new int[arr.length];
        for (int i = 0; i < arr.length; i++) {
            result[i] = arr[i] * arr[i];
        }
        return result;
    }

    public static void main(String[] args) {
        int[] nums = {2, 4, 6, 8};
        System.out.println("Sum O(1) space: " + sumInPlace(nums));
        System.out.println("Squares O(n) space: " + Arrays.toString(squaresCopy(nums)));
    }
}`,
        output: `Sum O(1) space: 20
Squares O(n) space: [4, 16, 36, 64]`,
        lineExplanations: [
          { lineNumber: 5, code: 'int total = 0;', explanation: { en: 'Fixed 4-byte integer regardless of n.', ta: 'n எவ்வளவானாலும் நிலையான 4 பைட் மாறி.' } },
          { lineNumber: 11, code: 'int[] result = new int[arr.length];', explanation: { en: 'Allocates 4 * n bytes on heap.', ta: 'நினைவகத்தில் n உறுப்புகளுக்குப் புதிய இடம் ஒதுக்குகிறது.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
#include <vector>
using namespace std;

int sumInPlace(const vector<int>& arr) { // O(1) space
    int total = 0;
    for (int x : arr) total += x;
    return total;
}

vector<int> squaresCopy(const vector<int>& arr) { // O(n) space
    vector<int> result(arr.size());
    for (size_t i = 0; i < arr.size(); i++) {
        result[i] = arr[i] * arr[i];
    }
    return result;
}

int main() {
    vector<int> nums = {2, 4, 6, 8};
    cout << "Sum O(1) space: " << sumInPlace(nums) << endl;
    vector<int> sq = squaresCopy(nums);
    cout << "Squares O(n) space: ";
    for (int x : sq) cout << x << " ";
    return 0;
}`,
        output: `Sum O(1) space: 20
Squares O(n) space: 4 16 36 64`,
        lineExplanations: [
          { lineNumber: 5, code: 'int sumInPlace(const vector<int>& arr)', explanation: { en: 'Pass by const reference so input is not duplicated.', ta: 'குறிப்பு மூலம் அனுப்புவதால் நகல் உருவாகாது.' } },
          { lineNumber: 12, code: 'vector<int> result(arr.size());', explanation: { en: 'New vector occupies O(n) auxiliary space.', ta: 'புதிய vector O(n) கூடுதல் இடத்தை எடுக்கும்.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(n)',
      timeAverage: 'O(n)',
      timeWorst: 'O(n)',
      space: 'O(1) vs O(n)',
      metrics: [
        { label: 'In-Place Loop', value: 'O(1)', note: { en: 'Fixed scalar variables', ta: 'நிலையான சில மாறிகள் மட்டும்' } },
        { label: 'Helper Array', value: 'O(n)', note: { en: 'Proportional to input length', ta: 'உள்ளீட்டு நீளத்திற்கு நேர்விகிதம்' } },
        { label: '2D Matrix', value: 'O(n²)', note: { en: 'n × n grid allocation', ta: 'n × n அட்டவணை இடம்' } },
      ],
      explanation: {
        en: 'Always distinguish Input Space from Auxiliary Space, and remember that recursion adds O(depth) call-stack memory even without creating arrays.',
        ta: 'உள்ளீட்டு இடத்தையும் கூடுதல் இடத்தையும் பிரித்துப் பார்க்கவும்; மறுநிகழ்வு Call Stack இடத்தையும் எடுக்கும் என்பதை நினைவில் கொள்ளவும்.',
      },
    },
    quiz: QUIZ_BANK_PART_2['basic-space-complexity'],
  },
};

import { LessonContent } from '../../types/dsa';
import { QUIZ_BANK_PART_2 } from '../quizzes/quizBankPart2';

export const SORTING_LESSONS: Record<string, LessonContent> = {
  'bubble-sort': {
    topicId: 'bubble-sort',
    definition: {
      en: 'Bubble Sort is a comparison-based sorting algorithm that repeatedly steps through an array, compares adjacent pairs, and swaps them if they are in the wrong order—causing larger values to "bubble" toward the end on each pass.',
      ta: 'குமிழி வரிசைப்படுத்தல் (Bubble Sort) என்பது வரிசையில் அருகருகே உள்ள இரண்டு உறுப்புகளைத் தொடர்ந்து ஒப்பிட்டு, தவறான வரிசையில் இருந்தால் இடமாற்றும் முறையாகும். ஒவ்வொரு சுற்றிலும் பெரிய மதிப்புகள் இறுதிக்குக் குமிழி போல மிதந்து செல்லும்.',
    },
    concept: {
      summary: {
        en: 'During pass i, compare arr[j] and arr[j + 1] from index 0 up to n - i - 2. If arr[j] > arr[j + 1], swap them. Adding a swapped boolean flag lets Bubble Sort stop early in O(n) if an entire pass finishes with zero swaps.',
        ta: 'ஒவ்வொரு சுற்றிலும் arr[j] > arr[j + 1] எனில் இரண்டையும் இடமாற்றுகிறோம். ஒரு முழுச் சுற்றில் எந்த இடமாற்றமும் நடக்கவில்லை என்றால் swapped கொடி மூலம் வரிசை முடிந்துவிட்டது என O(n)-இல் நிறுத்திவிடலாம்.',
      },
      keyPoints: [
        {
          en: 'Guaranteed End Placement: After pass k, the k largest elements sit permanently at the end.',
          ta: 'உறுதியான இறுதி இடம்: k சுற்றுகளுக்குப் பிறகு k பெரிய எண்கள் கடைசியில் நிலைபெறும்.',
        },
        {
          en: 'Early-Exit Optimization: With a swapped flag, already-sorted arrays take only O(n).',
          ta: 'விரைவு நிறுத்தம்: swapped கொடியுடன் ஏற்கனவே வரிசையான வரிசை O(n)-இல் முடியும்.',
        },
        {
          en: 'Stable & In-Place: Equal values retain their original relative order and extra space is O(1).',
          ta: 'நிலையானது மற்றும் In-Place: சம மதிப்புகளின் வரிசை மாறாது; கூடுதல் இடம் O(1).',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Air Bubbles Rising in Water',
          ta: 'நீரில் காற்றுக் குமிழ்கள் மேலே வருவது',
        },
        description: {
          en: 'Larger air bubbles rise upward past smaller bubbles until they reach the water surface—just as larger numbers swap rightward to the end of the list.',
          ta: 'பெரிய காற்றுக் குமிழிகள் சிறியவற்றைத் தாண்டி மேலே வருவது போல பெரிய எண்கள் இறுதிக்குச் செல்கின்றன.',
        },
        takeaway: {
          en: 'Adjacent swaps gradually push extreme values to one boundary.',
          ta: 'அடுத்தடுத்த இடமாற்றங்கள் பெரிய மதிப்புகளை ஓர் எல்லைக்குத் தள்ளுகின்றன.',
        },
      },
      {
        title: {
          en: 'Almost-Sorted Leaderboard Check',
          ta: 'கிட்டத்தட்ட வரிசையான மதிப்பெண் பட்டியல்',
        },
        description: {
          en: 'If only one player gained a point on a mostly sorted scoreboard, optimized Bubble Sort fixes the order and exits in a single clean pass.',
          ta: 'ஏற்கனவே வரிசையாக உள்ள பட்டியலில் ஒரு சில மாற்றங்கள் மட்டுமே இருந்தால் மேம்படுத்தப்பட்ட Bubble Sort விரைவில் முடித்துவிடும்.',
        },
        takeaway: {
          en: 'The swapped flag makes Bubble Sort adaptive on nearly-sorted inputs.',
          ta: 'swapped கொடி கிட்டத்தட்ட வரிசையான தரவில் வேகத்தைத் தருகிறது.',
        },
      },
    ],
    visualization: {
      mode: 'bubble-sort',
      initialData: [45, 18, 62, 12, 34, 25],
      description: {
        en: 'Watch adjacent pairs glow red during comparison and swap into ascending order pass by pass.',
        ta: 'அருகருகே உள்ள உறுப்புகள் சிவப்பில் ஒப்பிடப்பட்டு ஏறுவரிசையில் எவ்வாறு இடமாறுகின்றன என்பதைப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

print(bubble_sort([45, 18, 62, 12, 34, 25]))`,
        output: `[12, 18, 25, 34, 45, 62]`,
        lineExplanations: [
          { lineNumber: 3, code: '    for i in range(n - 1):', explanation: { en: 'Run up to n - 1 passes.', ta: 'அதிகபட்சம் n - 1 சுற்றுகள் இயக்குகிறோம்.' } },
          { lineNumber: 4, code: '        swapped = False', explanation: { en: 'Track whether any swap happens this pass.', ta: 'இந்தச் சுற்றில் இடமாற்றம் நடந்ததா எனக் கண்காணிக்கிறோம்.' } },
          { lineNumber: 5, code: '        for j in range(n - i - 1):', explanation: { en: 'Skip last i already-sorted elements.', ta: 'கடைசியில் நிலைபெற்ற i உறுப்புகளைத் தவிர்க்கிறோம்.' } },
          { lineNumber: 6, code: '            if arr[j] > arr[j + 1]:', explanation: { en: 'Compare adjacent pair.', ta: 'அருகருகே உள்ள இரு மதிப்புகளை ஒப்பிடுகிறோம்.' } },
          { lineNumber: 7, code: '                arr[j], arr[j + 1] = arr[j + 1], arr[j]', explanation: { en: 'Swap out-of-order neighbors.', ta: 'தவறான வரிசையில் இருந்தால் இடமாற்றுகிறோம்.' } },
          { lineNumber: 9, code: '        if not swapped: break', explanation: { en: 'Stop early if array is already sorted.', ta: 'மாற்றம் இல்லாவிட்டால் உடனே நிறுத்துகிறோம்.' } },
        ],
      },
      java: {
        code: `import java.util.Arrays;

public class Main {
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] nums = {45, 18, 62, 12, 34, 25};
        bubbleSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
        output: `[12, 18, 25, 34, 45, 62]`,
        lineExplanations: [
          { lineNumber: 7, code: 'boolean swapped = false;', explanation: { en: 'Reset swap detector per pass.', ta: 'ஒவ்வொரு சுற்றுக்கும் swapped = false என அமைக்கிறோம்.' } },
          { lineNumber: 8, code: 'for (int j = 0; j < n - i - 1; j++)', explanation: { en: 'Compare unsorted prefix.', ta: 'வரிசைப்படுத்தப்படாத பகுதியைச் சோதிக்கிறோம்.' } },
          { lineNumber: 16, code: 'if (!swapped) break;', explanation: { en: 'Adaptive early termination.', ta: 'வரிசை முடிந்தால் சுழற்சியை நிறுத்துகிறது.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    int nums[] = {45, 18, 62, 12, 34, 25};
    bubbleSort(nums, 6);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
        output: `12 18 25 34 45 62`,
        lineExplanations: [
          { lineNumber: 7, code: 'for (int j = 0; j < n - i - 1; j++)', explanation: { en: 'Inner boundary shrinks by i each pass.', ta: 'ஒவ்வொரு சுற்றிலும் உள் எல்லை i அளவு குறைகிறது.' } },
          { lineNumber: 9, code: 'swap(arr[j], arr[j + 1]);', explanation: { en: 'Exchange adjacent pair.', ta: 'பக்கத்து உறுப்புகளை இடமாற்றுகிறது.' } },
          { lineNumber: 13, code: 'if (!swapped) break;', explanation: { en: 'Exit early when sorted.', ta: 'மாற்றம் இல்லை எனில் வெளியேறுகிறது.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(n)',
      timeAverage: 'O(n²)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      metrics: [
        { label: 'Best Case', value: 'O(n)', note: { en: 'Already sorted with swapped flag', ta: 'ஏற்கனவே வரிசையானால் 1 சுற்று' } },
        { label: 'Worst Case', value: 'O(n²)', note: { en: 'Reverse-sorted input', ta: 'தலைகீழ் வரிசை உள்ளீடு' } },
        { label: 'Space', value: 'O(1)', note: { en: 'In-place adjacent swaps', ta: 'கூடுதல் இடம் தேவையில்லை' } },
      ],
      explanation: {
        en: 'Optimized Bubble Sort runs in O(n) on already-sorted arrays, but degrades to O(n²) comparisons and swaps in average/worst cases.',
        ta: 'ஏற்கனவே வரிசையானால் O(n) வேகத்திலும், சராசரி மற்றும் மோசமான நிலைகளில் O(n²) நேரத்திலும் இயங்கும்.',
      },
    },
    quiz: QUIZ_BANK_PART_2['bubble-sort'],
  },

  'selection-sort': {
    topicId: 'selection-sort',
    definition: {
      en: 'Selection Sort repeatedly divides the array into a sorted left region and an unsorted right region, finds the minimum element in the unsorted region, and swaps it into the next sorted position.',
      ta: 'தேர்வு வரிசைப்படுத்தல் (Selection Sort) வரிசையை வரிசைப்படுத்தப்பட்ட இடது பகுதியாகவும் வரிசைப்படுத்தப்படாத வலது பகுதியாகவும் பிரித்து, வலது பகுதியில் உள்ள மிகச்சிறிய உறுப்பைத் தேர்ந்தெடுத்து முன்னால் இடமாற்றும் முறையாகும்.',
    },
    concept: {
      summary: {
        en: 'For each position i from 0 to n - 2, assume min_idx = i. Scan j from i + 1 to n - 1; whenever arr[j] < arr[min_idx], update min_idx = j. After scanning, perform a single swap between arr[i] and arr[min_idx].',
        ta: 'ஒவ்வொரு i இடத்திற்கும் min_idx = i என வைத்து, மீதமுள்ள உறுப்புகளில் சிறியதைத் தேடுகிறோம். சுழற்சி முடிந்ததும் ஒரே ஒரு முறை arr[i] மற்றும் arr[min_idx]-ஐ இடமாற்றுகிறோம்.',
      },
      keyPoints: [
        {
          en: 'Minimum Writes: Performs at most n - 1 swaps total — ideal when memory writes are costly.',
          ta: 'குறைந்த இடமாற்றங்கள்: மொத்தமே அதிகபட்சம் n - 1 இடமாற்றங்கள் மட்டுமே செய்யும்.',
        },
        {
          en: 'Always O(n²) Comparisons: Even on sorted data, it scans the suffix to confirm the minimum.',
          ta: 'எப்போதும் O(n²) ஒப்பீடுகள்: வரிசையான தரவிலும் சிறிய எண்ணை உறுதிசெய்ய முழுதும் பார்க்கும்.',
        },
        {
          en: 'Unstable by Default: Long-range swaps can reorder equal keys.',
          ta: 'நிலையற்றது: தொலைதூர இடமாற்றத்தால் சம எண்களின் வரிசை மாறக்கூடும்.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Arranging Exam Papers by Roll Number',
          ta: 'தேர்வுத் தாள்களை வரிசைப்படுத்துதல்',
        },
        description: {
          en: 'You scan a stack of unsorted papers, pick out the lowest roll number, place it first, then scan the remaining stack for the next lowest.',
          ta: 'கட்டுகளில் உள்ள மிகச்சிறிய பதிவு எண்ணைத் தேடி எடுத்து முதலில் வைத்து, மீண்டும் அடுத்த சிறிய எண்ணைத் தேடுவது போல.',
        },
        takeaway: {
          en: 'Pick minimum -> place once -> repeat on remaining items.',
          ta: 'சிறியதைத் தேர்ந்தெடு -> ஒரே இடமாற்றம் -> மீதமுள்ளவற்றில் தொடர்.',
        },
      },
      {
        title: {
          en: 'Flash / EEPROM Memory Wear Reduction',
          ta: 'ஃப்ளாஷ் நினைவகப் பாதுகாப்பு',
        },
        description: {
          en: 'Hardware memories with limited write cycles benefit from Selection Sort’s O(n) write count compared to Bubble Sort’s O(n²) writes.',
          ta: 'குறைந்த எழுதுதல் சுழற்சிகள் கொண்ட நினைவகங்களில் O(n) இடமாற்றங்கள் மட்டுமே செய்வதால் தேய்மானம் குறையும்.',
        },
        takeaway: {
          en: 'Fewer swaps matter when writing is slower or costlier than reading.',
          ta: 'வாசிப்பை விட எழுதுதல் செலவு அதிகமானால் Selection Sort உதவும்.',
        },
      },
    ],
    visualization: {
      mode: 'selection-sort',
      initialData: [52, 19, 64, 14, 38, 27],
      description: {
        en: 'Watch the scanner locate the minimum element in the unsorted suffix and swap it once into the sorted boundary.',
        ta: 'வரிசைப்படுத்தப்படாத பகுதியில் மிகச்சிறிய எண் கண்டறியப்பட்டு ஒரே இடமாற்றத்தில் எவ்வாறு சரியான இடத்திற்கு வருகிறது எனப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

print(selection_sort([52, 19, 64, 14, 38, 27]))`,
        output: `[14, 19, 27, 38, 52, 64]`,
        lineExplanations: [
          { lineNumber: 4, code: '        min_idx = i', explanation: { en: 'Assume first unsorted element is smallest.', ta: 'தற்போதைய i இடமே சிறியது எனத் தொடங்குகிறோம்.' } },
          { lineNumber: 5, code: '        for j in range(i + 1, n):', explanation: { en: 'Scan remaining unsorted elements.', ta: 'மீதமுள்ள உறுப்புகளைச் சோதிக்கிறோம்.' } },
          { lineNumber: 6, code: '            if arr[j] < arr[min_idx]:', explanation: { en: 'Found a smaller element!', ta: 'இன்னும் சிறிய எண் கிடைத்துவிட்டது!' } },
          { lineNumber: 7, code: '                min_idx = j', explanation: { en: 'Record new minimum index.', ta: 'புதிய சிறிய குறியீட்டைப் பதிவு செய்கிறோம்.' } },
          { lineNumber: 8, code: '        arr[i], arr[min_idx] = arr[min_idx], arr[i]', explanation: { en: 'Perform one swap after scanning.', ta: 'சுழற்சி முடிந்ததும் ஒரே ஒரு இடமாற்றம் செய்கிறோம்.' } },
        ],
      },
      java: {
        code: `import java.util.Arrays;

public class Main {
    static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }

    public static void main(String[] args) {
        int[] nums = {52, 19, 64, 14, 38, 27};
        selectionSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
        output: `[14, 19, 27, 38, 52, 64]`,
        lineExplanations: [
          { lineNumber: 7, code: 'int minIdx = i;', explanation: { en: 'Track smallest index in pass.', ta: 'சிறிய குறியீட்டைத் தொடங்குகிறோம்.' } },
          { lineNumber: 9, code: 'if (arr[j] < arr[minIdx]) minIdx = j;', explanation: { en: 'Update smallest candidate.', ta: 'சிறிய மதிப்பு எனில் minIdx மாற்றுகிறோம்.' } },
          { lineNumber: 13, code: 'int temp = arr[i]; ...', explanation: { en: 'Swap once per outer iteration.', ta: 'ஒவ்வொரு வெளிச் சுற்றுக்கும் ஒரு இடமாற்றம்.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}

int main() {
    int nums[] = {52, 19, 64, 14, 38, 27};
    selectionSort(nums, 6);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
        output: `14 19 27 38 52 64`,
        lineExplanations: [
          { lineNumber: 6, code: 'int minIdx = i;', explanation: { en: 'Initialize minimum index.', ta: 'சிறிய குறியீடு i என அமைக்கிறோம்.' } },
          { lineNumber: 12, code: 'swap(arr[i], arr[minIdx]);', explanation: { en: 'Place smallest element at i.', ta: 'சிறிய உறுப்பை i இடத்திற்கு மாற்றுகிறோம்.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(n²)',
      timeAverage: 'O(n²)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      metrics: [
        { label: 'Comparisons', value: 'O(n²)', note: { en: 'Always n(n-1)/2 comparisons', ta: 'எப்போதும் n(n-1)/2 ஒப்பீடுகள்' } },
        { label: 'Swaps', value: 'O(n)', note: { en: 'At most n - 1 swaps total', ta: 'அதிகபட்சம் n - 1 இடமாற்றங்கள்' } },
        { label: 'Space', value: 'O(1)', note: { en: 'In-place algorithm', ta: 'இடத்திலேயே இயங்கும்' } },
      ],
      explanation: {
        en: 'Selection Sort always uses O(n²) comparisons regardless of input order, but guarantees at most O(n) swaps and O(1) space.',
        ta: 'வரிசை எப்படி இருந்தாலும் O(n²) ஒப்பீடுகள் எடுக்கும்; ஆனால் O(n) இடமாற்றங்கள் மட்டுமே செய்வது இதன் சிறப்பு.',
      },
    },
    quiz: QUIZ_BANK_PART_2['selection-sort'],
  },

  'insertion-sort': {
    topicId: 'insertion-sort',
    definition: {
      en: 'Insertion Sort builds the final sorted array one element at a time by picking each next item (key) and shifting larger already-sorted elements to the right until the key fits into its proper slot.',
      ta: 'செருகல் வரிசைப்படுத்தல் (Insertion Sort) என்பது ஒவ்வொரு புதிய உறுப்பையும் (key) எடுத்து, இடதுபுறம் ஏற்கனவே வரிசைப்படுத்தப்பட்ட பகுதியில் உள்ள பெரிய எண்களை வலப்புறம் நகர்த்திச் சரியான இடத்தில் செருகும் முறையாகும்.',
    },
    concept: {
      summary: {
        en: 'Start at index 1 (since arr[0] alone is sorted). Save key = arr[i], compare backward with j = i - 1 while j >= 0 and arr[j] > key, shifting arr[j] to arr[j + 1]. Finally place key at arr[j + 1].',
        ta: 'குறியீடு 1 முதல் key = arr[i] என எடுத்து, இடதுபுறம் உள்ள பெரிய எண்களை (arr[j] > key) வலதுபுறம் நகர்த்தி, கடைசியில் காலி இடமான arr[j + 1]-இல் key-ஐ வைக்கிறோம்.',
      },
      keyPoints: [
        {
          en: 'Adaptive O(n) Best Case: Almost-sorted arrays finish in near-linear time.',
          ta: 'விரைவான சிறந்த நிலை O(n): கிட்டத்தட்ட வரிசையான தரவில் மிக வேகமாக முடியும்.',
        },
        {
          en: 'Online Algorithm: Can sort elements incrementally as they arrive in a stream.',
          ta: 'தொடர் தரவுத் திறன்: புதிய எண்கள் வர வர உடனுக்குடன் வரிசைப்படுத்த முடியும்.',
        },
        {
          en: 'Stable & Used in Timsort: Python and Java sort small slices using Insertion Sort.',
          ta: 'நிலையானது மற்றும் Timsort-இல் பயன்படுகிறது: சிறிய வரிசைகளுக்கு மிகச் சிறந்தது.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Sorting Playing Cards in Your Hand',
          ta: 'கையில் உள்ள சீட்டுகளை அடுக்குவது',
        },
        description: {
          en: 'As you draw each new card, your left hand stays sorted; you slide higher cards right and insert the new card into the gap.',
          ta: 'புதிய சீட்டை எடுக்கும்போது இடது கையில் உள்ள சீட்டுகளுக்கு இடையில் சரியான இடத்தில் செருகுவீர்கள்.',
        },
        takeaway: {
          en: 'Insert each newcomer directly into the already-sorted prefix.',
          ta: 'புதிய உறுப்பை ஏற்கனவே வரிசையான பகுதியில் சரியாகச் செருகுகிறோம்.',
        },
      },
      {
        title: {
          en: 'Maintaining Live High-Score Streams',
          ta: 'நேரடி மதிப்பெண் பட்டியல் புதுப்பிப்பு',
        },
        description: {
          en: 'When a new player score arrives into a mostly ordered small leaderboard, Insertion Sort shifts only the few scores below it.',
          ta: 'புதிய மதிப்பெண் வரும்போது அதற்குக் கீழ் உள்ள சிலவற்றை மட்டுமே நகர்த்தி இடத்தில் சேர்க்கலாம்.',
        },
        takeaway: {
          en: 'Ideal for small or continuously updated nearly-sorted lists.',
          ta: 'சிறிய மற்றும் தொடர்ந்து புதுப்பிக்கப்படும் பட்டியல்களுக்கு உகந்தது.',
        },
      },
    ],
    visualization: {
      mode: 'insertion-sort',
      initialData: [38, 17, 54, 23, 9, 41],
      description: {
        en: 'Watch each key lift out, shift larger sorted elements to the right, and drop into its exact position.',
        ta: 'ஒவ்வொரு key மதிப்பும் பெரிய எண்களை வலப்புறம் நகர்த்தித் தன் சரியான இடத்தில் எவ்வாறு அமர்கிறது என்பதைப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr

print(insertion_sort([38, 17, 54, 23, 9, 41]))`,
        output: `[9, 17, 23, 38, 41, 54]`,
        lineExplanations: [
          { lineNumber: 2, code: '    for i in range(1, len(arr)):', explanation: { en: 'Pick each element starting from index 1.', ta: 'குறியீடு 1 முதல் ஒவ்வொரு உறுப்பையும் எடுக்கிறோம்.' } },
          { lineNumber: 3, code: '        key = arr[i]', explanation: { en: 'Save value to insert before shifting.', ta: 'நகர்த்துவதற்கு முன் மதிப்பை key-இல் சேமிக்கிறோம்.' } },
          { lineNumber: 5, code: '        while j >= 0 and arr[j] > key:', explanation: { en: 'Shift elements strictly greater than key.', ta: 'key-ஐ விடப் பெரிய எண்களைத் தேடி நகர்த்துகிறோம்.' } },
          { lineNumber: 6, code: '            arr[j + 1] = arr[j]', explanation: { en: 'Shift larger element one slot right.', ta: 'பெரிய எண்ணை ஒரு இடம் வலப்புறம் நகர்த்துகிறோம்.' } },
          { lineNumber: 8, code: '        arr[j + 1] = key', explanation: { en: 'Drop key into the opened slot.', ta: 'காலியான இடத்தில் key-ஐப் பொருத்துகிறோம்.' } },
        ],
      },
      java: {
        code: `import java.util.Arrays;

public class Main {
    static void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] nums = {38, 17, 54, 23, 9, 41};
        insertionSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
        output: `[9, 17, 23, 38, 41, 54]`,
        lineExplanations: [
          { lineNumber: 6, code: 'int key = arr[i];', explanation: { en: 'Hold current element to insert.', ta: 'தற்போதைய உறுப்பை key-இல் வைக்கிறோம்.' } },
          { lineNumber: 8, code: 'while (j >= 0 && arr[j] > key)', explanation: { en: 'Slide sorted prefix values rightward.', ta: 'பெரிய எண்களை வலப்புறம் நகர்த்துகிறோம்.' } },
          { lineNumber: 12, code: 'arr[j + 1] = key;', explanation: { en: 'Insert key into correct position.', ta: 'சரியான இடத்தில் key-ஐச் செருகுகிறோம்.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    int nums[] = {38, 17, 54, 23, 9, 41};
    insertionSort(nums, 6);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
        output: `9 17 23 38 41 54`,
        lineExplanations: [
          { lineNumber: 8, code: 'while (j >= 0 && arr[j] > key)', explanation: { en: 'Check bounds before reading arr[j].', ta: 'வரம்பைச் சரிபார்த்துப் பெரிய எண்களை நகர்த்துகிறோம்.' } },
          { lineNumber: 12, code: 'arr[j + 1] = key;', explanation: { en: 'Finalize key insertion.', ta: 'key-ஐச் சரியான இடத்தில் சேர்க்கிறோம்.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(n)',
      timeAverage: 'O(n²)',
      timeWorst: 'O(n²)',
      space: 'O(1)',
      metrics: [
        { label: 'Best Case', value: 'O(n)', note: { en: 'Already sorted (0 shifts)', ta: 'ஏற்கனவே வரிசையானால் 0 நகர்வுகள்' } },
        { label: 'Worst Case', value: 'O(n²)', note: { en: 'Reverse-sorted input', ta: 'தலைகீழ் வரிசை உள்ளீடு' } },
        { label: 'Space', value: 'O(1)', note: { en: 'In-place & stable', ta: 'இடத்திலேயே & நிலையானது' } },
      ],
      explanation: {
        en: 'Insertion Sort shines on small or nearly-sorted arrays (O(n + inversions)), while worst-case reverse order takes O(n²) shifts.',
        ta: 'சிறிய அல்லது கிட்டத்தட்ட வரிசையான தரவில் O(n) வேகத்திலும், தலைகீழ் வரிசையில் O(n²) நேரத்திலும் செயல்படும்.',
      },
    },
    quiz: QUIZ_BANK_PART_2['insertion-sort'],
  },
};

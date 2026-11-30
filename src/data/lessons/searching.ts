import { LessonContent } from '../../types/dsa';
import { QUIZ_BANK_PART_1 } from '../quizzes/quizBankPart1';

export const SEARCHING_LESSONS: Record<string, LessonContent> = {
  'linear-search': {
    topicId: 'linear-search',
    definition: {
      en: 'Linear Search (Sequential Search) is the simplest searching algorithm that scans every element of a collection one by one from start to finish until it finds the target value or exhausts the collection.',
      ta: 'நேரியல் தேடல் (Linear Search) என்பது ஒரு தொகுப்பின் தொடக்கம் முதல் இறுதி வரை ஒவ்வொரு உறுப்பையும் ஒன்றன் பின் ஒன்றாகச் சரிபார்த்து இலக்கு மதிப்பைக் கண்டறியும் மிக எளிய தேடல் வழிமுறையாகும்.',
    },
    concept: {
      summary: {
        en: 'Linear Search makes zero assumptions about the order of elements. It starts at index 0, compares arr[i] with target, returns i immediately on a match, and returns -1 if the loop completes without finding the item.',
        ta: 'வரிசைப்படுத்தப்பட்டிருக்க வேண்டிய அவசியம் இதற்கு இல்லை. குறியீடு 0-இல் தொடங்கி arr[i] == target எனப் பார்த்து, கிடைத்தால் குறியீட்டையும், இல்லாவிட்டால் -1 எனவும் திருப்பும்.',
      },
      keyPoints: [
        {
          en: 'Works on ANY list: Sorted or unsorted, arrays or linked lists.',
          ta: 'எந்தப் பட்டியலிலும் வேலை செய்யும்: வரிசையானதா இல்லையா என்பது தேவையில்லை.',
        },
        {
          en: 'Best Case O(1): Target sits right at index 0.',
          ta: 'சிறந்த நிலை O(1): தேடும் மதிப்பு முதல் இடத்திலேயே இருந்தால்.',
        },
        {
          en: 'Worst Case O(n): Target is at the last slot or absent entirely.',
          ta: 'மோசமான நிலை O(n): மதிப்பு கடைசியில் இருந்தால் அல்லது இல்லவே இல்லை என்றால்.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Finding Your Key on a Messy Desk',
          ta: 'கலைந்த மேசையில் சாவியைத் தேடுவது',
        },
        description: {
          en: 'When papers and items are unsorted, you inspect one item after another from left to right until you spot your keys.',
          ta: 'பொருட்கள் வரிசையின்றி இருக்கும்போது இடமிருந்து வலமாக ஒவ்வொன்றாகப் பார்த்து சாவியைக் கண்டுபிடிப்போம்.',
        },
        takeaway: {
          en: 'Unsorted environments require sequential inspection.',
          ta: 'வரிசைப்படுத்தப்படாத இடங்களில் நேரியல் தேடலே இயல்பான வழி.',
        },
      },
      {
        title: {
          en: 'Checking a Short Shopping Checklist',
          ta: 'சிறிய மளிகைப் பொருட்கள் பட்டியல்',
        },
        description: {
          en: 'To verify whether "Milk" is on an 8-item sticky note, reading top to bottom takes under a second without sorting first.',
          ta: '8 பொருட்கள் கொண்ட சிறிய பட்டியலில் "பால்" உள்ளதா என மேலிருந்து கீழாகப் பார்ப்பது எளிது.',
        },
        takeaway: {
          en: 'For small datasets, simplicity beats complex setup.',
          ta: 'சிறிய தரவுகளுக்கு எளிய நேரியல் தேடல் போதுமானது.',
        },
      },
    ],
    visualization: {
      mode: 'linear-search',
      initialData: [14, 33, 27, 42, 19, 55, 11],
      initialTarget: 42,
      description: {
        en: 'Watch the scanner pointer step through each index from 0 onward until it locates target 42 (or try your own target!).',
        ta: 'குறியீடு 0-இல் இருந்து இலக்கு எண் 42 கிடைக்கும் வரை தேடல் சுட்டி ஒவ்வொரு பெட்டியாகச் செல்வதைப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

nums = [14, 33, 27, 42, 19, 55, 11]
print("Found at index:", linear_search(nums, 42))`,
        output: `Found at index: 3`,
        lineExplanations: [
          { lineNumber: 1, code: 'def linear_search(arr, target):', explanation: { en: 'Accept array and target value to locate.', ta: 'வரிசையையும் தேட வேண்டிய மதிப்பையும் உள்ளீடாகப் பெறுகிறோம்.' } },
          { lineNumber: 2, code: '    for i in range(len(arr)):', explanation: { en: 'Scan indices 0 through len(arr) - 1.', ta: '0 முதல் கடைசி குறியீடு வரை செல்கிறோம்.' } },
          { lineNumber: 3, code: '        if arr[i] == target:', explanation: { en: 'Compare current slot against target.', ta: 'தற்போதைய மதிப்பு இலக்குக்குச் சமமா எனச் சோதிக்கிறோம்.' } },
          { lineNumber: 4, code: '            return i', explanation: { en: 'Return matching index immediately.', ta: 'பொருந்தியவுடன் குறியீடு i-ஐத் திருப்புகிறோம்.' } },
          { lineNumber: 5, code: '    return -1', explanation: { en: 'Loop ended without match; return -1 sentinel.', ta: 'முழுவதும் தேடியும் கிடைக்கவில்லை எனில் -1 திருப்பப்படும்.' } },
        ],
      },
      java: {
        code: `public class Main {
    static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {14, 33, 27, 42, 19, 55, 11};
        System.out.println("Found at index: " + linearSearch(nums, 42));
    }
}`,
        output: `Found at index: 3`,
        lineExplanations: [
          { lineNumber: 3, code: 'for (int i = 0; i < arr.length; i++)', explanation: { en: 'Iterate sequentially across array bounds.', ta: 'வரிசையின் அனைத்து குறியீடுகளையும் சுழல்கிறோம்.' } },
          { lineNumber: 4, code: 'if (arr[i] == target) return i;', explanation: { en: 'Return index on first match.', ta: 'பொருந்தினால் உடனே i-ஐத் திருப்புகிறோம்.' } },
          { lineNumber: 8, code: 'return -1;', explanation: { en: 'Indicate target not present.', ta: 'இலக்கு இல்லை என்பதைக் காட்ட -1 தருகிறது.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int main() {
    int nums[] = {14, 33, 27, 42, 19, 55, 11};
    cout << "Found at index: " << linearSearch(nums, 7, 42) << endl;
    return 0;
}`,
        output: `Found at index: 3`,
        lineExplanations: [
          { lineNumber: 4, code: 'int linearSearch(int arr[], int n, int target)', explanation: { en: 'Pass array, size n, and target.', ta: 'வரிசை, அளவு n மற்றும் இலக்கை அனுப்புகிறோம்.' } },
          { lineNumber: 5, code: 'for (int i = 0; i < n; i++)', explanation: { en: 'Walk sequentially from 0 to n - 1.', ta: '0 முதல் n - 1 வரை ஒவ்வொன்றாகப் பார்க்கிறோம்.' } },
          { lineNumber: 6, code: 'if (arr[i] == target) return i;', explanation: { en: 'Return immediately if found.', ta: 'கிடைத்தவுடன் குறியீட்டைத் திருப்புகிறது.' } },
          { lineNumber: 8, code: 'return -1;', explanation: { en: 'Return -1 after full scan fails.', ta: 'கிடைக்கவில்லை எனில் -1.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(n)',
      timeWorst: 'O(n)',
      space: 'O(1)',
      metrics: [
        { label: 'Best Case', value: 'O(1)', note: { en: 'Target at index 0', ta: 'முதல் இடத்தில் இருந்தால்' } },
        { label: 'Worst Case', value: 'O(n)', note: { en: 'Target absent or at end', ta: 'கடைசியில் அல்லது இல்லாதபோது' } },
        { label: 'Space', value: 'O(1)', note: { en: 'Single index variable', ta: 'ஒற்றை சுட்டி மாறி மட்டும்' } },
      ],
      explanation: {
        en: 'In the worst case, Linear Search inspects all n elements once, giving O(n) time and O(1) space.',
        ta: 'மோசமான நிலையில் n உறுப்புகளையும் சரிபார்ப்பதால் நேரம் O(n) மற்றும் இடம் O(1) ஆகும்.',
      },
    },
    quiz: QUIZ_BANK_PART_1['linear-search'],
  },

  'binary-search': {
    topicId: 'binary-search',
    definition: {
      en: 'Binary Search is an efficient divide-and-conquer search algorithm on a SORTED array that repeatedly compares the middle element with the target and eliminates half of the remaining search range on every step.',
      ta: 'இருமத் தேடல் (Binary Search) என்பது வரிசைப்படுத்தப்பட்ட வரிசையில் நடு உறுப்பை இலக்குடன் ஒப்பிட்டு, ஒவ்வொரு படியிலும் மீதமுள்ள தேடல் பகுதியை பாதியாகக் குறைக்கும் அதிவேக தேடல் வழிமுறையாகும்.',
    },
    concept: {
      summary: {
        en: 'Maintain two boundary pointers: low and high. Compute mid = low + (high - low) // 2. If arr[mid] == target, you found it. If arr[mid] < target, discard the left half (low = mid + 1). Otherwise discard the right half (high = mid - 1).',
        ta: 'low மற்றும் high என்ற இரு எல்லைகளை வைத்து mid-ஐக் கணக்கிடுகிறோம். arr[mid] சிறியது எனில் இடது பாதியை நீக்கி low = mid + 1; பெரியது எனில் வலது பாதியை நீக்கி high = mid - 1 என மாற்றுகிறோம்.',
      },
      keyPoints: [
        {
          en: 'Prerequisite: Input MUST be sorted in monotonic order.',
          ta: 'கட்டாய நிபந்தனை: உள்ளீடு கண்டிப்பாக வரிசைப்படுத்தப்பட்டிருக்க வேண்டும்.',
        },
        {
          en: 'Logarithmic Speed O(log n): Searching 1,000,000 items takes at most ~20 comparisons!',
          ta: 'மிக வேகம் O(log n): 10 லட்சம் உறுப்புகளில் தேட வெறும் ~20 ஒப்பீடுகளே போதும்!',
        },
        {
          en: 'Loop Condition: Always use while low <= high so the last remaining element is checked.',
          ta: 'சுழற்சி நிபந்தனை: கடைசி உறுப்பையும் சோதிக்க while low <= high என எழுத வேண்டும்.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Searching a Paper Dictionary',
          ta: 'அகராதியில் சொல் தேடுவது',
        },
        description: {
          en: 'You never read page 1, 2, 3... to find "Quantum". You open near the middle; if you land on "M", you ignore the entire first half and keep halving.',
          ta: '"Quantum" என்ற சொல்லைத் தேட நடுவில் திறந்து, "M" வந்தால் முதல் பாதியை முழுமையாக விட்டுவிட்டு வலது பாதியில் தேடுவீர்கள்.',
        },
        takeaway: {
          en: 'Sorted structure unlocks halving instead of linear scanning.',
          ta: 'வரிசைப்படுத்தப்பட்ட அமைப்பு தேடும் நேரத்தை பாதியாகக் குறைக்க உதவுகிறது.',
        },
      },
      {
        title: {
          en: 'Guessing a Number (1 to 100)',
          ta: '1 முதல் 100-க்குள் எண் ஊகிக்கும் விளையாட்டு',
        },
        description: {
          en: 'If a friend says "higher" or "lower" after each guess, guessing 50 -> 75 -> 62 guarantees victory in at most 7 guesses.',
          ta: 'நண்பர் "பெரியது" அல்லது "சிறியது" எனச் சொன்னால் 50 -> 75 என நடு எண்களைச் சொல்லி 7 முயற்சிகளில் கண்டுபிடித்துவிடலாம்.',
        },
        takeaway: {
          en: 'Each feedback cuts uncertainty by 50%.',
          ta: 'ஒவ்வொரு ஒப்பீடும் சாத்தியங்களை 50% குறைக்கிறது.',
        },
      },
    ],
    visualization: {
      mode: 'binary-search',
      initialData: [5, 12, 19, 27, 34, 42, 58, 71, 89],
      initialTarget: 58,
      description: {
        en: 'See how Low, Mid, and High pointers collapse the active search window by 50% on every step.',
        ta: 'Low, Mid, High சுட்டிகள் ஒவ்வொரு படியிலும் தேடல் வரம்பை 50% எவ்வாறு சுருக்குகின்றன என்பதைப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

nums = [5, 12, 19, 27, 34, 42, 58, 71, 89]
print("Found at index:", binary_search(nums, 58))`,
        output: `Found at index: 6`,
        lineExplanations: [
          { lineNumber: 2, code: '    low, high = 0, len(arr) - 1', explanation: { en: 'Initialize active search boundaries across full sorted array.', ta: 'முழு வரிசையையும் உள்ளடக்க low, high அமைக்கிறோம்.' } },
          { lineNumber: 3, code: '    while low <= high:', explanation: { en: 'Continue while search window is non-empty.', ta: 'தேடல் வரம்பு காலியாகாத வரை தொடர்கிறோம்.' } },
          { lineNumber: 4, code: '        mid = low + (high - low) // 2', explanation: { en: 'Compute overflow-safe midpoint index.', ta: 'நடுக் குறியீட்டைப் பாதுகாப்பாகக் கணக்கிடுகிறோம்.' } },
          { lineNumber: 5, code: '        if arr[mid] == target: return mid', explanation: { en: 'Target located at midpoint!', ta: 'இலக்கு நடுவிலேயே கிடைத்துவிட்டது!' } },
          { lineNumber: 7, code: '        elif arr[mid] < target: low = mid + 1', explanation: { en: 'Discard left half including mid.', ta: 'இடது பாதியை நீக்கி low = mid + 1 ஆக்குகிறோம்.' } },
          { lineNumber: 9, code: '        else: high = mid - 1', explanation: { en: 'Discard right half including mid.', ta: 'வலது பாதியை நீக்கி high = mid - 1 ஆக்குகிறோம்.' } },
          { lineNumber: 11, code: '    return -1', explanation: { en: 'Target absent in sorted array.', ta: 'வரிசை முழுவதும் தேடியும் இல்லை எனில் -1.' } },
        ],
      },
      java: {
        code: `public class Main {
    static int binarySearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {5, 12, 19, 27, 34, 42, 58, 71, 89};
        System.out.println("Found at index: " + binarySearch(nums, 58));
    }
}`,
        output: `Found at index: 6`,
        lineExplanations: [
          { lineNumber: 4, code: 'while (low <= high)', explanation: { en: 'Inclusive bounds check.', ta: 'low மற்றும் high சமமாகும் வரை சரிபார்க்கிறது.' } },
          { lineNumber: 5, code: 'int mid = low + (high - low) / 2;', explanation: { en: 'Prevents 32-bit integer overflow.', ta: '32-பிட் Overflow வராமல் நடுக் குறியீட்டைக் கணக்கிடுகிறது.' } },
          { lineNumber: 7, code: 'if (arr[mid] < target) low = mid + 1;', explanation: { en: 'Narrow search to right subarray.', ta: 'வலது பாதியில் தேடலைச் சுருக்குகிறது.' } },
          { lineNumber: 8, code: 'else high = mid - 1;', explanation: { en: 'Narrow search to left subarray.', ta: 'இடது பாதியில் தேடலைச் சுருக்குகிறது.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int nums[] = {5, 12, 19, 27, 34, 42, 58, 71, 89};
    cout << "Found at index: " << binarySearch(nums, 9, 58) << endl;
    return 0;
}`,
        output: `Found at index: 6`,
        lineExplanations: [
          { lineNumber: 6, code: 'while (low <= high)', explanation: { en: 'Search while interval has >= 1 item.', ta: 'குறைந்தது 1 உறுப்பு இருக்கும் வரை தேடுகிறது.' } },
          { lineNumber: 7, code: 'int mid = low + (high - low) / 2;', explanation: { en: 'Overflow-safe midpoint calculation.', ta: 'பாதுகாப்பான நடுக் குறியீடு கணக்கீடு.' } },
          { lineNumber: 9, code: 'if (arr[mid] < target) low = mid + 1;', explanation: { en: 'Eliminate left half.', ta: 'இடது பாதியை நீக்குகிறது.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(log n)',
      timeWorst: 'O(log n)',
      space: 'O(1)',
      metrics: [
        { label: 'Best Case', value: 'O(1)', note: { en: 'Target is at initial mid', ta: 'முதல் நடு இடத்திலேயே இருந்தால்' } },
        { label: 'Worst Case', value: 'O(log n)', note: { en: 'Halves search window repeatedly', ta: 'ஒவ்வொரு படியிலும் பாதியாகக் குறையும்' } },
        { label: 'Space', value: 'O(1)', note: { en: 'Iterative pointers only', ta: 'low, high, mid சுட்டிகள் மட்டும்' } },
      ],
      explanation: {
        en: 'Dividing n by 2 repeatedly reaches size 1 in log₂(n) steps, making Binary Search exponentially faster than Linear Search on large sorted arrays.',
        ta: 'ஒவ்வொரு முறையும் 2-ஆல் வகுப்பதால் log₂(n) படிகளில் முடிந்துவிடும்; பெரிய வரிசைகளுக்கு மிக வேகமானது.',
      },
    },
    quiz: QUIZ_BANK_PART_1['binary-search'],
  },
};

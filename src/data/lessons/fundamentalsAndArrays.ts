import { LessonContent } from '../../types/dsa';
import { QUIZ_BANK_PART_1 } from '../quizzes/quizBankPart1';

export const FUNDAMENTALS_AND_ARRAYS_LESSONS: Record<string, LessonContent> = {
  'dsa-fundamentals': {
    topicId: 'dsa-fundamentals',
    definition: {
      en: 'Data Structures and Algorithms (DSA) is the discipline of organizing information efficiently in computer memory (Data Structures) and designing finite, step-by-step procedures to process that information quickly (Algorithms).',
      ta: 'தரவு கட்டமைப்புகள் மற்றும் வழிமுறைகள் (DSA) என்பது கணினி நினைவகத்தில் தகவல்களைத் திறமையாக ஒழுங்கமைத்துச் சேமிப்பதும் (Data Structures), அவற்றை விரைவாகச் செயல்படுத்தும் படிப்படியான விதிகளை (Algorithms) வடிவமைப்பதும் ஆகும்.',
    },
    concept: {
      summary: {
        en: 'Every software application—from search engines to banking ledgers—takes input data, transforms it in RAM, and produces output. Choosing the right data structure determines how fast you can read, insert, or search; choosing the right algorithm determines how many CPU steps are needed as data scales from 10 items to 10 million.',
        ta: 'ஒவ்வொரு மென்பொருளும் உள்ளீட்டைப் பெற்று நினைவகத்தில் செயல்படுத்தி வெளியீட்டைத் தருகிறது. சரியான தரவு கட்டமைப்பைத் தேர்ந்தெடுப்பது தரவை எவ்வளவு வேகமாக எடுக்கலாம் என்பதைத் தீர்மானிக்கிறது; சரியான வழிமுறை தரவு அதிகரிக்கும்போது எவ்வளவு குறைந்த படிகளில் முடியும் என்பதை உறுதி செய்கிறது.',
      },
      keyPoints: [
        {
          en: 'Data Structure = Storage Layout: Linear (Arrays, Linked Lists, Stacks, Queues) vs Non-Linear (Trees, Graphs).',
          ta: 'தரவு கட்டமைப்பு = சேமிப்பு வடிவம்: நேரியல் (Arrays, Stack, Queue) மற்றும் கிளை அமைப்பு (Trees, Graphs).',
        },
        {
          en: 'Algorithm = Step-by-Step Logic: Must have clear inputs, finite unambiguous steps, and a guaranteed end state.',
          ta: 'வழிமுறை = படிப்படியான தர்க்கம்: தெளிவான உள்ளீடு, வரையறுக்கப்பட்ட படிகள் மற்றும் முடிவான வெளியீடு கொண்டிருக்க வேண்டும்.',
        },
        {
          en: 'RAM works like numbered lockers: each memory slot holds data at a unique numeric address.',
          ta: 'RAM எண்ணிடப்பட்ட பெட்டிகளைப் போலச் செயல்படுகிறது: ஒவ்வொரு பெட்டிக்கும் தனி முகவரி உண்டு.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Library Shelf Organization',
          ta: 'நூலகப் புத்தக அடுக்கு',
        },
        description: {
          en: 'If 10,000 books are piled randomly on the floor, finding one book requires checking almost every book. Organizing shelves by category and call number lets you walk straight to the exact shelf in seconds.',
          ta: '10,000 புத்தகங்கள் சிதறிக் கிடந்தால் ஒன்றைத் தேட அனைத்தையும் பார்க்க வேண்டும். வகைப்படுத்தி அடுக்கி வைத்தால் சில வினாடிகளில் எடுத்துவிடலாம்.',
        },
        takeaway: {
          en: 'Organization (Data Structure) makes searching (Algorithm) dramatically faster.',
          ta: 'சரியான ஒழுங்கமைப்பு (Data Structure) தேடலை (Algorithm) மிக வேகமாக்கும்.',
        },
      },
      {
        title: {
          en: 'Ticket Queue vs Plate Stack',
          ta: 'டிக்கெட் வரிசை மற்றும் தட்டு அடுக்கு',
        },
        description: {
          en: 'At a metro station, passengers leave in the order they arrived (Queue - FIFO). In a cafeteria plate dispenser, you always lift the topmost plate first (Stack - LIFO).',
          ta: 'டிக்கெட் வரிசையில் முதலில் வந்தவர் முதலில் செல்வார் (Queue). தட்டு அடுக்கில் மேலே உள்ள தட்டே முதலில் எடுக்கப்படும் (Stack).',
        },
        takeaway: {
          en: 'Different problems demand different access rules.',
          ta: 'ஒவ்வொரு சிக்கலுக்கும் வெவ்வேறு அணுகல் விதிகள் தேவைப்படுகின்றன.',
        },
      },
    ],
    visualization: {
      mode: 'fundamentals',
      initialData: [12, 24, 36, 48, 60],
      description: {
        en: 'Watch how a single problem—finding the sum & maximum of 5 values in numbered memory slots—executes step by step.',
        ta: 'எண்ணிடப்பட்ட நினைவகப் பெட்டிகளில் உள்ள 5 மதிப்புகளின் கூட்டுத்தொகை மற்றும் அதிகபட்ச மதிப்பைக் கணினி எவ்வாறு படிப்படியாகக் கணக்கிடுகிறது என்பதைப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `scores = [12, 24, 36, 48, 60]
total = 0
highest = scores[0]

for value in scores:
    total += value
    if value > highest:
        highest = value

print("Total:", total)
print("Highest:", highest)`,
        output: `Total: 180
Highest: 60`,
        lineExplanations: [
          { lineNumber: 1, code: 'scores = [12, 24, 36, 48, 60]', explanation: { en: 'Store 5 integers sequentially in an indexed list structure.', ta: '5 முழு எண்களை ஒரு வரிசைப் பட்டியலில் சேமிக்கிறோம்.' } },
          { lineNumber: 2, code: 'total = 0', explanation: { en: 'Initialize an accumulator variable in memory.', ta: 'கூட்டுத்தொகையைச் சேமிக்க total = 0 எனத் தொடங்குகிறோம்.' } },
          { lineNumber: 3, code: 'highest = scores[0]', explanation: { en: 'Assume the first element is the maximum before scanning.', ta: 'முதல் உறுப்பே பெரியது எனத் தொடக்க மதிப்பாக வைக்கிறோம்.' } },
          { lineNumber: 5, code: 'for value in scores:', explanation: { en: 'Visit every element once from index 0 to 4.', ta: 'வரிசை முழுவதையும் ஒவ்வொன்றாகப் படிக்கிறோம்.' } },
          { lineNumber: 6, code: '    total += value', explanation: { en: 'Add each visited element into total.', ta: 'ஒவ்வொரு மதிப்பையும் total உடன் கூட்டுகிறோம்.' } },
          { lineNumber: 7, code: '    if value > highest:', explanation: { en: 'Check if the current value beats our best so far.', ta: 'தற்போதைய மதிப்பு highest-ஐ விடப் பெரியதா எனச் சரிபார்க்கிறோம்.' } },
          { lineNumber: 8, code: '        highest = value', explanation: { en: 'Update highest whenever a larger value is seen.', ta: 'பெரிய மதிப்பு கிடைத்தால் highest-ஐ மாற்றுகிறோம்.' } },
          { lineNumber: 10, code: 'print("Total:", total)', explanation: { en: 'Display the computed sum.', ta: 'கூட்டுத்தொகையைத் திரையில் அச்சிடுகிறோம்.' } },
          { lineNumber: 11, code: 'print("Highest:", highest)', explanation: { en: 'Display the maximum value found.', ta: 'கண்டறியப்பட்ட பெரிய மதிப்பை அச்சிடுகிறோம்.' } },
        ],
      },
      java: {
        code: `public class Main {
    public static void main(String[] args) {
        int[] scores = {12, 24, 36, 48, 60};
        int total = 0;
        int highest = scores[0];

        for (int value : scores) {
            total += value;
            if (value > highest) {
                highest = value;
            }
        }
        System.out.println("Total: " + total);
        System.out.println("Highest: " + highest);
    }
}`,
        output: `Total: 180
Highest: 60`,
        lineExplanations: [
          { lineNumber: 3, code: 'int[] scores = {12, 24, 36, 48, 60};', explanation: { en: 'Declare a typed contiguous integer array of length 5.', ta: '5 முழு எண்கள் கொண்ட நிலையான வரிசையை உருவாக்குகிறோம்.' } },
          { lineNumber: 4, code: 'int total = 0;', explanation: { en: 'Create a 32-bit integer accumulator.', ta: 'கூட்டுத்தொகை மாறியை 0 என அமைக்கிறோம்.' } },
          { lineNumber: 5, code: 'int highest = scores[0];', explanation: { en: 'Initialize highest using the first slot.', ta: 'முதல் உறுப்பைத் தொடக்க பெரிய மதிப்பாக வைக்கிறோம்.' } },
          { lineNumber: 7, code: 'for (int value : scores) {', explanation: { en: 'Enhanced for-loop iterates over every stored value.', ta: 'ஒவ்வொரு உறுப்பையும் வரிசையாகப் படிக்கும் சுழற்சி.' } },
          { lineNumber: 8, code: 'total += value;', explanation: { en: 'Accumulate sum in constant time per item.', ta: 'மதிப்பை total உடன் கூட்டுகிறோம்.' } },
          { lineNumber: 9, code: 'if (value > highest) highest = value;', explanation: { en: 'Update maximum if current value is larger.', ta: 'பெரிய மதிப்பு எனில் highest-ஐ புதுப்பிக்கிறோம்.' } },
          { lineNumber: 13, code: 'System.out.println("Total: " + total);', explanation: { en: 'Print computed total to standard output.', ta: 'மொத்த மதிப்பை வெளியிடுகிறோம்.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

int main() {
    int scores[5] = {12, 24, 36, 48, 60};
    int total = 0;
    int highest = scores[0];

    for (int i = 0; i < 5; i++) {
        total += scores[i];
        if (scores[i] > highest) {
            highest = scores[i];
        }
    }
    cout << "Total: " << total << endl;
    cout << "Highest: " << highest << endl;
    return 0;
}`,
        output: `Total: 180
Highest: 60`,
        lineExplanations: [
          { lineNumber: 5, code: 'int scores[5] = {12, 24, 36, 48, 60};', explanation: { en: 'Allocate 5 contiguous 4-byte integers on the stack.', ta: 'நினைவகத்தில் 5 முழு எண்களைத் தொடர்ச்சியாக ஒதுக்குகிறோம்.' } },
          { lineNumber: 6, code: 'int total = 0;', explanation: { en: 'Initialize running sum.', ta: 'கூட்டுத்தொகையை 0 எனத் தொடங்குகிறோம்.' } },
          { lineNumber: 9, code: 'for (int i = 0; i < 5; i++) {', explanation: { en: 'Step index i from 0 through 4.', ta: 'குறியீடு i-ஐ 0 முதல் 4 வரை நகர்த்துகிறோம்.' } },
          { lineNumber: 10, code: 'total += scores[i];', explanation: { en: 'Read scores[i] in O(1) and add to total.', ta: 'scores[i] மதிப்பை எடுத்து total உடன் கூட்டுகிறோம்.' } },
          { lineNumber: 11, code: 'if (scores[i] > highest) highest = scores[i];', explanation: { en: 'Track maximum element seen so far.', ta: 'மிகப்பெரிய மதிப்பைப் புதுப்பிக்கிறோம்.' } },
          { lineNumber: 15, code: 'cout << "Total: " << total << endl;', explanation: { en: 'Output final results.', ta: 'இறுதி விடையை அச்சிடுகிறோம்.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(n)',
      timeAverage: 'O(n)',
      timeWorst: 'O(n)',
      space: 'O(1)',
      metrics: [
        { label: 'Time Complexity', value: 'O(n)', note: { en: 'Single pass over n elements', ta: 'n உறுப்புகளை ஒரே ஒரு முறை கடத்தல்' } },
        { label: 'Auxiliary Space', value: 'O(1)', note: { en: 'Only total and highest variables', ta: 'total மற்றும் highest மாறிகள் மட்டுமே' } },
      ],
      explanation: {
        en: 'Because the algorithm inspects every item once, runtime scales linearly with n — O(n) — while extra memory stays fixed at O(1).',
        ta: 'ஒவ்வொரு உறுப்பையும் ஒருமுறை மட்டுமே பார்ப்பதால் நேரம் O(n) ஆகவும், கூடுதல் நினைவகம் மாறாமல் O(1) ஆகவும் இருக்கும்.',
      },
    },
    quiz: QUIZ_BANK_PART_1['dsa-fundamentals'],
  },

  arrays: {
    topicId: 'arrays',
    definition: {
      en: 'An Array is a linear data structure that stores a collection of elements in contiguous (side-by-side) memory locations, allowing instant O(1) access to any element using its numeric index starting at 0.',
      ta: 'வரிசை (Array) என்பது ஒரே மாதிரியான தரவுகளைத் தொடர்ச்சியான நினைவக இடங்களில் சேமிக்கும் நேரியல் தரவு கட்டமைப்பாகும். 0-இல் தொடங்கும் குறியீட்டு எண் (Index) மூலம் எந்த உறுப்பையும் உடனடியாக O(1) நேரத்தில் அணுக முடியும்.',
    },
    concept: {
      summary: {
        en: 'Because elements sit back-to-back in RAM without gaps, the CPU computes the exact address of arr[i] with simple arithmetic: base_address + i × element_size. This makes reading/updating by index instantaneous, while inserting or deleting in the middle requires shifting elements.',
        ta: 'உறுப்புகள் இடைவெளியின்றி அடுத்தடுத்து அடுக்கப்பட்டிருப்பதால், base + i × size என்ற எளிய கணக்கீட்டில் arr[i] முகவரியை உடனே அறியலாம். ஆனால் நடுவில் சேர்க்கவோ நீக்கவோ மற்ற உறுப்புகளை நகர்த்த வேண்டும்.',
      },
      keyPoints: [
        {
          en: '0-Based Indexing: Valid indices for length n range from 0 to n - 1.',
          ta: '0-அடிப்படை குறியீடு: நீளம் n எனில் குறியீடுகள் 0 முதல் n - 1 வரை இருக்கும்.',
        },
        {
          en: 'Random Access O(1): Reading arr[4] is just as fast as reading arr[0].',
          ta: 'உடனடி அணுகல் O(1): arr[0]-ஐ எடுக்கும் அதே வேகத்தில் arr[4]-ஐயும் எடுக்கலாம்.',
        },
        {
          en: 'Insert / Delete Shift O(n): Shifting neighbors preserves contiguous layout.',
          ta: 'சேர்த்தல் / நீக்கல் O(n): நடுவில் மாற்றும்போது அடுத்த உறுப்புகளை நகர்த்த வேண்டும்.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'Train Coaches Numbered 0 to 9',
          ta: 'ரயில் பெட்டிகள் (0 முதல் 9 வரை)',
        },
        description: {
          en: 'Every coach is attached sequentially on the same track. If you know the starting point and coach length, you know immediately where Coach #7 stands.',
          ta: 'ஒரே தண்டவாளத்தில் பெட்டிகள் தொடர்ச்சியாக இணைக்கப்பட்டுள்ளன. 7-ஆவது பெட்டி எங்கே உள்ளது என்பதை உடனே கணக்கிடலாம்.',
        },
        takeaway: {
          en: 'Contiguous placement enables instant direct indexing.',
          ta: 'தொடர்ச்சியான அமைப்பு உடனடி நேரடி அணுகலைத் தருகிறது.',
        },
      },
      {
        title: {
          en: 'Digital Image Pixels Grid',
          ta: 'டிஜிட்டல் படத்தின் பிக்சல்கள்',
        },
        description: {
          en: 'A photo is stored as a contiguous array of RGB pixel values so graphics cards can render any coordinate instantly.',
          ta: 'ஒரு புகைப்படம் RGB பிக்சல்களின் தொடர்ச்சியான வரிசையாகச் சேமிக்கப்படுவதால் திரை உடனடியாகக் காட்டுகிறது.',
        },
        takeaway: {
          en: 'Arrays power high-speed graphics, audio buffers, and tabular data.',
          ta: 'படங்கள், ஒலி மற்றும் அட்டவணைத் தரவுகளுக்கு வரிசைகள் அடிப்படையானவை.',
        },
      },
    ],
    visualization: {
      mode: 'array',
      initialData: [15, 28, 42, 19, 64, 37],
      description: {
        en: 'Explore index-based O(1) reads, element updates, and how inserting/reversing shifts contiguous memory slots.',
        ta: 'குறியீடு மூலம் O(1) வாசிப்பு, மதிப்பு மாற்றம் மற்றும் உறுப்புகளைத் தலைகீழாக்கும் போது நினைவகப் பெட்டிகள் எவ்வாறு மாறுகின்றன என்பதைப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `arr = [15, 28, 42, 19, 64, 37]
print("Index 2:", arr[2])

# Reverse in place using two pointers
left, right = 0, len(arr) - 1
while left < right:
    arr[left], arr[right] = arr[right], arr[left]
    left += 1
    right -= 1

print("Reversed:", arr)`,
        output: `Index 2: 42
Reversed: [37, 64, 19, 42, 28, 15]`,
        lineExplanations: [
          { lineNumber: 1, code: 'arr = [15, 28, 42, 19, 64, 37]', explanation: { en: 'Create an array of 6 integers.', ta: '6 முழு எண்கள் கொண்ட வரிசையை உருவாக்குகிறோம்.' } },
          { lineNumber: 2, code: 'print("Index 2:", arr[2])', explanation: { en: 'Read index 2 directly in O(1) time.', ta: 'குறியீடு 2-இல் உள்ள மதிப்பை O(1) நேரத்தில் எடுக்கிறோம்.' } },
          { lineNumber: 5, code: 'left, right = 0, len(arr) - 1', explanation: { en: 'Place pointers at the first and last indices.', ta: 'முதல் மற்றும் கடைசி குறியீடுகளில் இரு சுட்டிகளை வைக்கிறோம்.' } },
          { lineNumber: 6, code: 'while left < right:', explanation: { en: 'Loop until pointers meet in the middle.', ta: 'இரு சுட்டிகளும் நடுவில் சந்திக்கும் வரை சுழல்கிறோம்.' } },
          { lineNumber: 7, code: '    arr[left], arr[right] = arr[right], arr[left]', explanation: { en: 'Swap outer pair in place.', ta: 'இடது மற்றும் வலது மதிப்புகளை இடமாற்றுகிறோம்.' } },
          { lineNumber: 8, code: '    left += 1; right -= 1', explanation: { en: 'Move both pointers inward.', ta: 'இரு சுட்டிகளையும் உள்நோக்கி நகர்த்துகிறோம்.' } },
          { lineNumber: 11, code: 'print("Reversed:", arr)', explanation: { en: 'Print the reversed array.', ta: 'தலைகீழான வரிசையை அச்சிடுகிறோம்.' } },
        ],
      },
      java: {
        code: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] arr = {15, 28, 42, 19, 64, 37};
        System.out.println("Index 2: " + arr[2]);

        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        System.out.println("Reversed: " + Arrays.toString(arr));
    }
}`,
        output: `Index 2: 42
Reversed: [37, 64, 19, 42, 28, 15]`,
        lineExplanations: [
          { lineNumber: 5, code: 'int[] arr = {15, 28, 42, 19, 64, 37};', explanation: { en: 'Initialize contiguous Java int array.', ta: 'ஜாவா முழு எண் வரிசையை உருவாக்குகிறோம்.' } },
          { lineNumber: 6, code: 'System.out.println("Index 2: " + arr[2]);', explanation: { en: 'O(1) direct index lookup.', ta: 'குறியீடு 2-ஐ உடனடியாகப் படிக்கிறோம்.' } },
          { lineNumber: 8, code: 'int left = 0, right = arr.length - 1;', explanation: { en: 'Initialize boundary indices.', ta: 'இரு முனைக் குறியீடுகளை அமைக்கிறோம்.' } },
          { lineNumber: 10, code: 'int temp = arr[left]; ...', explanation: { en: 'Three-step swap using temp.', ta: 'temp மாறி மூலம் மதிப்புகளை இடமாற்றுகிறோம்.' } },
          { lineNumber: 16, code: 'System.out.println("Reversed: " + Arrays.toString(arr));', explanation: { en: 'Print final reversed array.', ta: 'தலைகீழான வரிசையை வெளியிடுகிறோம்.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
using namespace std;

int main() {
    int arr[6] = {15, 28, 42, 19, 64, 37};
    cout << "Index 2: " << arr[2] << endl;

    int left = 0, right = 5;
    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }
    cout << "Reversed: [";
    for (int i = 0; i < 6; i++) {
        cout << arr[i] << (i < 5 ? ", " : "");
    }
    cout << "]" << endl;
    return 0;
}`,
        output: `Index 2: 42
Reversed: [37, 64, 19, 42, 28, 15]`,
        lineExplanations: [
          { lineNumber: 5, code: 'int arr[6] = {15, 28, 42, 19, 64, 37};', explanation: { en: 'Allocate fixed contiguous array of 6 ints.', ta: '6 முழு எண்களுக்கான வரிசையை ஒதுக்குகிறோம்.' } },
          { lineNumber: 6, code: 'cout << "Index 2: " << arr[2] << endl;', explanation: { en: 'Instant O(1) index access.', ta: 'நேரடியாக arr[2]-ஐ அச்சிடுகிறோம்.' } },
          { lineNumber: 10, code: 'swap(arr[left], arr[right]);', explanation: { en: 'Built-in C++ swap exchanges elements in place.', ta: 'இரு மதிப்புகளையும் இடத்திலேயே மாற்றுகிறோம்.' } },
          { lineNumber: 15, code: 'for (int i = 0; i < 6; i++) ...', explanation: { en: 'Traverse and print all 6 elements.', ta: 'அனைத்து 6 உறுப்புகளையும் வரிசையாக அச்சிடுகிறோம்.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(1) access',
      timeAverage: 'O(n) traversal',
      timeWorst: 'O(n) insert/delete',
      space: 'O(1) auxiliary',
      metrics: [
        { label: 'Index Access', value: 'O(1)', note: { en: 'Direct address calculation', ta: 'நேரடி முகவரி கணக்கீடு' } },
        { label: 'Insert at Start', value: 'O(n)', note: { en: 'Must shift n elements right', ta: 'n உறுப்புகளை வலப்புறம் நகர்த்த வேண்டும்' } },
        { label: 'In-Place Reverse', value: 'O(n) · O(1) space', note: { en: 'Two-pointer swap without copies', ta: 'புதிய வரிசை இல்லாமல் இடமாற்றம்' } },
      ],
      explanation: {
        en: 'Arrays excel at O(1) random reads/writes by index, while structural shifts (insert/delete at front or middle) cost O(n).',
        ta: 'குறியீடு மூலம் O(1) வேகத்தில் வாசிப்பது வரிசையின் பலம்; இடையில் சேர்க்கவோ நீக்கவோ O(n) நகர்வுகள் தேவை.',
      },
    },
    quiz: QUIZ_BANK_PART_1['arrays'],
  },

  strings: {
    topicId: 'strings',
    definition: {
      en: 'A String is a contiguous sequence of characters (letters, digits, symbols) stored using numeric character encodings like ASCII or Unicode, supporting indexing, slicing, searching, and pattern checks.',
      ta: 'சரம் (String) என்பது எழுத்துக்கள், எண்கள் மற்றும் குறியீடுகளின் தொடர்ச்சியான வரிசையாகும். ASCII அல்லது Unicode எண் குறியீடுகள் மூலம் சேமிக்கப்பட்டு குறியீட்டெண் அணுகல், சரிபார்ப்பு மற்றும் தேடலுக்குப் பயன்படுகிறது.',
    },
    concept: {
      summary: {
        en: 'Strings behave closely like character arrays, with one critical distinction in Python and Java: they are immutable (cannot be modified character-by-character in place). Two-pointer comparisons allow O(n) palindrome verification in O(1) space.',
        ta: 'சரங்கள் எழுத்து வரிசைகளைப் போலவே செயல்படுகின்றன; ஆனால் Python மற்றும் Java-வில் அவை மாற்ற முடியாதவை (Immutable). இரு சுட்டிகளைப் பயன்படுத்தி O(n) நேரத்தில் பாலிண்ட்ரோம் போன்றவற்றைச் சரிபார்க்கலாம்.',
      },
      keyPoints: [
        {
          en: 'Character Encoding: Each character maps to an integer code (e.g., "A" = 65, "a" = 97 in ASCII).',
          ta: 'எழுத்து குறியாக்கம்: ஒவ்வொரு எழுத்துக்கும் ஒரு எண் உண்டு (எ.கா: ASCII-இல் "A" = 65).',
        },
        {
          en: 'Immutability (Python/Java): Building strings inside a loop with += costs O(n²); use join() or StringBuilder for O(n).',
          ta: 'மாற்ற முடியாத தன்மை: சுழற்சியில் += செய்வதை விட join() அல்லது StringBuilder பயன்படுத்துவதே O(n) வேகம் தரும்.',
        },
        {
          en: 'Palindrome Check: Compare characters from left and right moving inward in O(n) time and O(1) space.',
          ta: 'பாலிண்ட்ரோம் சரிபார்ப்பு: இடது-வலது முனைகளிலிருந்து ஒப்பிட்டு O(1) இடத்தில் அறியலாம்.',
        },
      ],
    },
    realWorldExamples: [
      {
        title: {
          en: 'DNA Genetic Sequences',
          ta: 'மரபணு (DNA) வரிசைகள்',
        },
        description: {
          en: 'Biologists represent DNA strands as massive strings over the 4-letter alphabet {A, C, G, T} to detect gene mutations.',
          ta: 'மருத்துவ ஆய்வாளர்கள் DNA இழைகளை A, C, G, T என்ற 4 எழுத்து சரங்களாகக் கொண்டு ஆய்வு செய்கிறார்கள்.',
        },
        takeaway: {
          en: 'String matching powers bioinformatics and medical diagnostics.',
          ta: 'சரப் பொருத்த வழிமுறைகள் உயிரியல் ஆய்வில் முக்கியப் பங்கு வகிக்கின்றன.',
        },
      },
      {
        title: {
          en: 'Username & Password Validators',
          ta: 'கடவுச்சொல் மற்றும் மின்னஞ்சல் சரிபார்ப்பு',
        },
        description: {
          en: 'Every signup form scans your input string character-by-character to verify length, uppercase letters, digits, and "@" symbols.',
          ta: 'உள்நுழைவுப் படிவங்கள் உங்கள் கடவுச்சொல் மற்றும் மின்னஞ்சலை எழுத்து வாரியாகச் சரிபார்க்கின்றன.',
        },
        takeaway: {
          en: 'Linear character scans protect user accounts daily.',
          ta: 'எழுத்து வரிசைப் பரிசோதனை அன்றாடப் பாதுகாப்பில் உதவுகிறது.',
        },
      },
    ],
    visualization: {
      mode: 'string',
      initialData: [82, 65, 68, 65, 82],
      initialText: 'RADAR',
      description: {
        en: 'Watch two pointers verify whether "RADAR" reads identically forward and backward, character by character.',
        ta: '"RADAR" என்ற சரம் இரு திசைகளிலும் ஒரே மாதிரி உள்ளதா என்பதை இரு சுட்டிகள் எவ்வாறு சோதிக்கின்றன எனப் பாருங்கள்.',
      },
    },
    programs: {
      python: {
        code: `def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    return True

word = "RADAR"
print(word, "is palindrome:", is_palindrome(word))`,
        output: `RADAR is palindrome: True`,
        lineExplanations: [
          { lineNumber: 1, code: 'def is_palindrome(text):', explanation: { en: 'Define a function accepting a string.', ta: 'ஒரு சரத்தை உள்ளீடாகப் பெறும் செயல்பாடு.' } },
          { lineNumber: 2, code: '    left, right = 0, len(text) - 1', explanation: { en: 'Start pointers at the first and last characters.', ta: 'முதல் மற்றும் கடைசி எழுத்துக்களில் சுட்டிகளை வைக்கிறோம்.' } },
          { lineNumber: 3, code: '    while left < right:', explanation: { en: 'Continue until pointers cross.', ta: 'சுட்டிகள் கடக்கும் வரை சரிபார்க்கிறோம்.' } },
          { lineNumber: 4, code: '        if text[left] != text[right]:', explanation: { en: 'Mismatch proves it cannot be a palindrome.', ta: 'எழுத்துக்கள் பொருந்தாவிட்டால் False என உடனே நிறுத்தலாம்.' } },
          { lineNumber: 5, code: '            return False', explanation: { en: 'Return False immediately on mismatch.', ta: 'பொருந்தாதவுடன் False திருப்பப்படும்.' } },
          { lineNumber: 8, code: '    return True', explanation: { en: 'All outer pairs matched!', ta: 'அனைத்து ஜோடிகளும் பொருந்தியதால் True.' } },
        ],
      },
      java: {
        code: `public class Main {
    static boolean isPalindrome(String text) {
        int left = 0, right = text.length() - 1;
        while (left < right) {
            if (text.charAt(left) != text.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        String word = "RADAR";
        System.out.println(word + " is palindrome: " + isPalindrome(word));
    }
}`,
        output: `RADAR is palindrome: true`,
        lineExplanations: [
          { lineNumber: 3, code: 'int left = 0, right = text.length() - 1;', explanation: { en: 'Track outer indices using length().', ta: 'இரு முனைக் குறியீடுகளை அமைக்கிறோம்.' } },
          { lineNumber: 5, code: 'if (text.charAt(left) != text.charAt(right))', explanation: { en: 'Compare characters with charAt().', ta: 'charAt() மூலம் எழுத்துக்களை ஒப்பிடுகிறோம்.' } },
          { lineNumber: 11, code: 'return true;', explanation: { en: 'Return true if loop finishes cleanly.', ta: 'அனைத்தும் பொருந்தினால் true.' } },
        ],
      },
      cpp: {
        code: `#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string& text) {
    int left = 0, right = (int)text.length() - 1;
    while (left < right) {
        if (text[left] != text[right]) return false;
        left++;
        right--;
    }
    return true;
}

int main() {
    string word = "RADAR";
    cout << word << " is palindrome: " << (isPalindrome(word) ? "true" : "false") << endl;
    return 0;
}`,
        output: `RADAR is palindrome: true`,
        lineExplanations: [
          { lineNumber: 5, code: 'bool isPalindrome(const string& text) {', explanation: { en: 'Pass string by const reference to avoid copying O(n) memory.', ta: 'நகல் எடுக்காமல் குறிப்பு மூலம் சரத்தை அனுப்புகிறோம்.' } },
          { lineNumber: 8, code: 'if (text[left] != text[right]) return false;', explanation: { en: 'Early exit on first mismatch.', ta: 'முதல் வேறுபாட்டிலேயே false எனத் திருப்புகிறது.' } },
          { lineNumber: 12, code: 'return true;', explanation: { en: 'All character pairs matched.', ta: 'எல்லா எழுத்துக்களும் பொருந்தின.' } },
        ],
      },
    },
    complexity: {
      timeBest: 'O(1) early mismatch',
      timeAverage: 'O(n)',
      timeWorst: 'O(n)',
      space: 'O(1)',
      metrics: [
        { label: 'Time Complexity', value: 'O(n)', note: { en: 'At most n / 2 character comparisons', ta: 'அதிகபட்சம் n / 2 ஒப்பீடுகள்' } },
        { label: 'Auxiliary Space', value: 'O(1)', note: { en: 'Only left and right indices', ta: 'left, right சுட்டிகள் மட்டுமே' } },
      ],
      explanation: {
        en: 'Two-pointer string scanning checks at most half the characters (n/2 = O(n)) without allocating a reversed copy (O(1) space).',
        ta: 'புதிய சரம் உருவாக்காமல் (O(1) இடம்) அதிகபட்சம் பாதி எழுத்துக்களை மட்டுமே ஒப்பிட்டு O(n) நேரத்தில் முடிக்கிறது.',
      },
    },
    quiz: QUIZ_BANK_PART_1['strings'],
  },
};

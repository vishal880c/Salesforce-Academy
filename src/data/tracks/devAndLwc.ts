import { CurriculumModule, SyntaxExample } from '../../types/academy';

interface DevSeed {
  id: string;
  trackId: 'developer' | 'lwc';
  trackTitle: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  coreConcepts: string[];
  keyRules: string[];
  topicGroups?: { heading: string; points: string[] }[];
  customTheory?: string[];
  syntaxTitle: string;
  syntaxLang: SyntaxExample['language'];
  syntaxCode: string;
  syntaxExplanation: string;
  extraSyntaxExamples?: SyntaxExample[];
  company: string;
  scenarioProblem: string;
  scenarioSolution: string;
  scenarioOutcome: string;
  demoSteps: string[];
  mistakes: string[];
  interviewQ1: [string, string];
  interviewQ2: [string, string];
  interviewQ3: [string, string];
  assignmentTask: string;
  deliverable: string;
}

function hydrateDevModule(s: DevSeed): CurriculumModule {
  return {
    id: s.id,
    trackId: s.trackId,
    trackTitle: s.trackTitle,
    order: s.order,
    title: s.title,
    estimatedMinutes: s.estimatedMinutes,
    level: s.level,
    introduction: `${s.summary} In production Salesforce engineering, mastering ${s.title} ensures clean architecture, governor-limit resilience, and high test coverage.`,
    objectives: [
      `Master the syntax, execution lifecycle, and memory/governor behavior of ${s.title}.`,
      `Write bulkified, secure, and testable code implementing ${s.title}.`,
      `Identify subtle runtime bugs and answer senior developer interview questions on ${s.title}.`,
    ],
    theory: s.customTheory ?? [
      `${s.summary} Within the Lightning Platform runtime, ${s.title} compiles down to strongly-typed bytecode (for Apex) or standards-based Web Components running inside Shadow DOM / Lightning Web Security (for LWC).`,
      `Core engineering mechanics: ${s.coreConcepts.join(' ')}`,
      `Production architecture rules: ${s.keyRules.join(' ')}`,
    ],
    topicNotes: s.topicGroups ?? [
      { heading: 'Engineering Fundamentals', points: s.coreConcepts },
      { heading: 'Governor & Security Rules', points: s.keyRules },
    ],
    syntaxExamples: [
      {
        title: s.syntaxTitle,
        language: s.syntaxLang,
        code: s.syntaxCode,
        explanation: s.syntaxExplanation,
      },
      ...(s.extraSyntaxExamples ?? []),
    ],
    realWorldScenario: {
      company: s.company,
      challenge: s.scenarioProblem,
      solution: s.scenarioSolution,
      outcome: s.scenarioOutcome,
    },
    practicalDemo: s.demoSteps,
    commonMistakes: s.mistakes,
    interviewQuestions: [
      { question: s.interviewQ1[0], answer: s.interviewQ1[1], level: 'Junior' },
      { question: s.interviewQ2[0], answer: s.interviewQ2[1], level: 'Mid' },
      { question: s.interviewQ3[0], answer: s.interviewQ3[1], level: 'Senior' },
    ],
    assignment: {
      title: `${s.title} Coding Lab`,
      instructions: s.assignmentTask,
      expectedDeliverable: s.deliverable,
    },
    assessmentTopics: [s.title, ...s.coreConcepts.slice(0, 2)],
  };
}

const DEVELOPER_SEEDS: DevSeed[] = [
  {
    id: 'dev-apex-intro',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 1,
    title: 'Apex Basics — Syntax, Variables, Operators, If/Else & Loops',
    estimatedMinutes: 45,
    level: 'Beginner',
    summary:
      'Apex is Salesforce’s strongly-typed, object-oriented, case-insensitive proprietary language compiled on Lightning Platform servers—featuring Java-like syntax, Variables, Operators, If/Else control flow, Loops, Collections, OOP Classes, and Exception Handling.',
    customTheory: [
      '**What is Apex?** Apex is a strongly-typed, object-oriented programming language executed natively inside Salesforce’s multi-tenant cloud runtime. It looks like Java, runs inside Salesforce transactions with native **SOQL** and **DML** support, and automatically compiles into bytecode guarded by multi-tenant **Governor Limits**.',
      '**Apex Syntax, Variables & Operators**: Every statement ends with a semicolon `;`, blocks use `{ }`, and identifiers/keywords are **case-insensitive** (`String` == `string`). Variables require explicit types (`Integer count = 0;`, `Decimal price = 49.99;`, `Boolean isVip = true;`) and support arithmetic (`+`, `-`, `*`, `/`), comparison (`==`, `!=`, `<`, `>`), logical (`&&`, `||`, `!`), ternary (`a > b ? x : y`), and null-safe (`?.`, `??`) operators.',
      '**Control Flow (`if/else`, `switch`, and Loops)**: Branch business rules with `if / else if / else` or `switch on val`, and process lists using traditional `for (Integer i = 0; i < n; i++)`, collection **`for-each`** (`for (Account a : accList)`), `while`, and `do-while` loops with `break` and `continue`.',
    ],
    coreConcepts: [
      'What is Apex & Syntax: Server-compiled, case-insensitive OOP language with native `[SELECT ...]` SOQL and `insert/update` DML.',
      'Variables, Data Types & Operators: Explicit typing (`String`, `Integer`, `Decimal`, `Boolean`, `Id`, `Date`, `SObject`), arithmetic, logical (`&&`, `||`, `!`), and safe navigation (`?.`, `??`).',
      'Control Flow (`if / else` & Loops): Conditional branching (`if/else`, `switch on`) and 4 loop types (`for`, `for-each`, `while`, `do-while`)—always keeping SOQL/DML outside loops.',
    ],
    keyRules: [
      'Always declare class sharing mode explicitly (`public with sharing class ...`) so Apex respects Organization-Wide Defaults and Sharing Rules.',
      'Never execute SOQL or DML inside ANY loop (`for` / `while`), and maintain >= 75% overall Apex test coverage before Production deployment.',
    ],
    topicGroups: [
      {
        heading: 'What is Apex, Syntax, Variables & Operators',
        points: [
          '**What is Apex?**: Salesforce’s proprietary backend language compiled and executed directly on Salesforce app servers whenever Triggers, Flows (Invocable Actions), Batch jobs, or `@AuraEnabled` LWC controllers run. Runs in **System Mode** by default unless `with sharing` + `WITH USER_MODE` are enforced.',
          '**Apex Syntax Basics**: Statements end with `;`, code blocks live inside `{ ... }`, comments use `// single-line` or `/* multi-line */`, and keywords/types are **case-insensitive** (`Account`, `account`, `ACCOUNT` are identical—though `Map<String, ...>` keys and `Set<String>` items are case-sensitive!).',
          '**Variables & Scope**: Strongly typed declaration (`Datatype varName = initialValue;`, e.g., `String tier = \'Gold\';`, `final Decimal TAX_RATE = 0.18;`). Uninitialized variables default to **`null`** (NOT `0` or `false`!), so always initialize numbers/booleans to prevent `NullPointerException`.',
          '**Operators**: Arithmetic (`+`, `-`, `*`, `/`, `++`, `--`), Assignment (`=`, `+=`, `-=`), Comparison (`==`, `!=`, `===` exact memory reference, `<`, `<=`, `>`, `>=`), Logical (`&&`, `||`, `!`), Ternary (`condition ? valA : valB`), Safe Navigation (`acc?.Owner?.Name`), and Null Coalescing (`val ?? \'Default\'`).',
        ],
      },
      {
        heading: 'Control Flow: If / Else, Switch & Loops',
        points: [
          '**`if / else if / else` & `switch on`**: Conditional branching evaluates boolean expressions (`if (amount >= 100000 && rating == \'Hot\') { ... } else if (amount >= 25000) { ... } else { ... }`). Modern Apex also offers clean **`switch on`** statements matching `Enum`, `Integer`, `String`, or `Trigger.operationType`.',
          '**`for` Loops (Counter & Enhanced For-Each)**: Standard index loop `for (Integer i = 0; i < items.size(); i++)` tracks index `i`, while Enhanced **For-Each** `for (Account acc : accountList) { ... }` is cleaner and safer for iterating Lists/Sets.',
          '**`while` & `do-while` Loops (+ `break` / `continue`)**: `while (cond)` checks before executing; `do { ... } while (cond);` runs at least once. Use `continue` to skip to the next iteration or `break` to exit early.',
          '**Apex Roadmap Preview**: Once you master syntax, variables, operators, `if/else`, and loops here, **Module 2** covers Classes/Objects/Methods/Constructors/Static, **Modules 3–5** cover Data Types & Lists/Sets/Maps, **Module 9** covers SOQL & DML in Apex, and **Module 21** covers Exception Handling (`try/catch/finally`).',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Variables, Operators, If/Else & Switch on Control Flow',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class LeadScoringService {
    public static String evaluateTier(Decimal dealAmount, String industry, Boolean hasExecutiveSponsor) {
        if (dealAmount == null || dealAmount <= 0) {
            return 'Unqualified';
        }

        // Ternary & Logical Operators (&&, ||, ??)
        String safeIndustry = industry ?? 'Other';
        Decimal multiplier = (safeIndustry == 'Finance' || safeIndustry == 'Healthcare') ? 1.25 : 1.0;
        Decimal weightedScore = dealAmount * multiplier;

        if (weightedScore >= 100000 && hasExecutiveSponsor) {
            return 'Enterprise Platinum';
        } else if (weightedScore >= 25000) {
            return 'Mid-Market Gold';
        } else {
            return 'SMB Standard';
        }
    }
}`,
    syntaxExplanation:
      'Demonstrates null-coalescing (`??`), ternary assignment (`?:`), logical `&&`/`||`, and multi-branch `if / else if / else` inside a `with sharing` class.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: All 4 Apex Loops (Index For, For-Each, While, Do-While)',
        language: 'apex',
        code: `public with sharing class LoopPatternsDemo {
    public static Decimal sumQualifyingAmounts(List<Opportunity> opps) {
        Decimal total = 0; // Always initialize primitives to avoid NullPointerException!

        // 1. Enhanced For-Each Loop (preferred for Lists/Sets)
        for (Opportunity o : opps) {
            if (o.Amount == null || o.Amount <= 0) continue; // skip blanks
            total += o.Amount;
        }

        // 2. Traditional Index For Loop
        for (Integer i = 0; i < opps.size(); i++) {
            if (i >= 5) break; // inspect top 5 only
            System.debug('Top Deal #' + i + ': ' + opps[i].Name);
        }

        // 3. While & Do-While Loops
        Integer retry = 0;
        while (retry < 2) {
            retry++;
        }
        return total;
    }
}`,
        explanation:
          'Initializes `Decimal total = 0` safely and illustrates `for-each` with `continue`, indexed `for` with `break`, and `while`.',
      },
    ],
    company: 'TechNova Solutions',
    scenarioProblem:
      'A junior developer left `Decimal bonus;` uninitialized (`null`) and mixed `=` instead of `==` logic, causing frequent `NullPointerException` failures during Opportunity discount calculations.',
    scenarioSolution:
      'Standardized primitives with default values, safe `?.` / `??` operators, explicit `with sharing`, and clean `if/else` + `for-each` loop patterns.',
    scenarioOutcome:
      'Eliminated runtime NullPointerExceptions and achieved 96% unit test pass rate.',
    demoSteps: [
      'Run the `LeadScoringService` example in the Coding Playground Apex Editor.',
      'Test what happens when `Decimal x;` is used before assigning `0` (`NullPointerException`).',
      'Experiment with `for-each`, `continue`, `break`, and `switch on` statements.',
    ],
    mistakes: [
      'Forgetting that **uninitialized primitives default to `null`** (`Integer count; count++;` throws `NullPointerException`!).',
      'Comparing two `String` variables with `==` thinking it is case-sensitive (`\'Admin\' == \'admin\'` is `TRUE` in Apex; use `.equals()` for case-sensitive checks!).',
      'Putting SOQL or DML inside a `for` or `while` loop.',
    ],
    interviewQ1: [
      'What is Apex and why is it called a strongly-typed, multi-tenant language?',
      'Apex is Salesforce’s Java-like backend OOP language compiled on Lightning Platform servers. Every variable must declare an explicit data type, and Salesforce enforces strict Governor Limits (`100` SOQL, `150` DML, `10s` CPU) so no single tenant can monopolize shared hardware.',
    ],
    interviewQ2: [
      'Are `String` comparisons with `==` case-sensitive in Apex?',
      'No! `\'Apex\' == \'apex\'` evaluates to **`true`**. To perform a case-sensitive comparison, call `strA.equals(strB)` (and remember `Set<String>` and `Map<String, ...>` keys ARE case-sensitive!).',
    ],
    interviewQ3: [
      'What do the `?.` Safe Navigation and `??` Null Coalescing operators do in Apex?',
      '`?.` short-circuits to `null` if any link in a chain is null (preventing `NullPointerException`, e.g., `contact?.Account?.Name`), while `??` supplies a fallback default when the left side is `null` (`input ?? \'Default\'`).',
    ],
    assignmentTask:
      'Write an `InvoiceCalculator` class using variables, arithmetic/ternary operators, `if/else`, and a `for-each` loop that computes total line items, applies tiered discounts, and returns a formatted summary.',
    deliverable: 'Apex class source + sample anonymous execution call.',
  },
  {
    id: 'dev-classes-objects',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 2,
    title: 'Classes, Objects, Methods, Constructors & Static Methods',
    estimatedMinutes: 40,
    level: 'Beginner',
    summary:
      'Master Object-Oriented Programming (OOP) in Apex: writing `public`/`private`/`global` Classes, instantiating Objects with `new`, overloading Constructors (`this`), defining Instance vs `static` Methods, Interfaces, and inner Wrapper DTOs.',
    customTheory: [
      '**Classes & Objects**: A **Class** is a reusable blueprint containing member variables (fields/properties) and functions (methods). An **Object** is a concrete runtime instance created with the `new` keyword (e.g., `DiscountCalculator calc = new DiscountCalculator(0.15);`). Top-level classes use `public`, `private`, or `global` along with sharing keywords (`with sharing`, `without sharing`, `inherited sharing`).',
      '**Constructors & `this` Keyword**: A **Constructor** has the exact same name as its class and no return type (`public DiscountCalculator(Decimal rate) { this.rate = rate; }`). If you write zero constructors, Apex provides an invisible no-arg default constructor; once you add a parameterized constructor, declare the zero-arg constructor explicitly if callers need `new MyClass()`. Use `this(...)` to chain constructors.',
      '**Methods & `static` vs Instance Methods**: **Instance methods** act on a specific object’s state (`calc.applyDiscount(1000)`). **`static` methods** belong to the class itself (`DiscountCalculator.formatCurrency(1000)`) and run without `new`—ideal for stateless utilities, `@AuraEnabled` LWC endpoints, `@future` methods, and Trigger Handler entry points! Remember **`static` variables reset at the end of every single transaction**.',
    ],
    coreConcepts: [
      'Classes & Access Modifiers: `private` (default for inner classes), `public` (org-wide), `global` (managed packages / `Batchable` / `@RestResource`) + `with sharing`.',
      'Objects & Constructors: Instantiate via `new ClassName(args)`, assign fields with `this.field`, and overload/chain constructors cleanly.',
      'Instance vs `static` Methods & OOP Contracts: `static` methods run directly on the Class (`ClassName.method()`), whereas instance methods access `this` state; `interface` and `virtual`/`abstract` enable clean strategy patterns.',
    ],
    keyRules: [
      'Use `global` ONLY when strictly required (Managed Package public APIs, Apex REST, or `Schedulable`/`Batchable` entry points if needed)—prefer `public with sharing`.',
      'Never assume `static` variables survive across separate asynchronous transactions or user clicks—they exist strictly for ONE transaction.',
    ],
    topicGroups: [
      {
        heading: 'Classes, Objects & Constructors',
        points: [
          '**Defining a Class**: Declared with `[sharing] access class ClassName { ... }` (e.g., `public with sharing class CourseService`). Classes hold member variables, properties (`public String title { get; private set; }`), constructors, methods, and inner classes.',
          '**Creating Objects (`new`)**: `StudentProfile s1 = new StudentProfile(\'Aarav\', \'PD1\');` allocates an instance in Heap memory. Every SObject (`new Account(Name = \'Acme\')`) is also a built-in Apex object accepting field-name constructor parameters!',
          '**Constructors & Overloading**: Constructors initialize object state upon creation and never specify a return type (not even `void`). You can overload multiple constructors with different parameter signatures and chain them via `this(arg1, arg2);` as the first line.',
        ],
      },
      {
        heading: 'Instance Methods, Static Methods & Interfaces',
        points: [
          '**Instance vs `static` Methods**: **Instance methods** can read/modify instance variables (`this.discountRate`) and are called on an object (`order.calculateTotal()`). **`static` methods** cannot access `this` or instance variables—only parameters and `static` fields—and are invoked directly via the class name (`MathHelper.roundTwo(total)`).',
          '**Static Variables & Recursion Guards**: A `static` variable like `public static Set<Id> processedIds = new Set<Id>();` is initialized once per transaction and shared across all trigger chunks inside that single execution—making `Set<Id>` the gold standard for trigger recursion guards.',
          '**Inheritance (`virtual` / `abstract`) & Interfaces (`implements`)**: Mark a class `virtual` to allow `extends` + `override`, `abstract` for partial templates, and `interface` for pure method contracts (`implements Database.Batchable<SObject>` or custom pricing strategies) + inner **Wrapper Classes** (`@AuraEnabled` DTOs for LWC).',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Class, Overloaded Constructors, Objects, Instance & Static Methods',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class CourseEnrollment {
    // Instance properties (specific to each object)
    public String studentName { get; private set; }
    public Decimal fee { get; private set; }

    // Static variable (shared for the whole transaction)
    public static Integer totalCreatedInTx = 0;

    // Constructor 1 (Default / Chained)
    public CourseEnrollment(String studentName) {
        this(studentName, 499.00);
    }

    // Constructor 2 (Parameterized)
    public CourseEnrollment(String studentName, Decimal fee) {
        this.studentName = studentName;
        this.fee = fee;
        totalCreatedInTx++;
    }

    // Instance Method (operates on this object's state)
    public Decimal applyPromo(Decimal percentOff) {
        this.fee = this.fee * (1 - (percentOff / 100));
        return this.fee;
    }

    // Static Utility Method (called without creating an object)
    public static Decimal calculateTax(Decimal amount) {
        return (amount * 0.18).setScale(2);
    }
}
// Usage:
// CourseEnrollment obj = new CourseEnrollment('Priya'); // Object created via constructor
// Decimal net = obj.applyPromo(20);                     // Instance method -> 399.20
// Decimal tax = CourseEnrollment.calculateTax(net);     // Static method -> 71.86`,
    syntaxExplanation:
      'Shows constructor chaining (`this(...)`), encapsulated properties (`private set`), `static` transaction counters vs instance methods, and object creation with `new`.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Strategy Interface & Inner Wrapper DTO Class',
        language: 'apex',
        code: `public with sharing class DiscountCalculator {
    public interface IDiscountRule {
        Decimal apply(Decimal amount);
    }
    public class VipDiscount implements IDiscountRule {
        public Decimal apply(Decimal amount) {
            return amount * 0.85;
        }
    }
    public class QuoteSummaryWrapper {
        @AuraEnabled public String accountName;
        @AuraEnabled public Decimal finalPrice;
        public QuoteSummaryWrapper(String accountName, Decimal finalPrice) {
            this.accountName = accountName;
            this.finalPrice = finalPrice;
        }
    }
}`,
        explanation:
          'Interfaces decouple pricing strategies while inner Wrapper classes bundle computed fields cleanly for LWC.',
      },
    ],
    company: 'ScaleUp SaaS',
    scenarioProblem:
      'Monolithic 1,500-line helper class mixed static utilities, SOQL queries, and object state indiscriminately—causing subtle cross-record data leaks in Trigger runs.',
    scenarioSolution:
      'Refactored into cohesive Classes using encapsulated instance Objects for per-record math, `static` service entry points for Triggers/LWC, and Strategy interfaces.',
    scenarioOutcome:
      'Unit test execution speed improved 3x and onboarding time for new developers halved.',
    demoSteps: [
      'Create a Class with two overloaded Constructors using `this(...)`.',
      'Compare calling an Instance method on an Object (`obj.applyPromo()`) vs calling a `static` method on the Class (`ClassName.calculateTax()`).',
      'Inspect how `@AuraEnabled` Wrapper inner classes serialize into JSON for LWC.',
    ],
    mistakes: [
      'Trying to access an instance variable inside a `static` method (compile error: `Variable does not exist`).',
      'Adding a parameterized constructor and forgetting to keep a no-arg constructor when another class calls `new MyClass()`.',
      'Assuming `static` variables persist across separate async jobs or user requests.',
    ],
    interviewQ1: [
      'What is the difference between a `static` method and an instance method in Apex?',
      'An **instance method** requires creating an object with `new` and can access instance fields (`this.fee`). A **`static` method** belongs to the class itself (`ClassName.method()`), requires no object instantiation, and cannot reference non-static instance variables.',
    ],
    interviewQ2: [
      'What happens to the default no-argument constructor if you define a constructor with parameters?',
      'Salesforce removes the automatic implicit zero-argument constructor! If any caller still invokes `new MyClass()`, you must explicitly write `public MyClass() {}`.',
    ],
    interviewQ3: [
      'What is the difference between `virtual` and `abstract` classes, and why use an inner Wrapper class with LWC?',
      'A `virtual` class can be instantiated directly and offers optional `virtual` methods to override; an `abstract` class cannot be instantiated and enforces method signatures (`abstract` methods). Inner Wrapper DTO classes combine multiple SObjects and computed flags into a single `@AuraEnabled` payload for LWC.',
    ],
    assignmentTask:
      'Build a `StudentScorecard` class with constructor overloading (`this`), encapsulated properties, an instance method calculating GPA, a `static` passing-grade checker, and an inner `SubjectGrade` wrapper.',
    deliverable: 'Apex class demonstrating OOP encapsulation, constructors, static methods, and wrapper serialization.',
  },
  {
    id: 'dev-data-types',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 3,
    title: 'Data Types — Primitives, Id, Enum & SObject',
    estimatedMinutes: 30,
    level: 'Beginner',
    summary:
      'Master every Apex Data Type: Primitives (`String`, `Integer`, `Long`, `Decimal`, `Double`, `Boolean`, `Date`, `Datetime`, `Time`, `Blob`, `Id`), `Enum`, `Object`, and generic/concrete `SObject` types.',
    customTheory: [
      '**Primitive Data Types**: Apex supports `String` (text), `Integer` (32-bit whole numbers), `Long` (64-bit whole numbers), `Decimal` (arbitrary-precision numbers—mandatory for currency!), `Double` (64-bit floating-point), `Boolean` (`true`/`false`/`null`), `Date`, `Datetime`, `Time`, `Blob` (binary files/PDFs), and **`Id`** (15/18-char Salesforce record identifiers).',
      '**`Id` Type Intelligence & Case-Insensitive 15/18-Char Matching**: Assigning any valid 15-char string to an `Id` variable automatically promotes it to the case-safe 18-char ID, validates the format (throwing `StringException` on invalid IDs), and compares 15-char vs 18-char IDs of the same record as equal!',
      '**`Enum`, `SObject`, and `Map`/`Type` Reflection**: Define fixed constants with `public enum Status { DRAFT, ACTIVE, ARCHIVED }`, write generic database utilities accepting `SObject` (parent of `Account`, `Opportunity`, `Course__c`), and read fields dynamically with `record.get(\'Name\')` / `record.put(\'Rating\', \'Hot\')`.',
    ],
    coreConcepts: [
      'Numbers & Currency: Always use **`Decimal`** (with `.setScale(2, RoundingMode.HALF_UP)`) for money—never `Double`!',
      '`Id`, `String`, `Date`/`Datetime` & `Blob`: `Id` validates 15/18-char record IDs; `String.isBlank(s)` catches null, empty, and whitespace; `Date.today()` vs `Datetime.now()`.',
      '`Enum` & Generic `SObject`: `Enum` eliminates magic strings; `SObject` enables generic trigger/DML helpers across any Standard or Custom Object.',
    ],
    keyRules: [
      'Always initialize primitives or null-check before calling `.length()`, `.trim()`, or math operators to prevent `NullPointerException`.',
      'Use Safe Navigation Operator (`?.`) and `String.isBlank()` instead of nested null checks.',
    ],
    topicGroups: [
      {
        heading: 'Primitives, Numbers, Dates & Id Intelligence',
        points: [
          '**`Decimal` vs `Integer` vs `Double`**: Use `Integer` for counters (`0` to ~2.14B), `Long` for huge IDs/epoch timestamps, and **`Decimal`** for all currency, taxes, and percentages so IEEE floating-point rounding never loses pennies.',
          '**`String` & `Blob`**: `String` offers `.trim()`, `.toUpperCase()`, `.contains()`, `.split()`, and **`String.isBlank(val)`** (checks null, `""`, AND whitespace `"   "`). `Blob` stores binary payloads for PDFs, crypto hashing (`Crypto.generateDigest`), or email attachments.',
          '**`Date`, `Datetime` & `Time`**: `Date.today()` returns org-timezone date (`addDays()`, `daysBetween()`); `Datetime.now()` stores UTC timestamp (`format()`, `addHours()`); `Time.newInstance(hr, min, sec, ms)`.',
          '**`Id` Data Type**: Validates 15- or 18-character Salesforce IDs automatically, recognizes `Id.getSObjectType()` (e.g., `001...` → `Account.SObjectType`), and treats matching 15-char and 18-char IDs as equal.',
        ],
      },
      {
        heading: 'Enums & SObject Dynamic Types',
        points: [
          '**`Enum` Types**: Replace brittle string literals (`\'Approved\'`) with type-safe Enums (`public enum Stage { NEW_DEAL, QUALIFIED, WON }`), ideal for `switch on` statements.',
          '**`SObject` Base Type**: Both `Account` and `Invoice__c` inherit from `SObject`. Generic methods accept `List<SObject>` and use `.get(fieldApiName)` and `.put(fieldApiName, value)` plus `getSObjectType()` for schema-agnostic utilities.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Primitives, Decimal Precision, Id & Safe Navigation',
    syntaxLang: 'apex',
    syntaxCode: `Decimal unitPrice = 199.95;
Decimal tax = (unitPrice * 0.18).setScale(2, RoundingMode.HALF_UP);
Date dueDate = Date.today().addDays(30);

Id id15 = '0015g00000A1B2C';
Id id18 = '0015g00000A1B2CAAZ';
Boolean sameRecord = (id15 == id18); // true!

Account acc = new Account(Name = 'Acme Cloud');
String ownerName = acc?.Owner?.Name ?? 'Unassigned';`,
    syntaxExplanation:
      'Demonstrates `Decimal` rounding for currency, `Date` arithmetic, automatic 15/18-char `Id` matching, and `?.` / `??` null-safe operators.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Type-Safe Enum & Generic SObject Dynamic Access',
        language: 'apex',
        code: `public with sharing class GenericRecordHelper {
    public enum PriorityLevel { LOW, MEDIUM, HIGH, CRITICAL }

    public static void stampStatus(SObject record, String fieldName, PriorityLevel level) {
        if (record == null || String.isBlank(fieldName)) return;
        record.put(fieldName, level.name()); // Dynamically sets field without hardcoding object type
        System.debug('Stamped ' + record.getSObjectType() + '.' + fieldName + ' = ' + record.get(fieldName));
    }
}`,
        explanation:
          'Using `SObject` + `Enum` lets one utility method safely stamp fields across Account, Case, or any Custom Object.',
      },
    ],
    company: 'FinLedger Systems',
    scenarioProblem: 'Using `Double` for invoice tax sums caused penny mismatches across 10,000-line billing batches.',
    scenarioSolution: 'Switched all monetary variables to `Decimal` with explicit `RoundingMode.HALF_UP` and replaced string checks with `String.isBlank()`.',
    scenarioOutcome: '100% ledger reconciliation accuracy.',
    demoSteps: [
      'Compare `Id` equality between a 15-char and 18-char literal.',
      'Practice `Date.today()`, `Datetime.now()`, `Enum`, and `String.isBlank()`.',
    ],
    mistakes: [
      'Using `Double` instead of `Decimal` for financial currency math.',
      'Checking `str == \'\'` instead of `String.isBlank(str)` (misses `null` and whitespace `"   "`).',
    ],
    interviewQ1: ['When should you use `Decimal` vs `Double` in Apex?', 'Always use `Decimal` for currency and exact financial calculations; `Double` is 64-bit IEEE floating point for scientific math.'],
    interviewQ2: ['What does `String.isBlank(val)` check that `String.isEmpty(val)` misses?', '`isBlank` returns true for whitespace-only strings (`"   "`), whereas `isEmpty` only checks `null` and `""`.'],
    interviewQ3: ['How does the `Id` data type compare 15-character and 18-character strings?', 'When assigned to `Id` variables, Apex promotes/normalizes them and recognizes 15-char and 18-char IDs of the same record as equal.'],
    assignmentTask: 'Write an Apex utility method validating an external invoice payload using `Decimal`, `Date.valueOf()`, `Enum`, generic `SObject`, and `?.` safe navigation.',
    deliverable: 'Apex utility class with Enum and safe parsing.',
  },
  {
    id: 'dev-collections',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 4,
    title: 'Collections',
    estimatedMinutes: 30,
    level: 'Beginner',
    summary: 'Apex Collections—List, Set, and Map—are the backbone of bulkified code, enabling O(1) lookups and single-DML batch writes.',
    coreConcepts: [
      'Collections hold primitives, SObjects, custom classes, or nested collections.',
      'Maps can be initialized directly from a SOQL query: `Map<Id, Account> accMap = new Map<Id, Account>([SELECT Id, Name FROM Account]);`.',
      'Collection iteration (`for (Account a : accList)`) handles empty lists gracefully without throwing null errors when initialized.',
    ],
    keyRules: [
      'Always check `!collection.isEmpty()` before indexing `[0]` or firing unnecessary DML.',
      'Never modify a Set or List while iterating over it in a `for-each` loop.',
    ],
    syntaxTitle: 'SOQL-to-Map Shortcut',
    syntaxLang: 'apex',
    syntaxCode: `Map<Id, Account> accMap = new Map<Id, Account>(\n    [SELECT Id, Name, Rating FROM Account WHERE Id IN :accountIds]\n);\nSet<Id> foundIds = accMap.keySet();`,
    syntaxExplanation: 'Constructing a `Map<Id, SObject>` directly from SOQL removes manual loops.',
    company: 'BlueRidge Cloud',
    scenarioProblem: 'Nested `for` loops comparing 500 Contacts against 500 Accounts ran 250,000 iterations and timed out.',
    scenarioSolution: 'Indexed Accounts into a `Map<Id, Account>` for instant O(1) lookup inside a single loop.',
    scenarioOutcome: 'Execution dropped from 11 seconds to 35 milliseconds.',
    demoSteps: [
      'Build a `Map<Id, List<Contact>>` grouping Contacts by `AccountId`.',
      'Use `map.containsKey()` before retrieving lists.',
    ],
    mistakes: [
      'Using nested `for` loops to match child and parent lists instead of a `Map`.',
      'Passing `null` into `Set.addAll()` without checking.',
    ],
    interviewQ1: ['What are the 3 collection types in Apex?', 'List (ordered, allows duplicates), Set (unordered, unique elements), and Map (key-value pairs with unique keys).'],
    interviewQ2: ['How do you convert a `List<Account>` into a `Set<Id>` without writing a loop?', 'Wrap it in a Map first: `Set<Id> ids = new Map<Id, Account>(accList).keySet();`.'],
    interviewQ3: ['Why must custom Apex objects used as `Set` elements or `Map` keys implement `equals()` and `hashCode()`?', 'Without overriding `equals` and `hashCode`, Apex uses memory reference equality, failing to deduplicate two wrapper instances with identical field values.'],
    assignmentTask: 'Write a method that accepts `List<Contact>` and returns `Map<Id, List<Contact>>` grouped by `AccountId`.',
    deliverable: 'Apex grouping method + unit test.',
  },
  {
    id: 'dev-list-set-map',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 5,
    title: 'Lists, Sets & Maps Deep Dive',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Master Apex’s three core Collections: ordered **Lists** (supporting sorting & DML), unique **Sets** (ideal for ID deduplication in SOQL `IN`), and O(1) key-value **Maps** (`Map<Id, SObject>`) powering bulkified code.',
    customTheory: [
      '**Lists (`List<T>`)**: An ordered, zero-indexed collection allowing duplicates (`List<String> stages = new List<String>{\'Prospecting\', \'Closed Won\'};`). Supports array bracket syntax (`stages[0]`), `.add()`, `.size()`, `.isEmpty()`, `.sort()`, and is the **only collection you can pass directly to DML** (`insert`, `update`).',
      '**Sets (`Set<T>`)**: An unordered collection of strictly **unique** elements (`Set<Id> acctIds = new Set<Id>();`). Calling `.add()` with a duplicate silently ignores it, and `.contains()` runs in O(1) constant time—making Sets perfect for storing parent IDs before `WHERE Id IN :acctIds` or tracking already-processed IDs in a trigger recursion guard.',
      '**Maps (`Map<K, V>`)**: A key-value dictionary where every key is unique (`Map<Id, Account>` or `Map<Id, List<Contact>>`). You can construct `Map<Id, Account>` directly from SOQL (`new Map<Id, Account>([SELECT ...])`), read `.keySet()` (returns `Set<Id>`) and `.values()` (returns `List<Account>`), and eliminate O(N²) nested loops forever.',
    ],
    coreConcepts: [
      'Lists (`List<T>`): Ordered, duplicates allowed, 0-based index `[0]`, `.sort()`, directly accepted by `insert` / `update` / `delete`.',
      'Sets (`Set<T>`): Unordered, duplicates automatically rejected, ideal for `WHERE Id IN :idSet` and recursion guards (`Set<Id>`).',
      'Maps (`Map<K, V>`): Unique keys → values; construct straight from SOQL, check `.containsKey(k)` before `.get(k)`, and pass `map.values()` to DML to avoid duplicate-ID errors.',
    ],
    keyRules: [
      'Always filter `null` values before adding IDs to a `Set<Id>`, and always verify `map.containsKey(id)` before dereferencing `map.get(id).Field`.',
      'Never pass a `Set<SObject>` directly to DML (convert to `List` or use `Map<Id, SObject>.values()`), and remember `Set<String>` / `Map<String, ...>` keys ARE case-sensitive!',
    ],
    topicGroups: [
      {
        heading: 'List, Set & Map Mechanics',
        points: [
          '**`List<T>`**: Preserves insertion order and allows duplicate values (`List<Account> accts = new List<Account>();`). Key methods: `.add(item)`, `.get(idx)` / `[idx]`, `.set(idx, item)`, `.size()`, `.isEmpty()`, `.sort()`. Supports inline SOQL assignment: `List<Account> res = [SELECT Id FROM Account];`.',
          '**`Set<T>`**: Unordered with **zero duplicates** (`Set<Id> ids = new Set<Id>();`). Note `Set<String>` is case-sensitive (`\'Tech\'` and `\'tech\'` are two separate entries!). You cannot index a Set with `[0]`—iterate with `for (Id idVal : ids)`.',
          '**`Map<K, V>`**: Stores unique keys mapped to any value type—including nested lists like `Map<Id, List<Contact>>` (`accountId -> its Contacts`). Shortcut from SOQL: `Map<Id, Account> m = new Map<Id, Account>([SELECT Id, Name FROM Account]);`. `m.keySet()` gives a `Set<Id>`; `m.values()` gives a `List<Account>`.',
        ],
      },
      {
        heading: 'The Canonical Set + Map + List Bulk Pattern',
        points: [
          '**Step 1 (Collect IDs in `Set<Id>`)**: Loop incoming records once, adding non-null `AccountId`s into a `Set<Id>`.',
          '**Step 2 (Query once into `Map<Id, Account>`)**: Run 1 SOQL query `WHERE Id IN :acctIds` directly into a `Map<Id, Account>`.',
          '**Step 3 (Stage updates in `Map<Id, Account>` & DML `.values()`)**: Using a `Map<Id, Account>` for DML updates guarantees each Account appears **at most once** in `update accountsToUpdate.values()`, eliminating `Duplicate id in list` crashes!',
        ],
      },
    ],
    syntaxTitle: 'Example 1: List, Set & Map Syntax + Grouping Children by Parent',
    syntaxLang: 'apex',
    syntaxCode: `// 1. List (ordered, duplicates ok)
List<String> regions = new List<String>{ 'EMEA', 'APAC', 'AMER', 'EMEA' };
regions.sort(); // ['AMER', 'APAC', 'EMEA', 'EMEA']

// 2. Set (unique values only)
Set<String> uniqueRegions = new Set<String>(regions); // {'AMER', 'APAC', 'EMEA'} (size 3)

// 3. Map grouping child Contacts by AccountId (O(1) lookup, zero nested loops!)
Map<Id, List<Contact>> contactsByAcct = new Map<Id, List<Contact>>();
for (Contact c : [SELECT Id, LastName, AccountId FROM Contact WHERE AccountId != null LIMIT 200]) {
    if (!contactsByAcct.containsKey(c.AccountId)) {
        contactsByAcct.put(c.AccountId, new List<Contact>());
    }
    contactsByAcct.get(c.AccountId).add(c);
}`,
    syntaxExplanation:
      'Demonstrates List sorting, Set deduplication, and building a `Map<Id, List<Contact>>` lookup table in a single pass.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Canonical Set + Map + List Bulk Pattern',
        language: 'apex',
        code: `Set<Id> acctIds = new Set<Id>();
for (Contact c : newContacts) {
    if (c.AccountId != null) acctIds.add(c.AccountId);
}
Map<Id, Account> parentAccts = new Map<Id, Account>(
    [SELECT Id, Name, BillingCity FROM Account WHERE Id IN :acctIds]
);
Map<Id, Account> acctsToUpdate = new Map<Id, Account>();
for (Contact c : newContacts) {
    Account parent = parentAccts.get(c.AccountId);
    if (parent != null && String.isBlank(parent.BillingCity)) {
        parent.BillingCity = c.MailingCity;
        acctsToUpdate.put(parent.Id, parent); // Map prevents Duplicate id in list!
    }
}
if (!acctsToUpdate.isEmpty()) update acctsToUpdate.values();`,
        explanation:
          'Staging updates in `Map<Id, Account>` before calling `update acctsToUpdate.values()` prevents `Duplicate id in list` when multiple Contacts share one Account.',
      },
    ],
    company: 'Orion Logistics',
    scenarioProblem: 'Trigger threw `Attempt to de-reference a null object` when a Contact had no AccountId and `Duplicate id in list` when two Contacts shared the same Account.',
    scenarioSolution: 'Added null guard when building `Set<Id>`, verified `parentAccts.get()` before reading, and staged updates inside `Map<Id, Account>`.',
    scenarioOutcome: 'Zero null-pointer or duplicate-ID failures during 10,000-row Data Loader imports.',
    demoSteps: [
      'Test `Set<String>` case sensitivity (`"Admin"` vs `"admin"`).',
      'Build a `Map<Id, List<Contact>>` and practice `.containsKey()`, `.keySet()`, `.values()`.',
    ],
    mistakes: [
      'Calling `accMap.get(id).Name` without verifying `accMap.containsKey(id)` or `!= null`.',
      'Passing a `Set<SObject>` directly to `update` (DML requires a `List<SObject>` or single `SObject`).',
      'Pushing multiple updates for the same parent `Id` into a `List<Account>` (`Duplicate id in list`).',
    ],
    interviewQ1: ['Can you pass a `Set<Account>` directly to `insert` or `update`?', 'No. DML statements only accept a single `SObject` or a `List<SObject>`, so convert via `new List<Account>(acctSet)` or use `map.values()`.'],
    interviewQ2: ['What happens if you put two SObjects with the same `Id` into a `List` and run `update`?', 'Salesforce throws `System.ListException: Duplicate id in list`. Use a `Map<Id, SObject>` first and run `update map.values()`.'],
    interviewQ3: ['How does `Set<SObject>` determine uniqueness when records are not yet inserted?', 'It compares all populated field values in memory; once inserted, `Id` difference makes them distinct.'],
    assignmentTask: 'Refactor a trigger snippet that causes `Duplicate id in list` by replacing `List<Account>` with `Map<Id, Account>`.',
    deliverable: 'Deduplicated Map-based Apex solution.',
  },
  {
    id: 'dev-soql',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 6,
    title: 'SOQL Core — SELECT, Filtering, Sorting & Limits',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Salesforce Object Query Language (SOQL) reads structured records from a Salesforce object with SQL-like `SELECT` and `FROM` clauses, precise `WHERE` filtering (`AND`/`OR`, `LIKE`, `IN`, `NULL`), `ORDER BY` sorting, and `LIMIT` row caps.',
    customTheory: [
      '**SOQL (Salesforce Object Query Language)** is Salesforce’s database query language designed specifically for reading CRM objects in a multi-tenant cloud. Unlike SQL, SOQL is read-only (updates require DML), forbids `SELECT *` in favor of explicit field API names like `SELECT Id, Name FROM Account`, and has no arbitrary `JOIN` keyword—using object relationships instead.',
      'Query clauses execute in strict logical sequence: **`FROM`** locates the target object (`Account`, `Custom_Obj__c`), **`WHERE`** filters rows using indexed/selective criteria (`=`, `IN`, `LIKE`, `AND`/`OR`, `= null`), **`ORDER BY`** sorts the matches (`ASC`/`DESC`, `NULLS FIRST`/`NULLS LAST`), and **`LIMIT`** (plus optional **`OFFSET`**) caps the returned record count.',
      'Every SOQL query counts against Salesforce’s multi-tenant **Governor Limits**: max **100 SOQL queries** in synchronous Apex (200 in async), max **50,000 total rows** retrieved per transaction, and **Query Selectivity** rules on Large Data Volumes (LDV > 1M rows).',
    ],
    coreConcepts: [
      'Basic Query (`SELECT Id, Name FROM Account`): Explicit field API names only; `Id` is always included automatically even if omitted, and `WITH USER_MODE` enforces CRUD/FLS.',
      'Filtering (`WHERE`, `AND / OR`, `LIKE`, `IN`, `NULL`): Combine predicates with parentheses `(A OR B) AND C`, match patterns via `LIKE \'%Cloud%\'`, pass collections with `IN :idSet`, and test blanks with `= null` / `!= null`.',
      'Sorting & Paging (`ORDER BY`, `LIMIT`, `OFFSET`): Sort deterministically (`ORDER BY AnnualRevenue DESC NULLS LAST`), cap rows (`LIMIT 50`), and keep Heap usage tiny with `SOQL For Loops`.',
    ],
    keyRules: [
      'Synchronous transaction cap: **100 SOQL queries** & **50,000 rows retrieved** (Async: 200 SOQL queries). Never place SOQL inside a `for` loop!',
      'Avoid leading `%` wildcards (`LIKE \'%acme\'`) and negative operators (`!=`, `NOT IN`) on million-row objects—they trigger **Non-Selective Query** exceptions.',
    ],
    topicGroups: [
      {
        heading: 'Core Query Clauses (SELECT, FROM, WHERE, ORDER BY, LIMIT)',
        points: [
          '**`SELECT Id, Name FROM Account`**: The foundational SOQL query. Notice SOQL does **not** support `SELECT *`—you must list exact API names (e.g., `Id, Name, Industry, Custom_Field__c`). Need all fields quickly? Use `FIELDS(STANDARD)` or `FIELDS(ALL)` with `LIMIT 200` (API/tooling).',
          '**`WHERE` Clause**: Filters records before sorting or returning. Supports `=`, `!=`, `<`, `<=`, `>`, `>=`, plus relative Date Literals (`TODAY`, `YESTERDAY`, `THIS_QUARTER`, `LAST_N_DAYS:30`) so queries never hardcode calendar dates.',
          '**`ORDER BY`**: Sorts matching records by one or more fields (`ORDER BY CreatedDate DESC, Name ASC`). Control empty values explicitly using `NULLS FIRST` (default in ASC) or `NULLS LAST` (critical when descending so blank revenues don’t appear at the top!).',
          '**`LIMIT` (and `OFFSET`)**: Restricts maximum rows returned (`LIMIT 25`) to protect Heap Size and page performance. Always add `LIMIT` to UI/LWC queries. `OFFSET n` skips the first `n` rows for pagination (max `OFFSET 2000`; use keyset pagination `WHERE Id > :lastId` for larger sets).',
        ],
      },
      {
        heading: 'Boolean Logic & Pattern Operators (AND/OR, LIKE, IN, NULL)',
        points: [
          '**`AND` / `OR` Operator Precedence**: **`AND` binds tighter than `OR`** (just like multiplication before addition). Writing `WHERE Industry = \'Tech\' OR Industry = \'Finance\' AND Rating = \'Hot\'` evaluates `Finance AND Hot` first! Always use explicit parentheses: `WHERE (Industry = \'Tech\' OR Industry = \'Finance\') AND Rating = \'Hot\'`.',
          '**`LIKE` (Wildcard String Matching)**: Performs case-insensitive pattern matching on Text fields using `%` (zero or more characters) and `_` (exactly one character). Example: `Name LIKE \'Acme%\'` matches `"Acme Corp"` (can use database index!), whereas `Name LIKE \'%Acme%\'` forces a full table scan on large objects.',
          '**`IN` (and `NOT IN` + Bind Variables)**: Matches against a comma-separated list (`WHERE StageName IN (\'Proposal\', \'Negotiation\')`), an Apex `Set<Id>` / `List<String>` bind variable (`WHERE AccountId IN :acctIds`), or a **Semi-Join Subquery** (`WHERE Id IN (SELECT AccountId FROM Opportunity WHERE IsWon = true)`).',
          '**`NULL` Handling (`= null` / `!= null`)**: Unlike standard SQL (`IS NULL`), SOQL uses **`= null`** and **`!= null`** (case-insensitive `null`). Example: `WHERE Phone != null AND ParentId = null`. Caution: `!= null` is non-selective on large tables (>1M rows), and multi-select picklists require `INCLUDES`/`EXCLUDES` instead of `=`.',
        ],
      },
      {
        heading: 'Security & Governor Guardrails',
        points: [
          '**`WITH USER_MODE` vs `WITH SYSTEM_MODE`**: Modern Apex SOQL should append `WITH USER_MODE` so Salesforce automatically enforces Object CRUD, Field-Level Security (FLS), and Sharing Rules (preferable over legacy `WITH SECURITY_ENFORCED`, which throws exceptions before reporting all inaccessible fields).',
          '**`SOQL For Loops` (`for (List<Account> batch : [SELECT ...])`)**: Streams records 200 at a time from the database cursor instead of loading 50,000 SObjects into Heap RAM at once—preventing `LimitException: Apex heap size too large`.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Foundational Query + WHERE, AND/OR, LIKE, IN, NULL, ORDER BY & LIMIT',
    syntaxLang: 'soql',
    syntaxCode: `-- Core SOQL structure combining filtering, wildcards, sets, null check & sorting
SELECT Id, Name, Industry, AnnualRevenue, Rating
FROM Account
WHERE (Industry = 'Technology' OR Industry = 'Finance')
  AND Rating IN ('Hot', 'Warm')
  AND Name LIKE 'Acme%'
  AND Phone != null
  AND CreatedDate = LAST_N_DAYS:90
WITH USER_MODE
ORDER BY AnnualRevenue DESC NULLS LAST, Name ASC
LIMIT 25`,
    syntaxExplanation:
      'Parentheses ensure `(Tech OR Finance)` evaluates before `AND`. `Name LIKE \'Acme%\'` matches prefix using index, `Phone != null` skips blank phones, and `NULLS LAST` pushes empty revenues to the bottom.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Apex Bind Variables (:setIds), Semi-Join IN & SOQL For Loop',
        language: 'apex',
        code: `// 1. Bind a Set<Id> safely (prevents SOQL Injection automatically!)
Set<Id> vipAccountIds = getVipAccountIds();
List<Contact> vipContacts = [
    SELECT Id, FirstName, LastName, Email, AccountId
    FROM Contact
    WHERE AccountId IN :vipAccountIds
      AND Email != null
      AND DoNotCall = false
    WITH USER_MODE
    ORDER BY LastName ASC
    LIMIT 200
];

// 2. Semi-Join Query: Accounts that have at least one Open Opportunity > $50k
List<Account> hotAccounts = [
    SELECT Id, Name
    FROM Account
    WHERE Id IN (
        SELECT AccountId FROM Opportunity
        WHERE IsClosed = false AND Amount >= 50000
    )
    ORDER BY Name ASC
];

// 3. Memory-safe SOQL For Loop (streams chunks of 200 rows)
for (List<Account> batch : [SELECT Id, Name FROM Account WHERE Rating = null LIMIT 10000]) {
    for (Account a : batch) {
        a.Rating = 'Warm';
    }
    update batch;
}`,
        explanation:
          'Static bind variables (`:vipAccountIds`) automatically prevent SOQL injection, semi-joins avoid querying Opportunities separately, and `for (List<SObject> batch : [...])` keeps heap tiny.',
      },
    ],
    company: 'MetricFlow Analytics',
    scenarioProblem:
      'A rep search endpoint ran `WHERE Industry = \'Tech\' OR Industry = \'SaaS\' AND IsActive__c = true` without parentheses, returning inactive Tech companies, and loaded 45,000 records into a `List` causing Heap Size Exceeded errors.',
    scenarioSolution:
      'Added explicit parentheses around the `OR` clause, switched `Name LIKE \'%term%\'` to prefix matching `term%`, added `NULLS LAST` + `LIMIT 50`, and converted the batch job to a chunked `SOQL For Loop`.',
    scenarioOutcome:
      'Query selectivity warnings vanished, search results became 100% accurate, and peak heap usage dropped from 6.1 MB to 380 KB.',
    demoSteps: [
      'Run `SELECT Id, Name FROM Account` in the Coding Playground SOQL Editor.',
      'Test operator precedence with and without parentheses using `AND` + `OR`.',
      'Compare `ORDER BY AnnualRevenue DESC` vs `ORDER BY AnnualRevenue DESC NULLS LAST`.',
      'Execute a `WHERE Id IN (SELECT AccountId FROM Opportunity)` semi-join query.',
    ],
    mistakes: [
      'Writing **`SELECT * FROM Account`** (compile/parse error—SOQL requires explicit field API names).',
      'Writing SQL-style **`WHERE Phone IS NULL`** instead of SOQL **`WHERE Phone = null`**. ',
      'Forgetting parentheses around **`OR`** when mixing `AND` and `OR` conditions.',
      'Filtering with leading wildcards (**`LIKE \'%cloud%\'`**) or `!= null` on 1M+ row tables, causing **Non-Selective Query** errors.',
    ],
    interviewQ1: [
      'How do you check for empty fields in SOQL, and why does `SELECT *` fail?',
      'SOQL uses **`= null`** and **`!= null`** (not SQL’s `IS NULL`). `SELECT *` is unsupported in SOQL to conserve multi-tenant bandwidth—you must specify exact fields (`SELECT Id, Name`) or use `FIELDS(STANDARD)` with `LIMIT 200`.',
    ],
    interviewQ2: [
      'What happens if you combine `AND` and `OR` in a `WHERE` clause without parentheses?',
      '**`AND` has higher precedence than `OR`** and evaluates first. For example, `A OR B AND C` executes as `A OR (B AND C)`—always wrap `OR` branches in parentheses `(A OR B) AND C`.',
    ],
    interviewQ3: [
      'How do you prevent `System.QueryException: Non-selective query against large object type`?',
      'Filter on indexed fields (`Id`, `Name`, `OwnerId`, `CreatedDate`, `External Id`, Lookups) using selective positive operators (`=`, `IN`, prefix `LIKE \'abc%\'`) rather than `!=`, `NOT IN`, or leading-wildcard `LIKE \'%abc%\'`.',
    ],
    assignmentTask:
      'Write 4 runnable SOQL queries: (1) Active Tech/Finance Accounts sorted by Revenue `NULLS LAST` (`LIMIT 20`); (2) Prefix `LIKE` + `!= null` email filter on Contacts; (3) Parenthesized `(A OR B) AND C` Opportunity query; (4) Semi-join `IN` query finding Accounts with open Cases.',
    deliverable: '4 tested SOQL queries with explanation of operator precedence and selectivity.',
  },
  {
    id: 'dev-soql-advanced',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 7,
    title: 'SOQL Aggregates (GROUP BY, HAVING) & Relationship Queries',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Summarize millions of rows inside the database using Aggregate Functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), `GROUP BY`, and `HAVING`, and traverse connected objects seamlessly via Child-to-Parent dot notation and Parent-to-Child subqueries.',
    customTheory: [
      '**Aggregate SOQL** pushes calculations (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `COUNT_DISTINCT`) directly to the database engine and returns **`AggregateResult[]`** instead of raw SObjects. Grouping with **`GROUP BY`** summarizes buckets (like total pipeline per `StageName`), while **`HAVING`** filters those grouped totals *after* aggregation (`HAVING SUM(Amount) > 100000`).',
      '**Relationship Queries** eliminate the need for SQL `JOIN` keywords by navigating Salesforce’s schema links directly. **Child-to-Parent** walks upward using dot notation (`Account.Name`, `Course__r.Instructor__r.Email`), while **Parent-to-Child** nests a subquery inside parentheses (`(SELECT Id, LastName FROM Contacts)` or `(SELECT Id FROM Enrollments__r)`).',
      'Knowing exact relationship suffixes is a top Platform Developer I (PD1) skill: **Standard Lookups** drop `Id` (`AccountId` → `Account.Name`), whereas **Custom Lookups** change `__c` to **`__r`** (`Student__c` → `Student__r.Name` going up, and plural `Enrollments__r` going down).',
    ],
    coreConcepts: [
      'Aggregate Functions (`COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`, `COUNT_DISTINCT()`): Return `AggregateResult[]` with aliases (`SUM(Amount) totalAmt`) read via `(Decimal) ar.get(\'totalAmt\')`.',
      '`GROUP BY` & `HAVING`: `WHERE` filters individual rows *before* grouping; `GROUP BY` forms buckets; `HAVING` filters whole buckets *after* aggregation.',
      'Child-to-Parent & Parent-to-Child Relationships: Dot notation (`Contact` → `Account.Name` / `Custom__r.Field__c`, up to 5 levels up) vs nested subquery (`Account` → `(SELECT Id FROM Contacts)` / `Custom_Children__r`).',
    ],
    keyRules: [
      'Every field in a `SELECT` clause of an aggregate query MUST either be wrapped in an aggregate function (`SUM`, `COUNT`) OR listed inside `GROUP BY`.',
      'Watch row counting: every child record returned inside a Parent-to-Child subquery counts toward the **50,000 SOQL row limit**, and `COUNT()` (no field argument) returns an `Integer` directly while `COUNT(Id)` returns `AggregateResult[]`.',
    ],
    topicGroups: [
      {
        heading: 'Aggregate Functions, GROUP BY & HAVING',
        points: [
          '**`COUNT()` vs `COUNT(FieldName)` vs `COUNT_DISTINCT(FieldName)`**: `SELECT COUNT() FROM Account` returns an `Integer` directly (`Integer n = [SELECT COUNT() FROM Account];`). Adding a field (`COUNT(Id)`, `COUNT(Phone)`) counts non-null values and returns `AggregateResult[]`—while `COUNT_DISTINCT(AccountId)` counts unique values!',
          '**`SUM()`, `AVG()`, `MIN()`, `MAX()`**: Compute numeric sums, averages, and min/max dates or numbers in 1 SOQL call (`SELECT SUM(Amount) totalWon, AVG(Amount) avgDeal, MAX(CloseDate) latestWin FROM Opportunity WHERE IsWon = true`).',
          '**`GROUP BY` (plus `ROLLUP` / `CUBE`)**: Buckets records by 1+ fields (`GROUP BY StageName, LeadSource`). Note: if you omit aliases (`SUM(Amount)` without `totalWon`), Apex accesses values via positional names `expr0`, `expr1` (`ar.get(\'expr0\')`). Use `GROUP BY ROLLUP(StageName)` for grand/subtotals.',
          '**`HAVING` Clause**: Filters *aggregated groups* using aggregate functions **after** `GROUP BY` completes (e.g., `GROUP BY AccountId HAVING COUNT(Id) >= 3 AND SUM(Amount) > 250000`). **Exam distinction**: `WHERE` cannot contain `SUM()`/`COUNT()`, and `HAVING` only evaluates grouped results!',
        ],
      },
      {
        heading: 'Relationship Queries (Child-to-Parent & Parent-to-Child)',
        points: [
          '**Child-to-Parent (Dot Notation — Walking Up)**: Queries from the Child object and pulls fields from up to **5 levels of parent objects** in one query. **Standard Lookup**: Drop `Id` (`SELECT Id, LastName, Account.Name, Account.Owner.Email FROM Contact`). **Custom Lookup**: Replace `__c` with `__r` (`SELECT Id, Student__r.Full_Name__c, Course__r.Department__r.Name FROM Enrollment__c`).',
          '**Parent-to-Child (Nested Subquery — Looking Down)**: Queries from the Parent object with an inner `(SELECT ... FROM ChildRelationshipName)` list for its children. **Standard Children**: Use plural name (`Contacts`, `Opportunities`, `Cases`). **Custom Children**: Find the exact *Child Relationship Name* on the Lookup/Master-Detail field and append **`__r`** (`(SELECT Id, Grade__c FROM Enrollments__r)`).',
          '**Many-to-Many (Junction Object) Queries**: Query from the Junction object upward to BOTH parents using dot notation (`SELECT Id, Student__r.Name, Course__r.Title__c FROM Enrollment__c`), OR query from one Parent down to the Junction and then up to the other Parent (`SELECT Name, (SELECT Course__r.Title__c FROM Enrollments__r) FROM Student__c`).',
          '**Polymorphic Lookups (`Who` / `What` / `Owner` + `TYPEOF`)**: Fields like `Task.WhoId` can point to `Lead` or `Contact`, and `Case.OwnerId` can point to `User` or `Group`. Query shared fields (`Who.Name`, `Owner.Type`) or branch by parent type with `TYPEOF What WHEN Account THEN Name, Phone WHEN Opportunity THEN StageName END`.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Aggregate SOQL (COUNT, SUM, GROUP BY & HAVING)',
    syntaxLang: 'soql',
    syntaxCode: `-- Summarize Open & Won Pipeline per Account, keeping only Accounts with >= 2 Deals and > $100k Total
SELECT AccountId,
       COUNT(Id) dealCount,
       SUM(Amount) totalPipeline,
       AVG(Amount) avgDealSize,
       MAX(CloseDate) latestClose
FROM Opportunity
WHERE CreatedDate = THIS_YEAR
GROUP BY AccountId
HAVING COUNT(Id) >= 2 AND SUM(Amount) > 100000
ORDER BY SUM(Amount) DESC
LIMIT 20`,
    syntaxExplanation:
      '`WHERE` removes prior-year rows first; `GROUP BY AccountId` sums each Account; `HAVING` filters for Accounts with at least 2 deals totaling over $100k.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Child-to-Parent (Dot Notation) & Parent-to-Child (Subqueries)',
        language: 'soql',
        code: `-- A) Child-to-Parent (Upward 3 levels via Standard & Custom __r)
SELECT Id, LastName, Account.Name, Account.Parent.Owner.Name,
       Enrollment_Course__r.Title__c
FROM Contact
WHERE Account.Industry = 'Technology'

-- B) Parent-to-Child (Downward subquery using plural Contacts & Custom __r)
SELECT Id, Name, Industry,
       (SELECT Id, FirstName, LastName, Email FROM Contacts ORDER BY LastName ASC),
       (SELECT Id, Name, Amount, StageName FROM Opportunities WHERE IsClosed = false),
       (SELECT Id, Status__c FROM Service_Tickets__r)
FROM Account
WHERE Type = 'Customer - Direct'`,
        explanation:
          'Child-to-Parent walks upward using `.` (`Account.Owner.Name` / `__r.Field__c`), while Parent-to-Child nests `(SELECT ... FROM ChildRelName)` inside the parent `SELECT`.',
      },
      {
        title: 'Example 3: Reading AggregateResult[] & Subqueries Safely in Apex',
        language: 'apex',
        code: `// 1. AggregateResult map keyed by AccountId (zero trigger loops!)
for (AggregateResult ar : [
    SELECT AccountId acctId, SUM(Amount) wonTotal, COUNT(Id) wonCount
    FROM Opportunity
    WHERE AccountId IN :acctIds AND IsWon = true
    GROUP BY AccountId
    HAVING SUM(Amount) > 0
]) {
    Id acctId = (Id) ar.get('acctId');
    Decimal total = (Decimal) ar.get('wonTotal');
    Integer cnt = (Integer) ar.get('wonCount');
}

// 2. Iterating Parent-to-Child safely (use inner loop for >200 children!)
for (Account acc : [SELECT Id, Name, (SELECT Id, LastName FROM Contacts) FROM Account WHERE Id IN :acctIds]) {
    for (Contact c : acc.Contacts) {
        System.debug(acc.Name + ' -> ' + c.LastName);
    }
}`,
        explanation:
          'Cast `ar.get(\'alias\')` explicitly in Apex, and iterate nested `acc.Contacts` inside an inner `for` loop (not `acc.Contacts.size()` directly) so large child lists don’t throw QueryLocator chunk errors.',
      },
    ],
    company: 'CloudScale SaaS',
    scenarioProblem:
      'Trigger queried all 15,000 closed Opportunities into an Apex list and looped through them in memory just to sum `Won_Revenue__c` per Account—frequently hitting the 6 MB Heap limit and slow CPU times.',
    scenarioSolution:
      'Replaced the raw query + Apex accumulation loop with a single `GROUP BY AccountId HAVING SUM(Amount) > 0` Aggregate SOQL query returning only 1 summary row per Account.',
    scenarioOutcome:
      'Rows transferred dropped from 15,000 to 120 `AggregateResult` rows, cutting CPU execution time by 94%.',
    demoSteps: [
      'Execute a `GROUP BY StageName` query with `COUNT(Id)` and `SUM(Amount)` in Coding Playground.',
      'Add a `HAVING COUNT(Id) > 1` clause and observe how `WHERE` vs `HAVING` behave differently.',
      'Run both a Child-to-Parent `Contact -> Account.Owner.Name` query and a Parent-to-Child `Account -> (SELECT ... FROM Contacts)` query.',
    ],
    mistakes: [
      'Putting **`WHERE SUM(Amount) > 50000`** instead of **`HAVING SUM(Amount) > 50000`** (aggregate filters belong in `HAVING`).',
      'Selecting a field without wrapping it in an aggregate OR putting it in **`GROUP BY`** (`Grouped field should not be aggregated` / `must be grouped`).',
      'Using **`Contact.AccountId.Name`** instead of **`Contact.Account.Name`**, or forgetting **`__r`** on custom relationships (`Enrollments` instead of `Enrollments__r`).',
      'Calling **`acc.Contacts.size()`** when an Account might have >200 child Contacts (Apex throws `Aggregate query has too many rows for direct assignment, use FOR loop`).',
    ],
    interviewQ1: [
      'What is the difference between `WHERE` and `HAVING` in SOQL?',
      '**`WHERE`** filters individual database rows *before* grouping occurs and cannot reference aggregate functions. **`HAVING`** filters entire grouped buckets *after* `GROUP BY` computes `SUM()`, `COUNT()`, `AVG()`, etc.',
    ],
    interviewQ2: [
      'Explain the exact syntax difference between Child-to-Parent and Parent-to-Child custom relationship queries.',
      'Going upward (**Child-to-Parent**), swap `__c` for `__r` with dot notation: `Student__r.Email__c` (up to 5 levels). Going downward (**Parent-to-Child**), use a subquery with the plural Child Relationship Name ending in `__r`: `(SELECT Id FROM Enrollments__r)`.',
    ],
    interviewQ3: [
      'Why does `Aggregate query has too many rows for direct assignment, use FOR loop` happen on `acc.Contacts.size()` and how do you fix it?',
      'Salesforce creates an internal query cursor for child subqueries; if a parent has >200 child rows, direct list property access (`acc.Contacts.size()`) fails. Fix by iterating with an inner SOQL-safe loop: `for (Contact c : acc.Contacts) { count++; }`.',
    ],
    assignmentTask:
      'Write 3 production queries: (1) Aggregate `GROUP BY` + `HAVING` summing Pipeline per Account; (2) 3-level Child-to-Parent query traversing Custom Lookup `__r`; (3) Parent-to-Child `Account` query pulling both `(Contacts)` and `(Opportunities)` plus safe Apex loop iteration.',
    deliverable: '3 tested Aggregate & Relationship SOQL queries + Apex consumer snippet.',
  },
  {
    id: 'dev-sosl',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 8,
    title: 'SOSL — Multi-Object Search & SOQL vs SOSL',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Salesforce Object Search Language (SOSL) searches keywords across multiple unrelated objects and text/email/phone fields simultaneously using Salesforce’s inverted full-text search index.',
    customTheory: [
      '**What is SOSL?** Salesforce Object Search Language is a tokenized full-text search engine (similar to Google search inside your org) that powers Lightning Global Search and Lookup Search. Instead of scanning one relational table row-by-row like SOQL, SOSL queries Salesforce’s pre-built **Search Index** across any combination of Standard and Custom Objects in a single call.',
      '**SOQL vs SOSL — Choosing the Right Tool**: Use **SOQL** when you know *which object(s)* hold the data, need exact numeric/date/picklist filters, aggregates (`SUM`/`GROUP BY`), or up to 50,000 rows (`100` sync queries allowed). Use **SOSL** when searching an unknown text keyword, partial name, email, or phone number across **multiple unrelated objects simultaneously** (`Account` + `Contact` + `Lead` + `Case`), where fast indexed text search (`20` sync queries, `2,000` max rows total) outperforms multiple slow `LIKE \'%term%\'` scans.',
      '**Anatomy of a SOSL Statement**: Every SOSL statement starts with **`FIND {searchTerm}`** (curly braces `{}` in Query Editor / REST, single-quoted string `FIND \'Acme*\'` inside Apex inline `[FIND ...]` brackets), followed by an optional Search Group (**`IN ALL FIELDS`**, `IN NAME FIELDS`, `IN EMAIL FIELDS`, `IN PHONE FIELDS`), and **`RETURNING`** listing every target object and its own per-object `WHERE`, `ORDER BY`, and `LIMIT`.',
    ],
    coreConcepts: [
      'What is SOSL & Search Index: Tokenized inverted full-text index searching across multiple objects simultaneously and returning `List<List<SObject>>`.',
      'SOQL vs SOSL Trade-Offs: SOQL (100 sync / 50k rows / single+related objects / Aggregates) vs SOSL (20 sync / 2,000 rows / multi-object full-text / no Aggregates).',
      '`FIND` & `RETURNING` Clauses: Wildcards (`*`, `?`), boolean search (`AND`/`OR`/`AND NOT`), field groups (`IN NAME FIELDS`), and per-object `RETURNING Account(Id, Name WHERE ... LIMIT 10)`.',
    ],
    keyRules: [
      'Governor Limits: **20 SOSL queries** per synchronous/async transaction returning up to **2,000 total records** across all objects in `RETURNING`.',
      'Apex Test Trap: Records inserted inside `@isTest` are NOT indexed into the search engine—always call **`Test.setFixedSearchResults(idArray)`** so SOSL unit tests return deterministic hits!',
    ],
    topicGroups: [
      {
        heading: 'What is SOSL & SOQL vs SOSL Architecture Comparison',
        points: [
          '**What is SOSL?**: Stands for **Salesforce Object Search Language**. It tokenizes text, email, phone, and rich-text fields into an inverted search index so one query can find `"Acme"` whether it appears in an Account Name, Contact Email, Lead Company, Case Subject, or Custom Object Note.',
          '**Scope & Return Structure**: **SOQL** queries ONE object (plus parent/child relationships) and returns `List<SObject>`. **SOSL** searches MANY unrelated objects at once and returns **`List<List<SObject>>`** (an array of lists—index `[0]` is the 1st object in `RETURNING`, `[1]` is the 2nd, etc.).',
          '**Governor & Feature Matrix**: **SOQL** allows **100** sync queries / **50,000** rows and supports `SUM`/`COUNT`/`GROUP BY` + Formula fields; **SOSL** allows **20** sync queries / **2,000** total rows, does NOT support Aggregates or Formula/Checkbox-only queries without text, but performs **10x faster** than `LIKE \'%word%\'` across multiple objects.',
        ],
      },
      {
        heading: 'FIND Clause, Wildcards & Search Groups',
        points: [
          '**`FIND {SearchQuery}`**: Specifies the keyword(s) to locate. Note the syntax distinction: use **curly braces `{Acme*}`** in Developer Console / REST / `Search.query()`, and **single quotes `\'Acme*\'`** in static inline Apex `[FIND \'Acme*\' ...]`.',
          '**Wildcards & Operators**: **`*`** matches zero or more characters at the middle/end (`Acme*` or `Ac*e` — cannot lead with `*`!). **`?`** matches a single character (`Sm?th`). Combine words with uppercase boolean operators **`AND`**, **`OR`**, **`AND NOT`** (e.g., `FIND {Salesforce AND (Admin OR Developer)}`), or wrap exact phrases in quotes (`{"Cloud Solutions"}`).',
          '**Search Scope (`IN` Group)**: Narrows which indexed field types are searched for huge speed gains: **`IN ALL FIELDS`** (default), **`IN NAME FIELDS`** (fastest for record/person lookups), **`IN EMAIL FIELDS`**, **`IN PHONE FIELDS`**, or **`IN SIDEBAR FIELDS`**.',
        ],
      },
      {
        heading: 'RETURNING Clause & Multi-Object Search Patterns',
        points: [
          '**`RETURNING` Clause**: Defines which objects and fields come back (`RETURNING Account(Id, Name, Industry), Contact(Id, FirstName, LastName, Email), Lead(Id, Company)`). If you omit `RETURNING`, SOSL only returns bare record `Id`s!',
          '**Per-Object `WHERE`, `ORDER BY` & `LIMIT`**: Each object inside `RETURNING` accepts its own independent filter, sort, and row cap—e.g., `Account(Id, Name WHERE Active__c = \'Yes\' ORDER BY Name ASC LIMIT 5), Case(Id, CaseNumber, Subject WHERE IsClosed = false LIMIT 10)`.',
          '**Searching Across Multiple Objects in Apex & Tests**: Cast each nested list (`List<Account> accts = (List<Account>) searchResults[0];`) cleanly. Remember that SOSL searches are asynchronous in indexing—newly created `@isTest` records won’t show up unless you register their IDs via **`Test.setFixedSearchResults(fixedIds)`**!',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Multi-Object SOSL Search with Per-Object Filters & Limits',
    syntaxLang: 'sosl',
    syntaxCode: `FIND {Acme* OR "Cloud Nine"} IN ALL FIELDS
RETURNING
  Account(Id, Name, Industry, AnnualRevenue WHERE Rating = 'Hot' ORDER BY Name ASC LIMIT 10),
  Contact(Id, FirstName, LastName, Email, Phone WHERE Email != null LIMIT 10),
  Lead(Id, Name, Company, Status WHERE IsConverted = false LIMIT 5),
  Case(Id, CaseNumber, Subject, Priority WHERE IsClosed = false LIMIT 5)`,
    syntaxExplanation:
      'Executes 1 single search index lookup across 4 unrelated objects simultaneously, returning only matching fields filtered and sorted per object.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Dynamic Apex Search.query() + Test.setFixedSearchResults()',
        language: 'apex',
        code: `public with sharing class GlobalSearchService {
    @AuraEnabled(cacheable=true)
    public static Map<String, List<SObject>> searchCRM(String keyword) {
        String safeTerm = String.escapeSingleQuotes(keyword.trim()) + '*';
        List<List<SObject>> results = Search.query(
            'FIND {' + safeTerm + '} IN NAME FIELDS ' +
            'RETURNING Account(Id, Name, Industry LIMIT 5), ' +
            'Contact(Id, Name, Email LIMIT 5), ' +
            'Opportunity(Id, Name, StageName LIMIT 5)'
        );
        return new Map<String, List<SObject>>{
            'Accounts'      => results[0],
            'Contacts'      => results[1],
            'Opportunities' => results[2]
        };
    }
}

// Inside @isTest class (MANDATORY for SOSL tests!):
// Id[] fixedIds = new Id[]{ testAcc.Id, testCon.Id };
// Test.setFixedSearchResults(fixedIds);`,
        explanation:
          'Escapes user input for `Search.query()`, unpacks `List<List<SObject>>` by index `[0]..[2]`, and uses `Test.setFixedSearchResults()` in unit tests.',
      },
    ],
    company: 'OmniDesk Support',
    scenarioProblem:
      'A custom LWC omnibox global search ran 4 separate SOQL queries (`Account`, `Contact`, `Lead`, `Case`) each using `LIKE \'%term%\'`, hitting 3.4-second timeouts and Non-Selective Query errors on 800,000 rows.',
    scenarioSolution:
      'Replaced all 4 `LIKE` SOQL queries with 1 single SOSL `FIND {term*} IN ALL FIELDS RETURNING Account(...), Contact(...), Lead(...), Case(...)` search.',
    scenarioOutcome:
      'Consumed 1 SOSL call instead of 4 slow SOQL table scans, dropping search latency from 3,400 ms to 145 ms.',
    demoSteps: [
      'Execute a multi-object `FIND {Acme*} IN ALL FIELDS RETURNING Account(...), Contact(...)` query in Coding Playground.',
      'Test switching `IN ALL FIELDS` to `IN NAME FIELDS` and `IN EMAIL FIELDS`.',
      'Inspect how `List<List<SObject>>` maps index `[0]` and `[1]` to each object in `RETURNING`.',
    ],
    mistakes: [
      'Forgetting **`Test.setFixedSearchResults(idList)`** in Apex unit tests—causing SOSL assertions to fail with 0 records.',
      'Searching terms with only 1 character before `*` or starting a term with a leading `*` (`FIND {*acme}` is invalid).',
      'Using **`FIND {term}`** inside static Apex brackets `[FIND {term} ...]` (inline Apex uses single quotes `[FIND \'term\' ...]`, whereas dynamic `Search.query()` and REST use braces `{term}`).',
      'Using SOSL to run `COUNT()` or `SUM()` aggregations (SOSL does not support aggregate functions—use SOQL!).',
    ],
    interviewQ1: [
      'What are the key differences between SOQL and SOSL?',
      'SOQL queries structured fields on a single object (plus parent/child links), returns `List<SObject>`, supports Aggregates (`SUM`, `GROUP BY`), and allows 100 sync queries / 50k rows. SOSL performs indexed full-text search across multiple unrelated objects simultaneously, returns `List<List<SObject>>`, and allows 20 sync queries / 2,000 total rows.',
    ],
    interviewQ2: [
      'What does `Search.query()` return and how do you extract records per object?',
      'It returns **`List<List<SObject>>`**, where each inner list matches the exact sequence of objects declared in `RETURNING` (`results[0]` for the 1st object, `results[1]` for the 2nd, etc.).',
    ],
    interviewQ3: [
      'Why does a SOSL query return 0 results in an Apex unit test right after inserting test records, and how do you fix it?',
      'Records inserted in `@isTest` transactions are not indexed into Salesforce’s search index. You must explicitly mock the search hits using **`Test.setFixedSearchResults(new Id[]{ record.Id })`** prior to running the SOSL query.',
    ],
    assignmentTask:
      'Build a Global Search service using dynamic SOSL across `Account`, `Contact`, `Opportunity`, and `Case` with per-object `WHERE` filters, plus a complete `@isTest` method using `Test.setFixedSearchResults`.',
    deliverable: 'Multi-Object SOSL Search Service + Unit Test.',
  },
  {
    id: 'dev-dml',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 9,
    title: 'Apex & Salesforce Database — SOQL in Apex, DML & Database Methods',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Bridge Apex logic with the Salesforce Database: executing static/dynamic SOQL in Apex, persisting records with `INSERT`, `UPDATE`, `DELETE`, `UPSERT`, partial-success `Database.*` methods, Governor Limits, and Bulkification.',
    customTheory: [
      '**SOQL in Apex**: Embed database queries directly inside `[SELECT ...]` brackets returning `List<SObject>`, single `SObject`, `Map<Id, SObject>`, or `AggregateResult[]`. Always pass dynamic inputs via Apex **bind variables** (`WHERE Industry = :targetIndustry AND AccountId IN :acctIds`) to prevent SOQL Injection, enforce `WITH USER_MODE` in UI controllers, and stream large sets via `for (List<Account> chunk : [SELECT ...])`.',
      '**DML Statements (`INSERT`, `UPDATE`, `UPSERT`, `DELETE`, `UNDELETE`, `MERGE`)**: Standalone DML statements are **all-or-nothing**—if 1 record out of 200 fails a Validation Rule, the entire list throws `DmlException` and rolls back. **`UPSERT`** inserts new rows or updates existing rows using either Salesforce `Id` or an **External ID** field (`upsert contactList External_Id__c;`).',
      '**`Database.*` Methods, Governor Limits & Bulkification**: `Database.insert(records, false)` (or `update`, `upsert`, `delete`) sets `allOrNone = false` for **partial success**, returning `Database.SaveResult[]` / `UpsertResult[]` / `DeleteResult[]` without throwing! Always pair with `AccessLevel.USER_MODE`, `Database.setSavepoint()` for manual rollbacks, and never place SOQL or DML inside a loop (**100 SOQL / 150 DML / 10,000 DML rows** per sync transaction).',
    ],
    coreConcepts: [
      'SOQL in Apex: Inline `[SELECT ...]` with `:bindVars`, `WITH USER_MODE`, `Database.query()` for dynamic fields, and chunked SOQL For Loops.',
      'DML Operations (`INSERT`, `UPDATE`, `DELETE`, `UPSERT`, `UNDELETE`, `MERGE`): All-or-nothing standalone DML vs External-ID `upsert`.',
      '`Database.*` Methods, Limits & Bulkification: Partial success (`allOrNone = false`) returning `SaveResult[]`, `Savepoint` rollback, and 150 DML / 100 SOQL bulk patterns.',
    ],
    keyRules: [
      'NEVER run SOQL or DML inside a `for` loop—collect records in a `List<SObject>` / `Map<Id, SObject>` and run **1 single DML call** after the loop (`!list.isEmpty()`).',
      'Remember `Database.insert(list, false)` does NOT throw `DmlException` on row errors—inspect `!sr.isSuccess()` and `sr.getErrors()`!',
    ],
    topicGroups: [
      {
        heading: 'SOQL in Apex & DML Operations (INSERT, UPDATE, DELETE, UPSERT)',
        points: [
          '**SOQL in Apex**: Bracket queries `[SELECT Id, Name FROM Account WHERE Id IN :idSet WITH USER_MODE]` bind directly to Apex Lists/Sets. Avoid string concatenation (`\'WHERE Name = \\\'\' + input`) which risks SOQL injection—use `:bindVar` or `Database.queryWithBinds()`.',
          '**`INSERT` & `UPDATE`**: `insert newAccounts;` creates records and automatically populates generated `.Id` fields back onto every SObject in the list! `update existingAccounts;` saves modified fields on records that already have an `Id` (never pass duplicate `Id`s in a List—deduplicate via a `Map<Id, SObject>` first).',
          '**`UPSERT` (Insert + Update via External ID)**: `upsert invoices Invoice_Ext_Id__c;` updates rows matching `Invoice_Ext_Id__c` and inserts brand-new rows where no match exists—hugely popular for ERP/middleware syncs.',
          '**`DELETE`, `UNDELETE` & `MERGE`**: `delete oldLeads;` sends rows to the Recycle Bin for 15 days (`Database.emptyRecycleBin()` purges them); `undelete [SELECT Id FROM Lead WHERE IsDeleted = true ALL ROWS];` restores them; `merge masterAcct duplicateAcct;` combines duplicates (`Account`, `Contact`, `Lead`).',
        ],
      },
      {
        heading: 'Database.* Methods, Governor Limits & Bulkification',
        points: [
          '**`Database.*` Partial-Success Methods**: `Database.insert(list, false)` / `Database.update(list, false)` / `Database.upsert(list, ExtIdField, false)` / `Database.delete(list, false)` allow valid records to commit while failing rows return structured `Database.Error` objects inside `SaveResult[]` or `UpsertResult[]`. Also supports `AccessLevel.USER_MODE` enforcement!',
          '**Transaction Control (`Savepoint` & `Rollback`)**: Create a snapshot `Savepoint sp = Database.setSavepoint();` before multi-step DML (`Account` insert → `Opportunity` insert). If step 2 throws an exception, call `Database.rollback(sp);` in `catch` to undo step 1 cleanly.',
          '**Governor Limits & Bulkification**: Every synchronous transaction shares **100 SOQL queries** (50,000 rows), **150 DML statements** (10,000 DML rows total), **10s CPU**, and **6 MB Heap**. Always bulkify: (1) Collect IDs in `Set<Id>`; (2) Run 1 SOQL outside loops; (3) Build `List`/`Map`; (4) Check `if (!toUpdate.isEmpty())` before running 1 DML.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: SOQL in Apex + INSERT, UPDATE, UPSERT & DELETE Operations',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class AccountSyncService {
    public static void syncAndMaintain(Set<Id> acctIds, List<Contact> externalContacts) {
        // 1. SOQL in Apex with bind variable & USER_MODE
        List<Account> accts = [
            SELECT Id, Name, Rating FROM Account WHERE Id IN :acctIds WITH USER_MODE
        ];
        // 2. UPDATE in bulk (1 DML outside loop)
        for (Account a : accts) {
            a.Rating = 'Hot';
        }
        if (!accts.isEmpty()) update accts;

        // 3. INSERT a new record (Id auto-populates after insert!)
        Task followUp = new Task(Subject = 'VIP Sync Complete', WhatId = accts[0].Id);
        insert followUp;

        // 4. UPSERT using an External ID field (inserts new, updates matches)
        upsert externalContacts Contact.Fields.External_CRM_Id__c;

        // 5. DELETE obsolete logs
        List<Task> staleTasks = [SELECT Id FROM Task WHERE Status = 'Completed' AND CreatedDate < LAST_N_DAYS:365 LIMIT 200];
        if (!staleTasks.isEmpty()) delete staleTasks;
    }
}`,
    syntaxExplanation:
      'Illustrates static SOQL with bind variable `:acctIds`, bulk `update`, `insert`, External ID `upsert`, and safe `!list.isEmpty()` `delete`.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Database.insert Partial Success + Savepoint Rollback',
        language: 'apex',
        code: `Savepoint sp = Database.setSavepoint();
try {
    Database.SaveResult[] results = Database.insert(contactsToInsert, false, AccessLevel.USER_MODE);
    List<String> failedReasons = new List<String>();

    for (Integer i = 0; i < results.size(); i++) {
        if (!results[i].isSuccess()) {
            for (Database.Error err : results[i].getErrors()) {
                failedReasons.add('Row ' + i + ' [' + err.getFields() + ']: ' + err.getMessage());
            }
        }
    }
    System.debug('Partial failures logged: ' + failedReasons);
} catch (Exception ex) {
    Database.rollback(sp); // Undo multi-object partial writes if fatal exception occurs
    throw ex;
}`,
        explanation:
          '`allOrNone = false` commits valid rows and captures per-row validation failures via `SaveResult[]`, while `Savepoint` rolls back multi-step writes on fatal faults.',
      },
    ],
    company: 'PulsePay',
    scenarioProblem: 'Nightly sync aborted all 1,000 customer updates whenever 1 single row failed a Validation Rule, and an un-bulkified loop triggered `Too many DML statements: 151`.',
    scenarioSolution: 'Moved DML outside loops into a single `Database.update(list, false)` call and logged failed `SaveResult` messages to `Integration_Error__c`.',
    scenarioOutcome: '99.8% of records stay synced in 1 DML call instead of 151+, while admins review only exception rows.',
    demoSteps: [
      'Compare standalone `insert list` vs `Database.insert(list, false)`.',
      'Inspect `Database.UpsertResult` using an External ID field.',
      'Practice `Database.setSavepoint()` and `Database.rollback(sp)` across two linked objects.',
    ],
    mistakes: [
      'Wrapping `Database.insert(list, false)` in `try/catch` expecting `DmlException` (it returns errors in `SaveResult[]` instead of throwing!).',
      'Putting `insert` or `update` inside a `for` loop (hits `Too many DML statements: 151`).',
      'Calling `upsert list;` without specifying an External ID when records don’t have Salesforce `Id`s (all rows just insert as duplicates!).',
    ],
    interviewQ1: ['What is the difference between `insert list` and `Database.insert(list, false)`?', '`insert` is all-or-nothing—it throws `DmlException` and rolls back all records if even 1 fails. `Database.insert(list, false)` allows partial success, committing valid rows and returning `SaveResult[]` for failures.'],
    interviewQ2: ['What are the SOQL and DML Governor Limits per synchronous transaction?', '**100 SOQL queries** (50,000 rows retrieved) and **150 DML statements** (10,000 total rows processed across all DML).'],
    interviewQ3: ['How does `upsert` know whether to insert or update, and how do you roll back multiple sequential DML calls?', '`upsert` matches on Salesforce `Id` or a specified **External ID** field (`upsert list Ext_Id__c;`). To roll back multiple DML operations, capture `Savepoint sp = Database.setSavepoint();` and call `Database.rollback(sp);`.'],
    assignmentTask: 'Write an Apex service running SOQL in Apex with bind variables, updating valid Accounts via `Database.update(list, false, AccessLevel.USER_MODE)`, upserting Contacts via External ID, and logging `SaveResult` errors.',
    deliverable: 'Bulkified Apex Database Service + SaveResult logger.',
  },
  {
    id: 'dev-triggers',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 10,
    title: 'Apex Triggers — What is Trigger, Syntax, Before vs After',
    estimatedMinutes: 40,
    level: 'Intermediate',
    summary:
      'Master what an Apex Trigger is, exact Trigger syntax (`trigger Name on SObject (events...)`), and when to execute logic in a **Before Trigger** vs an **After Trigger**.',
    customTheory: [
      '**What is an Apex Trigger?** An Apex Trigger is event-driven Apex code attached to a specific Standard or Custom Object (`Account`, `Opportunity`, `Invoice__c`). Whenever records on that object are saved, deleted, or restored—whether from the Lightning UI, Record-Triggered Flow, REST/SOAP API, or Data Loader—Salesforce automatically invokes your Trigger as part of the Save Order of Execution.',
      '**Exact Trigger Syntax & Logic-Less Pattern**: Syntax follows `trigger TriggerName on ObjectApiName (event1, event2, ...) { HandlerClass.run(); }`. Salesforce executes Triggers **per DML chunk (up to 200 records)**, not once per single click. Always keep the `.trigger` file 1–5 lines long (a "Logic-Less Trigger") and delegate immediately to an Apex Trigger Handler class so code stays testable and modular.',
      '**Before Trigger vs After Trigger**: **Before Triggers** (`before insert`, `before update`, `before delete`) run *before* Salesforce commits records to the database. Modify fields on `Trigger.new` directly with **ZERO extra DML**, or cancel invalid saves using `.addError()`. **After Triggers** (`after insert`, `after update`, `after delete`, `after undelete`) run *after* the database assigns Record `Id`s and system timestamps (`Trigger.new` is **read-only!**)—use them to create/update related child/parent records or launch async Queueables.',
    ],
    coreConcepts: [
      'What is a Trigger & Trigger Syntax: `trigger OpportunityTrigger on Opportunity (before insert, after insert, ...)`—strictly 1 Trigger per Object.',
      'Before Trigger: Runs before DB write; mutate `Trigger.new` fields in-memory (0 DML needed) or block saves with `rec.addError()`.',
      'After Trigger: Runs after DB write (`Id` and formula values exist, `Trigger.new` is read-only); insert/update related objects safely.',
    ],
    keyRules: [
      'Maintain strictly **ONE Trigger per Object**: Multiple triggers on the same object execute in unpredictable order!',
      'Never run `update Trigger.new;` inside a `before` trigger (unnecessary DML) and never mutate `Trigger.new` inside an `after` trigger (`Record is read-only` crash).',
    ],
    topicGroups: [
      {
        heading: 'What is a Trigger & Trigger Syntax',
        points: [
          '**Automatic Database Hook**: Triggers fire across ALL entry points (UI clicks, Flows, Batch Apex, API integrations, Data Loader) whenever DML touches the target SObject.',
          '**Trigger Syntax**: `trigger AccountTrigger on Account (before insert, before update, before delete, after insert, after update, after delete, after undelete) { AccountTriggerHandler.run(); }`.',
          '**7 Supported Events**: `before insert`, `before update`, `before delete`, `after insert`, `after update`, `after delete`, and `after undelete` (note: NO `before undelete` exists!).',
        ],
      },
      {
        heading: 'Before Trigger vs After Trigger',
        points: [
          '**When to Use `before` Triggers**: (1) Auto-defaulting or normalizing fields on the SAME record (`a.Industry = \'Technology\'`) with **0 extra DML statements**; (2) Complex cross-object validation blocking the save via `a.addError(\'...\')` or `a.Field__c.addError(\'...\')`. Note: `Id` is `null` in `before insert`!',
          '**When to Use `after` Triggers**: (1) Creating child records needing the parent’s newly generated `Id` (`new Contact(AccountId = a.Id)`); (2) Updating parent Account rollups; (3) Enqueueing Queueable Apex or publishing Platform Events.',
          '**Read-Only Rule**: In `after` triggers, the record has already passed to the DB save step, so `Trigger.new` is locked as **read-only**—modifying it throws `System.FinalException: Record is read-only`.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Standard Logic-Less Trigger Syntax',
    syntaxLang: 'apex',
    syntaxCode: `// Strictly ONE Trigger per Object — delegates immediately to Handler class
trigger AccountTrigger on Account (
    before insert,
    before update,
    before delete,
    after insert,
    after update,
    after delete,
    after undelete
) {
    AccountTriggerHandler.run(
        Trigger.operationType,
        Trigger.new,
        Trigger.old,
        Trigger.newMap,
        Trigger.oldMap
    );
}`,
    syntaxExplanation:
      'Clean declarative `.trigger` wrapper supporting all 7 trigger events while keeping business logic modular and unit-testable inside `AccountTriggerHandler`.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Before Trigger (0-DML Field Mutate + Validation) vs After Trigger (Child DML)',
        language: 'apex',
        code: `public with sharing class AccountTriggerHandler {
    public static void handleBeforeInsert(List<Account> newAccounts) {
        // BEFORE TRIGGER: Mutate Trigger.new directly -> ZERO DML statements consumed!
        for (Account acc : newAccounts) {
            if (String.isBlank(acc.Rating)) {
                acc.Rating = 'Warm';
            }
            if (acc.AnnualRevenue != null && acc.AnnualRevenue < 0) {
                acc.AnnualRevenue.addError('Annual Revenue cannot be negative.');
            }
        }
    }

    public static void handleAfterInsert(List<Account> newAccounts) {
        // AFTER TRIGGER: Record Ids now exist -> safe to link child Onboarding Tasks!
        List<Task> kickoffTasks = new List<Task>();
        for (Account acc : newAccounts) {
            kickoffTasks.add(new Task(
                Subject = 'Welcome Call: ' + acc.Name,
                WhatId = acc.Id,
                OwnerId = acc.OwnerId,
                Priority = 'High'
            ));
        }
        if (!kickoffTasks.isEmpty()) insert kickoffTasks;
    }
}`,
        explanation:
          '`handleBeforeInsert` sets defaults and checks errors directly on `Trigger.new` with 0 DML; `handleAfterInsert` uses the committed `acc.Id` to insert child Tasks in 1 bulk DML statement.',
      },
    ],
    company: 'Nexus Cloud',
    scenarioProblem: 'Three separate triggers existed on Account causing conflicting field overwrites, and one `after insert` trigger crashed with `Record is read-only` while trying to set `acc.Rating`.',
    scenarioSolution: 'Consolidated all 3 triggers into 1 `AccountTrigger` delegating to `AccountTriggerHandler`, moving field defaults into `before insert` and child Task creation into `after insert`.',
    scenarioOutcome: 'Deterministic execution order, zero `FinalException` crashes, and 2 fewer DML calls per transaction.',
    demoSteps: [
      'Write a 1-trigger-per-object wrapper using `Trigger.operationType`.',
      'Default a field in `before insert` (no DML) and verify `.addError()` cancels save.',
      'Create a related child record in `after insert` using the newly assigned `Id`.',
    ],
    mistakes: [
      'Mutating a field on `Trigger.new` inside an `after` trigger (throws `System.FinalException: Record is read-only`).',
      'Creating multiple triggers on the same SObject (order of execution is non-deterministic).',
      'Calling `update newAccounts;` inside `before insert` or `before update`.',
    ],
    interviewQ1: ['What is an Apex Trigger and when should you use a `before` vs `after` trigger?', 'An Apex Trigger is database-event-driven Apex on an SObject. Use **`before`** to validate (`.addError()`) or modify fields on the incoming record itself with ZERO extra DML; use **`after`** when you need the committed Record `Id` or must DML related child/parent records.'],
    interviewQ2: ['Why should you never modify `Trigger.new` in an `after` trigger?', 'Because the record has already been written to the database save buffer; Salesforce locks `Trigger.new` as read-only and throws `System.FinalException: Record is read-only`.'],
    interviewQ3: ['Why is having two triggers on the same object (`AccountTrigger1` and `AccountTrigger2`) an anti-pattern?', 'Salesforce does not guarantee the execution order between multiple triggers on the same object, causing unpredictable overwrites and wasted SOQL/DML limits.'],
    assignmentTask: 'Build a logic-less `AccountTrigger` + `AccountTriggerHandler` that defaults fields + validates in `before insert` and creates a primary Contact in `after insert`.',
    deliverable: 'Logic-less Trigger + Before/After Handler Class.',
  },
  {
    id: 'dev-trigger-events',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 11,
    title: 'Trigger DML Events — Insert, Update, Delete & Undelete',
    estimatedMinutes: 40,
    level: 'Intermediate',
    summary:
      'Deep dive into all 4 DML event pairs (`Insert`, `Update`, `Delete`, `Undelete`): exact timing, delta detection on Update, deletion blocking on Delete, and Recycle Bin restoration on Undelete.',
    customTheory: [
      '**`Insert` (`before insert`, `after insert`)**: Fires strictly for brand-new records. `Trigger.old` and `Trigger.oldMap` are `null`. Use `before insert` to normalize inputs or block bad inserts before an `Id` is generated; use `after insert` to insert child records or roll up counts to Parent records.',
      '**`Update` (`before update`, `after update`)**: Fires when existing records are modified. Both `new/newMap` and `old/oldMap` exist! Always compare `newRec.Field__c != oldMap.get(newRec.Id).Field__c` so logic fires ONLY when the target field actually changed—and protect `after update` DML on the same object with a `Set<Id>` recursion guard.',
      '**`Delete` (`before delete`, `after delete`) & `Undelete` (`after undelete`)**: During `Delete`, `Trigger.new` and `newMap` are `null`—use `before delete` on `Trigger.old` with `.addError()` to protect critical records from deletion, and `after delete` to decrement parent rollups. When users restore a record from the Recycle Bin, ONLY **`after undelete`** fires (there is **NO `before undelete`**!)—ideal for re-incrementing parent totals.',
    ],
    coreConcepts: [
      '`Insert` (`before/after insert`): New records enter the org (`old` is null; `newMap` exists only in `after insert`).',
      '`Update` (`before/after update`): Compare `newRec` vs `oldMap.get(id)` to detect exact field changes and guard against recursive `after update` loops.',
      '`Delete` (`before/after delete`) & `Undelete` (`after undelete` ONLY): Protect records in `before delete`; recalculate parent rollups across `insert`, `update`, `delete`, AND `undelete`!',
    ],
    keyRules: [
      'A complete custom rollup engine MUST handle all 4 `after` events (`after insert`, `after update`, `after delete`, `after undelete`) or parent totals go stale on deletes/restores!',
      'Never write `before undelete` in trigger syntax—Salesforce only fires `after undelete` for Recycle Bin restores.',
    ],
    topicGroups: [
      {
        heading: 'Insert & Update Events',
        points: [
          '**`before insert` vs `after insert`**: In `before insert`, `Trigger.new` items have `Id == null`, so you cannot use `Trigger.newMap` or set child `ParentId`. Once `after insert` fires, `Id` and `Trigger.newMap` are populated.',
          '**`before update` vs `after update`**: Both `Trigger.newMap` and `Trigger.oldMap` exist. Check `if (opp.Amount != oldMap.get(opp.Id).Amount)` before collecting parent IDs so unrelated edits (e.g., changing `Description`) don’t waste SOQL queries.',
          '**Recursion Guard on `after update`**: If an `after update` trigger runs `update` on the same object (or a workflow field update triggers a re-run), guard processed IDs in `private static Set<Id> processedIds`.',
        ],
      },
      {
        heading: 'Delete & Undelete Events',
        points: [
          '**`before delete` (Guardrail)**: Iterate over `Trigger.old` and call `oldRec.addError(\'Cannot delete...\')` to block UI, API, or Data Loader deletions of Closed Won deals or billed Invoices.',
          '**`after delete` (Cascade / Rollup Recalc)**: Records are gone from the primary table (`Trigger.new` is `null`), so gather parent `AccountId`s from `Trigger.old` to recalculate child counts/sums.',
          '**`after undelete` (Recycle Bin Restore)**: Fires ONLY after a user restores a soft-deleted record from the Recycle Bin (`Trigger.new` and `newMap` are available; `old` is `null`). Flows do NOT support `undelete`—Apex triggers are mandatory here!',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Full 4-Event Rollup Handler (Insert, Update, Delete, Undelete)',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class OpportunityRollupHandler {
    public static void run(
        System.TriggerOperation op,
        List<Opportunity> newList,
        List<Opportunity> oldList,
        Map<Id, Opportunity> oldMap
    ) {
        Set<Id> accountIds = new Set<Id>();

        if (op == System.TriggerOperation.AFTER_INSERT || op == System.TriggerOperation.AFTER_UNDELETE) {
            for (Opportunity o : newList) {
                if (o.AccountId != null) accountIds.add(o.AccountId);
            }
        } else if (op == System.TriggerOperation.AFTER_UPDATE) {
            for (Opportunity o : newList) {
                Opportunity prev = oldMap.get(o.Id);
                // Recalculate BOTH old and new Accounts if AccountId or Amount changed!
                if (o.Amount != prev.Amount || o.AccountId != prev.AccountId) {
                    if (o.AccountId != null) accountIds.add(o.AccountId);
                    if (prev.AccountId != null) accountIds.add(prev.AccountId);
                }
            }
        } else if (op == System.TriggerOperation.AFTER_DELETE) {
            for (Opportunity o : oldList) {
                if (o.AccountId != null) accountIds.add(o.AccountId);
            }
        }

        if (!accountIds.isEmpty()) recalculateAccountPipeline(accountIds);
    }
}`,
    syntaxExplanation:
      'Handles Insert, Update (including reparenting to a new Account!), Delete, and Undelete cleanly using `Trigger.newList`, `oldList`, and `oldMap`.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Delete Protection (before delete) + Recycle Bin Tagging (after undelete)',
        language: 'apex',
        code: `public static void handleBeforeDelete(List<Opportunity> oldOpps) {
    for (Opportunity opp : oldOpps) {
        if (opp.StageName == 'Closed Won') {
            opp.addError('Closed Won Opportunities cannot be deleted for SOX compliance.');
        }
    }
}

public static void handleAfterUndelete(List<Opportunity> restoredOpps) {
    // Trigger.new in after undelete is READ-ONLY -> create cloned SObjects for DML update!
    List<Opportunity> updates = new List<Opportunity>();
    for (Opportunity opp : restoredOpps) {
        updates.add(new Opportunity(
            Id = opp.Id,
            Description = 'Restored from Recycle Bin on ' + Date.today().format()
        ));
    }
    if (!updates.isEmpty()) update updates;
}`,
        explanation:
          'Uses `before delete` with `.addError()` on `Trigger.old` to block deletion, and clones restored `after undelete` records into a new List because `Trigger.new` is read-only.',
      },
    ],
    company: 'ApexLedger Finance',
    scenarioProblem: 'Custom pipeline totals on Account became inaccurate whenever Opportunities were reparented to another Account, deleted, or restored from the Recycle Bin—and reps accidentally deleted Closed Won deals.',
    scenarioSolution: 'Implemented `before delete` `.addError()` protection plus a unified `after insert / after update / after delete / after undelete` rollup handler that tracks both `o.AccountId` and `prev.AccountId` on reparenting.',
    scenarioOutcome: '100% accurate real-time pipeline totals across every create, move, delete, and Recycle Bin restore.',
    demoSteps: [
      'Trace which list (`Trigger.new` vs `Trigger.old`) is non-null for Insert, Update, Delete, and Undelete.',
      'Test reparenting a child Opportunity on `after update` so both old and new Accounts recalculate.',
      'Restore a deleted record from the Recycle Bin to observe `after undelete` firing.',
    ],
    mistakes: [
      'Forgetting to add `prev.AccountId` on `after update` when a child record changes parents (old parent’s total stays inflated!).',
      'Trying to mutate `Trigger.new` directly inside `after undelete` without instantiating `new SObject(Id = rec.Id, ...)`.',
      'Attempting to write `before undelete` (compile error—does not exist!).',
    ],
    interviewQ1: ['Why must a Lookup custom rollup trigger subscribe to `after insert`, `after update`, `after delete`, AND `after undelete`?', 'Because creating, editing/reparenting, deleting, or restoring a child from the Recycle Bin all change the parent’s aggregated total; omitting `after delete` or `after undelete` leaves stale parent data.'],
    interviewQ2: ['When an Opportunity is reparented from Account A to Account B, which IDs must your `after update` trigger recalculate?', 'Both `oldMap.get(o.Id).AccountId` (Account A, whose total goes down) and `o.AccountId` (Account B, whose total goes up).'],
    interviewQ3: ['Can Record-Triggered Flows handle `undelete` events?', 'No—Record-Triggered Flows support Create, Update, and Delete only. You must use an Apex `after undelete` Trigger whenever Recycle Bin restoration needs automation.'],
    assignmentTask: 'Build an Opportunity rollup + delete-guard Trigger covering `before delete`, `after insert`, `after update` (including reparenting), `after delete`, and `after undelete`.',
    deliverable: 'Full 4-Event Rollup & Protection Handler + Test Class.',
  },
  {
    id: 'dev-trigger-context',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 12,
    title: 'Trigger Context Variables — new, old, newMap, oldMap & operationType',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Master every Trigger Context Variable (`Trigger.new`, `Trigger.old`, `Trigger.newMap`, `Trigger.oldMap`, `Trigger.isBefore`/`isAfter`, `Trigger.operationType`, `Trigger.size`, `Trigger.isExecuting`) across all 7 events.',
    customTheory: [
      '**Lists vs Maps (`Trigger.new`, `Trigger.old`, `Trigger.newMap`, `Trigger.oldMap`)**: `Trigger.new` holds the incoming `List<SObject>` (`insert`, `update`, `undelete`) and is writable ONLY in `before` triggers. `Trigger.old` holds the prior pre-change state (`update`, `delete` ONLY). `newMap` and `oldMap` index those same records by `Id` (`Map<Id, SObject>`) for instant O(1) old-vs-new field comparison.',
      '**Boolean Flags & `Trigger.operationType`**: Boolean flags (`Trigger.isBefore`, `Trigger.isAfter`, `Trigger.isInsert`, `Trigger.isUpdate`, `Trigger.isDelete`, `Trigger.isUndelete`, `Trigger.isExecuting`) identify context, while `Trigger.size` returns the batch count (1–200). Modern Apex replaces nested `if` chains with `switch on Trigger.operationType` (`BEFORE_INSERT`, `AFTER_UPDATE`, etc.).',
      '**Exact Nullability Matrix**: Why is `Trigger.newMap` `null` in `before insert`? Because records haven’t been inserted yet so no `Id` keys exist! In `delete` (`before` & `after`), `Trigger.new` and `Trigger.newMap` are `null`; only `Trigger.old` and `Trigger.oldMap` exist.',
    ],
    coreConcepts: [
      '`Trigger.new` & `Trigger.newMap`: Incoming records (`new` writable in `before`, read-only in `after`; `newMap` is `null` in `before insert`!).',
      '`Trigger.old` & `Trigger.oldMap`: Original database records prior to change—available ONLY on `update` and `delete`.',
      '`Trigger.operationType`, `Trigger.size` & `Trigger.isExecuting`: Route clean `switch` branches, inspect batch size (1–200), and verify trigger execution context.',
    ],
    keyRules: [
      'Never access `Trigger.newMap` in `before insert` or `Trigger.new` in `delete` (`NullPointerException`).',
      'Always call `oldRec.addError()` on `Trigger.old` in `before delete` to reject deletions.',
    ],
    topicGroups: [
      {
        heading: 'Context Variable Availability Across All 7 Events',
        points: [
          '**`before insert`**: `new` (writable, NO `Id` yet!), `newMap` = `null`, `old` = `null`, `oldMap` = `null`.',
          '**`after insert`**: `new` (read-only, HAS `Id`), `newMap` (available), `old` = `null`, `oldMap` = `null`.',
          '**`before update` / `after update`**: ALL FOUR exist (`new`, `newMap`, `old`, `oldMap`). `new` is writable in `before update` and read-only in `after update`.',
          '**`before delete` / `after delete`**: `new` = `null`, `newMap` = `null`; ONLY `old` and `oldMap` exist.',
          '**`after undelete`**: `new` (read-only) and `newMap` exist (`old` and `oldMap` = `null`).',
        ],
      },
      {
        heading: 'Other Essential Context Variables',
        points: [
          '**`Trigger.operationType`**: System enum (`BEFORE_INSERT`, `AFTER_INSERT`, `BEFORE_UPDATE`, `AFTER_UPDATE`, `BEFORE_DELETE`, `AFTER_DELETE`, `AFTER_UNDELETE`) used with `switch on Trigger.operationType`.',
          '**`Trigger.size`**: Total count of records in the current trigger invocation chunk (e.g., `200` during bulk Data Loader runs).',
          '**`Trigger.isExecuting`**: Returns `true` if the current Apex method was invoked from a trigger context rather than a Visualforce/LWC/Anonymous call.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Detecting Exact Field Transitions via oldMap & Trigger.size',
    syntaxLang: 'apex',
    syntaxCode: `System.debug('Batch records in this chunk: ' + Trigger.size);
for (Opportunity opp : (List<Opportunity>) Trigger.new) {
    Opportunity oldOpp = (Opportunity) Trigger.oldMap.get(opp.Id);
    if (opp.StageName == 'Closed Won' && oldOpp.StageName != 'Closed Won') {
        wonOpps.add(opp);
    }
}`,
    syntaxExplanation: 'Comparing `opp` against `oldMap.get(opp.Id)` fires onboarding ONLY when Stage transitions into Closed Won, while `Trigger.size` tracks chunk batch count.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Field-Level Error Reporting via .addError() & switch on operationType',
        language: 'apex',
        code: `switch on Trigger.operationType {
    when BEFORE_INSERT, BEFORE_UPDATE {
        for (Opportunity opp : (List<Opportunity>) Trigger.new) {
            if (opp.StageName == 'Closed Lost' && String.isBlank(opp.Loss_Reason__c)) {
                opp.Loss_Reason__c.addError('Select a Loss Reason before marking Deal Closed Lost.');
            }
        }
    }
    when BEFORE_DELETE {
        for (Opportunity oldOpp : (List<Opportunity>) Trigger.old) {
            if (oldOpp.Amount > 100000) oldOpp.addError('Enterprise deals > $100k require VP approval to delete.');
        }
    }
}`,
        explanation:
          'Uses `Trigger.operationType` to cleanly branch `Trigger.new` field validation vs `Trigger.old` deletion blocking.',
      },
    ],
    company: 'AlphaCore CRM',
    scenarioProblem: 'Trigger sent duplicate contract emails every time anyone edited an unrelated field on an already Closed Won Opportunity, and threw `NullPointerException` when reading `Trigger.newMap` in `before insert`.',
    scenarioSolution: 'Added `oldOpp.StageName != \'Closed Won\'` transition check using `Trigger.oldMap` and routed events cleanly via `switch on Trigger.operationType`.',
    scenarioOutcome: 'Emails fire strictly once upon winning the deal with zero runtime null crashes.',
    demoSteps: [
      'Trace `Trigger.newMap` and `Trigger.oldMap` availability across all 7 events.',
      'Practice `switch on Trigger.operationType` (`BEFORE_INSERT`, `AFTER_UPDATE`, etc.).',
    ],
    mistakes: [
      'Accessing `Trigger.newMap` in `before insert` (always `null`!).',
      'Accessing `Trigger.new` in `before delete` (always `null`!).',
    ],
    interviewQ1: ['Why is `Trigger.newMap` null in a `before insert` trigger?', 'Because Salesforce has not yet inserted the records into the database, so no Record `Id` keys exist yet.'],
    interviewQ2: ['Which context variables are available in `after delete`?', 'Only `Trigger.old` and `Trigger.oldMap` (`Trigger.new` and `Trigger.newMap` are null).'],
    interviewQ3: ['What does `Trigger.size` return and how can you call `.addError()` on `Trigger.old`?', '`Trigger.size` returns the number of records in the current chunk (1–200). In `before delete`, calling `oldRec.addError(\'...\')` on `Trigger.old` blocks deletion.'],
    assignmentTask: 'Create a reference matrix of all 7 Trigger Events vs availability/mutability of `new`, `old`, `newMap`, and `oldMap`.',
    deliverable: 'Context Matrix + field-change handler method.',
  },
  {
    id: 'dev-bulkification',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 13,
    title: 'Bulk Triggers & Bulkification Patterns',
    estimatedMinutes: 40,
    level: 'Intermediate',
    summary:
      'Every Apex Trigger is a **Bulk Trigger**! Learn why Salesforce sends up to 200 records per chunk and how to use `Set<Id>` + `Map<Id, SObject>` so 1 or 200 records consume the exact same constant SOQL/DML budget.',
    customTheory: [
      '**Why All Triggers Must Be Bulk Triggers**: Whether a user edits 1 record in the UI, or Data Loader imports 1,000 records, Salesforce invokes your Trigger with `Trigger.new` containing **batches of up to 200 records** (1,000 rows = 5 consecutive 200-row chunks inside the *same* or sequential batches!). A trigger written for 1 record (`Trigger.new[0]`) skips 199 records or crashes at row 101 with `LimitException: Too many SOQL queries: 101`.',
      '**The Golden 3-Step Bulk Trigger Pattern**: (1) **Collect**: Loop through `Trigger.new` and store parent/lookup IDs in a `Set<Id>`; (2) **Query Once**: Run 1 single SOQL query outside any loop (`WHERE Id IN :parentIds`) into a `Map<Id, SObject>`; (3) **Stage & Save Once**: Loop through `Trigger.new` again using `map.get(id)` in O(1) time, stage modified records in a `Map<Id, SObject>` (to prevent `Duplicate id in list` errors!), and execute 1 DML outside the loop.',
      '**200-Record Unit Testing & Multi-Chunk Trap**: Always write Apex unit tests inserting/updating **at least 200 records** (`List<Account>`) inside `Test.startTest()`/`Test.stopTest()`. Never use a static `Boolean hasRun = false` recursion flag—if Data Loader sends 400 rows (two 200-row chunks in one transaction), a static boolean blocks the second 200 records! Always use a `Set<Id>` guard instead.',
    ],
    coreConcepts: [
      'Bulk Trigger Mechanics: `Trigger.new` holds up to 200 records per invocation; never hardcode `Trigger.new[0]`.',
      'Constant-Limit Pattern: `Set<Id>` ID collection → 1 SOQL (`WHERE Id IN :ids`) → `Map<Id, SObject>` lookup → 1 DML (`!map.isEmpty()`).',
      'Preventing `Duplicate id in list` & Multi-Chunk Bugs: Stage parent updates in `Map<Id, Account>` and use `Set<Id>` (not `Boolean`) for recursion guards.',
    ],
    keyRules: [
      'Always test every Trigger in Apex unit tests with at least **200 records** to prove bulk safety.',
      'Never call a helper method containing SOQL/DML from inside a `for` loop—and never use `Boolean hasRun` across 400-row batches.',
    ],
    topicGroups: [
      {
        heading: 'Single-Record Anti-Pattern vs Bulk Trigger Pattern',
        points: [
          '**Anti-Pattern (`Trigger.new[0]` or SOQL-in-loop)**: Queries inside `for (Opportunity o : Trigger.new)` work when clicking Save on 1 UI record, then fail spectacularly (`Too many SOQL queries: 101`) when 150 rows arrive via Data Loader or Flow.',
          '**Deduplicating Parent Updates (`Map<Id, Parent>`)**: If 50 Opportunities in the same 200-row batch belong to the *same* Account, pushing into a `List<Account>` triggers `System.ListException: Duplicate id in list` on `update`! Always `put(acc.Id, acc)` into a `Map<Id, Account>` and run `update acctsToUpdate.values();`.',
          '**SOQL For-Loop Heap Optimization**: When querying thousands of child rows inside a trigger, use `for (Contact c : [SELECT ...])` so Salesforce chunks 200 rows at a time in heap memory.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: 100% Bulkified Parent-Update Trigger Handler (1 SOQL + 1 DML for 200 Rows)',
    syntaxLang: 'apex',
    syntaxCode: `// ANTI-PATTERN (NEVER DO THIS): SOQL + DML inside loop -> crashes at 101 records!
// for (Opportunity o : newList) { Account a = [SELECT Id FROM Account WHERE Id = :o.AccountId]; update a; }

// BULK TRIGGER PATTERN: Constant 1 SOQL + 1 DML for 1 to 200 records!
Set<Id> acctIds = new Set<Id>();
for (Opportunity o : newList) {
    if (o.AccountId != null) acctIds.add(o.AccountId);
}
if (acctIds.isEmpty()) return;

Map<Id, Account> acctsToUpdate = new Map<Id, Account>();
for (AggregateResult ar : [
    SELECT AccountId, SUM(Amount) total
    FROM Opportunity
    WHERE AccountId IN :acctIds AND IsClosed = false
    GROUP BY AccountId
]) {
    Id accId = (Id) ar.get('AccountId');
    acctsToUpdate.put(accId, new Account(
        Id = accId,
        Open_Pipeline__c = (Decimal) ar.get('total')
    ));
}
if (!acctsToUpdate.isEmpty()) update acctsToUpdate.values();`,
    syntaxExplanation: 'Uses 1 Aggregate SOQL query and 1 Map-deduplicated DML update regardless of whether 1 or 200 Opportunities were saved.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Proving Bulk Trigger Safety in a 200-Record Unit Test',
        language: 'apex',
        code: `@isTest
private static void testBulkTrigger200Records() {
    Account parentAcc = new Account(Name = 'Bulk Corp');
    insert parentAcc;

    List<Opportunity> opps = new List<Opportunity>();
    for (Integer i = 0; i < 200; i++) {
        opps.add(new Opportunity(
            Name = 'Deal ' + i, AccountId = parentAcc.Id,
            StageName = 'Prospecting', CloseDate = Date.today().addDays(30), Amount = 1000
        ));
    }

    Test.startTest();
    insert opps; // Fires trigger with 200 records in 1 chunk!
    Assert.isTrue(Limits.getQueries() <= 5, 'Must stay well under 100 SOQL limit');
    Test.stopTest();

    Account refreshed = [SELECT Open_Pipeline__c FROM Account WHERE Id = :parentAcc.Id];
    Assert.areEqual(200000, refreshed.Open_Pipeline__c);
}`,
        explanation:
          'Verifies both functional rollup accuracy across 200 records AND checks `Limits.getQueries()` to guarantee O(1) SOQL consumption.',
      },
    ],
    company: 'FreightPulse',
    scenarioProblem: 'Importing 150 Shipments via Data Loader crashed with `System.LimitException: Too many SOQL queries: 101`, and a static `Boolean hasRun` skipped rows 201–400 during 400-row uploads.',
    scenarioSolution: 'Moved the Account query out of the Trigger loop into a `Set<Id>` + `Map<Id, Account>` bulk pattern, replaced the static `Boolean` with `Set<Id>`, and added a 200-record unit test.',
    scenarioOutcome: 'Batches of 200+ Shipments consume only 1 SOQL query and 1 DML statement with zero skipped rows.',
    demoSteps: [
      'Spot SOQL/DML inside loops and `Trigger.new[0]` bugs.',
      'Refactor into `Set<Id>` + `Map<Id, SObject>` + `map.values()` DML.',
      'Verify with a 200-record `Test.startTest()` bulk test.',
    ],
    mistakes: [
      'Writing unit tests with only 1 test record, missing bulk bugs until Data Loader runs.',
      'Using a `List<SObject>` instead of `Map<Id, SObject>` when updating shared parent records (`Duplicate id in list`).',
      'Calling a service method inside a loop that internally executes SOQL.',
    ],
    interviewQ1: ['What does "bulkifying an Apex Trigger" mean?', 'Designing trigger code to process batches of up to 200 records in constant SOQL and DML counts—never placing SOQL, SOSL, or DML statements inside loops and never hardcoding `Trigger.new[0]`.'],
    interviewQ2: ['How do you test whether your trigger is truly bulkified?', 'Insert/update a `List` of 200+ records inside `Test.startTest()` and `Test.stopTest()` and assert `Limits.getQueries() <= 10` along with expected field outcomes.'],
    interviewQ3: ['What happens if two Opportunities in the same batch belong to the same Account and you push updates into a `List<Account>`?', 'DML fails with `Duplicate id in list`. Always stage updates inside `Map<Id, Account>` and call `update map.values()`.'],
    assignmentTask: 'Refactor a broken trigger with SOQL + DML inside a `for` loop into a bulkified handler + 200-record unit test.',
    deliverable: 'Bulkified Trigger Handler + 200-Row Test.',
  },
  {
    id: 'dev-trigger-vs-flow',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 14,
    title: 'Trigger Best Practices, Frameworks & Trigger vs Flow',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Architect clean enterprise automation: apply the 8 essential **Apex Trigger Best Practices** (1 Trigger per Object, Handler Frameworks, Bypass Switches, Order of Execution) and know exactly when to choose **Record-Triggered Flow vs Apex Trigger**.',
    customTheory: [
      '**Trigger Best Practices**: Production Salesforce orgs follow strict standards: (1) **One Trigger per Object**; (2) **Context-specific Logic-less Triggers** delegating to a Handler class; (3) **100% Bulkification** (`Set<Id>`, `Map`, zero SOQL/DML in loops); (4) **`Set<Id>` Recursion Guards**; (5) **Bypass Controls** (`FeatureManagement.checkPermission(\'Bypass_Triggers\')` or Custom Metadata switches for data migrations); (6) **Explicit Field-Change Filters** (`oldMap`); (7) **No hard-coded IDs**; (8) **200+ record Bulk Tests**.',
      '**Trigger vs Flow — Salesforce’s Official Decision Rule**: Always start declarative (**Record-Triggered Flow**) when requirements match standard clicks: Before-Save Flows (`Fast Field Updates`) run faster than Apex Before Triggers for simple same-record field defaults, and After-Save Flows cover related updates, Email Alerts, and simple loops.',
      '**When Apex Triggers Win Over Flow**: Choose **Apex Triggers** when logic demands (a) **`after undelete`** (Flows do NOT fire on Recycle Bin `undelete`!), (b) **High-volume O(1) `Map` lookups / complex algorithms / partial-success `Database.*`**, (c) **`JSON` parsing / Custom Apex Exception handling / Savepoints**, or (d) **Strict CPU performance on massive 10,000+ row Data Loader imports**.',
    ],
    coreConcepts: [
      'Trigger Best Practices: 1 Trigger/Object, Handler Framework, `Set<Id>` recursion guard, Bypass switches (`$Permission`), Bulkified 200-record tests.',
      'Save Order of Execution: Validation Rules → Before-Save Flows → Before Triggers → System Validation → DB Save → After Triggers → Assignment/Workflows → After-Save Flows → Roll-Up Summaries.',
      'Trigger vs Flow Architecture: Before-Save Flow (fastest simple defaults) vs After-Save Flow (admin clicks) vs Apex Trigger (`after undelete`, Maps/Algorithms, `Savepoint`, high scale).',
    ],
    keyRules: [
      'Never run BOTH an After-Save Flow AND an Apex Trigger doing conflicting updates on the same object without knowing the **Order of Execution** (Before Flow runs BEFORE Before Trigger; After Trigger runs BEFORE After-Save Flow!).',
      'Include a **Bypass Toggle** (`Custom Permission` / `Hierarchy Custom Setting`) in both Flows and Trigger Handlers so Data Loader migrations never crash.',
    ],
    topicGroups: [
      {
        heading: '8 Non-Negotiable Trigger Best Practices',
        points: [
          '**1. One Trigger per Object + Logic-Less Trigger**: Route all 7 events into a single Handler class (`AccountTriggerHandler`) for deterministic execution order.',
          '**2. Bulkify Everything**: Zero SOQL, zero SOSL, zero DML inside loops. Test every trigger with 200+ records (`List<SObject>`).',
          '**3. `Set<Id>` Recursion Guard + Change Detection**: Compare `newMap` vs `oldMap` and track handled IDs in `static Set<Id>` (not a single `Boolean`) so multi-chunk 400-record batches aren’t skipped.',
          '**4. Built-in Bypass Switch**: Check `if (FeatureManagement.checkPermission(\'Bypass_Automation\')) return;` at the top of your Handler so integration/migration profiles can bypass cleanly.',
          '**5. No Hardcoded IDs & Respect Sharing/FLS**: Query RecordTypes via `Schema.SObjectType...getRecordTypeInfosByDeveloperName()` and enforce `with sharing` / `WITH USER_MODE`.',
        ],
      },
      {
        heading: 'Trigger vs Flow — When to Use Which?',
        points: [
          '**Use Before-Save Flow When**: Defaulting/updating fields on `$Record` itself before save (runs ~10x faster than legacy tools with zero SOQL/DML), and Admins maintain the rule.',
          '**Use After-Save Flow When**: Creating standard Tasks, sending Email Alerts, calling simple Subflows, or updating child records with low/moderate data complexity.',
          '**Use Apex Trigger When**: (1) You need **`after undelete`** (Recycle Bin restore—Flows cannot run on `undelete`!); (2) You need **Map<Id, SObject> O(1) lookups**, complex string/JSON parsing, `RegEx`, or nested collection joins without burning Flow’s `2,000` executed elements limit; (3) You need partial-success `Database.insert(list, false)` + `Savepoint` rollback; (4) High-throughput Data Loader batches need lowest possible CPU time.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Enterprise Trigger Handler Framework with Bypass & Recursion Guard',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class AccountTriggerHandler {
    @TestVisible private static Boolean bypassForTest = false;
    private static Set<Id> updatedInTx = new Set<Id>();

    public static void run() {
        // Best Practice #4: Permission-based Migration Bypass
        if (bypassForTest || FeatureManagement.checkPermission('Bypass_Account_Trigger')) {
            return;
        }
        switch on Trigger.operationType {
            when BEFORE_INSERT, BEFORE_UPDATE {
                normalizeIndustry((List<Account>) Trigger.new);
            }
            when AFTER_UPDATE {
                syncChangedAccounts((List<Account>) Trigger.new, (Map<Id, Account>) Trigger.oldMap);
            }
        }
    }

    private static void normalizeIndustry(List<Account> accts) {
        for (Account a : accts) {
            if (String.isBlank(a.Industry)) a.Industry = 'Other';
        }
    }

    private static void syncChangedAccounts(List<Account> accts, Map<Id, Account> oldMap) {
        Set<Id> changedIds = new Set<Id>();
        for (Account a : accts) {
            if (a.BillingCity != oldMap.get(a.Id).BillingCity && !updatedInTx.contains(a.Id)) {
                updatedInTx.add(a.Id);
                changedIds.add(a.Id);
            }
        }
        // Query & update Contacts in bulk outside loop...
    }
}`,
    syntaxExplanation:
      'Production-grade Handler combining Custom Permission bypass, `switch on Trigger.operationType`, `Set<Id>` recursion protection, and `oldMap` change filtering.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Trigger vs Flow & Order of Execution Reference',
        language: 'json',
        code: `{
  "orderOfExecutionSummary": [
    "1. System Validation (Page Layout / Required)",
    "2. Record-Triggered Flow (Before-Save / Fast Field Updates)",
    "3. Apex BEFORE Trigger",
    "4. Custom Validation Rules & Duplicate Rules",
    "5. Database Save (Record gets Id, NOT committed yet)",
    "6. Apex AFTER Trigger",
    "7. Assignment Rules -> Auto-Response Rules",
    "8. Record-Triggered Flow (After-Save)",
    "9. Roll-Up Summary Field Recalculation -> DB Commit"
  ],
  "chooseApexTriggerFor": ["after undelete", "O(1) Map joins & >2,000 loop steps", "Database.* partial success & Savepoints"],
  "chooseFlowFor": ["Before-save field defaults", "Screen UI wizards", "Admin-maintained Email Alerts & Scheduled Paths"]
}`,
        explanation:
          'Knowing that Before-Save Flow runs *before* Before Trigger—and After Trigger runs *before* After-Save Flow—prevents subtle overwrite bugs.',
      },
    ],
    company: 'Vanguard FinTech',
    scenarioProblem:
      'Admins built an After-Save Flow alongside an existing Apex Trigger on `Opportunity`; both looped through 200 line items, hitting Flow’s 2,000 executed elements limit and overwriting each other’s fields.',
    scenarioSolution:
      'Consolidated simple field defaults into 1 Before-Save Flow, moved complex Map line-item calculations into the single `OpportunityTriggerHandler` with a `$Permission` bypass switch, and enforced 200-row tests.',
    scenarioOutcome:
      'Eliminated `LimitException` failures on large enterprise Quotes and made execution order 100% predictable.',
    demoSteps: [
      'Trace where Before-Save Flow, Before Trigger, After Trigger, and After-Save Flow fire in Salesforce’s Save Order.',
      'Add a `FeatureManagement.checkPermission()` bypass guard to a Trigger Handler.',
      'Evaluate 4 automation scenarios to pick Before Flow vs After Flow vs Apex Trigger.',
    ],
    mistakes: [
      'Splitting logic across BOTH a Flow and an Apex Trigger that update the same field on the same object without documenting save order.',
      'Forgetting that **Flows cannot execute on `undelete`**—requiring an Apex `after undelete` trigger for Recycle Bin restores.',
    ],
    interviewQ1: [
      'When should you choose an Apex Trigger instead of a Record-Triggered Flow?',
      'Choose an **Apex Trigger** when you need **`after undelete`** support, complex `Map`-based O(1) data lookups that would exceed Flow’s 2,000-element limit, partial-success `Database.*` DML + `Savepoints`, or maximum CPU efficiency on massive batch imports.',
    ],
    interviewQ2: [
      'In Salesforce’s Save Order of Execution, do Before-Save Flows run before or after Apex Before Triggers?',
      '**Before-Save Flows** run *first* (Step 3), followed immediately by **Apex Before Triggers** (Step 4), Validation Rules (Step 5), DB Save, **Apex After Triggers** (Step 8), and finally **After-Save Flows** (Step 14).',
    ],
    interviewQ3: [
      'How do you allow admins or Data Loader jobs to cleanly disable an Apex Trigger without deploying code?',
      'Check a **Custom Permission** (`if (FeatureManagement.checkPermission(\'Bypass_Triggers\')) return;`) or a Hierarchy Custom Setting / Custom Metadata flag inside your Trigger Handler so admins can toggle it per user/profile declaratively.',
    ],
    assignmentTask:
      'Design a hybrid Account automation spec showing what stays in Before-Save Flow vs `AccountTriggerHandler` (with Bypass switch, `Set<Id>` recursion guard, and `after undelete` support).',
    deliverable: 'Hybrid Flow + Trigger Architecture Spec & Handler Class.',
  },
  {
    id: 'dev-limits',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 15,
    title: 'Governor Limits',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary: 'Master synchronous and asynchronous per-transaction limits—SOQL, DML, CPU time, Heap Size, and Callouts—and inspect them at runtime with `Limits.*`.',
    coreConcepts: [
      'Sync Limits: 100 SOQL, 50k SOQL rows, 150 DML, 10k DML rows, 10,000 ms CPU time, 6 MB Heap, 100 Callouts.',
      'Async Limits: 200 SOQL, 60,000 ms CPU time, 12 MB Heap.',
      'Runtime inspection via `Limits.getQueries()`, `Limits.getDmlStatements()`, `Limits.getCpuTime()`, `Limits.getHeapSize()`.',
    ],
    keyRules: [
      'Only query the exact fields you need and always bind `LIMIT` clauses.',
      'Offload heavy processing, PDF generation, or large callouts to Queueable or Batch Apex.',
    ],
    syntaxTitle: 'Runtime Governor Monitoring',
    syntaxLang: 'apex',
    syntaxCode: `if (Limits.getQueries() >= Limits.getLimitQueries() - 10) {\n    System.enqueueJob(new DeferredSyncQueueable(remainingIds));\n} else {\n    processSynchronously(remainingIds);\n}`,
    syntaxExplanation: 'Proactively checks `Limits` headroom and offloads remaining work to Queueable Apex before crashing.',
    company: 'EnterpriseGrid',
    scenarioProblem: 'Complex Quote PDF calculation exceeded the 10,000ms synchronous CPU limit when Quotes had > 120 line items.',
    scenarioSolution: 'Profiled CPU hot spots using `Limits.getCpuTime()`, replaced nested loops with Maps, and moved PDF generation to Queueable Apex (60,000ms limit).',
    scenarioOutcome: 'Zero CPU timeout exceptions on enterprise Quotes.',
    demoSteps: [
      'Inspect `Limits` class methods in Apex.',
      'Compare Sync vs Async resource ceilings.',
    ],
    mistakes: [
      'Thinking `try/catch` can catch `System.LimitException` (LimitExceptions CANNOT be caught in Apex!).',
      'Counting Flow + Trigger + Managed Package queries separately—all share the SAME single transaction limit.',
    ],
    interviewQ1: ['Can you catch a `System.LimitException` using a `try-catch` block?', 'No. Once a Governor Limit is breached, the entire transaction immediately aborts and rolls back; it cannot be caught.'],
    interviewQ2: ['What is the CPU time limit for synchronous vs asynchronous Apex?', '10,000 milliseconds (10s) for synchronous; 60,000 milliseconds (60s) for asynchronous.'],
    interviewQ3: ['Does SOQL wait time count toward Apex CPU time?', 'No! Database query time and HTTP callout wait time do NOT count toward the 10s/60s CPU clock—only Apex/Flow execution cycles count.'],
    assignmentTask: 'Audit a transaction mixing 2 Flows + 1 Trigger + 1 Callout and calculate remaining SOQL, DML, and CPU headroom.',
    deliverable: 'Governor Limit Budget Sheet.',
  },
  {
    id: 'dev-batch',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 16,
    title: 'Batch Apex',
    estimatedMinutes: 40,
    level: 'Advanced',
    summary: 'Process millions of records reliably in isolated chunks (default 200, max 2,000) using `Database.Batchable<SObject>`.',
    coreConcepts: [
      '3 Required Methods: `start` (returns `QueryLocator` up to 50M rows or `Iterable`), `execute` (runs fresh governor limits per chunk), `finish` (post-processing/chaining/email).',
      'Implement `Database.Stateful` if instance variables (like counters) must persist across chunks; otherwise state resets per chunk.',
      'Implement `Database.AllowsCallouts` to perform HTTP callouts inside `execute()`.',
    ],
    keyRules: [
      'Max 5 active/queued Batch jobs concurrently (plus up to 100 in Flex Queue).',
      'In unit tests, ensure your test data fits inside 1 single `execute()` chunk to avoid `No more than one executeBatch can be called` errors.',
    ],
    syntaxTitle: 'Stateful Batch Apex Template',
    syntaxLang: 'apex',
    syntaxCode: `public class AccountCleanupBatch implements Database.Batchable<SObject>, Database.Stateful {\n    public Integer processedCount = 0;\n    public Database.QueryLocator start(Database.BatchableContext bc) {\n        return Database.getQueryLocator([SELECT Id, Rating FROM Account WHERE LastActivityDate < LAST_N_DAYS:365]);\n    }\n    public void execute(Database.BatchableContext bc, List<Account> scope) {\n        for (Account a : scope) { a.Rating = 'Cold'; }\n        update scope;\n        processedCount += scope.size();\n    }\n    public void finish(Database.BatchableContext bc) {\n        System.debug('Total archived: ' + processedCount);\n    }\n}`,
    syntaxExplanation: '`Database.Stateful` preserves `processedCount` across every 200-record batch execution.',
    company: 'ClearData Corp',
    scenarioProblem: 'Needed to recalculate risk scores across 2.4 million stale Accounts nightly without hitting the 50,000 SOQL row cap.',
    scenarioSolution: 'Implemented `Database.Batchable<SObject>` using `Database.getQueryLocator` (50M row limit) with chunk size 200.',
    scenarioOutcome: 'Nightly job processes 2.4M records in 28 minutes with zero failures.',
    demoSteps: [
      'Review `start`, `execute`, and `finish` signatures.',
      'Add `Database.Stateful` and `Database.AllowsCallouts` interfaces.',
    ],
    mistakes: [
      'Inserting 250 test records with batch size 200 in a unit test, causing test failure.',
      'Using `Database.Stateful` to store massive Lists of SObjects, blowing Heap Size.',
    ],
    interviewQ1: ['How many rows can `Database.QueryLocator` return vs a regular SOQL query?', 'Up to 50 million rows in `Batchable.start()` vs 50,000 rows in standard SOQL.'],
    interviewQ2: ['What happens if one batch chunk throws an unhandled exception?', 'Only that specific chunk rolls back; previously committed chunks remain saved, and subsequent chunks still execute.'],
    interviewQ3: ['Can you call another Batch class from `finish()`, and can you call `@future` from `execute()`?', 'You CAN chain a Batch or Queueable from `finish()`; you CANNOT call `@future` from `execute()`.'],
    assignmentTask: 'Write a Batch Apex job + test class that marks stale Leads (> 180 days) as `Closed - Unqualified` and emails summary count in `finish()`.',
    deliverable: 'Batch Apex Class + Test Class.',
  },
  {
    id: 'dev-queueable',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 17,
    title: 'Queueable Apex',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary: 'Queueable Apex provides modern asynchronous execution supporting non-primitive parameters (SObjects/Lists), job ID monitoring, and job chaining.',
    coreConcepts: [
      'Implements `Queueable` (`execute(QueueableContext context)`), invoked via `Id jobId = System.enqueueJob(new MyJob(accounts));`.',
      'Supports passing full SObjects and custom classes (unlike `@future` which only accepts primitives/collections of primitives).',
      'Supports chaining (`System.enqueueJob` inside `execute`) and `Finalizer` (`System.Finalizer`) for robust failure recovery.',
    ],
    keyRules: [
      'Limit: Up to 50 `System.enqueueJob()` calls per synchronous transaction (only 1 from inside another async context unless using max stack depth).',
      'Attach a `Transaction Finalizer` (`System.attachFinalizer`) to retry failed HTTP callouts or log unhandled exceptions.',
    ],
    syntaxTitle: 'Queueable with Callouts & Job ID',
    syntaxLang: 'apex',
    syntaxCode: `public class SyncAccountsQueueable implements Queueable, Database.AllowsCallouts {\n    private List<Account> accounts;\n    public SyncAccountsQueueable(List<Account> accounts) {\n        this.accounts = accounts;\n    }\n    public void execute(QueueableContext ctx) {\n        // Perform REST callout with accounts payload\n    }\n}`,
    syntaxExplanation: 'Queueable receives the actual `List<Account>` directly in its constructor without re-querying.',
    company: 'SyncBridge ERP',
    scenarioProblem: 'Needed to push newly closed Deals to SAP ERP via REST right after Opportunity save, plus retry if SAP returned 503.',
    scenarioSolution: 'Enqueued `ErpSyncQueueable` from `OpportunityTriggerHandler` and attached a `Finalizer` to retry once on callout errors.',
    scenarioOutcome: '99.98% ERP sync reliability with clean async job tracking in Apex Jobs.',
    demoSteps: [
      'Implement `Queueable` + `Database.AllowsCallouts`.',
      'Inspect `AsyncApexJob` status in Setup -> Apex Jobs.',
    ],
    mistakes: [
      'Chaining unbounded Queueable jobs in unit tests (only 1 depth executes inside `Test.stopTest()`).',
      'Forgetting `Database.AllowsCallouts` when making HTTP requests from Queueable.',
    ],
    interviewQ1: ['Name 3 advantages of Queueable Apex over `@future` methods.', 'Accepts SObjects/custom objects as parameters, returns an `AsyncApexJob` ID for monitoring, and supports chaining + Transaction Finalizers.'],
    interviewQ2: ['How do you prevent an infinite loop when chaining Queueable jobs?', 'Check `if (!Test.isRunningTest())` or pass a `remainingBatchCount` / `AsyncOptions.MaximumQueueableStackDepth` guardrail.'],
    interviewQ3: ['What problem does `System.Finalizer` solve for Queueable Apex?', 'It runs guaranteed cleanup/error-logging/retry logic even if the Queueable hits an uncatchable LimitException!'],
    assignmentTask: 'Implement a Queueable Apex class that enriches Accounts via an external mock callout and chains a follow-up Contact sync job.',
    deliverable: 'Queueable + Finalizer implementation.',
  },
  {
    id: 'dev-future',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 18,
    title: 'Future Methods',
    estimatedMinutes: 25,
    level: 'Beginner',
    summary: '`@future` methods execute asynchronously in their own thread, ideal for fire-and-forget callouts or avoiding `MIXED_DML_OPERATION` errors.',
    coreConcepts: [
      'Signature must be `static void` and accept ONLY primitive types, arrays of primitives, or collections of primitives (no SObjects!).',
      'Add `@future(callout=true)` to enable HTTP/SOAP callouts from a Trigger.',
      'Solves `MIXED_DML_OPERATION` when updating Setup objects (`User`, `Group`) alongside Non-Setup objects (`Account`, `Contact`) in the same transaction.',
    ],
    keyRules: [
      'Prefer Queueable Apex for new projects unless specifically solving a simple static fire-and-forget or Mixed DML separation.',
      'You CANNOT call a `@future` method from another `@future` method or from Batch `execute()`.',
    ],
    syntaxTitle: 'Solving Mixed DML with @future',
    syntaxLang: 'apex',
    syntaxCode: `public class UserProvisionService {\n    @future\n    public static void assignPermSetAsync(Set<Id> userIds) {\n        // Runs in separate async transaction to avoid MIXED_DML_OPERATION\n    }\n}`,
    syntaxExplanation: 'Separating Setup DML (`PermissionSetAssignment`) into `@future` avoids Mixed DML exceptions.',
    company: 'EdTech Global',
    scenarioProblem: 'Onboarding trigger inserted a Contact and immediately assigned a Community Permission Set, throwing `MIXED_DML_OPERATION`.',
    scenarioSolution: 'Moved Permission Set assignment into an `@future` helper method.',
    scenarioOutcome: 'Zero Mixed DML errors during automated student onboarding.',
    demoSteps: [
      'Review `@future(callout=true)` syntax.',
      'Practice wrapping async assertions in `Test.startTest()` / `Test.stopTest()`.',
    ],
    mistakes: [
      'Passing `List<Account>` as a parameter to an `@future` method (compile error!).',
      'Forgetting `Test.stopTest()` before asserting `@future` outcomes in tests.',
    ],
    interviewQ1: ['Why can `@future` methods not accept SObjects as parameters?', 'Because SObject field values might change in the database between enqueueing and actual async execution; pass `Set<Id>` and re-query fresh data.'],
    interviewQ2: ['What is `MIXED_DML_OPERATION` and how does `@future` resolve it?', 'Salesforce forbids modifying Setup objects (User, PermissionSetAssignment) and Non-Setup objects (Account, Contact) in the same transaction; `@future` splits the Setup DML into a separate transaction.'],
    interviewQ3: ['What happens if a Trigger calls a `@future` method and that `@future` method updates another object whose Trigger also calls `@future`?', 'Salesforce throws `Future method cannot be called from a future or batch method`. Use `System.isFuture()` checks or Queueable Apex.'],
    assignmentTask: 'Write an Apex helper fixing a Mixed DML error when creating an Account and deactivating a User.',
    deliverable: 'Apex class + Unit Test using `Test.startTest()/stopTest()`.',
  },
  {
    id: 'dev-scheduled',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 19,
    title: 'Scheduled Apex',
    estimatedMinutes: 25,
    level: 'Intermediate',
    summary: 'Automate recurring daily, weekly, or monthly jobs using the `Schedulable` interface and CRON expressions.',
    coreConcepts: [
      'Implements `Schedulable` with `public void execute(SchedulableContext sc)`.',
      'Scheduled either via UI (Setup -> Apex Classes -> Schedule Apex) or `System.schedule(jobName, cronExp, new MyJob())`.',
      'Often acts as a lightweight launcher invoking `Database.executeBatch(new MyBatch())`.',
    ],
    keyRules: [
      'Max 100 scheduled Apex jobs concurrently per org.',
      'Scheduled Apex cannot make synchronous callouts directly—enqueue a Queueable or Batch with `AllowsCallouts` inside `execute()`.',
    ],
    syntaxTitle: 'Schedulable Launching Batch Apex',
    syntaxLang: 'apex',
    syntaxCode: `public class NightlyCleanupScheduler implements Schedulable {\n    public void execute(SchedulableContext sc) {\n        Database.executeBatch(new AccountCleanupBatch(), 200);\n    }\n}\n// Run daily at 2:00 AM: System.schedule('Nightly Cleanup', '0 0 2 * * ?', new NightlyCleanupScheduler());`,
    syntaxExplanation: 'CRON format in Salesforce: `Seconds Minutes Hours Day_of_month Month Day_of_week [Optional_Year]`.',
    company: 'RetailPulse',
    scenarioProblem: 'Expired promotional Coupons remained Active until reps manually checked them.',
    scenarioSolution: 'Scheduled `ExpireCouponsScheduler` at midnight daily via `0 0 0 * * ?` invoking a Batch Apex cleanup.',
    scenarioOutcome: 'Automated daily expiration with zero manual oversight.',
    demoSteps: [
      'Decode a 6-part Salesforce CRON string.',
      'Test `System.schedule()` inside a unit test.',
    ],
    mistakes: [
      'Specifying both Day_of_month and Day_of_week without `?` in one of them (invalid CRON!).',
      'Putting heavy 50k+ row processing directly inside `Schedulable.execute()` instead of calling Batch Apex.',
    ],
    interviewQ1: ['How many parts does a Salesforce CRON expression have?', '6 required parts (Seconds, Minutes, Hours, Day_of_month, Month, Day_of_week) plus 1 optional Year.'],
    interviewQ2: ['Can you make an HTTP callout directly inside a `Schedulable` class?', 'No. You must delegate to a `@future(callout=true)` method, Queueable, or Batch Apex implementing `Database.AllowsCallouts`.'],
    interviewQ3: ['How do you verify in a unit test that a Scheduled job executed?', 'Call `System.schedule(...)` inside `Test.startTest()` / `Test.stopTest()`, then query `CronTrigger` or assert the side-effect data changes after `Test.stopTest()`.'],
    assignmentTask: 'Write a `Schedulable` class scheduled for every Monday at 6:30 AM IST launching a Batch job, plus its unit test.',
    deliverable: 'Schedulable Class + CRON expression + Test.',
  },
  {
    id: 'dev-platform-events',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 20,
    title: 'Platform Events',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'Build loosely coupled event-driven architectures inside Salesforce and with external systems using Publish/Subscribe Platform Events (`__e`).',
    coreConcepts: [
      'Platform Events end in `__e` and are published via `EventBus.publish(eventList)` or Flow Create Records.',
      'Publish Behavior: "Publish After Commit" (waits for transaction success) vs "Publish Immediately" (persists even if transaction rolls back—great for Error Logging!).',
      'Subscribers include Apex Triggers (`after insert`), Flows, LWC `empApi`, and external Pub/Sub API gRPC clients.',
    ],
    keyRules: [
      'Platform Event Triggers always execute as `Automated Process` user in an asynchronous separate transaction.',
      'Platform Events cannot be queried with SOQL (`SELECT` fails) and cannot be updated or deleted.',
    ],
    syntaxTitle: 'Error-Logging Platform Event Publish',
    syntaxLang: 'apex',
    syntaxCode: `System_Error__e evt = new System_Error__e(\n    Class_Name__c = 'OrderSyncService',\n    Message__c = ex.getMessage(),\n    Record_Id__c = orderId\n);\nDatabase.SaveResult sr = EventBus.publish(evt);`,
    syntaxExplanation: 'With "Publish Immediately", this error event survives even if the main DML transaction rolls back!',
    company: 'OmniLogistics',
    scenarioProblem: 'When a checkout transaction failed and rolled back, standard `Error_Log__c` inserts rolled back too, leaving zero diagnostic trail.',
    scenarioSolution: 'Created `System_Error__e` with "Publish Immediately" and an Apex subscriber inserting persistent `Error_Log__c` records.',
    scenarioOutcome: '100% visibility into failed transactions without losing rollback safety.',
    demoSteps: [
      'Design a `__e` Platform Event definition.',
      'Compare Publish After Commit vs Publish Immediately.',
    ],
    mistakes: [
      'Trying to run SOQL on a `__e` event object.',
      'Assuming a Platform Event Trigger runs under the original clicking user’s identity (it runs as Automated Process).',
    ],
    interviewQ1: ['What suffix do Platform Events use, and can they be queried via SOQL?', 'They use `__e` and CANNOT be queried, updated, or deleted via SOQL/DML.'],
    interviewQ2: ['When should you select "Publish Immediately" instead of "Publish After Commit"?', 'For audit/error logging events that must persist even when the publishing transaction rolls back.'],
    interviewQ3: ['How does an LWC subscribe to a Platform Event in real time without polling?', 'Import `subscribe` from `lightning/empApi` and subscribe to `/event/My_Event__e`.'],
    assignmentTask: 'Architect an Order Fulfillment event bus connecting Salesforce Checkout -> External Warehouse -> LWC Toast Notification.',
    deliverable: 'Platform Event Schema + Publisher/Subscriber Apex.',
  },
  {
    id: 'dev-testing',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 21,
    title: 'Apex Testing — @isTest, Test Methods, Start/StopTest & Assertions',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Write deterministic, production-grade **Apex Test Classes** (`@isTest`), **Test Methods**, `Test.startTest()` / `Test.stopTest()` limit-reset blocks, and modern `System.Assert` **Assertions**.',
    customTheory: [
      '**Apex Test Classes & `@isTest` Annotation**: Salesforce requires automated unit tests before deploying Apex to Production. Annotate a class with `@isTest private class AccountServiceTest` so it does NOT count toward your org’s 6 MB Apex code size limit. Inside, mark each test function with `@isTest static void testMethodName()` (preferred over the legacy `testMethod` keyword).',
      '**Test Data Isolation (`@TestSetup`) & `Test.startTest()` / `Test.stopTest()`**: By default (`SeeAllData=false`), test methods CANNOT see existing org records (except Setup metadata like `User`, `Profile`, `RecordType`). Create clean synthetic records inside `@TestSetup static void setupData()` (runs once per class!). Wrap the actual code execution inside `Test.startTest()` and `Test.stopTest()` to (1) reset all Governor Limits for the code under test and (2) force asynchronous `@future`, Queueable, Batch, and Scheduled jobs to finish synchronously before assertions run.',
      '**Modern Assertions (`System.Assert`) & Code Coverage**: Coverage without assertions is dangerous! Always verify behavior with `Assert.areEqual(expected, actual, msg)`, `Assert.isTrue(cond, msg)`, `Assert.isNotNull(val, msg)`, or `Assert.fail(msg)` (modern replacement for `System.assertEquals`). Production requires **75%+ total org Apex coverage** AND **> 0% coverage on every deployed Trigger** (enterprise CI teams enforce 85%+).',
    ],
    coreConcepts: [
      'Apex Test Classes & `@isTest`: `@isTest private class MyTest` + `@isTest static void ...` methods (excluded from 6 MB org code limit).',
      'Test Data & `Test.startTest()` / `Test.stopTest()`: Seed once in `@TestSetup`; wrap execution in `startTest/stopTest` to reset Governor Limits and flush async jobs.',
      'Assertions & Code Coverage: Use `Assert.areEqual` / `Assert.isTrue` / `Assert.throws`—hit positive, negative, and 200-record bulk paths for 75%+ org coverage.',
    ],
    keyRules: [
      'NEVER write `@isTest(SeeAllData=true)` unless testing rare objects like standard Pricebooks where legacy constraints apply (use `Test.getStandardPricebookId()` instead!).',
      'Write meaningful `Assert.*` checks for positive success, negative `.addError()` blocks, and 200+ record bulk safety.',
    ],
    topicGroups: [
      {
        heading: 'Test Classes, @isTest Methods & Test Data',
        points: [
          '**`@isTest` Class & Methods**: Private `@isTest` classes keep test helpers invisible to external callers while allowing full execution by the Apex Test Runner.',
          '**`@TestSetup` Method**: Runs ONCE before all `@isTest` methods in the class; any changes a single test makes to setup records automatically roll back before the next test method starts.',
          '**Test Data Rules**: Always supply required fields (`Name`, `StageName`, `CloseDate`, `LastName`) when inserting synthetic records, or delegate to a central `@isTest public class TestDataFactory`.',
        ],
      },
      {
        heading: 'Test.startTest(), Test.stopTest(), Assertions & Coverage',
        points: [
          '**`Test.startTest()`**: Resets SOQL (100), DML (150), and CPU Governor Limits right after heavy test data creation so setup inserts don’t starve your actual test.',
          '**`Test.stopTest()`**: Ends the isolated limit window and forces `@future`, `Queueable`, `Batch`, and `Schedulable` jobs queued inside to finish synchronously before the next line executes.',
          '**Modern `Assert` Class**: `Assert.areEqual(200, accts.size(), \'Expected 200 accounts\')`, `Assert.isNull(...)`, `Assert.isFalse(...)`—plus checking negative `try { ... Assert.fail(); } catch (DmlException ex) { Assert.isTrue(ex.getMessage().contains(\'...\')); }`.',
          '**Code Coverage Targets**: Production deployment fails if overall Apex coverage < **75%** OR any Trigger in the deployment has **0%** coverage.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Complete @isTest Class with @TestSetup, startTest/stopTest & Assert',
    syntaxLang: 'apex',
    syntaxCode: `@isTest
private class OpportunityTriggerHandlerTest {
    @TestSetup
    static void seedTestData() {
        Account acc = new Account(Name = 'Acme Test Corp');
        insert acc;

        List<Opportunity> opps = new List<Opportunity>();
        for (Integer i = 0; i < 200; i++) {
            opps.add(new Opportunity(
                Name = 'Bulk Deal ' + i,
                AccountId = acc.Id,
                StageName = 'Prospecting',
                CloseDate = Date.today().addDays(30),
                Amount = 500
            ));
        }
        insert opps;
    }

    @isTest
    static void testPositiveBulkUpdateAndRollup() {
        List<Opportunity> opps = [SELECT Id, StageName FROM Opportunity];
        for (Opportunity o : opps) o.StageName = 'Closed Won';

        Test.startTest();
        update opps; // Runs with fresh 100 SOQL / 150 DML budget!
        Assert.isTrue(Limits.getQueries() <= 10, 'Trigger must stay bulk-safe');
        Test.stopTest();

        Account updatedAcc = [SELECT Open_Pipeline__c FROM Account LIMIT 1];
        Assert.areEqual(0, updatedAcc.Open_Pipeline__c, 'Closed Won deals exit open pipeline');
    }
}`,
    syntaxExplanation: '`@TestSetup` builds 200 records once; `Test.startTest()` isolates governor limits for the actual `update` under test, and `Assert.*` validates both limits and business logic.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Testing Negative Validation Errors (.addError) with Assert.fail()',
        language: 'apex',
        code: `@isTest
static void testNegativeDeleteProtection() {
    Opportunity opp = [SELECT Id, StageName FROM Opportunity LIMIT 1];
    opp.StageName = 'Closed Won';
    update opp;

    Test.startTest();
    try {
        delete opp;
        Assert.fail('Expected DmlException when deleting Closed Won deal');
    } catch (DmlException ex) {
        Assert.isTrue(
            ex.getMessage().contains('cannot be deleted'),
            'Unexpected error text: ' + ex.getMessage()
        );
    }
    Test.stopTest();
}`,
        explanation:
          'Verifies negative security/validation triggers actually block bad DML instead of silently succeeding—and checks the exact validation message.',
      },
    ],
    company: 'ApexGuard QA',
    scenarioProblem: 'Deployment to Production blocked at 68% org coverage, tests crashed with `Too many SOQL queries` during setup inserts, and zero assertions caught a silent calculation bug.',
    scenarioSolution: 'Introduced `@TestSetup` + `Test.startTest()/stopTest()` around tested invocations and added positive, negative, and 200-record `Assert.*` checks.',
    scenarioOutcome: 'Coverage rose to 92% and deployments pass reliably in every sandbox and CI pipeline.',
    demoSteps: [
      'Create a `@TestSetup` method seeding 200 parent/child records.',
      'Wrap the core action inside `Test.startTest()` and `Test.stopTest()`.',
      'Verify both positive paths and `try/catch` negative `.addError()` paths with `Assert.*`.',
    ],
    mistakes: [
      'Inserting 200 setup records and running the test action WITHOUT `Test.startTest()`, burning half your governor limits in setup.',
      'Writing tests with zero `Assert.*` statements just to chase 75% line coverage.',
      'Using `@isTest(SeeAllData=true)` and relying on fragile production IDs.',
    ],
    interviewQ1: ['What are the minimum Apex test coverage requirements for Production deployment?', '75% overall Apex code coverage across the org, plus every deployed Trigger must have > 0% coverage (aim for 85%+).'],
    interviewQ2: ['What are the two effects of wrapping code in `Test.startTest()` and `Test.stopTest()`?', '1) Resets governor limits specifically for the code under test; 2) Forces all async jobs (`@future`, Queueable, Batch, Scheduled) to finish synchronously before `Test.stopTest()` returns.'],
    interviewQ3: ['Why should you use `@TestSetup` instead of inserting records separately in every `@isTest` method?', '`@TestSetup` inserts shared test records once per class and resets them via rollback after each test method, cutting test execution time and avoiding repeated DML setup.'],
    assignmentTask: 'Write an `@isTest` class with `@TestSetup`, `Test.startTest()`/`Test.stopTest()`, positive 200-record assertions, and negative `try/catch` error assertions.',
    deliverable: 'Full `@isTest` Class with Positive, Negative & Bulk Assertions.',
  },
  {
    id: 'dev-testing-coverage',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 22,
    title: 'Test Data Factories, RunAs, Callout Mocks & Code Coverage',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Master enterprise testing patterns: reusable **TestDataFactory** classes, **`System.runAs(user)`** permission testing, **`Test.setMock(HttpCalloutMock)`** for REST callouts, **`Test.isRunningTest()`**, and calculating **Code Coverage**.',
    customTheory: [
      '**Reusable `TestDataFactory` & Standard Pricebooks**: Instead of duplicating Account/Opportunity creation in 20 test classes, build one `@isTest public class TestDataFactory` with helper methods (e.g., `createAccounts(Integer count, Boolean doInsert)`). When testing Products/PricebookEntries without `SeeAllData=true`, always fetch the built-in `Id stdPbId = Test.getStandardPricebookId();`!',
      '**`System.runAs(user)` for Security & Mixed DML**: Use `System.runAs(standardSalesUser)` to simulate restricted profiles, OWD sharing, and Permission Sets—ensuring your `with sharing` / `WITH USER_MODE` code respects real permissions. Bonus: `System.runAs()` also lets you insert a Setup object (`User`) and Non-Setup object (`Account`) in the same test method without triggering `MIXED_DML_OPERATION`!',
      '**Mocking HTTP Callouts & Coverage Rules**: Real HTTP callouts are FORBIDDEN during Apex tests! Implement `HttpCalloutMock` (or `StaticResourceCalloutMock`) and register it via `Test.setMock(HttpCalloutMock.class, new StripeSuccessMock());` before `Test.startTest()`. Remember `@isTest` classes and commented/blank lines do NOT count toward the 75% coverage denominator—only executable statements in non-test Apex classes and Triggers count.',
    ],
    coreConcepts: [
      '`TestDataFactory` & `Test.getStandardPricebookId()`: Centralize synthetic test data without `SeeAllData=true`.',
      '`System.runAs(user)`: Verify profile CRUD/FLS/sharing boundaries and prevent `MIXED_DML_OPERATION` in tests.',
      '`HttpCalloutMock` & Code Coverage Formula: `(Covered Lines / Total Executable Lines) >= 75%` + every Trigger > 0%.',
    ],
    keyRules: [
      'Avoid abusing `if (!Test.isRunningTest())` to skip business logic just to fake coverage—mock external dependencies cleanly instead.',
      'Inside `System.runAs()`, verify both a privileged Admin user and a restricted Standard User so security checks are truly tested.',
    ],
    topicGroups: [
      {
        heading: 'Test Data Factories, Pricebooks & System.runAs()',
        points: [
          '**`TestDataFactory` Pattern**: Annotate the factory class with `@isTest public class TestDataFactory` so it never counts against the 6 MB org Apex budget and cannot be invoked from production code.',
          '**`Test.getStandardPricebookId()`**: Returns the org’s Standard Pricebook ID cleanly even under `SeeAllData=false` so Quote/OpportunityLineItem tests work in any Sandbox.',
          '**`System.runAs(user)`**: Executes the enclosed block under that User’s Profile, Role, and Permission Sets—essential for testing `with sharing`, Sharing Rules, and avoiding Mixed DML when seeding test Users.',
        ],
      },
      {
        heading: 'HttpCalloutMock & Code Coverage Calculation',
        points: [
          '**`HttpCalloutMock` Interface**: Implement `public HttpResponse respond(HttpRequest req)` returning a simulated JSON body and status code (`200`, `400`, `500`) so both success and retry error paths hit 100% coverage.',
          '**How Salesforce Computes Coverage**: Only executable lines (lines with statements, not braces `{}` or `System.debug` inside comments) count. Keep triggers logic-less (1–3 lines) so 1 trigger test hits 100% trigger coverage automatically!',
          '**Visible Private Methods (`@TestVisible`)**: Annotate helper methods or constants with `@TestVisible private static Boolean forceError = false;` rather than making internal fields `public`.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: HttpCalloutMock + System.runAs() Integration Test',
    syntaxLang: 'apex',
    syntaxCode: `@isTest
private class BillingCalloutServiceTest {
    private class BillingMock200 implements HttpCalloutMock {
        public HttpResponse respond(HttpRequest req) {
            Assert.areEqual('POST', req.getMethod());
            HttpResponse res = new HttpResponse();
            res.setStatusCode(200);
            res.setBody('{"invoiceId":"INV-9001","status":"PAID"}');
            return res;
        }
    }

    @isTest
    static void testCalloutAsRestrictedUser() {
        User rep = TestDataFactory.createUser('Standard User', false);
        Test.setMock(HttpCalloutMock.class, new BillingMock200());

        System.runAs(rep) {
            Test.startTest();
            String invId = BillingCalloutService.createRemoteInvoice('001000000000001AAA');
            Test.stopTest();
            Assert.areEqual('INV-9001', invId);
        }
    }
}`,
    syntaxExplanation: 'Tests an HTTP POST callout offline using `HttpCalloutMock` inside a `System.runAs(rep)` security boundary.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Reusable @isTest TestDataFactory',
        language: 'apex',
        code: `@isTest
public class TestDataFactory {
    public static List<Account> createAccounts(Integer count, Boolean doInsert) {
        List<Account> accts = new List<Account>();
        for (Integer i = 0; i < count; i++) {
            accts.add(new Account(Name = 'Factory Acc ' + i, Industry = 'Technology'));
        }
        if (doInsert) insert accts;
        return accts;
    }

    public static User createUser(String profileName, Boolean doInsert) {
        Profile p = [SELECT Id FROM Profile WHERE Name = :profileName LIMIT 1];
        String uniq = String.valueOf(Crypto.getRandomInteger()).replace('-', '');
        User u = new User(
            Alias = 'tusr', Email = uniq + '@test.example.com',
            EmailEncodingKey = 'UTF-8', LastName = 'Tester', LanguageLocaleKey = 'en_US',
            LocaleSidKey = 'en_US', ProfileId = p.Id, TimeZoneSidKey = 'America/Los_Angeles',
            UserName = uniq + '@test.example.com'
        );
        if (doInsert) insert u;
        return u;
    }
}`,
        explanation: 'Provides clean, repeatable synthetic data builders across your entire test suite without touching live Production records.',
      },
    ],
    company: 'PayWave Fintech',
    scenarioProblem: 'Tests failed in UAT because developers used hardcoded Profile IDs, queried real org Users, and left outbound REST callouts untested at 52% coverage.',
    scenarioSolution: 'Centralized `TestDataFactory` with dynamic Profile queries, added `System.runAs()`, and implemented `HttpCalloutMock` for 200 and 500 error responses.',
    scenarioOutcome: 'Org-wide code coverage jumped from 52% to 94% with zero sandbox-specific test failures.',
    demoSteps: [
      'Build a `TestDataFactory` with a `doInsert` flag.',
      'Run a security-scoped assertion inside `System.runAs(restrictedUser)`.',
      'Implement `HttpCalloutMock` to test REST success (200) and error (500) branches.',
    ],
    mistakes: [
      'Trying to perform a live HTTP callout in a test without `Test.setMock(...)` (throws `Methods defined as TestMethod do not support Web service callouts`).',
      'Testing only as System Administrator, missing FLS or Sharing bugs that hit Standard Users in Production.',
    ],
    interviewQ1: ['How do you unit test a class that makes an HTTP REST callout?', 'Implement the `HttpCalloutMock` interface returning a simulated `HttpResponse` and register it with `Test.setMock(HttpCalloutMock.class, new MyMock())`.'],
    interviewQ2: ['What two problems does `System.runAs(user)` solve in Apex unit tests?', '1) Tests sharing rules, CRUD/FLS, and user permissions under a realistic Profile/Role; 2) Isolates Setup object (`User`) DML from Non-Setup (`Account`) DML to avoid `MIXED_DML_OPERATION` errors.'],
    interviewQ3: ['How do you access the Standard Pricebook ID in a test without `SeeAllData=true`?', 'Call `Id stdPbId = Test.getStandardPricebookId();` directly inside your test method.'],
    assignmentTask: 'Create a `@isTest TestDataFactory` + a `System.runAs` security test + an `HttpCalloutMock` testing both 200 OK and 500 Server Error.',
    deliverable: 'TestDataFactory + Callout Mock Test Class.',
  },
  {
    id: 'dev-exceptions',
    trackId: 'developer',
    trackTitle: 'Salesforce Developer',
    order: 23,
    title: 'Exception Handling — try/catch/finally & Custom Exceptions',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary:
      'Protect Apex code and Lightning UI from unhandled crashes using `try-catch-finally`, built-in exceptions (`DmlException`, `QueryException`), custom `Exception` classes, `AuraHandledException`, and Publish-Immediately Platform Event logs.',
    customTheory: [
      '**`try / catch / finally` Mechanics**: Wrap risky database, parsing, or callout code inside `try { ... }`, intercept specific errors in ordered `catch` blocks (catching specific types like `DmlException` BEFORE general `Exception`), and run guaranteed cleanup inside `finally { ... }`.',
      '**Custom Exceptions & `AuraHandledException`**: Subclass `Exception` with 1 line (`public class PaymentException extends Exception {}`) to enforce clean domain error boundaries. Inside `@AuraEnabled` LWC controllers, throw `new AuraHandledException(msg)` so users receive readable toast alerts instead of `"Script-thrown exception"`.',
      '**Uncatchable `LimitException` & Persistent Logging**: Remember **`System.LimitException` CANNOT be caught** by any `try/catch` block! When catching and rethrowing regular exceptions that roll back DML logs, publish a **"Publish Immediately"** Platform Event (`EventBus.publish`) so error diagnostics survive transaction rollback.',
    ],
    coreConcepts: [
      'Built-in Exceptions: `DmlException`, `QueryException`, `NullPointerException`, `CalloutException`, `ListException`, `MathException`.',
      '`try-catch-finally` & Custom Exceptions: Catch narrow exceptions before `Exception e`; extend `Exception` for domain rules.',
      '`AuraHandledException` & Rollback-Safe Logging: Surface clean messages to LWC and persist errors via Publish-Immediately Platform Events.',
    ],
    keyRules: [
      'Never write empty `catch (Exception e) {}` blocks that swallow failures silently.',
      '`System.LimitException` cannot be caught—prevent governor breaches proactively via `Limits.*` and Bulkification.',
    ],
    topicGroups: [
      {
        heading: 'Exception Types, try/catch/finally & Custom Exceptions',
        points: [
          '**Built-In Exception Classes**: `DmlException` (validation rule / missing required field), `QueryException` (`SELECT` returning 0 rows into a single `SObject` instead of a `List`), `NullPointerException`, `ListException` (out-of-bounds / duplicate ID), `CalloutException`.',
          '**Specific Before General (`catch` Order)**: Apex compiler rejects putting `catch (Exception ex)` above `catch (DmlException ex)` because `Exception` catches everything first. Always order narrowest → broadest, and use `finally` for cleanup.',
          '**Custom Exception Classes**: `public class InsufficientCreditException extends Exception {}`—throw directly (`throw new InsufficientCreditException(\'Limit exceeded\');`) with custom messages.',
          '**`AuraHandledException` for LWC**: Wrapping error strings in `throw new AuraHandledException(ex.getMessage());` preserves your custom text in LWC `error.body.message`.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Specific Catch Ordering, Custom Exception & AuraHandledException',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class PaymentController {
    public class PaymentValidationException extends Exception {}

    @AuraEnabled
    public static void processRefund(Id oppId, Decimal amount) {
        try {
            if (amount == null || amount <= 0) {
                throw new PaymentValidationException('Refund must exceed zero.');
            }
            update new Opportunity(Id = oppId, StageName = 'Closed Lost');
        } catch (PaymentValidationException ex) {
            throw new AuraHandledException(ex.getMessage());
        } catch (DmlException ex) {
            throw new AuraHandledException('Database save failed: ' + ex.getDmlMessage(0));
        } catch (Exception ex) {
            throw new AuraHandledException('Unexpected error occurred.');
        } finally {
            System.debug('Refund attempt finished for Opp: ' + oppId);
        }
    }
}`,
    syntaxExplanation: 'Surfaces exact validation or DML errors cleanly to LWC UI toast notifications with ordered catch blocks and `finally`.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Avoiding QueryException + Throw Custom Exception',
        language: 'apex',
        code: `// SAFE pattern: query into List<Account> (never crashes with "List has no rows for assignment")
List<Account> matches = [SELECT Id, Name FROM Account WHERE Name = :acctName LIMIT 1];
if (matches.isEmpty()) {
    throw new PaymentController.PaymentValidationException('No matching Account found for ' + acctName);
}
Account found = matches[0];`,
        explanation:
          'Assigning SOQL into `List<Account>` avoids `QueryException: List has no rows for assignment to SObject` when 0 rows match.',
      },
    ],
    company: 'PaySphere',
    scenarioProblem: 'LWC users saw cryptic "Script-thrown exception" errors whenever backend validation failed, and querying into a single `Account a = [SELECT ...]` crashed when no rows existed.',
    scenarioSolution: 'Standardized `@AuraEnabled` try-catch blocks with custom Exceptions + `AuraHandledException` and switched single-record queries to `List<SObject>`.',
    scenarioOutcome: 'Support tickets for unclear UI errors dropped 70%.',
    demoSteps: [
      'Create a custom exception subclass extending `Exception`.',
      'Test `finally` block execution and `List<SObject>` empty checks.',
    ],
    mistakes: [
      'Catching `Exception` before `DmlException` (unreachable catch block compile error).',
      'Querying directly into `Account a = [SELECT ...]` without checking `List.isEmpty()`.',
      'Assuming `try/catch` can recover from a Governor `LimitException`.',
    ],
    interviewQ1: ['Which type of runtime error can NEVER be caught by a `try-catch` block in Apex?', '`System.LimitException` (Governor Limit exceptions).'],
    interviewQ2: ['Why throw `AuraHandledException` from an `@AuraEnabled` method instead of a regular exception?', 'Standard exceptions return a generic "An internal server error has occurred" to LWC, whereas `AuraHandledException` preserves your custom error message in `error.body.message`.'],
    interviewQ3: ['How do you prevent `QueryException: List has no rows for assignment` and persist error logs on rollback?', 'Always assign SOQL results into a `List<SObject>` and check `.isEmpty()`, and publish a **"Publish Immediately"** Platform Event before rethrowing so logs survive rollbacks.'],
    assignmentTask: 'Create a reusable `ErrorLogger` utility + custom `DomainException` class handling `DmlException` and `CalloutException` safely.',
    deliverable: 'Exception Handler utility + Test.',
  },
];

const LWC_SEEDS: DevSeed[] = [
  {
    id: 'lwc-lightning-overview',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 1,
    title: 'Lightning Experience, App Builder, Record Pages & LWC Basics',
    estimatedMinutes: 40,
    level: 'Beginner',
    summary:
      'Bridge Admin UI and Pro-Code: master **Lightning Experience**, **Lightning App Builder**, **Lightning Record Pages**, **Lightning Components** (Aura vs LWC), and **LWC Basics & Component Structure**.',
    customTheory: [
      '**Lightning Experience & Lightning App Builder**: Lightning Experience (LEX) is Salesforce’s modern component-driven UI framework replacing Salesforce Classic. **Lightning App Builder** is the drag-and-drop visual studio where Admins assemble **App Pages**, **Home Pages**, and **Lightning Record Pages** out of Standard Components (Highlights Panel, Path, Related Lists), Dynamic Forms/Actions, and Custom Lightning Components.',
      '**Lightning Record Pages & Activation Priority**: A Lightning Record Page defines the UI for an object (e.g., `Opportunity` or `Account`). Admins control who sees which page via three activation tiers: **App, Record Type, and Profile** (highest specificity) → **App Default** → **Org Default** (lowest), plus **Component Visibility Filters** on individual widgets.',
      '**Lightning Components (Aura vs LWC) & LWC Basics**: Salesforce has two component models: legacy **Aura Components** (older framework with proprietary `.cmp` syntax) and modern **Lightning Web Components (LWC)** built directly on W3C Web Standards (Custom Elements, Shadow DOM, ES6 Modules). An LWC bundle uses a camelCase folder (`accountBadge`) containing `accountBadge.html`, `accountBadge.js`, optional `accountBadge.css`, and `accountBadge.js-meta.xml` (`isExposed: true` + `targets`).',
    ],
    coreConcepts: [
      'Lightning Experience & App Builder: Visual builder assembling App, Home, and Lightning Record Pages with Dynamic Forms and Visibility Filters.',
      'Lightning Components (Aura vs LWC): LWC runs natively on browser W3C standards for dramatic speed gains; Aura is maintained only for legacy integrations.',
      'LWC Basics & Component Structure: 4-file camelCase bundle (`.html`, `.js`, `.css`, `.js-meta.xml`) exposed to `lightning__RecordPage` / `lightning__AppPage`.',
    ],
    keyRules: [
      'Always build NEW UI components as **LWC** (not Aura); Aura can host an LWC inside it when integrating with legacy Utility Bars or Aura events.',
      'An LWC appears in Lightning App Builder ONLY when `<isExposed>true</isExposed>` and `<target>lightning__RecordPage</target>` (or App/Home Page) are declared in `.js-meta.xml`.',
    ],
    topicGroups: [
      {
        heading: 'Lightning Experience, App Builder & Record Pages',
        points: [
          '**Lightning Experience (LEX)**: Responsive single-page application shell offering Apps via App Launcher, Path, Kanban List Views, Utility Bar, and Console Tabs.',
          '**Lightning App Builder**: Drag-and-drop canvas (`Setup -> Lightning App Builder` or Gear -> `Edit Page`) to lay out Regions, Tabs, Accordions, and Components.',
          '**Lightning Record Pages**: Object detail views supporting `App + Record Type + Profile` activation, `recordId` injection into custom LWCs, and Dynamic Forms visibility rules.',
        ],
      },
      {
        heading: 'Lightning Components, LWC Basics & Component Structure',
        points: [
          '**LWC vs Aura**: LWC compiles tiny standard ES6 modules with native Shadow DOM instead of heavy Aura client abstractions—10x faster initial render and cleaner testing via Jest.',
          '**4-File Component Structure**: Folder `force-app/main/default/lwc/dealSummary/` holds `dealSummary.html` (`<template>`), `dealSummary.js` (`export default class DealSummary extends LightningElement`), `dealSummary.css` (scoped), and `dealSummary.js-meta.xml`.',
          '**Tag Naming Rule**: Folder/JS class `dealSummary` becomes `<c-deal-summary>` in parent HTML (camelCase → kebab-case).',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Minimal LWC Component Structure (HTML + JS + Meta XML)',
    syntaxLang: 'html',
    syntaxCode: `<!-- 1. dealSummary.html -->
<template>
  <lightning-card title={cardTitle} icon-name="standard:opportunity">
    <div class="slds-p-around_medium">
      <p>Viewing Record ID: <strong>{recordId}</strong></p>
    </div>
  </lightning-card>
</template>`,
    syntaxExplanation: 'Salesforce automatically injects the current Lightning Record Page ID into `@api recordId` when placed on a Record Page.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Matching JS Controller & .js-meta.xml Exposure for Record Pages',
        language: 'javascript',
        code: `// 2. dealSummary.js
import { LightningElement, api } from 'lwc';

export default class DealSummary extends LightningElement {
    @api recordId; // Auto-populated by Lightning Record Page!
    @api cardTitle = 'Deal Quick Summary'; // Configurable in App Builder!
}

/* 3. dealSummary.js-meta.xml:
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>62.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordPage</target>
    <target>lightning__AppPage</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__RecordPage">
      <property name="cardTitle" type="String" label="Header Title" default="Deal Summary"/>
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle> */`,
        explanation: 'Declaring `<targetConfig>` `<property>` lets Admins type custom component titles right inside Lightning App Builder’s right sidebar.',
      },
    ],
    company: 'TrailForce Retail',
    scenarioProblem: 'Reps complained that Classic layouts showed 60 cluttered fields, and a newly deployed custom LWC was invisible inside Lightning App Builder.',
    scenarioSolution: 'Built a tabbed Lightning Record Page with Dynamic Forms + Activation by Profile, fixed `<isExposed>true</isExposed>` and `<targets>` in `.js-meta.xml`, and exposed configurable `@api` properties.',
    scenarioOutcome: 'Page load time dropped 45% and Admins reused one LWC across Sales and Service Record Pages.',
    demoSteps: [
      'Launch Lightning App Builder via Gear -> Edit Page on an Opportunity.',
      'Inspect a 4-file LWC bundle (`html`, `js`, `css`, `js-meta.xml`).',
      'Expose `@api recordId` and a `<targetConfig>` property to App Builder.',
    ],
    mistakes: [
      'Forgetting `<isExposed>true</isExposed>` in `.js-meta.xml`, hiding the LWC from App Builder.',
      'Building brand-new UI features in legacy Aura instead of Lightning Web Components.',
    ],
    interviewQ1: ['Why does Salesforce recommend LWC over Aura for all new Lightning Component development?', 'LWC is built directly on modern W3C Web Standards (Shadow DOM, Custom Elements, ES6 Modules), delivering much faster rendering, less proprietary boilerplate, and native Jest testing.'],
    interviewQ2: ['How does an LWC automatically receive the ID of the record currently open on a Lightning Record Page?', 'Declare `@api recordId;` in the LWC JavaScript class and expose `<target>lightning__RecordPage</target>` in `.js-meta.xml`; Lightning Experience injects the ID automatically.'],
    interviewQ3: ['What is the activation precedence order for Lightning Record Pages?', '`App, Record Type, and Profile` (highest) overrides `App Default`, which overrides `Org Default`.'],
    assignmentTask: 'Design a 3-file LWC card exposing `@api recordId` and a customizable `@api badgeColor` property in Lightning App Builder for Account Record Pages.',
    deliverable: 'HTML + JS + Meta XML Bundle.',
  },
  {
    id: 'lwc-html',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 2,
    title: 'HTML Templates — Directives, Conditional Rendering & Loops',
    estimatedMinutes: 25,
    level: 'Beginner',
    summary: 'LWC HTML templates use standard Web Component `<template>` tags, SLDS directives (`lwc:if`, `lwc:elseif`, `lwc:else`, `for:each`), and Base Lightning Components.',
    coreConcepts: [
      'Every LWC HTML file wraps markup inside a root `<template>` tag.',
      'Modern conditional rendering uses `lwc:if={cond}`, `lwc:elseif={cond2}`, `lwc:else` (replacing legacy `if:true`).',
      'List rendering requires `for:each={items}` with `for:item="item"` and a unique `key={item.id}` on the direct child.',
    ],
    keyRules: [
      'Expressions inside `{...}` in HTML templates CANNOT evaluate inline JavaScript like `{a + b}` or `{items.length > 0}`—compute them in a JS getter!',
      'Always reuse `lightning-*` base components (`lightning-card`, `lightning-button`, `lightning-datatable`) for SLDS consistency and accessibility.',
    ],
    syntaxTitle: 'Modern LWC Template Directives',
    syntaxLang: 'html',
    syntaxCode: `<template>\n  <lightning-card title="Active Courses">\n    <template lwc:if={hasCourses}>\n      <template for:each={courses} for:item="course">\n        <p key={course.Id}>{course.Name} — {course.Track__c}</p>\n      </template>\n    </template>\n    <template lwc:else>\n      <p class="slds-p-around_medium">No courses enrolled yet.</p>\n    </template>\n  </lightning-card>\n</template>`,
    syntaxExplanation: 'Notice `hasCourses` is a clean JS getter and every iterated element has a unique `key`.',
    company: 'TrailLearn Portal',
    scenarioProblem: 'Template failed to deploy because the developer wrote `{courses.length > 0}` directly inside the HTML attribute.',
    scenarioSolution: 'Moved the condition to `get hasCourses() { return this.courses?.length > 0; }` and used `lwc:if`.',
    scenarioOutcome: 'Clean SLDS-compliant rendering with zero template compiler errors.',
    demoSteps: [
      'Inspect `<template lwc:if>` and `for:each` syntax in the LWC Playground.',
      'Add a `key` attribute to list items.',
    ],
    mistakes: [
      'Writing inline JS expressions like `{index + 1}` or `{a === b}` inside HTML `{}`.',
      'Forgetting the `key` attribute inside `for:each` or `iterator:it`.',
    ],
    interviewQ1: ['Why did Salesforce replace `if:true` / `if:false` with `lwc:if`, `lwc:elseif`, `lwc:else`?', 'To enable true multi-branch exclusive rendering without evaluating overlapping `if:true` and `if:false` blocks independently.'],
    interviewQ2: ['Why is a `key` attribute mandatory inside `for:each` loops?', 'The LWC virtual DOM diffing engine uses `key` to track, reorder, and patch individual list DOM nodes efficiently without re-rendering the whole list.'],
    interviewQ3: ['Can you write `{count * 2}` directly in an LWC HTML template?', 'No—LWC intentionally forbids inline expressions in templates to enforce separation of view and logic; expose a JS getter instead.'],
    assignmentTask: 'Build an LWC HTML template displaying a conditional loading spinner, an empty state, and a keyed list of Student records.',
    deliverable: 'LWC `.html` template file.',
  },
  {
    id: 'lwc-css',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 3,
    title: 'CSS & Shadow DOM Scoping',
    estimatedMinutes: 25,
    level: 'Beginner',
    summary: 'LWC CSS is strictly scoped via Shadow DOM encapsulation, styled using SLDS utility classes and CSS Custom Properties (Styling Hooks).',
    coreConcepts: [
      'Shadow DOM CSS Isolation: Styles in `myComp.css` apply ONLY to `myComp.html` and never leak to parent or child components.',
      '`:host` selector styles the outer component boundary itself.',
      'SLDS Styling Hooks (`--slds-c-button-brand-color-background`) customize Base Lightning Components cleanly across Shadow DOM boundaries.',
    ],
    keyRules: [
      'Prefer SLDS utility classes (`slds-p-around_medium`, `slds-grid`, `slds-gutters`) before writing custom CSS.',
      'Never hack child Base Component internals with deep selectors (Shadow DOM blocks them). Use Styling Hooks or shared CSS modules.',
    ],
    syntaxTitle: 'Shadow-Safe SLDS Styling Hooks',
    syntaxLang: 'html',
    syntaxCode: `/* studentCard.css */\n:host {\n  display: block;\n  --slds-c-card-color-background: #f8fafc;\n  --slds-c-button-brand-color-background: #0176d3;\n}\n.score-highlight {\n  font-weight: 700;\n  color: #0176d3;\n}`,
    syntaxExplanation: 'Custom CSS properties pierce Shadow DOM safely to theme nested `lightning-card` and `lightning-button` elements.',
    company: 'DesignForce Studio',
    scenarioProblem: 'Team tried overriding `.slds-button` inside a child `lightning-button`, which failed silently due to Shadow DOM encapsulation.',
    scenarioSolution: 'Replaced deep class overrides with official `--slds-c-button-*` SLDS Styling Hooks and shared CSS-only utility module.',
    scenarioOutcome: 'Consistent branded buttons across 30+ components.',
    demoSteps: [
      'Style `:host` inside an LWC `.css` file.',
      'Share common CSS tokens via an empty JS+CSS service component (`@import \'c/sharedStyles\'`).',
    ],
    mistakes: [
      'Expecting parent component CSS to style child component inner HTML.',
      'Using `!important` to fight Shadow DOM boundaries.',
    ],
    interviewQ1: ['How does Shadow DOM affect CSS in LWC?', 'CSS defined in a component stylesheet is encapsulated to that component’s template only—styles do not leak in from parents or out to children.'],
    interviewQ2: ['How do you customize the background color of a standard `lightning-button`?', 'Use SLDS Styling Hooks (`--slds-c-button-brand-color-background`) on the host or wrapper element.'],
    interviewQ3: ['How can multiple LWCs share common custom CSS classes?', 'Create a CSS-only LWC module (with `.css` + `.js-meta.xml`, no HTML) and import it inside other components via `@import "c/cssLibrary";`.'],
    assignmentTask: 'Create a responsive 2-column SLDS Grid LWC stylesheet with custom `:host` styling hooks.',
    deliverable: 'LWC `.css` + `.html` snippet.',
  },
  {
    id: 'lwc-js-es6',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 4,
    title: 'JavaScript ES6 & Reactivity',
    estimatedMinutes: 30,
    level: 'Beginner',
    summary: 'LWC controllers rely on modern ES6+ JavaScript: modules (`import`/`export`), arrow functions, destructuring, spread syntax, Promises, and `async/await`.',
    coreConcepts: [
      'ES Modules: Every LWC exports a class extending `LightningElement` (`export default class MyComp extends LightningElement`).',
      'Immutability & Spread: `{ ...record, Name: \'New\' }` and `[...items, newItem]` trigger LWC reactivity cleanly when updating object/array references.',
      'Async/Await with `try/catch/finally` simplifies imperative Apex calls and chained promises.',
    ],
    keyRules: [
      'Never mutate wired data directly (`wiredResult.data` is read-only Proxy!); clone it with `{ ...data }` or `structuredClone` first.',
      'Use `Array.prototype.map`, `.filter`, `.reduce`, and `.find` rather than mutating arrays in place.',
    ],
    syntaxTitle: 'Async/Await + Immutable Spread in LWC',
    syntaxLang: 'javascript',
    syntaxCode: `import { LightningElement } from 'lwc';\nimport fetchCourses from '@salesforce/apex/CourseController.fetchCourses';\n\nexport default class CourseList extends LightningElement {\n    courses = [];\n    error;\n    async loadData() {\n        try {\n            const rows = await fetchCourses({ track: 'Developer' });\n            this.courses = rows.map((row) => ({ ...row, label: \`\${row.Name} (\${row.Level__c})\` }));\n        } catch (err) {\n            this.error = err?.body?.message || 'Unexpected error';\n        }\n    }\n}`,
    syntaxExplanation: 'Clones incoming Apex records with spread syntax to safely append computed UI fields.',
    company: 'CloudVantage',
    scenarioProblem: 'Mutating `this.wiredAccounts.data[0].Name = ...` threw `TypeError: \'set\' on proxy: trap returned falsish`.',
    scenarioSolution: 'Mapped the read-only Proxy array into a fresh cloned array of objects before adding UI display flags.',
    scenarioOutcome: 'Eliminated runtime Proxy mutation crashes.',
    demoSteps: [
      'Practice object destructuring on `event.detail` and `wiredResult`.',
      'Wrap an `async` Apex method in `try/catch/finally` with `isLoading` spinner toggling.',
    ],
    mistakes: [
      'Mutating `@wire` data directly instead of shallow-cloning.',
      'Forgetting `this.` when referencing class properties inside methods.',
    ],
    interviewQ1: ['Why does mutating `@wire` data throw a Proxy error in LWC?', 'LWC wraps wired records in a read-only Reactive Membrane Proxy to prevent inconsistent cache mutations; clone records before editing.'],
    interviewQ2: ['What is the difference between `==` and `===` in JavaScript?', '`===` checks strict equality (value AND type without coercion), avoiding bugs like `0 == ""` being true.'],
    interviewQ3: ['How does `Promise.all()` improve performance in an LWC loading 3 independent Apex methods?', 'It fires all 3 Apex calls concurrently and awaits them together rather than waiting sequentially.'],
    assignmentTask: 'Write an ES6 LWC controller method using `Promise.all` and `Array.map/filter` to merge Students and Quiz Scores.',
    deliverable: 'ES6 LWC `.js` module.',
  },
  {
    id: 'lwc-arch',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 5,
    title: 'LWC Architecture & Component Structure',
    estimatedMinutes: 30,
    level: 'Beginner',
    summary: 'LWC builds directly on W3C Custom Elements, Shadow DOM, ES Modules, and Lightning Web Security (LWS) inside a structured camelCase component bundle.',
    coreConcepts: [
      'Bundle structure: `myComp.html`, `myComp.js`, `myComp.js-meta.xml` (+ optional `.css` & `__tests__`). Naming MUST be camelCase (referenced in HTML as kebab-case `<c-my-comp>`).',
      '`.js-meta.xml` declares `apiVersion`, `isExposed`, `targets` (`lightning__RecordPage`, `lightning__AppPage`, `lightning__FlowScreen`), and `targetConfigs`.',
      'Lightning Web Security (LWS) isolates namespaces cleanly and replaces legacy Locker Service.',
    ],
    keyRules: [
      'Keep components small and composable: container (smart) components fetch data; presentational (dumb) components display props and emit events.',
      'Expose `<targetConfigs>` in `.js-meta.xml` so admins can configure component properties directly in Lightning App Builder.',
    ],
    syntaxTitle: 'Component Metadata Configuration',
    syntaxLang: 'html',
    syntaxCode: `<?xml version="1.0" encoding="UTF-8"?>\n<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">\n  <apiVersion>62.0</apiVersion>\n  <isExposed>true</isExposed>\n  <targets>\n    <target>lightning__RecordPage</target>\n    <target>lightning__AppPage</target>\n  </targets>\n</LightningComponentBundle>`,
    syntaxExplanation: 'Without `<isExposed>true</isExposed>` and matching `<targets>`, an LWC will not appear in Lightning App Builder.',
    company: 'Arcadia CRM',
    scenarioProblem: 'Admin deployed a new LWC to Production, but it was missing from Lightning App Builder’s Custom Components palette.',
    scenarioSolution: 'Updated `.js-meta.xml` setting `<isExposed>true</isExposed>` and added `lightning__RecordPage` target.',
    scenarioOutcome: 'Component appeared immediately in App Builder.',
    demoSteps: [
      'Verify camelCase JS (`studentCard`) -> kebab-case HTML (`<c-student-card>`) mapping.',
      'Configure `<targetConfigs>` for `lightning__RecordPage`.',
    ],
    mistakes: [
      'Naming LWC folders with underscores or PascalCase (Deployment error!).',
      'Leaving `isExposed` as `false` when expecting admins to drag it onto a page.',
    ],
    interviewQ1: ['What are the minimum required files in an LWC bundle?', '`.html` (optional for service-only JS modules), `.js`, and `.js-meta.xml` sharing the exact same camelCase folder name.'],
    interviewQ2: ['How do you reference `c/accountSummaryCard` inside a parent HTML template?', 'Convert camelCase to kebab-case: `<c-account-summary-card></c-account-summary-card>`.'],
    interviewQ3: ['How does Lightning Web Security (LWS) improve upon Locker Service?', 'LWS uses virtualized JavaScript sandboxes per namespace rather than heavy DOM wrappers, enabling third-party JS libraries, cross-namespace component imports, and significantly faster runtime performance.'],
    assignmentTask: 'Create the `.js-meta.xml` configuration for an LWC that works on Account Record Pages and inside Flow Screens with an editable `title` property.',
    deliverable: 'Complete `.js-meta.xml` file.',
  },
  {
    id: 'lwc-lifecycle',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 6,
    title: 'Component Lifecycle',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'Master LWC lifecycle hooks: `constructor()`, `connectedCallback()`, `renderedCallback()`, `disconnectedCallback()`, and `errorCallback()`.',
    coreConcepts: [
      '`constructor()` fires parent-to-child when created; `super()` must be first, and child DOM/attributes are NOT accessible yet.',
      '`connectedCallback()` fires parent-to-child when inserted into the DOM—ideal for initial Apex calls, event listeners, and reading `@api` props.',
      '`renderedCallback()` fires child-to-parent after EVERY render! Always guard one-time DOM setup with a `hasRendered` boolean to avoid infinite loops.',
    ],
    keyRules: [
      'NEVER update a reactive property unconditionally inside `renderedCallback()`—it triggers another render and causes an infinite loop.',
      'Use `disconnectedCallback()` to remove `window` listeners or unsubscribe from `empApi` / LMS channels.',
    ],
    syntaxTitle: 'Guarded Lifecycle Hooks',
    syntaxLang: 'javascript',
    syntaxCode: `export default class ChartHost extends LightningElement {\n    hasRendered = false;\n    connectedCallback() {\n        this.loadInitialMetrics();\n    }\n    renderedCallback() {\n        if (this.hasRendered) return;\n        this.hasRendered = true;\n        // Safe one-time DOM / third-party library init\n    }\n    disconnectedCallback() {\n        window.removeEventListener('resize', this.handleResize);\n    }\n}`,
    syntaxExplanation: '`hasRendered` prevents third-party libraries or DOM manipulations from re-running on every state change.',
    company: 'MetricPulse',
    scenarioProblem: 'Developer updated `this.chartReady = true` inside `renderedCallback()`, freezing the browser tab.',
    scenarioSolution: 'Moved initialization into `connectedCallback()` and guarded `renderedCallback()` with `if (this.isChartInitialized) return;`.',
    scenarioOutcome: 'Smooth 60fps chart rendering with zero memory leaks.',
    demoSteps: [
      'Log execution order across Parent & Child `constructor`, `connectedCallback`, and `renderedCallback`.',
      'Test `errorCallback(error, stack)` as a Parent error boundary.',
    ],
    mistakes: [
      'Accessing `this.template.querySelector(...)` inside `constructor()` or `connectedCallback()` before DOM exists.',
      'Forgetting to guard `renderedCallback()`.',
    ],
    interviewQ1: ['In what order do `connectedCallback` and `renderedCallback` fire between Parent and Child?', '`constructor` and `connectedCallback` flow top-down (Parent -> Child); `renderedCallback` flows bottom-up (Child -> Parent).'],
    interviewQ2: ['Can you query child DOM elements with `this.template.querySelector` inside `connectedCallback`?', 'No, the template has not rendered into the DOM yet; use `renderedCallback()` instead.'],
    interviewQ3: ['What is `errorCallback(error, stack)` used for?', 'It turns a parent LWC into an error boundary catching uncaught JavaScript errors thrown by any descendant child component during rendering or lifecycle hooks.'],
    assignmentTask: 'Implement a Parent-Child LWC pair logging lifecycle flow plus an `errorCallback` fallback banner.',
    deliverable: 'Lifecycle JS implementation.',
  },
  {
    id: 'lwc-decorators',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 7,
    title: 'LWC Properties & Decorators (@api, @track, @wire, Getters)',
    estimatedMinutes: 30,
    level: 'Beginner',
    summary:
      'Master how **Properties** work in LWC: reactive private fields, getters/setters, public **`@api`** properties/methods, **`@track`** for deep object/array reactivity, and **`@wire`** reactive properties.',
    customTheory: [
      '**Private Reactive Properties & Getters**: Every field defined on an LWC class (e.g., `searchTerm = \'\';`, `isLoading = false;`) is automatically reactive—assigning a new value triggers a DOM re-render. Compute derived UI flags cleanly with ES6 `get` properties (`get hasRows() { return this.rows.length > 0; }`) instead of storing duplicate state.',
      '**Public `@api` Properties & Methods**: Prefix a property with `@api` (`@api recordId;`, `@api maxRows = 5;`) so a Parent LWC or Lightning App Builder can pass values in. Child components MUST treat `@api` properties as **read-only**—use a getter/setter (`@api get item() ... set item(val)`) to normalize incoming values into a private variable safely.',
      '**`@track` Deep Reactivity & `@wire` Reactive Parameters**: Reassigning `this.items = [...this.items, newRow]` automatically updates the DOM without `@track`, whereas mutating nested properties in-place (`this.filterState.status = \'Closed\'`) requires `@track`. With `@wire`, use the `$` prefix (`{ recordId: \'$recordId\' }`) so Salesforce re-fetches whenever the property changes.',
    ],
    coreConcepts: [
      'Private Reactive Fields & Getters: Top-level reassignment auto-renders; use `get` properties instead of HTML inline expressions.',
      'Public `@api` Properties: Parent -> Child data input (`@api studentName` → `student-name` in HTML); strictly read-only inside child.',
      '`@track` & `$` Wire Properties: `@track` observes deep nested mutations inside objects/arrays; `\'$prop\'` triggers automatic `@wire` reloads.',
    ],
    keyRules: [
      'Never mutate an `@api` property inside the child component (throws runtime error in LWS)—emit a CustomEvent or clone in a setter.',
      'Only ONE decorator (`@api`, `@track`, OR `@wire`) can be applied to a single field or method.',
    ],
    topicGroups: [
      {
        heading: 'LWC Property Types (Private, Public @api, Tracked & Computed)',
        points: [
          '**Private Property**: `count = 0;` — only accessible inside this component; re-renders HTML automatically when reassigned (`this.count++`).',
          '**Public `@api` Property**: `@api recordId;` — exposed to parent HTML (`<c-child record-id={id}>`) and App Builder `<property>` XML; read-only in child.',
          '**`@api` Getter / Setter**: Intercepts incoming parent props (`set accountData(value) { this._acct = { ...value }; }`) so you can compute or clone cleanly before render.',
          '**`@track` Decorator**: Required ONLY when modifying nested keys (`this.filters.minScore = 80`) or pushing (`this.tags.push(\'New\')`) without creating a new reference.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Public @api, Deep @track, Computed Getter & Reactive @wire',
    syntaxLang: 'javascript',
    syntaxCode: `import { LightningElement, api, track, wire } from 'lwc';
import getAccount from '@salesforce/apex/AccountCtrl.getAccount';

export default class AccountViewer extends LightningElement {
    @api recordId; // Public property injected by parent/page
    @track filterState = { status: 'Active', minScore: 70 }; // Deep nested reactivity
    @wire(getAccount, { accountId: '$recordId' }) wiredAccount; // '$' reactive param

    get formattedScore() {
        return \`Score >= \${this.filterState.minScore}\`;
    }

    @api resetFilters() {
        this.filterState.status = 'Active';
    }
}`,
    syntaxExplanation: '`\'$recordId\'` makes `@wire` reactive—whenever `recordId` changes, `@wire` automatically re-fetches.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Safe @api Getter/Setter Cloning Read-Only Parent Props',
        language: 'javascript',
        code: `privateRecord;
@api
get accountRecord() {
    return this.privateRecord;
}
set accountRecord(value) {
    // Clone incoming @api object so local edits never crash read-only LWS membrane!
    this.privateRecord = value ? { ...value, displayLabel: value.Name?.toUpperCase() } : null;
}`,
        explanation: 'Getter/setter pattern prevents mutating parent-owned data while safely transforming the object on arrival.',
      },
    ],
    company: 'ApexSoft',
    scenarioProblem: 'Child component tried `this.selectedItem = \'None\'` on an `@api selectedItem` property, crashing the UI.',
    scenarioSolution: 'Used an internal private field + getter/setter on `@api` or dispatched a CustomEvent to the parent.',
    scenarioOutcome: 'Clean unidirectional data flow across all components.',
    demoSteps: [
      'Expose a public `@api focusInput()` method callable by parent.',
      'Observe `$` reactive parameter binding in `@wire` and `@api` getter/setter transforms.',
    ],
    mistakes: [
      'Overusing `@track` on simple string/boolean fields (unnecessary boilerplate).',
      'Forgetting the `$` prefix on reactive `@wire` parameters (`{ recordId: \'$recordId\' }`).',
    ],
    interviewQ1: ['Do you still need `@track` for primitive fields like `isLoading = false`?', 'No. Since Spring ’20, all fields on an LWC class are reactive for reassignment; `@track` is only needed to observe deep property mutations inside objects or arrays.'],
    interviewQ2: ['What does the `$` prefix mean inside `@wire(apexMethod, { accId: \'$recordId\' })`?', 'It marks the parameter as reactive so the wire adapter automatically re-provisions whenever `this.recordId` changes.'],
    interviewQ3: ['Can a child component modify its own `@api` property?', 'No. `@api` properties are owned by the parent and are read-only in the child; use a CustomEvent or a private shadow variable via getter/setter.'],
    assignmentTask: 'Build an LWC component demonstrating `@api` getter/setter, `@track` nested object update, computed getter, and reactive `@wire`.',
    deliverable: 'LWC `.js` file.',
  },
  {
    id: 'lwc-parent-child',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 8,
    title: 'Parent-Child Communication',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'Follow unidirectional data flow: Parents pass data down via `@api` properties/methods, and Children notify Parents upward via CustomEvents.',
    coreConcepts: [
      'Parent -> Child: Pass attributes in HTML (`<c-child student-name={name}></c-child>`) or invoke `@api` methods via `this.template.querySelector(\'c-child\').refresh()`.',
      'Child -> Parent: Child runs `this.dispatchEvent(new CustomEvent(\'select\', { detail: id }))` and Parent listens with `onselect={handleSelect}`.',
      'CamelCase JS `@api studentName` maps to kebab-case HTML attribute `student-name`.',
    ],
    keyRules: [
      'Avoid using `querySelector` from Parent to poke into Child’s internal DOM—always communicate through `@api` public methods.',
      'Boolean `@api` attributes default to `false`; passing `<c-child is-active>` sets it to `true`.',
    ],
    syntaxTitle: 'Parent Calling Child @api Method',
    syntaxLang: 'javascript',
    syntaxCode: `// Parent JS\nhandleResetAll() {\n    const child = this.template.querySelector('c-filter-panel');\n    if (child) child.clearSelections();\n}\n// Child JS\n@api clearSelections() {\n    this.selectedTags = [];\n}`,
    syntaxExplanation: 'Public `@api` methods expose clean imperative commands without breaking encapsulation.',
    company: 'LearnHub Enterprise',
    scenarioProblem: 'Parent dashboard needed a "Reset Filters" button to clear selections inside 3 child filter widgets.',
    scenarioSolution: 'Exposed `@api reset()` on each child widget and invoked them from the parent button handler.',
    scenarioOutcome: 'Modular widgets stayed decoupled and reusable across other pages.',
    demoSteps: [
      'Pass an object down via `@api` property.',
      'Call a child `@api` method from a parent button click.',
    ],
    mistakes: [
      'Writing `@api` property names starting with `on` or `data-` (reserved DOM conventions!).',
      'Trying to call a child `@api` method before child renders.',
    ],
    interviewQ1: ['How does a parent pass data down vs receive data back up from a child?', 'Down via `@api` properties/methods; Up via `CustomEvent` handled with `on<eventname>`.'],
    interviewQ2: ['How does `@api firstName` map when passed in parent HTML?', 'It maps to kebab-case: `<c-profile first-name={userFirst}></c-profile>`.'],
    interviewQ3: ['Why should an `@api` property never start with `on` or `aria`?', 'Attributes starting with `on` conflict with event handlers (`onclick`) and `aria` conflicts with accessibility attributes in HTML.'],
    assignmentTask: 'Build a Parent Course Filter + Child Course Card pair supporting both `@api` input and `@api` reset method.',
    deliverable: 'Parent + Child HTML/JS files.',
  },
  {
    id: 'lwc-custom-events',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 9,
    title: 'LWC Events — Standard DOM, CustomEvent, Bubbles & Composed',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Master every LWC **Event** pattern: Standard DOM events (`onclick`, `onchange` + `event.target.value`), `CustomEvent` payloads (`detail`), and **`bubbles` / `composed`** Shadow DOM traversal.',
    customTheory: [
      '**Standard DOM Events (`onclick`, `onchange`)**: Bind HTML elements directly to JS handlers via `onchange={handleSearch}` or `onclick={handleClick}`. Read user inputs via `event.target.value` (for `lightning-input`) or `event.detail.value` (for `lightning-combobox` / `lightning-radio-group`), and read list metadata via `data-*` attributes (`event.currentTarget.dataset.id`).',
      '**Child-to-Parent `CustomEvent`**: Dispatch custom payloads up to a parent using `this.dispatchEvent(new CustomEvent(\'coursepick\', { detail: { id: rowId } }))`. Parent templates listen declaratively via `oncoursepick={handlePick}` (or programmatically via `addEventListener`). Event names MUST be lowercase letters/numbers/underscores ONLY!',
      '**`bubbles` & `composed` Across Shadow DOM**: By default, `bubbles: false, composed: false`—meaning the event stops cleanly at the immediate parent (`<c-child onpick={...}>`). Setting `bubbles: true, composed: false` bubbles inside the *same* shadow tree without leaking out; setting `bubbles: true, composed: true` crosses Shadow DOM boundaries up to grandparents/document (use sparingly—prefer LMS for unrelated components!).',
    ],
    coreConcepts: [
      'Standard DOM Events: Handle `onclick` / `onchange` using `event.target.value`, `event.detail.value`, and `dataset`.',
      '`CustomEvent` & `detail`: Strict lowercase naming (`itempicked`); parent attaches `onitempicked={handler}`.',
      'Propagation (`bubbles` & `composed`): Default `false/false` (safest); `true/true` crosses Shadow DOM boundaries.',
    ],
    keyRules: [
      'Event names must be lowercase letters/numbers/underscores ONLY—never uppercase letters or hyphens (`itemselected`, not `itemSelected`).',
      'Clone objects inside `detail` if mutating them later so parent state isn’t corrupted.',
    ],
    topicGroups: [
      {
        heading: 'DOM Events vs CustomEvent & Propagation Flags',
        points: [
          '**`event.target` vs `event.currentTarget`**: `event.target` is the element clicked; `event.currentTarget` is the element holding the `onclick` attribute (`currentTarget.dataset.recordId`).',
          '**`bubbles: false, composed: false` (Default)**: Cleanest encapsulation—reaches ONLY the immediate parent listener.',
          '**`bubbles: true, composed: false`**: Bubbles up internal HTML containers (`<div>` -> parent element inside the same LWC) and stops at the component’s Shadow boundary.',
          '**`bubbles: true, composed: true`**: Crosses Shadow DOM host boundaries all the way up the page tree—retargetted so `event.target` becomes the outer host element.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: CustomEvent Dispatch with detail + Parent HTML Listener',
    syntaxLang: 'javascript',
    syntaxCode: `// Child JS: lower-case event name + structured detail object
handleTileClick(event) {
    const selectedId = event.currentTarget.dataset.id;
    this.dispatchEvent(new CustomEvent('coursepick', {
        detail: { courseId: selectedId, title: this.course.Name }
    }));
}
// Parent HTML: <c-course-tile data-id={c.Id} oncoursepick={handleCoursePick}></c-course-tile>`,
    syntaxExplanation: 'Event name `coursepick` binds to `oncoursepick` in the parent template, while `dataset.id` reads `data-id`.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Handling Standard Inputs + Crossing Shadow Boundaries',
        language: 'javascript',
        code: `// Handling lightning-input & lightning-combobox
handleInputChange(event) {
    const fieldName = event.target.name;
    this.formData = { ...this.formData, [fieldName]: event.detail.value ?? event.target.value };
}

// Grandparent notification across nested Shadow DOMs (use sparingly!)
notifyGrandparent() {
    this.dispatchEvent(new CustomEvent('globalreset', {
        bubbles: true,
        composed: true,
        detail: { source: 'DeepChild' }
    }));
}`,
        explanation: 'Uses `event.target.name` for generic form field binding and demonstrates `bubbles: true, composed: true` propagation.',
      },
    ],
    company: 'EduStream',
    scenarioProblem: 'Developer named an event `rowSelected` with capital S, causing `onrowSelected` in Parent HTML to never fire.',
    scenarioSolution: 'Renamed the event to lowercase `rowselected` and bound `onrowselected={handleRow}`.',
    scenarioOutcome: 'Event fired reliably across all browsers.',
    demoSteps: [
      'Dispatch a `CustomEvent` with a structured `detail` payload.',
      'Compare `bubbles: false, composed: false` vs `bubbles: true, composed: true`.',
    ],
    mistakes: [
      'Using camelCase in event names (`new CustomEvent(\'itemClicked\')`).',
      'Setting `bubbles: true, composed: true` everywhere, polluting ancestor event handlers.',
    ],
    interviewQ1: ['What are the naming rules for LWC CustomEvent names?', 'Must contain only lowercase letters, numbers, or underscores—no uppercase characters or spaces (DOM event convention).'],
    interviewQ2: ['What are the default values of `bubbles` and `composed` in `new CustomEvent(...)`?', 'Both default to `false`, meaning the event stops at the immediate parent listener.'],
    interviewQ3: ['When would you ever set `bubbles: true, composed: true`?', 'Only when a deeply nested component inside a reusable slot/hierarchy must notify a high-level container across Shadow DOM boundaries (prefer LMS for completely unrelated components).'],
    assignmentTask: 'Create a 3-level nested list component demonstrating `bubbles: false` vs `bubbles: true, composed: true` event propagation.',
    deliverable: 'LWC Event Propagation demo code.',
  },
  {
    id: 'lwc-wire',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 10,
    title: 'Wire Service',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'The Wire Service streams immutable data from Lightning Data Service or cacheable Apex methods into LWC properties or functions with built-in client caching.',
    coreConcepts: [
      'Wiring a Property (`@wire(fn, params) prop`) automatically populates `prop.data` and `prop.error`.',
      'Wiring a Function (`@wire(fn, params) wiredFn({ data, error })`) lets you transform data, compute derived totals, or handle errors immediately.',
      'Apex methods used with `@wire` MUST be annotated with `@AuraEnabled(cacheable=true)` and CANNOT perform DML.',
    ],
    keyRules: [
      'Store the full wire provisioned object (not just `.data`) if you need `refreshApex(this.wiredResult)` later!',
      'Return early inside wired functions if both `data` and `error` are `undefined` during initial mount.',
    ],
    syntaxTitle: 'Wired Function + refreshApex Pattern',
    syntaxLang: 'javascript',
    syntaxCode: `import { LightningElement, wire } from 'lwc';\nimport { refreshApex } from '@salesforce/apex';\nimport getTasks from '@salesforce/apex/TaskCtrl.getTasks';\n\nexport default class TaskBoard extends LightningElement {\n    wiredTasksResult;\n    tasks = [];\n    @wire(getTasks)\n    wiredTasks(result) {\n        this.wiredTasksResult = result;\n        if (result.data) this.tasks = result.data;\n    }\n    async handleRefresh() {\n        await refreshApex(this.wiredTasksResult);\n    }\n}`,
    syntaxExplanation: 'Saving `result` (not `result.data`) lets `refreshApex()` invalidate the client cache and re-query the server.',
    company: 'CloudTasker',
    scenarioProblem: 'Calling `refreshApex(this.tasks)` threw an error because `this.tasks` was the unwrapped array instead of the raw wire provision object.',
    scenarioSolution: 'Stored `this.wiredTasksResult = result` and passed `this.wiredTasksResult` to `refreshApex()`.',
    scenarioOutcome: 'Instant UI cache refresh after record updates.',
    demoSteps: [
      'Wire `getRecord` and a custom `@AuraEnabled(cacheable=true)` Apex method.',
      'Implement `refreshApex` after an imperative DML update.',
    ],
    mistakes: [
      'Passing `result.data` to `refreshApex()` instead of `result`.',
      'Attempting `insert`/`update` inside a `cacheable=true` Apex method.',
    ],
    interviewQ1: ['What Apex annotation is mandatory for calling an Apex method via `@wire`?', '`@AuraEnabled(cacheable=true)`.'],
    interviewQ2: ['What is the critical mistake developers make when using `refreshApex()`?', 'Passing the unwrapped `data` variable instead of the full provisioned wire result object `{ data, error }`.'],
    interviewQ3: ['What happens if a wired parameter with `$` is `undefined` initially?', 'The Wire Service does not invoke the server until all `$`-prefixed reactive parameters resolve to non-undefined values.'],
    assignmentTask: 'Write an LWC component wiring a parameterized Apex method and refreshing it after an imperative save.',
    deliverable: 'LWC JS + Apex Controller.',
  },
  {
    id: 'lwc-lds',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 11,
    title: 'Lightning Data Service',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'Lightning Data Service (LDS) lets LWCs read, create, edit, and delete Salesforce records with zero Apex—sharing cache, FLS, and sharing enforcement automatically.',
    coreConcepts: [
      'Declarative LDS Tags: `lightning-record-form` (fastest), `lightning-record-view-form`, `lightning-record-edit-form`.',
      'Programmatic Wire Adapters (`lightning/uiRecordApi`): `getRecord`, `createRecord`, `updateRecord`, `deleteRecord`, `getFieldValue`.',
      'Shared Client Cache: When one LWC updates a record via LDS, every other standard or LDS component on the page updates automatically!',
    ],
    keyRules: [
      'Always prefer LDS (`lightning-record-*` or `uiRecordApi`) over custom Apex when working with a single record.',
      'Use Schema imports (`import NAME_FIELD from \'@salesforce/schema/Account.Name\';`) so Salesforce prevents accidental field deletion.',
    ],
    syntaxTitle: 'LDS getRecord + Schema Imports',
    syntaxLang: 'javascript',
    syntaxCode: `import { LightningElement, api, wire } from 'lwc';\nimport { getRecord, getFieldValue } from 'lightning/uiRecordApi';\nimport NAME_FIELD from '@salesforce/schema/Account.Name';\nimport RATING_FIELD from '@salesforce/schema/Account.Rating';\n\nexport default class AccountHeader extends LightningElement {\n    @api recordId;\n    @wire(getRecord, { recordId: '$recordId', fields: [NAME_FIELD, RATING_FIELD] }) account;\n    get accountName() { return getFieldValue(this.account.data, NAME_FIELD); }\n}`,
    syntaxExplanation: 'Zero Apex classes, automatic FLS/Sharing checks, and compile-time field referential integrity.',
    company: 'ServiceNow Tech',
    scenarioProblem: 'Custom Apex controllers bypassed FLS and duplicated server round-trips for simple Account detail cards.',
    scenarioSolution: 'Replaced 4 Apex read controllers with `lightning-record-form` and `getRecord` with Schema imports.',
    scenarioOutcome: 'Eliminated 400 lines of Apex + test classes and sped up page load.',
    demoSteps: [
      'Compare `lightning-record-form` vs `lightning-record-edit-form`.',
      'Call `updateRecord` + `ShowToastEvent` from `lightning/platformShowToastEvent`.',
    ],
    mistakes: [
      'Hardcoding string field names `[\'Account.Name\']` instead of `@salesforce/schema` imports.',
      'Trying to use LDS for bulk queries of 500 records (LDS is single-record / list-ui scoped—use Apex for complex multi-object queries).',
    ],
    interviewQ1: ['What are the 3 base Lightning Data Service form components?', '`lightning-record-form`, `lightning-record-view-form`, and `lightning-record-edit-form`.'],
    interviewQ2: ['Why import fields via `@salesforce/schema/Object.Field` instead of string literals?', 'It creates metadata dependency tracking so admins cannot delete or rename a referenced field while the LWC uses it.'],
    interviewQ3: ['If you update a record via imperative Apex instead of `updateRecord`, how do you notify standard LDS components on the page to refresh?', 'Call `notifyRecordUpdateAvailable([{ recordId: this.recordId }])` from `lightning/uiRecordApi`.'],
    assignmentTask: 'Build an LWC quick-editor using `lightning-record-edit-form` with custom validation and a `ShowToastEvent` confirmation.',
    deliverable: 'LWC HTML + JS.',
  },
  {
    id: 'lwc-apex-integration',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 12,
    title: 'Apex + LWC Integration — @wire, Imperative DML & Cache Sync',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Build complete end-to-end **Apex + LWC** workflows: `@AuraEnabled(cacheable=true)` for reactive `@wire` reads, Imperative `async/await` for DML actions, `AuraHandledException` error toasts, and `refreshApex` / `notifyRecordUpdateAvailable`.',
    customTheory: [
      '**Server-Side Apex Requirements**: Every Apex method called from LWC MUST be `public static` (or `global static`) and annotated with `@AuraEnabled`. Use `@AuraEnabled(cacheable=true)` ONLY for read queries (`@wire` demands it—and `cacheable=true` forbids any DML inside the method!). Always enforce `with sharing` and `WITH USER_MODE` / `Security.stripInaccessible()`, and wrap domain errors in `AuraHandledException`.',
      '**Client-Side: `@wire` vs Imperative `async/await`**: Import server methods via `import closeDeal from \'@salesforce/apex/DealController.closeDeal\';`. Use `@wire` to stream reactive read data automatically on load/param change; use **Imperative `await closeDeal({ oppId: this.recordId })`** for button clicks, searches on submit, or any DML (`insert`, `update`, `delete`).',
      '**Syncing LDS & Wired Cache After Apex DML**: After an imperative Apex update succeeds, LDS components on the Lightning Record Page don’t automatically know the DB changed! Call `await refreshApex(this.wiredResult)` to refresh `@wire` Apex results AND `await notifyRecordUpdateAvailable([{ recordId: this.recordId }])` so Highlights Panel and standard Record Details refresh immediately without F5.',
    ],
    coreConcepts: [
      'Apex Controller (`@AuraEnabled`): `public with sharing class` + `@AuraEnabled(cacheable=true)` for `@wire` vs `@AuraEnabled` for imperative DML.',
      'LWC Import & Invocation: `@salesforce/apex/ClassName.methodName` called via reactive `@wire` or `async/await` Promise.',
      'Cache & Security: `WITH USER_MODE`, `AuraHandledException`, `refreshApex()`, and `notifyRecordUpdateAvailable()`.',
    ],
    keyRules: [
      'Always enforce `with sharing` and `WITH USER_MODE` / `Security.stripInaccessible()` inside `@AuraEnabled` methods.',
      'Notify LDS cache via `notifyRecordUpdateAvailable()` after imperative Apex updates and reset `isSaving = false` inside `finally`.',
    ],
    topicGroups: [
      {
        heading: 'Apex Side vs LWC Side Integration Rules',
        points: [
          '**`@AuraEnabled(cacheable=true)`**: Required for `@wire`; cached by Lightning client framework; **DML forbidden** inside method.',
          '**`@AuraEnabled` (non-cacheable)**: Required for `insert` / `update` / `delete` DML or non-cached imperative reads.',
          '**Passing Parameters**: Pass a JSON object matching Apex parameter names exact-case (`closeDeal({ oppId: this.recordId, reason: this.note })`).',
          '**Handling Errors**: Catch Apex `AuraHandledException` in JS and display `err?.body?.message` via `ShowToastEvent`.',
        ],
      },
    ],
    syntaxTitle: 'Example 1: Complete Apex Controller + Imperative LWC + LDS Sync',
    syntaxLang: 'javascript',
    syntaxCode: `// LWC JS: Imperative DML + Toast + Record Page Refresh
import { LightningElement, api } from 'lwc';
import closeDeal from '@salesforce/apex/DealController.closeDeal';
import { notifyRecordUpdateAvailable } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class DealActionBtn extends LightningElement {
    @api recordId;
    isSaving = false;

    async handleWin() {
        this.isSaving = true;
        try {
            await closeDeal({ oppId: this.recordId });
            await notifyRecordUpdateAvailable([{ recordId: this.recordId }]);
            this.dispatchEvent(new ShowToastEvent({ title: 'Success', message: 'Deal Closed Won!', variant: 'success' }));
        } catch (e) {
            this.dispatchEvent(new ShowToastEvent({ title: 'Error', message: e?.body?.message, variant: 'error' }));
        } finally {
            this.isSaving = false;
        }
    }
}`,
    syntaxExplanation: 'Imperative DML followed by `notifyRecordUpdateAvailable` keeps custom buttons and standard Record Page sections synchronized.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Companion Secure Apex Controller (@AuraEnabled)',
        language: 'apex',
        code: `public with sharing class DealController {
    @AuraEnabled(cacheable=true)
    public static List<Opportunity> getAccountDeals(Id accountId) {
        return [
            SELECT Id, Name, StageName, Amount
            FROM Opportunity
            WHERE AccountId = :accountId
            WITH USER_MODE
            ORDER BY CloseDate ASC
        ];
    }

    @AuraEnabled
    public static void closeDeal(Id oppId) {
        try {
            update as user new Opportunity(Id = oppId, StageName = 'Closed Won');
        } catch (DmlException ex) {
            throw new AuraHandledException(ex.getDmlMessage(0));
        }
    }
}`,
        explanation: 'Pairs a `cacheable=true` query for `@wire` with a user-mode imperative DML method returning clean `AuraHandledException` messages.',
      },
    ],
    company: 'DealFlow Inc',
    scenarioProblem: 'Clicking "Approve Deal" updated the Opportunity in Apex, but the standard Highlights Panel still showed the old Stage until manual F5 refresh.',
    scenarioSolution: 'Called `await notifyRecordUpdateAvailable([{ recordId: this.recordId }])` right after the imperative Apex promise resolved.',
    scenarioOutcome: 'Standard Highlights Panel and Path updated immediately.',
    demoSteps: [
      'Write a `with sharing` `@AuraEnabled` controller method.',
      'Invoke it imperatively from an LWC button click and sync LDS with `notifyRecordUpdateAvailable`.',
    ],
    mistakes: [
      'Trying to call a DML method marked `cacheable=true` (throws DML not allowed in cacheable method).',
      'Omitting `finally { this.isSaving = false; }` so spinners stay stuck on errors.',
    ],
    interviewQ1: ['When must you call Apex imperatively instead of via `@wire`?', 'When performing DML (`insert`/`update`/`delete`), or when fetching data strictly on a user action like clicking a Search or Submit button.'],
    interviewQ2: ['What modifiers must an Apex method have to be imported in LWC?', '`public static` (or `global static`) with `@AuraEnabled`.'],
    interviewQ3: ['How do you extract the exact error message from an Apex `AuraHandledException` inside an LWC `catch` block?', 'Check `error?.body?.message` (or `reduceErrors` utility handling arrays of page/field errors).'],
    assignmentTask: 'Create a complete Apex Controller + Imperative LWC button workflow with spinner, error handling, and `notifyRecordUpdateAvailable`.',
    deliverable: 'Apex + LWC code bundle.',
  },
  {
    id: 'lwc-lms',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 13,
    title: 'Lightning Message Service',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'Lightning Message Service (LMS) enables publish-subscribe messaging across unrelated LWCs, Aura components, and Visualforce pages on the same Lightning Page.',
    coreConcepts: [
      'Create a Message Channel metadata file (`*.messageChannel-meta.xml`) under `force-app/main/default/messageChannels/`.',
      'Import `publish`, `subscribe`, `unsubscribe`, `MessageContext` from `lightning/messageService`.',
      'Scope options: `APPLICATION_SCOPE` (receives messages even from background utility bar/inactive tabs) vs default active scope.',
    ],
    keyRules: [
      'Always store the subscription handle and call `unsubscribe(this.subscription)` inside `disconnectedCallback()` to prevent memory leaks!',
      'Keep LMS payloads lightweight JSON IDs/filters rather than giant record arrays.',
    ],
    syntaxTitle: 'LMS Publisher & Subscriber',
    syntaxLang: 'javascript',
    syntaxCode: `import { LightningElement, wire } from 'lwc';\nimport { publish, subscribe, unsubscribe, MessageContext } from 'lightning/messageService';\nimport COURSE_CHANNEL from '@salesforce/messageChannel/CourseSelected__c';\n\nexport default class CourseDetailListener extends LightningElement {\n    @wire(MessageContext) messageContext;\n    subscription = null;\n    connectedCallback() {\n        this.subscription = subscribe(this.messageContext, COURSE_CHANNEL, (msg) => {\n            this.selectedCourseId = msg.courseId;\n        });\n    }\n    disconnectedCallback() {\n        unsubscribe(this.subscription);\n        this.subscription = null;\n    }\n}`,
    syntaxExplanation: 'Components anywhere on the Lightning Page communicate without sharing a common parent.',
    company: 'Enterprise Console',
    scenarioProblem: 'Two independent LWCs placed in separate Lightning Page regions (Left Sidebar & Main Tab) needed to sync selected Case IDs.',
    scenarioSolution: 'Created `CaseSelected__c` Lightning Message Channel and wired `publish` / `subscribe` via `MessageContext`.',
    scenarioOutcome: 'Real-time cross-region synchronization across LWC and legacy Visualforce widgets.',
    demoSteps: [
      'Author a `.messageChannel-meta.xml` definition.',
      'Wire `MessageContext` and verify `unsubscribe` in `disconnectedCallback`.',
    ],
    mistakes: [
      'Using LMS between a direct Parent and Child (overkill—use `@api` and `CustomEvent`!).',
      'Forgetting to unsubscribe in `disconnectedCallback()`.',
    ],
    interviewQ1: ['When should you use LMS instead of CustomEvents?', 'When communicating between sibling or unrelated components across different DOM trees (or across LWC, Aura, and Visualforce).'],
    interviewQ2: ['What must you always do in `disconnectedCallback()` when subscribing to an LMS channel?', 'Call `unsubscribe(this.subscription)` and set the reference to `null` to prevent memory leaks.'],
    interviewQ3: ['What does `APPLICATION_SCOPE` do when passed to `subscribe()`?', 'It lets a component receive messages even when it resides in a background Utility Bar item or inactive console tab.'],
    assignmentTask: 'Design a `FilterChanged__c` Message Channel plus Publisher Filter LWC and Subscriber Analytics LWC.',
    deliverable: 'MessageChannel XML + Publisher/Subscriber JS.',
  },
  {
    id: 'lwc-jest',
    trackId: 'lwc',
    trackTitle: 'Lightning Web Components',
    order: 14,
    title: 'Jest Testing',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'Write fast, offline unit tests for Lightning Web Components locally using `@salesforce/sfdx-lwc-jest` to validate DOM rendering, events, and mocked wires.',
    coreConcepts: [
      'Tests live inside `force-app/main/default/lwc/compName/__tests__/compName.test.js` (excluded from org deployment via `.forceignore`).',
      'Mount components with `createElement(\'c-my-comp\', { is: MyComp })` and attach to `document.body`.',
      'DOM updates in LWC are asynchronous—always `await Promise.resolve()` after changing properties or dispatching events before asserting.',
    ],
    keyRules: [
      'Reset `document.body` inside `afterEach()` so tests never leak DOM nodes into subsequent tests.',
      'Mock `@wire` adapters using `emit()` and imperative Apex calls using `jest.mock(..., { virtual: true })`.',
    ],
    syntaxTitle: 'LWC Jest DOM & Event Assertion',
    syntaxLang: 'javascript',
    syntaxCode: `import { createElement } from 'lwc';\nimport CourseCard from 'c/courseCard';\n\ndescribe('c-course-card', () => {\n    afterEach(() => {\n        while (document.body.firstChild) document.body.removeChild(document.body.firstChild);\n    });\n    it('renders title and fires pick event', async () => {\n        const el = createElement('c-course-card', { is: CourseCard });\n        el.title = 'Apex Triggers';\n        document.body.appendChild(el);\n        await Promise.resolve();\n        const heading = el.shadowRoot.querySelector('h2');\n        expect(heading.textContent).toBe('Apex Triggers');\n    });\n});`,
    syntaxExplanation: '`await Promise.resolve()` flushes microtasks so `el.shadowRoot` reflects the updated `@api title`.',
    company: 'CI/CD Quality Lab',
    scenarioProblem: 'UI regressions broke Lightning buttons in UAT because only Apex had automated tests.',
    scenarioSolution: 'Added `@salesforce/sfdx-lwc-jest` test suites for all core LWCs and enforced `npm run test:unit` in GitHub Actions.',
    scenarioOutcome: 'Caught 14 DOM & wire regressions pre-merge.',
    demoSteps: [
      'Structure a `describe` / `afterEach` / `it` test block.',
      'Mock an Apex method with `mockResolvedValue` and `mockRejectedValue`.',
    ],
    mistakes: [
      'Asserting `el.shadowRoot.querySelector(...)` immediately after `el.prop = \'x\'` without awaiting `Promise.resolve()`.',
      'Forgetting `el.shadowRoot` (LWC markup lives inside Shadow DOM!).',
    ],
    interviewQ1: ['Do LWC Jest tests run inside Salesforce servers or locally?', 'Locally in Node.js (and CI/CD runners) using JSDOM—they are never deployed to Salesforce orgs.'],
    interviewQ2: ['Why do we `await Promise.resolve()` after updating a property or clicking a button in Jest?', 'LWC batches DOM updates asynchronously on the microtask queue; awaiting a resolved Promise waits for the re-render to finish.'],
    interviewQ3: ['How do you simulate data arriving from a `@wire(getRecord)` or wired Apex method in Jest?', 'Call `getRecord.emit(mockJson)` on the wire adapter (or `createApexTestWireAdapter`) and await `Promise.resolve()`.'],
    assignmentTask: 'Write a Jest test suite verifying initial render, button click dispatching a `CustomEvent`, and an Apex error banner.',
    deliverable: 'Complete `*.test.js` Jest test suite.',
  },
];

export const DEV_AND_LWC_MODULES: CurriculumModule[] = [
  ...DEVELOPER_SEEDS.map(hydrateDevModule),
  ...LWC_SEEDS.map(hydrateDevModule),
];

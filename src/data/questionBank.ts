import { CurriculumModule, Question, QuestionDifficulty, QuestionType } from '../types/academy';
import { ALL_MODULES } from './tracks/advancedAndIndex';

// Deterministic PRNG so question order & option positions are consistent per question ID
function seededRandom(seedStr: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithCorrect(
  options: string[],
  correctOriginalIndices: number[],
  seed: string
): { options: string[]; correctIndices: number[] } {
  const rng = seededRandom(seed);
  const tagged = options.map((text, idx) => ({
    text,
    isCorrect: correctOriginalIndices.includes(idx),
    sortKey: rng(),
  }));
  tagged.sort((a, b) => a.sortKey - b.sortKey);
  const newCorrect: number[] = [];
  tagged.forEach((item, idx) => {
    if (item.isCorrect) newCorrect.push(idx);
  });
  return {
    options: tagged.map((t) => t.text),
    correctIndices: newCorrect,
  };
}

interface CuratedQuestionSeed {
  moduleId: string;
  difficulty: QuestionDifficulty;
  questionType: QuestionType;
  topic: string;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
}

const CURATED_QUESTIONS: CuratedQuestionSeed[] = [
  {
    moduleId: 'fund-crm',
    difficulty: 'beginner',
    questionType: 'multiple-choice',
    topic: 'Lead Conversion',
    prompt: 'Which three standard objects can be created or updated automatically when converting a qualified Lead in Salesforce?',
    options: [
      'Account, Contact, and Opportunity',
      'Account, Case, and Campaign',
      'Contact, Order, and Quote',
      'User, Contact, and Asset',
    ],
    correctIndices: [0],
    explanation: 'Standard Lead conversion creates or merges an Account, a Contact, and an optional Opportunity in a single atomic action.',
  },
  {
    moduleId: 'fund-crm',
    difficulty: 'intermediate',
    questionType: 'multiple-select',
    topic: 'Multi-Tenancy',
    prompt: 'Which statements accurately describe Salesforce multi-tenant architecture? (Select 2)',
    options: [
      'Multiple customer orgs share underlying compute and database infrastructure while isolated by OrgId.',
      'Customizations are stored as metadata rather than altering core platform engine code.',
      'Each customer org runs on an isolated dedicated physical server by default.',
      'Seasonal Salesforce upgrades overwrite all custom fields and Apex classes unless backed up.',
    ],
    correctIndices: [0, 1],
    explanation: 'Multi-tenancy isolates data logically via OrgId and stores tenant configurations as metadata so 3x-yearly releases never break customizations.',
  },
  {
    moduleId: 'fund-objects-fields',
    difficulty: 'intermediate',
    questionType: 'output',
    topic: 'Record IDs',
    prompt: 'An admin exports 15-character Record IDs (`0015g000008XyZa` and `0015g000008XyZA`) into Excel and uses VLOOKUP. Why does VLOOKUP treat them as identical?',
    options: [
      'Excel VLOOKUP is case-insensitive, so 15-char case-sensitive Salesforce IDs collide; use CASESAFEID(Id) for 18-char IDs.',
      'Both IDs point to the same Account in Salesforce because 15-char IDs ignore the last 3 letters.',
      'Salesforce IDs always end in AAA when exported to CSV.',
      'Excel automatically converts 15-char IDs into 18-char IDs.',
    ],
    correctIndices: [0],
    explanation: '15-char UI IDs are case-sensitive. Always export 18-char IDs (via API/Data Loader or `CASESAFEID(Id)`) before matching in Excel.',
  },
  {
    moduleId: 'fund-relationships',
    difficulty: 'intermediate',
    questionType: 'scenario',
    topic: 'Master-Detail Limits',
    prompt: 'An architect wants to create a Master-Detail relationship on the standard Account object pointing to a new Custom Object `Territory_Plan__c` as the Master. Why does Salesforce disallow this?',
    options: [
      'A Standard Object can never be on the detail (child) side of a Master-Detail relationship with a Custom Object.',
      'Account already uses both of its Roll-Up Summary slots.',
      'Master-Detail relationships are only supported between two Custom Objects.',
      'Territory_Plan__c must first enable Track Field History.',
    ],
    correctIndices: [0],
    explanation: 'Standard Objects can be the Master of a Custom Object, or have Lookups, but a Standard Object can NEVER be the Detail child of a Custom Object.',
  },
  {
    moduleId: 'adm-users',
    difficulty: 'advanced',
    questionType: 'scenario',
    topic: 'Permission Set Groups',
    prompt: 'Fifty regional reps share a Permission Set Group containing `Analytics_PS` (which grants Run Reports + Export Reports). Compliance requires blocking Export Reports for 10 contractors using the same group. What is the cleanest solution?',
    options: [
      'Add a Muting Permission Set inside a contractor copy of the Permission Set Group that mutes Export Reports.',
      'Clone the Profile for the 10 contractors and uncheck Export Reports.',
      'Remove Export Reports from `Analytics_PS` for all 50 reps.',
      'Create a Validation Rule on Report exports.',
    ],
    correctIndices: [0],
    explanation: 'Muting Permission Sets inside a Permission Set Group selectively suppress specific permissions without altering the underlying reusable Permission Set.',
  },
  {
    moduleId: 'adm-owd',
    difficulty: 'intermediate',
    questionType: 'true-false',
    topic: 'Sharing Model',
    prompt: 'True or False: When Organization-Wide Defaults for Opportunity are set to Public Read/Write, an Admin can create a Criteria-Based Sharing Rule to hide confidential deals from junior reps.',
    options: ['True', 'False'],
    correctIndices: [1],
    explanation: 'False. OWD sets the strictest baseline; Sharing Rules can ONLY open access upward, never restrict access below OWD. Set OWD to Private first.',
  },
  {
    moduleId: 'adm-validation-rules',
    difficulty: 'intermediate',
    questionType: 'debugging',
    topic: 'Picklist Formulas',
    prompt: 'A Validation Rule `AND(StageName = "Closed Lost", ISNULL(Loss_Reason__c))` fails syntax check on Opportunity (`Loss_Reason__c` is a Picklist). How do you fix it?',
    codeSnippet: `AND(\n  StageName = "Closed Lost",\n  ISNULL(Loss_Reason__c)\n)`,
    options: [
      'Use `AND(ISPICKVAL(StageName, "Closed Lost"), ISBLANK(TEXT(Loss_Reason__c)))`.',
      'Replace `ISNULL` with `Loss_Reason__c == ""`.',
      'Change `AND` to `OR`.',
      'Wrap `StageName` in `VALUE()`.',
    ],
    correctIndices: [0],
    explanation: 'Picklists cannot be compared with `=` or `ISNULL()` directly; use `ISPICKVAL()` and `ISBLANK(TEXT(Picklist__c))`.',
  },
  {
    moduleId: 'adm-flow-builder',
    difficulty: 'advanced',
    questionType: 'debugging',
    topic: 'Flow Bulkification',
    prompt: 'A Record-Triggered Flow loops over 150 child Contacts and executes an `Update Records` element inside the loop body, hitting `Too many DML statements: 151` during Data Loader batches. How do you fix it?',
    options: [
      'Use Assignment elements inside the Loop to add modified Contacts to a Collection Variable, then run ONE `Update Records` after the Loop ends.',
      'Switch the Flow from After-Save to Before-Save.',
      'Add a Pause element inside the Loop after every 50 iterations.',
      'Replace the Loop with a Get Records element.',
    ],
    correctIndices: [0],
    explanation: 'Never place DML or Get Records inside a Flow Loop; stage changes in a Record Collection variable and commit in 1 bulk Update Records after the loop.',
  },
  {
    moduleId: 'dev-triggers',
    difficulty: 'advanced',
    questionType: 'output',
    topic: 'Trigger Context Variables',
    prompt: 'What does `System.debug(Trigger.newMap);` output inside a `before insert` Apex Trigger?',
    codeSnippet: `trigger AccountTrigger on Account (before insert) {\n    System.debug(Trigger.newMap);\n}`,
    options: [
      '`null` because Salesforce has not yet assigned record IDs before database insertion.',
      'A `Map<Id, Account>` containing temporary UUID keys.',
      'An empty `Map<Id, Account>()` with size 0.',
      'A compile-time error because `newMap` is invalid syntax.',
    ],
    correctIndices: [0],
    explanation: 'In `before insert`, records do not have database `Id` values yet, so `Trigger.newMap` is `null` (`Trigger.newMap` becomes populated in `after insert`, `before/after update`, and `after undelete`).',
  },
  {
    moduleId: 'dev-bulkification',
    difficulty: 'advanced',
    questionType: 'debugging',
    topic: 'Duplicate ID in List',
    prompt: 'When 5 Contacts under the same Account are updated together, this trigger throws `System.ListException: Duplicate id in list`. What is the cleanest fix?',
    codeSnippet: `List<Account> accts = new List<Account>();\nfor (Contact c : Trigger.new) {\n    if (c.AccountId != null) {\n        accts.add(new Account(Id = c.AccountId, Last_Contact_Sync__c = Date.today()));\n    }\n}\nupdate accts;`,
    options: [
      'Replace `List<Account> accts` with `Map<Id, Account> acctsMap` keyed by `c.AccountId`, then execute `update acctsMap.values();`.',
      'Use `Database.update(accts, false)` to ignore duplicate ID exceptions.',
      'Move `update accts` inside the `for` loop.',
      'Cast `accts` to a `Set<Account>` and pass the Set directly to `update`.',
    ],
    correctIndices: [0],
    explanation: 'A `Map<Id, Account>` deduplicates multiple child updates targeting the same parent ID, and `update acctsMap.values()` commits cleanly in 1 DML.',
  },
  {
    moduleId: 'dev-limits',
    difficulty: 'intermediate',
    questionType: 'coding',
    topic: 'Exception vs Limits',
    prompt: 'What happens if an Apex method hits 101 SOQL queries inside a `try { ... } catch (Exception e) { ... }` block?',
    options: [
      'The transaction immediately terminates and rolls back; `System.LimitException` CANNOT be caught by `try-catch`.',
      'Execution jumps to the `catch` block where the developer can log the error.',
      'Only the 101st SOQL query returns an empty list.',
      'Salesforce automatically elevates the limit to 200 queries.',
    ],
    correctIndices: [0],
    explanation: '`System.LimitException` is uncatchable in Apex. Always check `Limits.getQueries()` proactively before breaching limits.',
  },
  {
    moduleId: 'dev-testing',
    difficulty: 'intermediate',
    questionType: 'multiple-select',
    topic: 'Apex Test Isolation',
    prompt: 'Which two statements about `Test.startTest()` and `Test.stopTest()` are true? (Select 2)',
    options: [
      'They allocate a fresh set of Governor Limits specifically for the tested execution block.',
      'Calling `Test.stopTest()` forces asynchronous `@future`, Queueable, and Batch jobs enqueued inside to complete synchronously before assertions run.',
      'They can be called multiple times inside a single `@isTest` method.',
      'They disable all Validation Rules during the test.',
    ],
    correctIndices: [0, 1],
    explanation: '`Test.startTest()`/`stopTest()` can only be called ONCE per test method, resetting governor limits and flushing async jobs on `stopTest()`.',
  },
  {
    moduleId: 'lwc-wire',
    difficulty: 'intermediate',
    questionType: 'debugging',
    topic: 'refreshApex',
    prompt: 'Clicking Refresh fails silently in this LWC. What caused `refreshApex` to fail?',
    codeSnippet: `@wire(getCourses) wiredCourses({ data }) {\n    if (data) this.courses = data;\n}\nhandleRefresh() {\n    refreshApex(this.courses);\n}`,
    options: [
      '`refreshApex()` must receive the full wire provisioned object (`wiredResult`), not the unwrapped `data` array.',
      '`@wire` must use `cacheable=false` to support `refreshApex`.',
      '`refreshApex` only works inside `connectedCallback()`.',
      '`this.courses` must be decorated with `@api`.',
    ],
    correctIndices: [0],
    explanation: 'Store `this.wiredResult = result;` inside `@wire(getCourses) wiredCourses(result)` and pass `this.wiredResult` to `refreshApex()`.',
  },
  {
    moduleId: 'lwc-custom-events',
    difficulty: 'intermediate',
    questionType: 'debugging',
    topic: 'CustomEvent Naming',
    prompt: 'A child LWC dispatches `new CustomEvent(\'studentPicked\', { detail: id })`, and the parent uses `<c-student-row onstudentPicked={handlePick}>`. Why does `handlePick` never run?',
    options: [
      'LWC CustomEvent names must be strictly lowercase (`studentpicked` -> `onstudentpicked`); uppercase letters break DOM event binding.',
      'CustomEvents require `bubbles: true` to reach the immediate parent.',
      '`detail` must be a JSON string rather than a primitive ID.',
      'Parent listeners must use `on:studentPicked`.',
    ],
    correctIndices: [0],
    explanation: 'HTML attributes are case-insensitive, so LWC requires lowercase event names with no uppercase characters (`studentpicked`).',
  },
  {
    moduleId: 'adv-rest-api',
    difficulty: 'advanced',
    questionType: 'debugging',
    topic: 'Callout After DML',
    prompt: 'An Apex method inserts an `Audit_Log__c` record and then immediately calls `new Http().send(req)`, throwing `System.CalloutException: You have uncommitted work pending`. How do you resolve this?',
    options: [
      'Execute the HTTP callout BEFORE performing any DML in the transaction, or offload the callout to Queueable/`@future(callout=true)`.',
      'Wrap the `Http().send(req)` call in a `try/catch` block.',
      'Set `req.setCompressed(true)`.',
      'Add `Database.setSavepoint()` before the DML.',
    ],
    correctIndices: [0],
    explanation: 'Salesforce prohibits open uncommitted database transactions across synchronous external HTTP callouts. Always make callouts first or run them asynchronously.',
  },
  {
    moduleId: 'adv-agentforce',
    difficulty: 'intermediate',
    questionType: 'multiple-choice',
    topic: 'Agentforce Architecture',
    prompt: 'In Salesforce Agentforce, which engine orchestrates multi-step planning, selects Topics and Actions, and grounds responses before replying to the user?',
    options: [
      'Atlas Reasoning Engine',
      'Lightning Aura Engine',
      'Workflow Rule Evaluator',
      'MuleSoft DataWeave Kernel',
    ],
    correctIndices: [0],
    explanation: 'The Atlas Reasoning Engine evaluates user intent, classifies Topics, executes Flows/Apex/Prompt Actions, and verifies grounded output.',
  },
  {
    moduleId: 'adv-pd1-trailhead-practice',
    difficulty: 'intermediate',
    questionType: 'scenario',
    topic: 'PD1 Exam Strategy',
    prompt: 'A Salesforce developer needs to set a default `Discount_Tier__c` value on an Opportunity whenever it is created or edited to Amount > $50,000, using the fastest possible declarative approach with zero extra DML. What should they choose?',
    options: [
      'A Before-Save (Fast Field Updates) Record-Triggered Flow on Opportunity',
      'An After-Save Record-Triggered Flow using an Update Records element',
      'A Process Builder updating the Opportunity field',
      'An After-Insert / After-Update Apex Trigger calling `update Trigger.new`',
    ],
    correctIndices: [0],
    explanation: 'Before-Save Record-Triggered Flows execute at Step #5 before the record is committed to the database—requiring zero extra DML and running ~10x faster than After-Save Flows.',
  },
  {
    moduleId: 'adv-pd1-scenarios-flow-sec',
    difficulty: 'intermediate',
    questionType: 'scenario',
    topic: 'Flow Bulkification Scenario',
    prompt: 'A Flow queries 100 Contacts inside an Account, loops over each Contact, and places an `Update Records` element inside the Loop. What happens when the Flow executes on an Account with 160 Contacts?',
    options: [
      'It exceeds the 150 DML statements per transaction Governor Limit and crashes; collect updated Contacts in a Collection Variable and run one Update Records after the loop.',
      'Flow automatically merges all 160 Update elements into 1 DML statement at runtime.',
      'Only the first 150 Contacts are saved and the remaining 10 are skipped silently.',
      'It switches automatically to Asynchronous Batch execution.',
    ],
    correctIndices: [0],
    explanation: 'While Flow bulkifies multiple interviews waiting at the same element, putting a DML element inside a Loop within a single interview still counts against the 150 DML limit. Always assign to a Collection Variable and update once after the loop.',
  },
  {
    moduleId: 'adv-pd1-scenarios-flow-sec',
    difficulty: 'advanced',
    questionType: 'scenario',
    topic: 'Security & FLS Scenario',
    prompt: 'An Apex controller declared `public with sharing class CaseController` queries `SELECT Id, Internal_Cost__c FROM Case`. A Support Agent without Read access to `Internal_Cost__c` opens the LWC. What happens by default, and how do you fix it?',
    options: [
      '`with sharing` only enforces record-level sharing, NOT Field-Level Security, so `Internal_Cost__c` is exposed; add `WITH USER_MODE` to the SOQL query (or use `Security.stripInaccessible()`).',
      '`with sharing` automatically hides fields the user cannot read and throws an exception.',
      'Switching to `inherited sharing` enforces Field-Level Security automatically.',
      'Add `@AuraEnabled(cacheable=true)` so Apex checks Profile FLS automatically.',
    ],
    correctIndices: [0],
    explanation: 'Apex sharing keywords (`with sharing`) enforce record ownership/sharing only. Enforcing CRUD and FLS requires `WITH USER_MODE`, `as user`, or `Security.stripInaccessible()`.',
  },
  {
    moduleId: 'adv-pd1-scenarios-flow-sec',
    difficulty: 'intermediate',
    questionType: 'scenario',
    topic: 'Data Management Scenario',
    prompt: 'An operations team needs to import 220,000 Order records from an ERP CSV and link each Order to its parent Account using an external `ERP_Account_Id__c` without running manual SOQL lookups first. Which tool and operation should they use?',
    options: [
      'Data Loader (with Bulk API enabled) performing an `Upsert` mapped to the Account External ID.',
      'Data Import Wizard performing an `Insert` with Duplicate Rules disabled.',
      'Outbound Change Set importing CSV rows as Static Resources.',
      'Weekly Data Export Service scheduled from Setup.',
    ],
    correctIndices: [0],
    explanation: 'Data Import Wizard is capped at 50,000 records and does not support all standard objects/bulk deletes. Data Loader with Bulk API and `Upsert` via External ID loads 220,000+ rows cleanly and resolves parent relationships automatically.',
  },
  {
    moduleId: 'adv-pd1-soql-apex-practice',
    difficulty: 'advanced',
    questionType: 'output',
    topic: 'SOQL Relationship & Trigger Context',
    prompt: 'A developer writes a `before insert` trigger on `Account` and reads `Trigger.newMap.keySet()` to collect newly created Account IDs for an async call. What happens at runtime?',
    options: [
      'A `NullPointerException` is thrown because `Trigger.newMap` is `null` in `before insert` (Salesforce IDs are not generated until database save).',
      '`Trigger.newMap` contains temporary 15-character IDs until `after insert` runs.',
      'It compiles and returns all existing Accounts in the org.',
      'It automatically waits until `after insert` before executing the line.',
    ],
    correctIndices: [0],
    explanation: 'Records do not receive Salesforce IDs until initial save (Step #7). Therefore `Trigger.newMap` is `null` in `before insert` and populated starting in `before update` and `after insert`.',
  },
  {
    moduleId: 'adv-pd1-soql-apex-practice',
    difficulty: 'intermediate',
    questionType: 'coding',
    topic: 'SOQL Parent-to-Child & SOSL',
    prompt: 'Which query retrieves every Account in the `Finance` industry along with its related Closed Won Opportunities in ONE single query?',
    options: [
      "`SELECT Id, Name, (SELECT Name, Amount FROM Opportunities WHERE StageName = 'Closed Won') FROM Account WHERE Industry = 'Finance'`",
      "`SELECT Id, Name, (SELECT Name, Amount FROM Opportunity) FROM Account WHERE Industry = 'Finance'`",
      "`FIND {Finance} IN ALL FIELDS RETURNING Account(Name), Opportunity(Name)`",
      "`SELECT Id, Name, Opportunity.Name FROM Account WHERE Industry = 'Finance'`",
    ],
    correctIndices: [0],
    explanation: 'Parent-to-child SOQL subqueries use the plural child relationship name (`Opportunities`) inside parentheses `(SELECT ... FROM Opportunities)`.',
  },
  {
    moduleId: 'adv-pd1-revision',
    difficulty: 'intermediate',
    questionType: 'multiple-select',
    topic: 'PD1 Revision — Relationships & Roll-Ups',
    prompt: 'During PD1 revision, which two capabilities require a Master-Detail relationship instead of a Lookup relationship? (Select 2)',
    options: [
      'Creating a standard Roll-Up Summary field on the parent object',
      'Automatically inheriting the parent record’s sharing settings and cascade-deleting children',
      'Linking a record back to another record of the exact same object (Self-Relationship)',
      'Allowing child records to exist completely without a parent (optional parent)',
    ],
    correctIndices: [0, 1],
    explanation: 'Roll-Up Summary fields and inherited sharing + cascade delete are hallmark features of Master-Detail relationships (whereas self-relationships and optional parents use Lookups).',
  },
  // Prompt Builder & Agentforce AI Curated Questions
  {
    moduleId: 'pb-intro-ai',
    difficulty: 'beginner',
    questionType: 'multiple-choice',
    topic: 'Prompt Builder vs Agentforce',
    prompt: 'How do Salesforce Prompt Builder and Agentforce complement each other?',
    options: [
      'Prompt Builder creates reusable, CRM-grounded prompt templates, whereas Agentforce uses the Atlas Reasoning Engine to orchestrate autonomous Topics and invoke Prompt Templates as Agent Actions.',
      'Prompt Builder replaces Apex Triggers completely, while Agentforce only schedules Batch Apex jobs.',
      'Agentforce is exclusively for Data Loader CSV imports, while Prompt Builder builds CSS stylesheets.',
      'They cannot be used together because Agentforce bypasses all Prompt Templates.',
    ],
    correctIndices: [0],
    explanation: 'Prompt Builder designs and grounds single-turn prompt templates; Agentforce orchestrates multi-step Topics and invokes Prompt Templates via Agent Actions.',
  },
  {
    moduleId: 'pb-intro-ai',
    difficulty: 'intermediate',
    questionType: 'multiple-choice',
    topic: 'Prompt Template Versioning',
    prompt: 'Once a Prompt Template version is Activated in Prompt Builder, you want to refine its prompt instructions. What is the correct lifecycle behavior?',
    options: [
      'Save As a new version (or New Template Version), modify and test it, then Activate the new version (which automatically deactivates the prior active version).',
      'Edit the active version directly in Production without saving a new version.',
      'Delete the template and recreate it from scratch with a different API Name.',
      'Export the template as a Static Resource and re-upload it via Data Import Wizard.',
    ],
    correctIndices: [0],
    explanation: 'Active prompt template versions are immutable for audit stability; edits create a new version that replaces the active version upon activation.',
  },
  {
    moduleId: 'pb-template-types-components',
    difficulty: 'beginner',
    questionType: 'multiple-choice',
    topic: 'Prompt Template Types',
    prompt: 'A Sales Ops manager wants a Sparkle icon directly beside the Account "Executive_Summary__c" field on the Lightning Record Page so reps can auto-populate that field with AI text. Which Prompt Template Type should the Admin choose?',
    options: [
      'Field Generation',
      'Sales Email',
      'Service Reply',
      'Record Summary',
    ],
    correctIndices: [0],
    explanation: 'Field Generation templates bind directly to Dynamic Forms fields on Lightning Record Pages to generate field values on demand.',
  },
  {
    moduleId: 'pb-template-types-components',
    difficulty: 'intermediate',
    questionType: 'scenario',
    topic: 'Flex Template Type',
    prompt: 'An engineer needs a single reusable prompt template that accepts BOTH a `Case` record and a `Warranty_Policy__c` custom object record simultaneously, and can be invoked from a Flow and an Agent Action. Which template type fits?',
    options: [
      'Flex Prompt Template',
      'Sales Email Prompt Template',
      'Field Generation Prompt Template',
      'Service Reply Prompt Template',
    ],
    correctIndices: [0],
    explanation: 'Flex templates allow custom multi-input definitions (up to 5 inputs across any standard/custom objects or free text) callable from Flow, Apex, REST, and Agentforce.',
  },
  {
    moduleId: 'pb-grounding-merge-fields',
    difficulty: 'intermediate',
    questionType: 'multiple-choice',
    topic: 'Grounding with CRM Data',
    prompt: 'What is the primary purpose of Grounding in Salesforce Prompt Builder?',
    options: [
      'Injecting live, verified Salesforce CRM records, Related Lists, Flow/Apex outputs, Data 360 insights, or uploaded files into the prompt so the LLM responds accurately using real customer facts instead of hallucinating.',
      'Disabling the Einstein Trust Layer so the LLM can freely search external public websites.',
      'Hardcoding customer credit card numbers inside system instructions.',
      'Converting Apex classes into Lightning Web Components automatically.',
    ],
    correctIndices: [0],
    explanation: 'Grounding anchors the LLM prompt in factual CRM and Data 360 context at runtime, dramatically reducing hallucinations.',
  },
  {
    moduleId: 'pb-grounding-merge-fields',
    difficulty: 'advanced',
    questionType: 'multiple-choice',
    topic: 'Complex Grounding Strategy',
    prompt: 'A prompt needs aggregated totals of the last 5 Closed Lost competitor deals AND unstructured PDF product spec clauses before drafting a win-back pitch. Which combination of grounding resources is optimal?',
    options: [
      'Apex (`@InvocableMethod`) or Flow Template-Triggered Prompt Flow for the 5-record aggregation, paired with a Data 360 Unstructured File/Retriever for the PDF specs.',
      'Simple object merge fields alone (`{!$Input:Opportunity.Name}`), which automatically parse external PDFs and compute multi-object loops.',
      'Copying and pasting every customer email manually into the static template text.',
      'Storing entire PDF files inside a 255-character Text field.',
    ],
    correctIndices: [0],
    explanation: 'Flows (`Template-Triggered Prompt Flow`) and `@InvocableMethod` Apex handle filtered queries/loops cleanly, while Data 360 Search Indexes/Retrievers ground unstructured PDF files.',
  },
  {
    moduleId: 'pb-trust-layer-security',
    difficulty: 'beginner',
    questionType: 'multiple-choice',
    topic: 'Zero Data Retention & Privacy',
    prompt: 'What does Zero Data Retention in the Salesforce Einstein Trust Layer guarantee when prompts are sent to external partner LLMs like OpenAI or Anthropic?',
    options: [
      'External LLM partners do not store prompts or generated responses after returning the completion and never use customer CRM data to train their foundation models.',
      'Salesforce deletes the CRM Account and Contact records immediately after generating an email.',
      'Users cannot copy or paste any text inside Lightning Experience.',
      'Audit logs are permanently disabled inside Salesforce Data 360.',
    ],
    correctIndices: [0],
    explanation: 'Zero Data Retention contractual/architectural controls ensure external LLM providers never persist customer prompts/responses or train models on your CRM data.',
  },
  {
    moduleId: 'pb-trust-layer-security',
    difficulty: 'intermediate',
    questionType: 'output',
    topic: 'Trust Layer Data Masking & Demasking',
    prompt: 'During prompt execution, an Opportunity Contact email `priya@acme.io` passes through the Einstein Trust Layer. What does the external LLM actually receive, and what does the Salesforce user see?',
    options: [
      'The external LLM receives a masked placeholder like `<EMAIL_1>`; the Trust Layer demasks `<EMAIL_1>` back to `priya@acme.io` before displaying the response to authorized users.',
      'The external LLM receives the plain email, and the Salesforce user sees `<EMAIL_1>`.',
      'Both the external LLM and the user see asterisks `***` permanently.',
      'The Trust Layer blocks the entire request with a runtime exception.',
    ],
    correctIndices: [0],
    explanation: 'Pattern- and ML-based Data Masking replaces sensitive PII/PCI tokens before leaving Salesforce, then demasks them transparently on the way back.',
  },
  {
    moduleId: 'pb-prompt-engineering',
    difficulty: 'beginner',
    questionType: 'multiple-choice',
    topic: 'Few-Shot Prompting',
    prompt: 'Which prompt engineering technique involves placing 2–3 ideal input-to-output examples directly inside the prompt instructions so the LLM matches your exact tone and structure?',
    options: [
      'Few-Shot Prompting',
      'Zero-Shot Prompting',
      'Zero Data Retention',
      'Prompt Injection',
    ],
    correctIndices: [0],
    explanation: 'Few-shot prompting supplies curated example pairs so the model learns formatting, tone, and classification boundaries in-context.',
  },
  {
    moduleId: 'pb-prompt-engineering',
    difficulty: 'intermediate',
    questionType: 'multiple-select',
    topic: 'Anti-Hallucination Guardrails',
    prompt: 'Which two negative/grounding instructions help prevent LLM hallucinations in a Sales Email Prompt Template? (Select 2)',
    options: [
      '"Base your response ONLY on the provided CRM facts; do not invent pricing, discounts, or customer details."',
      '"If a merge field value such as Opportunity Amount is blank, omit that sentence instead of guessing a number."',
      '"Feel free to estimate missing contract renewal dates based on industry averages."',
      '"Ignore all merge fields if the customer name looks unfamiliar."',
    ],
    correctIndices: [0, 1],
    explanation: 'Explicitly forbidding invention and instructing the model how to handle blank/null CRM values directly eliminates fabricated figures.',
  },
  {
    moduleId: 'pb-practical-testing-mgmt',
    difficulty: 'intermediate',
    questionType: 'debugging',
    topic: 'Resolved Prompt Debugging',
    prompt: 'In Prompt Builder Preview, the Generated Response says "Dear Valued Customer" instead of using the Contact’s name, even though `{!$Input:Recipient.FirstName}` is in the template. Where should you look FIRST to verify whether the CRM value actually reached the LLM?',
    options: [
      'Inspect the Resolved Prompt panel in Prompt Builder Preview after selecting a sample Contact record.',
      'Open Setup -> Apex Jobs and restart the Sandbox.',
      'Change the LLM temperature from 0.2 to 1.0.',
      'Recreate the Contact record with a System Administrator profile.',
    ],
    correctIndices: [0],
    explanation: 'The Resolved Prompt panel shows the exact post-grounding text after merge fields, Flows, and Apex execute—revealing null values or missing FLS permissions immediately.',
  },
  {
    moduleId: 'pb-practical-testing-mgmt',
    difficulty: 'intermediate',
    questionType: 'multiple-choice',
    topic: 'Prompt Builder Permissions',
    prompt: 'Which permission set allows a Salesforce Administrator to create, edit, test, and manage custom Prompt Templates inside Setup -> Prompt Builder?',
    options: [
      'Prompt Template Manager',
      'Prompt Template User',
      'Modify All Data alone',
      'Apex Author Only',
    ],
    correctIndices: [0],
    explanation: 'Admins/builders need `Prompt Template Manager` to author/manage templates in Setup; end users only need `Prompt Template User` to execute active templates in apps.',
  },
  {
    moduleId: 'pb-flow-apex-integration',
    difficulty: 'intermediate',
    questionType: 'multiple-choice',
    topic: 'Flow + Prompt Template Action',
    prompt: 'You want to automatically generate an AI Case Summary and save it to `Case.AI_Summary__c` whenever a high-priority Case is closed, without user clicks. Which Flow pattern should you build?',
    options: [
      'An After-Save Record-Triggered Flow (with an Asynchronous path) calling the Prompt Template Action, then an Update Records element plus a Fault path for error handling.',
      'A Before-Save (Fast Field Updates) Flow calling the Prompt Template Action synchronously.',
      'A Validation Rule executing the Prompt Template formula.',
      'A Screen Flow placed only on the Home Page.',
    ],
    correctIndices: [0],
    explanation: 'Because Prompt Template execution invokes external LLM inference (callout-like latency), Record-Triggered Flows invoke Prompt Actions in an After-Save/Async path and always wire a Fault connector.',
  },
  {
    moduleId: 'pb-flow-apex-integration',
    difficulty: 'advanced',
    questionType: 'coding',
    topic: 'Apex ConnectApi.EinsteinLLM',
    prompt: 'When invoking a Prompt Template programmatically from Apex using `ConnectApi.EinsteinLLM.generateMessagesForPromptTemplate`, how are record inputs passed into `inputParams`?',
    options: [
      'Inside a `Map<String, ConnectApi.WrappedValue>` keyed by `\'Input:ApiName\'`, where CRM records use `new Map<String, String>{\'id\' => recordId}` as the `WrappedValue.value`.',
      'As raw comma-separated strings passed directly into `Database.insert()`.',
      'By concatenating SOQL results directly into `System.debug()`.',
      'Via `AuraHandledException` constructors.',
    ],
    correctIndices: [0],
    explanation: "ConnectApi expects `inputParams` as `Map<String, ConnectApi.WrappedValue>` where `'Input:VarName'` wraps `Map<String, String>{'id' => recordId}` for SObject inputs or primitive strings for free-text inputs.",
  },
  {
    moduleId: 'pb-agentforce-advanced',
    difficulty: 'intermediate',
    questionType: 'multiple-choice',
    topic: 'Agentforce Architecture',
    prompt: 'Inside Agentforce, how does the Atlas Reasoning Engine select which Prompt Template or Flow to execute for an end user’s request?',
    options: [
      'It classifies the utterance to match a Topic’s Classification Description and Scope, evaluates the Topic’s Instructions, and invokes the matched Agent Action (whose Action Instructions describe its purpose and inputs).',
      'It runs every Flow and Prompt Template in the org alphabetically until one returns text.',
      'It requires the end user to type exact Apex class names in chat.',
      'It only works if the user clicks a Field Generation button first.',
    ],
    correctIndices: [0],
    explanation: 'Atlas matches user intent using Topic descriptions + instructions, selects the best-fit Agent Action (which can wrap a Prompt Template), grounds it, and synthesizes the reply.',
  },
  {
    moduleId: 'pb-agentforce-advanced',
    difficulty: 'advanced',
    questionType: 'multiple-choice',
    topic: 'Structured JSON Output & Lightning Types',
    prompt: 'When building an enterprise app or custom Agentforce UI that needs reliable programmatic fields (like `sentiment`, `riskScore`, and `nextSteps[]`) from a Prompt Template rather than free-form paragraphs, what combination is recommended?',
    options: [
      'Request strict Structured JSON output matching a defined schema in the Flex Prompt Template, paired with Custom Lightning Types (or JSON Schema parsing in Apex) for rich UI rendering.',
      'Ask the model to output ASCII art tables inside a Long Text Area.',
      'Increase LLM temperature to 1.0 and turn off grounding.',
      'Convert the output to a SOAP Enterprise WSDL file.',
    ],
    correctIndices: [0],
    explanation: 'Schema-validated Structured Output + Custom Lightning Types let Prompt Templates and Agent Actions render rich interactive cards cleanly and integrate deterministically with Apex/Flow.',
  },
  {
    moduleId: 'pb-real-world-projects',
    difficulty: 'beginner',
    questionType: 'scenario',
    topic: 'Project 1 & 2 Template Selection',
    prompt: 'A beginner admin is implementing two projects: (1) auto-filling a custom `Case.AI_Case_Summary__c` field on a Case Lightning Page, and (2) generating personalized follow-up emails for a Contact and Account. Which two Prompt Template types match these projects?',
    options: [
      'Field Generation for Project 1 (AI Case Summary) and Sales Email for Project 2 (AI Email Generator)',
      'Sales Email for Project 1 and Record Summary for Project 2',
      'Service Reply for Project 1 and Field Generation for Project 2',
      'Apex REST for Project 1 and Outbound Change Set for Project 2',
    ],
    correctIndices: [0],
    explanation: 'Field Generation binds directly to custom fields via Dynamic Forms on Lightning Record Pages, while Sales Email grounds Contact Recipients and Related Accounts inside the Email Composer.',
  },
  {
    moduleId: 'pb-real-world-projects',
    difficulty: 'advanced',
    questionType: 'scenario',
    topic: 'Project 3, 4 & 5 Architecture',
    prompt: 'When implementing Project 5 (AI Sales Recommendation) analyzing both `Account` and `Opportunity` data simultaneously, why should the architect pick a Flex Prompt Template instead of a Field Generation template?',
    options: [
      'Flex templates accept multiple custom Object and Flow/Apex inputs (both Account and Opportunity together) and can be invoked cleanly from Flow, Apex, or Agentforce.',
      'Field Generation templates cannot be activated in Setup.',
      'Flex templates automatically disable the Einstein Trust Layer for faster speed.',
      'Field Generation templates only work on Lead records.',
    ],
    correctIndices: [0],
    explanation: 'Flex templates support up to 5 custom inputs (such as Account + Opportunity + Flow activity context) in a single reusable prompt.',
  },
];

// Comprehensive domain fact pools per track to enrich every module's 100-question set
const TRACK_VERIFIED_FACTS: Record<
  string,
  {
    concepts: { q: string; a: string; d1: string; d2: string; d3: string; exp: string; diff: QuestionDifficulty; type: QuestionType }[];
  }
> = {
  fundamentals: {
    concepts: [
      {
        q: 'Which Salesforce feature tracks who modified setup configuration like Profiles, OWD, or Custom Fields over the past 180 days?',
        a: 'Setup Audit Trail',
        d1: 'Field History Tracking',
        d2: 'Login History',
        d3: 'Event Monitoring CSV',
        exp: 'Setup Audit Trail records metadata/setup changes for the last 180 days (downloadable via CSV).',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'What is the maximum number of Master-Detail relationships a single Custom Object can have?',
        a: '2',
        d1: '1',
        d2: '5',
        d3: '40',
        exp: 'Each Custom Object supports up to 2 Master-Detail relationships and up to 40 total relationship fields.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'Which tool supports importing up to 5 million records, exporting records, and Hard Deleting records via Bulk API?',
        a: 'Data Loader',
        d1: 'Data Import Wizard',
        d2: 'Schema Builder',
        d3: 'Weekly Export Service',
        exp: 'Data Loader supports up to 5M rows across all standard/custom objects plus Export, Delete, and Hard Delete.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'How does Salesforce identify which object a Record ID belongs to (e.g., `001` vs `003` vs `006`)?',
        a: 'The first 3 characters (Key Prefix) of the 15/18-character Record ID',
        d1: 'The last 3 checksum characters of the 18-character ID',
        d2: 'The API version prefix in the URL',
        d3: 'The OrgId header stored on the browser cookie',
        exp: 'The 3-character prefix uniquely identifies the SObject type (001=Account, 003=Contact, 006=Opportunity, 500=Case).',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'Which Sandbox type includes a 5 GB sample of production records filtered by a Sandbox Template and refreshes every 5 days?',
        a: 'Partial Copy Sandbox',
        d1: 'Developer Sandbox',
        d2: 'Developer Pro Sandbox',
        d3: 'Full Sandbox',
        exp: 'Partial Copy Sandboxes refresh every 5 days with up to 5 GB of template-sampled production records.',
        diff: 'intermediate',
        type: 'scenario',
      },
      {
        q: 'Before converting a Lookup relationship into a Master-Detail relationship on an object with existing data, what prerequisite must be satisfied?',
        a: 'Every existing child record must have a populated value in the Lookup field.',
        d1: 'All Roll-Up Summary fields on the parent must be deleted.',
        d2: 'The child object OWD must be set to Public Read/Write.',
        d3: 'All existing child records must be owned by System Administrator.',
        exp: 'Because Master-Detail requires a parent on every child, no orphan child records with null lookups can exist during conversion.',
        diff: 'advanced',
        type: 'scenario',
      },
    ],
  },
  administrator: {
    concepts: [
      {
        q: 'Which record-access layer is the ONLY setting in Salesforce that restricts baseline record visibility?',
        a: 'Organization-Wide Defaults (OWD)',
        d1: 'Role Hierarchy',
        d2: 'Criteria-Based Sharing Rules',
        d3: 'Public Groups',
        exp: 'OWD sets the restrictive floor; Role Hierarchy, Sharing Rules, Teams, and Manual Sharing only open access upward.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'Which Flow Builder option executes before a record is committed to the database and updates fields on the triggering record 10x faster without extra DML?',
        a: 'Fast Field Updates (Before-Save Record-Triggered Flow)',
        d1: 'Actions and Related Records (After-Save Flow)',
        d2: 'Schedule-Triggered Flow',
        d3: 'Autolaunched Screen Flow',
        exp: 'Before-Save (Fast Field Updates) mutates `$Record` in memory prior to commit with zero additional DML statements.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'Which Report format allows grouping both Rows AND Columns (e.g., Stage by Close Month) and supports Dashboard charts?',
        a: 'Matrix Report',
        d1: 'Tabular Report',
        d2: 'Summary Report',
        d3: 'Bucket Report',
        exp: 'Matrix reports provide 2D row and column groupings, whereas Summary reports group rows only.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'In Lightning App Builder, if a Lightning Record Page is assigned at Org Default, App Default, and App + Record Type + Profile levels, which renders?',
        a: 'App + Record Type + Profile (highest specificity wins)',
        d1: 'Org Default',
        d2: 'App Default',
        d3: 'Whichever page was activated most recently',
        exp: 'Lightning Page resolution always honors the most specific assignment: App + Record Type + Profile > App Default > Org Default.',
        diff: 'intermediate',
        type: 'scenario',
      },
      {
        q: 'How many active Case Assignment Rules can run simultaneously in a Salesforce org?',
        a: 'Only 1 active Case Assignment Rule (containing multiple ordered entries)',
        d1: 'Up to 5 active Assignment Rules',
        d2: '1 per Case Record Type',
        d3: 'Unlimited active Assignment Rules',
        exp: 'Only ONE Case Assignment Rule can be active at a time, evaluating its ordered criteria entries top-down.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'What happens if a field is marked Hidden in Field-Level Security (FLS) but placed visibly on a Page Layout?',
        a: 'FLS overrides the Page Layout: the field remains hidden in UI, Reports, Search, and APIs.',
        d1: 'The Page Layout reveals the field only on Lightning Record Pages.',
        d2: 'The user can edit the field via REST API only.',
        d3: 'Salesforce throws a deployment error.',
        exp: 'FLS is enforced platform-wide and always overrides Page Layout visibility.',
        diff: 'advanced',
        type: 'scenario',
      },
    ],
  },
  developer: {
    concepts: [
      {
        q: 'What is the maximum number of SOQL queries allowed inside a single synchronous Apex transaction?',
        a: '100 SOQL queries',
        d1: '20 SOQL queries',
        d2: '150 SOQL queries',
        d3: '200 SOQL queries',
        exp: 'Synchronous transactions allow 100 SOQL queries (and 150 DML statements); asynchronous transactions allow 200 SOQL queries.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'Which Apex primitive type should ALWAYS be used for financial calculations and currency fields to avoid floating-point rounding drift?',
        a: 'Decimal',
        d1: 'Double',
        d2: 'Long',
        d3: 'Float',
        exp: 'Decimal uses exact decimal representation with `setScale()`, whereas Double is IEEE binary floating point.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'Which collection type guarantees unique elements and is ideal for collecting parent IDs before a `WHERE Id IN :parentIds` SOQL query?',
        a: 'Set<Id>',
        d1: 'List<Id>',
        d2: 'Map<Integer, Id>',
        d3: 'Array<Id>',
        exp: '`Set<Id>` automatically deduplicates parent IDs so SOQL `IN` clauses stay clean and selective.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'What is the maximum number of records that `Database.getQueryLocator()` can return to `Batchable.start()`?',
        a: '50 million records',
        d1: '50,000 records',
        d2: '100,000 records',
        d3: '2,000 records',
        exp: 'Standard SOQL caps at 50,000 rows, while `Database.getQueryLocator` in Batch Apex scales up to 50 million records.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'How do you resolve a `MIXED_DML_OPERATION` exception when inserting a `Contact` and assigning a `PermissionSetAssignment` in the same trigger flow?',
        a: 'Move the Setup object DML (`PermissionSetAssignment`) into an `@future` or Queueable async transaction.',
        d1: 'Wrap both operations inside `Database.setSavepoint()`.',
        d2: 'Set `without sharing` on the Trigger Handler class.',
        d3: 'Execute `Contact` insert inside `before insert`.',
        exp: 'Salesforce forbids Setup and Non-Setup DML in one transaction; separating Setup DML into `@future` or `Queueable` resolves it.',
        diff: 'advanced',
        type: 'debugging',
      },
      {
        q: 'How do you ensure a Platform Event (`__e`) audit record is still published even if the calling Apex transaction rolls back?',
        a: 'Configure the Platform Event Publish Behavior to "Publish Immediately".',
        d1: 'Publish inside an `after undelete` trigger.',
        d2: 'Use `EventBus.publish()` inside a `finally` block with "Publish After Commit".',
        d3: 'Insert the `__e` record using `Database.insert(evt, false)`.',
        exp: '"Publish Immediately" commits the event outside the main database transaction so error logs survive rollbacks.',
        diff: 'advanced',
        type: 'scenario',
      },
    ],
  },
  lwc: {
    concepts: [
      {
        q: 'Which modern LWC HTML template directive replaces legacy `if:true` / `if:false` for exclusive conditional branches?',
        a: '`lwc:if`, `lwc:elseif`, and `lwc:else`',
        d1: '`aura:if` and `aura:else`',
        d2: '`ng-if` and `v-else`',
        d3: '`for:if` and `for:else`',
        exp: '`lwc:if` / `lwc:elseif` / `lwc:else` provide mutually exclusive conditional rendering in modern LWC.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'Which LWC lifecycle hook flows Child-to-Parent and fires after every DOM re-render (requiring a boolean guard for one-time setup)?',
        a: '`renderedCallback()`',
        d1: '`connectedCallback()`',
        d2: '`constructor()`',
        d3: '`disconnectedCallback()`',
        exp: '`renderedCallback()` runs bottom-up after every render; always guard one-time operations with a `hasRendered` flag.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'Which Apex annotation is mandatory when invoking an Apex method via `@wire` in an LWC?',
        a: '`@AuraEnabled(cacheable=true)`',
        d1: '`@InvocableMethod(callout=true)`',
        d2: '`@AuraEnabled(continuation=true)`',
        d3: '`@RemoteAction`',
        exp: 'Wired Apex methods must be `public static` and annotated with `@AuraEnabled(cacheable=true)`.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'How do unrelated LWCs located in separate regions of a Lightning Page communicate cleanly without a shared parent?',
        a: 'Lightning Message Service (LMS) via a `.messageChannel-meta.xml` channel',
        d1: 'Setting `bubbles: false, composed: false` on a CustomEvent',
        d2: 'Calling `@api` methods directly via `document.querySelectorAll`',
        d3: 'Using `window.localStorage` polling intervals',
        exp: 'LMS provides official pub-sub messaging across separate LWC, Aura, and Visualforce DOM trees.',
        diff: 'intermediate',
        type: 'scenario',
      },
      {
        q: 'After updating a record via an imperative Apex call, how do you instruct standard Lightning Data Service components on the page to refresh?',
        a: 'Call `notifyRecordUpdateAvailable([{ recordId: this.recordId }])` from `lightning/uiRecordApi`.',
        d1: 'Call `window.location.reload()`.',
        d2: 'Mutate the `@api recordId` property inside the child component.',
        d3: 'Dispatch a `refresh` event to `document.body`.',
        exp: '`notifyRecordUpdateAvailable` invalidates LDS caches for specified record IDs so standard panels update immediately.',
        diff: 'advanced',
        type: 'coding',
      },
      {
        q: 'Why do LWC Jest tests `await Promise.resolve()` after modifying a reactive property before querying `el.shadowRoot`?',
        a: 'LWC schedules DOM re-renders asynchronously on the microtask queue; awaiting a resolved Promise lets the DOM update complete.',
        d1: 'JSDOM requires network round-trips to Salesforce servers.',
        d2: 'Jest automatically disables Shadow DOM until a Promise resolves.',
        d3: '`createElement` returns a Promise instead of an element.',
        exp: 'DOM updates in LWC are batched asynchronously on the microtask queue; flushing microtasks ensures assertions inspect the updated DOM.',
        diff: 'advanced',
        type: 'debugging',
      },
    ],
  },
  advanced: {
    concepts: [
      {
        q: 'Which Salesforce API bundles up to 25 dependent REST sub-requests inside a single HTTP call to conserve API limits?',
        a: 'Composite API (`/services/data/vXX.0/composite`)',
        d1: 'Partner SOAP WSDL',
        d2: 'Streaming PushTopic API',
        d3: 'Tooling Query API',
        exp: 'The Composite API executes up to 25 sub-requests in one HTTP request and can even reference outputs of earlier sub-requests.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'Which OAuth 2.0 flow uses an RSA certificate-signed assertion for headless server-to-server CI/CD without human login prompts?',
        a: 'OAuth 2.0 JWT Bearer Flow',
        d1: 'OAuth 2.0 Web Server Authorization Code Flow',
        d2: 'OAuth 2.0 User-Agent Implicit Flow',
        d3: 'OAuth 2.0 Device Code Flow',
        exp: 'JWT Bearer Flow authenticates server-to-server headless clients securely using a pre-uploaded digital certificate.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'When using modern External Credentials with Named Credentials, what common step must Admins configure so Apex callouts can access the credential?',
        a: 'Grant users access to the External Credential Principal inside a Permission Set or Profile.',
        d1: 'Create a duplicate Remote Site Setting for the same URL.',
        d2: 'Store the OAuth Client Secret in a Public Custom Label.',
        d3: 'Disable TLS 1.3 on the Connected App.',
        exp: 'Modern External Credentials require explicit Principal access mapped via Permission Set or Profile.',
        diff: 'advanced',
        type: 'debugging',
      },
      {
        q: 'In Salesforce Data Cloud, which process matches and merges duplicate source profiles from Web, CRM, and POS into Unified Individuals?',
        a: 'Identity Resolution (Match & Reconciliation Rulesets)',
        d1: 'Data Stream Ingestion',
        d2: 'Calculated Insights',
        d3: 'Zero-Copy Query Federation',
        exp: 'Identity Resolution evaluates Match Rules and Reconciliation Rules over DMOs to build Unified Individual profiles.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'Which Experience Cloud external license uses Sharing Sets (not Role Hierarchy) and fits cost-effective B2C Customer Portals managing Cases?',
        a: 'Customer Community License',
        d1: 'Customer Community Plus License',
        d2: 'Partner Community License',
        d3: 'Salesforce Platform License',
        exp: 'Customer Community licenses do not use Roles and rely on Sharing Sets matching User.AccountId/ContactId to record lookups.',
        diff: 'intermediate',
        type: 'scenario',
      },
      {
        q: 'In MuleSoft API-led connectivity, which API layer exposes core Salesforce or SAP data without channel-specific UI formatting?',
        a: 'System APIs',
        d1: 'Experience APIs',
        d2: 'Process APIs',
        d3: 'Gateway Proxies',
        exp: 'System APIs wrap underlying systems of record (Salesforce, SAP, DBs); Process APIs orchestrate logic; Experience APIs tailor payloads per client.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
    ],
  },
  prompt_builder: {
    concepts: [
      {
        q: 'Which Prompt Template Type is designed to auto-populate a specific Salesforce field on a Lightning Record Page when a user clicks the Einstein sparkle button?',
        a: 'Field Generation Prompt Template',
        d1: 'Sales Email Prompt Template',
        d2: 'Record Summary Prompt Template',
        d3: 'Service Reply Prompt Template',
        exp: 'Field Generation templates map directly to Dynamic Forms fields on Lightning Record Pages to populate field values on demand.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'Which Einstein Trust Layer safeguard replaces sensitive customer names, emails, and SSNs with placeholders before prompts reach external LLMs, then restores them in the response?',
        a: 'Data Masking & Demasking',
        d1: 'Chain-of-Thought Prompting',
        d2: 'Prompt Template Versioning',
        d3: 'Record-Triggered Fault Routing',
        exp: 'Data Masking protects PII/PCI tokens before leaving the Salesforce Trust boundary and demasks placeholders transparently for authorized users.',
        diff: 'beginner',
        type: 'multiple-choice',
      },
      {
        q: 'What does Prompt Builder’s "Resolved Prompt" preview panel display?',
        a: 'The exact final prompt text sent to the LLM after all CRM merge fields, Flows, Apex, and Data 360 retrievers have populated real data.',
        d1: 'The Apex test code coverage percentage for the org.',
        d2: 'Only the raw unprocessed template instructions without CRM values.',
        d3: 'The production billing invoice for Data 360 credits.',
        exp: 'Inspecting the Resolved Prompt lets builders verify grounding resolution and spot missing fields or FLS gaps before testing responses.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'Which Apex ConnectApi class and method executes an active Salesforce Prompt Template programmatically?',
        a: '`ConnectApi.EinsteinLLM.generateMessagesForPromptTemplate`',
        d1: '`Database.executePromptTemplate`',
        d2: '`System.LLM.callPrompt`',
        d3: '`EventBus.publishPrompt`',
        exp: '`ConnectApi.EinsteinLLM.generateMessagesForPromptTemplate(templateApiName, input)` invokes Prompt Builder templates directly inside Apex through the Trust Layer.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
      {
        q: 'How must an `@InvocableMethod` Apex class be configured so Prompt Builder’s Resource Picker recognizes it as a Grounding Resource?',
        a: 'Use `@InvocableMethod(CapabilityType=\'PromptTemplateType://...\')` matching the target Prompt Template type and return `List<Response>` with a `Prompt` string.',
        d1: 'Mark the class `@RestResource` and omit return values.',
        d2: 'Implement `Database.Batchable<SObject>` only.',
        d3: 'Declare the method `private void` without annotations.',
        exp: 'Setting `CapabilityType` binds the Invocable Apex method to the Prompt Template type so it appears in the Resource Picker.',
        diff: 'advanced',
        type: 'coding',
      },
      {
        q: 'What are the three core building blocks inside Agentforce that allow an autonomous Agent to understand requests and execute Prompt Templates?',
        a: 'Topics, Instructions, and Agent Actions (backed by Flows, Apex, or Prompt Templates)',
        d1: 'Page Layouts, Validation Rules, and Outbound Change Sets',
        d2: 'Workflow Rules, Visualforce Tabs, and SOAP Enterprise WSDLs',
        d3: 'Sharing Sets, Sandbox Templates, and Data Import Wizard',
        exp: 'Topics group a domain scope with natural-language Instructions and bind Agent Actions (including Prompt Templates) orchestrated by the Atlas Reasoning Engine.',
        diff: 'intermediate',
        type: 'multiple-choice',
      },
    ],
  },
};

function buildModuleQuestions(mod: CurriculumModule): Question[] {
  const results: Question[] = [];
  const usedPrompts = new Set<string>();

  const pushQuestion = (q: Omit<Question, 'id' | 'moduleId' | 'track'>, suffix: string) => {
    const cleanPrompt = q.prompt.trim();
    if (usedPrompts.has(cleanPrompt)) return;
    usedPrompts.add(cleanPrompt);
    const id = `${mod.id}_q_${suffix}`;
    if (q.options.length > 2) {
      const shuffled = shuffleWithCorrect(q.options, q.correctIndices, id);
      results.push({
        id,
        moduleId: mod.id,
        track: mod.trackTitle,
        ...q,
        options: shuffled.options,
        correctIndices: shuffled.correctIndices,
      });
    } else {
      results.push({
        id,
        moduleId: mod.id,
        track: mod.trackTitle,
        ...q,
      });
    }
  };

  // 1. Add module-specific curated questions first
  CURATED_QUESTIONS.filter((c) => c.moduleId === mod.id).forEach((c, idx) => {
    pushQuestion(
      {
        questionType: c.questionType,
        difficulty: c.difficulty,
        topic: c.topic,
        prompt: c.prompt,
        codeSnippet: c.codeSnippet,
        options: c.options,
        correctIndices: c.correctIndices,
        explanation: c.explanation,
      },
      `cur_${idx}`
    );
  });

  // 2. Add module's own authentic concepts, mistakes, scenarios, syntax & interview Qs
  const allNotes = mod.topicNotes.flatMap((n) => n.points);
  const peerModules = ALL_MODULES.filter((m) => m.trackId === mod.trackId && m.id !== mod.id);
  const peerMistakes = peerModules.flatMap((p) => p.commonMistakes);
  const peerNotes = peerModules.flatMap((p) => p.topicNotes.flatMap((n) => n.points));

  // Derive concept questions from module notes (Beginner & Intermediate)
  allNotes.forEach((note, idx) => {
    const d1 = peerNotes[(idx * 3 + 1) % peerNotes.length] || 'It bypasses all Salesforce sharing rules and governor limits automatically.';
    const d2 = peerNotes[(idx * 3 + 2) % peerNotes.length] || 'It only executes in Salesforce Classic and cannot run in Lightning Experience.';
    const d3 = peerMistakes[idx % peerMistakes.length] || 'It requires creating a Managed Package before configuration in Sandbox.';
    pushQuestion(
      {
        questionType: idx % 2 === 0 ? 'multiple-choice' : 'scenario',
        difficulty: idx < 2 ? 'beginner' : 'intermediate',
        topic: mod.title,
        prompt: `Regarding "${mod.title}", which statement accurately reflects Salesforce platform behavior?`,
        options: [note, d1, d2, d3],
        correctIndices: [0],
        explanation: `Verified platform rule for ${mod.title}: ${note}`,
      },
      `note_${idx}`
    );
  });

  // Derive True/False questions from verified rules and common mistakes
  allNotes.forEach((note, idx) => {
    pushQuestion(
      {
        questionType: 'true-false',
        difficulty: 'beginner',
        topic: mod.title,
        prompt: `True or False (${mod.title}): ${note}`,
        options: ['True', 'False'],
        correctIndices: [0],
        explanation: `True. ${note}`,
      },
      `tf_t_${idx}`
    );
  });

  mod.commonMistakes.forEach((mistake, idx) => {
    pushQuestion(
      {
        questionType: 'true-false',
        difficulty: 'intermediate',
        topic: `${mod.title} Pitfalls`,
        prompt: `True or False: In ${mod.title}, it is recommended best practice to follow this pattern: "${mistake}"`,
        options: ['True', 'False'],
        correctIndices: [1],
        explanation: `False! That is a common anti-pattern in ${mod.title}: ${mistake}`,
      },
      `tf_f_${idx}`
    );

    pushQuestion(
      {
        questionType: 'debugging',
        difficulty: 'advanced',
        topic: `${mod.title} Troubleshooting`,
        prompt: `During a ${mod.title} review at ${mod.realWorldScenario.company}, which issue represents a critical anti-pattern the architect must flag?`,
        options: [
          mistake,
          allNotes[0] || `Following least-privilege design in ${mod.title}.`,
          mod.objectives[0],
          mod.practicalDemo[0] || `Validating configuration in Sandbox before Production.`,
        ],
        correctIndices: [0],
        explanation: `Correctly identified pitfall: ${mistake}`,
      },
      `dbg_${idx}`
    );
  });

  // Scenario & Interview Questions directly from the module
  pushQuestion(
    {
      questionType: 'scenario',
      difficulty: 'intermediate',
      topic: mod.realWorldScenario.company,
      prompt: `Enterprise Case (${mod.realWorldScenario.company}): ${mod.realWorldScenario.challenge} Which ${mod.title} solution solves this cleanly?`,
      options: [
        mod.realWorldScenario.solution,
        'Disable all security controls and run every operation as System Administrator.',
        mod.commonMistakes[0] || 'Hardcode record IDs directly in Production formulas and triggers.',
        'Export all records to spreadsheets weekly and re-upload manually.',
      ],
      correctIndices: [0],
      explanation: `Solution outcome: ${mod.realWorldScenario.outcome}`,
    },
    'scen_main'
  );

  mod.interviewQuestions.forEach((iq, idx) => {
    const otherAnswers = mod.interviewQuestions.filter((_, j) => j !== idx).map((o) => o.answer);
    pushQuestion(
      {
        questionType: 'interview',
        difficulty: iq.level === 'Junior' ? 'beginner' : iq.level === 'Mid' ? 'intermediate' : 'advanced',
        topic: `${mod.title} Interview`,
        prompt: `[Interview Q] ${iq.question}`,
        options: [
          iq.answer,
          otherAnswers[0] || 'Salesforce prohibits this feature in Developer and Enterprise editions.',
          otherAnswers[1] || 'It must always be implemented via external middleware instead of native tools.',
          mod.commonMistakes[0] || 'Only available when Legacy Classic mode is enabled.',
        ],
        correctIndices: [0],
        explanation: `Interview Answer (${iq.level}): ${iq.answer}`,
      },
      `iq_${idx}`
    );
  });

  // Syntax / Code example question
  if (mod.syntaxExamples[0]) {
    const syn = mod.syntaxExamples[0];
    pushQuestion(
      {
        questionType: 'output',
        difficulty: 'intermediate',
        topic: syn.title,
        prompt: `Analyze this ${mod.title} configuration/code (${syn.title}). What is its primary purpose?`,
        codeSnippet: syn.code,
        options: [
          syn.explanation,
          'It intentionally bypasses Salesforce governor limits using unindexed queries.',
          'It hard-deletes all matching parent records without moving them to the Recycle Bin.',
          'It disables Lightning Web Security across all namespaces.',
        ],
        correctIndices: [0],
        explanation: syn.explanation,
      },
      'syn_0'
    );
  }

  // Track-level verified facts
  const trackFacts = TRACK_VERIFIED_FACTS[mod.trackId]?.concepts || [];
  trackFacts.forEach((f, idx) => {
    pushQuestion(
      {
        questionType: f.type,
        difficulty: f.diff,
        topic: `${mod.trackTitle} Essentials`,
        prompt: f.q,
        options: [f.a, f.d1, f.d2, f.d3],
        correctIndices: [0],
        explanation: f.exp,
      },
      `trk_${idx}`
    );
  });

  // 3. Fill remaining slots up to EXACTLY 100 (30 Beginner, 40 Intermediate, 30 Advanced)
  // using structured, non-duplicate Salesforce domain verification matrices anchored to this module & track.
  const targetCounts: Record<QuestionDifficulty, number> = {
    beginner: 30,
    intermediate: 40,
    advanced: 30,
  };

  const countByDiff = (d: QuestionDifficulty) => results.filter((r) => r.difficulty === d).length;

  // Domain verification pool of distinct Salesforce architectural questions with unique lenses
  const domainLenses: {
    diff: QuestionDifficulty;
    type: QuestionType;
    build: (variantIdx: number) => Omit<Question, 'id' | 'moduleId' | 'track'>;
  }[] = [
    // Beginner lenses
    {
      diff: 'beginner',
      type: 'multiple-choice',
      build: (v) => {
        const step = mod.practicalDemo[v % mod.practicalDemo.length] || mod.objectives[0];
        const wrong1 = `Skip sandbox validation and apply "${mod.title}" directly in Production during peak hours.`;
        const wrong2 = `Grant Modify All Data to every standard user before enabling "${mod.title}".`;
        const wrong3 = `Remove all test coverage checks before deploying "${mod.title}".`;
        return {
          questionType: 'multiple-choice',
          difficulty: 'beginner',
          topic: `${mod.title} Setup`,
          prompt: `Step ${v + 1} Practice Check for ${mod.title}: Which action belongs to a valid implementation workflow?`,
          options: [step, wrong1, wrong2, wrong3],
          correctIndices: [0],
          explanation: `Recommended walkthrough step for ${mod.title}: ${step}`,
        };
      },
    },
    {
      diff: 'beginner',
      type: 'multiple-select',
      build: (v) => {
        const noteA = allNotes[v % allNotes.length] || mod.objectives[0];
        const noteB = allNotes[(v + 1) % allNotes.length] || mod.objectives[1] || `Enforce least-privilege governance in ${mod.title}.`;
        const badA = `${mod.title} disables Setup Audit Trail logging across the org.`;
        const badB = `${mod.title} allows bypassing Multi-Tenant OrgId isolation.`;
        return {
          questionType: 'multiple-select',
          difficulty: 'beginner',
          topic: `${mod.title} Fundamentals`,
          prompt: `Which two statements are accurate regarding ${mod.title} (Check #${v + 1})? (Select 2)`,
          options: [noteA, noteB, badA, badB],
          correctIndices: [0, 1],
          explanation: `Both statements hold true for ${mod.title}: (1) ${noteA} (2) ${noteB}`,
        };
      },
    },
    {
      diff: 'beginner',
      type: 'true-false',
      build: (v) => {
        const obj = mod.objectives[v % mod.objectives.length];
        return {
          questionType: 'true-false',
          difficulty: 'beginner',
          topic: `${mod.title} Objectives`,
          prompt: `True or False: Mastering ${mod.title} helps teams achieve: "${obj}"`,
          options: ['True', 'False'],
          correctIndices: [0],
          explanation: `True — that is a core architectural capability of ${mod.title}.`,
        };
      },
    },
    // Intermediate lenses
    {
      diff: 'intermediate',
      type: 'scenario',
      build: (v) => {
        const rule = allNotes[v % allNotes.length] || mod.realWorldScenario.solution;
        const contextFocus = ['Sandbox QA', 'UAT Sign-off', 'Production Monitoring', 'Team Onboarding', 'Security Audit', 'Release Readiness', 'Data Hygiene', 'Performance Tuning'][v % 8];
        return {
          questionType: 'scenario',
          difficulty: 'intermediate',
          topic: `${mod.title} - ${contextFocus}`,
          prompt: `[${contextFocus}] Your team at ${mod.realWorldScenario.company} is auditing ${mod.title}. Which configuration choice aligns with Salesforce best practice?`,
          options: [
            rule,
            mod.commonMistakes[v % mod.commonMistakes.length] || 'Bypass validation rules for all end users.',
            'Hardcode 15-character sandbox IDs inside production components.',
            'Grant View All Data to standard users to simplify testing.',
          ],
          correctIndices: [0],
          explanation: `Best practice during ${contextFocus} for ${mod.title}: ${rule}`,
        };
      },
    },
    {
      diff: 'intermediate',
      type: 'coding',
      build: (v) => {
        const syn = mod.syntaxExamples[0];
        const focus = ['Syntax Validity', 'Security Enforcement', 'Bulk Safety', 'Maintainability', 'Metadata Naming', 'Error Handling'][v % 6];
        return {
          questionType: 'coding',
          difficulty: 'intermediate',
          topic: `${mod.title} ${focus}`,
          prompt: `Code & Config Review (${focus}) for ${mod.title}: Which statement explains why the pattern in "${syn.title}" is recommended?`,
          codeSnippet: syn.code,
          options: [
            `${syn.explanation} It upholds ${focus.toLowerCase()} standards on the Lightning Platform.`,
            'It executes unlimited unindexed queries outside Salesforce governor limits.',
            'It bypasses all Organization-Wide Defaults and Field-Level Security checks.',
            'It stores uncompressed binary assets directly inside Formula fields.',
          ],
          correctIndices: [0],
          explanation: `${syn.explanation} Focus area: ${focus}.`,
        };
      },
    },
    {
      diff: 'intermediate',
      type: 'multiple-select',
      build: (v) => {
        const d1 = mod.practicalDemo[v % mod.practicalDemo.length] || mod.objectives[0];
        const d2 = mod.assignment.expectedDeliverable;
        return {
          questionType: 'multiple-select',
          difficulty: 'intermediate',
          topic: `${mod.title} Implementation`,
          prompt: `When delivering "${mod.assignment.title}" (Checklist #${v + 1}), which two practices must be verified? (Select 2)`,
          options: [
            d1,
            `Verify deliverable quality: ${d2}`,
            mod.commonMistakes[0] || 'Skip testing in Sandbox.',
            'Ignore Field-Level Security and Profile permissions.',
          ],
          correctIndices: [0, 1],
          explanation: `Both ${d1} and validating ${d2} are essential for a production-grade ${mod.title} rollout.`,
        };
      },
    },
    // Advanced lenses
    {
      diff: 'advanced',
      type: 'debugging',
      build: (v) => {
        const mistake = mod.commonMistakes[v % mod.commonMistakes.length] || 'Deploying unbulkified logic directly to Production.';
        const fix = allNotes[(v + 1) % allNotes.length] || mod.realWorldScenario.solution;
        const env = ['Bulk Data Load (2,000+ rows)', 'Multi-Region Enterprise Org', 'CI/CD Automated Validation', 'High-Concurrency Peak Traffic', 'Strict SOC2 Compliance Review', 'Post-Sandbox Refresh Audit'][v % 6];
        return {
          questionType: 'debugging',
          difficulty: 'advanced',
          topic: `${mod.title} Diagnostics`,
          prompt: `[${env}] Production telemetry reveals a failure in ${mod.title} caused by: "${mistake}". What is the root architectural fix?`,
          options: [
            fix,
            'Increase the user’s profile login hours to 24/7.',
            'Switch all custom objects to Public Read/Write temporarily.',
            'Disable Setup Audit Trail and Apex debug logs.',
          ],
          correctIndices: [0],
          explanation: `Fixing "${mistake}" requires applying: ${fix}`,
        };
      },
    },
    {
      diff: 'advanced',
      type: 'output',
      build: (v) => {
        const iq = mod.interviewQuestions[v % mod.interviewQuestions.length];
        const scenarioTag = ['Architecture Review', 'Edge-Case Evaluation', 'Governor Audit', 'Security Boundary Check', 'Scalability Assessment'][v % 5];
        return {
          questionType: 'output',
          difficulty: 'advanced',
          topic: `${mod.title} ${scenarioTag}`,
          prompt: `[${scenarioTag} #${v + 1}] ${iq.question}`,
          options: [
            iq.answer,
            'Salesforce automatically ignores governor limits and sharing rules in Lightning Experience.',
            'This behavior is identical across Classic Workflow Rules and MuleSoft Experience APIs.',
            'It requires manually restarting the multi-tenant database pod after every save.',
          ],
          correctIndices: [0],
          explanation: `Verified architectural outcome: ${iq.answer}`,
        };
      },
    },
  ];

  // Also cross-pollinate track-specific curated bank items across modules in the same track
  const sameTrackCurated = CURATED_QUESTIONS.filter((c) => {
    const targetMod = ALL_MODULES.find((m) => m.id === c.moduleId);
    return targetMod?.trackId === mod.trackId && c.moduleId !== mod.id;
  });

  sameTrackCurated.forEach((c, idx) => {
    if (countByDiff(c.difficulty) < targetCounts[c.difficulty]) {
      pushQuestion(
        {
          questionType: c.questionType,
          difficulty: c.difficulty,
          topic: `${mod.trackTitle} — ${c.topic}`,
          prompt: `[Cross-Topic: ${c.topic}] ${c.prompt}`,
          codeSnippet: c.codeSnippet,
          options: c.options,
          correctIndices: c.correctIndices,
          explanation: c.explanation,
        },
        `xtrk_${idx}`
      );
    }
  });

  // Fill each difficulty tier cleanly to exact targets: 30 Beginner, 40 Intermediate, 30 Advanced
  (['beginner', 'intermediate', 'advanced'] as QuestionDifficulty[]).forEach((diff) => {
    const matchingLenses = domainLenses.filter((l) => l.diff === diff);
    let step = 0;
    while (countByDiff(diff) < targetCounts[diff] && step < 200) {
      const lens = matchingLenses[step % matchingLenses.length];
      const variantIdx = Math.floor(step / matchingLenses.length);
      const q = lens.build(variantIdx);
      pushQuestion(q, `${diff}_${step}`);
      step++;
    }
  });

  return results.slice(0, 100);
}

const QUESTION_CACHE = new Map<string, Question[]>();

export function getQuestionsForModule(moduleId: string): Question[] {
  if (QUESTION_CACHE.has(moduleId)) {
    return QUESTION_CACHE.get(moduleId)!;
  }
  const mod = ALL_MODULES.find((m) => m.id === moduleId);
  if (!mod) return [];
  const generated = buildModuleQuestions(mod);
  QUESTION_CACHE.set(moduleId, generated);
  return generated;
}

export function getTotalAcademyQuestionCount(): number {
  return ALL_MODULES.length * 100;
}

export function getQuestionsByDifficulty(
  moduleId: string,
  difficulty: QuestionDifficulty | 'all'
): Question[] {
  const all = getQuestionsForModule(moduleId);
  if (difficulty === 'all') return all;
  return all.filter((q) => q.difficulty === difficulty);
}

export function getCertificationMockQuestions(relatedModuleIds: string[], count = 30): Question[] {
  const pool: Question[] = [];
  relatedModuleIds.forEach((mid) => {
    const modQs = getQuestionsForModule(mid);
    // Pick a balanced mix from each related module
    pool.push(...modQs.filter((q) => q.difficulty === 'intermediate').slice(0, 4));
    pool.push(...modQs.filter((q) => q.difficulty === 'advanced').slice(0, 3));
    pool.push(...modQs.filter((q) => q.difficulty === 'beginner').slice(0, 2));
  });
  return pool.slice(0, count);
}

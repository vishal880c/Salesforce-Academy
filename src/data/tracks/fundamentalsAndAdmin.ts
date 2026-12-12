import { CurriculumModule, SyntaxExample } from '../../types/academy';

interface TopicGroup {
  heading: string;
  items: { topic: string; detail: string }[];
}

interface ModuleSeed {
  id: string;
  trackId: 'fundamentals' | 'administrator';
  trackTitle: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  topicGroups: TopicGroup[];
  keyRules: string[];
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

function hydrateModule(s: ModuleSeed): CurriculumModule {
  const flatTopicPoints = s.topicGroups.flatMap((g) =>
    g.items.map((it) => `${it.topic}: ${it.detail}`)
  );

  return {
    id: s.id,
    trackId: s.trackId,
    trackTitle: s.trackTitle,
    order: s.order,
    title: s.title,
    estimatedMinutes: s.estimatedMinutes,
    level: s.level,
    introduction: `${s.summary} Mastering ${s.title} equips you with deep practical clarity to configure, secure, automate, and scale Salesforce orgs following enterprise best practices.`,
    objectives: [
      `Master every foundational and advanced concept within ${s.title}.`,
      `Configure ${s.title} cleanly in Lightning Experience using declarative best practices and platform limits.`,
      `Solve scenario-based certification questions, troubleshoot edge cases, and explain ${s.title} clearly in interviews.`,
    ],
    theory: [
      `${s.summary} On the Salesforce Lightning Platform, ${s.title} operates inside a metadata-driven, multi-tenant runtime where every schema definition, security boundary, and automation rule is stored as metadata rather than rigid hardcoded infrastructure.`,
      `Every sub-topic in this module connects directly to daily admin and architect workflows—from how records are stored, navigated, and validated to how permissions, formulas, automation, and analytics interact in a single transaction.`,
      `Production Governance Rules: ${s.keyRules.join(' ')}`,
    ],
    topicNotes: [
      ...s.topicGroups.map((g) => ({
        heading: g.heading,
        points: g.items.map((it) => `${it.topic}: ${it.detail}`),
      })),
      {
        heading: 'Platform Guardrails & Best Practices',
        points: s.keyRules,
      },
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
      title: `${s.title} Practical Implementation`,
      instructions: s.assignmentTask,
      expectedDeliverable: s.deliverable,
    },
    assessmentTopics: [s.title, ...flatTopicPoints.slice(0, 4).map((p) => p.split(':')[0])],
  };
}

const FUNDAMENTALS_SEEDS: ModuleSeed[] = [
  {
    id: 'fund-crm',
    trackId: 'fundamentals',
    trackTitle: 'LEVEL 1 – Salesforce Fundamentals',
    order: 1,
    title: 'Module 1: Introduction to Salesforce',
    estimatedMinutes: 45,
    level: 'Beginner',
    summary:
      'Understand what Salesforce and CRM are, how cloud multi-tenant architecture works, and how Orgs, Editions, AppExchange, and Trailhead power the ecosystem.',
    topicGroups: [
      {
        heading: 'Core Foundations & Cloud Model',
        items: [
          {
            topic: 'What is Salesforce?',
            detail:
              'Salesforce is the world’s leading cloud-based Customer Relationship Management (CRM) and enterprise low-code/pro-code application platform (Salesforce Platform / Force.com) that unifies sales, customer service, marketing, commerce, analytics, and AI on a single customer data core.',
          },
          {
            topic: 'What is CRM?',
            detail:
              'Customer Relationship Management (CRM) is both a business strategy and software system for storing prospect/customer interactions, managing sales pipelines, automating support tickets, and retaining customers across their entire lifecycle.',
          },
          {
            topic: 'Why Salesforce?',
            detail:
              'Organizations choose Salesforce for zero-hardware cloud deployment, 3 automatic upgrades per year (Spring, Summer, Winter), rapid point-and-click declarative customization (Flows, Objects, Lightning Pages), enterprise security, and an unmatched integration + AI ecosystem.',
          },
          {
            topic: 'Salesforce Architecture',
            detail:
              'Salesforce uses a layered metadata-driven architecture: a shared core database and runtime engine at the base, a Tenant Metadata layer storing each org’s custom objects/Apex/Flows as XML/JSON metadata, and the Lightning UI + REST/SOAP API layer on top.',
          },
          {
            topic: 'Salesforce Cloud Computing',
            detail:
              'Salesforce spans SaaS (Sales Cloud, Service Cloud, Marketing Cloud), PaaS (Salesforce Platform with Apex, LWC, and Flow Builder for building custom apps), and Data/AI clouds (Data Cloud and Agentforce) accessible purely via browser and APIs.',
          },
        ],
      },
      {
        heading: 'Orgs, Multi-Tenancy & Ecosystem',
        items: [
          {
            topic: 'Salesforce Editions',
            detail:
              'Editions determine available features, limits, and licensing tiers: Starter/Pro Suite (small teams), Enterprise Edition (most popular—includes API access, Flow limits, custom objects, and sandboxes), Unlimited/Performance Edition (maximum limits, 24/7 support, extra sandboxes), and Developer Edition (free 5 MB non-production learning org).',
          },
          {
            topic: 'Salesforce Ecosystem',
            detail:
              'The ecosystem connects customers, SI Consulting Partners, ISV App Partners, Administrators, Developers, Architects, Business Analysts, MuleSoft/Tableau/Slack integrations, and global user groups.',
          },
          {
            topic: 'Salesforce Org',
            detail:
              'An Org (Organization) is your dedicated, isolated Salesforce environment containing your company’s data, users, licenses, and metadata. Teams use a Production Org for live operations alongside Developer, Developer Pro, Partial Copy, and Full Sandboxes for safe development and testing.',
          },
          {
            topic: 'Multi-Tenant Architecture',
            detail:
              'Thousands of customer orgs share the same underlying servers and database instances while remaining 100% logically isolated by Organization ID (OrgId). Governor Limits (e.g., 100 SOQL queries, 150 DML statements per transaction) guarantee fair resource usage across all tenants.',
          },
          {
            topic: 'Salesforce AppExchange',
            detail:
              'AppExchange is Salesforce’s official enterprise marketplace where admins install pre-built Managed and Unmanaged Packages (apps, Lightning components, Flow templates, and connectors such as DocuSign or Conga) vetted by Salesforce Security Review.',
          },
          {
            topic: 'Trailhead and Trailblazer Community',
            detail:
              'Trailhead is Salesforce’s free gamified learning platform offering hands-on Playgrounds, badges, and Superbadges; the Trailblazer Community connects practitioners globally for Q&A, IdeaExchange voting, and local community groups.',
          },
        ],
      },
    ],
    keyRules: [
      'Never hardcode pod URLs (like na123.salesforce.com); always rely on My Domain URLs.',
      'Build and test changes inside Sandboxes or Developer Orgs before deploying to Production.',
      'Evaluate AppExchange packages first before building complex custom code from scratch.',
    ],
    syntaxTitle: 'Multi-Tenant Metadata & Org Architecture Overview',
    syntaxLang: 'json',
    syntaxCode: `{\n  "orgType": "Enterprise Edition Production + Sandboxes",\n  "isolationKey": "00D5g00000XXXX (OrgId)",\n  "architectureLayers": [\n    "Shared Multi-Tenant Core Engine",\n    "Versioned Tenant Metadata (Objects, Flows, Apex, LWC)",\n    "Governor Limits (100 SOQL / 150 DML / 10s Sync CPU)"\n  ],\n  "releaseCadence": ["Spring", "Summer", "Winter"]\n}`,
    syntaxExplanation: 'Every Salesforce Org isolates data by OrgId while upgrades update the core engine without breaking custom metadata.',
    company: 'Apex MedSupply Pvt Ltd',
    scenarioProblem: 'A growing healthcare distributor ran sales in Excel and support in shared email inboxes, struggling with fragmented customer history and expensive on-premise server maintenance.',
    scenarioSolution: 'Adopted Salesforce Enterprise Edition, provisioned Developer & Partial Copy Sandboxes, installed an AppExchange e-signature package, and trained staff via custom Trailhead mixes.',
    scenarioOutcome: 'Unified sales and support in 6 weeks with zero on-prem server costs and 99.9% uptime across seasonal upgrades.',
    demoSteps: [
      'Log into your Developer Org and open Setup -> Company Information to inspect Edition, OrgId, and Data/File Storage.',
      'Visit trust.salesforce.com to view real-time pod status and upcoming Spring/Summer/Winter release dates.',
      'Browse AppExchange to compare Free vs Paid managed packages and check security reviews.',
    ],
    mistakes: [
      'Confusing Multi-Tenancy with shared data—other companies can never read your Org records.',
      'Modifying Production configuration directly instead of using a Sandbox.',
    ],
    interviewQ1: [
      'What is Multi-Tenant Architecture in Salesforce?',
      'Multiple customer organizations share physical compute and database infrastructure while maintaining strict logical data isolation via OrgId and metadata partitioning, protected by Governor Limits.',
    ],
    interviewQ2: [
      'How do Salesforce seasonal releases preserve custom apps without breaking them?',
      'Because customizations are stored as versioned metadata compiled against backward-compatible API versions rather than modifying core platform code.',
    ],
    interviewQ3: [
      'When would you choose Partial Copy Sandbox vs Full Sandbox vs Developer Pro?',
      'Developer Pro (1 GB) is for integration QA without prod data; Partial Copy (5 GB, 5-day refresh) uses a Sandbox Template for UAT; Full Sandbox (29-day refresh) mirrors complete production data for performance/load testing.',
    ],
    assignmentTask: 'Compare Salesforce Starter, Enterprise, and Unlimited Editions and document a Sandbox ALM pipeline (Dev -> QA -> UAT -> Production).',
    deliverable: 'Edition Comparison Table & Sandbox Release Strategy Brief.',
  },
  {
    id: 'fund-navigation',
    trackId: 'fundamentals',
    trackTitle: 'LEVEL 1 – Salesforce Fundamentals',
    order: 2,
    title: 'Module 2: Salesforce Navigation',
    estimatedMinutes: 35,
    level: 'Beginner',
    summary:
      'Navigate Salesforce Lightning Experience confidently across Login/My Domain, App Launcher, Setup Menu, Object Manager, Record Pages, List Views, and Global Search.',
    topicGroups: [
      {
        heading: 'Access, Apps & Workspace Layout',
        items: [
          {
            topic: 'Salesforce Login',
            detail:
              'Users sign in via login.salesforce.com (Production/Developer), test.salesforce.com (Sandboxes), or their branded My Domain URL (company.my.salesforce.com) protected by MFA and SSO.',
          },
          {
            topic: 'Setup Menu',
            detail:
              'Accessed from the top-right Gear icon -> Setup. The Setup Menu is the administrator’s control center with Quick Find search, Setup Home, Administration (Users, Data, Email), Platform Tools (Objects, Automation, Code), and Settings (Security, Company Info).',
          },
          {
            topic: 'App Launcher',
            detail:
              'The 9-dot Waffle icon on the top-left opens the App Launcher, letting users switch between Lightning Apps (Sales, Service, Marketing, Custom Apps) or search directly for any Object tab or utility item.',
          },
          {
            topic: 'Home Page',
            detail:
              'The landing workspace of a Lightning App showing personalized KPIs, Quarterly Performance charts, Assistant alerts, Today’s Tasks/Events, Recent Records, and custom dashboards tailored by profile.',
          },
          {
            topic: 'Navigation Bar',
            detail:
              'The horizontal bar at the top of each Lightning App displaying pinned Object Tabs (Accounts, Contacts, Opportunities), recent record dropdown arrows, and an optional Pencil icon for user-level tab reordering.',
          },
        ],
      },
      {
        heading: 'Object Manager, Records & Search',
        items: [
          {
            topic: 'Object Manager',
            detail:
              'Located right next to Setup Home inside Setup, Object Manager is the unified hub to inspect and configure every Standard and Custom Object—including Fields & Relationships, Page Layouts, Lightning Record Pages, Compact Layouts, Validation Rules, and Triggers.',
          },
          {
            topic: 'Record Pages',
            detail:
              'Detail view for an individual record featuring the Highlights Panel at the top, Sales/Case Path stage progress bar, Record Details tab, Related Lists, Activity Timeline, and Chatter collaboration.',
          },
          {
            topic: 'List Views',
            detail:
              'Filterable, sortable tabular views on any Object Tab (e.g., "My Open Opportunities", "High Priority Cases"). Users can pin their favorite List View, apply inline editing (when single Record Type filter applies), split view, or Kanban view.',
          },
          {
            topic: 'Search Functionality',
            detail:
              'Global Search in the top header indexes searchable fields across objects using smart spell correction, nicknames, recent item suggestions, and Top Results filtering—plus object-level List View Search.',
          },
          {
            topic: 'Salesforce Lightning Experience',
            detail:
              'Salesforce’s modern component-driven UI built on Lightning Web Components, offering responsive grids, Workspace Console tabs, Path guidance, Kanban boards, Dynamic Forms, and performance enhancements over legacy Salesforce Classic.',
          },
        ],
      },
    ],
    keyRules: [
      'Use Quick Find inside Setup and Object Manager to jump directly to settings without hunting through menus.',
      'Inline editing in a List View only works when no mixed Record Types block field editing (filter by a single Record Type when needed).',
    ],
    syntaxTitle: 'Lightning Navigation & URL Routing Pattern',
    syntaxLang: 'json',
    syntaxCode: `{\n  "myDomainLogin": "https://acme-academy.my.salesforce.com",\n  "setupObjectManager": "/lightning/setup/ObjectManager/Account/FieldsAndRelationships/view",\n  "listViewKanban": "Object Tab -> List View Controls -> Display As -> Kanban",\n  "globalSearchTips": ["Use * wildcard (Glob*)", "Use AND / OR operators", "Filter by Object on left rail"]\n}`,
    syntaxExplanation: 'Knowing Lightning URL paths, Kanban List Views, and Global Search operators accelerates daily admin productivity.',
    company: 'VeloLogistics',
    scenarioProblem: 'New sales reps wasted 15 minutes every morning clicking into individual Opportunities to update Close Dates and complained they could not find the Service app.',
    scenarioSolution: 'Trained reps on App Launcher switching, created pinned Kanban List Views grouped by Stage, and enabled inline list editing.',
    scenarioOutcome: 'Daily pipeline updates dropped from 15 minutes to under 2 minutes per rep.',
    demoSteps: [
      'Click the 9-dot App Launcher and switch from Sales to Service.',
      'Open Opportunities -> Create a custom List View filtered by Stage != Closed Won -> Switch Display As to Kanban.',
      'Open Gear Icon -> Setup -> Object Manager -> Account and inspect Page Layouts and Compact Layouts.',
    ],
    mistakes: [
      'Trying to edit records inline in a List View without filtering to a single Record Type when the object has multiple Record Types.',
      'Clicking Setup -> Service Setup vs Setup when searching for Developer tools.',
    ],
    interviewQ1: [
      'What is the difference between App Launcher and Navigation Bar?',
      'The App Launcher switches between entire Lightning Apps (or opens any object directly), whereas the Navigation Bar displays the specific tabs configured inside the currently active app.',
    ],
    interviewQ2: [
      'Why might inline editing be disabled on a Lightning List View?',
      'Either the object uses multiple Record Types and the List View lacks a single RecordType filter, the column is a non-editable field (like Formula/System), or the user lacks Edit FLS.',
    ],
    interviewQ3: [
      'How do you control which fields display when a user hovers over or opens a Record in Lightning?',
      'Configure the Compact Layout for the top Highlights Panel and hover lookup cards, and configure Page Layouts or Dynamic Forms for the main Record Detail section.',
    ],
    assignmentTask: 'Create 3 tailored List Views on Opportunity (Closing This Month, High-Value > $100k, and Kanban by Stage) and document how Global Search differs from List View Search.',
    deliverable: 'Navigation & List View Configuration Checklist.',
  },
  {
    id: 'fund-objects-fields',
    trackId: 'fundamentals',
    trackTitle: 'LEVEL 1 – Salesforce Fundamentals',
    order: 3,
    title: 'Module 3: Salesforce Data Model',
    estimatedMinutes: 50,
    level: 'Beginner',
    summary:
      'Design clean relational schemas using Standard and Custom Objects, Field Types, Formulas, Roll-Up Summaries, Picklists, Auto Numbers, Record Types, Page Layouts, and Compact Layouts.',
    topicGroups: [
      {
        heading: 'Objects, Fields & Core Types',
        items: [
          {
            topic: 'What is an Object?',
            detail:
              'An Object is a database table inside Salesforce that stores structured records for a specific business entity (such as Customer Accounts or Training Courses), complete with built-in security, UI layouts, and API endpoints.',
          },
          {
            topic: 'Standard Objects',
            detail:
              'Pre-built core CRM tables delivered by Salesforce out of the box—including Account, Contact, Lead, Opportunity, Case, Campaign, Product2, Pricebook2, Quote, Order, Task, Event, and User.',
          },
          {
            topic: 'Custom Objects',
            detail:
              'Tables you create to store organization-specific business data (API names automatically end in `__c`, such as `Course__c` or `Invoice__c`), supporting custom tabs, reporting, activity tracking, and field history.',
          },
          {
            topic: 'Fields and Records',
            detail:
              'Fields are columns defining attributes on an Object; Records are individual rows of data stored in that Object, each uniquely identified by an immutable 15-character (UI) / 18-character (API) Record Id.',
          },
          {
            topic: 'Standard Fields',
            detail:
              'Built-in fields created automatically on every object—including `Id`, `Name` (Record Name), `OwnerId`, `CreatedById`, `CreatedDate`, `LastModifiedById`, `LastModifiedDate`, and `SystemModstamp`.',
          },
          {
            topic: 'Custom Fields',
            detail:
              'Admin-defined fields added to Standard or Custom Objects (API names end in `__c`), configurable with Help Text, Default Values, Requiredness, Unique constraints, and External IDs.',
          },
          {
            topic: 'Field Types',
            detail:
              'Salesforce provides strongly typed fields including Text, Text Area (Long/Rich), Number, Currency, Percent, Date, Date/Time, Checkbox, Email, Phone, URL, Geolocation, Encrypted Text, Formula, Roll-Up Summary, Picklist, Auto Number, and Relationship fields.',
          },
        ],
      },
      {
        heading: 'Calculated Fields, Picklists & UI Layouts',
        items: [
          {
            topic: 'Formula Fields',
            detail:
              'Read-only fields whose values are dynamically calculated at query/view time from expressions, functions (`IF`, `CASE`, `TODAY`), and cross-object merge fields without consuming database storage.',
          },
          {
            topic: 'Roll-Up Summary Fields',
            detail:
              'Read-only aggregate fields (`COUNT`, `SUM`, `MIN`, `MAX`) defined on the Master (parent) object of a Master-Detail relationship (or certain standard relationships like Account->Opportunity) to summarize child records with optional filter criteria.',
          },
          {
            topic: 'Picklist and Multi-Select Picklist',
            detail:
              'Picklists enforce single standardized dropdown values (great for reporting, formulas, and Global Value Sets); Multi-Select Picklists allow multiple selections stored semicolon-separated (`A;B`)—use sparingly as they restrict formula functions and grouping.',
          },
          {
            topic: 'Auto Number',
            detail:
              'A system-generated read-only sequential identifier (e.g., `INV-{0000}`) that guarantees unique human-readable record numbers as new records are inserted.',
          },
          {
            topic: 'Record Types',
            detail:
              'Allow one Object to serve distinct business processes (e.g., B2B vs B2C Opportunities, or Hardware vs Software Cases) by assigning different Picklist values, Page Layouts, and Sales/Support Processes per Profile.',
          },
          {
            topic: 'Page Layouts',
            detail:
              'Control the classic/default arrangement of sections, fields (Required / Read-Only), buttons, related lists, and blank spaces on a Record Page assigned by Profile + Record Type.',
          },
          {
            topic: 'Compact Layouts',
            detail:
              'Display up to the first 4–10 key summary fields inside the Lightning Record Highlights Panel, mobile cards, and Lookup hover previews.',
          },
        ],
      },
    ],
    keyRules: [
      'Prefer single Picklists or child Junction Records over Multi-Select Picklists when strict reporting or automation is required.',
      'Mark external integration keys as External ID + Unique so Data Loader and REST Upserts match records cleanly without duplicates.',
    ],
    syntaxTitle: 'Custom Object & Field Schema Blueprint',
    syntaxLang: 'json',
    syntaxCode: `{\n  "object": "Enrollment__c",\n  "recordName": { "type": "Auto Number", "format": "ENR-{00000}" },\n  "customFields": [\n    { "api": "Student_Email__c", "type": "Email", "unique": true, "externalId": true },\n    { "api": "Track__c", "type": "Picklist", "values": ["Admin", "Developer", "LWC", "Architect"] },\n    { "api": "Final_Fee__c", "type": "Formula(Currency)", "formula": "Base_Fee__c * (1 - Discount__c)" }\n  ],\n  "compactLayout": ["Name", "Track__c", "Final_Fee__c", "Status__c"]\n}`,
    syntaxExplanation: 'Clean schemas combine Auto Numbers for readable IDs, External IDs for integration, Formulas for derived math, and Compact Layouts for fast scanning.',
    company: 'EduSpark Academy',
    scenarioProblem: 'Advisors entered course tracks inconsistently in free text ("SF Admin", "admin", "ADM201"), breaking enrollment revenue reports and highlights visibility.',
    scenarioSolution: 'Replaced free text with a Global Picklist Value Set, added B2B vs Retail Record Types with separate Page Layouts, an Auto Number ID, and a 5-field Compact Layout.',
    scenarioOutcome: 'Achieved 100% clean enrollment reporting and cut advisor data-entry errors by 82%.',
    demoSteps: [
      'Open Setup -> Object Manager -> Create -> Custom Object (`Course_Batch__c`) with Auto Number `BATCH-{0000}`.',
      'Create a Picklist field backed by a Global Value Set, a Formula field, and a Compact Layout.',
      'Create 2 Record Types and assign distinct Page Layouts via Page Layout Assignment.',
    ],
    mistakes: [
      'Using Multi-Select Picklists when a related child object or checkboxes would report much more cleanly.',
      'Editing Field-Level Security only on Page Layout (remember Page Layout Required/Read-Only applies only in UI, not API/Flows).',
    ],
    interviewQ1: [
      'What is the difference between a Custom Object and a Standard Object?',
      'Standard Objects (Account, Contact, Opportunity, Case) come built into Salesforce with fixed core API names; Custom Objects (`__c`) are created by Admins/Devs for custom business processes.',
    ],
    interviewQ2: [
      'When can you create a Roll-Up Summary field on an object?',
      'Only on the Master (parent) object of a Master-Detail relationship (plus standard exceptions like Account->Opportunity and Opportunity->OpportunityLineItem), up to 25 roll-up summaries per object (40 max with limit increase).',
    ],
    interviewQ3: [
      'How do Record Types, Picklists, and Page Layouts work together?',
      'A Record Type controls WHICH picklist values are available and WHICH Page Layout renders for a given Profile, enabling distinct business workflows on a single Object.',
    ],
    assignmentTask: 'Design a complete Data Model for a Training Academy (`Course__c`, `Batch__c`, `Enrollment__c`) listing Standard vs Custom fields, Auto Number, Picklist, Formula, Roll-Up Summary, Record Types, and Compact Layout.',
    deliverable: 'Academy Data Model & Layout Specification.',
  },
  {
    id: 'fund-relationships',
    trackId: 'fundamentals',
    trackTitle: 'LEVEL 1 – Salesforce Fundamentals',
    order: 4,
    title: 'Module 4: Relationships',
    estimatedMinutes: 40,
    level: 'Beginner',
    summary:
      'Model complex entity associations accurately using Lookup, Master-Detail, Many-to-Many Junction Objects, Self Relationships, External Lookups, and Relationship Fields.',
    topicGroups: [
      {
        heading: 'Core Relationship Types',
        items: [
          {
            topic: 'Lookup Relationship',
            detail:
              'Loosely couples two objects where the child record maintains its own Owner and Sharing (OWD) settings, the parent field is optional by default, deleting the parent clears or blocks deletion without cascade-deleting children, and Roll-Up Summaries are not supported natively.',
          },
          {
            topic: 'Master-Detail Relationship',
            detail:
              'Tightly couples a Detail (child) object to a Master (parent) object: the child inherits the Master’s Owner and Sharing settings, the Master field is required, deleting the Master cascade-deletes all Detail records, and Roll-Up Summary fields are enabled on the Master (max 2 Master-Detail fields per child object).',
          },
          {
            topic: 'Many-to-Many Relationship',
            detail:
              'Connects records where many Parent A records link to many Parent B records (for example, many Students enrolling in many Courses, or many Opportunities using many Campaigns) without duplicating parent records.',
          },
          {
            topic: 'Junction Objects',
            detail:
              'The custom bridge object implementing a Many-to-Many relationship by holding TWO Master-Detail relationships pointing to the two parent objects. The first Master-Detail created becomes the Primary Master (controlling child Ownership, Look & Feel, and Division).',
          },
        ],
      },
      {
        heading: 'Specialized Relationships & Naming',
        items: [
          {
            topic: 'Self Relationship',
            detail:
              'A Lookup relationship from an object back to itself (for example, `Account.ParentId` building Corporate Account Hierarchies, or `User.ManagerId` for reporting lines). Master-Detail cannot point to the same object.',
          },
          {
            topic: 'External Lookup',
            detail:
              'Links a Standard, Custom, or External Object to a parent External Object stored outside Salesforce (via Salesforce Connect / OData) matching on `External Id`, as opposed to Indirect Lookup which links an External Object to a Salesforce Standard/Custom object via an External ID field.',
          },
          {
            topic: 'Relationship Fields',
            detail:
              'Foreign-key fields stored on the child object (`AccountId` on Contact, or `Course__c` on `Enrollment__c`). In SOQL/Formulas, traverse upward from child to parent using `__r` on custom relationships (e.g., `Enrollment__r.Course__r.Name`) or dot notation (`Contact.Account.Name`).',
          },
          {
            topic: 'Parent-Child Relationship',
            detail:
              'One-to-many structure where the parent owns a Child Relationship Name (e.g., `Contacts`, `Enrollments__r`) allowing Related Lists on parent pages and nested SOQL subqueries (`SELECT Name, (SELECT LastName FROM Contacts) FROM Account`).',
          },
        ],
      },
    ],
    keyRules: [
      'A Standard Object can NEVER be on the Detail (child) side of a Master-Detail relationship with a Custom Object.',
      'To convert an existing Lookup into Master-Detail, every existing child record must first have a populated parent value.',
      'Watch out for Master-Detail record locking (Data Skew) if >10,000 child records point to a single parent record.',
    ],
    syntaxTitle: 'Junction Object & Relationship Traversal Syntax',
    syntaxLang: 'soql',
    syntaxCode: `-- Child-to-Parent (__r) traversal across a Junction Object (Enrollment__c)\nSELECT Id, Name, Student__r.Full_Name__c, Course__r.Title__c, Status__c\nFROM Enrollment__c\nWHERE Course__r.Active__c = true`,
    syntaxExplanation: 'Custom lookup/master-detail fields use `__c` for the Id value and `__r` to traverse parent fields or child subqueries.',
    company: 'SkillBridge University',
    scenarioProblem: 'Course coordinators could not track which students attended multiple bootcamps without duplicating Student records per course.',
    scenarioSolution: 'Created `Enrollment__c` as a Junction Object with Master-Detail #1 to `Course__c` (Primary) and Master-Detail #2 to `Student__c`, enabling Roll-Up Summaries on both parents.',
    scenarioOutcome: 'Eliminated duplicate Student records and automated live seat counts on every Course.',
    demoSteps: [
      'Create a Custom Object `Enrollment__c`.',
      'Add Master-Detail Relationship 1 -> `Course__c` (Primary Master) and Master-Detail Relationship 2 -> `Student__c`.',
      'Inspect the Child Relationship Name (`Enrollments__r`) and create a COUNT Roll-Up Summary on `Course__c`.',
    ],
    mistakes: [
      'Creating a 3rd Master-Detail relationship on a child object (Salesforce caps Master-Detail at 2 per object).',
      'Forgetting that deleting a Junction record with Cascade Delete removes neither parent—unless a parent itself is deleted.',
    ],
    interviewQ1: [
      'List 4 key differences between Lookup and Master-Detail relationships.',
      'Master-Detail enforces required parent, inherits Owner/OWD sharing, cascade-deletes children, and enables Roll-Up Summaries; Lookup has independent Owner/sharing, optional parent, no cascade delete by default, and no Roll-Up Summaries.',
    ],
    interviewQ2: [
      'How do you model a Many-to-Many relationship in Salesforce?',
      'Create a Custom Junction Object containing two Master-Detail relationship fields—one to each parent object.',
    ],
    interviewQ3: [
      'What happens when you try to convert a Lookup field to Master-Detail on an object with 5,000 existing records?',
      'The conversion fails unless all 5,000 existing child records already have a valid non-null value in that Lookup field.',
    ],
    assignmentTask: 'Architect a Junction Object schema for `Project_Assignment__c` connecting `Employee__c` and `Project__c`, including Primary Master selection and Roll-Up Summary calculations.',
    deliverable: 'ERD Relationship Diagram + Junction Schema Spec.',
  },
  {
    id: 'fund-data-mgmt',
    trackId: 'fundamentals',
    trackTitle: 'LEVEL 1 – Salesforce Fundamentals',
    order: 5,
    title: 'Module 5: Salesforce Data Management',
    estimatedMinutes: 40,
    level: 'Beginner',
    summary:
      'Import, export, back up, validate, and deduplicate Salesforce data safely using Data Import Wizard, Data Loader, CSV mapping, Matching Rules, and Duplicate Rules.',
    topicGroups: [
      {
        heading: 'Import, Export & Backup Tools',
        items: [
          {
            topic: 'Data Import Wizard',
            detail:
              'Built-in browser tool in Setup for loading up to 50,000 records at a time into Standard Objects (Accounts, Contacts, Leads, Solutions, Campaign Members) and all Custom Objects—with built-in deduplication and options to bypass workflows/processes.',
          },
          {
            topic: 'Data Loader',
            detail:
              'Client/CLI tool (and dataloader.io) powered by SOAP/Bulk API for high-volume operations up to 5,000,000 records across ALL objects (including Opportunities, Cases, Products, and hard deletes), supporting batch size tuning and automated command-line scheduling.',
          },
          {
            topic: 'Data Export',
            detail:
              'Manual ("Export Now") or scheduled weekly/monthly ZIP export of CSV files containing all org records via Setup -> Data Export, or targeted filtered extracts via Data Loader Export / Export All (which includes Recycle Bin records).',
          },
          {
            topic: 'Data Backup',
            detail:
              'Enterprise data protection combining scheduled Salesforce Data Export ZIP archives, Sandbox full refreshes, and AppExchange backup tools (OwnBackup, Odaseva) to protect against accidental bulk deletes or bad scripts.',
          },
          {
            topic: 'Import and Export CSV',
            detail:
              'Always prepare UTF-8 encoded CSV files using 18-character Salesforce IDs (`CASESAFEID(Id)`), ISO date formats (`YYYY-MM-DD`), explicit `RecordTypeId` values, and proper field mapping `.sdl` files in Data Loader.',
          },
        ],
      },
      {
        heading: 'Data Quality & Deduplication',
        items: [
          {
            topic: 'Data Deduplication',
            detail:
              'The ongoing discipline of identifying, merging, and preventing duplicate Accounts, Contacts, and Leads using Matching Rules, Duplicate Rules, Duplicate Jobs, and Lightning Potential Duplicates components.',
          },
          {
            topic: 'Duplicate Rules',
            detail:
              'Define the action taken when a Matching Rule detects a duplicate on Create or Edit: Allow (with Alert + Report) or Block, plus whether sharing rules are Bypassed or Enforced when comparing records.',
          },
          {
            topic: 'Matching Rules',
            detail:
              'Specify the exact or fuzzy comparison algorithms (Exact, Fuzzy Company Name, First Name, Email, Phone) and `AND`/`OR` match logic used to score whether two records represent the same real-world entity.',
          },
          {
            topic: 'Data Validation',
            detail:
              'Pre-load spreadsheet cleansing paired with Salesforce Field Requiredness, Unique External IDs, Picklist restriction, and Validation Rules (`REGEX`, `ISBLANK`) ensuring bad CSV data cannot corrupt production.',
          },
        ],
      },
    ],
    keyRules: [
      'Use Data Import Wizard for <=50k Accounts/Contacts/Leads/Custom Objects; use Data Loader whenever loading Opportunities, Cases, >50k rows, or performing Hard Deletes.',
      'Always test Data Loader inserts/updates in a Sandbox with a 5-row sample CSV before touching Production.',
      'Remember Upsert requires an External ID field (or Record Id) to determine whether to Insert or Update.',
    ],
    syntaxTitle: 'Data Loader Field Mapping (.sdl) & CSV Checklist',
    syntaxLang: 'bash',
    syntaxCode: `# Sample Data Loader SDL Mapping (Account Upsert via External_ERP_Id__c)\nERP_ID=External_ERP_Id__c\nCOMPANY_NAME=Name\nINDUSTRY=Industry\nANNUAL_REV=AnnualRevenue\nRECORD_TYPE=RecordTypeId\n\n# Required CSV Formats:\n# Date: YYYY-MM-DD  |  DateTime: YYYY-MM-DDThh:mm:ss.000Z  |  Checkbox: true/false`,
    syntaxExplanation: 'Clean `.sdl` mappings and ISO DateTime formatting prevent the most common Data Loader import errors.',
    company: 'OmniFreight Logistics',
    scenarioProblem: 'A legacy ERP migration uploaded 180,000 Customer Contacts with 14% duplicate emails and broken date strings (`MM/DD/YY`).',
    scenarioSolution: 'Standardized CSVs to UTF-8 + `YYYY-MM-DD`, enabled Standard Contact Matching + Blocking Duplicate Rules, and executed Bulk API Upserts via Data Loader using `ERP_Contact_Id__c`.',
    scenarioOutcome: 'Loaded 180,000 clean records in 28 minutes with zero duplicates and preserved parent Account links.',
    demoSteps: [
      'Inspect Setup -> Duplicate Management -> Matching Rules and Duplicate Rules.',
      'Prepare a 10-row UTF-8 CSV with External IDs and test an Upsert in Data Import Wizard.',
      'Review Setup -> Data Export scheduling options.',
    ],
    mistakes: [
      'Trying to load Opportunities or >50,000 rows using Data Import Wizard (unsupported—use Data Loader).',
      'Loading child Contacts before parent Accounts exist (always load Parents first, export/map 18-char IDs, then load Children).',
    ],
    interviewQ1: [
      'When do you choose Data Loader over Data Import Wizard?',
      'Choose Data Loader when loading more than 50,000 records (up to 5M), loading unsupported standard objects like Opportunity or Case, running scheduled CLI jobs, or performing Delete/Hard Delete/Export All.',
    ],
    interviewQ2: [
      'How do Matching Rules and Duplicate Rules work together?',
      'The Matching Rule defines HOW records are compared (exact/fuzzy field logic), while the Duplicate Rule references a Matching Rule to decide WHAT happens (Alert, Report, or Block) on Create/Edit.',
    ],
    interviewQ3: [
      'How do you perform a zero-duplicate parent-child data migration from an external ERP?',
      'Create an External ID + Unique field on the parent object, Upsert parents first, then Upsert children referencing the parent’s External ID without needing to VLOOKUP Salesforce IDs.',
    ],
    assignmentTask: 'Create a migration runbook for importing 120,000 Accounts and 300,000 Opportunities including tool choice, CSV formatting, Duplicate Rule handling, and backup steps.',
    deliverable: 'Enterprise Data Migration Runbook.',
  },
];

const ADMIN_SEEDS: ModuleSeed[] = [
  {
    id: 'adm-org-setup',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 6,
    title: 'Module 6: Organization Setup',
    estimatedMinutes: 35,
    level: 'Beginner',
    summary:
      'Configure foundational org settings including Company Information, Business Hours, Fiscal Years, Multi-Currency, Time Zones, Languages, Login Hours, Login IP Ranges, and baseline OWD.',
    topicGroups: [
      {
        heading: 'Company Profile, Time & Localization',
        items: [
          {
            topic: 'Company Information',
            detail:
              'Central org dashboard in Setup showing Organization ID, Primary Contact, Default Locale, Corporate Currency, Used/Remaining User & Feature Licenses, API Call usage, and Data/File Storage limits.',
          },
          {
            topic: 'Business Hours',
            detail:
              'Define official operating hours and Holiday schedules per region/team so Service Cloud Escalation Rules and Entitlement Milestones pause SLA countdowns outside working hours.',
          },
          {
            topic: 'Fiscal Year',
            detail:
              'Choose Standard Fiscal Year (Gregorian calendar starting on any month, e.g., Feb 1 for Salesforce) or Custom Fiscal Year (4-4-5 / 13-period accounting—irreversible once enabled) for accurate Forecasting and Reports.',
          },
          {
            topic: 'Currency Management',
            detail:
              'Single-currency orgs use Corporate Currency; enabling Multi-Currency (irreversible) lets reps enter Opportunities in EUR/INR/GBP while converting automatically into Corporate Currency—and Advanced Currency Management adds Dated Exchange Rates for closed deals.',
          },
          {
            topic: 'Time Zones',
            detail:
              'Org Default Time Zone sets the baseline for new users and automated system jobs, while each User record overrides Time Zone and Locale independently so Date/Time values convert automatically.',
          },
          {
            topic: 'Language Settings',
            detail:
              'Supports End-User Languages (fully translated standard UI), Platform-Only Languages, and Translation Workbench—allowing Admins to translate custom field labels, picklist values, and validation errors per user language.',
          },
        ],
      },
      {
        heading: 'Access Boundaries & Baseline Security',
        items: [
          {
            topic: 'Login Hours',
            detail:
              'Configured on a **Profile** to restrict which days and hours users can log in or remain active (when Login Hours expire, active sessions are terminated on the next click—ideal for shift-based call centers).',
          },
          {
            topic: 'Login IP Ranges',
            detail:
              'Defined either Org-wide under Network Access (Trusted IP Ranges: skips email/SMS activation challenge from known office IPs) or on a **Profile** (strict IP whitelist that outright blocks logins from unlisted IP addresses).',
          },
          {
            topic: 'Organization-Wide Defaults basics',
            detail:
              'Part of initial org setup under Sharing Settings—defines the baseline minimum record access (`Private`, `Public Read Only`, `Public Read/Write`, or `Controlled by Parent`) across all objects before roles or sharing rules open access.',
          },
        ],
      },
    ],
    keyRules: [
      'Always test Multi-Currency and Custom Fiscal Years in a Sandbox first—neither feature can be disabled once activated in Production.',
      'Org-wide Trusted IP Ranges skip verification codes; Profile Login IP Ranges enforce hard login blocks.',
    ],
    syntaxTitle: 'Org Setup & Profile IP/Hour Guardrails',
    syntaxLang: 'json',
    syntaxCode: `{\n  "companyInfo": { "fiscalStartMonth": "April", "defaultTimezone": "Asia/Kolkata", "corporateCurrency": "USD" },\n  "multiCurrency": { "datedExchangeRates": true, "reversible": false },\n  "profileRestrictions": {\n    "Support_Agent_Profile": { "loginHours": "Mon-Fri 08:00-18:00", "loginIpRanges": ["203.0.113.0 - 203.0.113.255"] }\n  }\n}`,
    syntaxExplanation: 'Profile-level Login Hours and Login IP Ranges enforce strict shift and VPN boundaries, while Trusted IPs simplify verification.',
    company: 'GlobalFin Advisory',
    scenarioProblem: 'Contractors logged in from home networks at midnight exporting client Opportunities, and Indian/US teams misread pipeline close totals across currencies.',
    scenarioSolution: 'Enabled Multi-Currency with Dated Exchange Rates, configured regional Business Hours, and restricted Contractor Profile Login Hours (9–6) and VPN IP Ranges.',
    scenarioOutcome: 'Eliminated off-hours logins and achieved exact multi-currency quarterly forecasting.',
    demoSteps: [
      'Inspect Setup -> Company Information for licenses, storage, and Currency Settings.',
      'Configure Business Hours and link a Holiday schedule.',
      'Review Security -> Network Access vs Profile -> Login IP Ranges & Login Hours.',
    ],
    mistakes: [
      'Putting strict IP blocking in Network Access Trusted IPs instead of Profile Login IP Ranges (Trusted IPs only bypass MFA/verification, they never block logins).',
      'Enabling Custom Fiscal Years casually without checking forecasting/reporting impacts.',
    ],
    interviewQ1: [
      'What is the difference between Trusted IP Ranges (Network Access) and Profile Login IP Ranges?',
      'Trusted IP Ranges skip identity verification challenges from known IPs while still allowing logins elsewhere; Profile Login IP Ranges strictly block any login attempt outside the listed IP range.',
    ],
    interviewQ2: [
      'What happens when a user is logged in and their Profile Login Hours expire?',
      'They cannot perform new actions—any click triggers an automatic session logout.',
    ],
    interviewQ3: [
      'Why would an org enable Advanced Currency Management?',
      'To track historical Dated Exchange Rates so closed-won Opportunities retain the exchange rate from their Close Date rather than fluctuating when monthly rates update.',
    ],
    assignmentTask: 'Draft an Organization Setup Blueprint for a multi-country company operating in the US, UK, and India covering Fiscal Year, Currencies, Business Hours, and Profile Login security.',
    deliverable: 'Global Org Setup Blueprint.',
  },
  {
    id: 'adm-users',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 7,
    title: 'Module 7: User Management',
    estimatedMinutes: 45,
    level: 'Beginner',
    summary:
      'Provision and govern users with Licenses, Profiles, Permission Sets, Permission Set Groups, Roles, Public Groups, Queues, Login Access Policies, Deactivation, and Freezing.',
    topicGroups: [
      {
        heading: 'Users, Licenses, Profiles & Permission Sets',
        items: [
          {
            topic: 'User Creation',
            detail:
              'Every user requires a globally unique Username (email format), Email, Alias, User License, Profile, and optional Role. New users receive a welcome verification email to set their password.',
          },
          {
            topic: 'User Licenses',
            detail:
              'Determine baseline platform capabilities and available Profiles: Salesforce (full CRM), Salesforce Platform (custom apps + Accounts/Contacts, no Opportunities/Cases), Customer/Partner Community, and Integration User licenses.',
          },
          {
            topic: 'User Profiles',
            detail:
              'Every user must have **exactly one** Profile. Profiles define baseline Object CRUD, Field-Level Security, App/Tab visibility, Login Hours/IPs, and default Page Layouts/Record Types.',
          },
          {
            topic: 'Permission Sets',
            detail:
              'Additive permission containers assigned to specific users on top of their Profile to grant extra Object, Field, System, or Custom Permissions—best practice is minimal Profiles + modular Permission Sets.',
          },
          {
            topic: 'Permission Set Groups',
            detail:
              'Bundle multiple Permission Sets into job-persona groups (e.g., `Sales_Ops_PSG`) and attach optional **Muting Permission Sets** to suppress specific permissions for subsets of users without duplicating underlying sets.',
          },
        ],
      },
      {
        heading: 'Hierarchy, Groups & Lifecycle Controls',
        items: [
          {
            topic: 'Roles',
            detail:
              'Optional organizational attribute on User records controlling **record-level vertical visibility** and forecast rollups—completely independent of Profiles (which control what objects/actions you can perform).',
          },
          {
            topic: 'Role Hierarchy',
            detail:
              'Tree structure granting managers automatic access to records owned by or shared with subordinates below them on Standard Objects (and Custom Objects where Grant Access Using Hierarchies is checked).',
          },
          {
            topic: 'Public Groups',
            detail:
              'Reusable collections of Users, Roles, Roles & Subordinates, and nested Public Groups used to simplify Sharing Rules, Folder permissions (Reports/Dashboards), and List View visibility.',
          },
          {
            topic: 'Queues',
            detail:
              'Shared holding buckets for Leads, Cases, Knowledge, Orders, and Custom Objects allowing team members inside the Queue to claim and work incoming records cooperatively.',
          },
          {
            topic: 'Login Access Policies',
            detail:
              'Allows Admins ("Administrators Can Log in as Any User") or users (Grant Account Login Access) to temporarily troubleshoot UI/permission issues directly in a user’s session, logged in Setup Audit Trail.',
          },
          {
            topic: 'User Deactivation',
            detail:
              'Users can **never be deleted** in Salesforce (to preserve audit history `CreatedById` / `LastModifiedById`); deactivating a user immediately blocks login and frees up their paid User License, though you must remove them from automated defaults/workflows first.',
          },
          {
            topic: 'Freeze Users',
            detail:
              'Immediately prevents a user from logging in while keeping their User License consumed—ideal when someone leaves abruptly and you need time to reassign their active Flows, Approvals, or Territory ownership before Deactivation.',
          },
        ],
      },
    ],
    keyRules: [
      'Follow the modern Salesforce RBAC rule: Keep Profiles lean and grant additive capabilities via Permission Sets & Permission Set Groups.',
      'Freeze a departing employee immediately to lock them out in 1 click, then reassign their record ownership/Flow references before Deactivating to reclaim the license.',
    ],
    syntaxTitle: 'Permission Set Group + Muting Architecture',
    syntaxLang: 'json',
    syntaxCode: `{\n  "user": "ananya.rao@company.com",\n  "license": "Salesforce",\n  "baseProfile": "Minimum Access - Salesforce",\n  "permissionSetGroup": "Regional_Sales_Rep_PSG",\n  "includedPermissionSets": ["Core_Sales_CRM_PS", "Reports_Analytics_PS", "CPQ_Quote_PS"],\n  "mutingPermissionSet": "Mute_Export_Reports_PS"\n}`,
    syntaxExplanation: 'Minimum Access Profile + Permission Set Group + Muting Permission Set eliminates Profile sprawl.',
    company: 'Velocity Health',
    scenarioProblem: 'The org had 48 cloned Profiles for minor permission differences, making compliance audits painful, and couldn’t deactivate a departing manager because she owned active Escalation Rules.',
    scenarioSolution: 'Consolidated to 4 baseline Profiles + 12 Permission Sets grouped into Permission Set Groups, and froze the manager’s account immediately while transferring ownership.',
    scenarioOutcome: 'Cut Profile count by 90% and secured departed accounts in under 30 seconds.',
    demoSteps: [
      'Create a Permission Set and bundle two sets inside a Permission Set Group.',
      'Add a Muting Permission Set inside the Group to revoke one permission.',
      'Create a Case Queue and test Freeze vs Deactivate on a test user.',
    ],
    mistakes: [
      'Cloning Profiles for one-off user requests instead of assigning a Permission Set.',
      'Confusing Roles (who sees which records) with Profiles (which objects/fields/buttons a user can access).',
    ],
    interviewQ1: [
      'Why do you Freeze a User instead of immediately Deactivating them?',
      'Freezing locks the user out immediately even if they are referenced as a Default Lead/Case Owner, Flow running user, or Approval recipient, giving the admin time to reassign references before Deactivating to reclaim the license.',
    ],
    interviewQ2: [
      'How many Profiles vs Permission Sets can a single User have?',
      'Exactly ONE Profile, and as many Permission Sets / Permission Set Groups as needed.',
    ],
    interviewQ3: [
      'What is the difference between a Public Group and a Queue?',
      'A Queue can OWN records (Leads, Cases, Custom Objects) until claimed; a Public Group cannot own records—it is used for Sharing Rules, Report/Dashboard folders, and List View sharing.',
    ],
    assignmentTask: 'Design a Least-Privilege User Access Architecture for 4 personas (Sales Rep, Sales Ops, Support Agent, Contractor) using Minimum Access Profile, Permission Set Groups, Roles, and Queues.',
    deliverable: 'RBAC & User Lifecycle Matrix.',
  },
  {
    id: 'adm-owd',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 8,
    title: 'Module 8: Security & Access',
    estimatedMinutes: 60,
    level: 'Intermediate',
    summary:
      'Master Salesforce’s 4-layer Security & Access Model: Login Restrictions and Session Settings at the Org gate, Object Permissions via Profiles, Permission Sets, and Permission Set Groups, Field-Level Security, and Record-Level Access via OWD, Role Hierarchy, Sharing Rules, Manual Sharing, and Restriction Rules.',
    topicGroups: [
      {
        heading: 'Org Gate: Login Restrictions & Session Settings',
        items: [
          {
            topic: 'Login restrictions',
            detail:
              'Controls WHEN and WHERE users can authenticate. **Login Hours** (configured per Profile) block logins outside shift windows and optionally terminate active sessions; **Profile Login IP Ranges** immediately deny logins from untrusted IPs; **Network Access Trusted IP Ranges** (Org-wide) allow logins from approved CIDRs without an email/SMS verification challenge while still enforcing MFA. Example: Restrict the `Finance Profile` to `08:00–19:00 Mon–Fri` and corporate VPN IP `203.0.113.0/24` so weekend or home-Wi-Fi attempts fail immediately.',
          },
          {
            topic: 'Session settings',
            detail:
              'Governs active user sessions after authentication: **Session Timeout** (`15 mins` to `24 hrs`, e.g., `2 hours`), **Force logout on session timeout**, **Lock sessions to the IP address from which they originated** (prevents stolen cookie replay), **Require High Assurance (MFA) session security level** for Setup or exporting Reports, and **Session-Based Permission Sets** that activate elevated rights only during an approved flow/session. Example: Require High Assurance MFA + 2-hour IP-locked sessions for Admins while keeping standard 8-hour sessions for field reps.',
          },
          {
            topic: 'Organization-Level Security',
            detail:
              'Protects the entire Salesforce Org perimeter via Password Policies (minimum length, complexity, lockout attempts), MFA (Multi-Factor Authentication), My Domain + SAML/OIDC SSO, Login Flows, and Login History / Login Forensics auditing.',
          },
        ],
      },
      {
        heading: 'Table & Column Gates: Profiles, Permission Sets & FLS',
        items: [
          {
            topic: 'Profiles',
            detail:
              'The mandatory baseline access container—every user has **exactly 1 Profile** tied to their User License. Profiles control default Apps, Page Layout assignments, Login Hours/IP Ranges, and base Object/Field permissions. Modern Salesforce best practice assigns a lean `Minimum Access` Profile and layers capabilities via Permission Sets. Example: Give all reps `Minimum Access - Salesforce` as their Profile so no broad permissions leak.',
          },
          {
            topic: 'Object permissions',
            detail:
              'Controls table-level actions on an Object: **CRUD** (`Create`, `Read`, `Edit`, `Delete`) plus record-bypassing powers **View All** (read every record regardless of OWD) and **Modify All** (read, edit, delete, transfer owner on every record). Example: Grant `Support Agents` `Read + Create + Edit` on `Case` (no `Delete`), while reserving `Delete` for Team Leads.',
          },
          {
            topic: 'Permission Sets',
            detail:
              'Additive permission containers granting extra Object, Field, App, Apex, or Custom Permissions to specific users without cloning Profiles—a user can hold dozens of Permission Sets. Example: Create a `Manage_Price_Books` Permission Set and assign it to 3 Sales Ops users instead of cloning the entire Sales Profile.',
          },
          {
            topic: 'Permission Set Groups',
            detail:
              'Bundles related Permission Sets into reusable job-persona roles and supports **Muting Permission Sets** to subtract specific permissions inside a group without altering the underlying Permission Sets. Example: Combine `Sales_Core_PS + Quotes_PS + Dashboards_PS` into `AE_Persona_PSG`; then create `Contractor_PSG` reusing those sets plus a Muting PS that removes `Delete Opportunity` and `Export Reports`.',
          },
          {
            topic: 'Field-Level Security',
            detail:
              'Controls **Visible** and **Read-Only** permissions on individual fields across Record Pages, Related Lists, List Views, Global Search, Reports, Flows, and APIs—enforced consistently even if a field appears on a Page Layout. Example: Set `Account.Annual_Profit_Margin__c` to `Hidden` for Sales Reps and `Read-Only` for Finance Analysts.',
          },
        ],
      },
      {
        heading: 'Row-Level Gate: Record-Level Access & Sharing',
        items: [
          {
            topic: 'Record-level access',
            detail:
              'Determines **WHICH individual rows** a user can see or edit once Object `Read`/`Edit` is granted. Salesforce evaluates access cumulatively from most restrictive baseline upward: `OWD → Role Hierarchy → Sharing Rules → Account/Opp Teams → Manual Sharing → Restriction Rules`. Example: Even with `Edit` on `Opportunity`, a rep cannot view another rep’s deal when `OWD = Private` unless opened by Hierarchy, a Sharing Rule, or Manual Sharing.',
          },
          {
            topic: 'Organization-Wide Defaults (OWD)',
            detail:
              'Sets the strictest baseline visibility across the org (`Private`, `Public Read Only`, `Public Read/Write`, `Public Read/Write/Transfer`, or `Controlled by Parent`). Sharing features can **only open access up** from OWD—never make it stricter (except Restriction Rules). Example: Set `Account = Public Read Only` (everyone can search existing clients) and `Opportunity = Private` (deal values stay confidential to the owner).',
          },
          {
            topic: 'Role hierarchy',
            detail:
              'Vertically opens `Read/Edit` access upward from record owners to managers above them in the Role tree (and transfers down to their subordinates). On Custom Objects, this inheritance can be disabled via **Grant Access Using Hierarchies**. Example: `VP of Sales` automatically views and edits all `Private` Opportunities owned by `East AE` and `West AE`.',
          },
          {
            topic: 'Sharing Rules',
            detail:
              'Automated horizontal exceptions to OWD that open access across peer roles or Public Groups using either **Owner-based** rules (records owned by Group A shared with Group B) or **Criteria-based** rules (field conditions). Example: Criteria-based Sharing Rule shares `Opportunity` where `Region__c = "EMEA"` AND `Amount >= 100000` with Public Group `EMEA_Deal_Desk` as `Read/Write`.',
          },
          {
            topic: 'Manual Sharing',
            detail:
              'Ad-hoc one-off sharing via the **Sharing** button on a single record, available to the Record Owner, users above them in the Role Hierarchy, or Admins. Note: Manual Shares are automatically deleted if the record’s `OwnerId` changes. Example: An AE manually shares one strategic Opportunity (`Read Only`) with a `Legal Reviewer` for contract redlining.',
          },
          {
            topic: 'Restriction & Scoping Rules',
            detail:
              '**Restriction Rules** apply a strict post-sharing filter on supported objects (`Contract`, `Task`, `Event`, Custom Objects) to **hide** confidential rows even when OWD or Sharing Rules expose them; **Scoping Rules** pre-filter List Views/Reports by user context without blocking direct URL access. Example: A Restriction Rule on `Contract` hides `Type__c = "M&A"` from non-Legal users.',
          },
        ],
      },
    ],
    keyRules: [
      'Always restrict at the OWD baseline (or Restriction Rules); Role Hierarchy, Sharing Rules, and Manual Sharing strictly ADD access.',
      'Profiles grant baseline login/UI defaults (1 per user); Permission Sets & Permission Set Groups with Muting Permission Sets handle scalable functional access.',
      'Never grant `View All` or `Modify All` object permissions to standard end users—they bypass OWD, Role Hierarchy, and Sharing Rules completely.',
    ],
    syntaxTitle: 'Record-Level Access Funnel & Security Evaluation Order',
    syntaxLang: 'json',
    syntaxCode: `{\n  "1_OrgGate": "Login Restrictions (Hours + IP Range) -> Session Settings (2h Timeout, IP Lock, MFA High Assurance)",\n  "2_ObjectGate": "Profile (Minimum Access) + Permission Set Group (Sales_PSG) -> CRUD on Opportunity",\n  "3_FieldGate": "FLS hides Margin__c and sets Discount__c Read-Only for standard reps",\n  "4_RecordBaseline": "OWD: Account = Public Read Only | Opportunity = Private | Case = Private",\n  "5_VerticalOpen": "Role Hierarchy gives VP Sales Read/Edit on all subordinate Opportunities",\n  "6_HorizontalOpen": "Criteria Sharing Rule shares Opportunity (Amount >= 100k) with Deal_Desk (Read/Write)",\n  "7_AdHocAndFilter": "Manual Share adds Solutions Architect -> Restriction Rule hides M&A Contracts"\n}`,
    syntaxExplanation:
      'Every API query and UI page evaluates Org login/session gates first, then Object CRUD, then FLS, and finally cumulative Record-Level sharing + Restriction Rules.',
    extraSyntaxExamples: [
      {
        title: 'Example: Permission Set Group with Muting + Login/Session Policy',
        language: 'json',
        code: `{\n  "persona": "External Sales Contractor",\n  "profile": "Minimum Access - Salesforce (Login Hours: 08:00-18:00 Mon-Fri; IP Range: VPN Only)",\n  "sessionSettings": {\n    "sessionTimeout": "2 hours of inactivity",\n    "lockSessionToIp": true,\n    "highAssuranceMfaRequiredFor": ["Reports & Exports", "Setup"]\n  },\n  "permissionSetGroup": "Contractor_Sales_PSG",\n  "includedPermissionSets": ["Lead_Read_Create_Edit", "Opportunity_Read_Edit"],\n  "mutingPermissionSet": {\n    "mutedObjectPermissions": ["Opportunity: Delete"],\n    "mutedSystemPermissions": ["Export Reports"],\n    "mutedFieldPermissions": ["Account.Confidential_Credit_Score__c"]\n  }\n}`,
        explanation:
          'Using a Permission Set Group + Muting Permission Set lets admins reuse standard Permission Sets while cleanly subtracting risky permissions for contractors.',
      },
    ],
    company: 'MedShield Diagnostics',
    scenarioProblem:
      'Sales reps needed read visibility across customer Accounts, strict protection on high-value Opportunities, contractor access without Export Reports rights, and strict corporate VPN + session IP locking.',
    scenarioSolution:
      'Set Account OWD to `Public Read Only` and Opportunity OWD to `Private`, configured Criteria-Based Sharing Rules for Deal Desk, bundled contractor rights into a Permission Set Group with a Muting PS removing `Export Reports`, and enabled Login IP Ranges + IP-locked 2-hour Session Settings.',
    scenarioOutcome:
      'Passed HIPAA & SOC2 security audits with zero profile sprawl and seamless regional deal collaboration.',
    demoSteps: [
      'Open Setup -> Session Settings to configure 2-hour timeout, IP lock, and High Assurance MFA.',
      'Open Setup -> Profiles -> Login Hours & Login IP Ranges on a test Profile.',
      'Open Setup -> Permission Set Groups -> Add Permission Sets -> Create a Muting Permission Set.',
      'Open Setup -> Sharing Settings -> Set OWD and create a Criteria-Based Sharing Rule on Opportunity.',
    ],
    mistakes: [
      'Setting OWD to `Public Read/Write` and trying to restrict records with Sharing Rules (impossible—start `Private` and open up).',
      'Cloning entire Profiles for 1–2 extra field or object permissions instead of using Permission Sets or Permission Set Groups.',
      'Forgetting that Manual Sharing disappears when a record changes Owners, or granting `Modify All` which overrides all record sharing.',
    ],
    interviewQ1: [
      'How do Profiles, Permission Sets, and Permission Set Groups work together?',
      'Every user gets exactly 1 Profile for their baseline/login defaults. Permission Sets add extra Object, Field, or System permissions on top, and Permission Set Groups bundle multiple Permission Sets into a role while letting a Muting Permission Set remove specific rights.',
    ],
    interviewQ2: [
      'What is the difference between Profile Login IP Ranges and Org Network Access Trusted IP Ranges?',
      'Profile Login IP Ranges strictly BLOCK logins outside the listed IPs; Network Access Trusted IP Ranges only skip email/SMS device activation codes for trusted IPs while still allowing logins from outside after verification.',
    ],
    interviewQ3: [
      'Walk through how Salesforce determines whether a user can edit a specific Opportunity record.',
      'First, Login Restrictions & Session Settings allow the session. Second, the user’s Profile or Permission Sets must grant Object `Edit` on Opportunity and FLS `Edit` on the fields. Third, Record-Level Access checks OWD, Role Hierarchy, Sharing Rules, Opportunity Teams, Manual Sharing, and any Restriction Rules.',
    ],
    assignmentTask:
      'Design a complete Security & Access Blueprint covering Login Restrictions, Session Settings, Minimum Access Profile + Permission Set Groups (with Muting), FLS, OWD, Role Hierarchy, Sharing Rules, and Manual Sharing for a multi-region FinTech org.',
    deliverable: '4-Layer Security & Sharing Architecture Blueprint.',
  },
  {
    id: 'adm-validation-rules',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 9,
    title: 'Module 9: Validation Rules',
    estimatedMinutes: 45,
    level: 'Beginner',
    summary:
      'Enforce ironclad data quality on every Save using Validation Rules and core formula functions (`IF`, `AND`, `OR`, `NOT`, `ISBLANK`, `ISPICKVAL`, `ISCHANGED`, `PRIORVALUE`, `REGEX`) with clear error messages and bypass patterns.',
    topicGroups: [
      {
        heading: 'Validation Mechanics & Core Logic Functions',
        items: [
          {
            topic: 'Validation Rules',
            detail:
              'Declarative rules that run automatically before a record commits via Lightning UI, Flows, Data Loader, or APIs. **Crucial Rule:** You write the **ERROR CONDITION**—when the formula evaluates to `TRUE`, Salesforce blocks the save and shows your error message; when `FALSE`, the record saves. Example: Block saving an Opportunity with `Discount__c > 0.30` unless `VP_Approved__c = TRUE`.',
          },
          {
            topic: 'Formula Syntax',
            detail:
              'Boolean expressions combining merge fields (`$User`, `$Profile`, `$Permission`), comparison operators (`=`, `<>`, `>`, `<`), logical functions, and `Check Syntax` validation prior to activation.',
          },
          {
            topic: 'IF Function',
            detail:
              'Evaluates `IF(condition, result_if_true, result_if_false)` to enforce conditional thresholds per tier or stage inside a single rule. Example: Require `100` minimum amount for `SMB` and `10000` for `Enterprise`: `Amount < IF(ISPICKVAL(Tier__c, "Enterprise"), 10000, 100)`.',
          },
          {
            topic: 'AND Function',
            detail:
              'Returns `TRUE` only when **every** argument inside `AND(cond1, cond2, ...)` is `TRUE`—the most common outer wrapper in Validation Rules so multiple criteria must align before blocking. Example: `AND(ISPICKVAL(StageName, "Closed Lost"), ISBLANK(TEXT(Loss_Reason__c)))` fires ONLY when Stage is Closed Lost AND Loss Reason is empty.',
          },
          {
            topic: 'OR Function',
            detail:
              'Returns `TRUE` if **any** condition inside `OR(cond1, cond2, ...)` is `TRUE`. Example: Require either Phone or Email on a Contact: `AND(ISBLANK(Phone), ISBLANK(Email))` OR block invalid states: `OR(Discount__c < 0, Discount__c > 0.40)`.',
          },
          {
            topic: 'NOT Function',
            detail:
              'Inverts a Boolean result (`TRUE` → `FALSE`, `FALSE` → `TRUE`), essential for exemptions (`NOT($Permission.Bypass_Validations)`) and regex checks (`NOT(REGEX(...))`).',
          },
        ],
      },
      {
        heading: 'Field Checks, Change Tracking & Error UX',
        items: [
          {
            topic: 'ISBLANK Function',
            detail:
              'Returns `TRUE` when a Text, Number, Date, or Lookup field is empty or contains only whitespace (always prefer `ISBLANK()` over legacy `ISNULL()`). For Picklists, convert first with `TEXT()`: `ISBLANK(TEXT(Loss_Reason__c))`. Example: `AND(ISPICKVAL(StageName, "Closed Won"), ISBLANK(Contract_Signed_Date__c))`.',
          },
          {
            topic: 'ISPICKVAL Function',
            detail:
              'Tests whether a Picklist field matches an exact API string value: `ISPICKVAL(picklist_field, "Value")`. Standard `=` operators do not work directly on Picklists. Example: `AND(ISPICKVAL(Status, "Escalated"), ISBLANK(Escalation_Owner__c))`.',
          },
          {
            topic: 'ISCHANGED Function',
            detail:
              'Returns `TRUE` only when an existing record’s field value differs from its saved database value during an Edit (`ISCHANGED(StageName)`), preventing legacy records from failing unrelated edits.',
          },
          {
            topic: 'PRIORVALUE Function',
            detail:
              'Reads the field’s previous committed value before the current edit—ideal for locking completed stages or preventing quota decreases. Example: `AND(ISPICKVAL(PRIORVALUE(StageName), "Closed Won"), ISCHANGED(StageName))` blocks reopening won deals.',
          },
          {
            topic: 'REGEX Function',
            detail:
              'Validates strict string formats against a regular expression. Always guard optional fields with `NOT(ISBLANK(Field__c))`. Example: Enforce 5-digit US ZIP: `AND(NOT(ISBLANK(BillingPostalCode)), NOT(REGEX(BillingPostalCode, "^[0-9]{5}(-[0-9]{4})?$")))`.',
          },
          {
            topic: 'Error Messages & Bypassing',
            detail:
              'Write specific, fix-oriented error messages placed either at **Top of Page** (multi-field rules) or directly beneath the **Field** (single-field rules), and include `NOT($Permission.Bypass_Validations)` for controlled Data Loader migrations.',
          },
        ],
      },
    ],
    keyRules: [
      'Validation Rule formulas define when data is INVALID: TRUE = Block & Show Error; FALSE = Allow Save.',
      'Always wrap Picklist blank checks as `ISBLANK(TEXT(Picklist__c))` and Picklist value checks as `ISPICKVAL(Picklist__c, "Value")`.',
      'Include `NOT($Permission.Bypass_Validations)` so emergency data fixes or bulk migrations can bypass rules temporarily via Permission Set without deactivating metadata.',
    ],
    syntaxTitle: 'Example 1: Validation Rules Using AND, OR, IF, ISBLANK & ISPICKVAL',
    syntaxLang: 'formula',
    syntaxCode: `/* 1. Require Loss Reason when Closed Lost (AND + ISPICKVAL + ISBLANK + NOT) */\nAND(\n  NOT($Permission.Bypass_Validations),\n  ISPICKVAL(StageName, "Closed Lost"),\n  ISBLANK(TEXT(Loss_Reason__c))\n)\n\n/* 2. Contact must have EITHER Phone OR Email (AND + ISBLANK) */\nAND(\n  NOT($Permission.Bypass_Validations),\n  ISBLANK(Phone),\n  ISBLANK(Email)\n)\n\n/* 3. Tiered Minimum Deal Size using IF + OR + ISPICKVAL */\nAND(\n  ISPICKVAL(StageName, "Closed Won"),\n  OR(\n    Amount < IF(ISPICKVAL(Account.Type, "Enterprise"), 25000, 1000),\n    ISBLANK(CloseDate)\n  )\n)`,
    syntaxExplanation:
      'Combine `AND()`, `OR()`, `IF()`, `ISPICKVAL()`, and `ISBLANK()` to enforce exact business rules without false positives.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Change Locking & Date/Regex Checks (PRIORVALUE, ISCHANGED, TODAY, REGEX)',
        language: 'formula',
        code: `/* 4. Lock Closed Won Deals from Stage Changes (unless Admin) */\nAND(\n  NOT($Profile.Name = "System Administrator"),\n  ISPICKVAL(PRIORVALUE(StageName), "Closed Won"),\n  ISCHANGED(StageName)\n)\n\n/* 5. Prevent Backdated CloseDate on New Open Deals (TODAY) */\nAND(\n  ISNEW(),\n  NOT(IsClosed),\n  CloseDate < TODAY()\n)\n\n/* 6. Enforce 10-Digit Phone Format when Provided (REGEX) */\nAND(\n  NOT(ISBLANK(Phone)),\n  NOT(REGEX(Phone, "^[0-9]{10}$"))\n)`,
        explanation:
          '`PRIORVALUE()` + `ISCHANGED()` protects closed history, `TODAY()` prevents past Close Dates on new deals, and `REGEX()` enforces clean text formats.',
      },
    ],
    company: 'NovaCloud Enterprise',
    scenarioProblem:
      'Reps closed deals as "Closed Lost" without selecting a Loss Reason, entered empty Contact phone/email records, and reopened Closed Won deals months later.',
    scenarioSolution:
      'Deployed modular Validation Rules using `AND`, `OR`, `ISPICKVAL`, `ISBLANK(TEXT(...))`, `PRIORVALUE`, `ISCHANGED`, and `$Permission.Bypass_Validations`.',
    scenarioOutcome:
      'Achieved 100% Loss Reason capture, eliminated orphan contact records without reachability info, and secured revenue audit trails.',
    demoSteps: [
      'Open Setup -> Object Manager -> Opportunity -> Validation Rules -> New.',
      'Build `AND(ISPICKVAL(StageName, "Closed Lost"), ISBLANK(TEXT(Loss_Reason__c)))` and click Check Syntax.',
      'Set Error Location to Field (`Loss Reason`) and test saving an Opportunity.',
    ],
    mistakes: [
      'Writing what SHOULD be valid instead of the error condition (TRUE triggers the error!).',
      'Comparing a Picklist with `=` (`StageName = "Closed Won"`) or using `ISNULL()` instead of `ISPICKVAL()` and `ISBLANK()`.',
    ],
    interviewQ1: [
      'In a Validation Rule, does evaluating to TRUE allow the save or block the save?',
      'TRUE triggers the error message and BLOCKS the save; FALSE means no error was found and allows the save.',
    ],
    interviewQ2: [
      'How do you check if a Picklist field is empty inside a Validation Rule?',
      'Convert it to text first: `ISBLANK(TEXT(My_Picklist__c))`.',
    ],
    interviewQ3: [
      'How can you safely bypass Validation Rules during bulk Data Loader migrations without editing the rules?',
      'Guard rules with `NOT($Permission.Bypass_Validations)` and temporarily assign a Permission Set holding that Custom Permission to the integration/migration user.',
    ],
    assignmentTask:
      'Write 5 production Validation Rules using `IF`, `AND`, `OR`, `ISBLANK`, `ISPICKVAL`, `TODAY`, `PRIORVALUE`, and `REGEX`.',
    deliverable: 'Validated Formula Rulebook with Test Matrix.',
  },
  {
    id: 'adm-formulas',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 10,
    title: 'Module 10: Formula Fields',
    estimatedMinutes: 50,
    level: 'Beginner',
    summary:
      'Build real-time, zero-storage calculated fields using Formula Fields, logical & state functions (`IF`, `AND`, `OR`, `ISBLANK`, `ISPICKVAL`, `CASE`), date/time functions (`TODAY`, `NOW`, `DATE`, `DATEVALUE`), and Cross-Object Formulas.',
    topicGroups: [
      {
        heading: 'Formula Fields & Core Logic Functions',
        items: [
          {
            topic: 'Formula Fields',
            detail:
              'Read-only custom fields computed dynamically at query/render time rather than stored on disk—meaning they stay 100% accurate automatically and consume zero storage. Supported return types include Text, Number, Currency, Percent, Date, Date/Time, and Checkbox. Example: `Discounted_Total__c = Amount * (1 - Discount__c)`.',
          },
          {
            topic: 'IF Function',
            detail:
              'Syntax: `IF(logical_test, value_if_true, value_if_false)`. Used for branching calculations, badges, or tiered classifications. Example: `IF(Amount >= 100000, "Enterprise", IF(Amount >= 25000, "Mid-Market", "SMB"))` classifies every deal automatically.',
          },
          {
            topic: 'AND & OR Functions',
            detail:
              'Combine multiple Boolean tests inside `IF()` or Checkbox formulas. `AND(c1, c2)` requires all true; `OR(c1, c2)` requires at least one true. Example: High-priority flag `IF(AND(NOT(IsClosed), OR(Amount >= 100000, ISPICKVAL(Account.Rating, "Hot"))), "VIP Focus", "Standard")`.',
          },
          {
            topic: 'ISBLANK Function',
            detail:
              'Checks whether a field has no value (`ISBLANK(field)` or `ISBLANK(TEXT(picklist))`) to avoid broken math or show helpful fallbacks. Example: `IF(ISBLANK(NextStep), "Action Needed: Add Next Step", NextStep)` prevents blank summary columns in Reports.',
          },
          {
            topic: 'ISPICKVAL Function',
            detail:
              'Checks a single Picklist value inside `IF()`, `AND()`, or `OR()` (`ISPICKVAL(StageName, "Closed Won")`). Example: Calculate commission only on won deals: `IF(ISPICKVAL(StageName, "Closed Won"), Amount * 0.10, 0)`.',
          },
          {
            topic: 'CASE Function',
            detail:
              'Cleaner, compile-size-efficient alternative to chained `IF(ISPICKVAL(...))` statements when mapping one field against many exact values. Example: `CASE(Priority, "High", 1, "Medium", 2, "Low", 3, 4)` returns numeric SLA rank cleanly.',
          },
        ],
      },
      {
        heading: 'Date/Time Functions: TODAY, NOW, DATE & Conversions',
        items: [
          {
            topic: 'TODAY Function',
            detail:
              'Returns the **current Date** (without time) in the viewing user’s time zone—use directly with `Date` fields like `CloseDate` or `Due_Date__c`. Example: `CloseDate - TODAY()` shows days remaining until close (negative = overdue).',
          },
          {
            topic: 'NOW Function',
            detail:
              'Returns the **current Date/Time** stamp—required for calculating elapsed hours or minutes against `Date/Time` fields like `CreatedDate` or `LastModifiedDate`. Example: `ROUND((NOW() - CreatedDate) * 24, 1)` calculates exact Case Age in Hours.',
          },
          {
            topic: 'DATE Function',
            detail:
              'Constructs a literal `Date` from numeric `DATE(year, month, day)` arguments—ideal for fiscal year boundaries, renewal cutoffs, or dynamic end-of-year targets. Example: `DATE(YEAR(TODAY()), 12, 31) - TODAY()` calculates days remaining in the current calendar year, and `IF(CloseDate <= DATE(2026, 6, 30), "H1", "H2")` classifies half-year pipeline.',
          },
          {
            topic: 'DATEVALUE & TEXT',
            detail:
              '`DATEVALUE(CreatedDate)` extracts a pure `Date` from a `Date/Time` so it can be subtracted from `TODAY()` (`TODAY() - DATEVALUE(CreatedDate)`). `TEXT(value)` converts Picklists, Numbers, or Dates into strings (`"Deal: $" & TEXT(Amount)`).',
          },
        ],
      },
      {
        heading: 'Cross-Object Formulas & Platform Limits',
        items: [
          {
            topic: 'Cross-object formulas',
            detail:
              'Pull parent or ancestor field values onto child records automatically using dot notation—standard lookups use `Parent.Field` (`Account.Owner.Email`, `Contact.Account.Industry`), while custom lookups replace `__c` with `__r` (`Project__r.Sponsor__r.Name`), spanning **up to 10 object relationship hops upward**. Example: Display `Account.Support_Tier__c` and `Account.Owner.Email` directly on every Case without duplicating data.',
          },
          {
            topic: 'Text & Number Formulas',
            detail:
              'Concatenate strings (`&`), pad/trim (`LEFT`, `TRIM`, `SUBSTITUTE`), normalize IDs (`CASESAFEID(Id)`), render visual status indicators (`IMAGE()`), and configure blank-field handling (`Treat blank fields as zeroes` vs `blanks`).',
          },
          {
            topic: 'Formula Limitations',
            detail:
              'Formulas are read-only, do NOT fire Record-Triggered Flows when time-dependent values like `TODAY()` advance overnight, cannot traverse downward to child lists (use Roll-Up Summary instead), and enforce a **3,900-char source / 15,000-byte compiled size limit**.',
          },
        ],
      },
    ],
    keyRules: [
      'Match Date types strictly: compare `Date` fields with `TODAY()` or `DATE(Y, M, D)`, and `Date/Time` fields with `NOW()` (or convert with `DATEVALUE()`).',
      'Prefer `CASE()` over nested `IF(ISPICKVAL(...))` chains on Picklists to stay well below the 15,000-byte compiled size cap.',
      'Use Cross-Object Formulas (`Parent__r.Field`) to read parent data upward (up to 10 hops) instead of copying fields via Flows.',
    ],
    syntaxTitle: 'Example 1: Logic & State Formulas (IF, AND, OR, ISBLANK, ISPICKVAL, CASE)',
    syntaxLang: 'formula',
    syntaxCode: `/* 1. Deal Priority Score using IF + AND + OR + ISPICKVAL + ISBLANK */\nIF(\n  AND(\n    NOT(IsClosed),\n    OR(Amount >= 100000, ISPICKVAL(Account.Rating, "Hot")),\n    NOT(ISBLANK(NextStep))\n  ),\n  "Tier 1 - Executive Follow-Up",\n  "Standard Pipeline"\n)\n\n/* 2. Commission Payout using ISPICKVAL + IF */\nIF(ISPICKVAL(StageName, "Closed Won"), Amount * 0.10, 0)\n\n/* 3. Clean Multi-Branch Mapping using CASE */\nCASE(Priority,\n  "Critical", 1,\n  "High", 2,\n  "Medium", 3,\n  5\n)`,
    syntaxExplanation:
      'Combining `IF`, `AND`, `OR`, `ISBLANK`, and `ISPICKVAL` powers dynamic tiering, while `CASE` keeps Picklist mappings compact.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Date/Time Formulas (TODAY, NOW, DATE, DATEVALUE)',
        language: 'formula',
        code: `/* Days Until Close (Date - TODAY) */\nCloseDate - TODAY()\n\n/* Exact Case Age in Hours (NOW - DateTime) */\nROUND((NOW() - CreatedDate) * 24, 1)\n\n/* Days Remaining in Current Year using DATE(year, month, day) */\nDATE(YEAR(TODAY()), 12, 31) - TODAY()\n\n/* Case Age in Whole Days using TODAY + DATEVALUE */\nTODAY() - DATEVALUE(CreatedDate)`,
        explanation:
          'Use `TODAY()` for `Date` math, `NOW()` for `Date/Time` hour/minute math, `DATE(Y, M, D)` to construct target dates, and `DATEVALUE()` to convert `Date/Time` to `Date`.',
      },
      {
        title: 'Example 3: Cross-Object Formulas (Standard & Custom __r Traversals)',
        language: 'formula',
        code: `/* Standard Lookup Traversal on Opportunity -> Account -> Owner */\nAccount.Owner.FirstName & " " & Account.Owner.LastName & " (" & Account.Owner.Email & ")"\n\n/* Custom Lookup Traversal on Enrollment__c -> Course__r -> Instructor__r */\nIF(\n  ISBLANK(Course__r.Instructor__r.Email),\n  "Unassigned Instructor",\n  Course__r.Instructor__r.Email\n)\n\n/* SLA Days Driven by Parent Account Support Tier */\nCASE(Account.Support_Tier__c,\n  "Platinum", 1,\n  "Gold", 2,\n  "Silver", 5,\n  7\n)`,
        explanation:
          'Cross-object formulas traverse upward via `.` (standard lookups) and `__r.` (custom lookups) up to 10 hops with zero extra storage.',
      },
    ],
    company: 'CloudServe B2B',
    scenarioProblem:
      'Service reps copied Account Support Tiers manually onto Cases, calculated SLA deadlines inaccurately by mixing `TODAY()` with `CreatedDate`, and hit the 15,000-byte compiled size limit with nested `IF()` formulas.',
    scenarioSolution:
      'Replaced copied fields with Cross-Object Formulas (`Account.Support_Tier__c`), fixed elapsed-hour math using `NOW()`, built fiscal cutoffs with `DATE(YEAR(TODAY()), 12, 31)`, and refactored nested `IF()` trees into `CASE()`.',
    scenarioOutcome:
      'Shrank compiled formula size from 18,400 bytes to 2,100 bytes and achieved 100% real-time SLA accuracy across Cases.',
    demoSteps: [
      'Open Setup -> Object Manager -> Case -> Fields & Relationships -> New -> Formula.',
      'Build a `Number` formula calculating `ROUND((NOW() - CreatedDate) * 24, 1)` for Case Age (Hours).',
      'Build a Cross-Object Formula pulling `Account.Owner.Email` and `CASE(Account.Support_Tier__c, ...)`.',
      'Build a `Date` countdown using `DATE(YEAR(TODAY()), 12, 31) - TODAY()`.',
    ],
    mistakes: [
      'Subtracting `TODAY()` from `CreatedDate` directly without `DATEVALUE(CreatedDate)` (type mismatch error).',
      'Expecting a Formula field referencing `TODAY()` to automatically trigger a Record-Triggered Flow when the date rolls over (it won’t—use Schedule-Triggered Flows).',
      'Exceeding the 15,000-byte compiled size limit by nesting multiple formula fields inside another formula.',
    ],
    interviewQ1: [
      'What is the difference between `TODAY()`, `NOW()`, and `DATE(year, month, day)`?',
      '`TODAY()` returns the current Date (used with Date fields), `NOW()` returns the current Date/Time (used with Date/Time fields like `CreatedDate`), and `DATE(year, month, day)` constructs a specific calendar Date dynamically (e.g., `DATE(YEAR(TODAY()), 12, 31)`).',
    ],
    interviewQ2: [
      'How do Cross-Object Formulas work and what is their traversal limit?',
      'They pull values from parent and ancestor objects downward onto child records using `.` for standard relationships (`Account.Owner.Email`) and `__r.` for custom relationships (`Project__r.Manager__r.Name`), supporting up to 10 relationship hops upward.',
    ],
    interviewQ3: [
      'Why is `CASE()` preferred over nested `IF()` statements, and can a Formula field trigger a Flow?',
      '`CASE()` produces a much smaller compiled byte footprint under the 15,000-byte limit. And no—Formula fields compute dynamically on read, so changes over time (like `TODAY()` advancing) do not trigger Record-Triggered Flows.',
    ],
    assignmentTask:
      'Create 5 Formula Fields on Opportunity and Case demonstrating `IF`, `AND`, `OR`, `ISBLANK`, `ISPICKVAL`, `TODAY`, `NOW`, `DATE`, and a Cross-Object traversal (`Account.Owner.Email`).',
    deliverable: 'Formula Function & Cross-Object Implementation Sheet.',
  },
  {
    id: 'adm-workflow-process',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 11,
    title: 'Module 11: Workflow Rules, Process Builder & Automation Comparison',
    estimatedMinutes: 50,
    level: 'Beginner',
    summary:
      'Understand legacy Workflow Rules (evaluation criteria, field updates, email alerts, outbound messages, limitations), Process Builder (criteria, immediate & scheduled actions, limitations), and master the Workflow Rule vs Process Builder vs Flow architecture comparison.',
    topicGroups: [
      {
        heading: 'Workflow Rules (Legacy Single-Object Automation)',
        items: [
          {
            topic: 'Workflow Rule',
            detail:
              'Salesforce’s original declarative IF/THEN rule engine tied to a **single object**. When a record meets defined rule criteria, it fires immediate or time-dependent actions. Salesforce has retired creation of new Workflow Rules in favor of **Record-Triggered Flows**, though admins still maintain and migrate legacy rules in existing orgs.',
          },
          {
            topic: 'Evaluation criteria',
            detail:
              'Determines **WHEN** Salesforce evaluates the rule: (1) `Created` (fires once on insert only); (2) `Created, and every time it’s edited` (fires on insert AND every edit matching criteria—cannot run Time-Dependent Actions); (3) `Created, and any time it’s edited to subsequently meet criteria` (fires on insert or when transitioning from FALSE → TRUE). Example: Send a VIP escalation email ONLY when `Priority` changes to `High` using option 3 so unrelated edits don’t spam managers.',
          },
          {
            topic: 'Field Update',
            detail:
              'Changes a field value on the triggering record itself—or on its **Master parent** in a Master-Detail relationship. Has a **"Re-evaluate Workflow Rules after Field Change"** checkbox (off by default to prevent infinite loops). Example: Automatically stamp `Escalated_Date__c = TODAY()` when a Case reaches `Escalated`.',
          },
          {
            topic: 'Email Alert',
            detail:
              'Sends an automated Email Template to Users, Roles, Record Owners, Contacts, or Email fields (up to 5 external recipients per alert). Note: Email Alerts created in Workflow Setup are still **reusable inside Flow Builder**!',
          },
          {
            topic: 'Outbound Message',
            detail:
              'Sends an asynchronous SOAP XML message containing specified fields to an external endpoint URL (with built-in automatic retry queue for up to 24 hours and zero Apex code). Example: Notify an external ERP warehouse immediately when an `Order` status becomes `Activated`.',
          },
          {
            topic: 'Workflow limitations',
            detail:
              'Cannot create records, cannot delete records, cannot update Lookup parents or Child records, lacks Before-Save speed (always After-Save), has no loops or UI screens, cannot call Apex, and is deprecated for new builds.',
          },
        ],
      },
      {
        heading: 'Process Builder (Legacy Multi-Branch Automation)',
        items: [
          {
            topic: 'Process Builder basics',
            detail:
              'A visual diamond-and-action workflow engine supporting **multiple If/Else-If criteria branches** inside a single process on one starting object. Each criteria node evaluates top-down and can either **Stop** after matching or **Evaluate the next criteria**. Now deprecated in favor of Flow Builder.',
          },
          {
            topic: 'Criteria',
            detail:
              'Each diamond evaluates either point-and-click field conditions (`AND`/`OR`), a Boolean **Formula** (`ISCHANGED([Opportunity].StageName)`), or **No criteria—just execute actions**. Checked under Advanced: `"Do you want to execute the actions only when specified changes are made to the record?"` (required before Scheduled Actions become available).',
          },
          {
            topic: 'Actions',
            detail:
              'Supports **Immediate Actions**: Create a Record, Update Records (the triggering record OR any related parent/child records!), Email Alerts, Post to Chatter, Quick Actions, Submit for Approval, Call Apex (`@InvocableMethod`), and Launch a Flow.',
          },
          {
            topic: 'Scheduled actions',
            detail:
              'Time-delayed actions queued relative to a Date/DateTime field or Now (e.g., `7 Days After LastModifiedDate` or `3 Days Before CloseDate`)—evaluated in the Paused & Waiting Flow Interviews queue and automatically canceled if the record stops meeting the criteria.',
          },
          {
            topic: 'Process Builder limitations',
            detail:
              'Runs ONLY **After-Save** (making self-record updates 10x slower and triggering extra save cycles), **cannot delete records**, cannot query unrelated records (`Get Records`), cannot iterate with Loops, causes severe CPU/SOQL limit hits on bulk Data Loader updates, and cannot be created in modern orgs.',
          },
        ],
      },
      {
        heading: 'Automation Comparison: Workflow vs Process Builder vs Flow',
        items: [
          {
            topic: 'Trigger Timing & Speed',
            detail:
              '**Workflow Rules:** After-Save only (slow extra save cycle). **Process Builder:** After-Save only (heaviest CPU footprint on bulk loads). **Flow Builder:** Supports **Before-Save (Fast Field Updates)** running in memory 10x faster with zero extra DML, PLUS After-Save, Screen UI, Scheduled, and Platform Event triggers.',
          },
          {
            topic: 'DML & Related Record Power',
            detail:
              '**Workflow Rules:** Update same record or Master parent only (plus Task/Email/Outbound Message). **Process Builder:** Create records + Update related parent/child records (NO Delete, NO unrelated queries). **Flow Builder:** Full **CRUD + Delete**, `Get Records` on ANY object (even unrelated), Loops, Decisions, Subflows, and HTTP Callouts.',
          },
          {
            topic: 'Bulkification & Governance',
            detail:
              '**Workflow Rules & Process Builder** offer no Loop/Collection control and historically caused `CPU Time Limit Exceeded` when chained. **Flow Builder** gives explicit `Assignment + Collection` bulkification, `Fault Paths` error handling, `Debug Rollback Mode`, `Flow Tests`, and `Flow Trigger Explorer` execution ordering.',
          },
          {
            topic: 'Migration Strategy',
            detail:
              'Use Salesforce’s **Migrate to Flow** tool (Setup -> Migrate to Flow) to convert supported Workflow Rules and Process Builders into fast Before-Save or After-Save Record-Triggered Flows, consolidating multiple processes per object into cleanly ordered Flows.',
          },
        ],
      },
    ],
    keyRules: [
      'NEVER build new automation in Workflow Rules or Process Builder—use **Flow Builder** exclusively and migrate legacy automation with the Migrate to Flow tool.',
      'Remember Workflow Field Updates can only touch the same record or a Master-Detail parent; Process Builder can update child/lookup records too, but ONLY Flow can query unrelated objects, loop, delete records, or run Before-Save.',
      'Time-Dependent Workflow Actions and Process Builder Scheduled Actions both cancel automatically if the record no longer satisfies the entry criteria when the timer fires.',
    ],
    syntaxTitle: 'Workflow Rule vs Process Builder vs Flow Comparison Matrix',
    syntaxLang: 'json',
    syntaxCode: `{\n  "Workflow_Rules_Legacy": {\n    "status": "Retired (Migrate to Flow)",\n    "timing": "After-Save only",\n    "actions": ["Field Update (Same / Master Parent)", "Email Alert", "Task", "Outbound Message"],\n    "limitations": "No Create/Delete, No Child/Lookup updates, No Loops, No UI"\n  },\n  "Process_Builder_Legacy": {\n    "status": "Retired (Migrate to Flow)",\n    "timing": "After-Save only (Heavy CPU on bulk loads)",\n    "actions": ["Create Record", "Update Any Related Record", "Email Alert", "Chatter", "Approval", "Call Apex/Flow"],\n    "limitations": "No Before-Save, No Delete, No Get Records on unrelated objects, No Loops"\n  },\n  "Flow_Builder_Modern": {\n    "status": "Active Standard (Recommended for ALL Automation)",\n    "timing": ["Before-Save (10x Faster)", "After-Save", "Scheduled Paths", "Screen UI", "Schedule-Triggered", "Autolaunched"],\n    "actions": ["Full Get / Create / Update / Delete", "Loops & Collections", "Fault Paths", "HTTP Callouts", "Subflows", "Apex Invocable"],\n    "governance": "Flow Trigger Explorer + Debug Rollback + Automated Flow Tests"\n  }\n}`,
    syntaxExplanation:
      'Knowing exact capability gaps between Workflow Rules, Process Builder, and Flow is one of the highest-frequency Salesforce Admin interview & certification topics.',
    extraSyntaxExamples: [
      {
        title: 'Example: Migrating a Legacy Workflow + Process Builder into Modern Flows',
        language: 'json',
        code: `{\n  "legacySetup": [\n    "Workflow Rule: When Opportunity Stage = Closed Won -> Field Update Win_Year__c + Email Alert to Finance",\n    "Process Builder: When Opportunity Stage = Closed Won -> Create Onboarding Project__c + Update all Child Quotes"\n  ],\n  "modernFlowMigration": {\n    "beforeSaveFlow": "Opportunity_Before_Save -> Assignment sets $Record.Win_Year__c = YEAR(TODAY()) (0 extra DML)",\n    "afterSaveFlow": "Opportunity_After_Save (Entry: StageName = Closed Won, IsChanged) -> Create Onboarding Project__c + Bulk Update Child Quotes + Email Alert + Fault Path"\n  }\n}`,
        explanation:
          'Splitting self-field updates into Before-Save Flow and related record/email work into After-Save Flow eliminates redundant save cycles.',
      },
    ],
    company: 'ApexFreight Logistics',
    scenarioProblem:
      'An org inherited 18 Workflow Rules (including Outbound Messages) and 9 Process Builders on Case, causing unpredictable execution order and frequent CPU timeouts during peak hours.',
    scenarioSolution:
      'Audited all 3 evaluation criteria types and Scheduled Actions, migrated self-field updates to 1 Before-Save Flow, consolidated related-record and Email Alert logic into 1 After-Save Flow, and preserved reusable Email Alerts + Outbound Messages.',
    scenarioOutcome:
      'Eliminated CPU timeout errors and cut Case save latency from 1.9s down to 0.35s.',
    demoSteps: [
      'Open Setup -> Process Automation -> Workflow Rules & Process Builder to inspect legacy definitions.',
      'Open Setup -> Migrate to Flow to preview automated conversion of a Workflow Rule into a Record-Triggered Flow.',
      'Compare Before-Save vs After-Save execution timing on a Case status change.',
    ],
    mistakes: [
      'Choosing "Created, and every time it’s edited" in Workflow Rules when needing Time-Dependent Actions (must use "subsequently meet criteria").',
      'Leaving both legacy Process Builders and new Record-Triggered Flows active on the same object without checking execution order or recursion.',
    ],
    interviewQ1: [
      'What are the key differences between Workflow Rules, Process Builder, and Flow?',
      'Workflow Rules only run After-Save on 1 object (Field Update, Email, Task, Outbound Message). Process Builder supports multi-criteria branching and updating related records, but runs After-Save only and cannot delete records or loop. Flow does everything—Before-Save & After-Save triggers, Screen UI, Scheduled batches, Get/Create/Update/Delete on unrelated objects, Loops, and Fault Paths.',
    ],
    interviewQ2: [
      'Which Workflow Rule Evaluation Criteria CANNOT use Time-Dependent Workflow Actions, and why?',
      '"Created, and every time it’s edited" cannot use Time-Dependent Actions because repeated edits matching criteria could infinitely re-queue duplicate timers.',
    ],
    interviewQ3: [
      'What happens to a Process Builder Scheduled Action if the record is edited so it no longer matches the criteria?',
      'Salesforce automatically removes the pending scheduled action from the queue before execution.',
    ],
    assignmentTask:
      'Build a side-by-side Automation Comparison & Migration Matrix converting 2 Workflow Rules (Evaluation Criteria #3 + Outbound Message) and 1 multi-node Process Builder with Scheduled Actions into Flow Builder.',
    deliverable: 'Workflow vs Process Builder vs Flow Migration Spec.',
  },
  {
    id: 'adm-flow-builder',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 12,
    title: 'Module 12: Flow Builder & Core Flow Types',
    estimatedMinutes: 55,
    level: 'Intermediate',
    summary:
      'Master Salesforce Flow Builder and every major Flow Type—Record-Triggered Flows (Before-Save vs After-Save & Scheduled Paths), Screen Flows, Autolaunched Flows, and Schedule-Triggered Flows—plus Flow Trigger Explorer and real-world scenarios.',
    topicGroups: [
      {
        heading: 'Flow Builder & All Flow Types',
        items: [
          {
            topic: 'Flow Builder',
            detail:
              'Salesforce’s flagship point-and-click automation studio consisting of the **Toolbox** (Variables, Constants, Formulas, `$Record`), **Canvas** (Auto-Layout or Free-Form visual nodes), and **Button Bar** (Run, Debug, Save, Activate). Every new declarative automation requirement starts here.',
          },
          {
            topic: 'Flow types',
            detail:
              'Salesforce provides specialized Flow templates depending on how automation starts: **Record-Triggered Flow** (DML events), **Screen Flow** (user-facing UI wizard), **Autolaunched Flow (No Trigger)** (headless reusable subflow/API), **Schedule-Triggered Flow** (cron batch jobs), **Platform Event-Triggered Flow** (event bus subscriber), and **Data Cloud-Triggered Flow**.',
          },
          {
            topic: 'Record-Triggered Flow',
            detail:
              'Executes automatically whenever a record is **Created**, **Updated**, **Created or Updated**, or **Deleted**. Uses **Entry Conditions** (`AND`/`OR`/`Formula`) and `"Every time updated"` vs `"Only when updated to meet condition"` so flows never waste governor limits. Supports **Scheduled Paths** (e.g., `3 days after CloseDate`). Example: Auto-create an Onboarding Project when `Opportunity.StageName` changes to `Closed Won`.',
          },
          {
            topic: 'Screen Flow',
            detail:
              'Interactive multi-step UI wizards with Screen Elements (Text, Picklist, Lookup, Data Table, File Upload, Dynamic Field Visibility, and Input Validation) embedded on Lightning Record Pages, Home Pages, Quick Actions, or Experience Cloud portals. Example: A Guided Customer Refund Wizard verifying order eligibility, capturing reason, and submitting for approval.',
          },
          {
            topic: 'Autolaunched Flow',
            detail:
              'Headless background flow with **no screens** and no automatic database trigger—invoked explicitly by other Flows as a **Subflow**, Apex (`Flow.Interview.createInterview()`), Custom Buttons, or REST API. Example: A reusable `Log_Integration_Error_Subflow` called from Fault Paths across 10 different flows.',
          },
          {
            topic: 'Scheduled-Triggered Flow',
            detail:
              'Runs automatically at a configured frequency (**Once**, **Daily**, **Weekly**) against every record matching the Object + Entry Conditions (processing batches of up to 200 records per interview, max 250k records/24h). Example: Run daily at `02:00 AM` to flag open Opportunities untouched for `30+ days` and email their owners.',
          },
        ],
      },
      {
        heading: 'Before-Save vs After-Save, Trigger Explorer & Scenarios',
        items: [
          {
            topic: 'Before-save vs After-save Flow',
            detail:
              '**Before-Save ("Fast Field Updates"):** Runs **BEFORE** the record commits to the database—only updates `$Record` fields in memory using zero extra DML/SOQL (**10x faster** than After-Save!). Example: Defaulting `Opportunity.Discount_Tier__c` or normalizing phone text on save.\n**After-Save ("Actions and Related Records"):** Runs **AFTER** the record commits and receives a Salesforce `Id`—required for creating/updating related records, Email Alerts, Chatter/Slack posts, Subflows, HTTP Callouts, and Scheduled Paths. Example: Creating a welcome `Task` and updating parent `Account.Last_Won_Date__c`.',
          },
          {
            topic: 'Flow Trigger Explorer',
            detail:
              'Centralized Governance view (Setup -> Flow Trigger Explorer or button inside Flow Builder) displaying ALL active Before-Save and After-Save Record-Triggered Flows for an Object (`Account`, `Opportunity`, `Case`) sorted by `Created`, `Updated`, or `Deleted`. Admins drag-and-drop or assign numeric **Trigger Order (`1–2000`)** so multiple flows execute deterministically.',
          },
          {
            topic: 'Real-world Flow scenarios',
            detail:
              '(1) **Before-Save Case Triage:** Stamp `Priority = High` & `SLA_Hours__c = 4` when `Account.Support_Tier__c = Platinum`; (2) **After-Save Deal Won:** Clone Line Items into Renewal Opportunity + Email Onboarding Team; (3) **Screen Flow Lead Intake:** Validate duplicate email before inserting Lead; (4) **Scheduled Nightly Cleanup:** Archive stale Draft Quotes older than 90 days.',
          },
        ],
      },
    ],
    keyRules: [
      'Rule of Thumb: Changing fields on `$Record` itself? Choose **Before-Save (Fast Field Updates)**. Touching related records, sending Email Alerts, calling Subflows, or waiting on Scheduled Paths? Choose **After-Save (Actions and Related Records)**.',
      'Always define strict **Entry Conditions** on Record-Triggered Flows so they only fire when relevant fields change (`IsChanged = True`), keeping CPU usage low.',
      'Use **Flow Trigger Explorer** to inspect and set explicit Trigger Order (`1..2000`) whenever an object has more than one Record-Triggered Flow.',
    ],
    syntaxTitle: 'Flow Types & Before-Save vs After-Save Selection Matrix',
    syntaxLang: 'json',
    syntaxCode: `{\n  "Record_Triggered_Before_Save": {\n    "trigger": "Before Insert / Before Update",\n    "useFor": "Fast Field Updates on $Record itself (10x faster, 0 extra DML)",\n    "example": "Set $Record.Close_Quarter__c & Account Tier defaults before DB commit"\n  },\n  "Record_Triggered_After_Save": {\n    "trigger": "After Insert / Update / Delete",\n    "useFor": "Related Child/Parent DML, Email Alerts, Subflows, HTTP Callouts, Scheduled Paths",\n    "example": "On Closed Won -> Create Onboarding Project + Email CS Team + Schedule 30-day check-in"\n  },\n  "Screen_Flow": "Interactive Quick Action / Record Page UI Wizard (Guided Refund or Intake)",\n  "Autolaunched_Flow": "Reusable Subflow / Headless Flow invoked by Flows, Apex, or API",\n  "Schedule_Triggered_Flow": "Nightly batch over matching records (e.g., flag stale Opportunities)"\n}`,
    syntaxExplanation:
      'Choosing the right Flow Type and Save Timing before dragging elements onto the canvas prevents 90% of automation rework.',
    extraSyntaxExamples: [
      {
        title: 'Example: Coordinated Before-Save + After-Save Opportunity Flows (Ordered in Trigger Explorer)',
        language: 'json',
        code: `{\n  "object": "Opportunity",\n  "triggerExplorerOrder": [\n    {\n      "order": 10,\n      "name": "Opp_Before_Save_Standardize",\n      "type": "Fast Field Updates",\n      "logic": "Set $Record.Name = Account.Name & ' - ' & TEXT($Record.Type); compute Discount_Tier__c"\n    },\n    {\n      "order": 20,\n      "name": "Opp_After_Save_Deal_Won",\n      "type": "Actions and Related Records",\n      "entryCondition": "StageName = Closed Won (Only when updated to meet condition)",\n      "logic": "Create Onboarding_Project__c + Update Account.Customer_Status__c = Active + Email Alert + Scheduled Path (+7 Days Survey)"\n    }\n  ]\n}`,
        explanation:
          'Trigger Order values (`10`, `20`) in Flow Trigger Explorer leave room to insert future flows cleanly (`15`) without renumbering.',
      },
    ],
    company: 'GlobalScale SaaS',
    scenarioProblem:
      'Teams placed Screen Flows where background triggers were needed, built slow After-Save Flows for simple field defaults, and had 4 Record-Triggered Flows on Opportunity fighting over execution order.',
    scenarioSolution:
      'Standardized Before-Save Flows for all `$Record` field defaults, After-Save Flows with Scheduled Paths for onboarding projects, a Screen Flow Quick Action for Guided Deal Approvals, and explicit Trigger Orders (`10`, `20`) in Flow Trigger Explorer.',
    scenarioOutcome:
      'Cut save CPU time by 74%, eliminated race conditions between flows, and boosted rep adoption via guided Screen Flows.',
    demoSteps: [
      'Open Setup -> Flows -> New Flow and compare all Flow Type cards.',
      'Build a Before-Save Record-Triggered Flow updating `$Record.Description` without an Update Records element.',
      'Open Setup -> Flow Trigger Explorer -> Select `Opportunity` -> Inspect Trigger Orders.',
    ],
    mistakes: [
      'Putting an `Update Records` element at the end of a Before-Save Flow when simply modifying `$Record` via `Assignment` commits automatically.',
      'Trying to use `Scheduled Paths` inside a Before-Save Flow or when "Every time a record is updated" is selected without "Only when updated to meet condition".',
    ],
    interviewQ1: [
      'When should you choose a Before-Save Flow vs an After-Save Flow?',
      'Choose Before-Save (Fast Field Updates) whenever updating fields on the triggering `$Record` itself (runs before DB commit with zero extra DML/SOQL, 10x faster). Choose After-Save when you need `$Record.Id`, create/update related records, send Email Alerts, call Subflows, or run Scheduled Paths.',
    ],
    interviewQ2: [
      'What are the 4 main Flow types an Admin uses daily?',
      'Record-Triggered Flows (automatic database events), Screen Flows (interactive UI wizards), Schedule-Triggered Flows (recurring batch jobs), and Autolaunched Flows (headless Subflows/API-invoked flows).',
    ],
    interviewQ3: [
      'How does Flow Trigger Explorer help manage complex orgs?',
      'It visualizes every Record-Triggered Flow per object grouped by Before-Save and After-Save and lets admins assign Trigger Orders (`1–2000`) so multiple flows execute deterministically.',
    ],
    assignmentTask:
      'Design a 4-Flow Automation Architecture for a SaaS company using 1 Before-Save Flow, 1 After-Save Flow (with Scheduled Path), 1 Screen Flow Quick Action, and 1 Schedule-Triggered Flow—ordered in Flow Trigger Explorer.',
    deliverable: 'Flow Types & Trigger Explorer Architecture Spec.',
  },
  {
    id: 'adm-flow-elements',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 13,
    title: 'Module 13: Flow Elements, Variables, Loops, Debugging & Limits',
    estimatedMinutes: 60,
    level: 'Intermediate',
    summary:
      'Build production-grade, bulkified Flows using Data Elements (`Get`, `Create`, `Update`, `Delete Records`), Logic Elements (`Decision`, `Assignment`, `Loop`), Resources (`Variables`, `Collection Variables`, `Formula Resources`), `Fault Paths`, `Debugging`, Governor Limits, and Best Practices.',
    topicGroups: [
      {
        heading: 'Data Elements (SOQL & DML Operations)',
        items: [
          {
            topic: 'Get Records',
            detail:
              'Queries Salesforce objects using filter conditions, sort order, and either **Only the first record** or **All records** (automatically creating a Record Collection Variable). Consumes 1 SOQL query per execution. Example: Get all `Contact` records where `AccountId = {!$Record.Id}`.',
          },
          {
            topic: 'Create Records',
            detail:
              'Inserts either one new record (using separate fields or a single Record variable) or an entire **Record Collection Variable** in a single bulkified DML call. Example: Insert `colOnboardingTasks` containing 5 generated Tasks after Loop finishes.',
          },
          {
            topic: 'Update Records',
            detail:
              'Updates `$Record`, filtered records matching conditions, or a prepared **Record Collection Variable**. Example: Update all Contacts stored in `colContactsToUpdate` outside a Loop in 1 DML statement.',
          },
          {
            topic: 'Delete Records',
            detail:
              'Moves specific records or an entire Record Collection matching filter criteria into the Recycle Bin. Example: Delete expired `Temp_Quote_Item__c` records created over 30 days ago.',
          },
        ],
      },
      {
        heading: 'Logic Elements & Flow Resources',
        items: [
          {
            topic: 'Decision',
            detail:
              'Conditional branching element (`If / Else-If / Default Outcome`) evaluating each outcome top-down using resource comparisons or Formulas. Example: Route `High Value` (`Amount >= 100000`) to VP Approval vs `Default Outcome` to Standard Flow.',
          },
          {
            topic: 'Assignment',
            detail:
              'Modifies variable values (`Equals`, `Add`, `Subtract`, `Add At Start`) in memory without touching the database. Crucial inside Loops for setting `LoopItem.Field = Value` and using **Add** to push `LoopItem` into a Collection Variable.',
          },
          {
            topic: 'Loop',
            detail:
              'Iterates one item at a time through a Collection Variable (`First item to last` or reversed), exposing `Current Item from Loop`. **Golden Rule:** NEVER place `Get`, `Create`, `Update`, or `Delete Records` inside a Loop—use `Assignment` inside, then 1 DML element after the Loop!',
          },
          {
            topic: 'Variables',
            detail:
              'Typed memory containers (`Text`, `Number`, `Currency`, `Date`, `Boolean`, `Record`) storing single values during the interview. Mark **Available for input** to receive parameters from Lightning Pages/Parent Flows, and **Available for output** to return results from Subflows.',
          },
          {
            topic: 'Collection Variables',
            detail:
              'List variables created by checking **"Allow multiple values (collection)"** (storing multiple IDs, Text strings, or Records). Pair with **Collection Filter** and **Collection Sort** elements to filter/sort lists in memory with ZERO extra SOQL!',
          },
          {
            topic: 'Formula resources',
            detail:
              'Calculated Flow resources returning Text, Number, Date, DateTime, or Boolean using `$Record`, Variables, and Salesforce functions (`{!$Record.Amount} * 0.90`, `ADDMONTHS(TODAY(), 12)`). Great for dynamic dates, clean record names, and Decision checks.',
          },
        ],
      },
      {
        heading: 'Fault Paths, Debugging, Flow Limits & Best Practices',
        items: [
          {
            topic: 'Fault paths',
            detail:
              'Red error-handling connectors attached to `Get`, `Create`, `Update`, `Delete`, or `Action` elements. Instead of crashing with `"An unhandled fault has occurred"`, the Fault Path catches `{!$Flow.FaultMessage}` to email Admins, log an `Error_Log__c` record, or show a friendly Screen error.',
          },
          {
            topic: 'Debugging',
            detail:
              'Flow Builder’s **Debug** tool steps through elements live, inspecting every variable, SOQL/DML step, and Decision outcome. Always enable **"Run flow in rollback mode"** when testing DML so test records roll back cleanly. Pair with automated **Flow Tests** (assertions) for regression safety.',
          },
          {
            topic: 'Flow limits',
            detail:
              'Key per-transaction Governor Limits shared with Apex: **100 SOQL queries**, **150 DML statements**, **50,000 retrieved SOQL rows**, **10,000 DML rows**, **10s CPU time**, **2,000 executed Flow elements** per interview, and **250,000 Schedule-Triggered Flow interviews / 24 hours**.',
          },
          {
            topic: 'Flow best practices',
            detail:
              '(1) Never put SOQL (`Get`) or DML (`Create`/`Update`/`Delete`) inside a Loop; (2) Use `Assignment` + Collection Variables outside Loops; (3) Add **Fault Paths** on all Data/Action elements; (4) Use **Entry Conditions** & Custom Permission bypasses (`$Permission.Bypass_Flows`); (5) Modularize shared logic into **Subflows**; (6) Build **Flow Tests** before deploying.',
          },
          {
            topic: 'Real-world Flow scenarios',
            detail:
              '**Bulk Contact Address Sync:** Trigger on Account `BillingCountry` change -> `Get Records` (all Contacts) -> `Decision` (null check!) -> `Loop` -> `Assignment` (set `MailingCountry` + `Add` to `colContactsToUpdate`) -> `Update Records (colContactsToUpdate)` + `Fault Path` calling `Error_Log_Subflow`.',
          },
        ],
      },
    ],
    keyRules: [
      'NEVER put `Get Records`, `Create Records`, `Update Records`, or `Delete Records` inside a `Loop`—stage modifications in a Record Collection Variable via `Assignment` and run ONE DML element after the Loop.',
      'Always check if a `Get Records` collection is NOT empty (via `Decision`) before running `Update Records` or entering heavy branches, and attach `Fault Paths` to every DML/Action node.',
      'Remember Flow shares the single-transaction Governor Limits (`100 SOQL`, `150 DML`, `2,000 executed elements` per interview).',
    ],
    syntaxTitle: 'Example 1: Bulkified Loop + Assignment + Collection + Fault Path Pattern',
    syntaxLang: 'json',
    syntaxCode: `{\n  "flow": "Account_Sync_Contacts_After_Save",\n  "resources": {\n    "varContacts": "Record Collection (from Get Records)",\n    "colContactsToUpdate": "Record Collection (Allow multiple values = true)",\n    "frmCleanCountry": "Formula Resource: UPPER(TRIM({!$Record.BillingCountry}))"\n  },\n  "steps": [\n    "1. Get Records -> Fetch all Contacts where AccountId = {!$Record.Id} -> store in varContacts",\n    "2. Decision -> Is varContacts Is Null = FALSE?",\n    "3. Loop over varContacts (CurrentItem)",\n    "4. Assignment (Inside Loop) -> CurrentItem.MailingCountry = {!frmCleanCountry} | colContactsToUpdate ADD CurrentItem",\n    "5. After Last Item -> Update Records (colContactsToUpdate) [1 DML total!]",\n    "6. Fault Path (Red Connector on Update Records) -> Email Admin with {!$Flow.FaultMessage}"\n  ]\n}`,
    syntaxExplanation:
      'Even if an Account has 200 Contacts and 200 Accounts update via Data Loader, Salesforce bulkifies interviews cleanly with 1 SOQL and 1 DML.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Flow Governor Limits & Resource Cheat Sheet',
        language: 'json',
        code: `{\n  "governorLimitsPerTransaction": {\n    "maxSOQLQueries": 100,\n    "maxDMLStatements": 150,\n    "maxSOQLRowsRetrieved": 50000,\n    "maxDMLRowsProcessed": 10000,\n    "maxCPUWaitTime": "10,000 ms (Synchronous)",\n    "maxExecutedElementsPerInterview": 2000\n  },\n  "resourceTips": {\n    "Variable": "Check Available for input/output for Subflows & Lightning Pages",\n    "Collection_Variable": "Combine with Collection Filter & Collection Sort to avoid extra Get Records",\n    "Formula_Resource": "Calculate dynamic dates/strings without cluttering Assignment nodes",\n    "Debug_Rollback_Mode": "Simulates full Create/Update/Delete execution safely without saving test rows"\n  }\n}`,
        explanation:
          'Keep every loop below 2,000 executed elements total and eliminate in-loop SOQL/DML so bulk batches never hit governor limits.',
      },
    ],
    company: 'FinPulse Payments',
    scenarioProblem:
      'A junior admin put `Get Records` and `Update Records` inside a Flow Loop iterating over Invoice Line Items, causing `Too many DML statements: 151` and unhandled crash screens when 20+ lines existed.',
    scenarioSolution:
      'Refactored to 1 `Get Records` before the Loop, used `Collection Filter` + `Assignment` inside the Loop to add rows to `colLinesToUpdate`, moved `Update Records` outside the Loop, added a `Fault Path`, and verified with Debug Rollback Mode + a Flow Test.',
    scenarioOutcome:
      'Reduced DML statements from 151+ down to 1 and eliminated unhandled user errors completely.',
    demoSteps: [
      'Create a Record Collection Variable (`colToUpdate`) and a Formula Resource inside the Flow Toolbox.',
      'Wire `Get Records` → `Decision` (null check) → `Loop` → `Assignment` (update field + Add to Collection) → `Update Records`.',
      'Attach a `Fault Path` on `Update Records`, click **Debug** with **Rollback Mode**, and create a **Flow Test**.',
    ],
    mistakes: [
      'Putting `Get Records`, `Create`, `Update`, or `Delete Records` inside a `Loop` element.',
      'Forgetting to `Add` the modified `Loop.CurrentItem` into a separate `colToUpdate` Collection Variable before running `Update Records` after the Loop.',
      'Not checking for empty collections or missing `Fault Paths`, leaving users with generic `"Unhandled Fault"` popups.',
    ],
    interviewQ1: [
      'How do you bulkify a Flow that updates child records inside a Loop?',
      'Never run `Update Records` inside the Loop. Instead, use an `Assignment` element inside the Loop to set fields on `Loop.CurrentItem` and `Add` it to a new Record Collection Variable, then run ONE `Update Records` element after the Loop finishes.',
    ],
    interviewQ2: [
      'What happens if a Flow loops over 1,000 records with 3 elements inside the loop body?',
      'It executes `3 × 1,000 = 3,000` elements, which exceeds Salesforce’s **2,000 executed Flow elements per interview** limit and throws a runtime error. Filter the collection first or delegate heavy batches to Apex/Batch Apex.',
    ],
    interviewQ3: [
      'How do Fault Paths and Debug Rollback Mode improve Flow reliability?',
      'A Fault Path catches runtime database or callout errors cleanly to log `{!$Flow.FaultMessage}` or show friendly guidance; Debug Rollback Mode lets admins test DML paths end-to-end without leaving test data in the database.',
    ],
    assignmentTask:
      'Build a bulkified Flow Blueprint that queries child Assets (`Get Records`), filters active ones (`Collection Filter`), loops with `Assignment` + Formula resource to extend warranty dates, commits 1 `Update Records` outside the loop, and handles errors via a `Fault Path`.',
    deliverable: 'Bulkified Flow Design & Limits Verification Sheet.',
  },
  {
    id: 'adm-approval',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 14,
    title: 'Module 14: Approval Processes',
    estimatedMinutes: 50,
    level: 'Intermediate',
    summary:
      'Automate multi-step executive sign-offs using Approval Processes, Entry Criteria, Approval Steps, Approver Routing & Hierarchy, Initial Submission Actions, Final Approval/Rejection Actions, and Recall Actions.',
    topicGroups: [
      {
        heading: 'Core Approval Lifecycle & Routing',
        items: [
          {
            topic: 'Approval Process',
            detail:
              'A declarative governance workflow automating how records (Opportunities, Quotes, Expenses, Leave Requests) are submitted, locked, reviewed step-by-step, and finalized with a complete audit trail in the Approval History related list. Example: Route every `Opportunity` with `Discount__c > 15%` through Manager and VP Finance sign-off.',
          },
          {
            topic: 'Entry Criteria',
            detail:
              'Filter conditions (point-and-click criteria or a Formula) deciding WHICH records are allowed to enter the Approval Process. Only the first active Approval Process whose Entry Criteria match runs when a user or Flow clicks Submit. Example: `AND(ISPICKVAL(StageName, "Proposal"), Discount__c > 0.15)`.',
          },
          {
            topic: 'Approval Steps',
            detail:
              'Ordered review stages executed sequentially (`Step 1`, `Step 2`, `Step 3`). Each step defines its own **Step Criteria** ("All records should enter this step" vs "Enter if Discount > 30%") and what happens if criteria are NOT met (`Approve record`, `Reject record`, or `Go to next step`). Example: Step 1 goes to Sales Manager for all discounts `> 15%`; Step 2 routes to VP Finance ONLY if `Discount__c > 30%`.',
          },
          {
            topic: 'Approver',
            detail:
              'Specifies WHO reviews each step: (1) Submitter’s **Manager** (or custom User Hierarchy field); (2) **Queue** (any member can claim/approve); (3) **Related User** field on the record (`Deal_Desk_Lead__c`); (4) **Manually chosen** by submitter; or (5) Multiple Approvers with **First Response** (any 1 approves) vs **Unanimous** (all must approve) + **Delegated Approver** coverage during PTO.',
          },
          {
            topic: 'Approval hierarchy',
            detail:
              'Vertical chain of command driven by the `Manager` standard User field or a custom Hierarchical Relationship field (`Finance_Approver__c`) on User—enabling multi-tier escalation where `Rep → Regional Manager → VP Sales → CFO` approve sequentially as amounts scale.',
          },
        ],
      },
      {
        heading: 'Submission, Finalization & Recall Actions',
        items: [
          {
            topic: 'Initial Submission Actions',
            detail:
              'Executed immediately when a record enters the process—ALWAYS includes automatic **Record Locking** (preventing edits while pending) plus Field Updates, Email Alerts, Tasks, or Outbound Messages. Example: Lock the Opportunity, set `Approval_Status__c = "Pending"`, and email the assigned Manager.',
          },
          {
            topic: 'Final Approval Actions',
            detail:
              'Executed after the final required step clicks **Approve**. Admins decide whether to **Unlock** the record or **Keep Locked** (so only Admins can touch approved pricing), update `Approval_Status__c = "Approved"`, and notify the Owner/Finance team.',
          },
          {
            topic: 'Final Rejection Actions',
            detail:
              'Executed immediately when any Approver clicks **Reject** (note: Step-level rejection can either send back 1 step or trigger Final Rejection directly). Typically **Unlocks** the record so the rep can fix pricing, sets `Approval_Status__c = "Rejected"`, and sends a rejection Email Alert.',
          },
          {
            topic: 'Recall actions',
            detail:
              'Triggered when the submitter (if `"Allow submitters to recall approval requests"` is enabled) or Admin pulls back a pending submission before decision. **Unlocks** the record, sets `Approval_Status__c = "Recalled"`, and cancels pending approval items.',
          },
        ],
      },
    ],
    keyRules: [
      'ALWAYS lock records on Initial Submission and decide carefully whether Final Approval unlocks or keeps the record locked to prevent post-approval tampering.',
      'Step Rejection behavior can return to the previous step or jump straight to Final Rejection Actions; Approval Steps run strictly in sequential numeric order.',
      'Auto-submit records cleanly without forcing users to click a button by invoking the `Submit for Approval` Core Action inside an After-Save Record-Triggered Flow.',
    ],
    syntaxTitle: 'Example 1: Two-Tier Discount Approval Process Lifecycle',
    syntaxLang: 'json',
    syntaxCode: `{\n  "processName": "Opportunity_Discount_SignOff",\n  "entryCriteria": "AND(ISPICKVAL(StageName, 'Proposal'), Discount__c > 0.15)",\n  "initialSubmissionActions": [\n    "Lock Record (Submitter cannot edit)",\n    "Field Update: Approval_Status__c = 'Pending'",\n    "Email Alert: Notify Submitter Receipt"\n  ],\n  "approvalSteps": [\n    {\n      "step": 1,\n      "name": "Regional Manager Review",\n      "criteria": "All records enter step",\n      "approver": "Automatically assign using User Manager field",\n      "elseAction": "N/A"\n    },\n    {\n      "step": 2,\n      "name": "VP Finance Executive Sign-Off",\n      "criteria": "Discount__c > 0.30",\n      "elseIfCriteriaFalse": "Approve Record immediately",\n      "approver": "Queue: Finance_Approvers (First Response) OR VP_Finance__c"\n    }\n  ],\n  "finalApprovalActions": ["Keep Record Locked", "Field Update: Approval_Status__c = 'Approved'", "Email Alert: Deal Approved"],\n  "finalRejectionActions": ["Unlock Record for Edits", "Field Update: Approval_Status__c = 'Rejected'", "Email Alert: Revise Pricing"],\n  "recallActions": ["Unlock Record", "Field Update: Approval_Status__c = 'Recalled'"]\n}`,
    syntaxExplanation:
      'Every phase—Initial Submission, Step Escalation, Final Approval, Final Rejection, and Recall—has dedicated Record Lock and Field Update controls.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Auto-Submitting into an Approval Process from Flow Builder',
        language: 'json',
        code: `{\n  "flow": "Opp_Auto_Submit_Discount_After_Save",\n  "entryCondition": "Discount__c > 0.15 AND ISCHANGED(Discount__c)",\n  "actionElement": {\n    "coreAction": "Submit for Approval",\n    "recordId": "{!$Record.Id}",\n    "approvalProcessNameOrId": "Opportunity_Discount_SignOff",\n    "submissionComments": "Auto-submitted because discount exceeded 15% threshold."\n  }\n}`,
        explanation:
          'Pairing an After-Save Record-Triggered Flow with the Submit for Approval action removes manual clicks and enforces compliance.',
      },
    ],
    company: 'Zenith Enterprise Cloud',
    scenarioProblem:
      'Reps bypassed discount policies by reducing discounts after manager sign-off or forgetting to click "Submit for Approval" entirely, while finance directors got flooded with routine 16% deals.',
    scenarioSolution:
      'Built a 2-step Approval Process with Entry Criteria (`Discount__c > 15%`), Step 1 Manager Hierarchy, Step 2 VP Finance (`> 30%`, otherwise auto-approve), Final Approval permanent record lock, Recall actions, and a Flow `Submit for Approval` trigger.',
    scenarioOutcome:
      'Cut average approval turnaround from 3 days to 4 hours, reduced VP Finance review noise by 68%, and eliminated post-approval margin leakage.',
    demoSteps: [
      'Open Setup -> Approval Processes -> Create New Approval Process (Standard Setup Wizard).',
      'Configure Entry Criteria, Initial Submission Actions (Lock + Field Update), and 2 Approval Steps with `Manager` hierarchy.',
      'Configure Final Approval, Final Rejection, and Recall Actions, then test Submit, Approve, Reject, and Recall on a sample record.',
    ],
    mistakes: [
      'Leaving Final Approval Actions unlocked so reps can increase discounts AFTER managers sign off.',
      'Setting Step 2 criteria to `Discount > 30%` and accidentally choosing "Reject record" instead of "Approve record" when Step 2 criteria evaluate to false (causing 16–30% deals approved in Step 1 to be auto-rejected!).',
    ],
    interviewQ1: [
      'What happens when a record is in an Approval Process and an Approver clicks Reject?',
      'Salesforce executes any Step-level Rejection Actions (either stepping back 1 step or proceeding to Final Rejection), runs the **Final Rejection Actions** (typically unlocking the record and setting Status = Rejected), and closes the approval request.',
    ],
    interviewQ2: [
      'What is the difference between "First Response" and "Unanimous" when assigning multiple Approvers?',
      'With **First Response**, the step resolves as soon as any ONE assigned approver clicks Approve/Reject; with **Unanimous**, ALL assigned approvers must approve before advancing (and a single rejection rejects immediately).',
    ],
    interviewQ3: [
      'Why must you be careful with the "Else" setting on conditional Approval Steps (like Step 2 > 30%)?',
      'If Step 1 approved a 20% discount and Step 2 only applies to `> 30%`, choosing "Reject record" if criteria are false would wrongly reject the 20% deal—you must choose **Approve record** so Step 1’s approval stands.',
    ],
    assignmentTask:
      'Design a 3-tier Expense Approval Process specifying Entry Criteria, Approval Hierarchy, Initial Submission Lock, Step Conditions + Else actions, Final Approval/Rejection/Recall actions, and Delegated Approvers.',
    deliverable: 'Approval Governance State Matrix.',
  },
  {
    id: 'adm-reports-dashboards',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 15,
    title: 'Module 15: Salesforce Reports',
    estimatedMinutes: 50,
    level: 'Beginner',
    summary:
      'Build real-time CRM analytics with Report Basics, Standard & Custom Report Types, Tabular, Summary, Matrix, and Joined Reports, Filters & Filter Logic, Grouping, Summary Fields & Formulas, Charts, Report Folders, and Folder Access Security.',
    topicGroups: [
      {
        heading: 'Report Basics, Report Types & All 4 Formats',
        items: [
          {
            topic: 'Report basics',
            detail:
              'A Report is a real-time query over Salesforce records formatted into rows, groupings, totals, and charts. Reports ALWAYS enforce the running user’s OWD, Role Hierarchy, Sharing Rules, and Field-Level Security. Example: View all Open Opportunities closing this quarter sorted by Amount.',
          },
          {
            topic: 'Report types',
            detail:
              'Defines WHICH objects and fields are available in a Report. **Standard Report Types** are auto-generated for standard/custom objects (`Opportunities`, `Cases`). **Custom Report Types** (Setup -> Report Types) chain up to **4 object levels** supporting `WITH` (inner join) or `WITH OR WITHOUT` (outer join, e.g., `"Accounts with or without Open Cases"`) and pull related fields via Lookup.',
          },
          {
            topic: 'Tabular reports',
            detail:
              'Simple flat spreadsheet-style list of rows with **no groupings** or subtotals—fastest for mailing lists, account directories, and CSV exports. Can power Dashboard Tables/Charts ONLY if a **Row Limit** (e.g., Top 10 Deals) is set. Example: Top 10 Highest-Value Open Deals.',
          },
          {
            topic: 'Summary reports',
            detail:
              'Groups rows vertically by up to **3 fields** (e.g., `Owner` → `StageName`), displays subtotals and grand totals, and powers standard Bar, Column, Donut, and Funnel charts. Example: Pipeline Revenue grouped by `StageName` with Sum of `Amount`.',
          },
          {
            topic: 'Matrix reports',
            detail:
              'Two-dimensional cross-tab grid grouping data by **BOTH rows and columns** (up to 2 row + 2 column groupings) to compare totals across two axes at once. Example: Revenue by `Lead Source` (rows) × `Close Month` (columns).',
          },
          {
            topic: 'Joined reports',
            detail:
              'Combines up to **5 separate Report Blocks** across different Report Types sharing a common object/field (such as `Account`) side-by-side in one view. Example: View `Account` with Block 1 = Open Opportunities, Block 2 = Open Support Cases, and Block 3 = Active Contracts together.',
          },
        ],
      },
      {
        heading: 'Filters, Grouping, Summary Fields, Charts & Folder Access',
        items: [
          {
            topic: 'Filters',
            detail:
              'Narrow records using Standard Filters (`Show Me: My / All Opportunities`, `Date Range: Current FQ`), Field Filters (`Amount >= 50000`), and **Cross Filters** evaluating child relationships (`Accounts WITHOUT Opportunities` where `CloseDate = LAST_90_DAYS`).',
          },
          {
            topic: 'Filter logic',
            detail:
              'Combines numbered Field Filters with explicit `AND`, `OR`, and `NOT` parentheses instead of default all-AND matching. Example: `(1 AND 2) OR (3 AND NOT 4)` finds Enterprise West deals OR high-priority Escalations not yet closed.',
          },
          {
            topic: 'Grouping',
            detail:
              'Organize Summary/Matrix reports by Picklists, Owners, **Bucket Fields** (on-the-fly tiers like `Small < $25k`, `Mid`, `Enterprise` without creating custom fields!), or Dates (`Calendar Month`, `Fiscal Quarter`) to reveal patterns.',
          },
          {
            topic: 'Summary fields',
            detail:
              'Aggregations displayed in group headers and grand totals: `Sum`, `Average`, `Min`, `Max`, `Unique Count` (`Account Name`), **Row-Level Formulas** (per-row math like `CloseDate - CreatedDate`), and **Summary Formulas** (`AMOUNT:SUM / PARENTGROUPVAL(AMOUNT:SUM, GRAND_SUMMARY)` for % of Total).',
          },
          {
            topic: 'Charts',
            detail:
              'Visualizations (Horizontal/Vertical Bar, Stacked Column, Line, Donut, Funnel, Scatter) attached directly to Summary or Matrix reports—click **"Add Chart"** once at least 1 grouping exists.',
          },
          {
            topic: 'Report folders',
            detail:
              'Governance containers storing Reports (`Private Reports` visible only to you, `Public Reports` visible to all, and custom shared folders like `Executive Sales Analytics`, `EMEA Support`) with support for nested subfolders.',
          },
          {
            topic: 'Report access',
            detail:
              'Controlled at the **Folder level** using three access tiers—**Viewer** (run & view), **Editor** (view, edit, save), and **Manager** (view, edit, delete & share folder)—assigned to Users, Roles, Roles & Subordinates, or Public Groups. Remember: Folder access lets users open the report, while **Record/Field Security** still hides rows/columns they don’t own!',
          },
        ],
      },
    ],
    keyRules: [
      'A Report ALWAYS shows only records the running user can see via OWD, Role Hierarchy, and Sharing Rules—having `Manager` access on a Report Folder does NOT bypass `OWD = Private`.',
      'Use **Summary** or **Matrix** reports for Charts and Dashboards; **Tabular** reports only work in Dashboard components if a **Row Limit** is specified.',
      'Use **Cross Filters** (`Accounts WITHOUT Cases`) or **Custom Report Types** (`WITH OR WITHOUT`) whenever standard inner-join reports miss parent records lacking children.',
    ],
    syntaxTitle: 'Example 1: Report Formats, Filter Logic & Cross-Filter Patterns',
    syntaxLang: 'json',
    syntaxCode: `{\n  "Tabular": "Flat rows (Exports, Top 10 Deals with Row Limit = 10)",\n  "Summary": "Group by StageName -> Sum(Amount), UniqueCount(AccountId) + Funnel Chart",\n  "Matrix": "Rows: Owner | Columns: CloseDate (Fiscal Quarter) -> Sum(Amount)",\n  "Joined": "Common Field = Account -> Block 1: Opportunities | Block 2: Cases | Block 3: Contracts",\n  "FilterLogicExample": {\n    "1": "StageName equals Closed Won",\n    "2": "Amount >= 100000",\n    "3": "Account.Support_Tier__c equals Platinum",\n    "logic": "(1 AND 2) OR 3"\n  },\n  "CrossFilterExample": "Accounts WITHOUT Opportunities (CloseDate = LAST_12_MONTHS)"\n}`,
    syntaxExplanation:
      'Choosing the right Report Format + Filter Logic + Cross Filter answers complex business questions declaratively without exporting to Excel.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Summary Formula (% of Grand Total) & Folder Access Matrix',
        language: 'json',
        code: `{\n  "summaryFormula": {\n    "name": "Percent_Of_Total_Pipeline",\n    "format": "Percent",\n    "formula": "AMOUNT:SUM / PARENTGROUPVAL(AMOUNT:SUM, GRAND_SUMMARY)"\n  },\n  "bucketField": {\n    "sourceField": "Opportunity.Amount",\n    "buckets": ["SMB (< 25k)", "Mid-Market (25k-100k)", "Enterprise (>= 100k)"]\n  },\n  "reportFolderAccess": {\n    "Executive_Sales_Folder": {\n      "PublicGroup_SalesReps": "Viewer (Can run & filter)",\n      "Role_SalesManagers": "Editor (Can customize & save)",\n      "PublicGroup_RevOps": "Manager (Can rename, delete & share folder)"\n    }\n  }\n}`,
        explanation:
          '`PARENTGROUPVAL()` computes group share of totals cleanly, Bucket Fields group without custom fields, and Folder Access secures report governance.',
      },
    ],
    company: 'Horizon SaaS',
    scenarioProblem:
      'RevOps exported 3 spreadsheets every week to find "Accounts with zero Open Opportunities", compute % share by sales stage, and combine Open Cases alongside Deals per Account.',
    scenarioSolution:
      'Built a Custom Report Type (`Accounts with or without Opportunities`), a Cross-Filter churn report, a Summary Report with Bucket Fields + `PARENTGROUPVAL()` Summary Formula + Chart, a Joined Report combining Opps & Cases, and locked folders with Viewer/Editor/Manager permissions.',
    scenarioOutcome:
      'Eliminated 6 hours of weekly Excel VLOOKUP work and delivered live self-serve executive reporting.',
    demoSteps: [
      'Create a Summary Report on Opportunity grouped by `StageName` and add a Bucket Field + Summary Formula.',
      'Add Filter Logic `(1 AND 2) OR 3`, attach a Cross Filter (`Accounts without Open Cases`), and click **Add Chart**.',
      'Switch report format to Matrix (Rows × Columns) and Joined (2 blocks), then inspect Folder Share settings (Viewer/Editor/Manager).',
    ],
    mistakes: [
      'Storing team reports inside "Private Reports" so teammates receive `"Insufficient Privileges"` or cannot find the report.',
      'Trying to add a Chart to a Tabular report without adding at least 1 row grouping first.',
      'Assuming `Viewer` vs `Manager` folder permission overrides OWD record visibility (it only controls report metadata access!).',
    ],
    interviewQ1: [
      'What are the 4 Salesforce Report formats and when do you use each?',
      'Tabular (flat ungrouped rows/exports), Summary (vertical groupings + subtotals + charts), Matrix (2D row & column grid), and Joined (up to 5 multi-object blocks sharing a common field side-by-side).',
    ],
    interviewQ2: [
      'When do you need a Custom Report Type vs a Cross Filter?',
      'Use a **Cross Filter** (`Accounts WITHOUT Opportunities`) to include/exclude parent rows based on child conditions; use a **Custom Report Type** when you need `A with or without B` columns side-by-side, up to 4 object levels, or custom lookup columns.',
    ],
    interviewQ3: [
      'Explain the 3 levels of Report Folder Access.',
      '**Viewer** can run and view reports; **Editor** can view, edit, and save reports in the folder; **Manager** can do all of that PLUS rename, delete, and manage sharing on the folder itself.',
    ],
    assignmentTask:
      'Build a Reporting Specification containing 1 Tabular Top-10 Report, 1 Bucketed Summary Report with `% of Total` Summary Formula + Chart, 1 Matrix Report, 1 Joined Report, and a Folder Access Plan.',
    deliverable: 'Salesforce Reporting Architecture Pack.',
  },
  {
    id: 'adm-dashboards',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 16,
    title: 'Module 16: Salesforce Dashboards',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Design executive visual Dashboards using the 12-column grid, Dashboard Components (Charts, Lightning Tables, Gauges, Metrics), Global Dashboard Filters, Static Running User security vs Dynamic Dashboards, and Scheduled Subscriptions.',
    topicGroups: [
      {
        heading: 'Dashboard Basics & Visual Components',
        items: [
          {
            topic: 'Dashboard basics',
            detail:
              'A real-time visual canvas arranged on a responsive **12-column grid** displaying up to **20 components**, each backed by a Source Report (Summary, Matrix, Joined, or Row-Limited Tabular). Supports light/dark themes, component drill-downs to source reports, and automated **Refresh Subscriptions**.',
          },
          {
            topic: 'Dashboard components',
            detail:
              'Individual visual tiles dragging data from a Source Report onto the Dashboard grid. Each component configures Display Units (`Shortened Number: $2.4M`), Max Values Displayed, Sort Order, Custom Links, and Color Themes.',
          },
          {
            topic: 'Charts',
            detail:
              'Multi-series visualizations: **Horizontal/Vertical Bar & Column**, **Stacked Bar/Column**, **Line & Cumulative Line** (revenue pacing over time), **Donut**, **Funnel** (stage-to-stage conversion drop-off), and **Scatter** charts.',
          },
          {
            topic: 'Tables',
            detail:
              '**Lightning Table** components render multi-column ranked lists (e.g., Top 10 Accounts by Pipeline or Overdue VIP Cases) directly on the Dashboard with conditional cell highlighting (red/amber/green) and Chatter profile photos.',
          },
          {
            topic: 'Gauge',
            detail:
              'Arc speedometer measuring progress toward a target using **Min**, **Breakpoint 1 (Red → Yellow)**, **Breakpoint 2 (Yellow → Green)**, and **Max**. Example: Q4 Quota Gauge (`$0` min, `$500k` red-to-yellow, `$800k` yellow-to-green, `$1.0M` max target).',
          },
          {
            topic: 'Metrics',
            detail:
              'Single large-number KPI callout tiles highlighting one critical Grand Total (e.g., `"$3.8M Open Pipeline"` or `"14 Breached SLA Cases"`) with optional conditional color thresholds for instant red-alert visibility.',
          },
        ],
      },
      {
        heading: 'Dashboard Filters, Dynamic Dashboards & Running User Security',
        items: [
          {
            topic: 'Dashboard filters',
            detail:
              'Up to **3 global dropdown filters** at the top of a Dashboard (e.g., `Region = NA / EMEA / APAC`, `Close Date = This Quarter / Next Quarter`, `Industry`) that dynamically slice ALL compatible components—saving admins from cloning separate dashboards per region!',
          },
          {
            topic: 'Running user',
            detail:
              'Every **Static Dashboard** executes its underlying Source Reports as ONE designated **Running User** (`"View Dashboard As: Me"` or `"Another person"`). **Crucial Security Impact:** Every viewer with Dashboard Folder access sees aggregated numbers calculated under the Running User’s visibility—even if viewers have `OWD = Private` and cannot open the underlying records on click!',
          },
          {
            topic: 'Dynamic dashboards',
            detail:
              'Configured under Dashboard Properties → **`View Dashboard As: The dashboard viewer`** (and optionally `"Let dashboard viewers choose whom they view the dashboard as"`). Each user automatically sees ONLY their own accessible records matching OWD/Role Hierarchy! Subject to edition caps (**up to 5 in Enterprise Edition, 10 in Unlimited Edition**).',
          },
        ],
      },
    ],
    keyRules: [
      'NEVER set a System Administrator or VP as the Running User of a Static Dashboard if viewers should only see their own private deals—use a **Dynamic Dashboard** instead.',
      'Watch Dynamic Dashboard edition quotas (**5 max in Enterprise**, **10 in Unlimited**); reuse one Dynamic Dashboard across all reps rather than wasting slots.',
      'Dynamic Dashboards CANNOT be scheduled for automated email Subscriptions directly—use Static Dashboards (or individual Report Subscriptions) for scheduled executive emails.',
    ],
    syntaxTitle: 'Example 1: Executive Revenue Dashboard Component & Filter Blueprint',
    syntaxLang: 'json',
    syntaxCode: `{\n  "dashboardTitle": "Global Sales & Quota Command Center",\n  "grid": "12-Column Responsive Layout (Max 20 Components)",\n  "globalFilters": [\n    "Filter 1: Opportunity.Region__c (All, North America, EMEA, APAC)",\n    "Filter 2: Opportunity.CloseDate (Current FQ, Next FQ, Current FY)",\n    "Filter 3: Account.Type (Enterprise, Mid-Market)"\n  ],\n  "components": [\n    { "type": "Metric", "source": "Open_Pipeline_Summary", "metric": "SUM(Amount)", "thresholds": "<500k Red | >=1M Green" },\n    { "type": "Gauge", "source": "Closed_Won_QTD", "segments": "0 -> 500k (Red) -> 800k (Yellow) -> 1M (Green)" },\n    { "type": "Funnel Chart", "source": "Pipeline_By_Stage", "measure": "SUM(Amount)" },\n    { "type": "Lightning Table", "source": "Top_10_Open_Deals_Tabular_Limit10", "columns": ["Account", "Owner", "Amount", "CloseDate"] }\n  ]\n}`,
    syntaxExplanation:
      'Combining Metric KPIs, Quota Gauges, Stage Funnels, Lightning Tables, and 3 Global Filters turns raw reports into an interactive command center.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Running User (Static) vs Dynamic Dashboard Security Comparison',
        language: 'json',
        code: `{\n  "Static_Dashboard_Running_User": {\n    "setting": "View Dashboard As: VP of Global Sales",\n    "behavior": "Every viewer sees ALL global deals aggregated under VP visibility (cached once)",\n    "useCase": "Company-wide public leaderboards or executive KPI rollups where aggregate visibility is intentional",\n    "limitation": "Clicking into source report still blocks private rows per viewer’s OWD"\n  },\n  "Dynamic_Dashboard": {\n    "setting": "View Dashboard As: The dashboard viewer",\n    "behavior": "Runs live as EACH logged-in user respecting their own OWD, Role Hierarchy & Sharing Rules",\n    "useCase": "Personal Sales Rep Home Page ('My Pipeline vs My Quota')",\n    "editionLimits": "Enterprise = 5 max · Unlimited = 10 max (Cannot schedule email subscriptions)"\n  }\n}`,
        explanation:
          'Understanding when a Static Running User risks data leakage vs when Dynamic Dashboards are mandatory is a top Salesforce Admin exam topic.',
      },
    ],
    company: 'GlobalScale SaaS',
    scenarioProblem:
      'Sales reps saw confidential enterprise deals in a VP-owned Static Dashboard, regional managers had 6 cloned dashboards for NA/EMEA/APAC, and executives wanted a visual quota gauge.',
    scenarioSolution:
      'Converted the rep dashboard to a **Dynamic Dashboard** (`View Dashboard As: The dashboard viewer`), consolidated 6 regional dashboards into 1 using **Dashboard Filters** (`Region__c`, `CloseDate`), and built Metric, Gauge, Funnel Chart, and Lightning Table widgets.',
    scenarioOutcome:
      'Closed the data-visibility leak, cut dashboard maintenance by 83%, and kept Enterprise Dynamic Dashboard usage at 2/5.',
    demoSteps: [
      'Open Analytics -> Dashboards -> New Dashboard -> Add Metric, Gauge (set Breakpoints), Funnel Chart, and Lightning Table components.',
      'Add 2 Dashboard Filters (`Stage` and `Close Date`) and test filtering components dynamically.',
      'Open Properties (Gear Icon) -> Compare **View Dashboard As** (Me vs Another Person vs The Dashboard Viewer).',
    ],
    mistakes: [
      'Using a Static Dashboard with a System Admin as Running User for private sales commissions—exposing confidential totals to all viewers.',
      'Trying to add email Subscriptions to a Dynamic Dashboard (Salesforce blocks Subscriptions on Dynamic Dashboards because each viewer has different data).',
      'Trying to add a Dashboard Filter on a field that doesn’t exist in one of the underlying source reports without checking component compatibility.',
    ],
    interviewQ1: [
      'What is the Running User in a Salesforce Dashboard and why is it a security concern?',
      'The Running User determines whose security permissions (OWD, Role Hierarchy, Sharing Rules) execute the dashboard’s source reports. If a System Admin or VP is set as the Running User on a Static Dashboard, every viewer sees aggregated totals from private records they don’t own.',
    ],
    interviewQ2: [
      'When should you use a Dynamic Dashboard, and what are its limitations?',
      'Use a Dynamic Dashboard (`View Dashboard As: The dashboard viewer`) when each user must see only their own accessible records in one shared dashboard. Limitations: capped by edition (5 in Enterprise, 10 in Unlimited) and cannot be scheduled for email subscriptions.',
    ],
    interviewQ3: [
      'How many Dashboard Filters can you add, and what is the difference between a Gauge and a Metric component?',
      'You can add up to **3 Dashboard Filters** per dashboard. A **Metric** displays one single KPI number, while a **Gauge** plots a value along a target range with Red/Yellow/Green breakpoints against a Min and Max goal.',
    ],
    assignmentTask:
      'Design a Dual-Dashboard Analytics Suite: (1) an Executive Static Command Center (Running User = CRO) with Metric, Quota Gauge, Funnel Chart, Lightning Table, and 3 Global Filters; and (2) a Rep Personal Dynamic Dashboard.',
    deliverable: 'Dashboard Wireframe & Running User Security Matrix.',
  },
  {
    id: 'adm-sales-cloud',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 17,
    title: 'Module 17: Sales Cloud — Lead-to-Opportunity & Campaigns',
    estimatedMinutes: 50,
    level: 'Intermediate',
    summary:
      'Master the front half of the Sales Cloud revenue pipeline: Campaigns → Leads → Lead Conversion → Account + Contact + Opportunity → Opportunity Stages & Sales Processes, complete with real-world examples and field mapping.',
    topicGroups: [
      {
        heading: 'Top-of-Funnel: Campaigns, Leads & Lead Conversion',
        items: [
          {
            topic: 'Campaigns',
            detail:
              'Track marketing initiatives (Webinars, Google Ads, Trade Shows, Email Blasts), associate prospects as **Campaign Members** (Leads or Contacts with statuses like `Sent`, `Responded`), and measure **Campaign Influence** ROI against won Opportunities. Example: A `"Dreamforce 2026 Booth"` Campaign tracks 420 scanned Leads and attributes `$680,000` in Closed Won Opportunities.',
          },
          {
            topic: 'Leads',
            detail:
              'Unqualified inbound prospects combining both Person + Company fields (`FirstName`, `LastName`, `Company`, `Email`, `LeadSource`, `Status = Open / Working / Qualified`) until Sales validates BANT (Budget, Authority, Need, Timeline). Leads stay isolated from clean customer Accounts until converted. Example: A website demo form creates a Lead via Web-to-Lead and routes it to the `EMEA_SDR_Queue` via **Lead Assignment Rules**.',
          },
          {
            topic: 'Lead conversion',
            detail:
              'Atomically transforms a qualified Lead into **3 linked records**: (1) an **Account** (organization, or matched to an existing Account), (2) a **Contact** (the person), and (3) an optional **Opportunity** (the revenue deal). Custom Lead fields carry over automatically via **Map Lead Fields** (`Lead.Target_Seats__c → Opportunity.Seat_Count__c`). Example: Converting `Priya Nair @ FinEdge Corp` creates Account `FinEdge Corp`, Contact `Priya Nair`, and Opportunity `FinEdge - 250 Licenses`.',
          },
          {
            topic: 'Lead Assignment Rules',
            detail:
              'Evaluate incoming Leads top-down (only **1 rule active** at a time) to assign Ownership to regional Users or Queues automatically based on Country, Industry, or Employee Count.',
          },
        ],
      },
      {
        heading: 'Core Sales Objects: Accounts, Contacts & Opportunities',
        items: [
          {
            topic: 'Accounts',
            detail:
              'Customer, Prospect, Partner, or Competitor organizations (or **Person Accounts** for B2C individuals) acting as the 360° parent hub for Contacts, Opportunities, Cases, Quotes, Orders, and Contracts. Supports Account Hierarchies (`ParentId`) for global parent-subsidiary trees. Example: `Acme Global (Parent)` links to `Acme UK` and `Acme APAC`.',
          },
          {
            topic: 'Contacts',
            detail:
              'Individual stakeholders working at Accounts—linked to specific deals via **Opportunity Contact Roles** (`Decision Maker`, `Economic Buyer`, `Champion`, `Evaluator`) and optionally linked to secondary organizations via **Contacts to Multiple Accounts**. Example: `Priya Nair` is marked `Economic Buyer` on a `$150k` deal while serving as an advisor on a partner Account.',
          },
          {
            topic: 'Opportunities',
            detail:
              'Revenue deals in motion tracking `Amount`, `CloseDate`, `StageName`, `Probability %`, `ForecastCategory`, `NextStep`, and **Sales Path** key fields/guidance. Once won or lost, Opportunities drive revenue analytics and Forecasting. Example: `"FinEdge Enterprise Expansion"` moves from `Qualification` ($150k, 20%) to `Closed Won` ($150k, 100%).',
          },
          {
            topic: 'Opportunity stages',
            detail:
              'Picklist values representing deal progression—e.g., `Prospecting (10%)` → `Qualification (25%)` → `Proposal/Price Quote (60%)` → `Negotiation (80%)` → `Closed Won (100%)` / `Closed Lost (0%)`. Every Stage maps to a **Type** (`Open`, `Closed/Won`, `Closed/Lost`), default **Probability %**, and **Forecast Category** (`Pipeline`, `Best Case`, `Commit`, `Closed`). **Sales Processes** paired with **Record Types** control which Stages appear for New Business vs Renewal deals.',
          },
        ],
      },
    ],
    keyRules: [
      'Complete Sales Process Flow: `Campaign → Lead → Lead Conversion → Account + Contact + Opportunity → Products → Price Book → Quote → Closed Won / Closed Lost`.',
      'Always configure **Map Lead Fields** BEFORE activating new custom Lead fields so vital qualification data transfers into Account, Contact, and Opportunity on conversion.',
      'Control Opportunity Stages via **Sales Processes** bound to Opportunity Record Types—never edit Stage visibility directly on a Record Type.',
    ],
    syntaxTitle: 'Example 1: Complete Sales Cloud End-to-End Flow & Conversion Mapping',
    syntaxLang: 'json',
    syntaxCode: `{\n  "endToEndPipeline": [\n    "1. Campaign: 'Q4 Cloud Webinar' captures Lead (Priya Nair @ FinEdge)",\n    "2. Lead Assignment Rule: Region = EMEA -> Assign to EMEA_Sales_Queue",\n    "3. Lead Conversion (Atomic): Creates Account (FinEdge) + Contact (Priya Nair) + Opportunity (FinEdge - Annual SaaS)",\n    "4. Opportunity Stages: Prospecting (10%) -> Qualification (25%) -> Proposal (60%) -> Negotiation (80%) -> Closed Won (100%)",\n    "5. Products & Quotes (Next Module): Add Pricebook -> Products -> Synced Quote PDF -> Closed Won / Closed Lost"\n  ],\n  "leadFieldMapping": {\n    "Lead.Budget_Tier__c": "Account.Budget_Tier__c",\n    "Lead.Seat_Count__c": "Opportunity.Estimated_Seats__c",\n    "Lead.Preferred_Channel__c": "Contact.Preferred_Channel__c"\n  }\n}`,
    syntaxExplanation:
      'Lead Conversion preserves full attribution from the originating Campaign all the way through to Closed Won Opportunity revenue.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Opportunity Stages, Sales Processes & Forecast Category Mapping',
        language: 'json',
        code: `{\n  "New_Business_Sales_Process": [\n    { "stage": "Prospecting", "prob": "10%", "forecast": "Pipeline" },\n    { "stage": "Discovery & Demo", "prob": "30%", "forecast": "Pipeline" },\n    { "stage": "Proposal / Quote", "prob": "60%", "forecast": "Best Case" },\n    { "stage": "Legal & Negotiation", "prob": "85%", "forecast": "Commit" },\n    { "stage": "Closed Won", "prob": "100%", "forecast": "Closed" },\n    { "stage": "Closed Lost", "prob": "0%", "forecast": "Omitted" }\n  ],\n  "Renewal_Sales_Process": [\n    "Renewal Scheduled (20%)", "Quote Sent (60%)", "Closed Won (100%)", "Churned / Closed Lost (0%)"\n  ]\n}`,
        explanation:
          'Separating New Business vs Renewal into distinct Sales Processes keeps Sales Path concise and Forecasting accurate.',
      },
    ],
    company: 'Stratos Cloud Corp',
    scenarioProblem:
      'Marketing leads sat unworked in a generic inbox, custom Lead qualification notes vanished after conversion, and Renewal reps had to click through irrelevant New Business cold-prospecting stages.',
    scenarioSolution:
      'Configured Campaign Influence tracking, active Lead Assignment Rules, Custom Lead Field Mappings into Account/Contact/Opportunity, Opportunity Contact Roles, and separate New Business vs Renewal Sales Processes + Record Types.',
    scenarioOutcome:
      'Lead response time dropped from 18 hours to 12 minutes and Campaign-to-Closed-Won ROI became 100% traceable.',
    demoSteps: [
      'Create a Campaign and add a Lead as a Campaign Member (`Status = Responded`).',
      'Inspect Setup -> Object Manager -> Lead -> Fields & Relationships -> Map Lead Fields.',
      'Convert the Lead into Account + Contact + Opportunity, assign an Opportunity Contact Role, and advance Opportunity Stages along Path.',
    ],
    mistakes: [
      'Creating duplicate Accounts/Contacts by forgetting to check existing matching Accounts during Lead Conversion.',
      'Trying to hide Opportunity Stages inside Record Type settings instead of creating a separate **Sales Process** first.',
    ],
    interviewQ1: [
      'Walk through the complete Salesforce Sales Cloud lifecycle from Lead to Closed Won.',
      'A prospect enters via a **Campaign** as a **Lead**. Once qualified, **Lead Conversion** atomically creates/links an **Account**, **Contact**, and **Opportunity**. Sales then selects a **Price Book**, adds **Products**, sends a **Quote**, and progresses **Opportunity Stages** to **Closed Won** or **Closed Lost**.',
    ],
    interviewQ2: [
      'What records are created when you convert a Lead, and how do custom fields transfer?',
      'Lead Conversion creates (or links) an **Account** and **Contact**, plus an optional **Opportunity**. Custom Lead fields transfer automatically ONLY if mapped beforehand under **Map Lead Fields**.',
    ],
    interviewQ3: [
      'How do you show different Opportunity Stages for New Business vs Renewals?',
      'Create two **Sales Processes** choosing the exact Stage values for each, then bind each Sales Process to a distinct Opportunity **Record Type**.',
    ],
    assignmentTask:
      'Configure the front-half Sales Cloud architecture: 1 Campaign hierarchy, 2 Lead Assignment Rules, Map Lead Fields across Account/Contact/Opportunity, and 2 Sales Processes with Opportunity Stages & Contact Roles.',
    deliverable: 'Lead-to-Opportunity & Sales Process Design Spec.',
  },
  {
    id: 'adm-sales-pricing',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 18,
    title: 'Module 18: Sales Cloud — Products, Price Books, Quotes & Forecasting',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Complete the Lead-to-Cash revenue cycle with Products (`Product2`), Standard vs Custom Price Books (`PricebookEntry`), Opportunity Products, Quotes & PDF Syncing, Orders, and Collaborative Forecasting.',
    topicGroups: [
      {
        heading: 'Products, Price Books & Opportunity Line Items',
        items: [
          {
            topic: 'Products',
            detail:
              'The master catalog of goods or services (`Product2`) your company sells—storing `Product Name`, `Product Code (SKU)`, `Product Family`, `Description`, and `Active` flag. Products are global catalog items, not tied to a single currency until priced in a Price Book. Example: `CRM Enterprise License (SKU: CRM-ENT-01)` and `Onboarding Package (SKU: PRO-ONB-01)`.',
          },
          {
            topic: 'Price Books',
            detail:
              'Catalogs assigning currency-specific prices (`PricebookEntry`) to Products. Every org has **1 Standard Price Book** (the master list price) plus unlimited **Custom Price Books** for regions, partners, or enterprise tiers (`EMEA Price Book`, `Non-Profit Price Book`). **Crucial Rule:** A Product MUST have an active Standard Price BEFORE it can be added to any Custom Price Book! Example: Standard List Price = `$120/user`; Partner Price Book = `$90/user`.',
          },
          {
            topic: 'Opportunity Products',
            detail:
              'Line items (`OpportunityLineItem`) linking an Opportunity’s chosen Price Book entries with `Quantity`, `UnitPrice (Sales Price)`, `Discount`, and calculated `TotalPrice`. Adding Products automatically locks and rolls up the Opportunity’s `Amount` field (`SUM(TotalPrice)`).',
          },
        ],
      },
      {
        heading: 'Quotes, Syncing, Orders & Forecasting',
        items: [
          {
            topic: 'Quotes',
            detail:
              'Formal customer price proposals created directly from an Opportunity (`Quote` + `QuoteLineItem`), supporting multiple competing proposals per deal (`Quote A: 1-Year`, `Quote B: 3-Year`), **Quote Templates** for branded PDF generation, and **Start Sync** (`IsSyncing`) so whichever Quote the customer accepts updates Opportunity Products and `Amount` bi-directionally. Example: Syncing `Quote v3 (10% Discount)` updates the Opportunity `Amount` automatically.',
          },
          {
            topic: 'Orders & Contracts',
            detail:
              'Turn Closed Won Opportunities/Quotes into legal **Contracts** and **Orders** (`Draft` → `Activated`) tracking billed line items, fulfillment dates, and ERP invoice integration.',
          },
          {
            topic: 'Forecasting',
            detail:
              'Collaborative Forecasts aggregate Opportunity Amounts (or Product Family/Splits) up the **Role Hierarchy** or Territory tree grouped by **Forecast Category** (`Pipeline`, `Best Case`, `Commit`, `Closed`), allowing managers to apply forecast adjustments and compare against assigned **Quotas**.',
          },
        ],
      },
    ],
    keyRules: [
      'A Product CANNOT be added to any Custom Price Book until it first has an active Standard Price in the Standard Price Book (per currency in multi-currency orgs).',
      'Only ONE Quote per Opportunity can be **Syncing** at a time; starting Sync on Quote B automatically stops Sync on Quote A.',
      'Once Products are added to an Opportunity, the Opportunity `Amount` becomes read-only and equals the sum of its `OpportunityLineItem` totals.',
    ],
    syntaxTitle: 'Example 1: Product → Price Book → Opportunity Product → Synced Quote Lifecycle',
    syntaxLang: 'json',
    syntaxCode: `{\n  "1_Product": { "Name": "Salesforce Academy Seat", "ProductCode": "SFA-PRO", "IsActive": true },\n  "2_StandardPriceBook": { "Pricebook": "Standard Price Book", "Currency": "USD", "ListPrice": 100.00 },\n  "3_CustomPriceBook": { "Pricebook": "Enterprise Volume Tier", "Currency": "USD", "ListPrice": 80.00 },\n  "4_OpportunityLineItem": { "Quantity": 50, "SalesPrice": 80.00, "CalculatedAmount": 4000.00 },\n  "5_Quotes": [\n    { "name": "Q-001 (Monthly)", "syncing": false, "total": 4500 },\n    { "name": "Q-002 (Annual 10% Off)", "syncing": true, "total": 3600 }\n  ],\n  "6_Result": "Opportunity.Amount auto-syncs to $3,600 -> Generate PDF -> Stage = Closed Won"\n}`,
    syntaxExplanation:
      'Price Books enforce standardized pricing while Quote Syncing keeps multiple proposal revisions cleanly isolated until the customer chooses one.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Collaborative Forecasting Categories & Quota Rollup',
        language: 'json',
        code: `{\n  "forecastHierarchy": "West AE -> Regional Sales Director -> VP North America",\n  "forecastCategories": {\n    "Pipeline": "Early-stage deals (Prospecting / Qualification)",\n    "Best_Case": "Strong upside deals (Proposal / Price Quote)",\n    "Commit": "High-confidence deals expected this quarter (Negotiation)",\n    "Closed": "Booked revenue (Closed Won)"\n  },\n  "quotaAttainmentFormula": "Closed_Won_Revenue / Assigned_Quarterly_Quota"\n}`,
        explanation:
          'Mapping every Opportunity Stage to the right Forecast Category gives leadership real-time visibility from Pipeline through Closed.',
      },
    ],
    company: 'CloudScale Licensing',
    scenarioProblem:
      'Sales reps typed custom prices into Opportunity `Amount` manually, emailed outdated Word docs instead of synced Quotes, and ran into errors trying to add new SKUs directly into the EMEA Price Book.',
    scenarioSolution:
      'Enforced `Product2` + Standard Price Book entry first, built Regional Custom Price Books, enabled Quotes with branded PDF Templates + `Start Sync`, and rolled out Collaborative Forecasting.',
    scenarioOutcome:
      'Eliminated pricing mismatches between Quotes and Opportunities and cut Quote-to-Close turnaround by 35%.',
    demoSteps: [
      'Create a Product (`Product2`), click **Add Standard Price**, then add it to an `Enterprise` Custom Price Book.',
      'Open an Opportunity -> Choose Price Book -> Add Products -> Generate Quote #1 and Quote #2 -> Click **Start Sync** on Quote #2 and Create PDF.',
      'Open Setup -> Forecasts Settings to inspect Forecast Categories and Manager Adjustments.',
    ],
    mistakes: [
      'Trying to add a Product directly into a Custom Price Book without adding a Standard Price first.',
      'Editing Opportunity Products while the wrong Quote is synced—causing confusion when old Quote prices overwrite Opportunity totals.',
    ],
    interviewQ1: [
      'Why do you get an error adding a Product to an EMEA Custom Price Book?',
      'Because every Product must first have an active `PricebookEntry` in the **Standard Price Book** (for that currency) before it can be added to any Custom Price Book.',
    ],
    interviewQ2: [
      'What happens when you click "Start Sync" on a Quote?',
      'Quote Line Items and Opportunity Products synchronize bi-directionally so any edits to line items or discounts on either record immediately update the other (and only 1 Quote can sync per Opportunity).',
    ],
    interviewQ3: [
      'What happens to the Opportunity Amount field after you add Products?',
      'Opportunity `Amount` becomes read-only and automatically equals the sum of all `TotalPrice` values on its Opportunity Products.',
    ],
    assignmentTask:
      'Build a Quote-to-Cash Pricing Spec: 3 Products, 1 Standard Price Book, 2 Custom Price Books (USD & EUR), 2 competing Quotes demonstrating `Start Sync`, and a Forecast Category mapping table.',
    deliverable: 'Products, Price Books & Quote Sync Guide.',
  },
  {
    id: 'adm-service-cloud',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 19,
    title: 'Module 19: Service Cloud Administration',
    estimatedMinutes: 55,
    level: 'Intermediate',
    summary:
      'Build a high-velocity customer support center covering Cases, complete Case Lifecycle, Case Assignment Rules, Case Queues, Case Escalation Rules, Email-to-Case, Web-to-Case, Knowledge, Service Console, Omni-Channel basics, Entitlements, and Milestones.',
    topicGroups: [
      {
        heading: 'Case Intake, Lifecycle & Routing Automation',
        items: [
          {
            topic: 'Cases',
            detail:
              'The central Service Cloud ticket object (`Case`) capturing customer issues via `CaseNumber`, `Subject`, `Status`, `Priority`, `Origin` (`Email`, `Web`, `Phone`, `Chat`), `ContactId`, `AccountId`, and **Support Processes** (controlling Status values per Case Record Type). Example: `Case #000482 — "SSO Login Timeout" (Priority: High, Origin: Email)`.',
          },
          {
            topic: 'Case lifecycle',
            detail:
              'End-to-end journey of a support ticket: **1. Intake** (`Email-to-Case` / `Web-to-Case` / Phone) → **2. Auto-Response & Assignment** (routed to a Queue or Specialist) → **3. Agent Triage in Service Console** (`New → Working`, checking Knowledge & SLAs) → **4. Escalation / Swarming** (if SLA nears breach) → **5. Resolution & Closure** (`Closed`, Customer Survey sent).',
          },
          {
            topic: 'Case assignment',
            detail:
              '**Case Assignment Rules** evaluate incoming Cases top-down (only **1 active rule** at a time) to route ownership to the right User or Queue automatically based on criteria like Product, Country, or Priority. Example: Entry 1 routes `Priority = Urgent` to `VIP_Tier2_Queue`; Entry 2 routes `Type = Billing` to `Billing_Queue`.',
          },
          {
            topic: 'Case queues',
            detail:
              'Holding containers (`Queues`) that own unassigned Cases until an agent claims a ticket from a List View or **Omni-Channel** pushes it to an available agent automatically. Example: `Tier1_Support_Queue` holds incoming web tickets shared by 15 support agents.',
          },
          {
            topic: 'Case escalation',
            detail:
              '**Case Escalation Rules** monitor open Cases against Business Hours and time thresholds (`Age Over`, measured from `CreatedDate` or `LastModifiedDate`). If a Case remains unresolved past the threshold, Salesforce automatically reassigns it to a Tier-2 Queue/Manager and sends an escalation Email Alert. Example: Escalate any `High` priority Case open for `> 4 Business Hours` to the Support Manager.',
          },
        ],
      },
      {
        heading: 'Omnichannel Intake, Knowledge, Console & Routing',
        items: [
          {
            topic: 'Email-to-Case',
            detail:
              'Automatically converts customer emails sent to support addresses (`support@company.com`) into Salesforce Cases—capturing attachments, populating `ContactId` by email match, and threading customer/agent replies onto the exact same Case using **Email Threading Tokens**. **On-Demand Email-to-Case** runs completely in Salesforce’s cloud (handles attachments up to 25 MB, no local agent needed).',
          },
          {
            topic: 'Web-to-Case',
            detail:
              'Generates embeddable HTML forms for public websites allowing customers to submit support tickets directly into Salesforce (up to **5,000 Cases per 24 hours**), complete with **Google reCAPTCHA v2** spam filtering and immediate **Auto-Response Rules** sending confirmation emails.',
          },
          {
            topic: 'Knowledge',
            detail:
              'Built-in searchable Knowledge Base (`Knowledge__kav`) supporting Article Record Types (FAQ, How-To, Troubleshooting), **Data Categories** (`Product / Region`), Draft → Publish approval flows, one-click **Attach Article to Case**, and public sharing via Experience Cloud self-service portals.',
          },
          {
            topic: 'Service Console',
            detail:
              'Split-screen Lightning workspace engineered for high-volume agents: **Workspace Tabs & Sub-tabs** (view Account + multiple Cases simultaneously without losing context), **Highlights Panel**, **Knowledge Sidebar**, **Macros** (1-click repetitive actions), **Quick Text**, and bottom **Utility Bar** (Phone CTI, Omni-Channel, History).',
          },
          {
            topic: 'Omni-Channel basics',
            detail:
              'Real-time push routing engine that replaces manual queue cherry-picking by pushing Cases, Live Chats, and Messaging directly to available agents inside the Service Console Utility Bar based on **Presence Status** (`Available - Cases`), **Routing Configurations** (Queue Priority & Capacity Weight, e.g., Case = 2 units out of 10 max capacity), and **Skills-Based Routing**.',
          },
          {
            topic: 'Entitlements & Milestones (SLAs)',
            detail:
              '**Entitlements** verify customer support contract tiers (e.g., Gold 24/7 vs Silver 9–5), while **Entitlement Processes + Milestones** display live countdown timers on the Case page (e.g., `"First Response: 30m"` and `"Resolution: 8h"`) with Warning and Violation actions tied to Business Hours.',
          },
        ],
      },
    ],
    keyRules: [
      'Only **ONE Case Assignment Rule**, **ONE Case Auto-Response Rule**, and **ONE Case Escalation Rule** can be active in an org at a time.',
      'Always link **Business Hours** and **Holidays** to Escalation Rules and Entitlement Milestones so weekends and holidays don’t trigger false SLA breaches.',
      'Use **On-Demand Email-to-Case** (cloud-hosted) unless security policy strictly demands keeping email attachments inside your firewall (legacy Email-to-Case Agent).',
    ],
    syntaxTitle: 'Example 1: End-to-End Case Lifecycle, Assignment, Escalation & Omni-Channel Flow',
    syntaxLang: 'json',
    syntaxCode: `{\n  "1_Intake": ["On-Demand Email-to-Case (support@acme.com)", "Web-to-Case Form (<=5000/day + reCAPTCHA)"],\n  "2_AutoResponse": "Active Auto-Response Rule emails 'Case #000482 Received' template",\n  "3_Assignment": "Active Case Assignment Rule -> Priority = High -> Routes to Tier2_Support_Queue",\n  "4_OmniChannel": {\n    "PresenceStatus": "Available - Cases",\n    "Capacity": "Agent Max = 10 units | High Case = 5 units | Standard Case = 2 units",\n    "PushAction": "Auto-pops Case tab in Service Console"\n  },\n  "5_EscalationAndSLA": "Age Over 4 Business Hours -> Escalation Rule notifies Support Manager + Milestone Warning at 80%",\n  "6_Resolution": "Agent attaches Knowledge Article -> Runs 'Close & Survey' Macro -> Status = Closed"\n}`,
    syntaxExplanation:
      'Service Cloud coordinates intake, queue assignment, real-time Omni-Channel capacity push, Knowledge deflection, and SLA escalation seamlessly.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Web-to-Case HTML Intake + Case Escalation Criteria',
        language: 'json',
        code: `{\n  "WebToCase_Config": {\n    "dailyLimit": "5,000 cases / 24 hours (overflow queued via email alert if exceeded)",\n    "spamProtection": "Enable reCAPTCHA v2 API Key Pair",\n    "defaultOrigin": "Web"\n  },\n  "Case_Escalation_Entry": {\n    "criteria": "Status NOT EQUAL Closed AND Priority EQUALS High",\n    "businessHours": "Use Case Business Hours (Mon-Fri 08:00-18:00)",\n    "ageOverTrigger": "4 Hours from CreatedDate",\n    "escalationActions": ["Reassign to Tier2_Escalations_Queue", "Email Alert to VP Support"]\n  }\n}`,
        explanation:
          'Business Hours ensure an evening ticket created at 5:55 PM doesn’t falsely escalate overnight before support opens.',
      },
    ],
    company: 'CareFirst Telehealth',
    scenarioProblem:
      'Customer emails piled up without tracking, reps cherry-picked easy Web-to-Case tickets leaving urgent outages untouched for 12 hours, and agents lacked reusable troubleshooting guides.',
    scenarioSolution:
      'Launched On-Demand Email-to-Case + Web-to-Case (with reCAPTCHA), Case Assignment Rules routing into Tier-1/Tier-2 Queues, Omni-Channel Queue Routing (`Capacity = 6`, `Case = 2`), Business-Hours Case Escalation Rules, Knowledge Sidebar, and Service Console Macros.',
    scenarioOutcome:
      'First-response SLA compliance jumped from 62% to 97.4% and average handle time fell by 28%.',
    demoSteps: [
      'Create 2 Case Queues (`Tier1_Queue`, `Escalations_Queue`) and configure 1 active Case Assignment Rule.',
      'Configure an active Case Escalation Rule with Business Hours and Age Over threshold.',
      'Inspect Setup -> Email-to-Case & Web-to-Case settings, then open **Service Console** via App Launcher to view Knowledge, Macros, and the Omni-Channel Utility Bar.',
    ],
    mistakes: [
      'Confusing **Auto-Response Rules** (immediate confirmation email sent to customer upon intake) with **Escalation Rules** (reassignment/alerts when a Case sits open too long).',
      'Overloading agents in Omni-Channel by assigning Work Item Capacity = 1 with Max Capacity = 20, or forgetting to assign the Omni-Channel Presence Status to agents’ Profiles/Permission Sets.',
    ],
    interviewQ1: [
      'Walk through the difference between Case Assignment Rules, Escalation Rules, and Auto-Response Rules.',
      '**Auto-Response Rules** send an instant confirmation email to the customer when a Web/Email Case arrives; **Assignment Rules** route initial ownership to the right User or Queue; **Escalation Rules** monitor open Cases over time and escalate/notify if unresolved past an Age Over threshold.',
    ],
    interviewQ2: [
      'What is Omni-Channel and how does Queue-Based Capacity routing work?',
      'Omni-Channel automatically pushes queued Cases/Chats to logged-in agents based on their **Presence Status** and available **Capacity** (e.g., if max capacity is 10 and each Case consumes 2 units, an agent receives up to 5 simultaneous Cases instead of cherry-picking easy ones).',
    ],
    interviewQ3: [
      'What is the daily limit for Web-to-Case and how do Email-to-Case replies match existing Cases?',
      'Web-to-Case supports up to **5,000 Cases per day** (use reCAPTCHA to stop spam). Email-to-Case matches replies back onto the original Case automatically using Lightning **Email Threading Tokens** (`Ref:...`) embedded in email headers/body.',
    ],
    assignmentTask:
      'Design a complete Service Cloud Blueprint covering On-Demand Email-to-Case, Web-to-Case, 3 Case Queues, Assignment & Escalation Rules (with Business Hours), Knowledge Data Categories, Service Console layout, and Omni-Channel Capacity config.',
    deliverable: 'Service Cloud Case Lifecycle & Omni-Channel Spec.',
  },
  {
    id: 'adm-app-builder',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 20,
    title: 'Module 20: Lightning App Builder',
    estimatedMinutes: 40,
    level: 'Beginner',
    summary:
      'Design tailored Lightning Apps, App Pages, Home Pages, and Record Pages with Dynamic Forms, Dynamic Actions, Custom Buttons/Links, Page Layout Assignments, Related Lists, and Lightning Components.',
    topicGroups: [
      {
        heading: 'Lightning Apps & Page Types',
        items: [
          {
            topic: 'Lightning Apps',
            detail:
              'Cohesive collections of Tabs, Brand colors/logos, Navigation Style (Standard vs Console), and Utility Bar tools tailored per department under App Manager.',
          },
          {
            topic: 'App Pages',
            detail:
              'Standalone custom Lightning pages added directly to the Navigation Bar or Salesforce Mobile App displaying dashboards, reports, and flows—not tied to a single record.',
          },
          {
            topic: 'Home Pages',
            detail:
              'Role/Profile-specific landing pages showing Today’s Events, Tasks, Key Deals, Assistant, and embedded Screen Flows.',
          },
          {
            topic: 'Record Pages',
            detail:
              'Customizable object detail layouts built with Tabs, Accordions, Highlights Panel, Related Lists, Path, and Component Visibility filters—activated at **Org Default**, **App Default**, or **App + Record Type + Profile**.',
          },
        ],
      },
      {
        heading: 'Dynamic Forms, Actions & Layouts',
        items: [
          {
            topic: 'Dynamic Forms',
            detail:
              'Upgrade Record Details into individual Field & Field Section components directly inside Lightning App Builder, allowing conditional visibility per field (e.g., show `Loss_Reason__c` ONLY when `Stage = Closed Lost`) and Desktop/Mobile column optimization.',
          },
          {
            topic: 'Dynamic Actions',
            detail:
              'Configure Highlights Panel buttons directly in Lightning App Builder with per-action **Visibility Filters** (e.g., hide "Submit for Approval" once `Status = Approved` or show "Refund" only to Finance).',
          },
          {
            topic: 'Custom Buttons',
            detail:
              'Record/List buttons launching URLs, Screen Flows, or Quick Actions directly from the Highlights Panel or Related List headers.',
          },
          {
            topic: 'Custom Links',
            detail:
              'URL links embedded in Page Layout sections passing record merge fields (`{!Account.Name}`) to external portals, ERP dashboards, or reports.',
          },
          {
            topic: 'Page Layout Assignment',
            detail:
              'Matrix inside Object Manager mapping which classic Page Layout applies for each `Profile × Record Type` combination (also governs Related Lists when Dynamic Related Lists aren’t used).',
          },
          {
            topic: 'Related Lists',
            detail:
              'Child record sections (`Contacts`, `Opportunities`, `Files`) displayed via **Related List - Single** or **Dynamic Related List - Single** (supporting filtering & sorting directly in App Builder!).',
          },
          {
            topic: 'Lightning Components',
            detail:
              'Reusable Standard, Custom (LWC/Aura), and AppExchange UI blocks dragged onto Lightning Pages with `@api` design properties and Visibility Rules.',
          },
        ],
      },
    ],
    keyRules: [
      'Page Activation specificity order: `App + Record Type + Profile` overrides `App Default`, which overrides `Org Default`.',
      'Combine Dynamic Forms + Dynamic Actions to dramatically reduce the total number of separate Page Layouts you maintain.',
    ],
    syntaxTitle: 'Lightning Page Activation & Dynamic Visibility Rules',
    syntaxLang: 'json',
    syntaxCode: `{\n  "activationPriority": ["App + Record Type + Profile", "App Default", "Org Default"],\n  "dynamicForms": {\n    "field": "Competitor_Name__c",\n    "visibilityFilter": "Opportunity.StageName EQUALS Closed Lost"\n  },\n  "dynamicAction": {\n    "action": "Escalate_To_Legal",\n    "visibilityFilter": "Record.Amount GREATER_OR_EQUAL 100000 AND User.Profile.Name EQUALS Sales Director"\n  }\n}`,
    syntaxExplanation: 'Dynamic Forms and Dynamic Actions replace dozens of legacy Page Layouts with conditional, responsive UI rules.',
    company: 'TerraBuild Construction',
    scenarioProblem: 'Admins maintained 14 near-identical Opportunity Page Layouts just to hide 3 fields and 2 buttons for field reps vs managers.',
    scenarioSolution: 'Migrated the Record Page to Dynamic Forms + Dynamic Actions with Component Visibility filters and added a Dynamic Related List showing only Open Contracts.',
    scenarioOutcome: 'Reduced Page Layouts from 14 to 2 and improved mobile load times by 40%.',
    demoSteps: [
      'Open an Opportunity -> Gear Icon -> Edit Page to launch Lightning App Builder.',
      'Click the Record Detail component -> Upgrade Now to Dynamic Forms.',
      'Enable Dynamic Actions on the Highlights Panel and add a Component Visibility filter.',
    ],
    mistakes: [
      'Creating a Lightning Record Page and clicking Save without clicking Activate.',
      'Forgetting that Dynamic Forms availability on Mobile requires enabling Dynamic Forms on Mobile under Salesforce Mobile Settings.',
    ],
    interviewQ1: [
      'What are Dynamic Forms and what problem do they solve?',
      'Dynamic Forms let admins place individual fields and sections directly on Lightning Record Pages with conditional visibility rules, eliminating cluttered Page Layouts and layout proliferation.',
    ],
    interviewQ2: [
      'What is the difference between `Related List - Single` and `Dynamic Related List - Single`?',
      'Dynamic Related List - Single lets you filter, sort, choose visible columns, and add custom actions directly inside Lightning App Builder without editing the underlying Page Layout.',
    ],
    interviewQ3: [
      'If a Record Page has both an Org Default activation and an App + Record Type + Profile activation, which loads?',
      'The most specific assignment (`App + Record Type + Profile`) always wins.',
    ],
    assignmentTask: 'Redesign a cluttered Case Record Page using Dynamic Forms, Dynamic Actions, Accordion tabs, Form Factor filters, and a Dynamic Related List.',
    deliverable: 'Lightning Record Page Architecture Spec.',
  },
  {
    id: 'adm-productivity',
    trackId: 'administrator',
    trackTitle: 'LEVEL 2 – Salesforce Administrator',
    order: 21,
    title: 'Module 21: Productivity and Collaboration',
    estimatedMinutes: 40,
    level: 'Intermediate',
    summary:
      'Streamline team collaboration and governance using Activities, Tasks, Events, Chatter, Notes, Files, Email Templates, Calendars, Approval Processes, and Collaboration Tools.',
    topicGroups: [
      {
        heading: 'Activities, Communication & Knowledge Sharing',
        items: [
          {
            topic: 'Activities',
            detail:
              'Unified umbrella combining **Tasks** (to-dos/call logs) and **Events** (scheduled meetings), displayed chronologically inside the Lightning Activity Timeline with Open Activities vs Activity History.',
          },
          {
            topic: 'Tasks',
            detail:
              'Actionable work items assigned to a User or Queue with Due Date, Priority, Status (`Open`/`Completed`), and reminders—trackable in List Views, Kanban, and Reports.',
          },
          {
            topic: 'Events',
            detail:
              'Time-bound calendar appointments with Start/End DateTime, Location, Attendees, and automated Outlook/Google Calendar sync via Einstein Activity Capture.',
          },
          {
            topic: 'Chatter',
            detail:
              'Built-in enterprise social feed on records, groups, and profiles supporting `@mentions`, Polls, Approvals in feed, Topics (`#Q4Deal`), and Feed Tracking on up to 20 fields per object.',
          },
          {
            topic: 'Notes',
            detail:
              'Enhanced rich-text collaborative notes attachable simultaneously to multiple records (Account + Contact + Opportunity) with version history and checklist formatting.',
          },
          {
            topic: 'Files',
            detail:
              'Modern Salesforce Content (`ContentVersion` / `ContentDocument`) supporting versioning, in-browser previews, link sharing with passwords/expiration, and Libraries—replacing legacy Attachments.',
          },
          {
            topic: 'Email Templates',
            detail:
              'Reusable Lightning and Classic email layouts with Merge Fields (`{{{Recipient.FirstName}}}`), Letterheads, and dynamic attachments used across Sales emails, Flow alerts, and Approval notifications.',
          },
          {
            topic: 'Calendar',
            detail:
              'Visual daily/weekly/monthly schedule view supporting shared team calendars, Object Calendars (e.g., plotting `Opportunity.CloseDate` or `Campaign.StartDate`), and resource booking.',
          },
        ],
      },
      {
        heading: 'Approval Governance & Collaboration Suite',
        items: [
          {
            topic: 'Approval Processes',
            detail:
              'Multi-step automated sign-off workflows featuring Entry Criteria, Record Locking, Initial Submission Actions, Step Approval/Rejection Actions (Unanimous vs First Response, Delegated Approvers), Recall Actions, and Final Approval/Rejection Actions.',
          },
          {
            topic: 'Collaboration Tools',
            detail:
              'End-to-end teamwork ecosystem combining Chatter Groups (Public, Private, Unlisted), Quip/Slack Swarming integration (`Salesforce Channels`), Mobile Notifications, and Delegated Approvers.',
          },
        ],
      },
    ],
    keyRules: [
      'Use Salesforce **Files** (`ContentDocument`) rather than legacy Notes & Attachments—Files support versioning and sharing across multiple records without duplicating bytes.',
      'Always configure Initial Submission Record Locking and Final Approval/Rejection field updates in every Approval Process.',
    ],
    syntaxTitle: 'Two-Tier Discount Approval & Activity Timeline Spec',
    syntaxLang: 'json',
    syntaxCode: `{\n  "approvalProcess": "Opportunity_Discount_Approval",\n  "entryCriteria": "Discount__c > 15%",\n  "initialAction": ["Lock Record", "Set Approval_Status__c = Pending"],\n  "step1": "Manager Approval (All > 15%)",\n  "step2": "VP Finance (Only if Discount__c > 30%)",\n  "finalApproval": ["Unlock or Keep Locked for Non-Admins", "Email Template Notification", "Set Approved"]\n}`,
    syntaxExplanation: 'Record locking prevents submitters from altering approved discounts after manager sign-off.',
    company: 'Zenith Software',
    scenarioProblem: 'Sales reps emailed discount spreadsheets back and forth, increased Opportunity discounts AFTER managers clicked Approve, and lost contract attachments in personal folders.',
    scenarioSolution: 'Centralized proposals into Salesforce Files, deployed Chatter Deal Rooms + Lightning Email Templates, and enforced a 2-step Approval Process keeping approved deals locked.',
    scenarioOutcome: 'Cut deal approval turnaround from 3 days to 4 hours with zero post-approval margin leakage.',
    demoSteps: [
      'Log a Task, schedule an Event, and `@mention` a teammate in Chatter on an Opportunity.',
      'Create a Lightning Email Template with merge fields and preview it.',
      'Walk through Setup -> Approval Processes -> Standard Setup Wizard and inspect Record Locking.',
    ],
    mistakes: [
      'Leaving records unlocked on Final Approval so users edit prices after sign-off.',
      'Confusing Activity `WhoId` (Person: Lead or Contact) with `WhatId` (Entity: Account, Opportunity, Case, Custom Object).',
    ],
    interviewQ1: [
      'In Salesforce Activities (Tasks & Events), what is the difference between `WhoId` and `WhatId`?',
      '`WhoId` refers to a Person (Contact or Lead), whereas `WhatId` refers to a related non-human record (Account, Opportunity, Case, or Custom Object).',
    ],
    interviewQ2: [
      'Why are Salesforce Files preferred over legacy Attachments?',
      'Salesforce Files support document versioning, sharing across multiple records/libraries without duplicating storage, mobile previews, and password-protected public links.',
    ],
    interviewQ3: [
      'How do you automatically submit a record into an Approval Process when a field changes?',
      'Invoke the `Submit for Approval` Core Action inside an After-Save Record-Triggered Flow (or call `Approval.ProcessSubmitRequest` in Apex).',
    ],
    assignmentTask: 'Design a Deal Collaboration & Approval Blueprint covering Task/Event automation, Chatter Feed Tracking, Lightning Email Templates, Files sharing, and a 2-step Approval Process.',
    deliverable: 'Productivity & Approval Process Design Document.',
  },
];

export const FUNDAMENTALS_AND_ADMIN_MODULES: CurriculumModule[] = [
  ...FUNDAMENTALS_SEEDS.map(hydrateModule),
  ...ADMIN_SEEDS.map(hydrateModule),
];

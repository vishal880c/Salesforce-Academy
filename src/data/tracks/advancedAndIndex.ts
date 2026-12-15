import { CurriculumModule, SyntaxExample, TrackId } from '../../types/academy';
import { FUNDAMENTALS_AND_ADMIN_MODULES } from './fundamentalsAndAdmin';
import { DEV_AND_LWC_MODULES } from './devAndLwc';
import { PROMPT_BUILDER_MODULES } from './promptBuilder';

interface AdvSeed {
  id: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  customTheory?: string[];
  topicGroups?: { heading: string; points: string[] }[];
  coreConcepts: string[];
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

function hydrateAdv(s: AdvSeed): CurriculumModule {
  const defaultTheory = [
    `${s.summary} Enterprise Salesforce implementations rarely operate in isolation; ${s.title} bridges CRM data with external microservices, DevOps repositories, AI reasoning agents, and customer-facing portals.`,
    `Core architectural mechanics: ${s.coreConcepts.join(' ')}`,
    `Enterprise governance & security: ${s.keyRules.join(' ')}`,
  ];

  const topicNotes = s.topicGroups
    ? [
        ...s.topicGroups,
        { heading: 'Architectural Foundations', points: s.coreConcepts },
        { heading: 'Security & Scale Guardrails', points: s.keyRules },
      ]
    : [
        { heading: 'Architectural Foundations', points: s.coreConcepts },
        { heading: 'Security & Scale Guardrails', points: s.keyRules },
      ];

  return {
    id: s.id,
    trackId: 'advanced',
    trackTitle: 'Advanced Salesforce',
    order: s.order,
    title: s.title,
    estimatedMinutes: s.estimatedMinutes,
    level: s.level,
    introduction: `${s.summary} Mastering ${s.title} prepares you for Senior Developer, Integration Architect, and AI Specialist roles across enterprise Salesforce ecosystems.`,
    objectives: [
      `Design scalable, secure enterprise solutions utilizing ${s.title}.`,
      `Evaluate trade-offs, governor limits, authentication boundaries, and deployment pipelines for ${s.title}.`,
      `Solve architecture scenario questions and real-world integration problems involving ${s.title}.`,
    ],
    theory: s.customTheory ?? defaultTheory,
    topicNotes,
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
      title: `${s.title} Architecture Blueprint`,
      instructions: s.assignmentTask,
      expectedDeliverable: s.deliverable,
    },
    assessmentTopics: [s.title, ...s.coreConcepts.slice(0, 2)],
  };
}

const ADVANCED_SEEDS: AdvSeed[] = [
  {
    id: 'adv-rest-api',
    order: 1,
    title: 'REST API',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary: 'Salesforce REST API provides lightweight JSON/HTTP endpoints for CRUD, SOQL queries, Composite batching, and outbound `Http` callouts.',
    coreConcepts: [
      'Inbound standard endpoint pattern: `/services/data/v62.0/sobjects/Account/{Id}` with `Authorization: Bearer <token>`.',
      'Composite API (`/composite` & `/composite/tree`) combines up to 25 sub-requests into a single HTTP round-trip to conserve API limits.',
      'Outbound Apex callouts use `Http`, `HttpRequest`, and `HttpResponse` with max 100 callouts per transaction and 120s cumulative timeout.',
    ],
    keyRules: [
      'NEVER execute DML before an HTTP callout in the same transaction (`CalloutException: You have uncommitted work pending`). Run all callouts FIRST or split via Queueable!',
      'Monitor daily 24-hour API call limits via Setup -> System Overview or `Sforce-Limit-Info` response header.',
    ],
    syntaxTitle: 'Outbound Apex REST Callout',
    syntaxLang: 'apex',
    syntaxCode: `HttpRequest req = new HttpRequest();\nreq.setEndpoint('callout:Billing_API/v1/invoices/' + invoiceExtId);\nreq.setMethod('GET');\nreq.setHeader('Accept', 'application/json');\nHttpResponse res = new Http().send(req);\nif (res.getStatusCode() == 200) {\n    Map<String, Object> body = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());\n}`,
    syntaxExplanation: 'Uses `callout:Named_Credential` so authentication tokens and base URLs never appear in Apex source code.',
    company: 'CloudLedger',
    scenarioProblem: 'Mobile middleware made 12 sequential REST calls per customer sync, exhausting daily API limits.',
    scenarioSolution: 'Consolidated all 12 operations into 1 `/services/data/v62.0/composite` request with `allOrNone: true`.',
    scenarioOutcome: 'Reduced API call consumption by 91% and halved mobile sync latency.',
    demoSteps: [
      'Inspect `HttpRequest` / `HttpResponse` callout syntax.',
      'Design a `/composite/sobjects` batch request payload.',
    ],
    mistakes: [
      'Running an `insert` or `update` before `new Http().send(req)` in the same transaction.',
      'Forgetting to set `req.setTimeout(30000)` when external APIs take >10s (default timeout is 10,000ms).',
    ],
    interviewQ1: ['What causes `System.CalloutException: You have uncommitted work pending`?', 'Executing DML (or sending email/enqueuing work) BEFORE making an HTTP callout in the same transaction. Run callouts first or move callouts to Queueable/`@future(callout=true)`.'],
    interviewQ2: ['How does the Salesforce Composite API save API calls?', 'It bundles up to 25 dependent REST sub-requests (or up to 200 records via sObject Collections) inside a single HTTP API call.'],
    interviewQ3: ['When should you use Bulk API 2.0 instead of standard REST API?', 'When loading, querying, or deleting > 2,000 to millions of records asynchronously—Bulk API 2.0 handles CSV chunking and parallel processing automatically.'],
    assignmentTask: 'Write an Apex service making a POST REST callout using a Named Credential and parsing a nested JSON response into an Account update.',
    deliverable: 'Apex Callout class + `HttpCalloutMock` test.',
  },
  {
    id: 'adv-soap-api',
    order: 2,
    title: 'SOAP API',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'SOAP API enforces strict XML WSDL contracts (`Enterprise WSDL` vs `Partner WSDL`) for legacy enterprise ERP/middleware integrations.',
    coreConcepts: [
      'Enterprise WSDL is strongly typed to ONE specific org’s exact objects and fields (must regenerate when schema changes).',
      'Partner WSDL is loosely typed and metadata-agnostic—ideal for multi-org ISV apps and ETL tools like Informatica/MuleSoft.',
      'WSDL2Apex generates synchronous Apex stub classes (`WebServiceCallout.invoke`) directly from external WSDL XML.',
    ],
    keyRules: [
      'Use REST/JSON for modern microservices and mobile apps; reserve SOAP for strict XML/WSDL legacy systems (SAP, Oracle, NetSuite).',
      'Note that WSDL2Apex does not support every advanced XML schema construct (e.g., `<xsd:choice>` or multi-port WSDLs require manual cleanup).',
    ],
    syntaxTitle: 'Enterprise vs Partner WSDL Contract',
    syntaxLang: 'json',
    syntaxCode: `{\n  "EnterpriseWSDL": "Strongly typed to single org schema; breaks if custom fields added until regenerated",\n  "PartnerWSDL": "Generic sObject key-value XML; works across any org without regeneration",\n  "ApexSOAP": "expose Apex methods via webservice static keyword"\n}`,
    syntaxExplanation: 'Choosing Partner WSDL saves ISV partners from maintaining per-customer WSDL builds.',
    company: 'Titan Manufacturing',
    scenarioProblem: 'Middleware broke every time admins added a custom field to Account because it consumed the Enterprise WSDL.',
    scenarioSolution: 'Switched the middleware connector to the Partner WSDL.',
    scenarioOutcome: 'Zero integration outages during bi-weekly Salesforce schema releases.',
    demoSteps: [
      'Locate Setup -> API -> Generate Enterprise vs Partner WSDL.',
      'Review `WebServiceMock` interface for unit testing SOAP callouts.',
    ],
    mistakes: [
      'Using Enterprise WSDL for a multi-tenant SaaS connector.',
      'Trying to test WSDL2Apex callouts with `HttpCalloutMock` instead of `WebServiceMock`.',
    ],
    interviewQ1: ['What is the key difference between Enterprise WSDL and Partner WSDL?', 'Enterprise WSDL is strongly typed to a single org’s metadata; Partner WSDL is loosely typed and works across multiple orgs.'],
    interviewQ2: ['Which mock interface is used to test WSDL2Apex SOAP callouts in Apex tests?', '`WebServiceMock` registered via `Test.setMock(WebServiceMock.class, new MySoapMock())`.'],
    interviewQ3: ['How do you expose a custom Apex method as an inbound SOAP endpoint?', 'Declare the class `global` and the method `webservice static` (only `webservice` methods appear in the generated Apex WSDL).'],
    assignmentTask: 'Compare REST, SOAP, Bulk, and Pub/Sub APIs across 4 enterprise integration use cases.',
    deliverable: 'Salesforce API Selection Matrix.',
  },
  {
    id: 'adv-oauth',
    order: 3,
    title: 'OAuth 2.0',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'Securely authenticate users and server-to-server integrations using Salesforce Connected Apps / External Client Apps and OAuth 2.0 flows.',
    coreConcepts: [
      'Authorization Code Flow (with PKCE): Standard secure interactive login for web & mobile apps returning Access Token + Refresh Token.',
      'Client Credentials Flow: Server-to-server headless integration running as a designated Execution User without user interaction.',
      'JWT Bearer Flow: Certificate-signed headless server auth (`urn:ietf:params:oauth:grant-type:jwt-bearer`)—gold standard for CI/CD and enterprise backends.',
    ],
    keyRules: [
      'NEVER use legacy Username-Password OAuth flow in new builds (disabled by default in modern orgs and exposes credentials).',
      'Scope Connected Apps tightly (`api`, `refresh_token`, `openid`) and enforce Permitted Users + IP Relaxation policies.',
    ],
    syntaxTitle: 'JWT Bearer Token Assertion Claims',
    syntaxLang: 'json',
    syntaxCode: `{\n  "iss": "ConnectedApp_ConsumerKey",\n  "sub": "integration.bot@company.com",\n  "aud": "https://login.salesforce.com",\n  "exp": 1790000300\n}`,
    syntaxExplanation: 'Signed with an RSA private key; Salesforce validates it against the uploaded `.crt` certificate on the Connected App.',
    company: 'FinTrust Bank',
    scenarioProblem: 'CI/CD deployment scripts broke whenever the release engineer rotated their Salesforce password or MFA triggered.',
    scenarioSolution: 'Migrated GitHub Actions to a dedicated Integration User + Connected App using OAuth 2.0 JWT Bearer Flow.',
    scenarioOutcome: 'Zero-touch automated deployments resilient to password rotation.',
    demoSteps: [
      'Review Connected App OAuth scopes and digital certificate upload.',
      'Trace PKCE `code_verifier` and `code_challenge` exchange.',
    ],
    mistakes: [
      'Using `Username-Password` flow when MFA or SSO is enabled.',
      'Granting `full` scope when `api` + `refresh_token` suffices.',
    ],
    interviewQ1: ['Which OAuth 2.0 flow should you use for server-to-server CI/CD or backend sync without human login?', 'OAuth 2.0 JWT Bearer Flow (or Client Credentials Flow for External Client Apps).'],
    interviewQ2: ['What does PKCE protect against in the Web/Mobile Authorization Code Flow?', 'Authorization code interception attacks by binding the token exchange to a cryptographic `code_verifier`.'],
    interviewQ3: ['Why might a Refresh Token suddenly return `invalid_grant`?', 'User revoked app access, refresh token policy expired, password/security token reset (depending on settings), or exceeded 5 active refresh tokens per user/app.'],
    assignmentTask: 'Select the optimal OAuth 2.0 flow for 4 architectures: (1) SPA, (2) GitHub Actions, (3) Mobile Field App, (4) ERP Middleware.',
    deliverable: 'OAuth 2.0 Architecture Decision Spec.',
  },
  {
    id: 'adv-named-credentials',
    order: 4,
    title: 'Named Credentials',
    estimatedMinutes: 25,
    level: 'Intermediate',
    summary: 'Named Credentials and External Credentials store endpoint URLs and auth secrets outside code, automatically handling OAuth token refresh and signing.',
    coreConcepts: [
      'Separates **Named Credential** (Base URL + Callout Options) from **External Credential** (Auth Protocol: OAuth 2.0, AWS SigV4, Custom Header).',
      'Apex references `callout:My_Named_Cred/path` without needing Remote Site Settings!',
      'Per-User vs Named Principal authentication lets you map either one shared integration identity or individual user OAuth tokens.',
    ],
    keyRules: [
      'In modern External Credentials, grant users/integration accounts access to the External Credential Principal via a **Permission Set**!',
      'Use Merge Fields (`{!$Credential.MyExtCred.ApiKey}`) in Custom Headers so secrets never appear in Apex strings.',
    ],
    syntaxTitle: 'Named Credential Callout Reference',
    syntaxLang: 'apex',
    syntaxCode: `HttpRequest req = new HttpRequest();\nreq.setEndpoint('callout:Stripe_API/v1/customers');\nreq.setMethod('POST');\n// Authorization header & OAuth token refresh handled automatically by External Credential`,
    syntaxExplanation: 'If you ever rotate the API key or Sandbox endpoint URL, you update 1 Named Credential in Setup—zero code deployments.',
    company: 'GlobalPay',
    scenarioProblem: 'API bearer tokens were stored in Custom Metadata where every developer could read them.',
    scenarioSolution: 'Moved secrets into an External Credential Custom Header paired with a Named Credential and Permission Set principal mapping.',
    scenarioOutcome: 'Full SOC2 secret encryption and instant sandbox endpoint swapping.',
    demoSteps: [
      'Inspect Setup -> Named Credentials -> External Credentials tab.',
      'Assign an External Credential Principal to a Permission Set.',
    ],
    mistakes: [
      'Creating an External Credential and forgetting to assign its Principal to the user’s Permission Set (`CalloutException: Credential not found`).',
      'Still creating Remote Site Settings alongside Named Credentials (redundant).',
    ],
    interviewQ1: ['Why are Named Credentials preferred over Remote Site Settings + Custom Settings?', 'Named Credentials eliminate hardcoded endpoints, encrypt secrets natively, auto-refresh OAuth tokens, and remove the need for Remote Site Settings.'],
    interviewQ2: ['What is the difference between Named Principal and Per-User Principal?', 'Named Principal uses one shared external credential for all Salesforce users; Per-User Principal requires each Salesforce user to authenticate with their own external account.'],
    interviewQ3: ['Why does an Apex callout via a newly created External Credential fail with an authorization error even though the endpoint is valid?', 'Because the running user must be granted access to the External Credential Principal inside a Permission Set or Profile!'],
    assignmentTask: 'Configure an External Credential + Named Credential specification for connecting to a REST Weather/Payment API.',
    deliverable: 'Named Credential & Permission Set setup guide.',
  },
  {
    id: 'adv-apex-rest',
    order: 5,
    title: 'Apex REST',
    estimatedMinutes: 30,
    level: 'Advanced',
    summary: 'Expose custom multi-object transactional REST endpoints directly from Salesforce using `@RestResource`, `@HttpGet`, and `@HttpPost`.',
    coreConcepts: [
      'Class must be `global with sharing` annotated with `@RestResource(urlMapping=\'/v1/enrollments/*\')`.',
      'HTTP method annotations: `@HttpGet`, `@HttpPost`, `@HttpPut`, `@HttpPatch`, `@HttpDelete`.',
      'Access `RestContext.request` (headers, `requestURI`, `params`, `requestBody`) and `RestContext.response` (`statusCode`, `responseBody`).',
    ],
    keyRules: [
      'Use Apex REST when an external caller needs custom business orchestration across 3+ objects in one atomic Savepoint transaction.',
      'Return explicit HTTP status codes (`200`, `201`, `400`, `404`, `500`) via `RestContext.response.statusCode`.',
    ],
    syntaxTitle: 'Atomic Multi-Object Apex REST Endpoint',
    syntaxLang: 'apex',
    syntaxCode: `@RestResource(urlMapping='/v1/students/*')\nglobal with sharing class StudentRestApi {\n    @HttpGet\n    global static Student__c getStudent() {\n        String studentId = RestContext.request.requestURI.substringAfterLast('/');\n        return [SELECT Id, Name, Email__c FROM Student__c WHERE Id = :studentId WITH USER_MODE LIMIT 1];\n    }\n}`,
    syntaxExplanation: 'Exposes `/services/apexrest/v1/students/{id}` directly via Salesforce OAuth.',
    company: 'CampusConnect',
    scenarioProblem: 'External admission portal needed to create Account + Contact + Application__c atomically in 1 request with custom deduplication.',
    scenarioSolution: 'Built `@RestResource(urlMapping=\'/v1/admissions\')` `@HttpPost` wrapping `Database.setSavepoint()` across all 3 objects.',
    scenarioOutcome: 'Cut portal integration code in half with zero partial orphan records.',
    demoSteps: [
      'Write `@RestResource` with `@HttpGet` and `@HttpPost`.',
      'Write an `@isTest` method instantiating `RestRequest` and `RestContext.request`.',
    ],
    mistakes: [
      'Reinventing standard single-object CRUD in Apex REST instead of using Salesforce’s built-in `/sobjects/` REST API.',
      'Using `public` instead of `global` on `@RestResource` class/methods (compile error!).',
    ],
    interviewQ1: ['What access modifier is required on `@RestResource` classes and `@HttpPost` methods?', '`global` (both class and annotated HTTP methods must be `global`, and methods must be `static`).'],
    interviewQ2: ['When should you build a custom Apex REST endpoint vs using standard Salesforce REST `/sobjects/`?', 'Use standard REST/Composite for straightforward CRUD; build Apex REST when custom multi-object orchestration, complex validation, or proprietary payload mapping is needed in 1 call.'],
    interviewQ3: ['How do you unit test an Apex REST `@HttpGet` or `@HttpPost` method?', 'Construct `RestRequest req = new RestRequest(); req.requestURI = ...; req.httpMethod = \'POST\'; req.requestBody = Blob.valueOf(json); RestContext.request = req; RestContext.response = new RestResponse();` before calling the method.'],
    assignmentTask: 'Build an Apex REST `@HttpPost` service + unit test that creates a Student and Enrollment atomically with status code handling.',
    deliverable: 'Apex REST class + Unit Test.',
  },
  {
    id: 'adv-integration',
    order: 6,
    title: 'Integration',
    estimatedMinutes: 40,
    level: 'Advanced',
    summary: 'Choose the right Enterprise Integration Pattern—Request & Reply, Fire & Forget, Batch Data Sync, Data Virtualization, or UI Mashup.',
    coreConcepts: [
      'Remote Call-In vs Remote Process Invocation (Request & Reply vs Fire & Forget via Platform Events / Outbound Messaging).',
      'Batch Data Synchronization: Bulk API 2.0 + Change Data Capture (CDC) streaming (`AccountChangeEvent`).',
      'Data Virtualization: Salesforce Connect (`OData 4.0`) + External Objects (`__x`) keeps huge ERP tables external without consuming Salesforce storage.',
    ],
    keyRules: [
      'Never run synchronous callouts directly from a Trigger; use Platform Events, CDC, or Queueable Apex.',
      'Always design for Idempotency (using External IDs and correlation keys) so retries never create duplicate records.',
    ],
    syntaxTitle: 'Integration Pattern Selection Guide',
    syntaxLang: 'json',
    syntaxCode: `{\n  "RealTime_UI_CreditCheck": "Remote Process Invocation - Request & Reply (Named Cred + Apex/Flow Callout)",\n  "Async_OrderToWarehouse": "Fire & Forget (Platform Event + Pub/Sub API)",\n  "Nightly_1M_Rows": "Batch Data Sync (Bulk API 2.0)",\n  "ReadOnly_50M_Invoices": "Data Virtualization (Salesforce Connect OData 4.0)"\n}`,
    syntaxExplanation: 'Every architectural scenario maps cleanly to one of the 5 Salesforce Integration Patterns.',
    company: 'OmniCommerce Global',
    scenarioProblem: 'Company wanted to copy 80 million historical SAP invoice lines into Salesforce Custom Objects, blowing storage budgets.',
    scenarioSolution: 'Used Salesforce Connect (OData 4.0) External Objects (`SAP_Invoice__x`) linked via Indirect Lookup to `Account.SAP_Customer_Id__c`.',
    scenarioOutcome: 'Saved $180k/year in data storage while giving reps instant real-time invoice visibility.',
    demoSteps: [
      'Map 5 business scenarios to the 5 Integration Patterns.',
      'Compare Change Data Capture (CDC) vs Platform Events.',
    ],
    mistakes: [
      'Syncing millions of rarely viewed ERP rows into Salesforce storage instead of using Salesforce Connect.',
      'Ignoring idempotency keys on outbound retry pipelines.',
    ],
    interviewQ1: ['What is Change Data Capture (CDC) and how does it differ from Platform Events?', 'CDC automatically emits change events (`<Object>ChangeEvent`) whenever records are created/updated/deleted/undeleted; Platform Events are custom-defined payloads published explicitly by code or Flow.'],
    interviewQ2: ['When is Salesforce Connect (`__x` External Objects) the best choice?', 'When users need real-time read/search access to massive external datasets that are impractical or too expensive to copy into Salesforce storage.'],
    interviewQ3: ['How do you guarantee idempotency during webhook retries from an external payment gateway?', 'Store a Unique External Transaction ID field (`Payment_Txn_Id__c` marked Unique + External ID) and use Upsert rather than Insert.'],
    assignmentTask: 'Architect a multi-system CRM + ERP + Payment integration blueprint specifying exact APIs, patterns, and error retry strategies.',
    deliverable: 'Enterprise Integration Architecture Spec.',
  },
  {
    id: 'adv-dev-tools',
    order: 7,
    title: 'Sandboxes, Developer Console & VS Code Setup',
    estimatedMinutes: 40,
    level: 'Intermediate',
    summary:
      'Set up a modern Salesforce engineering environment: choose the right **Sandbox** tier (Dev, Dev Pro, Partial Copy, Full), debug fast with **Developer Console**, and write/deploy cleanly with **VS Code**.',
    customTheory: [
      '**Sandbox Types (Never Develop Directly in Production!)**: Salesforce provides 4 Sandbox tiers cloned from Production: (1) **Developer Sandbox** (200 MB data, 1-day refresh—metadata only, ideal for 1 developer); (2) **Developer Pro Sandbox** (1 GB data, 1-day refresh—ideal for QA & Integration testing); (3) **Partial Copy Sandbox** (5 GB data, 5-day refresh—copies sample production records via a Sandbox Template for UAT); (4) **Full Sandbox** (100% Production data + metadata, 29-day refresh—mandatory for performance/load testing & staging).',
      '**Developer Console (Browser IDE)**: Open via Gear Icon -> `Developer Console` for rapid in-org inspection: run **Execute Anonymous Apex** (`Debug -> Open Execute Anonymous Window`), inspect **Debug Logs** (`Execution Log`, `SOQL_EXECUTE_BEGIN`, `LIMIT_USAGE_FOR_NS`), execute **SOQL/SOSL Query Editor**, check **Test Runner** coverage, and open Apex/Triggers quickly.',
      '**Visual Studio Code (VS Code) + Salesforce Extension Pack**: Production Salesforce teams develop locally inside VS Code using the official **Salesforce Extension Pack**: **Org Browser** retrieves org metadata without typing XML, **Apex Replay Debugger** steps line-by-line through downloaded Debug Logs (breakpoints + variable inspection!), **PMD Static Code Analysis** flags unbulkified loops, and right-click commands deploy/retrieve single files in 2 seconds.',
    ],
    topicGroups: [
      {
        heading: 'The 4 Salesforce Sandbox Tiers',
        points: [
          '**Developer (200 MB · 1-day refresh)**: Metadata only; best for individual feature coding.',
          '**Developer Pro (1 GB · 1-day refresh)**: Larger data storage for automated QA test suites.',
          '**Partial Copy (5 GB · 5-day refresh)**: Copies up to 10,000 records per selected object via a **Sandbox Template**; best for UAT.',
          '**Full Sandbox (Matches Prod Storage · 29-day refresh)**: Exact replica of Production data + metadata; use for final staging, Volume/Load testing, and release dress rehearsals.',
        ],
      },
      {
        heading: 'Developer Console vs VS Code Pro Workflow',
        points: [
          '**Developer Console Tools**: `Execute Anonymous` (test snippets live), `Query Editor` (run SOQL + Tooling API), `Debug Logs` (trace CPU/SOQL/DML usage), and `Tests -> Run All`.',
          '**VS Code Extensions**: Authorize any Sandbox/Scratch Org (`SFDX: Authorize an Org`), generate manifests (`manifest/package.xml`), run **Apex Replay Debugger** over saved logs, and commit straight to Git.',
        ],
      },
    ],
    coreConcepts: [
      'Sandboxes: Dev (200MB/1d), Dev Pro (1GB/1d), Partial Copy (5GB/5d + Template), Full (Full Data/29d).',
      'Developer Console: Quick browser Execute Anonymous, Debug Logs, Query Editor, and live Test coverage panel.',
      'VS Code: Local IDE with Salesforce Extension Pack, Org Browser, Intellisense, Apex Replay Debugger, and Git integration.',
    ],
    keyRules: [
      'Always use **Apex Post-Copy Scripts** (`SandboxPostCopy` interface) to mask customer emails (`.invalid`) or seed dummy passwords right after a Sandbox refreshes!',
      'Note that Sandbox usernames append `.sandboxName` (e.g., `dev@acme.com.uat`), and Emails in newly refreshed Sandboxes default to **System Email Only** until Deliverability is updated.',
    ],
    syntaxTitle: 'Example 1: SandboxPostCopy Apex Script + Execute Anonymous Snippet',
    syntaxLang: 'apex',
    syntaxCode: `// Runs automatically after Full/Partial Sandbox refresh to scramble real customer emails!
global class MaskSandboxEmails implements SandboxPostCopy {
    global void runApexClass(SandboxContext context) {
        List<Contact> contacts = [SELECT Id, Email FROM Contact WHERE Email != null LIMIT 10000];
        for (Contact c : contacts) {
            if (!c.Email.endsWith('.invalid')) c.Email = c.Email + '.invalid';
        }
        update contacts;
    }
}
// Developer Console -> Execute Anonymous snippet to inspect limits:
// System.debug('Org Edition Limits: ' + Limits.getLimitQueries() + ' SOQL allowed');`,
    syntaxExplanation: '`SandboxPostCopy` prevents accidental emails to real customers during UAT testing after a Sandbox refresh.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Essential VS Code Commands & Apex Replay Debugger Workflow',
        language: 'bash',
        code: `# Inside VS Code Command Palette (Ctrl/Cmd + Shift + P):
# 1. SFDX: Create Project with Manifest
# 2. SFDX: Authorize an Org (choose Sandbox: test.salesforce.com)
# 3. SFDX: Turn On Apex Debug Log for Replay Debugger
# 4. Run transaction or unit test -> SFDX: Get Apex Debug Logs
# 5. Right-click .log file -> Launch Apex Replay Debugger (step through breakpoints!)`,
        explanation: 'Apex Replay Debugger turns static Salesforce Debug Logs into an interactive VS Code step-by-step breakpoint debugger.',
      },
    ],
    company: 'CloudForge Systems',
    scenarioProblem: 'A UAT Partial Sandbox accidentally sent 400 test renewal emails to real Production customers because emails weren’t masked, and devs kept overwriting each other in Developer Console.',
    scenarioSolution: 'Added a `SandboxPostCopy` email-masking Apex class and moved developers into local VS Code workspaces + isolated Dev Sandboxes.',
    scenarioOutcome: 'Zero accidental external emails and 3x faster debugging via VS Code Replay Debugger.',
    demoSteps: [
      'Compare Sandbox storage limits and refresh windows across Dev, Dev Pro, Partial, and Full.',
      'Run a SOQL query and Execute Anonymous block in Developer Console.',
      'Trace VS Code Command Palette SFDX authorization and Apex Replay Debugger.',
    ],
    mistakes: [
      'Writing code directly in Production or testing in Partial/Full Sandboxes without masking customer emails.',
      'Forgetting that Developer Console loses unsaved changes if two devs edit the same Apex class simultaneously.',
    ],
    interviewQ1: ['Compare the 4 Salesforce Sandbox types and their refresh intervals.', 'Developer (200MB, 1 day, metadata only), Developer Pro (1GB, 1 day, metadata only), Partial Copy (5GB, 5 days, sample data via template), Full (matches Prod, 29 days, complete data & metadata copy).'],
    interviewQ2: ['What does the `SandboxPostCopy` interface do?', 'It automatically executes an Apex class right after a Sandbox is created or refreshed—ideal for masking emails, updating Named Credential endpoints, or creating UAT test users.'],
    interviewQ3: ['How does VS Code Apex Replay Debugger work compared to traditional Java/Node live debuggers?', 'Because Salesforce runs multi-tenant Apex on cloud servers, you record a fine-grained Debug Log, download it into VS Code, and Replay Debugger simulates breakpoints and variable inspection line by line.'],
    assignmentTask: 'Write a `SandboxPostCopy` class masking Contact & Lead emails plus a 5-step VS Code + Replay Debugger setup guide for new hires.',
    deliverable: 'SandboxPostCopy Apex Class + VS Code Setup Guide.',
  },
  {
    id: 'adv-sfdx',
    order: 8,
    title: 'Salesforce CLI (sf) & Metadata Architecture (package.xml)',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Master **Metadata** XML structure (`force-app`, `package.xml`, `.forceignore`) and the modern **Salesforce CLI (`sf`)** for source-driven retrieves, Scratch Orgs, and automated deployments.',
    customTheory: [
      '**What is Salesforce Metadata?** Every declarative configuration and pro-code artifact in Salesforce—Objects (`CustomObject`), Fields (`CustomField`), Flows (`Flow`), Profiles, Permission Sets, Apex Classes (`ApexClass`), Triggers (`ApexTrigger`), and LWCs (`LightningComponentBundle`)—is stored as structured **Metadata XML**. Unlike CRM records (`Account` rows = *Data*), *Metadata* defines your org’s schema and logic.',
      '**Source Format (`force-app/`) vs Metadata API (`package.xml`)**: Modern SFDX decomposes giant monolithic XML files into granular source files (e.g., each custom field gets its own `FieldName__c.field-meta.xml`), eliminating merge conflicts. `manifest/package.xml` lists explicit metadata `<types>` and `<members>` for targeted `sf project retrieve start` and `sf project deploy start` runs.',
      '**Salesforce CLI (`sf` v2) & Scratch Orgs**: The unified `sf` CLI (`sf org login web`, `sf org create scratch`, `sf project retrieve start`, `sf project deploy start`, `sf apex run test`) automates everything from terminal or CI/CD. Scratch Orgs spin up ephemeral, disposable dev environments in seconds from `config/project-scratch-def.json`.',
    ],
    topicGroups: [
      {
        heading: 'Metadata Structure, package.xml & .forceignore',
        points: [
          '**Metadata Types**: `ApexClass`, `ApexTrigger`, `LightningComponentBundle`, `CustomObject`, `CustomField`, `Flow`, `PermissionSet`, `Layout`.',
          '**`manifest/package.xml`**: XML manifest defining exact components to pull from or push to an org (avoid `*` wildcard on sensitive org-wide Profiles!).',
          '**`.forceignore`**: Excludes local Jest `__tests__`, `jsconfig.json`, or environment-specific profiles during `sf project deploy/retrieve`.',
        ],
      },
    ],
    coreConcepts: [
      'Metadata XML vs Data: Metadata defines schema, UI, automation, and code; Data is business records (`Account`, `Contact`).',
      'Decomposed SFDX Source Format (`force-app/main/default/...`) enables clean file-level Git tracking.',
      'Unified `sf` v2 CLI commands (`sf org login web`, `sf project retrieve start`, `sf project deploy start`, `sf apex run test`).',
    ],
    keyRules: [
      'Use `.forceignore` to keep Jest tests, scratch configs, and local files out of org deployments.',
      'Keep `sfdx-project.json` package directories modular so teams avoid stepping on shared metadata.',
    ],
    syntaxTitle: 'Example 1: Modern `sf` CLI Retrieve, Deploy & Test Workflow',
    syntaxLang: 'bash',
    syntaxCode: `# Authorize Dev Hub and spin up a 7-day Scratch Org
sf org login web --set-default-dev-hub --alias DevHub
sf org create scratch -f config/project-scratch-def.json -a feat-billing -d 7

# Retrieve specific Metadata or deploy via package.xml manifest
sf project retrieve start --metadata ApexClass:AccountTriggerHandler
sf project deploy start --manifest manifest/package.xml --target-org uat-sandbox
sf apex run test --test-level RunLocalTests --result-format human`,
    syntaxExplanation: 'The unified `sf` v2 CLI replaces legacy `sfdx force:*` commands with consistent verb-noun commands.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: manifest/package.xml Metadata Manifest',
        language: 'html',
        code: `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>OpportunityTrigger</members>
    <name>ApexTrigger</name>
  </types>
  <types>
    <members>OpportunityTriggerHandler</members>
    <members>OpportunityTriggerHandlerTest</members>
    <name>ApexClass</name>
  </types>
  <types>
    <members>dealSummary</members>
    <name>LightningComponentBundle</name>
  </types>
  <types>
    <members>Account.Open_Pipeline__c</members>
    <name>CustomField</name>
  </types>
  <version>62.0</version>
</Package>`,
        explanation: 'Lists exact `ApexTrigger`, `ApexClass`, `LightningComponentBundle`, and `CustomField` metadata members for predictable targeted deployments.',
      },
    ],
    company: 'DevScale Labs',
    scenarioProblem: 'Developers accidentally overwrote each other’s Profile XML and triggers in a shared Dev Sandbox.',
    scenarioSolution: 'Adopted SFDX with ephemeral Scratch Orgs per Jira ticket, explicit `package.xml` manifests, and `sf` CLI.',
    scenarioOutcome: 'Zero cross-developer overwrites and reproducible feature environments.',
    demoSteps: [
      'Review `sfdx-project.json`, `manifest/package.xml`, and `project-scratch-def.json`.',
      'Compare `sf project deploy start` vs `sf project retrieve start`.',
    ],
    mistakes: [
      'Editing metadata directly in Setup and forgetting to run `sf project retrieve start` before resetting Scratch Org.',
      'Using deprecated `sfdx force:source:push` scripts instead of `sf project deploy start`.',
    ],
    interviewQ1: ['What is the difference between a Sandbox and a Scratch Org?', 'Sandboxes copy metadata (and optionally data) from Production; Scratch Orgs are empty, disposable, source-driven orgs built purely from Git source and a `project-scratch-def.json` file.'],
    interviewQ2: ['What is `package.xml` and what is the difference between Salesforce Data and Metadata?', 'Data consists of CRM business records (`Account`, `Contact`), while Metadata is the XML schema/logic defining Objects, Flows, Apex, and LWCs. `package.xml` is the manifest listing exact Metadata components to retrieve or deploy.'],
    interviewQ3: ['How does `.forceignore` work in an SFDX project?', 'It excludes specified local paths (like `__tests__`, `README.md`, or experimental profiles) from `sf project deploy` and `retrieve` operations.'],
    assignmentTask: 'Write an `manifest/package.xml` + `project-scratch-def.json` + 5-step `sf` CLI script for spinning up and testing a feature branch.',
    deliverable: 'SFDX Config, package.xml & CLI Runbook.',
  },
  {
    id: 'adv-git',
    order: 9,
    title: 'Version Control, Git Basics & GitHub Workflows',
    estimatedMinutes: 35,
    level: 'Intermediate',
    summary:
      'Master **Version Control / Git Basics** (`clone`, `branch`, `add`, `commit`, `pull`, `push`, `merge`) and team **GitHub** workflows for Salesforce metadata XML without losing work.',
    customTheory: [
      '**Why Version Control (Git) Is Essential for Salesforce**: Without Git, deploying via Change Sets offers ZERO history of who changed a Trigger or Flow, no side-by-side diff, and no way to roll back cleanly. **Git** tracks every snapshot ("commit") locally, while **GitHub/GitLab/Bitbucket** hosts the shared central repository for Pull Requests and CI/CD.',
      '**Essential Git Basics Commands**: `git clone <url>` downloads a repo; `git status` shows modified files; `git checkout -b feat/ticket-42` creates a clean feature branch; `git add <file>` stages changes; `git commit -m "..."` saves a local snapshot; `git pull origin main` fetches teammate updates; `git push -u origin feat/ticket-42` uploads your branch for Pull Request review.',
      '**Resolving XML Merge Conflicts Safely**: Because SFDX stores Custom Objects as decomposed `.field-meta.xml` files, two developers adding different fields rarely conflict! When two devs edit the same Apex class or `Layout` XML, pull `main` locally (`git merge origin/main`), inspect `<<<<<<< HEAD ... ======= ... >>>>>>>` conflict markers in VS Code, keep both valid XML blocks, test deploy, and commit.',
    ],
    topicGroups: [
      {
        heading: 'Core Git Basics Cheat Sheet',
        points: [
          '**`git clone` / `git status` / `git diff`**: Inspect workspace state and line-by-line XML or Apex edits before staging.',
          '**`git checkout -b feat/xyz`**: Isolate each ticket on its own branch off an up-to-date `main` branch.',
          '**`git add` + `git commit -m "feat: ..."`**: Stage and snapshot clean, atomic sets of metadata files.',
          '**`git pull` vs `git push` & Pull Requests (PRs)**: Sync remote `main` before merging, then open a GitHub PR for peer code review + automated CI validation.',
        ],
      },
    ],
    coreConcepts: [
      'Branching strategy: `main` (Production mirror) -> `uat` -> `feature/JIRA-123` short-lived branches.',
      'Salesforce metadata XML (Profiles, Permission Sets, Custom Objects) is decomposed in SFDX format so PR diffs show only changed fields!',
      'Always pull `main` and resolve XML conflicts locally before merging Pull Requests.',
    ],
    keyRules: [
      'Never commit `.sf/`, `.sfdx/`, credentials, or `sfdx-auth-url` tokens to Git (add them to `.gitignore`)!',
      'Require 1+ peer review + automated PR check (lint/Jest/Apex validation) before merging to `main`.',
    ],
    syntaxTitle: 'Example 1: Essential Git Basics Feature Workflow',
    syntaxLang: 'bash',
    syntaxCode: `# 1. Start from latest Production mirror (main)
git checkout main
git pull origin main

# 2. Create feature branch & retrieve Salesforce changes from Sandbox
git checkout -b feat/student-trigger
sf project retrieve start --metadata ApexClass:StudentHandler

# 3. Inspect diff, stage, commit & push for Pull Request review
git status
git add force-app/
git commit -m "feat: add bulkified StudentHandler trigger logic"
git push -u origin feat/student-trigger`,
    syntaxExplanation: 'Retrieving specific metadata into a clean feature branch keeps PR diffs focused and reviewable.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Standard Salesforce .gitignore Template',
        language: 'bash',
        code: `# Salesforce CLI & Local Auth Caches (NEVER commit!)
.sf/
.sfdx/
.localdevserver/

# Node / LWC Jest test dependencies
node_modules/
coverage/

# OS & Secret Files
.DS_Store
.env
*.log
authUrl.txt`,
        explanation: 'Protects repositories from bloating with `node_modules/` and blocks accidental leaks of org auth tokens.',
      },
    ],
    company: 'Velocity Consulting',
    scenarioProblem: 'Two consultants edited the same Page Layout in different sandboxes and deployed via Change Sets, wiping out the first team’s buttons.',
    scenarioSolution: 'Mandated GitHub feature branches with PR code reviews and SFDX source tracking.',
    scenarioOutcome: 'Caught 100% of overlapping layout edits at PR review time.',
    demoSteps: [
      'Practice `git status`, `git checkout -b`, `git add`, `git commit`, and `git push`.',
      'Inspect a `.gitignore` file and resolve an XML merge conflict cleanly in VS Code.',
    ],
    mistakes: [
      'Committing massive monolithic Profile XMLs with unrelated environment permissions.',
      'Force-pushing shared `main` or `uat` branches (`git push --force`).',
    ],
    interviewQ1: ['Why does SFDX decompose Custom Objects into separate `.field-meta.xml` files?', 'So multiple developers adding different fields to Account don’t suffer giant single-file XML merge conflicts in Git.'],
    interviewQ2: ['What files must be listed in a Salesforce repo `.gitignore`?', '`.sf/`, `.sfdx/`, `node_modules/`, `.env`, `*.log`, and any local auth/certificate files.'],
    interviewQ3: ['How do you deploy only the metadata changed since the last release commit instead of deploying the entire repo?', 'Use `sfdx-git-delta` (`sgd`) in CI to diff `HEAD` against the previous release tag and generate a minimal `package.xml` + `destructiveChanges.xml`.'],
    assignmentTask: 'Design a Git branching model (Feature -> QA -> UAT -> Prod) with `.gitignore` and PR review checklist.',
    deliverable: 'Git Governance & Branching Guide.',
  },
  {
    id: 'adv-cicd',
    order: 10,
    title: 'CI/CD',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'Automate validation, static code analysis (PMD), Jest tests, Apex tests, and production deployments using GitHub Actions and `sf` CLI.',
    coreConcepts: [
      'Continuous Integration (PR Check): Runs ESLint + LWC Jest + PMD + `sf project deploy validate --test-level RunLocalTests` (Dry Run against target org!).',
      'Continuous Deployment (Merge to main): Executes the validated Quick Deploy or full delta deploy automatically.',
      'Store SFDX Auth URL or JWT Private Key strictly inside encrypted GitHub Actions Secrets.',
    ],
    keyRules: [
      'Use `--dry-run` (`validate`) on Pull Requests so Production isn’t altered until PR merges.',
      'Use `sfdx-git-delta` for fast delta deployments in large orgs with thousands of classes.',
    ],
    syntaxTitle: 'GitHub Actions Salesforce PR Validation',
    syntaxLang: 'json',
    syntaxCode: `{\n  "on": "pull_request -> main",\n  "steps": [\n    "1. npm ci && npm run test:unit (LWC Jest)",\n    "2. sf org login sfdx-url --sfdx-url-file auth.txt",\n    "3. sgd --from origin/main --to HEAD --output delta/",\n    "4. sf project deploy validate --manifest delta/package/package.xml --test-level RunLocalTests"\n  ]\n}`,
    syntaxExplanation: 'Dry-run validation guarantees the PR will actually deploy cleanly and pass all Apex tests before merging.',
    company: 'FinCloud Engineering',
    scenarioProblem: 'Friday Change Set deployments took 4 hours of manual clicking and failed mid-deploy due to missing dependencies.',
    scenarioSolution: 'Built GitHub Actions CI/CD pipeline with `sfdx-git-delta` + Jest + PMD + `deploy validate`.',
    scenarioOutcome: 'Deployments dropped from 4 hours to 8 minutes with automated rollback safety.',
    demoSteps: [
      'Examine the 4 stages of a Salesforce CI/CD pipeline.',
      'Review `--test-level` options (`NoTestRun`, `RunSpecifiedTests`, `RunLocalTests`, `RunAllTestsInOrg`).',
    ],
    mistakes: [
      'Running `NoTestRun` in Sandbox CI and discovering 12 broken Apex tests only on Production day.',
      'Hardcoding auth URLs in YAML instead of GitHub Secrets.',
    ],
    interviewQ1: ['What does `sf project deploy validate` (Check-Only Deploy) do?', 'It validates metadata compilation and executes Apex tests against the target org WITHOUT committing changes, generating a Job ID for rapid Quick Deploy.'],
    interviewQ2: ['Which test level runs all custom org tests while excluding managed package tests?', '`RunLocalTests` (the default required for Production deployments).'],
    interviewQ3: ['How do you delete deprecated fields/classes via CI/CD?', 'Include `destructiveChangesPost.xml` (or `destructiveChangesPre.xml`) generated by `sfdx-git-delta` during deployment.'],
    assignmentTask: 'Write a complete GitHub Actions workflow outline for PR Validation + Production Quick Deploy.',
    deliverable: 'CI/CD Pipeline Specification.',
  },
  {
    id: 'adv-deployment',
    order: 11,
    title: 'Deployment — Change Sets, Metadata Deploy & Deployment Errors',
    estimatedMinutes: 40,
    level: 'Intermediate',
    summary:
      'Master **Change Sets** (Outbound/Inbound), **Metadata API Deployments** (`sf project deploy` / Quick Deploy / DevOps Center), and how to diagnose and fix common **Deployment Errors**.',
    customTheory: [
      '**Change Sets (Declarative Org-to-Org)**: Outbound Change Sets let Admins bundle components from a Sandbox and upload them to a connected Inbound org (requires configuring **Deployment Settings** to allow incoming connections). Limitations: works ONLY between related orgs under the same Production org, has NO Git version control, CANNOT delete components (`destructiveChanges`), and requires manual UI clicks.',
      '**Metadata API Deployment (`sf CLI` / DevOps Center) & Quick Deploy**: CLI and DevOps Center deploy across any org via Git, support deleting old fields via `destructiveChangesPost.xml`, and support **Validate + Quick Deploy**: run `sf project deploy validate --test-level RunLocalTests` ahead of time, then click/run `sf project deploy quick --job-id ...` within 10 days to deploy in seconds!',
      '**Common Deployment Errors & Exact Fixes**: (1) **Code Coverage < 75% or 0% Trigger coverage** → add bulk `@isTest` tests; (2) **`Dependent class is invalid` / `Variable does not exist`** → you forgot to include a referenced Custom Field, Class, or Label in the bundle; (3) **Flows deploying as Inactive** → enable *"Deploy processes and flows as active"* in Process Automation Settings; (4) **`UNABLE_TO_LOCK_ROW`** or **Org Locked** → retry outside bulk data loads/scheduled batch hours.',
    ],
    topicGroups: [
      {
        heading: 'Change Sets vs Metadata CLI vs Unlocked Packages',
        points: [
          '**Change Sets**: Point-and-click between connected Sandboxes/Prod (`Add Dependencies` button helps catch related fields); cannot delete metadata or merge XML.',
          '**`sf project deploy` + DevOps Center**: Git-backed deployments, delta diffs, destructive deletions (`destructiveChangesPost.xml`), and automated Check-Only Validate + Quick Deploy.',
          '**Pre/Post-Deploy Checklist**: Always deploy dependencies (Custom Objects/Fields/Labels) in the same bundle, assign new **Permission Sets** post-deploy, and verify Flow Activation.',
        ],
      },
      {
        heading: 'Top 5 Deployment Errors & Troubleshooting',
        points: [
          '**Error 1 — Test Failure / < 75% Coverage**: Production requires 75% total Apex coverage + every Trigger > 0%. Fix flaky `SeeAllData` tests or assertions.',
          '**Error 2 — Missing Dependency (`Invalid type` / `Field does not exist`)**: Forgot to include the newly created Custom Field, RecordType, or Helper Class in the Change Set / `package.xml`.',
          '**Error 3 — Profile Permissions Omitted**: Deploying a Profile WITHOUT the new Custom Object/Field in the *exact same deployment* omits CRUD/FLS permissions in Prod (use **Permission Sets** instead!).',
          '**Error 4 — `FIELD_INTEGRITY_EXCEPTION` / Invalid Cross-Reference ID**: Hardcoded Record IDs (`012...` RecordTypeId or UserId) from Sandbox don’t exist in Production!',
          '**Error 5 — Inactive Flow / Process Version**: Metadata API deploys Flows as Inactive unless Process Automation Settings allows active Flow deployment + Flow test coverage.',
        ],
      },
    ],
    coreConcepts: [
      'Outbound/Inbound Change Sets: Point-and-click deployment only between connected orgs (Dev -> Prod); no version control or destructive deletes.',
      'Metadata API (`sf CLI`) & DevOps Center: Supports Git tracking, destructive changes, and Quick Deploy (within 10 days of validation).',
      'Deployment Error Mastery: Fix missing dependencies, < 75% Apex coverage, Profile CRUD gaps, hardcoded IDs, and inactive Flows.',
    ],
    keyRules: [
      'Always execute Pre-Deployment steps (create new Custom Labels/Settings if referenced) and Post-Deployment steps (assign new Permission Sets, activate Flows).',
      'Prefer **Permission Sets** over monolithic Profiles in deployments—Profiles deploy ONLY permissions for objects/fields included in the same deployment!',
    ],
    syntaxTitle: 'Example 1: Check-Only Validate + Quick Deploy + Destructive Changes',
    syntaxLang: 'bash',
    syntaxCode: `# Step 1: Validate (Dry Run) during off-peak or Pull Request
sf project deploy validate --manifest manifest/package.xml --test-level RunLocalTests --target-org prod

# Step 2: Quick Deploy in seconds using the returned Validation Job ID (valid 10 days!)
sf project deploy quick --job-id 0Af5g000012XyZaCAK --target-org prod

# Step 3: Remove deprecated Apex Class or Custom Field cleanly via destructiveChanges
sf project deploy start --manifest manifest/emptyPackage.xml --post-destructive-changes manifest/destructiveChangesPost.xml --target-org prod`,
    syntaxExplanation: 'Quick Deploy skips re-running Apex tests if the exact validated bundle deploys within 10 days, while `destructiveChangesPost.xml` removes retired metadata.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: destructiveChangesPost.xml for Deleting Old Metadata',
        language: 'html',
        code: `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>Account.Legacy_Temp_Code__c</members>
    <name>CustomField</name>
  </types>
  <types>
    <members>OldDeprecatedHelper</members>
    <name>ApexClass</name>
  </types>
  <version>62.0</version>
</Package>`,
        explanation: 'Deletes deprecated fields and classes safely after removing all references in the main deployment.',
      },
    ],
    company: 'EnterpriseBank',
    scenarioProblem: 'Deployment failed after uploading a Change Set because a newly created Flow remained Inactive, 2 referenced Custom Fields were missing (`Variable does not exist`), and Profiles lacked FLS.',
    scenarioSolution: 'Switched from Profile deployments to Permission Sets, enabled active Flow deployment settings, adopted `sf project deploy validate` + Quick Deploy, and enforced pre/post release runbooks.',
    scenarioOutcome: 'Zero post-release user lockouts or missing-dependency failures across 18 consecutive monthly releases.',
    demoSteps: [
      'Compare Change Sets vs DevOps Center vs `sf project deploy`.',
      'Run a Validate-Only check and Quick Deploy by Job ID.',
      'Diagnose 4 common deployment error logs (coverage, missing field, hardcoded ID, Profile FLS).',
    ],
    mistakes: [
      'Deploying Profiles without including the newly referenced objects/fields in the same deployment (causes missing CRUD in Prod!).',
      'Assuming deleted fields in Git are deleted in Prod automatically without `destructiveChanges`.',
      'Using hardcoded Sandbox Record IDs (`012...`) instead of querying `DeveloperName`.',
    ],
    interviewQ1: ['What are two major limitations of Change Sets compared to SFDX / DevOps Center?', 'Change Sets cannot delete metadata components and have no Git version-control history or PR review.'],
    interviewQ2: ['What are the 3 most common Salesforce deployment errors and how do you fix them?', '1) Code coverage < 75% or Trigger at 0% (add bulk `@isTest` tests); 2) Missing dependency (`Variable/Field does not exist` — include dependent fields/classes); 3) Hardcoded Sandbox RecordType/User IDs (`FIELD_INTEGRITY_EXCEPTION` — query dynamically by `DeveloperName`).'],
    interviewQ3: ['What are the eligibility rules for Quick Deploy?', 'Validation must have succeeded with `RunLocalTests` or `RunAllTestsInOrg` (meeting 75% coverage) within the last 10 days, and no metadata changes made in the org since validation.'],
    assignmentTask: 'Create a Production Release Runbook covering Pre-Deploy, Validate & Quick Deploy, Post-Deploy Smoke Test, Rollback, and a Deployment Error Troubleshooting Cheat Sheet.',
    deliverable: 'Production Release Checklist & Error Playbook.',
  },
  {
    id: 'adv-data-cloud',
    order: 12,
    title: 'Data Cloud',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'Salesforce Data Cloud unifies petabyte-scale customer data across CRM, web, mobile, and data lakes into harmonized Unified Individual profiles.',
    coreConcepts: [
      'Data Streams ingest data into Data Lake Objects (DLOs), then map to standardized Customer 360 Data Model Objects (DMOs).',
      'Identity Resolution uses Match & Reconciliation Rules to merge duplicate profiles across systems into a Unified Individual (`UnifiedIndividual__dlm`).',
      'Calculated Insights compute lifetime value, churn propensity, and engagement scores for Segmentation and Activation.',
    ],
    keyRules: [
      'Never skip Data Space isolation when multi-brand or multi-region compliance rules apply.',
      'Use Zero-Copy Federation (Snowflake/BigQuery/Databricks) to query external lakehouses without duplicating ETL pipelines.',
    ],
    syntaxTitle: 'Data Cloud Pipeline Stages',
    syntaxLang: 'json',
    syntaxCode: `{\n  "1_Ingest": "Data Streams (CRM, Web SDK, AWS S3, Snowflake Zero-Copy) -> DLO",\n  "2_Harmonize": "Map DLO fields -> Standard DMO (Individual, Contact Point Email)",\n  "3_Unify": "Identity Resolution Rulesets -> Unified Individual",\n  "4_Act": "Calculated Insights + Segments -> Activations (Marketing, Agentforce, CRM)"\n}`,
    syntaxExplanation: 'Every Data Cloud workflow follows Ingest -> Harmonize -> Unify -> Segment & Activate.',
    company: 'OmniRetail Corp',
    scenarioProblem: 'A shopper had 3 different records across E-commerce Web, Mobile App, and Service Cloud, causing conflicting support experiences.',
    scenarioSolution: 'Connected all 3 sources into Data Cloud Data Streams, mapped to Individual DMO, and ran Fuzzy Name + Exact Email Identity Resolution.',
    scenarioOutcome: 'Unified 4.2M profiles into 2.6M Golden Records powering live CRM Data Graphs and Agentforce.',
    demoSteps: [
      'Trace DLO -> DMO mapping in Customer 360 Data Model.',
      'Compare Batch Calculated Insights vs Streaming Insights.',
    ],
    mistakes: [
      'Treating Data Cloud like a standard transactional relational DB inside Sales Cloud.',
      'Weak Identity Resolution match rules that accidentally merge distinct family members sharing one home phone.',
    ],
    interviewQ1: ['What is the difference between a DLO (Data Lake Object) and a DMO (Data Model Object)?', 'DLOs hold raw ingested data mirroring the source schema; DMOs are harmonized, standardized Customer 360 entities used for Identity Resolution and Segmentation.'],
    interviewQ2: ['What does Identity Resolution produce in Data Cloud?', 'Unified Profiles (e.g., `UnifiedIndividual__dlm`) by linking matching source records via Match Rules and choosing winning attribute values via Reconciliation Rules.'],
    interviewQ3: ['What is Zero-Copy Data Federation in Data Cloud?', 'Bi-directional query/sharing integration with external platforms like Snowflake, Google BigQuery, or Databricks without physically copying or ETL-duplicating rows.'],
    assignmentTask: 'Map a retail customer dataset (POS, Web, CRM) through Data Stream -> DMO -> Identity Resolution -> Activation.',
    deliverable: 'Data Cloud Harmonization Diagram.',
  },
  {
    id: 'adv-agentforce',
    order: 13,
    title: 'Agentforce',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'Build autonomous AI agents with Salesforce Agentforce using the Atlas Reasoning Engine, Topics, Actions (Flows/Apex/Prompts), and Einstein Trust Layer.',
    coreConcepts: [
      'Agent Builder architecture: Agent -> **Topics** (classify user intent & scope boundaries) -> **Actions** (Flow, Apex InvocableMethod, or Prompt Templates).',
      'Atlas Reasoning Engine plans multi-step reasoning loops, evaluates instructions, invokes actions, and verifies grounded responses.',
      'Einstein Trust Layer enforces PII masking, zero-data retention with LLM partners, toxicity scoring, and Prompt Defense.',
    ],
    keyRules: [
      'Write clear, deterministic Topic Classification Descriptions and Action Instructions—Atlas relies on them to pick the right tool!',
      'Always ground Agents using Data Cloud RAG / Retriever indexes and enforce RBAC so Agents run within user/data boundaries.',
    ],
    syntaxTitle: 'Agentforce Topic + Apex Action Structure',
    syntaxLang: 'apex',
    syntaxCode: `public with sharing class OrderStatusAgentAction {\n    public class Request {\n        @InvocableVariable(required=true description='Order number like ORD-1042')\n        public String orderNumber;\n    }\n    public class Response {\n        @InvocableVariable(description='Current fulfillment status and tracking URL')\n        public String statusSummary;\n    }\n    @InvocableMethod(label='Check Order Status' description='Looks up real-time order shipping status')\n    public static List<Response> checkStatus(List<Request> reqs) { ... }\n}`,
    syntaxExplanation: 'Rich `@InvocableVariable` and `@InvocableMethod` descriptions guide the Atlas Reasoning Engine directly.',
    company: 'AeroSupport Services',
    scenarioProblem: 'Tier-1 support agents spent 65% of chat volume answering repetitive "Where is my order?" and refund policy queries.',
    scenarioSolution: 'Configured an Agentforce Service Agent with Order Lookup Topic, Invocable Apex Action, and Data Cloud Knowledge Retriever.',
    scenarioOutcome: 'Resolved 58% of incoming inquiries autonomously while handing complex claims seamlessly to human reps.',
    demoSteps: [
      'Design a Topic with Scope, Instructions, and 2 Actions.',
      'Inspect Prompt Builder (Field Generation, Sales Email, Flex templates).',
    ],
    mistakes: [
      'Writing vague Topic/Action descriptions, causing the reasoning engine to pick the wrong Action.',
      'Exposing unguarded DML Actions without human confirmation instructions.',
    ],
    interviewQ1: ['What are the core building blocks of an Agentforce Agent?', 'Agent Role/Profile, Topics (domain boundaries + instructions), Actions (Flows, Invocable Apex, Prompt Templates), and the Atlas Reasoning Engine.'],
    interviewQ2: ['How does the Einstein Trust Layer protect enterprise CRM data during LLM calls?', 'It masks PII before sending prompts to LLMs, enforces zero-data-retention agreements, checks for toxicity/hallucination, and logs audit trails.'],
    interviewQ3: ['How do you make an Apex class usable as an Agentforce Custom Action?', 'Expose a `public static` method annotated with `@InvocableMethod` using descriptive `@InvocableVariable` Request/Response wrapper classes.'],
    assignmentTask: 'Design an Agentforce Student Advisor Agent with 2 Topics (Course Recommendation & Lab Troubleshooting) and explicit Action specs.',
    deliverable: 'Agentforce Topic & Action Blueprint.',
  },
  {
    id: 'adv-experience-cloud',
    order: 14,
    title: 'Experience Cloud',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'Launch branded Customer Portals, Partner PRM sites, and Help Centers powered by LWR (Lightning Web Runtime) and external Sharing Sets.',
    coreConcepts: [
      'LWR (Lightning Web Runtime) delivers ultra-fast, single-page LWC-first sites compared to older Aura templates.',
      'External Licenses: Customer Community (uses Sharing Sets—no Role!), Customer Community Plus (full Role Hierarchy & Apex Sharing), Partner Community (Sales objects + Roles).',
      'Guest User security: Strict External OWD = Private + Guest User Sharing Rules (Read-Only max) + explicit LWC/Apex checks.',
    ],
    keyRules: [
      'Customer Community license users get record access via **Sharing Sets** (matching `User.AccountId == Case.AccountId`), not Role Hierarchy.',
      'Never grant Guest Users Edit/Delete permissions or broad Read access to internal objects.',
    ],
    syntaxTitle: 'Experience Cloud License Comparison',
    syntaxLang: 'json',
    syntaxCode: `{\n  "CustomerCommunity": { "roles": false, "sharing": "Sharing Sets", "objects": "Cases, Custom Objects" },\n  "CustomerCommunityPlus": { "roles": true, "sharing": "Roles, Sharing Rules, Apex Sharing", "objects": "Cases, Custom + Reports" },\n  "PartnerCommunity": { "roles": true, "sharing": "Full Role/Sharing", "objects": "Leads, Opportunities, Campaigns" }\n}`,
    syntaxExplanation: 'If external partners need Lead/Opportunity pipeline access, Partner Community license is mandatory.',
    company: 'EduPortal Network',
    scenarioProblem: '10,000 external students needed to log into a portal and view ONLY their own Support Cases and Enrollments.',
    scenarioSolution: 'Deployed an LWR Experience Site with Customer Community licenses and a Sharing Set matching `User.ContactId = Enrollment__c.Student_Contact__c`.',
    scenarioOutcome: 'Fast mobile-friendly student portal at 1/3 the license cost of Plus licenses.',
    demoSteps: [
      'Configure External OWD in Sharing Settings.',
      'Design a Sharing Set mapping User Contact/Account to Case/Custom Object.',
    ],
    mistakes: [
      'Trying to assign a Role or Opportunity access to a standard Customer Community user.',
      'Leaving Guest User profile overly permissive on a public site.',
    ],
    interviewQ1: ['How do standard Customer Community license users gain access to their own Cases?', 'Through a **Sharing Set** mapping `User.Account` or `User.Contact` to the target record’s Account/Contact lookup.'],
    interviewQ2: ['Which Experience Cloud license is required for external dealers to manage Leads and Opportunities?', 'Partner Community license.'],
    interviewQ3: ['Why should new Experience Cloud portals prefer LWR templates over Aura templates?', 'LWR compiles lightweight static/LWC bundles with dramatically faster Time-to-First-Byte, modern CSS grid flexibility, and no Aura runtime overhead.'],
    assignmentTask: 'Architect an Experience Cloud Student & Partner Portal specifying License choices, External OWD, and Sharing Sets.',
    deliverable: 'Experience Cloud Security & License Design.',
  },
  {
    id: 'adv-marketing-cloud',
    order: 15,
    title: 'Marketing Cloud',
    estimatedMinutes: 30,
    level: 'Intermediate',
    summary: 'Orchestrate omnichannel customer journeys (Email, SMS, Push) in Marketing Cloud Engagement using Data Extensions, Journey Builder, AMPscript, and Marketing Cloud Connect.',
    coreConcepts: [
      'Data Extensions (DEs) act as relational tables (Sendable vs Non-Sendable) replacing legacy Subscriber Lists for scale.',
      'Journey Builder automates multi-step customer journeys triggered by Salesforce Data Events, API Events, or Data Extensions with Decision Splits and Wait steps.',
      'Marketing Cloud Connect bridges Sales/Service Cloud to Marketing Cloud via Synchronized Data Extensions and Individual Email Results.',
    ],
    keyRules: [
      'Always use Subscriber Key (typically the 18-character Salesforce Contact/Lead ID) consistently across every channel to prevent duplicate billing contacts.',
      'Use Automation Studio SQL Query Activities to segment large Data Extensions cleanly before Journey entry.',
    ],
    syntaxTitle: 'AMPscript Personalization Example',
    syntaxLang: 'html',
    syntaxCode: `%%[\n  var @firstName, @courseName\n  set @firstName = AttributeValue("FirstName")\n  set @courseName = Lookup("Enrollments_DE", "CourseTitle", "SubscriberKey", _subscriberkey)\n]%%\nHello %%=ProperCase(@firstName)=%%, continue your %%=v(@courseName)=%% module today!`,
    syntaxExplanation: 'AMPscript executes server-side at send time to pull dynamic values from relational Data Extensions.',
    company: 'GlobalLearn Marketing',
    scenarioProblem: 'Students signed up for a webinar in Salesforce Campaign but received disconnected generic blasts days later.',
    scenarioSolution: 'Connected Sales Cloud via Marketing Cloud Connect -> Journey Builder Salesforce Data Entry Event -> Personalized AMPscript Welcome + 48h Reminder.',
    scenarioOutcome: 'Webinar attendance increased 34% and unsubscribes dropped.',
    demoSteps: [
      'Compare Lists vs Data Extensions vs Synchronized Data Extensions.',
      'Trace a Journey Builder Entry Source -> Wait -> Engagement Split -> Email.',
    ],
    mistakes: [
      'Using Email Address as Subscriber Key instead of the immutable 18-char Contact/Lead ID.',
      'Forgetting CAN-SPAM / GDPR Commercial vs Transactional Send Classification.',
    ],
    interviewQ1: ['What should you use as the Subscriber Key when integrating Marketing Cloud with Sales/Service Cloud?', 'The 18-character Salesforce Contact, Lead, or Person Account ID (`003...` / `00Q...`) so email changes never split subscriber history.'],
    interviewQ2: ['What is the difference between Journey Builder and Automation Studio?', 'Automation Studio handles batch ETL, SQL queries, imports, and scheduled triggers; Journey Builder orchestrates individualized 1:1 customer journeys with branching and real-time events.'],
    interviewQ3: ['How does Marketing Cloud Connect handle "Synchronized Data Extensions"?', 'It polls Sales/Service Cloud objects on a configurable cadence (minimum 15 mins) to replicate selected CRM objects/fields into Marketing Cloud DEs.'],
    assignmentTask: 'Design an automated Abandoned Enrollment Journey using Data Extensions, Decision Split, and AMPscript personalization.',
    deliverable: 'Journey & Data Extension Architecture.',
  },
  {
    id: 'adv-mulesoft',
    order: 16,
    title: 'MuleSoft',
    estimatedMinutes: 35,
    level: 'Advanced',
    summary: 'MuleSoft Anypoint Platform implements API-led connectivity (System, Process, Experience APIs) using RAML/OAS specs and DataWeave transformations.',
    coreConcepts: [
      'API-Led 3-Tier Architecture: **System APIs** (unlock SAP, DB, Salesforce), **Process APIs** (orchestrate & transform), **Experience APIs** (tailored for Mobile, Web, Partner portals).',
      'Anypoint Studio + DataWeave (`dw 2.0`) transforms JSON, XML, CSV, and Salesforce objects declaratively.',
      'MuleSoft Salesforce Connector supports OAuth/JWT, Bulk API 2.0, Composite, and Replay Channel Listener for Platform Events/CDC.',
    ],
    keyRules: [
      'Avoid point-to-point spaghetti integrations—compose reusable System and Process APIs managed behind Anypoint API Manager policies (Rate Limiting, Client ID Enforcement).',
      'Implement Dead Letter Queues (Anypoint MQ) and watermarking for resilient batch syncs.',
    ],
    syntaxTitle: 'DataWeave 2.0 CRM Payload Transform',
    syntaxLang: 'javascript',
    syntaxCode: `%dw 2.0\noutput application/json\n---\n{\n  External_Id__c: payload.erpCustomerId,\n  Name: payload.companyName,\n  AnnualRevenue: payload.revenue as Number,\n  Active__c: if (payload.status == "OPEN") "Yes" else "No"\n}`,
    syntaxExplanation: 'DataWeave converts incoming ERP JSON directly into Salesforce SObject field mappings in 6 readable lines.',
    company: 'Apex Enterprise Group',
    scenarioProblem: '14 brittle point-to-point scripts connected Salesforce to SAP, Workday, and Stripe directly, breaking whenever any system changed.',
    scenarioSolution: 'Deployed MuleSoft 3-tier API-led connectivity: Salesforce System API + Order Process API + Portal Experience API.',
    scenarioOutcome: 'Reused the Salesforce System API across 5 projects and cut new integration delivery time by 60%.',
    demoSteps: [
      'Map System, Process, and Experience API layers.',
      'Practice DataWeave 2.0 `map` transformation.',
    ],
    mistakes: [
      'Putting Salesforce SOQL logic inside Experience APIs instead of System APIs.',
      'Skipping API Manager Client ID Enforcement / SLA tiers on public Experience APIs.',
    ],
    interviewQ1: ['What are the 3 layers of MuleSoft API-led connectivity?', 'System APIs (wrap core backend systems), Process APIs (compose business logic/orchestration), and Experience APIs (shape payloads for specific consumer channels).'],
    interviewQ2: ['What is DataWeave in MuleSoft?', 'MuleSoft’s functional expression language used inside Mule flows to map and transform data across JSON, XML, CSV, Java, and flat files.'],
    interviewQ3: ['How does MuleSoft listen to Salesforce record changes in near-real time?', 'Using the Salesforce Connector’s Replay Channel Listener / Pub/Sub API connector subscribed to Change Data Capture (`/data/ChangeEvents`) or Platform Events with replayId persistence.'],
    assignmentTask: 'Design an API-led MuleSoft integration connecting Salesforce, SAP ERP, and a Mobile App with DataWeave mapping.',
    deliverable: '3-Layer API Architecture + DataWeave Script.',
  },
  {
    id: 'adv-pd1-trailhead-practice',
    order: 17,
    title: 'PD1 Exam Prep — Trailhead Strategy, Practice Questions & Scenario Method',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Prepare systematically for **Salesforce Platform Developer I (PD1)** using **Salesforce Trailhead**, targeted **Practice Questions**, and a repeatable **Scenario-Based Question** elimination framework.',
    customTheory: [
      '**Salesforce Trailhead & Official PD1 Blueprint**: PD1 tests 60 scored multiple-choice/multi-select questions in 105 minutes (68% passing score = 41/60) across four weighted sections: **Developer Fundamentals (23%)**, **Process Automation & Logic (30%)**, **User Interface / LWC (25%)**, and **Testing, Debugging & Deployment (22%)**. Pair the official Trailhead *"Prepare for Your Salesforce Platform Developer I Credential"* Trailmix with hands-on Superbadges (**Apex Specialist**, **Process Automation Specialist**, **Lightning Web Components Specialist**) in a free Developer Edition / Trailhead Playground.',
      '**How to Solve PD1 Scenario-Based Questions**: Most PD1 questions describe a realistic business problem rather than asking pure definitions. Apply the **4-Filter PD1 Decoder**: (1) *Can declarative Flow or Formula/Roll-Up solve it cleanly without code?* (2) *Before-Save vs After-Save / Sync vs Async (`@future`, Queueable, Batch)?* (3) *Does the option violate Governor Limits (SOQL/DML in loops) or 75% Test rules?* (4) *Does it honor Security (`with sharing`, `WITH USER_MODE`, Permission Sets)?*',
      '**Practice Question & Distractor Traps**: Watch out for classic exam traps: options recommending legacy **Workflow Rules / Process Builder** (retired for new builds → choose Flow), passing `result.data` to `refreshApex()`, putting DML before an HTTP callout, modifying `@api` props inside a child LWC, or forgetting that `Trigger.newMap` is `null` in `before insert`.',
    ],
    topicGroups: [
      {
        heading: 'Trailhead Preparation & Exam Blueprint',
        points: [
          '**Official PD1 Exam Weights**: Process Automation & Logic (**30%**), User Interface / LWC (**25%**), Developer Fundamentals (**23%**), Testing, Debugging & Deployment (**22%**).',
          '**Trailhead Hands-On Labs**: Complete *Apex Basics & Database*, *Apex Triggers*, *Apex Testing*, *Asynchronous Apex*, *Lightning Web Components Basics*, and *Salesforce CLI / SFDX* modules in Playgrounds.',
          '**Superbadge Readiness**: Building *Apex Specialist* and *LWC Specialist* forces you to debug real bulk trigger limits, `HttpCalloutMock`, and `@wire`/`refreshApex` bugs before exam day.',
        ],
      },
      {
        heading: 'Practice Questions & Scenario Elimination Method',
        points: [
          '**Step 1 — Spot Legacy Distractors**: Eliminate options proposing Workflow Rules, Process Builder, Aura (when LWC is asked), or `@isTest(SeeAllData=true)`.',
          '**Step 2 — Check Limits & Bulkification**: Eliminate any Apex snippet containing `[SELECT ...]` or `insert/update` inside a `for` loop.',
          '**Step 3 — Match Multi-Select Exact Counts**: When a prompt says *"Choose 2 answers"*, verify each selected choice works independently rather than contradicting the other.',
        ],
      },
    ],
    coreConcepts: [
      'PD1 Format: 60 scored questions (+5 unscored), 105 minutes, 68% pass threshold, weighted heavily toward Automation/Apex (30%) & LWC (25%).',
      'Salesforce Trailhead: Combine Official PD1 Trailmix, Playground coding drills, and Apex/LWC Superbadges.',
      'Scenario Question Method: Filter every option through Declarative-First, Order of Execution, Governor Bulkification, and Security Boundaries.',
    ],
    keyRules: [
      'Read the LAST sentence of every PD1 scenario twice ("Which two solutions...", "What is the most efficient...") before reading the 4 options.',
      'When a question asks for the *"fastest"* or *"no-code"* way to update a field on the SAME record being saved, choose a **Before-Save Record-Triggered Flow** over an After-Save Flow or Apex Trigger.',
    ],
    syntaxTitle: 'Example 1: Worked PD1 Practice Question — Order of Execution & Governor Trace',
    syntaxLang: 'apex',
    syntaxCode: `// PD1 PRACTICE QUESTION:
// A developer runs this code via Execute Anonymous on an Account with 2 Contacts.
// What is the exact Governor Limit & Trigger impact?
List<Account> accts = [SELECT Id, Name FROM Account LIMIT 50];
for (Account a : accts) {
    List<Contact> cons = [SELECT Id FROM Contact WHERE AccountId = :a.Id]; // <-- TRAP!
    a.Description = 'Contacts: ' + cons.size();
}
update accts;
// CORRECT ANSWER: Throws System.LimitException if accts.size() > 99 (SOQL inside loop!),
// and wastes 50/100 SOQL queries even for 50 accounts.
// FIX: Use AggregateResult or Parent-to-Child subquery:
// [SELECT Id, (SELECT Id FROM Contacts) FROM Account LIMIT 50] -> ONLY 1 SOQL query!`,
    syntaxExplanation: 'PD1 code-snippet questions regularly embed SOQL or DML inside loops—spot the loop query first and replace it with a subquery or Map.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Worked PD1 Scenario — Declarative vs Apex Decision',
        language: 'apex',
        code: `// SCENARIO:
// When an Opportunity Stage changes to 'Closed Won', calculate Total_Won_Deals__c
// on the parent Account and block deletion of Closed Won Opportunities.
//
// EVALUATION:
// A) Roll-Up Summary Field on Account? -> YES! Account <-> Opportunity supports standard RUS!
// B) Block Deletion via Validation Rule? -> NO! Validation Rules only run on Insert/Update, NOT Delete!
// C) Block Deletion via Before-Delete Trigger + .addError()? -> YES!
//    (or Before-Delete Record-Triggered Flow? Wait: Record-Triggered Before-Delete Flow CAN evaluate
//     deletion, though Flow cannot directly addError on delete prior to newer custom error elements,
//     whereas Before Delete Apex Trigger + Trigger.old[i].addError('...') is classic PD1!)`,
        explanation: 'Tests the subtle boundary between Roll-Up Summaries, Validation Rules (never fire on delete), and Before-Delete enforcement.',
      },
    ],
    company: 'TrailCertified Academy',
    scenarioProblem: 'Developers memorized Apex syntax but scored 58% on PD1 mock exams due to missing scenario nuances around Order of Execution, Before-Save Flows, and LWC caching.',
    scenarioSolution: 'Adopted the 4-Filter PD1 Decoder across 200+ timed scenario questions alongside Trailhead Superbadge builds.',
    scenarioOutcome: 'Mock scores rose from 58% to 88%, clearing PD1 on the first attempt.',
    demoSteps: [
      'Map your current weak domains against the 4 official PD1 exam weights.',
      'Walk through the 4-Filter PD1 Decoder on 2 worked scenario examples.',
      'Launch the Academy 100-MCQ module quiz and PD1 Certification Mock Exam.',
    ],
    mistakes: [
      'Memorizing exam dumps instead of verifying code/Flow behavior inside a Trailhead Playground.',
      'Picking Process Builder or Workflow Rule in scenario answers when Record-Triggered Flow is listed.',
      'Forgetting that Validation Rules do NOT execute on record deletion.',
    ],
    interviewQ1: ['What are the 4 exam sections and passing score for Salesforce Platform Developer I (PD1)?', 'Developer Fundamentals (23%), Process Automation & Logic (30%), User Interface (25%), and Testing, Debugging & Deployment (22%); 60 questions in 105 minutes with a 68% passing score.'],
    interviewQ2: ['Which Trailhead Superbadges best prepare you for PD1?', 'Apex Specialist, Process Automation Specialist, and Lightning Web Components Specialist—because they require bulkification, callout mocks, Flows, and LWC Apex wiring.'],
    interviewQ3: ['In PD1 scenario questions, when is a Before-Save Flow preferred over an Apex Trigger?', 'When updating fields on the triggering record itself without complex cross-object Maps, `after undelete`, or >2,000 loop elements—Before-Save Flow runs 10x faster with zero Apex boilerplate.'],
    assignmentTask: 'Complete a timed 30-question PD1 practice sprint and write out why each wrong option is a distractor across 5 scenario questions.',
    deliverable: 'PD1 Weak-Domain Scorecard & Error Log.',
  },
  {
    id: 'adv-pd1-scenarios-flow-sec',
    order: 18,
    title: 'PD1 Practice — Flow, Security, Data Management & Automation Scenarios',
    estimatedMinutes: 45,
    level: 'Intermediate',
    summary:
      'Drill high-yield **PD1 Scenario-Based Questions** across **Flow Scenarios**, **Security Scenarios**, **Data Management Scenarios**, and **Automation Scenarios** with exact worked solutions.',
    customTheory: [
      '**Flow & Automation Scenarios**: Expect questions comparing **Before-Save (`Fast Field Updates`)** vs **After-Save (`Actions & Related Records`)**, **Screen Flows**, **Scheduled Flows**, **Fault Paths**, and **Apex Triggers**. Example rule: If you must update a related Child record or send an Email/HTTP Callout when an Opportunity closes, use an **After-Save Flow** (or Apex Trigger if restoring from Recycle Bin via `after undelete` or performing partial `Database.update(..., false)` saves). Never place `Get Records` or `Update Records` inside a Flow **Loop**—assign values into a **Record Collection Variable** and perform ONE bulk DML element after the loop!',
      '**Security Scenarios**: Always distinguish **Record Visibility** vs **Object/Field Access**: (1) *User cannot see ANY Account records* → Profile/Permission Set Object `Read` missing; (2) *User sees Accounts owned by peers when they shouldn’t* → OWD is `Public Read Only`/`Public Read/Write` instead of `Private` (remember Role Hierarchy & Sharing Rules can ONLY open access, NEVER restrict below OWD!); (3) *10 users in a Permission Set Group shouldn’t export reports* → add a **Muting Permission Set** inside the PSG; (4) *Apex runs in System Mode by default* → enforce `with sharing` + `WITH USER_MODE` (or `Security.stripInaccessible()`).',
      '**Data Management Scenarios**: Choose **Data Import Wizard** for <= 50,000 standard/custom records with built-in duplicate matching and no-delete needs; choose **Data Loader** (or Bulk API 2.0) for 50,000–5,000,000+ records, scheduled CLI loads, `Delete`/`Hard Delete`, or exporting Recycle Bin rows (`Export All`). Watch out for **15-char vs 18-char IDs** (`CASESAFEID(Id)`) in Excel VLOOKUPs and using **External IDs** with `upsert` to load Parent + Child relationships cleanly.',
    ],
    topicGroups: [
      {
        heading: 'Flow & Automation Scenario Patterns',
        points: [
          '**Same-Record Defaulting**: Before-Save Record-Triggered Flow (Step #5 in Order of Execution—no extra DML, fires before Validation Rules!).',
          '**Cross-Object Update / Email / Callout**: After-Save Record-Triggered Flow (Step #14) or Asynchronous Path (required for external HTTP callouts!).',
          '**Flow Bulkification Rule**: Never put Pink Data Elements (`Get`/`Create`/`Update`/`Delete`) inside a Flow Loop; collect into a Collection Variable + single Update after loop.',
          '**Trigger vs Flow**: Choose Apex Trigger for `after undelete`, complex `Map<Id, T>` joins, `Database.*(allOrNone=false)` partial commits, or >2,000 executed elements.',
        ],
      },
      {
        heading: 'Security & Data Management Scenario Patterns',
        points: [
          '**OWD + Sharing**: Start restrictive (`Private`), open vertically via **Role Hierarchy** (unchecked on Custom Objects if managers shouldn’t see!), horizontally via **Sharing Rules** or **Apex Managed Sharing** (`AccountShare`).',
          '**Bypassing Apex Sharing vs FLS**: `with sharing` enforces record sharing; `WITH USER_MODE` / `Security.stripInaccessible()` enforces **both CRUD/FLS AND Sharing** in SOQL/DML.',
          '**Data Loader vs Import Wizard**: Import Wizard caps at 50k rows and excludes Opportunities/Tasks/Deletes; Data Loader handles 5M+ rows and deletes.',
          '**Upsert + External ID**: Links Child records (Contacts/Opps) to Parent Accounts in one load without querying Salesforce 18-char IDs first.',
        ],
      },
    ],
    coreConcepts: [
      'Flow Scenarios: Before-Save vs After-Save, Loop + Collection bulkification, Fault Paths, and Asynchronous Paths for Callouts.',
      'Security Scenarios: OWD -> Role Hierarchy -> Sharing Rules -> Muting Permission Sets -> `with sharing` + `WITH USER_MODE`.',
      'Data Management Scenarios: Import Wizard (<=50k) vs Data Loader (5M+), Duplicate/Matching Rules, `upsert` External IDs, and `CASESAFEID(Id)`.',
    ],
    keyRules: [
      'On PD1, **Criteria-Based Sharing Rules** cannot restrict access—they ONLY grant broader Read or Read/Write access above a `Private` or `Public Read Only` OWD.',
      'If a Record-Triggered Flow modifies the triggering record in **Before-Save**, those changes are saved automatically WITHOUT needing an Update Records element!',
    ],
    syntaxTitle: 'Example 1: Security & Automation Scenario Code — Enforcing FLS + Sharing in Apex',
    syntaxLang: 'apex',
    syntaxCode: `// SECURITY SCENARIO:
// A Lightning component calls an Apex controller to query Sensitive_Notes__c on Account
// and update Rating. Standard users must respect BOTH Sharing Rules AND Field-Level Security!
public with sharing class SecureAccountController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getVisibleAccounts() {
        // WITH USER_MODE checks Object Read, Field FLS (Sensitive_Notes__c), AND Sharing!
        return [
            SELECT Id, Name, Rating, Sensitive_Notes__c
            FROM Account
            WHERE Rating != null
            WITH USER_MODE
            LIMIT 50
        ];
    }

    @AuraEnabled
    public static void updateRating(Id accId, String newRating) {
        update as user new Account(Id = accId, Rating = newRating);
    }
}`,
    syntaxExplanation: '`with sharing` + `WITH USER_MODE` / `as user` prevents privilege escalation when Apex serves UI users.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Data Management Scenario — External ID Upsert & Partial DML',
        language: 'apex',
        code: `// DATA MANAGEMENT SCENARIO:
// Nightly ERP sync sends 2,000 Contact records referencing Accounts by ERP_Code__c
// (not Salesforce Id). Valid Contacts must save even if 5 fail Validation Rules!
List<Contact> batch = new List<Contact>();
for (Integer i = 0; i < 5; i++) {
    Account parentRef = new Account(ERP_Code__c = 'ERP-' + i); // External ID foreign ref!
    batch.add(new Contact(
        LastName = 'SyncUser' + i,
        Contact_Ext_Id__c = 'CON-' + i,
        Account = parentRef
    ));
}
// Partial-success upsert by Contact_Ext_Id__c (allOrNone = false):
Database.UpsertResult[] results = Database.upsert(batch, Contact.Contact_Ext_Id__c, false);`,
        explanation: 'Uses an External ID reference (`new Account(ERP_Code__c = ...)`) to link parents without SOQL plus `Database.upsert(..., false)` for partial success.',
      },
    ],
    company: 'GlobalFin CRM',
    scenarioProblem: 'Audit revealed: (1) a Flow executed 200 Updates inside a Loop hitting CPU limits, (2) an Apex controller leaked restricted SSN fields due to missing FLS checks, and (3) Excel VLOOKUP corrupted 15-char Account exports.',
    scenarioSolution: 'Refactored the Flow to assign a Collection Variable and execute 1 Update after the loop, added `WITH USER_MODE` to Apex, and exported `CASESAFEID(Id)` via Data Loader.',
    scenarioOutcome: 'Passed security audit with zero limit crashes and 100% clean data migrations.',
    demoSteps: [
      'Trace Flow Loop -> Assignment -> Collection -> Single Update refactoring.',
      'Audit a `without sharing` vs `with sharing` + `WITH USER_MODE` security scenario.',
      'Select Data Loader vs Import Wizard across 4 migration constraints.',
    ],
    mistakes: [
      'Putting `Get Records` or `Update Records` inside a Flow Loop element.',
      'Assuming `with sharing` checks Field-Level Security (it checks ONLY record sharing—use `WITH USER_MODE` or `stripInaccessible()` for FLS!).',
      'Recommending Sharing Rules to *hide* records when OWD is `Public Read/Write`.',
    ],
    interviewQ1: ['Does `with sharing` enforce Object CRUD and Field-Level Security (FLS)?', 'No! `with sharing` enforces ONLY record-level sharing (OWD, Role Hierarchy, Sharing Rules). Use `WITH USER_MODE`, `as user`, or `Security.stripInaccessible()` to enforce CRUD and FLS.'],
    interviewQ2: ['How do you bulkify a Flow that must update 50 child Contacts per Account?', 'Loop over the `Get Records` collection, use an `Assignment` element inside the loop to set values and `Add` each record to a new Record Collection variable, then run ONE `Update Records` element AFTER the loop ends.'],
    interviewQ3: ['When importing 150,000 Leads that must trigger Duplicate Rules and exclude 200 deleted records, which tool fits best?', 'Data Loader (with Bulk API enabled; `Export All` recovers archived/Recycle Bin rows; Import Wizard is capped at 50,000 rows).'],
    assignmentTask: 'Write scenario solutions for 1 Flow bulkification case, 1 Security OWD+Muting PermSet case, and 1 Data Loader External-ID Upsert case.',
    deliverable: '3 Scenario Architecture Solutions.',
  },
  {
    id: 'adv-pd1-soql-apex-practice',
    order: 19,
    title: 'PD1 Practice — SOQL, SOSL, Triggers, Async & LWC Questions',
    estimatedMinutes: 45,
    level: 'Advanced',
    summary:
      'Solve realistic **SOQL / Apex Questions** covering **Relationship Queries**, **Bulk Triggers**, **Context Variables**, **Governor Limits**, **Async Apex**, **Testing**, and **LWC `@wire` vs Imperative** traps.',
    customTheory: [
      '**SOQL & SOSL Practice Patterns**: Exam questions test exact relationship syntax: going Child → Parent uses singular dot notation (`Contact` → `Account.Name`, or Custom `Enrollment__c` → `Course__r.Title__c`), whereas Parent → Child uses a nested subquery with the **plural Child Relationship Name** (`SELECT Name, (SELECT LastName FROM Contacts) FROM Account`, or `(SELECT Id FROM Enrollments__r)`). Remember `GROUP BY` queries return `List<AggregateResult>` where aliases are read via `ar.get(\'expr0\')` or `ar.get(\'totalAmt\')`, and `SOSL` returns `List<List<SObject>>` across multiple unrelated objects.',
      '**Apex, Triggers & Async Practice Patterns**: Master the classic Trigger context matrix: `Trigger.newMap` is **NULL in `before insert`** (no record IDs exist yet!), while `Trigger.old` / `Trigger.oldMap` exist only on `update` and `delete`. Always bulkify using `Set<Id>` + `Map<Id, Parent>` (`O(1)` lookup), guard against recursion via `private static Set<Id> processedIds`, and split callouts out of Triggers using `Queueable` implementing `Database.AllowsCallouts` (preferred over `@future` because Queueable accepts SObjects and supports chaining!).',
      '**Testing & LWC Practice Patterns**: Remember `Test.startTest()` resets Governor Limits and `Test.stopTest()` executes asynchronous jobs synchronously; `System.runAs(user)` avoids `MIXED_DML_OPERATION`; `HttpCalloutMock` + `Test.setMock()` tests REST callouts offline; and in LWC, `@wire` requires `@AuraEnabled(cacheable=true)` (no DML allowed!) while imperative calls handle DML followed by `notifyRecordUpdateAvailable()`.',
    ],
    topicGroups: [
      {
        heading: 'Top 5 SOQL / SOSL Question Traps',
        points: [
          '**Child → Parent (`__r`)**: `SELECT Id, Course__r.Title__c FROM Enrollment__c` (`__c` changes to `__r`).',
          '**Parent → Child (`__r` plural)**: `SELECT Name, (SELECT Id FROM Contacts) FROM Account` (never write `FROM Contact` inside the subquery!).',
          '**Selective SOQL (>200k records)**: Filter on indexed fields (`Id`, `Name`, `ExternalId`, `Lookup`, `CreatedDate`) and avoid leading wildcards (`LIKE \'%abc\'`) or negative operators (`!=`) on huge tables.',
          '**`WHERE Id IN :idSet` vs `NULL`**: Always bind collections cleanly and remember `WHERE Amount != NULL` uses non-selective scans if most rows aren’t null.',
          '**SOSL Syntax**: `List<List<SObject>> res = [FIND \'Cloud*\' IN NAME FIELDS RETURNING Account(Name), Lead(Company)];`',
        ],
      },
      {
        heading: 'Top 5 Apex / Trigger / LWC Question Traps',
        points: [
          '**`Trigger.newMap` in `before insert`**: Always `null` because IDs are assigned only after initial DB save (Step #7).',
          '**`CalloutException: uncommitted work pending`**: Never run `insert`/`update` BEFORE `Http().send(req)` in the same transaction.',
          '**`Database.insert(list, false)`**: Allows valid rows to commit while inspecting `SaveResult.isSuccess()` / `getErrors()` on failed rows.',
          '**`@wire` vs Imperative**: `@wire` needs `cacheable=true` + `$` reactive params; `refreshApex` MUST receive the full provisioned object (`result`), not `result.data`.',
          '**LWC CustomEvent**: Must be strictly lowercase (`itempick`); `bubbles: false, composed: false` by default.',
        ],
      },
    ],
    coreConcepts: [
      'SOQL/SOSL Questions: Parent-to-child subqueries, Child-to-parent `__r`, `AggregateResult` + `HAVING`, and multi-object `FIND ... RETURNING`.',
      'Apex/Trigger Questions: `newMap` null in `before insert`, O(1) `Map<Id, SObject>`, `Queueable` vs `@future` vs `Batchable`, and `Database.SaveResult`.',
      'Testing & LWC Questions: `startTest/stopTest`, `HttpCalloutMock`, `cacheable=true` restrictions, `refreshApex`, and `CustomEvent` propagation.',
    ],
    keyRules: [
      'If a Trigger must invoke an external REST API on Opportunity Close, enqueue a `Queueable` job (`implements Queueable, Database.AllowsCallouts`)—triggers CANNOT make synchronous callouts!',
      'To prevent `QueryException: List has no rows for assignment to SObject`, query into `List<SObject>` rather than a single SObject variable.',
    ],
    syntaxTitle: 'Example 1: High-Frequency PD1 Question — Trigger + Map + Queueable Callout',
    syntaxLang: 'apex',
    syntaxCode: `// QUESTION: An Opportunity after-update trigger must sync Closed Won deals to ERP
// AND update a related Account Timestamp without hitting Governor or Callout limits.
public with sharing class OppTriggerHandler {
    private static Set<Id> syncedIds = new Set<Id>();

    public static void handleAfterUpdate(List<Opportunity> newList, Map<Id, Opportunity> oldMap) {
        Set<Id> wonAccountIds = new Set<Id>();
        List<Id> erpSyncOppIds = new List<Id>();

        for (Opportunity o : newList) {
            if (o.StageName == 'Closed Won' && oldMap.get(o.Id).StageName != 'Closed Won' && !syncedIds.contains(o.Id)) {
                syncedIds.add(o.Id);
                wonAccountIds.add(o.AccountId);
                erpSyncOppIds.add(o.Id);
            }
        }
        if (!wonAccountIds.isEmpty()) {
            // 1. Bulkified parent Account update (1 SOQL + 1 DML!)
            List<Account> toUpdate = new List<Account>();
            for (Id accId : wonAccountIds) {
                toUpdate.add(new Account(Id = accId, Last_Deal_Won__c = Date.today()));
            }
            update toUpdate;
        }
        if (!erpSyncOppIds.isEmpty()) {
            // 2. Callouts CANNOT run synchronously from a Trigger -> enqueue Queueable!
            System.enqueueJob(new ErpOppSyncQueueable(erpSyncOppIds));
        }
    }
}`,
    syntaxExplanation: 'Combines transition filtering (`oldMap`), recursion guarding (`syncedIds`), bulk parent update without extra SOQL, and `System.enqueueJob` for async callouts.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Parent-to-Child SOQL + SOSL + AggregateResult Practice Trace',
        language: 'soql',
        code: `-- A) Parent-to-Child Subquery (1 SOQL query returning Accounts + Won Opps):
SELECT Id, Name, (SELECT Name, Amount FROM Opportunities WHERE StageName = 'Closed Won')
FROM Account
WHERE Industry = 'Technology'

-- B) Aggregate SOQL with GROUP BY + HAVING:
SELECT AccountId, COUNT(Id) dealCount, SUM(Amount) totalWon
FROM Opportunity
WHERE StageName = 'Closed Won'
GROUP BY AccountId
HAVING SUM(Amount) > 100000

-- C) SOSL Multi-Object Search (returns List<List<SObject>>):
FIND {Acme*} IN ALL FIELDS RETURNING Account(Id, Name), Contact(Id, Email), Lead(Id, Company)`,
        explanation: 'Covers the exact 3 query structures most frequently tested on PD1.',
      },
    ],
    company: 'CloudScale Prep',
    scenarioProblem: 'Candidates confused `Trigger.newMap` in `before insert`, tried synchronous callouts inside triggers, and wrote `FROM Opportunity` instead of `FROM Opportunities` in subqueries.',
    scenarioSolution: 'Practiced live code-trace drills comparing Trigger context availability, SOQL subquery names, and `Queueable` callouts.',
    scenarioOutcome: '95% accuracy on PD1 Process Automation & Logic questions.',
    demoSteps: [
      'Trace `Trigger.new`, `old`, `newMap`, and `oldMap` across all 7 events.',
      'Convert an unbulkified loop query into a `Map<Id, Account>` or subquery.',
      'Spot the exact error in a `cacheable=true` DML + `refreshApex` LWC snippet.',
    ],
    mistakes: [
      'Accessing `Trigger.newMap` inside a `before insert` trigger (returns `null`!).',
      'Passing `this.records` (`result.data`) instead of the full wire provision object to `refreshApex()`.',
      'Using `@future` when you need to pass a `List<Opportunity>` (primitives/collections of primitives ONLY for `@future`—use `Queueable` for SObjects!).',
    ],
    interviewQ1: ['Why does `Queueable` beat `@future` in most PD1 scenarios?', 'Queueable supports non-primitive parameters (like SObjects and custom Apex objects), returns an AsyncApexJob ID for monitoring, and supports chaining (`System.enqueueJob` inside `execute`).'],
    interviewQ2: ['Which Trigger context variables are populated during `before insert` vs `after insert`?', '`before insert`: ONLY `Trigger.new` (no `newMap`, `old`, or `oldMap`). `after insert`: `Trigger.new` AND `Trigger.newMap` (IDs now exist!).'],
    interviewQ3: ['What happens if a `@wire` Apex method executes `insert new Task(...)`?', 'It fails at runtime with `"DML not allowed in cacheable method"`—imperative invocation without `cacheable=true` is required for DML.'],
    assignmentTask: 'Debug 3 broken PD1 snippets (before-insert `newMap`, DML inside `cacheable=true`, and SOQL inside trigger loop) and write corrected production code.',
    deliverable: '3 Debugged Apex/SOQL/LWC Solutions.',
  },
  {
    id: 'adv-pd1-revision',
    order: 20,
    title: 'PD1 Final Revision — Complete Admin, Cloud, Apex & SOQL Cheat Sheet',
    estimatedMinutes: 50,
    level: 'Intermediate',
    summary:
      'Complete last-mile **PD1 Revision** unifying all core pillars: **Security**, **Objects**, **Relationships**, **Automation**, **Flow**, **Data Management**, **Reports**, **Sales Cloud**, **Service Cloud**, **Apex Basics**, and **SOQL/SOSL**.',
    customTheory: [
      '**Part 1 Revision — Security, Objects, Relationships & Data Management**: Security layers from broadest to narrowest: **Org** (IP Ranges, Login Hours, Session Timeout) → **Object CRUD** (Profile + Permission Sets + Permission Set Groups/Muting) → **FLS** (Field Read/Edit) → **Record Access** (OWD `Private/RO/RW` → Role Hierarchy → Sharing Rules → Manual/Apex Sharing). Data Model: Standard vs Custom Objects (`__c`), Formula Fields (cross-object read-only) vs Roll-Up Summaries (**Master-Detail ONLY**: COUNT/SUM/MIN/MAX), Lookup (loose, optional) vs Master-Detail (cascade delete, inherited sharing, max 2/object), Many-to-Many **Junction Object** (2 M-D relationships), Self-Lookup, External Lookup (`__x`). Data Mgmt: Import Wizard (<=50k) vs Data Loader (5M+, `Delete`/`Hard Delete`), Matching + Duplicate Rules, CSV + `upsert` External IDs.',
      '**Part 2 Revision — Automation, Flow, Reports, Sales & Service Cloud**: Declarative Automation: Validation Rules (`true` = error blocked, Insert/Update only) → **Before-Save Flow** (same-record updates, 10x faster) → **After-Save Flow** (related records, Emails, async Callouts) → **Screen Flow** (UI wizard) → **Scheduled Flow** (batch) → **Approval Processes** (Entry Criteria, Steps, Initial/Final/Recall Actions). Legacy Workflow & Process Builder are retired—always choose Flow! Analytics: 4 Report types (**Tabular**, **Summary** [rows], **Matrix** [rows+cols], **Joined** [multi-block]) + **Dashboards** (Charts, Gauges, Tables, Metrics, Filters, Dynamic Running User). Clouds: **Sales Cloud** (`Lead -> Convert -> Account + Contact + Opportunity -> Products + Price Books + Quotes -> Closed Won/Lost` + Campaigns) & **Service Cloud** (`Email/Web-to-Case -> Assignment Rules -> Queues -> Escalation Rules -> Knowledge + Service Console + Omni-Channel`).',
      '**Part 3 Revision — Apex Basics, SOQL/SOSL, Triggers, Testing & LWC**: Apex Basics: strongly-typed, case-insensitive, uninitialized = `null`, `List` (ordered), `Set` (unique IDs), `Map<Id, T>` (O(1) lookup), `with sharing`, `try/catch/finally` (`LimitException` uncatchable!). Database & Limits: **100 SOQL / 150 DML / 10k DML rows / 50k SOQL rows** per sync transaction; never query/DML in loops! SOQL (`SELECT ... WHERE / ORDER BY / LIMIT / LIKE / IN / GROUP BY / HAVING / __r`) vs SOSL (`FIND ... RETURNING` across multiple objects). Triggers: 1 Trigger/Object → Handler Class + `Trigger.oldMap` change-check + recursion `Set<Id>`. Testing: `@isTest`, `@TestSetup`, `Test.startTest()/stopTest()`, `Assert.*`, `HttpCalloutMock`, **75% org + >0% trigger coverage**. LWC: `.html` (`lwc:if`, `for:each`), `.js` (`@api`, `@track`, `@wire $`, lowercase `CustomEvent`), `.js-meta.xml`.',
    ],
    topicGroups: [
      {
        heading: 'Revision 1 — Security, Objects, Relationships & Data Management',
        points: [
          '**Security**: OWD sets baseline (`Private` most restrictive); Role Hierarchy + Sharing Rules ONLY open access; Permission Sets add grants; Muting PermSets subtract inside a PSG.',
          '**Objects & Fields**: Picklist/Multi-Picklist (`INCLUDES()`), Auto Number, Record Types (control Picklist values + Page Layouts), Compact Layouts (Highlights Panel).',
          '**Relationships**: Lookup (no RUS, optional), Master-Detail (cascade delete, required, enables Roll-Up Summary, max 2/object), Junction Object (M:N), Self-Relationship (`Account.ParentId`).',
          '**Data Management**: Data Import Wizard (<=50k, no deletes) vs Data Loader (5M+, Bulk API, Hard Delete, Export All); Duplicate + Matching Rules; `CASESAFEID(Id)` 18-char export.',
        ],
      },
      {
        heading: 'Revision 2 — Automation, Flow, Reports, Sales & Service Cloud',
        points: [
          '**Flow & Automation**: Before-Save (`Fast Field Updates`) vs After-Save (`Actions & Related`); never put Pink Data Elements inside Flow Loops; Workflow & Process Builder are retired.',
          '**Reports & Dashboards**: Tabular (flat list), Summary (grouped rows + charts), Matrix (row+col grid), Joined (multi-report blocks); Dynamic Dashboards run as logged-in viewer.',
          '**Sales Cloud**: Campaign → Lead → Lead Conversion (Account + Contact + Opportunity) → Opportunity Stages → Products + Price Books → Quotes → Closed Won/Lost.',
          '**Service Cloud**: Email/Web-to-Case → Case Assignment Rule → Queue → Escalation Rule (SLA breach) → Knowledge + Service Console + Omni-Channel routing.',
        ],
      },
      {
        heading: 'Revision 3 — Apex Basics, SOQL/SOSL, Triggers, Testing & LWC',
        points: [
          '**Apex & Governor Limits**: 100 SOQL, 150 DML, 50k query rows, 10k DML rows; Collections (`List`, `Set`, `Map<Id, T>`); `Database.insert(list, false)` partial saves.',
          '**SOQL vs SOSL**: SOQL queries 1 object (+ `__r` relationships + `GROUP BY/HAVING`); SOSL searches text across multiple objects (`FIND ... RETURNING` → `List<List<SObject>>`).',
          '**Triggers & Testing**: `Before` validates/mutates `Trigger.new`; `After` updates children/enqueues `Queueable`; `@TestSetup` + `startTest/stopTest` + `Assert.*` → 75%+ coverage.',
        ],
      },
    ],
    coreConcepts: [
      'Declarative Stack Revision: Security (OWD/Profiles/PermSets), Objects & Relationships (M-D/Lookup/Junction), Flows, Data Mgmt, Reports & Sales/Service Cloud.',
      'Programmatic Stack Revision: Apex OOP & Collections, SOQL/SOSL, Governor Limits (100/150/50k/10k), Bulk Triggers & Async Apex.',
      'Quality & UI Stack Revision: `@isTest` + `HttpCalloutMock` (75%+), LWC (`@api`/`@wire`/Events/LDS), Git & `sf` Metadata Deployments.',
    ],
    keyRules: [
      'During final revision, trace the **20-Step Order of Execution** once cleanly: System Validation → Before Triggers → Before-Save Flow → Custom Validation → Save → After Triggers → Assignment/Auto-Response/Escalation → After-Save Flow → Roll-Up Summaries → Commit.',
      'Keep one golden rule top-of-mind for PD1: **Declarative First (Formula/RUS/Before-Save Flow), Bulkified Apex Second, 75%+ Assertions Third.**',
    ],
    syntaxTitle: 'Example 1: Rapid PD1 Revision — SOQL vs SOSL + Bulk Apex + Assertion Summary',
    syntaxLang: 'apex',
    syntaxCode: `// 1. SOQL Relationship Query (Child -> Parent __r AND Parent -> Child __r):
List<Account> accts = [
    SELECT Id, Name, Owner.Name, (SELECT Id, LastName FROM Contacts)
    FROM Account WHERE Industry = 'Finance' WITH USER_MODE LIMIT 20
];

// 2. SOSL Multi-Object Search:
List<List<SObject>> hits = [FIND 'Acme*' IN NAME FIELDS RETURNING Account(Name), Contact(Email)];

// 3. Bulk Map Lookup (Zero SOQL in Loop!):
Map<Id, Account> acctMap = new Map<Id, Account>(accts);
for (Contact c : (List<Contact>) hits[1]) {
    Account parent = acctMap.get(c.AccountId); // O(1) instant memory lookup
}`,
    syntaxExplanation: 'Summarizes user-mode relationship SOQL, multi-object SOSL, and O(1) `Map<Id, SObject>` lookup in 12 lines.',
    extraSyntaxExamples: [
      {
        title: 'Example 2: Complete PD1 Revision Checklist — Governor Limits & Order of Execution',
        language: 'json',
        code: `{
  "SyncGovernorLimits": {
    "SOQL_Queries": 100,
    "SOQL_Rows_Returned": 50000,
    "SOSL_Queries": 20,
    "DML_Statements": 150,
    "DML_Rows_Processed": 10000,
    "CPU_Time_ms": 10000,
    "Heap_Size_MB": 6
  },
  "TestCoverageRequired": "75% Org-Wide + >0% Every Trigger",
  "FastestSameRecordAutomation": "Before-Save Record-Triggered Flow (Step 5)"
}`,
        explanation: 'High-yield numeric limits and execution benchmarks to review 24 hours before sitting the PD1 exam.',
      },
    ],
    company: 'Salesforce Academy Final Sprint',
    scenarioProblem: 'Learners needed a unified last-day revision sheet bridging Admin declarative fundamentals (Security, Objects, Flows, Reports, Sales/Service Clouds) with Developer code (Apex, SOQL/SOSL, Triggers, Testing, LWC).',
    scenarioSolution: 'Consolidated all 21 curriculum domains into a single 3-part cheat sheet with exact numeric limits, relationship matrices, and side-by-side code snippets.',
    scenarioOutcome: 'Full end-to-end readiness for both Salesforce Admin and Platform Developer I certifications.',
    demoSteps: [
      'Review Part 1 (Security, Objects, Relationships, Data Management) in 10 minutes.',
      'Review Part 2 (Flow, Automation, Reports, Sales & Service Cloud) in 10 minutes.',
      'Review Part 3 (Apex, SOQL/SOSL, Triggers, Testing, LWC) and launch the PD1 Mock Exam.',
    ],
    mistakes: [
      'Neglecting Admin topics (Security, Flows, Sales/Service Cloud, Data Loader) while studying for PD1—Developer Fundamentals & Process Automation make up over half the exam!',
      'Confusing 100 Sync SOQL queries with 200 Async SOQL queries.',
      'Forgetting that Master-Detail is required for standard Roll-Up Summary fields.',
    ],
    interviewQ1: ['What are the synchronous vs asynchronous Apex SOQL and Heap limits?', 'Synchronous: 100 SOQL queries and 6 MB Heap. Asynchronous (`Batch`, `Queueable`, `@future`, `Schedulable`): 200 SOQL queries and 12 MB Heap (plus 60s CPU time vs 10s sync).'],
    interviewQ2: ['Summarize the Lead-to-Cash Sales Cloud flow vs Case Lifecycle in Service Cloud.', 'Sales Cloud: Campaign -> Lead -> Convert (Account + Contact + Opportunity) -> Products/Price Book -> Quote -> Closed Won/Lost. Service Cloud: Email/Web-to-Case -> Assignment Rule -> Queue -> Escalation Rule -> Knowledge/Omni-Channel -> Closed.'],
    interviewQ3: ['In the Order of Execution, what runs earlier: Before-Save Flow, Before Apex Trigger, or Custom Validation Rules?', 'Before Apex Trigger runs first (#3), followed by System Validation (#4), Before-Save Flow (#5), Custom Validation Rules (#6), and Database Save (#7).'],
    assignmentTask: 'Take the full PD1 Certification Mock Exam inside the Certifications tab and score >= 80% across all 4 weighted domains.',
    deliverable: 'Completed PD1 Revision Checklist & Mock Exam Score.',
  },
];

export const ADVANCED_MODULES: CurriculumModule[] = ADVANCED_SEEDS.map(hydrateAdv);

export const ALL_MODULES: CurriculumModule[] = [
  ...FUNDAMENTALS_AND_ADMIN_MODULES,
  ...DEV_AND_LWC_MODULES,
  ...ADVANCED_MODULES,
  ...PROMPT_BUILDER_MODULES,
];

export interface TrackMeta {
  id: TrackId;
  title: string;
  subtitle: string;
  level: string;
  moduleCount: number;
  color: string;
}

export const TRACK_CATALOG: TrackMeta[] = [
  {
    id: 'fundamentals',
    title: 'LEVEL 1 – Salesforce Fundamentals',
    subtitle: 'Introduction to Salesforce, Navigation, Data Model, Relationships & Data Management',
    level: 'Beginner',
    moduleCount: 5,
    color: '#0176D3',
  },
  {
    id: 'administrator',
    title: 'LEVEL 2 – Salesforce Administrator',
    subtitle: 'Security, Validation, Formulas, Flows, Approval Processes, Reports, Dashboards & Clouds',
    level: 'Beginner to Intermediate',
    moduleCount: 16,
    color: '#0B5CAB',
  },
  {
    id: 'developer',
    title: 'Salesforce Developer',
    subtitle: 'Apex OOP, collections, SOQL/SOSL, bulkified triggers, governor limits, async Apex & testing',
    level: 'Intermediate to Advanced',
    moduleCount: 23,
    color: '#1B365D',
  },
  {
    id: 'lwc',
    title: 'Lightning Web Components',
    subtitle: 'Lightning App Builder, Record Pages, HTML/CSS/ES6, Properties, Events, Wire, LDS & Apex',
    level: 'Intermediate to Advanced',
    moduleCount: 14,
    color: '#0369A1',
  },
  {
    id: 'advanced',
    title: 'Advanced Salesforce & PD1 Prep',
    subtitle: 'REST/SOAP, Sandboxes, VS Code, sf CLI, Git, CI/CD, Deployment, PD1 Practice & Full Revision',
    level: 'Advanced & Architect',
    moduleCount: 20,
    color: '#0F172A',
  },
  {
    id: 'prompt_builder',
    title: 'Prompt Builder & Agentforce AI',
    subtitle: 'Generative AI, Prompt Templates, Grounding, Trust Layer, Flow/Apex, Agentforce & 5 Real-World Projects',
    level: 'Intermediate to Advanced',
    moduleCount: 9,
    color: '#4F46E5',
  },
];

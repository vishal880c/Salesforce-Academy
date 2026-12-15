export interface DiagramHotspot {
  number: number;
  label: string;
  detail: string;
}

export interface SetupStepError {
  symptom: string;
  solution: string;
}

export interface SetupStepData {
  stepNumber: number;
  id: string;
  title: string;
  shortTitle: string;
  estimatedMinutes: number;
  summary: string;
  actionChecklist: string[];
  deepDiveTitle: string;
  deepDivePoints: string[];
  diagramCaption: string;
  diagramHotspots: DiagramHotspot[];
  promptExampleTitle?: string;
  promptExampleText?: string;
  resourceTokens?: { token: string; meaning: string }[];
  commonErrors: SetupStepError[];
}

export interface CommonProblemItem {
  id: string;
  problem: string;
  likelyCause: string;
  resolutionSteps: string[];
  dependencyNote: string;
}

export interface ProjectSampleAccount {
  id: string;
  name: string;
  industry: string;
  type: string;
  website: string;
  note: string;
  expectedSummary: string;
}

export interface TutorialInterviewQA {
  number: number;
  question: string;
  answer: string;
}

export interface TutorialQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PROMPT_BUILDER_INTRO = {
  whatIsPromptBuilder:
    'Salesforce Prompt Builder is a low-code workspace inside Salesforce Setup that lets Administrators and Developers create, ground, test, version, and activate reusable generative AI prompts called Prompt Templates. Instead of copying CRM data into external chatbots, Prompt Builder connects Large Language Models (LLMs) directly to live Salesforce objects, Related Lists, Flows, Apex, and Data 360 records.',
  whyUseIt: [
    'Eliminates manual copy-paste and keeps customer data inside the Einstein Trust Layer security boundary.',
    'Grounds AI output in real-time Account, Contact, Opportunity, and Case records so replies stay factual and consistent.',
    'Allows one-click reuse across Lightning Record Pages, Sales Emails, Service Replies, Flow Builder, Apex, and Agentforce Agents.',
    'Provides built-in Preview testing, Resolved Prompt inspection, and version control before end users ever see a prompt.',
  ],
  whatIsEinsteinGenAi:
    'Einstein Generative AI is Salesforce’s trusted AI layer that combines foundation LLMs (hosted by Salesforce or approved partners via Zero Data Retention) with the Einstein Trust Layer. It handles prompt grounding, automatic PII/sensitive data masking, toxicity scoring, audit logging, and safe demasking before displaying answers inside Lightning Experience.',
  prerequisites: [
    'An eligible Salesforce org with Einstein Generative AI enabled (Enterprise, Performance, Unlimited, or an Einstein/Agentforce-enabled Developer Edition / Trial org).',
    'System Administrator access (or Setup access) to turn on Einstein Setup and manage Permission Sets.',
    'Prompt Template Manager permission set assigned to the builder configuring templates.',
    'Prompt Template User permission set assigned to end users who will run active templates in CRM pages.',
    'Data Cloud / Data 360 provisioned when required by your org edition for Trust Layer audit logging and grounding.',
  ],
  supportedEditions: [
    {
      edition: 'Unlimited & Einstein 1 Editions',
      availability: 'Included / Core Einstein Generative AI entitlements available depending on SKU.',
    },
    {
      edition: 'Enterprise & Performance Editions',
      availability: 'Supported with Einstein Generative AI / Agentforce add-on licenses.',
    },
    {
      edition: 'Salesforce Foundations & Free AI Trials',
      availability: 'Available in eligible orgs or Trailhead Einstein/Agentforce Playground Developer Orgs.',
    },
    {
      edition: 'Standard Legacy Developer / Essentials / Professional',
      availability: 'Prompt Builder is NOT visible unless provisioned in an AI-enabled Trailhead/Partner Dev org or upgraded edition.',
    },
  ],
};

export const PROMPT_BUILDER_STEPS: SetupStepData[] = [
  {
    stepNumber: 1,
    id: 'step-1',
    title: 'Step 1: Log in to Salesforce',
    shortTitle: 'Log in to Salesforce',
    estimatedMinutes: 3,
    summary:
      'Sign in to your Developer Edition, Trailhead Playground, Sandbox, or Production org that has Einstein Generative AI entitlements.',
    actionChecklist: [
      'Open your browser and go to https://login.salesforce.com (for Production or Developer Edition) or https://test.salesforce.com (for Sandboxes).',
      'Enter your Salesforce Username (formatted like an email, e.g. admin@ai-playground.dev) and Password.',
      'Complete Multi-Factor Authentication (MFA) if prompted via Salesforce Authenticator or email verification.',
      'Confirm you land on the Salesforce Lightning Experience Home screen (or Sales / Service app).',
    ],
    deepDiveTitle: 'Verifying Your Org Type Before Starting',
    deepDivePoints: [
      'Standard free Developer Edition orgs created years ago often lack Einstein Generative AI features. Use a modern Trailhead Agentforce/Prompt Builder Developer Playground or an Enterprise/Unlimited org with AI licenses.',
      'If you see Salesforce Classic instead of Lightning Experience, click "Switch to Lightning Experience" in the top-right header so Setup and Prompt Builder menus render properly.',
    ],
    diagramCaption:
      'Conceptual Salesforce Login and Lightning Home walkthrough: authenticate at login.salesforce.com and verify you land in Lightning Experience.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Login Credentials Form',
        detail: 'Enter your org username and password on login.salesforce.com (or test.salesforce.com for Sandbox).',
      },
      {
        number: 2,
        label: 'App Launcher (9 Dots)',
        detail: 'Confirms you are inside Lightning Experience after login.',
      },
      {
        number: 3,
        label: 'Lightning Home Workspace',
        detail: 'Your starting screen before opening Setup in the top-right navigation bar.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Login succeeds, but the UI looks old (Salesforce Classic tabs).',
        solution: 'Click "Switch to Lightning Experience" in the upper-right bar or via your user profile menu.',
      },
      {
        symptom: 'Username accepted on test.salesforce.com fails.',
        solution: 'Developer Edition and Trailhead Playgrounds always log in via login.salesforce.com (or My Domain URL), not test.salesforce.com.',
      },
    ],
  },
  {
    stepNumber: 2,
    id: 'step-2',
    title: 'Step 2: Open Salesforce Setup',
    shortTitle: 'Open Salesforce Setup',
    estimatedMinutes: 2,
    summary:
      'Use the Lightning Experience Gear icon to launch Salesforce Setup and locate the Quick Find search bar.',
    actionChecklist: [
      'Look at the top-right utility bar in Lightning Experience and locate the Gear icon.',
      'Click the Gear icon to open the Setup dropdown menu.',
      'Click "Setup" (the first option labeled "Setup - Opens Setup in a new tab").',
      'Wait for Setup Home to open in a new browser tab, then locate the "Quick Find" search box at the top of the left sidebar.',
    ],
    deepDiveTitle: 'Understanding the Salesforce Setup Interface',
    deepDivePoints: [
      'Setup has two main top tabs: "Home" (org-wide settings, users, permission sets, Einstein Setup, Prompt Builder) and "Object Manager" (objects, fields, page layouts).',
      'Always click inside the left-hand "Quick Find" box under the Home tab—never confuse it with the Global Search bar at the very top of the page, which searches CRM records rather than Admin tools.',
    ],
    diagramCaption:
      'Setup navigation diagram: click the top-right Gear icon, choose Setup, and use the left-hand Quick Find search box.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Top-Right Gear Icon',
        detail: 'Click the Gear icon beside the notification bell and user avatar.',
      },
      {
        number: 2,
        label: 'Setup Menu Option',
        detail: 'Select "Setup" (not Developer Console or Service Setup) to open Setup Home.',
      },
      {
        number: 3,
        label: 'Left Quick Find Box',
        detail: 'Filter all Setup administrative pages instantly by typing feature names here.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Only "Service Setup" or "Developer Console" appears under the Gear icon, or Setup is missing.',
        solution: 'Your user profile lacks "Customize Application" / "View Setup and Configuration" permissions. Log in as a System Administrator.',
      },
    ],
  },
  {
    stepNumber: 3,
    id: 'step-3',
    title: 'Step 3: Find Prompt Builder',
    shortTitle: 'Find Prompt Builder',
    estimatedMinutes: 3,
    summary:
      'Search Setup for Prompt Builder to verify whether the feature is currently visible or needs Einstein Generative AI and permissions enabled first.',
    actionChecklist: [
      'Click inside the Quick Find box on the left side of Setup Home.',
      'Type "Prompt Builder".',
      'Look under Process Automation / Einstein Generative AI in the Setup tree and click "Prompt Builder".',
      'Inspect the Prompt Builder landing screen: if enabled, you see a list of Prompt Templates and a "New Prompt Template" button (or a banner prompting you to enable Einstein first).',
    ],
    deepDiveTitle: 'What You See in the Prompt Builder Interface',
    deepDivePoints: [
      'The main list view shows existing Standard and Custom Prompt Templates, along with columns for Template Type, Status (Active/Draft), Object, and Last Modified.',
      'If Prompt Builder does NOT appear in Quick Find at all, do not panic—proceed immediately to Steps 4 and 5 to turn on Einstein Generative AI and assign the Prompt Template Manager permission set.',
    ],
    diagramCaption:
      'Setup Quick Find diagram: searching "Prompt Builder" reveals the Prompt Builder setup node under Einstein tools.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Quick Find Input',
        detail: 'Type "Prompt Builder" in Setup Home Quick Find.',
      },
      {
        number: 2,
        label: 'Prompt Builder Menu Item',
        detail: 'Click Prompt Builder under Einstein / Process Automation.',
      },
      {
        number: 3,
        label: 'Template List Canvas',
        detail: 'Displays active/draft templates and access status.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Prompt Builder returns zero search results in Quick Find.',
        solution: 'Einstein Generative AI may still be turned off (Step 4), your user lacks the Prompt Template Manager permission set (Step 5), or the org edition lacks AI provisioning.',
      },
    ],
  },
  {
    stepNumber: 4,
    id: 'step-4',
    title: 'Step 4: Enable Einstein Generative AI',
    shortTitle: 'Enable Einstein Gen AI',
    estimatedMinutes: 4,
    summary:
      'Open Einstein Setup in Quick Find, verify Generative AI availability, toggle Einstein on, and verify activation.',
    actionChecklist: [
      'Clear the Quick Find box and type "Einstein Setup".',
      'Click "Einstein Setup" under Einstein Generative AI / Einstein Platform.',
      'Review the availability card and check the "Turn on Einstein" toggle.',
      'Switch "Turn on Einstein" to Enabled (On). Wait a few seconds for Salesforce to provision AI metadata.',
      'Hard-refresh your browser tab (Ctrl+Shift+R or Cmd+Shift+R) so newly unlocked Einstein Setup menus appear.',
    ],
    deepDiveTitle: 'How to Verify Generative AI Activation',
    deepDivePoints: [
      'After turning on Einstein and refreshing the browser, return to Einstein Setup and confirm the toggle reads Enabled with an active status.',
      'You can also search Quick Find for "Einstein Trust Layer" or "Prompt Builder" to confirm both pages now load cleanly.',
      'In some enterprise orgs, turning on Einstein Generative AI also requires Data Cloud / Data 360 to be enabled so Einstein Audit & Feedback Data can be stored.',
    ],
    diagramCaption:
      'Einstein Setup walkthrough diagram: toggle "Turn on Einstein" to Enabled and refresh the browser to unlock Prompt Builder.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Search Einstein Setup',
        detail: 'Filter Quick Find by typing "Einstein Setup".',
      },
      {
        number: 2,
        label: 'Turn on Einstein Toggle',
        detail: 'Flip the primary activation switch from Off to On.',
      },
      {
        number: 3,
        label: 'Activation Status Confirmation',
        detail: 'Verify provisioning succeeds and refresh the Setup page.',
      },
    ],
    commonErrors: [
      {
        symptom: '"Turn on Einstein" is greyed out or Einstein Setup is missing.',
        solution: 'Your org may not have Einstein Generative AI licenses or Data 360 enabled. Use an Agentforce/Einstein Trailhead Playground or contact your Salesforce Account Executive.',
      },
      {
        symptom: 'Toggle switched On, but Prompt Builder still shows an error.',
        solution: 'Always refresh the browser tab after toggling Einstein On, and check that Prompt Template Manager permission set is assigned in Step 5.',
      },
    ],
  },
  {
    stepNumber: 5,
    id: 'step-5',
    title: 'Step 5: Assign Permission Sets',
    shortTitle: 'Assign Permission Sets',
    estimatedMinutes: 5,
    summary:
      'Assign "Prompt Template Manager" to yourself to build templates, and understand "Prompt Template User" for everyday CRM users.',
    actionChecklist: [
      'In Setup Quick Find, search for "Permission Sets" and click "Permission Sets" under Users.',
      'Locate and click "Prompt Template Manager" in the Permission Sets list (you can sort or press Ctrl+F).',
      'Click the "Manage Assignments" button at the top of the Prompt Template Manager page.',
      'Click "Add Assignment", check the box next to your Salesforce Administrator / builder user, click "Next", and click "Assign".',
      '(For End Users) Repeat the same steps for the "Prompt Template User" permission set so Sales/Service reps can run activated templates on records.',
    ],
    deepDiveTitle: 'Prompt Template Manager vs Prompt Template User',
    deepDivePoints: [
      'Prompt Template Manager: Required for Admins and Developers to open Prompt Builder in Setup, create/edit/test/activate Prompt Templates, and inspect Resolved Prompts.',
      'Prompt Template User: Required for Sales Reps, Service Agents, and standard CRM users to click Einstein sparkle buttons (Field Generation), generate Sales Emails, or trigger active templates on Lightning pages.',
      'Best Practice: Assign Prompt Template Manager ONLY to trusted Admins/AI Builders, and assign Prompt Template User broadly via a Permission Set Group.',
    ],
    diagramCaption:
      'Permission Set assignment diagram: open Permission Sets -> Prompt Template Manager -> Manage Assignments -> Add Assignment -> Assign.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Permission Sets Menu',
        detail: 'Search "Permission Sets" in Setup Quick Find.',
      },
      {
        number: 2,
        label: 'Prompt Template Manager',
        detail: 'Open the standard permission set that grants Prompt Builder authoring access.',
      },
      {
        number: 3,
        label: 'Manage Assignments -> Assign',
        detail: 'Select your Admin/User record and click Assign to activate permissions immediately.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Prompt Template Manager does not appear in Permission Sets.',
        solution: 'Confirm Einstein Generative AI is turned ON (Step 4) and your org includes the Einstein Prompt Templates permission set license. Refresh Setup or check Setup -> Company Information -> Permission Set Licenses.',
      },
    ],
  },
  {
    stepNumber: 6,
    id: 'step-6',
    title: 'Step 6: Open Prompt Builder',
    shortTitle: 'Open Prompt Builder',
    estimatedMinutes: 2,
    summary:
      'Return to Setup after assigning permissions, open Prompt Builder, and inspect the New Prompt Template entry point.',
    actionChecklist: [
      'Refresh your Salesforce Setup browser tab so your newly assigned Prompt Template Manager permission set takes effect in the current session.',
      'Type "Prompt Builder" in Setup Quick Find and click "Prompt Builder".',
      'Verify the "New Prompt Template" button is visible and enabled in the top-right corner of the Prompt Builder page.',
      'Review any out-of-the-box standard templates listed in the table (if included in your org) to see naming conventions.',
    ],
    deepDiveTitle: 'Why Refreshing Matters Before Opening Prompt Builder',
    deepDivePoints: [
      'Salesforce caches user session permission scopes. Logging out/in or doing a browser hard refresh after assigning Prompt Template Manager ensures the "New Prompt Template" button renders without a permissions error.',
      'Clicking "New Prompt Template" opens the template creation modal where you define Type, Name, API Name, and Input Resources.',
    ],
    diagramCaption:
      'Prompt Builder home interface diagram: locate the template table and click the primary "New Prompt Template" button.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Prompt Builder Setup Page',
        detail: 'Accessed via Quick Find -> Prompt Builder after permissions are active.',
      },
      {
        number: 2,
        label: 'New Prompt Template Button',
        detail: 'Primary blue CTA button in the upper-right to start creating a custom template.',
      },
      {
        number: 3,
        label: 'Template Status Table',
        detail: 'Lists Template Name, API Name, Type, Status (Active/Draft), and Last Modified date.',
      },
    ],
    commonErrors: [
      {
        symptom: '"New Prompt Template" button is missing or disabled.',
        solution: 'Verify your user has "Prompt Template Manager" assigned (not just "Prompt Template User") and hard-refresh the browser.',
      },
    ],
  },
  {
    stepNumber: 7,
    id: 'step-7',
    title: 'Step 7: Create Your First Prompt Template',
    shortTitle: 'Create Prompt Template',
    estimatedMinutes: 5,
    summary:
      'Click New Prompt Template, choose the Template Type, enter metadata names and description, and configure the Account input resource.',
    actionChecklist: [
      'Click "New Prompt Template".',
      'Select Prompt Template Type: choose "Flex" (most flexible across Flow, Apex, REST, and Agentforce) — or choose "Field Generation" if you want to bind directly to a single Account field on a Lightning page.',
      'Enter Prompt Template Name: "Account Executive Summary".',
      'Verify API Name auto-populates as "Account_Executive_Summary" (no spaces, underscores only).',
      'Add Prompt Template Description: "Generates a concise <100-word summary of an Account record using verified CRM fields."',
      'Configure Input Resources: Under Sources / Inputs, add Name = "Account" (API Name: Account), Source Type = "Object", and Object = "Account". Click Next.',
    ],
    deepDiveTitle: 'Understanding Flex vs Other Prompt Template Types',
    deepDivePoints: [
      'Flex: Accepts up to 5 custom inputs (any Standard/Custom Objects or Free Text). Ideal for Flows, Apex, Agentforce Actions, and custom automation.',
      'Field Generation: Binds to one specific Salesforce object + target field so a user sees a sparkle button directly beside that field on a Lightning Record Page.',
      'Sales Email: Grounded in Recipient (Contact/Lead) and Related Object (Opportunity/Account) to draft personalized emails in the Salesforce Email Composer.',
      'Record Summary: Summarizes a CRM record inside Copilot/Agentforce record summary panels.',
      'Service Reply: Drafts customer support replies for Service Console agents grounded in Case & Knowledge context.',
    ],
    diagramCaption:
      'New Prompt Template configuration modal diagram: select Template Type, set Name/API Name, and bind the Account Object input.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Prompt Template Type Dropdown',
        detail: 'Pick "Flex" for reusable multi-channel use or "Field Generation" for a record field button.',
      },
      {
        number: 2,
        label: 'Template Name & API Name',
        detail: 'Human-readable title plus unique underscore API identifier.',
      },
      {
        number: 3,
        label: 'Input Resource (Account)',
        detail: 'Defines which Salesforce object(s) must be passed into the prompt at runtime.',
      },
      {
        number: 4,
        label: 'Next Button',
        detail: 'Launches the Prompt Template Builder workspace canvas.',
      },
    ],
    commonErrors: [
      {
        symptom: 'API Name validation error when saving Step 7.',
        solution: 'API Name can only contain letters, numbers, and underscores, must start with a letter, and cannot end with an underscore.',
      },
      {
        symptom: 'Forget to add Account as an Input Resource in Flex.',
        solution: 'If no Object input is added, Account fields will not appear in the Insert Resources picker inside the workspace.',
      },
    ],
  },
  {
    stepNumber: 8,
    id: 'step-8',
    title: 'Step 8: Write Your First Prompt & Insert Resources',
    shortTitle: 'Write Prompt & Resources',
    estimatedMinutes: 6,
    summary:
      'Write clear instructions in the Prompt Template Workspace and dynamically inject Salesforce Account fields using Insert Resources.',
    actionChecklist: [
      'Inside the Prompt Template Workspace, click the main Prompt Instructions editor panel.',
      'Paste or type the structured role, goal, requested fields, and strict negative instructions shown below.',
      'Place your cursor beside each field label and click the "Insert Resource" (Resource Picker) button.',
      'Select Account -> Account Name (`{!$Input:Account.Name}`), Industry (`{!$Input:Account.Industry}`), Account Type (`{!$Input:Account.Type}`), and Website (`{!$Input:Account.Website}`).',
      'Review the Model configuration dropdown on the right panel (e.g. OpenAI GPT-4o / GPT-4o mini or default Salesforce managed model).',
    ],
    deepDiveTitle: 'How Insert Resources (Merge Fields) Works Behind the Scenes',
    deepDivePoints: [
      'When you select a field in "Insert Resource", Prompt Builder inserts a blue merge token like `{!$Input:Account.Name}`—never type merge syntax by hand if you can pick it from the Resource Picker!',
      'Using Insert Resource guarantees valid API field names AND ensures Salesforce resolves each field cleanly according to Field-Level Security at runtime.',
      'Notice the negative guardrail "- Do not invent missing information." When a CRM field like Website is empty, the LLM skips or notes it instead of guessing a fake URL.',
    ],
    diagramCaption:
      'Prompt Builder Workspace diagram: combine structured instructions in the editor with CRM merge tokens from the Insert Resource picker.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Prompt Instructions Editor',
        detail: 'Write Role, Goal, Output Format, and Negative Guardrails cleanly.',
      },
      {
        number: 2,
        label: 'Insert Resource Picker',
        detail: 'Browse Input:Account fields, Related Lists, Flows, or Apex without memorizing API names.',
      },
      {
        number: 3,
        label: 'CRM Merge Field Tokens',
        detail: 'Blue resource pills like {!$Input:Account.Name} resolve live CRM data before LLM inference.',
      },
      {
        number: 4,
        label: 'Model Configuration Panel',
        detail: 'Choose the LLM model (e.g. GPT-4o mini / GPT-4o / Claude) used to run the template.',
      },
    ],
    promptExampleTitle: 'Exact Account Summary Prompt Template (Copy & Ground)',
    promptExampleText: `You are a professional Salesforce CRM assistant.

Analyze the Account information provided.

Generate a summary containing:
1. Account Name: {!$Input:Account.Name}
2. Account Industry: {!$Input:Account.Industry}
3. Account Type: {!$Input:Account.Type}
4. Account Website: {!$Input:Account.Website}

Instructions:
- Use simple English.
- Keep the summary under 100 words.
- Do not invent missing information.
- Use only the provided Salesforce data.`,
    resourceTokens: [
      { token: '{!$Input:Account.Name}', meaning: 'Inserts the Account Name field from the input Account record.' },
      { token: '{!$Input:Account.Industry}', meaning: 'Inserts the Account Industry picklist value (e.g. Biotechnology).' },
      { token: '{!$Input:Account.Type}', meaning: 'Inserts Account Type (e.g. Customer - Direct).' },
      { token: '{!$Input:Account.Website}', meaning: 'Inserts the Account Website URL if populated.' },
    ],
    commonErrors: [
      {
        symptom: 'Typing `{!Account.Name}` manually instead of using Insert Resource.',
        solution: 'Flex templates use `{!$Input:Account.Name}` syntax (matching your Input API Name). Always click "Insert Resource" so the exact token path is generated automatically.',
      },
    ],
  },
  {
    stepNumber: 9,
    id: 'step-9',
    title: 'Step 9: Preview and Test',
    shortTitle: 'Preview & Test',
    estimatedMinutes: 5,
    summary:
      'Use Preview Settings to select a real Account record, inspect the Resolved Prompt, and verify the Generated Response before activating.',
    actionChecklist: [
      'Open the "Preview Settings" panel at the bottom or side of the Prompt Template Builder workspace.',
      'Click the Account lookup field and search for a real sample Account record (for example, "Burlington Textiles Corp of America" or "Edge Communications").',
      'Click "Preview" (or "Save & Preview") to run grounding and LLM generation.',
      'Click the "Resolved Prompt" tab to verify that every merge field (`Name`, `Industry`, `Type`, `Website`) replaced `{!$Input:...}` with actual Salesforce data.',
      'Inspect the "Generated Response" panel: confirm simple English, under 100 words, and zero invented facts—then repeat with a second Account that has blank optional fields.',
    ],
    deepDiveTitle: 'Resolved Prompt vs Generated Response Debugging',
    deepDivePoints: [
      'Always check the "Resolved Prompt" first! If Industry or Website is blank in the Resolved Prompt, the problem is either missing data on the sample record or Field-Level Security permissions—not the LLM.',
      'If the Resolved Prompt contains accurate data, yet the Generated Response ignores a rule (e.g. exceeds 100 words or sounds too formal), refine your prompt instructions and re-preview.',
    ],
    diagramCaption:
      'Prompt Builder Preview & Testing diagram: choose a sample Account in Preview Settings, inspect Resolved Prompt, and validate Generated Response.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Preview Settings Record Lookup',
        detail: 'Pick an existing CRM Account record to test live data resolution.',
      },
      {
        number: 2,
        label: 'Preview / Run Button',
        detail: 'Resolves merge fields through Einstein Trust Layer and invokes the selected LLM.',
      },
      {
        number: 3,
        label: 'Resolved Prompt Inspector',
        detail: 'Shows exact grounded text sent to the LLM so you can verify zero missing fields.',
      },
      {
        number: 4,
        label: 'Generated Response Output',
        detail: 'Displays the AI summary returned to your user for accuracy & length validation.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Preview spins or throws a permissions/grounding error.',
        solution: 'Ensure you saved the template first, selected a valid sample Account record in Preview Settings, and have Read FLS on every referenced field.',
      },
      {
        symptom: 'AI response mentions "Not provided" awkwardly or fabricates a website.',
        solution: 'Add a clearer instruction: "If a field is blank, state Not listed on CRM record without guessing."',
      },
    ],
  },
  {
    stepNumber: 10,
    id: 'step-10',
    title: 'Step 10: Save and Activate',
    shortTitle: 'Save & Activate',
    estimatedMinutes: 3,
    summary:
      'Save your verified prompt template, Activate it for use across Salesforce, and understand how versioning works for future updates.',
    actionChecklist: [
      'Click the "Save" button in the upper-right of Prompt Builder to store your latest prompt draft.',
      'Perform one final review of Template Name, API Name, Resource bindings, and Preview output.',
      'Click "Activate" in the top-right toolbar.',
      'Confirm the template status badge changes from "Draft" to "Active".',
      '(Future Changes) When you later need to edit an Active template, click "Save As" -> "Save as a New Version", modify, test in Preview, and click "Activate" on the new version.',
    ],
    deepDiveTitle: 'Activation Lifecycle & Template Versioning',
    deepDivePoints: [
      'Draft templates CANNOT be called by Flows, Apex, Lightning Record Pages, or Agentforce Actions—only an Active version executes in live workflows.',
      'Active versions are locked (immutable) so Flows and Agents do not unexpectedly break mid-production. Creating a New Version lets you iterate safely in Draft while the previous version continues serving users until you activate the new version.',
      'Deactivating a template stops all Flows, Lightning buttons, or Agent Actions referencing it from running until re-activated.',
    ],
    diagramCaption:
      'Save, Activate & Versioning diagram: save draft, click Activate to publish, or choose Save as New Version for future edits.',
    diagramHotspots: [
      {
        number: 1,
        label: 'Save Draft Button',
        detail: 'Persists edits without immediately changing live production behavior.',
      },
      {
        number: 2,
        label: 'Activate Button',
        detail: 'Promotes this version to Active so Flows, Lightning Pages, and Agents can call it.',
      },
      {
        number: 3,
        label: 'Save As / New Version Menu',
        detail: 'Clones an immutable Active version into an editable Draft v2.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Cannot edit prompt instructions after clicking Activate.',
        solution: 'Active versions are read-only by design. Click "Save As -> Save as a New Version" to create an editable v2 draft.',
      },
      {
        symptom: 'Template does not appear in Flow Builder Prompt Action dropdown.',
        solution: 'Only Activated templates (not Drafts) appear in Flow Builder, Apex, and Agentforce Action selectors.',
      },
    ],
  },
];

export const COMMON_SETUP_PROBLEMS: CommonProblemItem[] = [
  {
    id: 'prob-not-visible',
    problem: 'Prompt Builder not visible in Setup Quick Find',
    likelyCause:
      'Einstein Generative AI is still toggled Off, your user lacks the Prompt Template Manager permission set, or the org edition does not include Generative AI.',
    resolutionSteps: [
      'Open Setup -> Einstein Setup and switch "Turn on Einstein" to Enabled.',
      'Hard-refresh your browser tab after toggling Einstein On.',
      'Verify your user is assigned the "Prompt Template Manager" permission set.',
    ],
    dependencyNote: 'Depends on Salesforce Edition, AI add-on licenses, and user permissions.',
  },
  {
    id: 'prob-einstein-unavailable',
    problem: 'Einstein Generative AI unavailable or greyed out in Einstein Setup',
    likelyCause:
      'Standard legacy Developer orgs, Essentials, or unprovisioned Enterprise orgs lack Einstein Generative AI / Agentforce licensing or Data 360 setup.',
    resolutionSteps: [
      'Check Setup -> Company Information -> Permission Set Licenses to verify Einstein Generative AI entitlements exist.',
      'If practicing for learning/certifications, spin up a dedicated Trailhead Prompt Builder / Agentforce Playground org.',
      'In paid Enterprise/Unlimited orgs, ensure Data Cloud (Data 360) is initialized if required by your Einstein agreement.',
    ],
    dependencyNote: 'Depends on org edition, Einstein licensing, and Data 360 readiness.',
  },
  {
    id: 'prob-missing-permissions',
    problem: 'Missing permissions error when opening Prompt Builder or running a template',
    likelyCause:
      'Admin/builder is missing "Prompt Template Manager", or end users lack "Prompt Template User" or field-level read access.',
    resolutionSteps: [
      'Assign "Prompt Template Manager" to builders configuring templates in Setup.',
      'Assign "Prompt Template User" to reps/agents running templates on Lightning pages.',
      'Check Profile/Permission Set Object & Field-Level Security (Read access) for all fields referenced in merge tokens.',
    ],
    dependencyNote: 'Requires both feature Permission Sets and CRM Field-Level Security.',
  },
  {
    id: 'prob-manager-not-found',
    problem: 'Prompt Template Manager permission set not found in Permission Sets list',
    likelyCause:
      'Einstein Setup has not yet been enabled, or the org does not have Prompt Builder Permission Set Licenses provisioned.',
    resolutionSteps: [
      'Enable "Turn on Einstein" inside Setup -> Einstein Setup first, then refresh.',
      'Check Setup -> Company Information -> Permission Set Licenses for Prompt Builder / Einstein GPT licenses.',
      'Wait 2–3 minutes after enabling Einstein in a fresh Trailhead Playground before searching Permission Sets again.',
    ],
    dependencyNote: 'Permission set visibility depends on org SKU and Einstein activation.',
  },
  {
    id: 'prob-unable-activate',
    problem: 'Unable to activate Prompt Template (Activate button disabled or errors)',
    likelyCause:
      'Missing required prompt instructions, invalid merge field references, unsupported model selected, or missing Prompt Template Manager permission.',
    resolutionSteps: [
      'Verify at least one non-empty prompt instruction block exists and Save the draft first.',
      'Check for broken/red merge tokens (e.g. deleted custom field) and re-insert via Insert Resource.',
      'Run Preview with a valid sample record to confirm the Resolved Prompt has zero syntax errors before clicking Activate.',
    ],
    dependencyNote: 'Activation validates template syntax, input bindings, and model selection.',
  },
  {
    id: 'prob-preview-empty',
    problem: 'Preview not generating responses or returning an execution failure',
    likelyCause:
      'No sample record selected in Preview Settings, Einstein Generative AI disabled, or selected LLM model restricted in org settings.',
    resolutionSteps: [
      'Ensure a real CRM record (e.g. an active Account) is chosen in Preview Settings before clicking Preview.',
      'Inspect the Resolved Prompt tab to verify grounding succeeded.',
      'Verify Einstein Generative AI is Enabled in Einstein Setup and try switching to the default managed LLM model.',
    ],
    dependencyNote: 'Depends on active Einstein GenAI provisioning, sample record access, and LLM availability.',
  },
  {
    id: 'prob-missing-fields',
    problem: 'Missing CRM resource fields inside Insert Resource picker',
    likelyCause:
      'Wrong Input Object selected during Step 7, missing Field-Level Security (FLS) Read permission, or unsupported compound/binary field type.',
    resolutionSteps: [
      'Check the template Input Resources configuration to verify the Account object input is attached.',
      'Grant Read access in Field-Level Security on custom/standard fields to your Admin/User Permission Set.',
      'For child Related Lists or multi-hop queries not shown directly, create a Template-Triggered Prompt Flow or Invocable Apex resource.',
    ],
    dependencyNote: 'Resource Picker honors Salesforce Object Schema + Field-Level Security.',
  },
];

export const PROJECT_SAMPLE_ACCOUNTS: ProjectSampleAccount[] = [
  {
    id: 'burlington',
    name: 'Burlington Textiles Corp of America',
    industry: 'Apparel',
    type: 'Customer - Direct',
    website: 'www.burlington.com',
    note: 'Complete Account record with all 4 CRM fields populated.',
    expectedSummary:
      'Burlington Textiles Corp of America is a Customer - Direct account operating in the Apparel industry. Their official company website listed in Salesforce is www.burlington.com.',
  },
  {
    id: 'edge',
    name: 'Edge Communications',
    industry: 'Electronics',
    type: 'Customer - Direct',
    website: 'http://edgecomm.com',
    note: 'Standard Trailhead Account record used to test multi-record accuracy.',
    expectedSummary:
      'Edge Communications is a Customer - Direct account in the Electronics industry. Their website on record is http://edgecomm.com.',
  },
  {
    id: 'northstar',
    name: 'Northstar Logistics Group',
    industry: 'Transportation',
    type: '',
    website: '',
    note: 'Edge case test: Account Type and Website are blank in CRM to test anti-hallucination guardrail.',
    expectedSummary:
      'Northstar Logistics Group is an account operating in the Transportation industry. Account Type and Account Website are not currently listed in the provided Salesforce record.',
  },
];

export const TUTORIAL_INTERVIEW_QUESTIONS: TutorialInterviewQA[] = [
  {
    number: 1,
    question: 'What is Prompt Builder?',
    answer:
      'Salesforce Prompt Builder is a low-code workspace in Setup for building, grounding, testing, versioning, and activating reusable generative AI Prompt Templates connected directly to CRM data and protected by the Einstein Trust Layer.',
  },
  {
    number: 2,
    question: 'What is Einstein Generative AI?',
    answer:
      'Einstein Generative AI is Salesforce’s enterprise AI platform combining hosted/partner LLMs with CRM grounding and the Einstein Trust Layer to safely generate summaries, emails, field values, and agent replies inside Salesforce.',
  },
  {
    number: 3,
    question: 'What is a Prompt Template?',
    answer:
      'A Prompt Template is a reusable blueprint containing natural-language instructions, input resource definitions, dynamic CRM merge fields, and model settings that produces consistent AI outputs across records.',
  },
  {
    number: 4,
    question: 'What is Grounding?',
    answer:
      'Grounding is the process of injecting verified, real-time Salesforce CRM records, Related Lists, Flows, Apex outputs, Data 360 insights, or uploaded files into a prompt so the LLM answers from true customer facts rather than guessing.',
  },
  {
    number: 5,
    question: 'What is Prompt Template Manager?',
    answer:
      'Prompt Template Manager is the Salesforce Permission Set required for Admins and Developers to open Prompt Builder in Setup, author templates, test them in Preview, and activate or version them.',
  },
  {
    number: 6,
    question: 'What is Prompt Template User?',
    answer:
      'Prompt Template User is the Salesforce Permission Set assigned to everyday business users (Sales Reps, Service Agents) allowing them to invoke activated prompt templates on Lightning Record Pages, Email Composers, and Flows.',
  },
  {
    number: 7,
    question: 'What is a Flex Template?',
    answer:
      'A Flex Prompt Template is a versatile template type that accepts multiple custom inputs (up to 5 standard/custom objects or free-text inputs) and can be invoked from Flows, Apex, REST APIs, and Agentforce Agent Actions.',
  },
  {
    number: 8,
    question: 'What is a Resolved Prompt?',
    answer:
      'A Resolved Prompt is the exact compiled text produced in Preview after all `{!$Input:...}` merge fields, Related Lists, Flows, and Apex grounding resources have replaced placeholders with real sample record values—prior to LLM generation.',
  },
  {
    number: 9,
    question: 'What is the Einstein Trust Layer?',
    answer:
      'The Einstein Trust Layer is Salesforce’s built-in security gateway that enforces secure grounding, masks sensitive PII/PCI before prompts reach external LLMs, guarantees Zero Data Retention, checks responses for toxicity, logs audit trails, and demasks outputs for authorized users.',
  },
  {
    number: 10,
    question: 'How do you activate a Prompt Template?',
    answer:
      'Open the draft template in Prompt Builder, verify its output in Preview using sample records, click Save, and then click Activate in the top-right toolbar so its status changes from Draft to Active.',
  },
  {
    number: 11,
    question: 'How do you test a prompt?',
    answer:
      'Inside Prompt Builder, open Preview Settings, select one or more sample Salesforce records, click Preview, inspect the Resolved Prompt to verify every merge field populated cleanly, and evaluate the Generated Response across edge-case records.',
  },
  {
    number: 12,
    question: 'What is a merge field?',
    answer:
      'A merge field (inserted via Insert Resource, such as `{!$Input:Account.Industry}`) is a dynamic placeholder inside a Prompt Template that resolves to live field data from the target Salesforce record at runtime.',
  },
  {
    number: 13,
    question: 'How does Prompt Builder use CRM data?',
    answer:
      'Prompt Builder reads object fields, cross-object lookups, Related Lists, Template-Triggered Prompt Flows, Invocable Apex, and Data 360 retrievers while honoring the running user’s Field-Level Security and Sharing Rules.',
  },
  {
    number: 14,
    question: 'Can Prompt Builder integrate with Flow?',
    answer:
      'Yes! Activated Prompt Templates automatically appear as Flow Actions inside Flow Builder (Screen Flows, Autolaunched Flows, and After-Save/Async Record-Triggered Flows) so you can pass inputs, capture generated text, and update records.',
  },
  {
    number: 15,
    question: 'What happens when you deactivate a template?',
    answer:
      'Deactivating a Prompt Template marks it inactive so Lightning Record Page buttons, Flows, Apex calls, and Agentforce Actions referencing that template can no longer generate responses until an active version is restored.',
  },
];

export const TUTORIAL_QUIZ_QUESTIONS: TutorialQuizQuestion[] = [
  {
    id: 'tq-1',
    question: 'In Salesforce Setup, where should you type "Prompt Builder" to open the Prompt Builder configuration page?',
    options: [
      'The Quick Find search box in the left sidebar of Setup Home',
      'The Object Manager Fields & Relationships list',
      'The Global CRM Record Search bar at the top center',
      'The Developer Console Execute Anonymous window',
    ],
    correctIndex: 0,
    explanation: 'Setup tools and Admin pages are always filtered via the left-hand Quick Find search box under Setup Home.',
  },
  {
    id: 'tq-2',
    question: 'Before creating templates, where in Setup do you go to switch "Turn on Einstein" to Enabled?',
    options: [
      'Setup -> Einstein Setup',
      'Setup -> Company Information',
      'Setup -> Sharing Settings',
      'Setup -> Lightning App Builder',
    ],
    correctIndex: 0,
    explanation: 'Opening Einstein Setup lets Admins inspect Generative AI availability and flip "Turn on Einstein" to Enabled.',
  },
  {
    id: 'tq-3',
    question: 'Which Permission Set is required so an Administrator or Developer can create, edit, test, and activate templates in Prompt Builder?',
    options: [
      'Prompt Template Manager',
      'Prompt Template User',
      'Flow User',
      'Apex Author',
    ],
    correctIndex: 0,
    explanation: 'Prompt Template Manager grants authoring and management access in Setup, whereas Prompt Template User is for end users executing active templates.',
  },
  {
    id: 'tq-4',
    question: 'Which Prompt Template Type allows you to define custom inputs across multiple objects and invoke the prompt from Flow, Apex, REST API, or Agentforce?',
    options: [
      'Flex Prompt Template',
      'Sales Email Prompt Template',
      'Field Generation Prompt Template',
      'Service Reply Prompt Template',
    ],
    correctIndex: 0,
    explanation: 'Flex templates support flexible multi-object/free-text inputs and integrate across Flows, Apex, REST, and Agent Actions.',
  },
  {
    id: 'tq-5',
    question: 'In Prompt Builder, what is the safest way to insert Account Name, Industry, Type, and Website into your prompt instructions?',
    options: [
      'Click "Insert Resource" (Resource Picker) and select each Account field so valid `{!$Input:...}` tokens are inserted automatically.',
      'Copy and paste one hardcoded customer name directly into the instructions.',
      'Store field values inside a Static Resource CSS file.',
      'Turn off Field-Level Security across all profiles.',
    ],
    correctIndex: 0,
    explanation: 'Using the Insert Resource picker guarantees accurate API path syntax like `{!$Input:Account.Industry}` without typos.',
  },
  {
    id: 'tq-6',
    question: 'When testing your Account Summary prompt in Preview, Account Website is missing from the Generated Response. Where should you look first to see whether the CRM field value actually reached the LLM?',
    options: [
      'Inspect the Resolved Prompt panel in Preview',
      'Delete and recreate the Permission Set',
      'Switch the org back to Salesforce Classic',
      'Rename the template API Name',
    ],
    correctIndex: 0,
    explanation: 'The Resolved Prompt shows the exact grounded prompt after merge fields resolve—immediately revealing blank fields or FLS restrictions.',
  },
  {
    id: 'tq-7',
    question: 'Why do we include "- Do not invent missing information." inside our Account Summary prompt instructions?',
    options: [
      'To reduce LLM hallucinations when optional CRM fields (like Website or Type) are blank on a record.',
      'To turn off Zero Data Retention in the Einstein Trust Layer.',
      'To bypass Salesforce Governor Limits during Apex triggers.',
      'To automatically delete incomplete Account records.',
    ],
    correctIndex: 0,
    explanation: 'Explicit negative constraints tell the LLM not to fabricate URLs or details missing from the grounded Salesforce data.',
  },
  {
    id: 'tq-8',
    question: 'Once you click "Activate" on a Prompt Template, how should you make future wording improvements?',
    options: [
      'Save As -> Save as a New Version, edit and preview the new draft, then Activate the new version.',
      'Edit the Active template directly without versioning.',
      'Export the template into Excel and re-import via Data Loader.',
      'Disable Einstein Generative AI temporarily.',
    ],
    correctIndex: 0,
    explanation: 'Active versions are immutable for production stability; saving a New Version lets you edit and test safely before switching active traffic.',
  },
  {
    id: 'tq-9',
    question: 'Which security feature masks sensitive PII/emails before prompts leave Salesforce to an external LLM and guarantees Zero Data Retention?',
    options: [
      'Einstein Trust Layer',
      'Schema Builder',
      'Outbound Change Sets',
      'AppExchange Package Installer',
    ],
    correctIndex: 0,
    explanation: 'The Einstein Trust Layer performs PII masking, Zero Data Retention, toxicity scoring, audit logging, and safe demasking.',
  },
  {
    id: 'tq-10',
    question: 'Which permission set should you assign to Sales Reps so they can run an already-activated Field Generation or Sales Email template without seeing Prompt Builder in Setup?',
    options: [
      'Prompt Template User',
      'Prompt Template Manager',
      'Modify All Data',
      'Author Apex',
    ],
    correctIndex: 0,
    explanation: 'End users only need Prompt Template User (plus normal Read access to the grounded CRM fields) to use active templates.',
  },
];

export interface PracticeOrgRecord {
  Id: string;
  [key: string]: unknown;
}

export const PRACTICE_ORG_DATA: Record<string, PracticeOrgRecord[]> = {
  Account: [
    { Id: '0015g00000A101AAA', Name: 'GlobalTech Logistics', Industry: 'Technology', Rating: 'Hot', AnnualRevenue: 4500000, BillingCity: 'Bengaluru', Active__c: 'Yes' },
    { Id: '0015g00000A102AAA', Name: 'Apex MedSupply', Industry: 'Healthcare', Rating: 'Warm', AnnualRevenue: 1850000, BillingCity: 'Mumbai', Active__c: 'Yes' },
    { Id: '0015g00000A103AAA', Name: 'FinEdge Capital', Industry: 'Finance', Rating: 'Hot', AnnualRevenue: 8200000, BillingCity: 'London', Active__c: 'Yes' },
    { Id: '0015g00000A104AAA', Name: 'CloudRetail Group', Industry: 'Retail', Rating: 'Cold', AnnualRevenue: 620000, BillingCity: 'San Francisco', Active__c: 'No' },
    { Id: '0015g00000A105AAA', Name: 'Skyline Energy', Industry: 'Energy', Rating: 'Warm', AnnualRevenue: 3100000, BillingCity: 'Houston', Active__c: 'Yes' },
  ],
  Contact: [
    { Id: '0035g00000C201AAA', FirstName: 'Priya', LastName: 'Nair', Name: 'Priya Nair', Email: 'priya.nair@globaltech.io', Title: 'VP Engineering', AccountId: '0015g00000A101AAA', 'Account.Name': 'GlobalTech Logistics' },
    { Id: '0035g00000C202AAA', FirstName: 'Aarav', LastName: 'Mehta', Name: 'Aarav Mehta', Email: 'aarav@apexmed.in', Title: 'Director IT', AccountId: '0015g00000A102AAA', 'Account.Name': 'Apex MedSupply' },
    { Id: '0035g00000C203AAA', FirstName: 'Elena', LastName: 'Rostova', Name: 'Elena Rostova', Email: 'elena@finedge.co.uk', Title: 'CTO', AccountId: '0015g00000A103AAA', 'Account.Name': 'FinEdge Capital' },
    { Id: '0035g00000C204AAA', FirstName: 'Marcus', LastName: 'Chen', Name: 'Marcus Chen', Email: 'm.chen@cloudretail.com', Title: 'Ops Lead', AccountId: '0015g00000A104AAA', 'Account.Name': 'CloudRetail Group' },
  ],
  Opportunity: [
    { Id: '0065g00000O301AAA', Name: 'GlobalTech Enterprise CRM', StageName: 'Negotiation/Review', Amount: 145000, CloseDate: '2026-12-28', IsClosed: false, AccountId: '0015g00000A101AAA', 'Account.Name': 'GlobalTech Logistics' },
    { Id: '0065g00000O302AAA', Name: 'FinEdge Service Cloud Rollout', StageName: 'Closed Won', Amount: 280000, CloseDate: '2026-11-15', IsClosed: true, AccountId: '0015g00000A103AAA', 'Account.Name': 'FinEdge Capital' },
    { Id: '0065g00000O303AAA', Name: 'ApexMed Portal Expansion', StageName: 'Proposal/Price Quote', Amount: 64000, CloseDate: '2027-01-20', IsClosed: false, AccountId: '0015g00000A102AAA', 'Account.Name': 'Apex MedSupply' },
    { Id: '0065g00000O304AAA', Name: 'Skyline Data Cloud Pilot', StageName: 'Qualification', Amount: 95000, CloseDate: '2027-02-10', IsClosed: false, AccountId: '0015g00000A105AAA', 'Account.Name': 'Skyline Energy' },
  ],
  Case: [
    { Id: '5005g00000K401AAA', CaseNumber: '00001042', Subject: 'SSO Login Certificate Expiring', Priority: 'High', Status: 'Escalated', IsClosed: false, AccountId: '0015g00000A103AAA', 'Account.Name': 'FinEdge Capital' },
    { Id: '5005g00000K402AAA', CaseNumber: '00001043', Subject: 'Invoice PDF Sync Delay', Priority: 'Medium', Status: 'Working', IsClosed: false, AccountId: '0015g00000A101AAA', 'Account.Name': 'GlobalTech Logistics' },
    { Id: '5005g00000K403AAA', CaseNumber: '00001044', Subject: 'Sandbox Refresh Inquiry', Priority: 'Low', Status: 'Closed', IsClosed: true, AccountId: '0015g00000A102AAA', 'Account.Name': 'Apex MedSupply' },
  ],
  Lead: [
    { Id: '00Q5g00000L501AAA', Name: 'Rohan Sharma', Company: 'SwiftPay India', Email: 'rohan@swiftpay.in', Status: 'Working - Contacted', Rating: 'Hot' },
    { Id: '00Q5g00000L502AAA', Name: 'Sophia Martinez', Company: 'Solaris Bio', Email: 'sophia@solarisbio.com', Status: 'Open - Not Contacted', Rating: 'Warm' },
  ],
  Student__c: [
    { Id: 'a015g00000S601AAA', Name: 'STU-0001', Full_Name__c: 'Ananya Verma', Email__c: 'ananya@academy.edu', Status__c: 'Active', Total_Credits__c: 18 },
    { Id: 'a015g00000S602AAA', Name: 'STU-0002', Full_Name__c: 'Kabir Patel', Email__c: 'kabir@academy.edu', Status__c: 'Graduated', Total_Credits__c: 24 },
  ],
  Course__c: [
    { Id: 'a025g00000R701AAA', Name: 'Salesforce Administrator Mastery', Track__c: 'Administrator', Level__c: 'Intermediate', Enrolled_Count__c: 142 },
    { Id: 'a025g00000R702AAA', Name: 'Apex & Trigger Engineering', Track__c: 'Developer', Level__c: 'Advanced', Enrolled_Count__c: 98 },
  ],
};

export interface QueryResult {
  ok: boolean;
  columns: string[];
  rows: Record<string, unknown>[];
  totalSize: number;
  error?: string;
  explanation?: string;
}

export function executePracticeSoql(rawQuery: string): QueryResult {
  const cleaned = rawQuery.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return { ok: false, columns: [], rows: [], totalSize: 0, error: 'Enter a SOQL query starting with SELECT.' };
  }
  if (/SELECT\s+\*/i.test(cleaned)) {
    return {
      ok: false,
      columns: [],
      rows: [],
      totalSize: 0,
      error: 'SOQL Syntax Error: `SELECT *` is not supported in SOQL. Explicitly specify field API names (e.g., SELECT Id, Name FROM Account).',
    };
  }

  const match = cleaned.match(
    /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+WHERE\s+(.+?))?(?:\s+WITH\s+(?:USER_MODE|SYSTEM_MODE|SECURITY_ENFORCED))?(?:\s+ORDER\s+BY\s+([a-zA-Z0-9_.]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?\s*;?$/i
  );

  if (!match) {
    return {
      ok: false,
      columns: [],
      rows: [],
      totalSize: 0,
      error: 'SOQL Parse Error: Expected format `SELECT <fields> FROM <Object> [WHERE <condition>] [WITH USER_MODE] [ORDER BY <field> ASC|DESC] [LIMIT <n>]`.',
    };
  }

  const [, rawFields, objectNameRaw, whereClause, orderField, orderDir, limitRaw] = match;
  const matchedObjectKey = Object.keys(PRACTICE_ORG_DATA).find(
    (k) => k.toLowerCase() === objectNameRaw.toLowerCase()
  );

  if (!matchedObjectKey) {
    return {
      ok: false,
      columns: [],
      rows: [],
      totalSize: 0,
      error: `sObject type '${objectNameRaw}' is not in the Practice Org. Available objects: ${Object.keys(PRACTICE_ORG_DATA).join(', ')}.`,
    };
  }

  let rows = [...PRACTICE_ORG_DATA[matchedObjectKey]];

  // Apply simple WHERE evaluation
  if (whereClause) {
    const conditions = whereClause.split(/\s+AND\s+/i);
    for (const cond of conditions) {
      const cmp = cond.trim().match(/^([a-zA-Z0-9_.]+)\s*(=|!=|>=|<=|>|<|LIKE)\s*(.+)$/i);
      if (!cmp) {
        return {
          ok: false,
          columns: [],
          rows: [],
          totalSize: 0,
          error: `Unsupported WHERE predicate: "${cond}". Supported operators in practice mode: =, !=, >, <, >=, <=, LIKE (joined by AND).`,
        };
      }
      const [, fieldName, op, rawVal] = cmp;
      let targetVal: unknown = rawVal.trim();
      if (typeof targetVal === 'string' && /^'.*'$/.test(targetVal)) {
        targetVal = targetVal.slice(1, -1);
      } else if (targetVal === 'true') {
        targetVal = true;
      } else if (targetVal === 'false') {
        targetVal = false;
      } else if (!Number.isNaN(Number(targetVal))) {
        targetVal = Number(targetVal);
      }

      rows = rows.filter((r) => {
        const key = Object.keys(r).find((k) => k.toLowerCase() === fieldName.toLowerCase());
        const actual = key ? r[key] : undefined;
        switch (op.toUpperCase()) {
          case '=':
            return String(actual ?? '').toLowerCase() === String(targetVal).toLowerCase();
          case '!=':
            return String(actual ?? '').toLowerCase() !== String(targetVal).toLowerCase();
          case '>':
            return Number(actual) > Number(targetVal);
          case '<':
            return Number(actual) < Number(targetVal);
          case '>=':
            return Number(actual) >= Number(targetVal);
          case '<=':
            return Number(actual) <= Number(targetVal);
          case 'LIKE': {
            const pattern = String(targetVal).replace(/%/g, '.*').replace(/_/g, '.');
            return new RegExp(`^${pattern}$`, 'i').test(String(actual ?? ''));
          }
          default:
            return true;
        }
      });
    }
  }

  // Handle COUNT()
  if (/^COUNT\s*\(\s*\)$/i.test(rawFields.trim())) {
    return {
      ok: true,
      columns: ['expr0 (COUNT)'],
      rows: [{ 'expr0 (COUNT)': rows.length }],
      totalSize: rows.length,
      explanation: `Aggregate COUNT() returned ${rows.length} matching ${matchedObjectKey} record(s) from the Practice Org.`,
    };
  }

  // Ordering
  if (orderField) {
    const dir = (orderDir || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
    rows.sort((a, b) => {
      const k = Object.keys(a).find((f) => f.toLowerCase() === orderField.toLowerCase()) || orderField;
      const va = a[k];
      const vb = b[k];
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
      return String(va ?? '').localeCompare(String(vb ?? '')) * dir;
    });
  }

  // Limit
  if (limitRaw) {
    rows = rows.slice(0, Math.max(0, Number(limitRaw)));
  }

  // Project fields (skipping parenthetical subqueries cleanly into summary note)
  const fields = rawFields
    .replace(/\([^)]*\)/g, '')
    .split(',')
    .map((f) => f.trim())
    .filter(Boolean);

  const projected = rows.map((r) => {
    const out: Record<string, unknown> = {};
    fields.forEach((f) => {
      const k = Object.keys(r).find((key) => key.toLowerCase() === f.toLowerCase());
      out[f] = k ? r[k] : '(null)';
    });
    return out;
  });

  return {
    ok: true,
    columns: fields,
    rows: projected,
    totalSize: projected.length,
    explanation: `Executed against Local Practice Org (${matchedObjectKey}): returned ${projected.length} record(s).`,
  };
}

export function executePracticeSosl(rawQuery: string): QueryResult {
  const cleaned = rawQuery.replace(/\s+/g, ' ').trim();
  const findMatch = cleaned.match(/^FIND\s+\{([^}]+)\}(?:\s+IN\s+[A-Z\s]+)?\s+RETURNING\s+(.+?);?$/i);
  if (!findMatch) {
    return {
      ok: false,
      columns: [],
      rows: [],
      totalSize: 0,
      error: 'SOSL Parse Error: Expected `FIND {searchTerm} [IN ALL FIELDS] RETURNING Account(Id, Name), Contact(Id, Email)`.',
    };
  }

  const term = findMatch[1].replace(/\*/g, '').trim().toLowerCase();
  const returningPart = findMatch[2];
  const objectSpecs = returningPart.match(/[a-zA-Z0-9_]+\([^)]*\)/g) || [];
  const allHits: Record<string, unknown>[] = [];

  for (const spec of objectSpecs) {
    const m = spec.match(/^([a-zA-Z0-9_]+)\(([^)]*)\)$/);
    if (!m) continue;
    const objName = Object.keys(PRACTICE_ORG_DATA).find((k) => k.toLowerCase() === m[1].toLowerCase());
    if (!objName) continue;
    const records = PRACTICE_ORG_DATA[objName];
    for (const rec of records) {
      const textBlob = Object.values(rec).join(' ').toLowerCase();
      if (textBlob.includes(term)) {
        allHits.push({
          Object: objName,
          Id: rec.Id,
          Summary: rec.Name || rec.Subject || rec.CaseNumber || rec.Full_Name__c,
          Details: rec.Email || rec.Industry || rec.StageName || rec.Status || '',
        });
      }
    }
  }

  return {
    ok: true,
    columns: ['Object', 'Id', 'Summary', 'Details'],
    rows: allHits,
    totalSize: allHits.length,
    explanation: `SOSL full-text search for "${term}" across ${objectSpecs.length} object(s) matched ${allHits.length} record(s).`,
  };
}

export interface CodeDiagnostic {
  severity: 'pass' | 'warning' | 'error';
  title: string;
  detail: string;
}

export function analyzeSalesforceCode(language: 'apex' | 'soql' | 'sosl' | 'lwc', code: string): CodeDiagnostic[] {
  const diagnostics: CodeDiagnostic[] = [];
  const trimmed = code.trim();

  if (!trimmed) {
    return [{ severity: 'error', title: 'Empty Editor', detail: 'Enter code or load an example before running analysis.' }];
  }

  // Brace balance check for Apex / LWC
  if (language === 'apex' || language === 'lwc') {
    const openBraces = (trimmed.match(/\{/g) || []).length;
    const closeBraces = (trimmed.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
      diagnostics.push({
        severity: 'error',
        title: 'Unbalanced Curly Braces',
        detail: `Found ${openBraces} opening '{' vs ${closeBraces} closing '}'. Check block scoping.`,
      });
    }
  }

  if (language === 'apex') {
    // Check sharing keyword
    if (/\bclass\s+\w+/i.test(trimmed) && !/\b(with sharing|without sharing|inherited sharing)\b/i.test(trimmed)) {
      diagnostics.push({
        severity: 'warning',
        title: 'Missing Sharing Declaration',
        detail: 'Explicitly declare `with sharing` (or `inherited sharing`) on Apex classes to enforce OWD and Sharing Rules.',
      });
    }

    // Check SOQL/DML inside loops
    const loopBlocks = trimmed.match(/for\s*\([^)]*\)\s*\{[\s\S]*?\}/gi) || [];
    for (const block of loopBlocks) {
      if (/\[SELECT\s+/i.test(block)) {
        diagnostics.push({
          severity: 'error',
          title: 'Governor Limit Violation: SOQL Inside Loop',
          detail: 'Detected a `[SELECT ...]` query inside a `for` loop. Collect IDs in a `Set<Id>` and query once outside the loop (max 100 SOQL/transaction).',
        });
      }
      if (/\b(insert|update|upsert|delete|Database\.(insert|update|upsert|delete))\b/i.test(block)) {
        diagnostics.push({
          severity: 'error',
          title: 'Governor Limit Violation: DML Inside Loop',
          detail: 'Detected DML inside a `for` loop. Stage modified records in a `List` or `Map` and commit once after the loop (max 150 DML/transaction).',
        });
      }
    }

    // Check empty catch
    if (/catch\s*\([^)]+\)\s*\{\s*\}/i.test(trimmed)) {
      diagnostics.push({
        severity: 'warning',
        title: 'Empty Catch Block',
        detail: 'Never swallow exceptions silently. Log errors or throw `AuraHandledException` / custom domain exceptions.',
      });
    }

    // Check FLS enforcement on SOQL
    if (/\[SELECT\s+/i.test(trimmed) && !/\b(WITH USER_MODE|WITH SECURITY_ENFORCED|stripInaccessible)\b/i.test(trimmed)) {
      diagnostics.push({
        severity: 'warning',
        title: 'FLS / CRUD Enforcement Recommended',
        detail: 'Consider appending `WITH USER_MODE` (modern standard) or `WITH SECURITY_ENFORCED` to enforce Field-Level Security.',
      });
    }

    if (diagnostics.length === 0) {
      diagnostics.push({
        severity: 'pass',
        title: 'Apex Best-Practice & Bulkification Check Passed',
        detail: 'Clean sharing declaration, zero SOQL/DML detected inside loops, balanced braces, and FLS-aware query structure.',
      });
    }
  }

  if (language === 'lwc') {
    if (/\bif:true\b|\bif:false\b/i.test(trimmed)) {
      diagnostics.push({
        severity: 'warning',
        title: 'Legacy Conditional Directive (`if:true` / `if:false`)',
        detail: 'Modern LWC recommends `lwc:if`, `lwc:elseif`, and `lwc:else` for cleaner exclusive template branching.',
      });
    }
    if (/for:each=/i.test(trimmed) && !/\bkey=\{/i.test(trimmed)) {
      diagnostics.push({
        severity: 'error',
        title: 'Missing `key` in `for:each` Loop',
        detail: 'LWC compiler requires a unique `key={item.Id}` attribute on the direct child element inside `for:each`.',
      });
    }
    const evtMatch = trimmed.match(/new\s+CustomEvent\(\s*['"]([^'"]+)['"]/);
    if (evtMatch && /[A-Z-]/.test(evtMatch[1])) {
      diagnostics.push({
        severity: 'error',
        title: `Invalid CustomEvent Name: "${evtMatch[1]}"`,
        detail: 'LWC CustomEvent names must use strictly lowercase letters, digits, or underscores (no uppercase letters or hyphens).',
      });
    }
    if (/subscribe\s*\(/i.test(trimmed) && !/disconnectedCallback\s*\(/i.test(trimmed)) {
      diagnostics.push({
        severity: 'warning',
        title: 'Missing `disconnectedCallback()` Unsubscribe',
        detail: 'Always unsubscribe from LMS or empApi channels inside `disconnectedCallback()` to prevent memory leaks.',
      });
    }
    if (diagnostics.length === 0) {
      diagnostics.push({
        severity: 'pass',
        title: 'LWC Standards & Lifecycle Check Passed',
        detail: 'Valid ES6 module structure, proper template directives, and compliant event naming.',
      });
    }
  }

  if (language === 'soql') {
    const res = executePracticeSoql(trimmed);
    if (!res.ok) {
      diagnostics.push({ severity: 'error', title: 'SOQL Syntax Issue', detail: res.error || 'Check query syntax.' });
    } else {
      diagnostics.push({ severity: 'pass', title: 'Valid SOQL Query', detail: res.explanation || 'Query syntax verified.' });
    }
  }

  if (language === 'sosl') {
    const res = executePracticeSosl(trimmed);
    if (!res.ok) {
      diagnostics.push({ severity: 'error', title: 'SOSL Syntax Issue', detail: res.error || 'Check SOSL syntax.' });
    } else {
      diagnostics.push({ severity: 'pass', title: 'Valid SOSL Search', detail: res.explanation || 'Search syntax verified.' });
    }
  }

  return diagnostics;
}

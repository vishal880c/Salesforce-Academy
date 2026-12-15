import React from 'react';

interface ModuleDiagramProps {
  moduleId: string;
}

export const ModuleDiagram: React.FC<ModuleDiagramProps> = ({ moduleId }) => {
  if (moduleId === 'fund-crm') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
              Diagram 1A · Multi-Tenant Cloud Architecture & Metadata Layers
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Shared Hardware · Isolated by OrgId · 3x Yearly Upgrades
            </span>
          </div>

          <svg
            viewBox="0 0 840 310"
            className="w-full h-auto"
            role="img"
            aria-label="Salesforce Multi-Tenant Architecture Diagram"
          >
            {/* Layer 4: Ecosystem & Clouds */}
            <rect x="20" y="12" width="800" height="64" rx="12" fill="#0B2241" />
            <text x="40" y="34" fill="#93C5FD" fontSize="11" fontWeight="700">
              CLOUD SERVICES & ECOSYSTEM (SaaS / PaaS)
            </text>
            <rect x="40" y="42" width="115" height="24" rx="6" fill="#0176D3" />
            <text x="97" y="58" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">Sales Cloud</text>
            <rect x="165" y="42" width="120" height="24" rx="6" fill="#0176D3" />
            <text x="225" y="58" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">Service Cloud</text>
            <rect x="295" y="42" width="135" height="24" rx="6" fill="#0176D3" />
            <text x="362" y="58" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">Platform (Force.com)</text>
            <rect x="440" y="42" width="115" height="24" rx="6" fill="#1E40AF" />
            <text x="497" y="58" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">AppExchange</text>
            <rect x="565" y="42" width="125" height="24" rx="6" fill="#1E40AF" />
            <text x="627" y="58" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">Data &amp; Agentforce</text>
            <rect x="700" y="42" width="105" height="24" rx="6" fill="#0F766E" />
            <text x="752" y="58" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">Trailhead</text>

            {/* Arrows down */}
            <line x1="420" y1="76" x2="420" y2="94" stroke="#64748B" strokeWidth="2" />

            {/* Layer 3: Org Partitions & Metadata */}
            <rect x="20" y="94" width="800" height="114" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="40" y="114" fill="#1E3A8A" fontSize="11" fontWeight="700">
              TENANT METADATA LAYER (Isolated Orgs by OrgId — Same Codebase, Separate Data &amp; Customizations)
            </text>

            {/* Org A */}
            <rect x="40" y="124" width="235" height="72" rx="8" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="54" y="143" fill="#0B2241" fontSize="12" fontWeight="700">Org A · Acme Production</text>
            <text x="54" y="159" fill="#475569" fontSize="10">OrgId: 00D5g00000A1</text>
            <text x="54" y="174" fill="#0176D3" fontSize="10">Enterprise Edition · Custom Objects</text>
            <text x="54" y="188" fill="#64748B" fontSize="10">Linked Sandboxes: Dev, QA, UAT</text>

            {/* Org B */}
            <rect x="302" y="124" width="235" height="72" rx="8" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="316" y="143" fill="#0B2241" fontSize="12" fontWeight="700">Org B · FinEdge Corp</text>
            <text x="316" y="159" fill="#475569" fontSize="10">OrgId: 00D5g00000B2</text>
            <text x="316" y="174" fill="#0176D3" fontSize="10">Unlimited Edition · Flows &amp; LWC</text>
            <text x="316" y="188" fill="#64748B" fontSize="10">Zero cross-tenant data access</text>

            {/* Org C */}
            <rect x="564" y="124" width="235" height="72" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
            <text x="578" y="143" fill="#0B2241" fontSize="12" fontWeight="700">Org C · Your Developer Org</text>
            <text x="578" y="159" fill="#475569" fontSize="10">OrgId: 00D5g00000C3</text>
            <text x="578" y="174" fill="#0F766E" fontSize="10">Developer Edition · Free Learning</text>
            <text x="578" y="188" fill="#64748B" fontSize="10">Apex, SOQL, LWC &amp; Admin Setup</text>

            {/* Layer 2: Governor Limits */}
            <rect x="20" y="218" width="800" height="32" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="420" y="238" fill="#92400E" fontSize="11" fontWeight="700" textAnchor="middle">
              GOVERNOR LIMITS GUARDRAIL: 100 Sync SOQL · 150 DML · 10s CPU · 6MB Heap (Fair Multi-Tenant Sharing)
            </text>

            {/* Layer 1: Core Engine */}
            <rect x="20" y="258" width="800" height="40" rx="10" fill="#1E293B" />
            <text x="420" y="282" fill="#F8FAFC" fontSize="12" fontWeight="700" textAnchor="middle">
              SHARED MULTI-TENANT CORE ENGINE &amp; DATABASE (Auto-Upgraded 3x/Year: Spring · Summer · Winter)
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 1B · Core CRM Customer Lifecycle (Lead-to-Cash &amp; Service)
          </span>
          <svg
            viewBox="0 0 840 120"
            className="w-full h-auto"
            role="img"
            aria-label="CRM Lead Conversion Flow Diagram"
          >
            <rect x="16" y="24" width="135" height="68" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="83" y="50" fill="#0B2241" fontSize="12" fontWeight="700" textAnchor="middle">1. Campaign</text>
            <text x="83" y="68" fill="#475569" fontSize="10" textAnchor="middle">Marketing Source</text>

            <line x1="151" y1="58" x2="181" y2="58" stroke="#0176D3" strokeWidth="2" />
            <polygon points="181,53 190,58 181,63" fill="#0176D3" />

            <rect x="190" y="24" width="145" height="68" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="262" y="50" fill="#0B2241" fontSize="12" fontWeight="700" textAnchor="middle">2. Lead</text>
            <text x="262" y="68" fill="#475569" fontSize="10" textAnchor="middle">Unqualified Prospect</text>

            <line x1="335" y1="58" x2="380" y2="58" stroke="#059669" strokeWidth="2" />
            <polygon points="380,53 389,58 380,63" fill="#059669" />
            <text x="360" y="46" fill="#059669" fontSize="9" fontWeight="700" textAnchor="middle">Convert</text>

            <rect x="389" y="10" width="235" height="96" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="506" y="30" fill="#065F46" fontSize="11" fontWeight="700" textAnchor="middle">
              3. Atomic Conversion Outputs
            </text>
            <rect x="403" y="38" width="98" height="26" rx="6" fill="#FFFFFF" stroke="#10B981" />
            <text x="452" y="55" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">Account (Company)</text>
            <rect x="511" y="38" width="98" height="26" rx="6" fill="#FFFFFF" stroke="#10B981" />
            <text x="560" y="55" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">Contact (Person)</text>
            <rect x="435" y="70" width="142" height="26" rx="6" fill="#059669" />
            <text x="506" y="87" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">Opportunity (Revenue Deal)</text>

            <line x1="624" y1="58" x2="658" y2="58" stroke="#0176D3" strokeWidth="2" />
            <polygon points="658,53 667,58 658,63" fill="#0176D3" />

            <rect x="667" y="24" width="155" height="68" rx="10" fill="#0B2241" />
            <text x="744" y="50" fill="#FFFFFF" fontSize="12" fontWeight="700" textAnchor="middle">4. Case &amp; Retention</text>
            <text x="744" y="68" fill="#93C5FD" fontSize="10" textAnchor="middle">Ongoing Support &amp; Renewal</text>
          </svg>
        </div>
      </div>
    );
  }

  if (moduleId === 'fund-navigation') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 2 · Salesforce Lightning Experience Navigation Anatomy
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            My Domain Login → Global Header → Navigation Bar → Record / List Views
          </span>
        </div>

        <svg
          viewBox="0 0 840 320"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Lightning Experience Navigation Diagram"
        >
          {/* Browser Frame */}
          <rect x="16" y="10" width="808" height="298" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Top Browser Login URL Bar */}
          <rect x="16" y="10" width="808" height="32" rx="12" fill="#F1F5F9" />
          <text x="36" y="30" fill="#334155" fontSize="11" fontWeight="600">
            My Domain Login: https://acme-academy.my.salesforce.com (or login.salesforce.com / test.salesforce.com)
          </text>

          {/* Global Header */}
          <rect x="28" y="48" width="784" height="40" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <rect x="40" y="56" width="110" height="24" rx="6" fill="#0176D3" />
          <text x="95" y="72" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">App Launcher (9-Dot)</text>

          <rect x="230" y="56" width="320" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="390" y="72" fill="#475569" fontSize="10" fontWeight="600" textAnchor="middle">
            Global Search (Wildcards, Nicknames, Recent Items)
          </text>

          <rect x="652" y="56" width="148" height="24" rx="6" fill="#0B2241" />
          <text x="726" y="72" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
            Gear → Setup Menu
          </text>

          {/* Navigation Bar */}
          <rect x="28" y="94" width="784" height="32" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="42" y="114" fill="#0176D3" fontSize="11" fontWeight="700">Navigation Bar:</text>
          <text x="145" y="114" fill="#0F172A" fontSize="11" fontWeight="600">Home Page</text>
          <text x="235" y="114" fill="#475569" fontSize="11">Accounts</text>
          <text x="315" y="114" fill="#475569" fontSize="11">Contacts</text>
          <text x="390" y="114" fill="#475569" fontSize="11">Opportunities</text>
          <text x="490" y="114" fill="#475569" fontSize="11">Leads</text>
          <text x="550" y="114" fill="#0F766E" fontSize="11" fontWeight="700">Object Manager (in Setup)</text>

          {/* Three Workspace Panels */}
          {/* Panel 1: Home Page & List Views */}
          <rect x="28" y="136" width="248" height="158" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="42" y="156" fill="#0B2241" fontSize="11" fontWeight="700">Home Page &amp; List Views</text>
          <rect x="42" y="166" width="220" height="52" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="52" y="183" fill="#0176D3" fontSize="10" fontWeight="700">Home Page Dashboard</text>
          <text x="52" y="198" fill="#475569" fontSize="9.5">Quarterly Goals, Assistant, Tasks</text>
          <text x="52" y="211" fill="#475569" fontSize="9.5">&amp; Recent Records</text>

          <rect x="42" y="226" width="220" height="58" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="52" y="243" fill="#0176D3" fontSize="10" fontWeight="700">List Views (Table / Kanban / Split)</text>
          <text x="52" y="258" fill="#475569" fontSize="9.5">Filter, Pin, Chart &amp; Inline Edit</text>
          <text x="52" y="272" fill="#475569" fontSize="9.5">(Single Record Type filter needed)</text>

          {/* Panel 2: Record Page */}
          <rect x="288" y="136" width="308" height="158" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="302" y="156" fill="#1E3A8A" fontSize="11" fontWeight="700">Lightning Record Page</text>
          <rect x="302" y="164" width="280" height="28" rx="6" fill="#0B2241" />
          <text x="442" y="182" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
            Highlights Panel (Compact Layout + Actions)
          </text>
          <rect x="302" y="198" width="280" height="22" rx="5" fill="#DBEAFE" stroke="#60A5FA" />
          <text x="442" y="213" fill="#1E40AF" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Sales / Case Path (Stage Progress + Guidance)
          </text>
          <rect x="302" y="226" width="134" height="58" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="369" y="246" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">Details Tab</text>
          <text x="369" y="262" fill="#475569" fontSize="9" textAnchor="middle">Fields &amp; Dynamic Forms</text>
          <rect x="446" y="226" width="136" height="58" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="514" y="246" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">Related + Activity</text>
          <text x="514" y="262" fill="#475569" fontSize="9" textAnchor="middle">Child Lists &amp; Chatter</text>

          {/* Panel 3: Setup & Object Manager */}
          <rect x="608" y="136" width="204" height="158" rx="10" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="622" y="156" fill="#065F46" fontSize="11" fontWeight="700">Setup &amp; Object Manager</text>
          <text x="622" y="178" fill="#065F46" fontSize="10" fontWeight="600">Setup Menu (Quick Find)</text>
          <text x="622" y="193" fill="#334155" fontSize="9.5">• Users, Profiles, Security</text>
          <text x="622" y="207" fill="#334155" fontSize="9.5">• Flows, Apps &amp; Email</text>
          <text x="622" y="229" fill="#065F46" fontSize="10" fontWeight="600">Object Manager</text>
          <text x="622" y="244" fill="#334155" fontSize="9.5">• Fields &amp; Relationships</text>
          <text x="622" y="258" fill="#334155" fontSize="9.5">• Page &amp; Compact Layouts</text>
          <text x="622" y="272" fill="#334155" fontSize="9.5">• Record Types &amp; Validation</text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'fund-objects-fields') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 3 · Salesforce Data Model: Objects, Fields, Records &amp; Layouts
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Table = Object · Columns = Fields · Rows = Records
          </span>
        </div>

        <svg
          viewBox="0 0 840 300"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Data Model Diagram"
        >
          {/* Left Box: Object Table */}
          <rect x="18" y="14" width="490" height="272" rx="12" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="18" y="14" width="490" height="36" rx="12" fill="#0B2241" />
          <text x="34" y="37" fill="#FFFFFF" fontSize="12" fontWeight="700">
            OBJECT (Table): Standard (Account) vs Custom (Enrollment__c)
          </text>

          {/* Table Header (Fields) */}
          <rect x="30" y="60" width="466" height="28" rx="6" fill="#EFF6FF" />
          <text x="42" y="78" fill="#1E3A8A" fontSize="10" fontWeight="700">Id (Standard)</text>
          <text x="148" y="78" fill="#1E3A8A" fontSize="10" fontWeight="700">Name (Auto Num)</text>
          <text x="262" y="78" fill="#0F766E" fontSize="10" fontWeight="700">Track__c (Picklist)</text>
          <text x="382" y="78" fill="#7C3AED" fontSize="10" fontWeight="700">Final_Fee__c (Formula)</text>

          {/* Row 1 (Record 1) */}
          <rect x="30" y="94" width="466" height="26" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="42" y="111" fill="#334155" fontSize="9.5">a015g000008XyZAAK</text>
          <text x="148" y="111" fill="#334155" fontSize="9.5">ENR-0001</text>
          <text x="262" y="111" fill="#0F766E" fontSize="9.5">Admin</text>
          <text x="382" y="111" fill="#7C3AED" fontSize="9.5">$450 (Calculated)</text>

          {/* Row 2 (Record 2) */}
          <rect x="30" y="124" width="466" height="26" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="42" y="141" fill="#334155" fontSize="9.5">a015g000008AbCDAAQ</text>
          <text x="148" y="141" fill="#334155" fontSize="9.5">ENR-0002</text>
          <text x="262" y="141" fill="#0F766E" fontSize="9.5">Developer</text>
          <text x="382" y="141" fill="#7C3AED" fontSize="9.5">$600 (Calculated)</text>

          {/* Field Categories Summary */}
          <rect x="30" y="162" width="225" height="110" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="42" y="180" fill="#0B2241" fontSize="10.5" fontWeight="700">Standard vs Custom Fields</text>
          <text x="42" y="197" fill="#475569" fontSize="9.5">• Standard: Id, Name, OwnerId, CreatedDate</text>
          <text x="42" y="212" fill="#475569" fontSize="9.5">• Custom (__c): Text, Number, Date, Email</text>
          <text x="42" y="227" fill="#475569" fontSize="9.5">• Picklist vs Multi-Select Picklist (A;B)</text>
          <text x="42" y="242" fill="#475569" fontSize="9.5">• Auto Number: Sequential ENR-{`{0000}`}</text>
          <text x="42" y="257" fill="#475569" fontSize="9.5">• 15-char (UI) vs 18-char (API) Record Id</text>

          <rect x="266" y="162" width="230" height="110" rx="8" fill="#F5F3FF" stroke="#C4B5FD" />
          <text x="278" y="180" fill="#5B21B6" fontSize="10.5" fontWeight="700">Calculated &amp; Aggregate Fields</text>
          <text x="278" y="198" fill="#4C1D95" fontSize="9.5">Formula Fields (Read-Only):</text>
          <text x="278" y="212" fill="#475569" fontSize="9.5">Computed dynamically on read; 0 storage</text>
          <text x="278" y="232" fill="#4C1D95" fontSize="9.5">Roll-Up Summary Fields:</text>
          <text x="278" y="246" fill="#475569" fontSize="9.5">COUNT, SUM, MIN, MAX of children</text>
          <text x="278" y="260" fill="#475569" fontSize="9.5">(Requires Master-Detail Parent)</text>

          {/* Right Box: Record Types & Layouts */}
          <rect x="528" y="14" width="294" height="272" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <text x="546" y="38" fill="#065F46" fontSize="12" fontWeight="700">
            UI Presentation Layer
          </text>

          <rect x="546" y="52" width="258" height="62" rx="8" fill="#FFFFFF" stroke="#10B981" />
          <text x="558" y="70" fill="#065F46" fontSize="11" fontWeight="700">1. Record Types</text>
          <text x="558" y="86" fill="#475569" fontSize="9.5">Split business processes (e.g., B2B vs Retail)</text>
          <text x="558" y="100" fill="#475569" fontSize="9.5">Control Picklist values &amp; assigned Layout</text>

          <line x1="675" y1="114" x2="675" y2="132" stroke="#059669" strokeWidth="2" />
          <polygon points="670,132 675,140 680,132" fill="#059669" />

          <rect x="546" y="140" width="258" height="62" rx="8" fill="#FFFFFF" stroke="#0176D3" />
          <text x="558" y="158" fill="#1E3A8A" fontSize="11" fontWeight="700">2. Page Layouts (Profile × RecType)</text>
          <text x="558" y="174" fill="#475569" fontSize="9.5">Organize Sections, Fields (Required/RO),</text>
          <text x="558" y="188" fill="#475569" fontSize="9.5">Buttons, and Related Lists</text>

          <rect x="546" y="212" width="258" height="60" rx="8" fill="#0B2241" />
          <text x="558" y="232" fill="#93C5FD" fontSize="11" fontWeight="700">3. Compact Layouts</text>
          <text x="558" y="248" fill="#E2E8F0" fontSize="9.5">Top Highlights Panel fields, Mobile Cards</text>
          <text x="558" y="262" fill="#E2E8F0" fontSize="9.5">&amp; Lookup Hover Previews</text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'fund-relationships') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 4 · Salesforce Relationship Types &amp; Junction Object ERD
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Lookup · Master-Detail · Many-to-Many Junction · Self · External Lookup
          </span>
        </div>

        <svg
          viewBox="0 0 840 320"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Relationships ERD Diagram"
        >
          {/* 1. Lookup vs Master-Detail */}
          <rect x="18" y="14" width="392" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="32" y="34" fill="#0B2241" fontSize="11" fontWeight="700">
            1. Parent-Child: Lookup vs Master-Detail
          </text>

          {/* Lookup */}
          <rect x="32" y="46" width="110" height="36" rx="6" fill="#EFF6FF" stroke="#0176D3" />
          <text x="87" y="68" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">Parent (Account)</text>
          <line x1="142" y1="64" x2="216" y2="64" stroke="#0176D3" strokeWidth="2" strokeDasharray="5,4" />
          <text x="179" y="57" fill="#0176D3" fontSize="9" fontWeight="700" textAnchor="middle">Lookup</text>
          <rect x="216" y="46" width="178" height="36" rx="6" fill="#F8FAFC" stroke="#64748B" />
          <text x="305" y="62" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">Child (Loose Coupling)</text>
          <text x="305" y="75" fill="#475569" fontSize="8.5" textAnchor="middle">Own Owner/OWD · Optional · No Rollup</text>

          {/* Master-Detail */}
          <rect x="32" y="96" width="110" height="40" rx="6" fill="#ECFDF5" stroke="#059669" />
          <text x="87" y="120" fill="#065F46" fontSize="10.5" fontWeight="700" textAnchor="middle">Master (Parent)</text>
          <line x1="142" y1="116" x2="216" y2="116" stroke="#059669" strokeWidth="3" />
          <text x="179" y="109" fill="#059669" fontSize="9" fontWeight="700" textAnchor="middle">Master-Detail</text>
          <rect x="216" y="96" width="178" height="40" rx="6" fill="#ECFDF5" stroke="#059669" />
          <text x="305" y="113" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">Detail (Tight Coupling)</text>
          <text x="305" y="127" fill="#047857" fontSize="8.5" textAnchor="middle">Inherits Sharing · Cascade Del · Rollup</text>

          {/* 2. Self & External Lookup */}
          <rect x="428" y="14" width="394" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="442" y="34" fill="#0B2241" fontSize="11" fontWeight="700">
            2. Self Relationship &amp; External Lookup
          </text>

          <rect x="442" y="48" width="150" height="40" rx="6" fill="#EFF6FF" stroke="#0176D3" />
          <text x="517" y="66" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">Account (ParentId)</text>
          <text x="517" y="80" fill="#475569" fontSize="9" textAnchor="middle">Self Lookup → Same Object</text>
          <path d="M 592 60 C 632 46, 632 90, 592 76" fill="none" stroke="#0176D3" strokeWidth="2" />
          <text x="646" y="71" fill="#0176D3" fontSize="9.5" fontWeight="700">Hierarchy</text>

          <rect x="442" y="100" width="130" height="36" rx="6" fill="#F8FAFC" stroke="#64748B" />
          <text x="507" y="122" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">Salesforce Object</text>
          <line x1="572" y1="118" x2="646" y2="118" stroke="#7C3AED" strokeWidth="2" strokeDasharray="4,3" />
          <text x="609" y="111" fill="#7C3AED" fontSize="8.5" fontWeight="700" textAnchor="middle">Ext Lookup</text>
          <rect x="646" y="100" width="160" height="36" rx="6" fill="#F5F3FF" stroke="#7C3AED" />
          <text x="726" y="116" fill="#5B21B6" fontSize="10" fontWeight="700" textAnchor="middle">External Object (__x)</text>
          <text x="726" y="129" fill="#6D28D9" fontSize="8.5" textAnchor="middle">Matched by External Id (OData)</text>

          {/* 3. Many-to-Many Junction Object */}
          <rect x="18" y="164" width="804" height="142" rx="12" fill="#0B2241" />
          <text x="36" y="188" fill="#93C5FD" fontSize="11.5" fontWeight="700">
            3. MANY-TO-MANY RELATIONSHIP VIA JUNCTION OBJECT (2 Master-Detail Fields)
          </text>

          <rect x="44" y="210" width="190" height="72" rx="8" fill="#FFFFFF" />
          <text x="139" y="236" fill="#0B2241" fontSize="12" fontWeight="700" textAnchor="middle">Parent 1: Course__c</text>
          <text x="139" y="254" fill="#059669" fontSize="10" fontWeight="600" textAnchor="middle">Primary Master (Controls Sharing)</text>
          <text x="139" y="270" fill="#475569" fontSize="9.5" textAnchor="middle">Roll-Up: Total_Students__c</text>

          <line x1="234" y1="246" x2="310" y2="246" stroke="#34D399" strokeWidth="3" />
          <text x="272" y="238" fill="#6EE7B7" fontSize="9.5" fontWeight="700" textAnchor="middle">MD #1 (1:N)</text>

          <rect x="310" y="204" width="220" height="84" rx="10" fill="#0176D3" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="420" y="230" fill="#FFFFFF" fontSize="12" fontWeight="700" textAnchor="middle">Junction: Enrollment__c</text>
          <text x="420" y="248" fill="#DBEAFE" fontSize="10" textAnchor="middle">Field 1: Course__c (Master-Detail)</text>
          <text x="420" y="264" fill="#DBEAFE" fontSize="10" textAnchor="middle">Field 2: Student__c (Master-Detail)</text>
          <text x="420" y="279" fill="#93C5FD" fontSize="9" textAnchor="middle">Relationship Traversal: Course__r / Student__r</text>

          <line x1="530" y1="246" x2="606" y2="246" stroke="#34D399" strokeWidth="3" />
          <text x="568" y="238" fill="#6EE7B7" fontSize="9.5" fontWeight="700" textAnchor="middle">MD #2 (1:N)</text>

          <rect x="606" y="210" width="190" height="72" rx="8" fill="#FFFFFF" />
          <text x="701" y="236" fill="#0B2241" fontSize="12" fontWeight="700" textAnchor="middle">Parent 2: Student__c</text>
          <text x="701" y="254" fill="#0176D3" fontSize="10" fontWeight="600" textAnchor="middle">Secondary Master</text>
          <text x="701" y="270" fill="#475569" fontSize="9.5" textAnchor="middle">Roll-Up: Courses_Count__c</text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'fund-data-mgmt') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 5 · Salesforce Data Import, Validation, Deduplication &amp; Backup Flow
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            CSV Prep → Import Wizard / Data Loader → Matching &amp; Duplicate Rules → Export &amp; Backup
          </span>
        </div>

        <svg
          viewBox="0 0 840 270"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Data Management Pipeline Diagram"
        >
          {/* Step 1: CSV */}
          <rect x="16" y="56" width="145" height="118" rx="10" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="88" y="80" fill="#0B2241" fontSize="11.5" fontWeight="700" textAnchor="middle">1. Clean CSV</text>
          <text x="88" y="100" fill="#475569" fontSize="9.5" textAnchor="middle">UTF-8 Encoding</text>
          <text x="88" y="116" fill="#475569" fontSize="9.5" textAnchor="middle">18-Char Safe IDs</text>
          <text x="88" y="132" fill="#475569" fontSize="9.5" textAnchor="middle">YYYY-MM-DD Dates</text>
          <text x="88" y="148" fill="#0176D3" fontSize="9.5" fontWeight="600" textAnchor="middle">External IDs Mapped</text>

          <line x1="161" y1="90" x2="195" y2="70" stroke="#0176D3" strokeWidth="2" />
          <line x1="161" y1="138" x2="195" y2="158" stroke="#0B2241" strokeWidth="2" />

          {/* Step 2A: Wizard */}
          <rect x="195" y="20" width="190" height="84" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="290" y="42" fill="#1E3A8A" fontSize="11" fontWeight="700" textAnchor="middle">2A. Data Import Wizard</text>
          <text x="290" y="58" fill="#334155" fontSize="9.5" textAnchor="middle">Browser UI · Up to 50,000 rows</text>
          <text x="290" y="73" fill="#334155" fontSize="9.5" textAnchor="middle">Accounts, Contacts, Leads, Custom</text>
          <text x="290" y="88" fill="#0176D3" fontSize="9" fontWeight="600" textAnchor="middle">No Opportunity / Case / Delete</text>

          {/* Step 2B: Data Loader */}
          <rect x="195" y="122" width="190" height="90" rx="10" fill="#0B2241" />
          <text x="290" y="144" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">2B. Data Loader (Bulk API)</text>
          <text x="290" y="160" fill="#DBEAFE" fontSize="9.5" textAnchor="middle">Client / CLI · Up to 5,000,000 rows</text>
          <text x="290" y="175" fill="#DBEAFE" fontSize="9.5" textAnchor="middle">ALL Standard &amp; Custom Objects</text>
          <text x="290" y="190" fill="#93C5FD" fontSize="9" fontWeight="600" textAnchor="middle">Insert, Update, Upsert, Delete, Export</text>

          <line x1="385" y1="62" x2="418" y2="95" stroke="#0176D3" strokeWidth="2" />
          <line x1="385" y1="166" x2="418" y2="130" stroke="#0B2241" strokeWidth="2" />

          {/* Step 3: Validation + Deduplication */}
          <rect x="418" y="34" width="210" height="162" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="523" y="56" fill="#92400E" fontSize="11" fontWeight="700" textAnchor="middle">
            3. Quality &amp; Deduplication Gate
          </text>
          <rect x="432" y="66" width="182" height="34" rx="6" fill="#FFFFFF" stroke="#F59E0B" />
          <text x="523" y="81" fill="#78350F" fontSize="10" fontWeight="700" textAnchor="middle">Data Validation</text>
          <text x="523" y="93" fill="#475569" fontSize="8.5" textAnchor="middle">Required Fields + Validation Rules</text>

          <rect x="432" y="108" width="182" height="36" rx="6" fill="#FFFFFF" stroke="#F59E0B" />
          <text x="523" y="123" fill="#78350F" fontSize="10" fontWeight="700" textAnchor="middle">Matching Rules</text>
          <text x="523" y="136" fill="#475569" fontSize="8.5" textAnchor="middle">HOW to match (Exact Email / Fuzzy Co)</text>

          <rect x="432" y="152" width="182" height="34" rx="6" fill="#FFFFFF" stroke="#F59E0B" />
          <text x="523" y="167" fill="#78350F" fontSize="10" fontWeight="700" textAnchor="middle">Duplicate Rules</text>
          <text x="523" y="179" fill="#475569" fontSize="8.5" textAnchor="middle">WHAT to do (Alert/Report vs Block)</text>

          <line x1="628" y1="115" x2="656" y2="115" stroke="#059669" strokeWidth="2" />
          <polygon points="656,110 665,115 656,120" fill="#059669" />

          {/* Step 4: Org + Backup */}
          <rect x="665" y="40" width="158" height="150" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="744" y="64" fill="#065F46" fontSize="11" fontWeight="700" textAnchor="middle">4. Clean Org &amp; Backup</text>
          <text x="744" y="88" fill="#047857" fontSize="9.5" textAnchor="middle">Clean Production Records</text>
          <text x="744" y="106" fill="#047857" fontSize="9.5" textAnchor="middle">Weekly Data Export ZIP</text>
          <text x="744" y="124" fill="#047857" fontSize="9.5" textAnchor="middle">Data Loader Export All</text>
          <text x="744" y="142" fill="#047857" fontSize="9.5" textAnchor="middle">(Includes Recycle Bin)</text>
          <text x="744" y="166" fill="#065F46" fontSize="9.5" fontWeight="700" textAnchor="middle">Sandbox Backup Parity</text>

          {/* Bottom Tip Bar */}
          <rect x="16" y="226" width="807" height="30" rx="8" fill="#F1F5F9" />
          <text x="420" y="245" fill="#334155" fontSize="10.5" fontWeight="600" textAnchor="middle">
            Pro Tip: Always load Parent records first, export 18-char IDs (or use External ID Upsert), then load Child records!
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-owd') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
              Diagram 8A · 4-Layer Security &amp; Access Control Stack
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Login &amp; Session Gate → Object Permissions → Field-Level Security → Record Access
            </span>
          </div>

          <svg
            viewBox="0 0 840 310"
            className="w-full h-auto"
            role="img"
            aria-label="4-Layer Salesforce Security Stack Diagram"
          >
            {/* Layer 1: Org Gate */}
            <rect x="20" y="12" width="800" height="66" rx="12" fill="#0B2241" />
            <text x="38" y="34" fill="#93C5FD" fontSize="11" fontWeight="700">
              LAYER 1 · ORG &amp; SESSION PERIMETER (Who Can Log In, From Where &amp; How Long)
            </text>
            <rect x="38" y="42" width="242" height="26" rx="6" fill="#1E3A8A" />
            <text x="159" y="59" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle">
              Login Restrictions: Hours &amp; Profile IP Ranges
            </text>
            <rect x="292" y="42" width="266" height="26" rx="6" fill="#0176D3" />
            <text x="425" y="59" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle">
              Session Settings: Timeout · IP Lock · High Assurance
            </text>
            <rect x="570" y="42" width="232" height="26" rx="6" fill="#0F766E" />
            <text x="686" y="59" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle">
              MFA · Password Policy · Trusted IPs
            </text>

            {/* Arrow 1 -> 2 */}
            <line x1="420" y1="78" x2="420" y2="92" stroke="#64748B" strokeWidth="2" />
            <polygon points="415,92 420,99 425,92" fill="#64748B" />

            {/* Layer 2: Object Permissions */}
            <rect x="20" y="99" width="800" height="84" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="38" y="120" fill="#1E3A8A" fontSize="11" fontWeight="700">
              LAYER 2 · OBJECT PERMISSIONS (Table-Level CRUD: Create, Read, Edit, Delete, View All, Modify All)
            </text>
            <rect x="38" y="128" width="235" height="44" rx="8" fill="#FFFFFF" stroke="#0176D3" />
            <text x="155" y="146" fill="#0B2241" fontSize="10.5" fontWeight="700" textAnchor="middle">Profile (1 Per User)</text>
            <text x="155" y="162" fill="#475569" fontSize="9.5" textAnchor="middle">Baseline License, Apps &amp; Layouts</text>

            <text x="287" y="155" fill="#0176D3" fontSize="16" fontWeight="700" textAnchor="middle">+</text>

            <rect x="302" y="128" width="235" height="44" rx="8" fill="#FFFFFF" stroke="#0176D3" />
            <text x="419" y="146" fill="#0B2241" fontSize="10.5" fontWeight="700" textAnchor="middle">Permission Sets (Additive)</text>
            <text x="419" y="162" fill="#475569" fontSize="9.5" textAnchor="middle">Extra Object, App &amp; System Grants</text>

            <text x="551" y="155" fill="#0176D3" fontSize="16" fontWeight="700" textAnchor="middle">+</text>

            <rect x="566" y="128" width="236" height="44" rx="8" fill="#FFFFFF" stroke="#7C3AED" />
            <text x="684" y="146" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">Permission Set Groups</text>
            <text x="684" y="162" fill="#6D28D9" fontSize="9.5" textAnchor="middle">Role Bundles + Muting PS (− Subtract)</text>

            {/* Arrow 2 -> 3 */}
            <line x1="420" y1="183" x2="420" y2="197" stroke="#64748B" strokeWidth="2" />
            <polygon points="415,197 420,204 425,197" fill="#64748B" />

            {/* Layer 3: Field-Level Security */}
            <rect x="20" y="204" width="800" height="44" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="420" y="224" fill="#92400E" fontSize="11" fontWeight="700" textAnchor="middle">
              LAYER 3 · FIELD-LEVEL SECURITY (Visible &amp; Read-Only Per Column)
            </text>
            <text x="420" y="239" fill="#78350F" fontSize="9.5" textAnchor="middle">
              Enforced across Lightning Pages, List Views, Search, Reports, Flows &amp; APIs (Example: Hide Margin__c from Sales Reps)
            </text>

            {/* Arrow 3 -> 4 */}
            <line x1="420" y1="248" x2="420" y2="260" stroke="#64748B" strokeWidth="2" />
            <polygon points="415,260 420,267 425,260" fill="#64748B" />

            {/* Layer 4: Record-Level Access */}
            <rect x="20" y="267" width="800" height="34" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="420" y="288" fill="#065F46" fontSize="11" fontWeight="700" textAnchor="middle">
              LAYER 4 · RECORD-LEVEL ACCESS (Which Individual Rows User Can Open: OWD → Hierarchy → Sharing → Manual Share)
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
              Diagram 8B · Record-Level Access Funnel (Restrict at Base, Open Upward)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              OWD → Role Hierarchy → Sharing Rules → Manual Sharing → Restriction Filter
            </span>
          </div>

          <svg
            viewBox="0 0 840 125"
            className="w-full h-auto"
            role="img"
            aria-label="Salesforce Record-Level Sharing Funnel"
          >
            <rect x="14" y="18" width="144" height="86" rx="10" fill="#0B2241" />
            <text x="86" y="42" fill="#93C5FD" fontSize="10.5" fontWeight="700" textAnchor="middle">1. OWD Baseline</text>
            <text x="86" y="60" fill="#FFFFFF" fontSize="9.5" textAnchor="middle">Private / Read Only</text>
            <text x="86" y="76" fill="#CBD5E1" fontSize="9" textAnchor="middle">Strictest starting gate</text>
            <text x="86" y="92" fill="#6EE7B7" fontSize="8.5" textAnchor="middle">Owner sees own rows</text>

            <line x1="158" y1="61" x2="176" y2="61" stroke="#0176D3" strokeWidth="2" />
            <polygon points="176,56 184,61 176,66" fill="#0176D3" />

            <rect x="184" y="18" width="144" height="86" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="256" y="42" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">2. Role Hierarchy</text>
            <text x="256" y="60" fill="#334155" fontSize="9.5" textAnchor="middle">Vertical Open Upward</text>
            <text x="256" y="76" fill="#475569" fontSize="9" textAnchor="middle">VP sees subordinate deals</text>
            <text x="256" y="92" fill="#0176D3" fontSize="8.5" textAnchor="middle">Grant Access toggle</text>

            <line x1="328" y1="61" x2="346" y2="61" stroke="#0176D3" strokeWidth="2" />
            <polygon points="346,56 354,61 346,66" fill="#0176D3" />

            <rect x="354" y="18" width="148" height="86" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="428" y="42" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">3. Sharing Rules</text>
            <text x="428" y="60" fill="#334155" fontSize="9.5" textAnchor="middle">Horizontal Open Across</text>
            <text x="428" y="76" fill="#475569" fontSize="9" textAnchor="middle">Owner or Criteria rules</text>
            <text x="428" y="92" fill="#0176D3" fontSize="8.5" textAnchor="middle">e.g., Region = EMEA</text>

            <line x1="502" y1="61" x2="520" y2="61" stroke="#0176D3" strokeWidth="2" />
            <polygon points="520,56 528,61 520,66" fill="#0176D3" />

            <rect x="528" y="18" width="144" height="86" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="600" y="42" fill="#065F46" fontSize="10.5" fontWeight="700" textAnchor="middle">4. Manual Sharing</text>
            <text x="600" y="60" fill="#047857" fontSize="9.5" textAnchor="middle">Ad-Hoc Record Button</text>
            <text x="600" y="76" fill="#334155" fontSize="9" textAnchor="middle">+ Account / Opp Teams</text>
            <text x="600" y="92" fill="#DC2626" fontSize="8.5" textAnchor="middle">Lost on Owner change</text>

            <line x1="672" y1="61" x2="690" y2="61" stroke="#DC2626" strokeWidth="2" />
            <polygon points="690,56 698,61 690,66" fill="#DC2626" />

            <rect x="698" y="18" width="128" height="86" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
            <text x="762" y="42" fill="#991B1B" fontSize="10" fontWeight="700" textAnchor="middle">5. Restriction</text>
            <text x="762" y="58" fill="#B91C1C" fontSize="9.5" textAnchor="middle">Filter Layer</text>
            <text x="762" y="74" fill="#475569" fontSize="8.5" textAnchor="middle">Hides M&amp;A Contracts</text>
            <text x="762" y="90" fill="#991B1B" fontSize="8.5" textAnchor="middle">Scoping = UI filter</text>
          </svg>
        </div>
      </div>
    );
  }

  if (moduleId === 'adm-validation-rules') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 9 · Record Save &amp; Validation Rule Evaluation Flow
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Error Condition Formula: TRUE = Block Save · FALSE = Commit Record
          </span>
        </div>

        <svg
          viewBox="0 0 840 270"
          className="w-full h-auto"
          role="img"
          aria-label="Validation Rule Execution Flow Diagram"
        >
          {/* Step 1 */}
          <rect x="16" y="48" width="150" height="128" rx="10" fill="#0B2241" />
          <text x="91" y="76" fill="#93C5FD" fontSize="11" fontWeight="700" textAnchor="middle">1. Save Attempt</text>
          <text x="91" y="98" fill="#FFFFFF" fontSize="9.5" textAnchor="middle">Lightning UI Edit</text>
          <text x="91" y="116" fill="#FFFFFF" fontSize="9.5" textAnchor="middle">Flow DML / Quick Action</text>
          <text x="91" y="134" fill="#FFFFFF" fontSize="9.5" textAnchor="middle">Data Loader / REST API</text>
          <text x="91" y="156" fill="#6EE7B7" fontSize="9" fontWeight="600" textAnchor="middle">System Validation First</text>

          <line x1="166" y1="112" x2="196" y2="112" stroke="#0176D3" strokeWidth="2.5" />
          <polygon points="196,107 205,112 196,117" fill="#0176D3" />

          {/* Step 2: Formula Evaluation */}
          <rect x="205" y="18" width="335" height="188" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="372" y="42" fill="#1E3A8A" fontSize="11.5" fontWeight="700" textAnchor="middle">
            2. Evaluate Validation Rule Formula
          </text>

          <rect x="223" y="54" width="300" height="32" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="373" y="74" fill="#0B2241" fontSize="10" fontWeight="600" textAnchor="middle">
            Bypass Check: NOT($Permission.Bypass_Validations)
          </text>

          <rect x="223" y="94" width="144" height="52" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="295" y="112" fill="#0176D3" fontSize="10" fontWeight="700" textAnchor="middle">Boolean &amp; Logic</text>
          <text x="295" y="128" fill="#334155" fontSize="9.5" textAnchor="middle">AND · OR · NOT · IF</text>

          <rect x="379" y="94" width="144" height="52" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="451" y="112" fill="#0F766E" fontSize="10" fontWeight="700" textAnchor="middle">Field &amp; Picklist</text>
          <text x="451" y="128" fill="#334155" fontSize="9.5" textAnchor="middle">ISBLANK · ISPICKVAL</text>

          <rect x="223" y="154" width="300" height="38" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="373" y="177" fill="#5B21B6" fontSize="10" fontWeight="700" textAnchor="middle">
            State &amp; Format: ISCHANGED · PRIORVALUE · REGEX · TODAY
          </text>

          {/* Branch TRUE (Block) */}
          <line x1="540" y1="68" x2="586" y2="52" stroke="#EF4444" strokeWidth="2.5" />
          <polygon points="584,47 595,49 587,57" fill="#EF4444" />
          <rect x="595" y="16" width="228" height="86" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="709" y="38" fill="#991B1B" fontSize="11" fontWeight="700" textAnchor="middle">
            Evaluates to TRUE (Invalid!)
          </text>
          <text x="709" y="56" fill="#B91C1C" fontSize="9.5" fontWeight="600" textAnchor="middle">
            BLOCK SAVE &amp; ROLLBACK
          </text>
          <text x="709" y="74" fill="#475569" fontSize="9" textAnchor="middle">
            Display Error Message at
          </text>
          <text x="709" y="88" fill="#475569" fontSize="9" textAnchor="middle">
            Field or Top of Page
          </text>

          {/* Branch FALSE (Save) */}
          <line x1="540" y1="154" x2="586" y2="170" stroke="#059669" strokeWidth="2.5" />
          <polygon points="587,165 595,173 584,175" fill="#059669" />
          <rect x="595" y="122" width="228" height="86" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="709" y="144" fill="#065F46" fontSize="11" fontWeight="700" textAnchor="middle">
            Evaluates to FALSE (Valid!)
          </text>
          <text x="709" y="162" fill="#047857" fontSize="9.5" fontWeight="600" textAnchor="middle">
            ALLOW SAVE TO DATABASE
          </text>
          <text x="709" y="180" fill="#475569" fontSize="9" textAnchor="middle">
            Proceeds to After-Save Flows,
          </text>
          <text x="709" y="194" fill="#475569" fontSize="9" textAnchor="middle">
            Apex Triggers &amp; Roll-Ups
          </text>

          {/* Bottom Rule Banner */}
          <rect x="16" y="222" width="807" height="34" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="420" y="243" fill="#92400E" fontSize="10.5" fontWeight="700" textAnchor="middle">
            Golden Rule: Picklist equality uses ISPICKVAL(StageName, &quot;Closed Lost&quot;); blank Picklists use ISBLANK(TEXT(Loss_Reason__c))
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-formulas') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 10 · Formula Functions &amp; Cross-Object Traversal Architecture
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Zero Storage · Up to 10 Relationship Hops Upward · 15,000-Byte Compile Cap
          </span>
        </div>

        <svg
          viewBox="0 0 840 295"
          className="w-full h-auto"
          role="img"
          aria-label="Formula Fields and Cross-Object Traversal Diagram"
        >
          {/* Left Panel: Formula Functions Toolkit */}
          <rect x="16" y="14" width="446" height="224" rx="12" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="14" width="446" height="34" rx="12" fill="#0B2241" />
          <text x="34" y="36" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            FORMULA FUNCTION TOOLKIT (Evaluated Dynamically on Read)
          </text>

          {/* Group 1: Branching */}
          <rect x="30" y="58" width="202" height="78" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="42" y="76" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Logic &amp; Conditionals</text>
          <text x="42" y="93" fill="#334155" fontSize="9.5">• IF(test, trueVal, falseVal)</text>
          <text x="42" y="108" fill="#334155" fontSize="9.5">• AND(c1, c2) · OR(c1, c2)</text>
          <text x="42" y="123" fill="#0176D3" fontSize="9.5" fontWeight="600">• CASE(field, v1, r1, default)</text>

          {/* Group 2: Blank & Picklist */}
          <rect x="244" y="58" width="204" height="78" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="256" y="76" fill="#065F46" fontSize="10.5" fontWeight="700">Field &amp; Picklist State</text>
          <text x="256" y="93" fill="#334155" fontSize="9.5">• ISBLANK(field) / TEXT(pick)</text>
          <text x="256" y="108" fill="#334155" fontSize="9.5">• ISPICKVAL(Picklist, &quot;Val&quot;)</text>
          <text x="256" y="123" fill="#047857" fontSize="9.5" fontWeight="600">• CASESAFEID(Id) · TEXT(Num)</text>

          {/* Group 3: Date & Time */}
          <rect x="30" y="146" width="418" height="80" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="42" y="165" fill="#92400E" fontSize="10.5" fontWeight="700">Date &amp; Date/Time Functions (Match Types Strictly!)</text>
          <text x="42" y="183" fill="#78350F" fontSize="9.5">• TODAY() → Current Date (Use with Date fields: CloseDate - TODAY())</text>
          <text x="42" y="199" fill="#78350F" fontSize="9.5">• NOW() → Current Date/Time (Use with CreatedDate: (NOW() - CreatedDate) * 24)</text>
          <text x="42" y="215" fill="#92400E" fontSize="9.5" fontWeight="700">• DATE(YYYY, MM, DD) → Build target Date · DATEVALUE(dt) converts DateTime→Date</text>

          {/* Right Panel: Cross-Object Traversal */}
          <rect x="478" y="14" width="346" height="224" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="496" y="36" fill="#5B21B6" fontSize="11.5" fontWeight="700">
            CROSS-OBJECT TRAVERSAL (Upward, Max 10 Hops)
          </text>

          {/* Level 3 Ancestor */}
          <rect x="502" y="50" width="298" height="44" rx="8" fill="#0B2241" />
          <text x="651" y="69" fill="#93C5FD" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. User (Owner): Account.Owner.Email
          </text>
          <text x="651" y="84" fill="#E2E8F0" fontSize="9" textAnchor="middle">
            Standard dot notation across multiple hops
          </text>

          <line x1="651" y1="112" x2="651" y2="96" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="646,100 651,93 656,100" fill="#7C3AED" />

          {/* Level 2 Parent */}
          <rect x="502" y="112" width="298" height="46" rx="8" fill="#FFFFFF" stroke="#7C3AED" />
          <text x="651" y="131" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. Parent (Account): Account.Support_Tier__c
          </text>
          <text x="651" y="147" fill="#475569" fontSize="9" textAnchor="middle">
            Custom Lookup replaces __c with __r (Course__r.Name)
          </text>

          <line x1="651" y1="176" x2="651" y2="160" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="646,164 651,157 656,164" fill="#7C3AED" />

          {/* Level 1 Child Formula */}
          <rect x="502" y="176" width="298" height="48" rx="8" fill="#0176D3" />
          <text x="651" y="196" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. Child Record (Case / Opportunity)
          </text>
          <text x="651" y="212" fill="#DBEAFE" fontSize="9" textAnchor="middle">
            Formula reads parent fields live without copying data
          </text>

          {/* Bottom Guardrail */}
          <rect x="16" y="250" width="808" height="32" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="420" y="270" fill="#334155" fontSize="10" fontWeight="600" textAnchor="middle">
            Limits: 3,900-char source · 15,000-byte compiled cap · Read-only (Formula changes alone do NOT trigger Flows)
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-workflow-process') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 11 · Workflow Rules vs Process Builder vs Flow Builder Comparison
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Legacy Tools (Retired) → Migrate to Flow Builder (Strategic Standard)
          </span>
        </div>

        <svg
          viewBox="0 0 840 310"
          className="w-full h-auto"
          role="img"
          aria-label="Workflow Rule vs Process Builder vs Flow Comparison Diagram"
        >
          {/* Card 1: Workflow Rules */}
          <rect x="16" y="14" width="248" height="236" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.5" />
          <rect x="16" y="14" width="248" height="38" rx="12" fill="#991B1B" />
          <text x="140" y="38" fill="#FFFFFF" fontSize="11.5" fontWeight="700" textAnchor="middle">
            1. Workflow Rules (Retired)
          </text>
          <text x="30" y="72" fill="#7F1D1D" fontSize="10" fontWeight="700">Timing: After-Save Only</text>
          <text x="30" y="90" fill="#475569" fontSize="9.5">• Evaluation: 3 Criteria Modes</text>
          <text x="30" y="106" fill="#475569" fontSize="9.5">• Actions: Field Update, Email Alert,</text>
          <text x="38" y="120" fill="#475569" fontSize="9.5">Task &amp; Outbound Message (SOAP)</text>
          <rect x="28" y="134" width="224" height="58" rx="6" fill="#FFFFFF" stroke="#FECACA" />
          <text x="38" y="152" fill="#B91C1C" fontSize="9.5" fontWeight="700">Key Limitations:</text>
          <text x="38" y="167" fill="#475569" fontSize="9">• Only updates same record / Master</text>
          <text x="38" y="181" fill="#475569" fontSize="9">• No Create/Delete, No Child, No Loops</text>
          <rect x="28" y="202" width="224" height="34" rx="6" fill="#FEE2E2" />
          <text x="140" y="223" fill="#991B1B" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Use Migrate to Flow Tool
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="264" y1="130" x2="288" y2="130" stroke="#64748B" strokeWidth="2" />
          <polygon points="288,125 296,130 288,135" fill="#64748B" />

          {/* Card 2: Process Builder */}
          <rect x="296" y="14" width="248" height="236" rx="12" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="1.5" />
          <rect x="296" y="14" width="248" height="38" rx="12" fill="#B45309" />
          <text x="420" y="38" fill="#FFFFFF" fontSize="11.5" fontWeight="700" textAnchor="middle">
            2. Process Builder (Retired)
          </text>
          <text x="310" y="72" fill="#78350F" fontSize="10" fontWeight="700">Timing: After-Save Only (Heavy CPU)</text>
          <text x="310" y="90" fill="#475569" fontSize="9.5">• Multi-Branch If/Else-If Diamonds</text>
          <text x="310" y="106" fill="#475569" fontSize="9.5">• Create + Update Related Records,</text>
          <text x="318" y="120" fill="#475569" fontSize="9.5">Chatter, Approval, Scheduled Actions</text>
          <rect x="308" y="134" width="224" height="58" rx="6" fill="#FFFFFF" stroke="#FDE68A" />
          <text x="318" y="152" fill="#B45309" fontSize="9.5" fontWeight="700">Key Limitations:</text>
          <text x="318" y="167" fill="#475569" fontSize="9">• No Before-Save, No Delete Records</text>
          <text x="318" y="181" fill="#475569" fontSize="9">• No Loops, No Get Unrelated Records</text>
          <rect x="308" y="202" width="224" height="34" rx="6" fill="#FEF08A" />
          <text x="420" y="223" fill="#92400E" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Consolidate into Record Flows
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="544" y1="130" x2="568" y2="130" stroke="#059669" strokeWidth="2.5" />
          <polygon points="568,125 576,130 568,135" fill="#059669" />

          {/* Card 3: Flow Builder */}
          <rect x="576" y="14" width="248" height="236" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          <rect x="576" y="14" width="248" height="38" rx="12" fill="#065F46" />
          <text x="700" y="38" fill="#FFFFFF" fontSize="11.5" fontWeight="700" textAnchor="middle">
            3. Flow Builder (Active Standard)
          </text>
          <text x="590" y="72" fill="#065F46" fontSize="10" fontWeight="700">Before-Save (10x) + After-Save + UI</text>
          <text x="590" y="90" fill="#334155" fontSize="9.5">• Record, Screen, Scheduled, Auto</text>
          <text x="590" y="106" fill="#334155" fontSize="9.5">• Full Get / Create / Update / Delete</text>
          <text x="590" y="120" fill="#334155" fontSize="9.5">• Loops, Collections &amp; HTTP Callouts</text>
          <rect x="588" y="134" width="224" height="58" rx="6" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="598" y="152" fill="#047857" fontSize="9.5" fontWeight="700">Enterprise Capabilities:</text>
          <text x="598" y="167" fill="#334155" fontSize="9">• Fault Paths + Debug Rollback Mode</text>
          <text x="598" y="181" fill="#334155" fontSize="9">• Trigger Explorer Ordering (1..2000)</text>
          <rect x="588" y="202" width="224" height="34" rx="6" fill="#059669" />
          <text x="700" y="223" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Recommended for ALL New Logic
          </text>

          {/* Bottom Summary Bar */}
          <rect x="16" y="264" width="808" height="32" rx="8" fill="#0B2241" />
          <text x="420" y="284" fill="#E2E8F0" fontSize="10" fontWeight="600" textAnchor="middle">
            Interview Rule: Self-field defaults → Before-Save Flow · Related DML / Email / Delete / UI / Schedule → After-Save or Screen/Scheduled Flow
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-flow-builder') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 12 · Flow Types &amp; Before-Save vs After-Save Execution Pipeline
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            4 Core Flow Types · Fast Field Updates (10x) vs Related Actions · Flow Trigger Explorer
          </span>
        </div>

        <svg
          viewBox="0 0 840 315"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Flow Types and Execution Architecture Diagram"
        >
          {/* Top Row: 4 Flow Types */}
          <rect x="16" y="12" width="194" height="74" rx="10" fill="#0B2241" />
          <text x="113" y="34" fill="#93C5FD" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. Record-Triggered Flow
          </text>
          <text x="113" y="52" fill="#FFFFFF" fontSize="9">Create / Update / Delete</text>
          <text x="113" y="67" fill="#6EE7B7" fontSize="8.5" textAnchor="middle">Before-Save or After-Save</text>

          <rect x="220" y="12" width="194" height="74" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="317" y="34" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. Screen Flow (UI)
          </text>
          <text x="317" y="52" fill="#334155" fontSize="9" textAnchor="middle">Guided Multi-Step Wizards</text>
          <text x="317" y="67" fill="#0176D3" fontSize="8.5" textAnchor="middle">Record Page / Quick Action</text>

          <rect x="424" y="12" width="194" height="74" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="521" y="34" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. Autolaunched Flow
          </text>
          <text x="521" y="52" fill="#334155" fontSize="9" textAnchor="middle">Headless Reusable Logic</text>
          <text x="521" y="67" fill="#6D28D9" fontSize="8.5" textAnchor="middle">Subflows · Apex · REST API</text>

          <rect x="628" y="12" width="196" height="74" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="726" y="34" fill="#065F46" fontSize="10.5" fontWeight="700" textAnchor="middle">
            4. Schedule-Triggered
          </text>
          <text x="726" y="52" fill="#334155" fontSize="9" textAnchor="middle">Once / Daily / Weekly Batch</text>
          <text x="726" y="67" fill="#047857" fontSize="8.5" textAnchor="middle">Up to 250k interviews / 24h</text>

          {/* Divider Banner: Before vs After Save Pipeline */}
          <rect x="16" y="102" width="808" height="156" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="34" y="124" fill="#0B2241" fontSize="11" fontWeight="700">
            RECORD-TRIGGERED SAVE EXECUTION TIMELINE (Managed by Flow Trigger Explorer)
          </text>

          {/* Step A: Before Save */}
          <rect x="34" y="138" width="234" height="104" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="151" y="159" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">
            A. Before-Save (Fast Field Updates)
          </text>
          <text x="151" y="177" fill="#334155" fontSize="9" textAnchor="middle">Runs BEFORE record commits to DB</text>
          <text x="151" y="193" fill="#0176D3" fontSize="9" fontWeight="600" textAnchor="middle">Updates $Record in memory (10x faster)</text>
          <text x="151" y="209" fill="#475569" fontSize="8.5" textAnchor="middle">0 extra DML · No Update Records needed</text>
          <text x="151" y="226" fill="#065F46" fontSize="8.5" fontWeight="700" textAnchor="middle">Order 10 → Order 20</text>

          <line x1="268" y1="190" x2="298" y2="190" stroke="#0176D3" strokeWidth="2" />
          <polygon points="298,185 306,190 298,195" fill="#0176D3" />

          {/* Step B: Database Commit */}
          <rect x="306" y="148" width="166" height="84" rx="10" fill="#0B2241" />
          <text x="389" y="174" fill="#93C5FD" fontSize="10.5" fontWeight="700" textAnchor="middle">
            B. DB Save + Validation
          </text>
          <text x="389" y="192" fill="#FFFFFF" fontSize="9" textAnchor="middle">Validation Rules Check</text>
          <text x="389" y="208" fill="#6EE7B7" fontSize="9" fontWeight="600" textAnchor="middle">Assigns $Record.Id</text>
          <text x="389" y="222" fill="#CBD5E1" fontSize="8.5" textAnchor="middle">After Triggers Execute</text>

          <line x1="472" y1="190" x2="502" y2="190" stroke="#059669" strokeWidth="2" />
          <polygon points="502,185 510,190 502,195" fill="#059669" />

          {/* Step C: After Save */}
          <rect x="510" y="138" width="296" height="104" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="658" y="159" fill="#065F46" fontSize="10.5" fontWeight="700" textAnchor="middle">
            C. After-Save (Actions &amp; Related Records)
          </text>
          <text x="658" y="177" fill="#334155" fontSize="9" textAnchor="middle">Runs AFTER DB save ($Record.Id exists)</text>
          <text x="658" y="193" fill="#047857" fontSize="9" fontWeight="600" textAnchor="middle">Create/Update/Delete Child &amp; Parent Records</text>
          <text x="658" y="209" fill="#475569" fontSize="8.5" textAnchor="middle">Email Alerts · Subflows · Callouts · Chatter</text>
          <text x="658" y="226" fill="#065F46" fontSize="8.5" fontWeight="700" textAnchor="middle">+ Asynchronous Scheduled Paths (Wait X Days)</text>

          {/* Bottom Explorer Bar */}
          <rect x="16" y="270" width="808" height="32" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="420" y="290" fill="#92400E" fontSize="10" fontWeight="700" textAnchor="middle">
            Flow Trigger Explorer: Organizes all Before/After Flows per Object with deterministic Trigger Order (1 to 2,000)
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-flow-elements') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 13 · Bulkified Flow Execution Pattern (Loops, Collections &amp; Fault Paths)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Zero SOQL/DML Inside Loops · Collection Variables · Red Fault Path Error Handling
          </span>
        </div>

        <svg
          viewBox="0 0 840 310"
          className="w-full h-auto"
          role="img"
          aria-label="Bulkified Salesforce Flow Elements and Fault Path Diagram"
        >
          {/* Left Resources Box */}
          <rect x="16" y="14" width="214" height="238" rx="12" fill="#0B2241" />
          <text x="32" y="38" fill="#93C5FD" fontSize="11" fontWeight="700">FLOW TOOLBOX RESOURCES</text>

          <rect x="28" y="50" width="190" height="52" rx="7" fill="#1E3A8A" />
          <text x="40" y="69" fill="#FFFFFF" fontSize="10" fontWeight="700">Scalar Variables</text>
          <text x="40" y="84" fill="#DBEAFE" fontSize="8.5">Text, Number, Boolean, Record</text>
          <text x="40" y="96" fill="#93C5FD" fontSize="8">Input / Output flags for Subflows</text>

          <rect x="28" y="110" width="190" height="62" rx="7" fill="#0176D3" />
          <text x="40" y="129" fill="#FFFFFF" fontSize="10" fontWeight="700">Collection Variables</text>
          <text x="40" y="144" fill="#DBEAFE" fontSize="8.5">Allow multiple values (List)</text>
          <text x="40" y="157" fill="#DBEAFE" fontSize="8.5">e.g., colContactsToUpdate</text>
          <text x="40" y="168" fill="#FFFFFF" fontSize="8">Pair with Collection Filter/Sort</text>

          <rect x="28" y="180" width="190" height="56" rx="7" fill="#0F766E" />
          <text x="40" y="199" fill="#FFFFFF" fontSize="10" fontWeight="700">Formula Resources</text>
          <text x="40" y="214" fill="#CCFBF1" fontSize="8.5">Dynamic expressions on read</text>
          <text x="40" y="227" fill="#CCFBF1" fontSize="8.5">e.g., ADDMONTHS(TODAY(), 12)</text>

          {/* Main Flow Canvas */}
          {/* 1. Get Records */}
          <rect x="252" y="22" width="150" height="62" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="327" y="45" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">1. Get Records</text>
          <text x="327" y="61" fill="#334155" fontSize="8.5" textAnchor="middle">1 SOQL Query Before Loop</text>
          <text x="327" y="75" fill="#0176D3" fontSize="8.5" textAnchor="middle">→ Store in varContacts</text>

          <line x1="402" y1="53" x2="432" y2="53" stroke="#0176D3" strokeWidth="2" />
          <polygon points="432,48 440,53 432,58" fill="#0176D3" />

          {/* 2. Decision */}
          <rect x="440" y="22" width="166" height="62" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="523" y="45" fill="#92400E" fontSize="10.5" fontWeight="700" textAnchor="middle">2. Decision (Null Check)</text>
          <text x="523" y="61" fill="#78350F" fontSize="8.5" textAnchor="middle">varContacts Is Null = FALSE?</text>
          <text x="523" y="75" fill="#92400E" fontSize="8.5" textAnchor="middle">Skip safely if empty</text>

          <line x1="606" y1="53" x2="640" y2="53" stroke="#059669" strokeWidth="2" />
          <polygon points="640,48 648,53 640,58" fill="#059669" />

          {/* 3. Loop + Assignment */}
          <rect x="648" y="14" width="176" height="148" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="736" y="36" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">3. Loop Over Collection</text>
          <rect x="662" y="46" width="148" height="66" rx="8" fill="#FFFFFF" stroke="#7C3AED" />
          <text x="736" y="65" fill="#5B21B6" fontSize="9.5" fontWeight="700" textAnchor="middle">4. Assignment (In Loop)</text>
          <text x="736" y="81" fill="#334155" fontSize="8.5" textAnchor="middle">Set CurrentItem.Country</text>
          <text x="736" y="96" fill="#6D28D9" fontSize="8.5" fontWeight="700" textAnchor="middle">Add → colContactsToUpdate</text>
          <text x="736" y="132" fill="#DC2626" fontSize="8.5" fontWeight="700" textAnchor="middle">NO Get/Update/Create inside!</text>
          <text x="736" y="148" fill="#6D28D9" fontSize="8.5" textAnchor="middle">Repeat For Each → After Last</text>

          {/* Loop -> Update Records */}
          <line x1="736" y1="162" x2="736" y2="180" stroke="#059669" strokeWidth="2" />
          <line x1="736" y1="180" x2="554" y2="180" stroke="#059669" strokeWidth="2" />
          <polygon points="554,175 546,180 554,185" fill="#059669" />

          {/* 5. Update Records (Bulk DML) */}
          <rect x="252" y="142" width="294" height="110" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="399" y="165" fill="#065F46" fontSize="11" fontWeight="700" textAnchor="middle">
            5. Single Bulk DML After Loop
          </text>
          <text x="399" y="184" fill="#047857" fontSize="9.5" textAnchor="middle">
            Create / Update / Delete Records (colContactsToUpdate)
          </text>
          <text x="399" y="202" fill="#334155" fontSize="9" textAnchor="middle">
            Consumes ONLY 1 DML statement for 200 records!
          </text>
          <text x="399" y="220" fill="#065F46" fontSize="9" fontWeight="600" textAnchor="middle">
            Test safely using Debug + Rollback Mode + Flow Tests
          </text>

          {/* 6. Red Fault Path */}
          <line x1="546" y1="226" x2="640" y2="226" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="5,4" />
          <polygon points="640,221 648,226 640,231" fill="#EF4444" />
          <rect x="648" y="192" width="176" height="60" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="736" y="213" fill="#991B1B" fontSize="10" fontWeight="700" textAnchor="middle">
            6. Fault Path (Red Line)
          </text>
          <text x="736" y="229" fill="#B91C1C" fontSize="8.5" textAnchor="middle">
            Log $Flow.FaultMessage
          </text>
          <text x="736" y="242" fill="#475569" fontSize="8" textAnchor="middle">
            Alert Admin / Friendly Screen
          </text>

          {/* Bottom Flow Limits Bar */}
          <rect x="16" y="266" width="808" height="32" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="420" y="286" fill="#334155" fontSize="10" fontWeight="600" textAnchor="middle">
            Flow Governor Limits: 100 SOQL · 150 DML · 50k SOQL Rows · 10s CPU · 2,000 Executed Elements / Interview
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-approval') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 14 · Approval Process Lifecycle, Hierarchy &amp; Action Gates
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Entry Criteria → Initial Lock → Multi-Step Approvers → Final Approval / Rejection / Recall
          </span>
        </div>

        <svg
          viewBox="0 0 840 315"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Approval Process State Machine Diagram"
        >
          {/* 1. Entry Criteria */}
          <rect x="14" y="54" width="150" height="114" rx="10" fill="#0B2241" />
          <text x="89" y="78" fill="#93C5FD" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. Entry Criteria
          </text>
          <text x="89" y="96" fill="#FFFFFF" fontSize="9" textAnchor="middle">
            Discount__c &gt; 15%
          </text>
          <text x="89" y="114" fill="#CBD5E1" fontSize="8.5" textAnchor="middle">
            Submitted by User
          </text>
          <text x="89" y="128" fill="#CBD5E1" fontSize="8.5" textAnchor="middle">
            or Flow Core Action
          </text>
          <text x="89" y="150" fill="#6EE7B7" fontSize="8.5" fontWeight="600" textAnchor="middle">
            First Matching Wins
          </text>

          <line x1="164" y1="111" x2="188" y2="111" stroke="#0176D3" strokeWidth="2" />
          <polygon points="188,106 196,111 188,116" fill="#0176D3" />

          {/* 2. Initial Submission Actions */}
          <rect x="196" y="42" width="160" height="138" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="276" y="64" fill="#92400E" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. Initial Submission
          </text>
          <rect x="208" y="74" width="136" height="24" rx="5" fill="#FFFFFF" stroke="#F59E0B" />
          <text x="276" y="90" fill="#B45309" fontSize="9" fontWeight="700" textAnchor="middle">
            Lock Record (Read-Only)
          </text>
          <text x="276" y="116" fill="#78350F" fontSize="9" textAnchor="middle">
            Status = &quot;Pending&quot;
          </text>
          <text x="276" y="132" fill="#78350F" fontSize="9" textAnchor="middle">
            Email Alert Receipt
          </text>
          <text x="276" y="150" fill="#475569" fontSize="8.5" textAnchor="middle">
            (Audit Trail Started)
          </text>

          <line x1="356" y1="111" x2="380" y2="111" stroke="#0176D3" strokeWidth="2" />
          <polygon points="380,106 388,111 380,116" fill="#0176D3" />

          {/* 3. Sequential Approval Steps & Hierarchy */}
          <rect x="388" y="18" width="214" height="188" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="495" y="40" fill="#1E3A8A" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. Sequential Approval Steps
          </text>

          <rect x="402" y="50" width="186" height="58" rx="7" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="495" y="67" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Step 1: Sales Manager (Hierarchy)
          </text>
          <text x="495" y="82" fill="#475569" fontSize="8.5" textAnchor="middle">
            User.Manager OR Queue / Delegated
          </text>
          <text x="495" y="96" fill="#0176D3" fontSize="8.5" fontWeight="600" textAnchor="middle">
            Step Actions on Approve / Reject
          </text>

          <line x1="495" y1="108" x2="495" y2="124" stroke="#0176D3" strokeWidth="1.5" />
          <polygon points="491,124 495,130 499,124" fill="#0176D3" />

          <rect x="402" y="130" width="186" height="64" rx="7" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="495" y="148" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Step 2: VP Finance (If &gt; 30%)
          </text>
          <text x="495" y="163" fill="#475569" fontSize="8.5" textAnchor="middle">
            First Response vs Unanimous
          </text>
          <text x="495" y="178" fill="#059669" fontSize="8.5" fontWeight="700" textAnchor="middle">
            Else (≤30%): Auto-Approve Record
          </text>

          {/* Branch 4A: Final Approval */}
          <line x1="602" y1="54" x2="634" y2="42" stroke="#059669" strokeWidth="2" />
          <polygon points="632,37 642,39 635,47" fill="#059669" />
          <rect x="642" y="14" width="184" height="64" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="734" y="34" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">
            4A. Final Approval Actions
          </text>
          <text x="734" y="50" fill="#047857" fontSize="8.5" textAnchor="middle">
            Status = Approved · Notify Owner
          </text>
          <text x="734" y="64" fill="#334155" fontSize="8.5" textAnchor="middle">
            Keep Locked (Prevent Tampering)
          </text>

          {/* Branch 4B: Final Rejection */}
          <line x1="602" y1="112" x2="634" y2="112" stroke="#EF4444" strokeWidth="2" />
          <polygon points="634,107 642,112 634,117" fill="#EF4444" />
          <rect x="642" y="84" width="184" height="60" rx="9" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="734" y="104" fill="#991B1B" fontSize="10" fontWeight="700" textAnchor="middle">
            4B. Final Rejection Actions
          </text>
          <text x="734" y="120" fill="#B91C1C" fontSize="8.5" textAnchor="middle">
            Unlock Record · Status = Rejected
          </text>
          <text x="734" y="134" fill="#475569" fontSize="8.5" textAnchor="middle">
            Rep Revises &amp; Resubmits
          </text>

          {/* Branch 4C: Recall */}
          <line x1="602" y1="168" x2="634" y2="180" stroke="#64748B" strokeWidth="2" strokeDasharray="4,3" />
          <polygon points="635,175 642,183 632,185" fill="#64748B" />
          <rect x="642" y="152" width="184" height="60" rx="9" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <text x="734" y="172" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">
            4C. Recall Actions
          </text>
          <text x="734" y="188" fill="#475569" fontSize="8.5" textAnchor="middle">
            Submitter Pulls Back Request
          </text>
          <text x="734" y="202" fill="#475569" fontSize="8.5" textAnchor="middle">
            Unlock Record · Status = Recalled
          </text>

          {/* Bottom Rule Bar */}
          <rect x="14" y="226" width="812" height="74" rx="10" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="30" y="248" fill="#0B2241" fontSize="10.5" fontWeight="700">
            Approver Routing &amp; Automation Tips:
          </text>
          <text x="30" y="266" fill="#334155" fontSize="9.5">
            • Hierarchy Options: Standard User.Manager field or Custom User Hierarchy Lookup (e.g., VP_Finance_Approver__c)
          </text>
          <text x="30" y="283" fill="#334155" fontSize="9.5">
            • Auto-Submit via Flow: Invoke Core Action &quot;Submit for Approval&quot; inside an After-Save Flow so reps never skip reviews
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-reports-dashboards') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 15 · The 4 Salesforce Report Formats, Filters &amp; Folder Access Security
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Report Types → 4 Formats → Filters &amp; Formulas → Folder Access + OWD Security
          </span>
        </div>

        <svg
          viewBox="0 0 840 315"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Reports Formats and Security Architecture Diagram"
        >
          {/* Top Bar: Report Types & Filters */}
          <rect x="16" y="12" width="808" height="58" rx="10" fill="#0B2241" />
          <text x="34" y="34" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            REPORT FOUNDATION: REPORT TYPES (Standard vs Custom 4-Level WITH / WITHOUT) + FILTERS &amp; FILTER LOGIC
          </text>
          <text x="34" y="54" fill="#E2E8F0" fontSize="9.5">
            Standard Filters (Show Me, Date Range) · Field Filter Logic: (1 AND 2) OR 3 · Cross Filter: Accounts WITHOUT Open Cases
          </text>

          {/* 4 Report Format Cards */}
          {/* 1. Tabular */}
          <rect x="16" y="84" width="192" height="148" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="16" y="84" width="192" height="32" rx="10" fill="#1E293B" />
          <text x="112" y="104" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. Tabular Report
          </text>
          <text x="28" y="132" fill="#334155" fontSize="9">Flat rows · No grouping</text>
          <rect x="28" y="142" width="168" height="44" rx="5" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="36" y="158" fill="#475569" fontSize="8.5">Acme Corp | $120k | Q4</text>
          <text x="36" y="173" fill="#475569" fontSize="8.5">Globex Inc | $95k | Q4</text>
          <text x="28" y="204" fill="#0176D3" fontSize="8.5" fontWeight="600">Best for: CSV Exports &amp;</text>
          <text x="28" y="218" fill="#0176D3" fontSize="8.5" fontWeight="600">Top-N (needs Row Limit)</text>

          {/* 2. Summary */}
          <rect x="221" y="84" width="192" height="148" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="221" y="84" width="192" height="32" rx="10" fill="#0176D3" />
          <text x="317" y="104" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. Summary Report
          </text>
          <text x="233" y="132" fill="#1E3A8A" fontSize="9">Up to 3 Row Groupings + Totals</text>
          <rect x="233" y="142" width="168" height="44" rx="5" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="241" y="157" fill="#0B2241" fontSize="8.5" fontWeight="700">Stage: Proposal ($215k)</text>
          <text x="241" y="172" fill="#475569" fontSize="8.5">  • Bucket Tiers &amp; % Total</text>
          <text x="233" y="204" fill="#1E40AF" fontSize="8.5" fontWeight="600">Unlocks: Report Charts,</text>
          <text x="233" y="218" fill="#1E40AF" fontSize="8.5" fontWeight="600">Summary Formulas &amp; Buckets</text>

          {/* 3. Matrix */}
          <rect x="426" y="84" width="192" height="148" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="426" y="84" width="192" height="32" rx="10" fill="#059669" />
          <text x="522" y="104" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. Matrix Report
          </text>
          <text x="438" y="132" fill="#065F46" fontSize="9">2D Grid: Rows × Columns</text>
          <rect x="438" y="142" width="168" height="44" rx="5" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="446" y="157" fill="#065F46" fontSize="8.5" fontWeight="700">Owner \ Qtr | Q1 | Q2</text>
          <text x="446" y="172" fill="#475569" fontSize="8.5">Alex        | $80k | $140k</text>
          <text x="438" y="204" fill="#047857" fontSize="8.5" fontWeight="600">Best for: Cross-Tab</text>
          <text x="438" y="218" fill="#047857" fontSize="8.5" fontWeight="600">Heatmaps &amp; Monthly Grids</text>

          {/* 4. Joined */}
          <rect x="631" y="84" width="193" height="148" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="631" y="84" width="193" height="32" rx="10" fill="#5B21B6" />
          <text x="727" y="104" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            4. Joined Report
          </text>
          <text x="643" y="132" fill="#5B21B6" fontSize="9">Up to 5 Multi-Object Blocks</text>
          <rect x="643" y="142" width="169" height="44" rx="5" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="651" y="157" fill="#5B21B6" fontSize="8.5" fontWeight="700">Common Field: Account</text>
          <text x="651" y="172" fill="#475569" fontSize="8.5">Block 1: Opps | Block 2: Cases</text>
          <text x="643" y="204" fill="#6D28D9" fontSize="8.5" fontWeight="600">Best for: 360° Side-by-Side</text>
          <text x="643" y="218" fill="#6D28D9" fontSize="8.5" fontWeight="600">Cross-Object Account Views</text>

          {/* Bottom Governance & Folder Access Bar */}
          <rect x="16" y="246" width="808" height="56" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="34" y="268" fill="#92400E" fontSize="10.5" fontWeight="700">
            REPORT FOLDERS &amp; TWO-GATE SECURITY MODEL
          </text>
          <text x="34" y="287" fill="#78350F" fontSize="9.5">
            Gate 1 · Folder Access (Viewer / Editor / Manager) controls opening the Report  +  Gate 2 · Record Security (OWD / Role / FLS) filters visible rows!
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-dashboards') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 16 · Dashboard Components &amp; Running User vs Dynamic Dashboard Security
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            12-Column Grid · Up to 20 Widgets &amp; 3 Filters · Static Running User vs Dynamic Viewer
          </span>
        </div>

        <svg
          viewBox="0 0 840 315"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Dashboard Components and Security Model Diagram"
        >
          {/* Top Global Filter Bar */}
          <rect x="16" y="12" width="808" height="38" rx="9" fill="#0B2241" />
          <text x="34" y="35" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            GLOBAL DASHBOARD FILTERS (Max 3):
          </text>
          <rect x="275" y="19" width="150" height="24" rx="5" fill="#1E3A8A" />
          <text x="350" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="600" textAnchor="middle">Region: All / EMEA ▾</text>
          <rect x="435" y="19" width="175" height="24" rx="5" fill="#1E3A8A" />
          <text x="522" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="600" textAnchor="middle">Close Date: Current FQ ▾</text>
          <rect x="620" y="19" width="186" height="24" rx="5" fill="#0176D3" />
          <text x="713" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="600" textAnchor="middle">Segment: Enterprise ▾</text>

          {/* 4 Visual Component Cards */}
          {/* Metric */}
          <rect x="16" y="62" width="192" height="104" rx="10" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="30" y="82" fill="#0176D3" fontSize="10" fontWeight="700">1. Metric KPI Tile</text>
          <text x="112" y="122" fill="#0B2241" fontSize="22" fontWeight="800" textAnchor="middle">$2.45M</text>
          <text x="112" y="142" fill="#059669" fontSize="9.5" fontWeight="600" textAnchor="middle">Open Pipeline (Green Threshold)</text>
          <text x="112" y="156" fill="#64748B" fontSize="8" textAnchor="middle">Source: Summary Grand Total</text>

          {/* Gauge */}
          <rect x="221" y="62" width="192" height="104" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="235" y="82" fill="#065F46" fontSize="10" fontWeight="700">2. Target Gauge</text>
          <path d="M 272 132 A 45 45 0 0 1 362 132" fill="none" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round" />
          <path d="M 272 132 A 45 45 0 0 1 345 96" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
          <text x="317" y="132" fill="#0B2241" fontSize="12" fontWeight="700" textAnchor="middle">78%</text>
          <text x="317" y="153" fill="#475569" fontSize="8.5" textAnchor="middle">Min $0 · Breaks $500k/$800k · Max $1M</text>

          {/* Chart */}
          <rect x="426" y="62" width="192" height="104" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="440" y="82" fill="#5B21B6" fontSize="10" fontWeight="700">3. Charts (Bar / Funnel)</text>
          <rect x="454" y="100" width="22" height="44" rx="3" fill="#0176D3" />
          <rect x="486" y="112" width="22" height="32" rx="3" fill="#3B82F6" />
          <rect x="518" y="94" width="22" height="50" rx="3" fill="#7C3AED" />
          <rect x="550" y="122" width="22" height="22" rx="3" fill="#10B981" />
          <text x="522" y="157" fill="#475569" fontSize="8.5" textAnchor="middle">Powered by Summary / Matrix Reports</text>

          {/* Table */}
          <rect x="631" y="62" width="193" height="104" rx="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="645" y="82" fill="#92400E" fontSize="10" fontWeight="700">4. Lightning Table</text>
          <rect x="645" y="92" width="165" height="20" rx="4" fill="#FEF3C7" />
          <text x="653" y="106" fill="#78350F" fontSize="8.5" fontWeight="700">Account | Owner | Amount</text>
          <text x="653" y="124" fill="#334155" fontSize="8.5">Acme Bio | Priya | $320k</text>
          <text x="653" y="140" fill="#334155" fontSize="8.5">Apex Fin | Alex  | $210k</text>
          <text x="653" y="156" fill="#64748B" fontSize="8">Top-N + Conditional Highlights</text>

          {/* Bottom Security Comparison */}
          <rect x="16" y="182" width="397" height="118" rx="12" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="34" y="206" fill="#991B1B" fontSize="11" fontWeight="700">
            STATIC DASHBOARD · RUNNING USER SECURITY
          </text>
          <text x="34" y="226" fill="#7F1D1D" fontSize="9.5">
            &quot;View Dashboard As: Me / Specific VP&quot;
          </text>
          <text x="34" y="244" fill="#475569" fontSize="9">
            • Executes source reports ONCE under Running User’s OWD
          </text>
          <text x="34" y="260" fill="#B91C1C" fontSize="9" fontWeight="600">
            • Risk: Viewers see totals from private rows they don’t own!
          </text>
          <text x="34" y="278" fill="#475569" fontSize="9">
            • Supports scheduled automated email Subscriptions
          </text>

          <rect x="427" y="182" width="397" height="118" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="445" y="206" fill="#065F46" fontSize="11" fontWeight="700">
            DYNAMIC DASHBOARD · LOGGED-IN VIEWER
          </text>
          <text x="445" y="226" fill="#047857" fontSize="9.5">
            &quot;View Dashboard As: The dashboard viewer&quot;
          </text>
          <text x="445" y="244" fill="#334155" fontSize="9">
            • Runs live using EACH viewer’s own OWD, Role &amp; Sharing Rules
          </text>
          <text x="445" y="260" fill="#065F46" fontSize="9" fontWeight="600">
            • Ideal for rep Home Pages (My Deals, My Open Cases)
          </text>
          <text x="445" y="278" fill="#334155" fontSize="9">
            • Caps: 5 Enterprise / 10 Unlimited · No email Subscriptions
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-sales-cloud') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 17 · End-to-End Sales Cloud Revenue Pipeline (Lead → Conversion → Quote → Closed Won)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Campaign Attribution · 3-Way Lead Split · Sales Process Stages
          </span>
        </div>

        <svg
          viewBox="0 0 840 340"
          className="w-full h-auto"
          role="img"
          aria-label="Sales Cloud Complete Lead to Closed Won Process Diagram"
        >
          {/* Row 1: Top-of-Funnel Lead -> Lead Conversion -> 3 Objects */}
          <rect x="16" y="14" width="150" height="84" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="91" y="34" fill="#0176D3" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. CAMPAIGN + LEAD
          </text>
          <text x="91" y="51" fill="#0B2241" fontSize="9.5" fontWeight="600" textAnchor="middle">
            Web-to-Lead / Trade Show
          </text>
          <text x="91" y="66" fill="#475569" fontSize="8.5" textAnchor="middle">
            Status: Open → Working
          </text>
          <text x="91" y="81" fill="#047857" fontSize="8.5" fontWeight="600" textAnchor="middle">
            Lead Assignment Rule routes
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="166" y1="56" x2="198" y2="56" stroke="#64748B" strokeWidth="2" />
          <polygon points="196,51 206,56 196,61" fill="#64748B" />

          <rect x="208" y="14" width="166" height="84" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
          <text x="291" y="34" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. LEAD CONVERSION
          </text>
          <text x="291" y="51" fill="#0B2241" fontSize="9.5" fontWeight="600" textAnchor="middle">
            IsConverted = TRUE (Read-Only)
          </text>
          <text x="291" y="66" fill="#475569" fontSize="8.5" textAnchor="middle">
            Maps custom Lead fields via
          </text>
          <text x="291" y="81" fill="#6D28D9" fontSize="8.5" fontWeight="600" textAnchor="middle">
            Map Lead Fields matrix
          </text>

          {/* Split arrows into 3 objects */}
          <line x1="374" y1="56" x2="404" y2="56" stroke="#7C3AED" strokeWidth="2" />
          <line x1="404" y1="26" x2="404" y2="96" stroke="#7C3AED" strokeWidth="2" />
          <line x1="404" y1="26" x2="426" y2="26" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="424,22 432,26 424,30" fill="#7C3AED" />
          <line x1="404" y1="60" x2="426" y2="60" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="424,56 432,60 424,64" fill="#7C3AED" />
          <line x1="404" y1="96" x2="426" y2="96" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="424,92 432,96 424,100" fill="#7C3AED" />

          {/* 3 Converted Objects */}
          <rect x="434" y="10" width="178" height="32" rx="7" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="523" y="30" fill="#0B2241" fontSize="10" fontWeight="700" textAnchor="middle">
            3A. Account (Company B2B)
          </text>

          <rect x="434" y="45" width="178" height="32" rx="7" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="523" y="65" fill="#0B2241" fontSize="10" fontWeight="700" textAnchor="middle">
            3B. Contact (Individual Buyer)
          </text>

          <rect x="434" y="80" width="178" height="34" rx="7" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
          <text x="523" y="101" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">
            3C. Opportunity (Optional Deal)
          </text>

          {/* Campaign Influence Badge */}
          <rect x="632" y="14" width="192" height="100" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="728" y="35" fill="#92400E" fontSize="10" fontWeight="700" textAnchor="middle">
            CAMPAIGN ATTRIBUTION
          </text>
          <text x="728" y="53" fill="#78350F" fontSize="8.8" textAnchor="middle">
            Lead → CampaignMember
          </text>
          <text x="728" y="69" fill="#78350F" fontSize="8.8" textAnchor="middle">
            Converts → Contact Role
          </text>
          <text x="728" y="86" fill="#B45309" fontSize="8.5" fontWeight="700" textAnchor="middle">
            Primary Campaign Source
          </text>
          <text x="728" y="101" fill="#78350F" fontSize="8.2" textAnchor="middle">
            tracks ROI on Opportunity
          </text>

          {/* Connector down from Opportunity to Row 2 */}
          <line x1="523" y1="114" x2="523" y2="132" stroke="#059669" strokeWidth="2" />
          <line x1="95" y1="132" x2="523" y2="132" stroke="#059669" strokeWidth="2" />
          <line x1="95" y1="132" x2="95" y2="148" stroke="#059669" strokeWidth="2" />
          <polygon points="90,146 95,154 100,146" fill="#059669" />

          {/* Row 2: Opportunity Pipeline -> Products & Price Book -> Quote -> Closed Won/Lost */}
          <rect x="16" y="156" width="186" height="96" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="109" y="177" fill="#065F46" fontSize="10.5" fontWeight="700" textAnchor="middle">
            4. OPPORTUNITY STAGES
          </text>
          <text x="109" y="195" fill="#0B2241" fontSize="9" fontWeight="600" textAnchor="middle">
            Prospecting (10%) → Discovery
          </text>
          <text x="109" y="210" fill="#475569" fontSize="8.8" textAnchor="middle">
            → Proposal (60%) → Negotiation
          </text>
          <text x="109" y="226" fill="#047857" fontSize="8.5" fontWeight="600" textAnchor="middle">
            Sales Process maps Stage
          </text>
          <text x="109" y="240" fill="#047857" fontSize="8.5" textAnchor="middle">
            to Probability &amp; Forecast
          </text>

          <line x1="202" y1="204" x2="226" y2="204" stroke="#64748B" strokeWidth="2" />
          <polygon points="224,199 234,204 224,209" fill="#64748B" />

          <rect x="236" y="156" width="188" height="96" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="330" y="177" fill="#0176D3" fontSize="10.5" fontWeight="700" textAnchor="middle">
            5. PRICE BOOK + PRODUCTS
          </text>
          <text x="330" y="195" fill="#0B2241" fontSize="9" fontWeight="600" textAnchor="middle">
            Choose 1 Price Book per Deal
          </text>
          <text x="330" y="210" fill="#475569" fontSize="8.8" textAnchor="middle">
            Add Product2 Line Items
          </text>
          <text x="330" y="226" fill="#1E40AF" fontSize="8.5" fontWeight="600" textAnchor="middle">
            Line Items auto-roll up to
          </text>
          <text x="330" y="240" fill="#1E40AF" fontSize="8.5" fontWeight="600" textAnchor="middle">
            lock Opportunity Amount
          </text>

          <line x1="424" y1="204" x2="448" y2="204" stroke="#64748B" strokeWidth="2" />
          <polygon points="446,199 456,204 446,209" fill="#64748B" />

          <rect x="458" y="156" width="168" height="96" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="542" y="177" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">
            6. QUOTE &amp; SYNC
          </text>
          <text x="542" y="195" fill="#0B2241" fontSize="9" fontWeight="600" textAnchor="middle">
            Create V1 / V2 Proposals
          </text>
          <text x="542" y="210" fill="#475569" fontSize="8.8" textAnchor="middle">
            Generate Branded PDF
          </text>
          <text x="542" y="226" fill="#6D28D9" fontSize="8.5" fontWeight="600" textAnchor="middle">
            Click &quot;Start Sync&quot; to sync
          </text>
          <text x="542" y="240" fill="#6D28D9" fontSize="8.5" textAnchor="middle">
            winning Quote line items
          </text>

          {/* Split to Closed Won / Closed Lost */}
          <line x1="626" y1="204" x2="646" y2="204" stroke="#64748B" strokeWidth="2" />
          <line x1="646" y1="176" x2="646" y2="232" stroke="#64748B" strokeWidth="2" />
          <line x1="646" y1="176" x2="664" y2="176" stroke="#059669" strokeWidth="2" />
          <polygon points="662,172 670,176 662,180" fill="#059669" />
          <line x1="646" y1="232" x2="664" y2="232" stroke="#EF4444" strokeWidth="2" />
          <polygon points="662,228 670,232 662,236" fill="#EF4444" />

          <rect x="672" y="152" width="152" height="46" rx="8" fill="#065F46" />
          <text x="748" y="172" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            7A. CLOSED WON
          </text>
          <text x="748" y="188" fill="#A7F3D0" fontSize="8.5" textAnchor="middle">
            100% · Revenue Booked
          </text>

          <rect x="672" y="208" width="152" height="46" rx="8" fill="#991B1B" />
          <text x="748" y="228" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            7B. CLOSED LOST
          </text>
          <text x="748" y="244" fill="#FECACA" fontSize="8.5" textAnchor="middle">
            0% · Loss Reason Logged
          </text>

          {/* Bottom Summary Bar */}
          <rect x="16" y="270" width="808" height="54" rx="10" fill="#0B2241" />
          <text x="34" y="292" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            KEY RULE · ACCOUNT CONTACT ROLES &amp; STAGE HISTORY
          </text>
          <text x="34" y="310" fill="#F8FAFC" fontSize="9.2">
            One Account holds multiple Contacts &amp; Opportunities · Contact Roles link decision makers (Economic Buyer, Champion) to every Opportunity for ROI &amp; Forecasting.
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-sales-pricing') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 18 · Products, Standard vs Custom Price Books &amp; Quote Sync Architecture
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Standard Price Prerequisite · PricebookEntry Junction · Bi-Directional Quote Sync
          </span>
        </div>

        <svg
          viewBox="0 0 840 325"
          className="w-full h-auto"
          role="img"
          aria-label="Products, Price Books, and Quote Syncing Diagram"
        >
          {/* Left: Product2 Catalog */}
          <rect x="16" y="16" width="190" height="196" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="16" width="190" height="32" rx="10" fill="#0176D3" />
          <text x="111" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. PRODUCT CATALOG
          </text>
          <text x="30" y="66" fill="#0B2241" fontSize="9.5" fontWeight="700">Object: Product2</text>
          <rect x="28" y="78" width="166" height="44" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="36" y="96" fill="#0B2241" fontSize="9" fontWeight="600">Enterprise CRM License</text>
          <text x="36" y="112" fill="#475569" fontSize="8.2">Code: ENT-001 · Active: Yes</text>

          <rect x="28" y="130" width="166" height="44" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="36" y="148" fill="#0B2241" fontSize="9" fontWeight="600">24/7 Premier Support</text>
          <text x="36" y="164" fill="#475569" fontSize="8.2">Code: SUP-247 · Active: Yes</text>

          <text x="30" y="198" fill="#1E40AF" fontSize="8.5" fontWeight="600">
            No price stored on Product2!
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="206" y1="114" x2="234" y2="114" stroke="#64748B" strokeWidth="2" />
          <polygon points="232,109 242,114 232,119" fill="#64748B" />

          {/* Center-Left: Standard Price Book (Mandatory) */}
          <rect x="244" y="16" width="212" height="196" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="244" y="16" width="212" height="32" rx="10" fill="#D97706" />
          <text x="350" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. STANDARD PRICE BOOK
          </text>
          <text x="258" y="66" fill="#92400E" fontSize="9.2" fontWeight="700">
            MANDATORY PREREQUISITE
          </text>
          <rect x="256" y="78" width="188" height="58" rx="6" fill="#FFFFFF" stroke="#FCD34D" />
          <text x="264" y="96" fill="#0B2241" fontSize="9" fontWeight="600">PricebookEntry (List Price):</text>
          <text x="264" y="112" fill="#475569" fontSize="8.5">• ENT-001 (USD): $1,200 / yr</text>
          <text x="264" y="126" fill="#475569" fontSize="8.5">• SUP-247 (USD): $300 / yr</text>

          <rect x="256" y="144" width="188" height="56" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="264" y="162" fill="#92400E" fontSize="8.5" fontWeight="700">Admin Exam Rule:</text>
          <text x="264" y="177" fill="#78350F" fontSize="8.3">You CANNOT add a product to a</text>
          <text x="264" y="191" fill="#78350F" fontSize="8.3">Custom Book without a Standard Price!</text>

          {/* Arrow 2 -> 3 */}
          <line x1="456" y1="114" x2="484" y2="114" stroke="#64748B" strokeWidth="2" />
          <polygon points="482,109 492,114 482,119" fill="#64748B" />

          {/* Right: Custom Price Books -> Opportunity -> Quote Sync */}
          <rect x="494" y="16" width="330" height="92" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="510" y="37" fill="#065F46" fontSize="10.5" fontWeight="700">
            3. CUSTOM PRICE BOOKS (Segment / Currency)
          </text>
          <rect x="510" y="48" width="145" height="48" rx="6" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="520" y="66" fill="#065F46" fontSize="9" fontWeight="700">EMEA Partner Book</text>
          <text x="520" y="82" fill="#475569" fontSize="8.5">ENT-001: €950 (20% off)</text>

          <rect x="665" y="48" width="145" height="48" rx="6" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="675" y="66" fill="#065F46" fontSize="9" fontWeight="700">Non-Profit Book</text>
          <text x="675" y="82" fill="#475569" fontSize="8.5">ENT-001: $600 (50% off)</text>

          {/* Bi-directional Quote Sync Box */}
          <rect x="494" y="122" width="330" height="90" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="510" y="143" fill="#5B21B6" fontSize="10.5" fontWeight="700">
            4. OPPORTUNITY ⇄ SYNCED QUOTE
          </text>
          <rect x="510" y="154" width="132" height="46" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="576" y="173" fill="#0B2241" fontSize="9" fontWeight="700" textAnchor="middle">Opportunity</text>
          <text x="576" y="189" fill="#475569" fontSize="8.2" textAnchor="middle">Amount = Roll-Up</text>

          <text x="660" y="182" fill="#6D28D9" fontSize="15" fontWeight="800" textAnchor="middle">⇄</text>

          <rect x="678" y="154" width="132" height="46" rx="6" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="744" y="173" fill="#5B21B6" fontSize="9" fontWeight="700" textAnchor="middle">Quote (IsSyncing)</text>
          <text x="744" y="189" fill="#059669" fontSize="8.2" fontWeight="600" textAnchor="middle">Only 1 Active Sync!</text>

          {/* Bottom Forecasting & Order Bar */}
          <rect x="16" y="228" width="808" height="82" rx="10" fill="#0B2241" />
          <text x="34" y="252" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            DOWNSTREAM REVENUE &amp; COLLABORATIVE FORECASTING ROLL-UPS
          </text>
          <text x="34" y="272" fill="#F8FAFC" fontSize="9.2">
            • Quote Syncing: Editing lines on EITHER the Synced Quote or the Opportunity automatically updates the other (replaces unsynced Opportunity products).
          </text>
          <text x="34" y="291" fill="#A7F3D0" fontSize="9.2">
            • Forecast Categories: Pipeline (10–25%) → Best Case (50–70%) → Commit (75–90%) → Closed Won (100%) roll up to Sales Manager quotas.
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'adm-service-cloud') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 19 · Service Cloud Case Lifecycle, Routing, Escalation &amp; Omni-Channel Console
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Omnichannel Intake · Queue Routing · Business Hours SLA Escalation · Service Console
          </span>
        </div>

        <svg
          viewBox="0 0 840 345"
          className="w-full h-auto"
          role="img"
          aria-label="Service Cloud Case Lifecycle and Omni-Channel Routing Diagram"
        >
          {/* Step 1: Intake Channels */}
          <rect x="16" y="16" width="176" height="196" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="16" width="176" height="32" rx="10" fill="#0176D3" />
          <text x="104" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. CASE INTAKE
          </text>
          <rect x="28" y="60" width="152" height="44" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="104" y="79" fill="#0B2241" fontSize="9.2" fontWeight="700" textAnchor="middle">Email-to-Case</text>
          <text x="104" y="94" fill="#475569" fontSize="8.2" textAnchor="middle">On-Demand · Threading Token</text>

          <rect x="28" y="112" width="152" height="44" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="104" y="131" fill="#0B2241" fontSize="9.2" fontWeight="700" textAnchor="middle">Web-to-Case</text>
          <text x="104" y="146" fill="#475569" fontSize="8.2" textAnchor="middle">HTML Form · 5,000 cases/day</text>

          <rect x="28" y="164" width="152" height="36" rx="6" fill="#DBEAFE" />
          <text x="104" y="186" fill="#1E40AF" fontSize="8.5" fontWeight="700" textAnchor="middle">
            + Auto-Response Email Sent
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="192" y1="114" x2="220" y2="114" stroke="#64748B" strokeWidth="2" />
          <polygon points="218,109 228,114 218,119" fill="#64748B" />

          {/* Step 2: Assignment & Queues */}
          <rect x="230" y="16" width="196" height="196" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="230" y="16" width="196" height="32" rx="10" fill="#5B21B6" />
          <text x="328" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. ASSIGNMENT &amp; QUEUES
          </text>
          <text x="244" y="66" fill="#5B21B6" fontSize="9" fontWeight="700">
            1 Active Assignment Rule
          </text>
          <rect x="242" y="76" width="172" height="42" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="250" y="94" fill="#0B2241" fontSize="8.8" fontWeight="600">Rule 1: Priority = High</text>
          <text x="250" y="109" fill="#6D28D9" fontSize="8.3">→ Assign &quot;Tier 2 Queue&quot;</text>

          <rect x="242" y="126" width="172" height="42" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="250" y="144" fill="#0B2241" fontSize="8.8" fontWeight="600">Rule 2: Type = Billing</text>
          <text x="250" y="159" fill="#6D28D9" fontSize="8.3">→ Assign &quot;Billing Queue&quot;</text>

          <text x="244" y="188" fill="#475569" fontSize="8.3">
            First matching entry wins;
          </text>
          <text x="244" y="201" fill="#475569" fontSize="8.3">
            else Default Case Owner
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="426" y1="114" x2="454" y2="114" stroke="#64748B" strokeWidth="2" />
          <polygon points="452,109 462,114 452,119" fill="#64748B" />

          {/* Step 3: Omni-Channel + Service Console */}
          <rect x="464" y="16" width="360" height="196" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="464" y="16" width="360" height="32" rx="10" fill="#059669" />
          <text x="644" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. OMNI-CHANNEL PUSH → SERVICE CONSOLE
          </text>

          {/* Omni-Channel card */}
          <rect x="478" y="60" width="158" height="138" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="557" y="80" fill="#065F46" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Omni-Channel Router
          </text>
          <text x="488" y="99" fill="#334155" fontSize="8.5">• Routing Config: Weight 2</text>
          <text x="488" y="115" fill="#334155" fontSize="8.5">• Agent Capacity: Max 6</text>
          <text x="488" y="131" fill="#334155" fontSize="8.5">• Presence: &quot;Available&quot;</text>
          <text x="488" y="147" fill="#334155" fontSize="8.5">• Model: Least Active /</text>
          <text x="488" y="161" fill="#334155" fontSize="8.5">  Most Available</text>
          <rect x="488" y="171" width="138" height="20" rx="4" fill="#D1FAE5" />
          <text x="557" y="185" fill="#065F46" fontSize="8.3" fontWeight="700" textAnchor="middle">
            Pushes to Agent Widget!
          </text>

          {/* Service Console Workspace */}
          <rect x="648" y="60" width="162" height="138" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="729" y="80" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">
            3-Pane Service Console
          </text>
          <text x="658" y="99" fill="#334155" fontSize="8.5">• Left: Contact &amp; SLA Timer</text>
          <text x="658" y="115" fill="#334155" fontSize="8.5">• Center: Case Email Feed</text>
          <text x="658" y="131" fill="#334155" fontSize="8.5">• Right: Lightning Knowledge</text>
          <text x="658" y="147" fill="#047857" fontSize="8.5" fontWeight="600">• Utility Bar: Macros &amp; Omni</text>
          <rect x="658" y="168" width="142" height="22" rx="4" fill="#065F46" />
          <text x="729" y="183" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">
            Status: Closed (Resolved)
          </text>

          {/* Bottom Escalation & SLA Guardrail */}
          <rect x="16" y="228" width="808" height="100" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="34" y="252" fill="#991B1B" fontSize="10.5" fontWeight="700">
            SLA GUARDRAIL · CASE ESCALATION RULES &amp; ENTITLEMENTS
          </text>
          <text x="34" y="272" fill="#7F1D1D" fontSize="9.2">
            • Case Escalation Rule: Triggers when Age Over exceeds threshold (e.g., 4 Business Hours) while Status != Closed → Reassigns owner + notifies VP/Manager.
          </text>
          <text x="34" y="291" fill="#475569" fontSize="9.2">
            • Business Hours vs 24x7: Escalation clocks pause overnight/weekends when linked to Regional Business Hours &amp; Company Holidays.
          </text>
          <text x="34" y="310" fill="#475569" fontSize="9.2">
            • Knowledge &amp; Entitlements: Attach verified Knowledge articles directly in emails and track contract SLA Milestones (First Response / Resolution).
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-soql') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 20 · SOQL Query Execution Order &amp; Selective Filtering Architecture
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            FROM → WHERE (AND/OR, LIKE, IN, NULL) → ORDER BY → LIMIT · 100 Sync SOQL Cap
          </span>
        </div>

        <svg
          viewBox="0 0 840 340"
          className="w-full h-auto"
          role="img"
          aria-label="SOQL Query Clause Execution Order and Operators Diagram"
        >
          {/* Step 1: FROM */}
          <rect x="16" y="16" width="166" height="94" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="99" y="37" fill="#0176D3" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. FROM Object
          </text>
          <text x="99" y="56" fill="#0B2241" fontSize="9.5" fontWeight="600" textAnchor="middle">
            FROM Account
          </text>
          <text x="99" y="73" fill="#475569" fontSize="8.3" textAnchor="middle">
            Single SObject target
          </text>
          <text x="99" y="89" fill="#1E40AF" fontSize="8.3" fontWeight="600" textAnchor="middle">
            (No SELECT * allowed!)
          </text>

          <line x1="182" y1="63" x2="206" y2="63" stroke="#64748B" strokeWidth="2" />
          <polygon points="204,58 214,63 204,68" fill="#64748B" />

          {/* Step 2: WHERE */}
          <rect x="216" y="16" width="244" height="94" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.6" />
          <text x="338" y="37" fill="#5B21B6" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. WHERE Filter Predicates
          </text>
          <text x="338" y="55" fill="#0B2241" fontSize="8.8" fontWeight="600" textAnchor="middle">
            (Industry = &apos;Tech&apos; OR &apos;Finance&apos;) AND Rating IN :set
          </text>
          <text x="338" y="72" fill="#475569" fontSize="8.5" textAnchor="middle">
            LIKE &apos;Acme%&apos; · Phone != null · Date = TODAY
          </text>
          <text x="338" y="89" fill="#6D28D9" fontSize="8.3" fontWeight="600" textAnchor="middle">
            Uses Database Indexes for Selectivity
          </text>

          <line x1="460" y1="63" x2="484" y2="63" stroke="#64748B" strokeWidth="2" />
          <polygon points="482,58 492,63 482,68" fill="#64748B" />

          {/* Step 3: SELECT + ORDER BY */}
          <rect x="494" y="16" width="166" height="94" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="577" y="37" fill="#065F46" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. ORDER BY Sort
          </text>
          <text x="577" y="56" fill="#0B2241" fontSize="9" fontWeight="600" textAnchor="middle">
            AnnualRevenue DESC
          </text>
          <text x="577" y="73" fill="#047857" fontSize="8.5" fontWeight="600" textAnchor="middle">
            NULLS LAST (pushes blanks)
          </text>
          <text x="577" y="89" fill="#475569" fontSize="8.3" textAnchor="middle">
            Multi-column tie-breaker
          </text>

          <line x1="660" y1="63" x2="684" y2="63" stroke="#64748B" strokeWidth="2" />
          <polygon points="682,58 692,63 682,68" fill="#64748B" />

          {/* Step 4: LIMIT */}
          <rect x="694" y="16" width="130" height="94" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="759" y="37" fill="#92400E" fontSize="10.5" fontWeight="700" textAnchor="middle">
            4. LIMIT &amp; FLS
          </text>
          <text x="759" y="56" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">
            LIMIT 25
          </text>
          <text x="759" y="73" fill="#78350F" fontSize="8.3" textAnchor="middle">
            WITH USER_MODE
          </text>
          <text x="759" y="89" fill="#B45309" fontSize="8.2" fontWeight="600" textAnchor="middle">
            Max 50,000 rows/tx
          </text>

          {/* Operator Cheat Cards (Row 2) */}
          <rect x="16" y="128" width="194" height="122" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="30" y="149" fill="#5B21B6" fontSize="10" fontWeight="700">AND / OR Precedence</text>
          <text x="30" y="169" fill="#EF4444" fontSize="8.6" fontWeight="600">✗ A OR B AND C</text>
          <text x="30" y="184" fill="#475569" fontSize="8.2">Runs as A OR (B AND C)</text>
          <text x="30" y="206" fill="#059669" fontSize="8.6" fontWeight="700">✓ (A OR B) AND C</text>
          <text x="30" y="221" fill="#475569" fontSize="8.2">Always parenthesize OR!</text>
          <text x="30" y="238" fill="#64748B" fontSize="8">AND binds tighter than OR</text>

          <rect x="220" y="128" width="194" height="122" rx="10" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="234" y="149" fill="#0176D3" fontSize="10" fontWeight="700">LIKE Wildcards</text>
          <text x="234" y="169" fill="#059669" fontSize="8.6" fontWeight="700">✓ LIKE &apos;Acme%&apos; (Prefix)</text>
          <text x="234" y="184" fill="#475569" fontSize="8.2">Index-friendly (% = 0+ chars)</text>
          <text x="234" y="206" fill="#0B2241" fontSize="8.6" fontWeight="600">_ = Exactly 1 Character</text>
          <text x="234" y="221" fill="#EF4444" fontSize="8.2" fontWeight="600">⚠ Avoid leading &apos;%Acme&apos;</text>
          <text x="234" y="238" fill="#64748B" fontSize="8">Case-insensitive matching</text>

          <rect x="424" y="128" width="194" height="122" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="438" y="149" fill="#065F46" fontSize="10" fontWeight="700">IN &amp; Bind Variables</text>
          <text x="438" y="169" fill="#0B2241" fontSize="8.5" fontWeight="600">IN (&apos;Hot&apos;, &apos;Warm&apos;)</text>
          <text x="438" y="186" fill="#0B2241" fontSize="8.5" fontWeight="600">WHERE Id IN :acctIdSet</text>
          <text x="438" y="206" fill="#047857" fontSize="8.4" fontWeight="600">Semi-Join Subquery:</text>
          <text x="438" y="221" fill="#475569" fontSize="8">Id IN (SELECT AccountId</text>
          <text x="438" y="236" fill="#475569" fontSize="8">FROM Opportunity)</text>

          <rect x="628" y="128" width="196" height="122" rx="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="642" y="149" fill="#92400E" fontSize="10" fontWeight="700">NULL Handling in SOQL</text>
          <text x="642" y="169" fill="#059669" fontSize="8.6" fontWeight="700">✓ WHERE Phone = null</text>
          <text x="642" y="186" fill="#059669" fontSize="8.6" fontWeight="700">✓ WHERE Email != null</text>
          <text x="642" y="206" fill="#EF4444" fontSize="8.5" fontWeight="600">✗ WHERE Phone IS NULL</text>
          <text x="642" y="222" fill="#475569" fontSize="8">SQL syntax fails in SOQL!</text>
          <text x="642" y="238" fill="#B45309" fontSize="8">!= null is non-selective on LDV</text>

          {/* Bottom Guardrail Bar */}
          <rect x="16" y="266" width="808" height="58" rx="10" fill="#0B2241" />
          <text x="34" y="289" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            GOVERNOR GUARDRAILS · SYNC vs ASYNC LIMITS &amp; HEAP SAFETY
          </text>
          <text x="34" y="309" fill="#F8FAFC" fontSize="9.2">
            Sync: 100 SOQL / 50k rows  ·  Async: 200 SOQL  ·  Never query inside loops  ·  Stream large datasets via for (List&lt;Account&gt; batch : [SELECT ...])
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-soql-advanced') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 21 · SOQL Aggregate Pipeline (GROUP BY + HAVING) &amp; Relationship Traversal
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            WHERE → GROUP BY → HAVING · Child-to-Parent (.) vs Parent-to-Child Subquery
          </span>
        </div>

        <svg
          viewBox="0 0 840 345"
          className="w-full h-auto"
          role="img"
          aria-label="SOQL Aggregate Queries and Relationship Traversal Diagram"
        >
          {/* Top Half: Aggregate Pipeline */}
          <rect x="16" y="14" width="808" height="122" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="34" y="36" fill="#92400E" fontSize="10.5" fontWeight="700">
            PART 1 · AGGREGATE SOQL EXECUTION ORDER (Returns AggregateResult[])
          </text>

          <rect x="34" y="48" width="176" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="122" y="68" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">1. WHERE (Pre-Filter)</text>
          <text x="122" y="85" fill="#475569" fontSize="8.5" textAnchor="middle">IsWon = true</text>
          <text x="122" y="102" fill="#0176D3" fontSize="8" textAnchor="middle">Drops raw rows BEFORE group</text>

          <line x1="210" y1="84" x2="232" y2="84" stroke="#64748B" strokeWidth="2" />
          <polygon points="230,79 240,84 230,89" fill="#64748B" />

          <rect x="242" y="48" width="192" height="72" rx="8" fill="#FFFFFF" stroke="#0176D3" />
          <text x="338" y="68" fill="#0176D3" fontSize="9.5" fontWeight="700" textAnchor="middle">2. GROUP BY + Functions</text>
          <text x="338" y="85" fill="#0B2241" fontSize="8.5" textAnchor="middle">GROUP BY AccountId</text>
          <text x="338" y="102" fill="#475569" fontSize="8" textAnchor="middle">COUNT(Id), SUM(Amount), AVG()</text>

          <line x1="434" y1="84" x2="456" y2="84" stroke="#64748B" strokeWidth="2" />
          <polygon points="454,79 464,84 454,89" fill="#64748B" />

          <rect x="466" y="48" width="184" height="72" rx="8" fill="#FFFFFF" stroke="#7C3AED" />
          <text x="558" y="68" fill="#5B21B6" fontSize="9.5" fontWeight="700" textAnchor="middle">3. HAVING (Post-Filter)</text>
          <text x="558" y="85" fill="#0B2241" fontSize="8.5" textAnchor="middle">HAVING SUM(Amount) &gt; 100k</text>
          <text x="558" y="102" fill="#6D28D9" fontSize="8" textAnchor="middle">Filters aggregated buckets only!</text>

          <line x1="650" y1="84" x2="672" y2="84" stroke="#64748B" strokeWidth="2" />
          <polygon points="670,79 680,84 670,89" fill="#64748B" />

          <rect x="682" y="48" width="126" height="72" rx="8" fill="#065F46" />
          <text x="745" y="68" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">AggregateResult</text>
          <text x="745" y="86" fill="#A7F3D0" fontSize="8.5" textAnchor="middle">ar.get(&apos;totalAmt&apos;)</text>
          <text x="745" y="102" fill="#D1FAE5" fontSize="8" textAnchor="middle">or default expr0</text>

          {/* Bottom Half: Relationship Queries Split */}
          {/* Left: Child-to-Parent */}
          <rect x="16" y="152" width="396" height="178" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="34" y="176" fill="#0176D3" fontSize="10.5" fontWeight="700">
            CHILD-TO-PARENT (Dot Notation · Up to 5 Levels Up)
          </text>
          <rect x="34" y="190" width="150" height="58" rx="8" fill="#FFFFFF" stroke="#0176D3" />
          <text x="109" y="212" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">Contact (FROM)</text>
          <text x="109" y="230" fill="#475569" fontSize="8.3" textAnchor="middle">Standard: AccountId</text>

          <line x1="184" y1="219" x2="218" y2="219" stroke="#0176D3" strokeWidth="2" />
          <polygon points="216,214 226,219 216,224" fill="#0176D3" />

          <rect x="228" y="190" width="166" height="58" rx="8" fill="#DBEAFE" stroke="#1E40AF" />
          <text x="311" y="212" fill="#1E3A8A" fontSize="9.5" fontWeight="700" textAnchor="middle">Parent Fields (.)</text>
          <text x="311" y="229" fill="#1E40AF" fontSize="8.4" textAnchor="middle">Account.Name / Owner.Email</text>

          <rect x="34" y="260" width="360" height="54" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="46" y="280" fill="#0B2241" fontSize="8.8" fontWeight="700">
            Standard vs Custom Rule (Child → Parent):
          </text>
          <text x="46" y="298" fill="#334155" fontSize="8.5">
            Drop &apos;Id&apos; on Standard (Account.Name) · Swap __c → __r on Custom (Course__r.Title__c)
          </text>

          {/* Right: Parent-to-Child */}
          <rect x="428" y="152" width="396" height="178" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="446" y="176" fill="#065F46" fontSize="10.5" fontWeight="700">
            PARENT-TO-CHILD (Nested Subquery · Plural / __r)
          </text>
          <rect x="446" y="190" width="144" height="58" rx="8" fill="#FFFFFF" stroke="#059669" />
          <text x="518" y="212" fill="#0B2241" fontSize="9.5" fontWeight="700" textAnchor="middle">Account (FROM)</text>
          <text x="518" y="230" fill="#475569" fontSize="8.3" textAnchor="middle">Outer Parent Query</text>

          <line x1="590" y1="219" x2="624" y2="219" stroke="#059669" strokeWidth="2" />
          <polygon points="622,214 632,219 622,224" fill="#059669" />

          <rect x="634" y="190" width="172" height="58" rx="8" fill="#D1FAE5" stroke="#047857" />
          <text x="720" y="211" fill="#065F46" fontSize="9.2" fontWeight="700" textAnchor="middle">Inner (SELECT ...)</text>
          <text x="720" y="229" fill="#065F46" fontSize="8.3" textAnchor="middle">FROM Contacts / Enrollments__r</text>

          <rect x="446" y="260" width="360" height="54" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="458" y="280" fill="#065F46" fontSize="8.8" fontWeight="700">
            Apex Loop Safety (Parent → Child):
          </text>
          <text x="458" y="298" fill="#334155" fontSize="8.5">
            Iterate children with inner loop: for (Contact c : acc.Contacts) — avoids 200+ row error!
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-sosl') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 22 · SOSL Inverted Search Index (FIND / RETURNING) vs SOQL Comparison
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Multi-Object Full-Text Search · List&lt;List&lt;SObject&gt;&gt; · 20 Sync SOSL / 2,000 Rows
          </span>
        </div>

        <svg
          viewBox="0 0 840 345"
          className="w-full h-auto"
          role="img"
          aria-label="SOSL Full-Text Search Architecture and SOQL Comparison Diagram"
        >
          {/* Left: FIND -> Search Index -> Multi-Object RETURNING */}
          <rect x="16" y="14" width="194" height="176" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="16" y="14" width="194" height="32" rx="10" fill="#5B21B6" />
          <text x="113" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. FIND &amp; IN GROUP
          </text>
          <text x="30" y="66" fill="#0B2241" fontSize="9.2" fontWeight="700">
            {'FIND {Acme* OR "Cloud"}'}
          </text>
          <text x="30" y="84" fill="#5B21B6" fontSize="8.8" fontWeight="600">
            IN ALL FIELDS / NAME FIELDS
          </text>
          <text x="30" y="102" fill="#475569" fontSize="8.3">• * = 0+ chars (not leading!)</text>
          <text x="30" y="118" fill="#475569" fontSize="8.3">• ? = 1 single character</text>
          <text x="30" y="134" fill="#475569" fontSize="8.3">• Boolean: AND / OR / AND NOT</text>
          <text x="30" y="152" fill="#6D28D9" fontSize="8.2" fontWeight="600">
            Queries tokenized Search Index
          </text>
          <text x="30" y="168" fill="#6D28D9" fontSize="8.2">
            across entire org in ~150ms
          </text>

          {/* Fan-out arrows */}
          <line x1="210" y1="102" x2="240" y2="102" stroke="#7C3AED" strokeWidth="2" />
          <line x1="240" y1="42" x2="240" y2="162" stroke="#7C3AED" strokeWidth="2" />
          <line x1="240" y1="42" x2="262" y2="42" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="260,38 268,42 260,46" fill="#7C3AED" />
          <line x1="240" y1="102" x2="262" y2="102" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="260,98 268,102 260,106" fill="#7C3AED" />
          <line x1="240" y1="162" x2="262" y2="162" stroke="#7C3AED" strokeWidth="2" />
          <polygon points="260,158 268,162 260,166" fill="#7C3AED" />

          {/* Center: RETURNING Multi-Object */}
          <rect x="270" y="14" width="318" height="176" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="270" y="14" width="318" height="32" rx="10" fill="#0176D3" />
          <text x="429" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. RETURNING (Unrelated Objects at Once)
          </text>

          <rect x="284" y="54" width="290" height="36" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="294" y="76" fill="#0B2241" fontSize="8.8" fontWeight="600">
            Account(Id, Name WHERE Rating=&apos;Hot&apos; LIMIT 10)  → [0]
          </text>

          <rect x="284" y="96" width="290" height="36" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="294" y="118" fill="#0B2241" fontSize="8.8" fontWeight="600">
            Contact(Id, Email ORDER BY LastName LIMIT 10)  → [1]
          </text>

          <rect x="284" y="138" width="290" height="36" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="294" y="160" fill="#0B2241" fontSize="8.8" fontWeight="600">
            Case(Id, CaseNumber, Subject LIMIT 5)  → [2]
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="588" y1="102" x2="616" y2="102" stroke="#64748B" strokeWidth="2" />
          <polygon points="614,97 624,102 614,107" fill="#64748B" />

          {/* Right: Apex Return Type & Test Trap */}
          <rect x="626" y="14" width="198" height="176" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="626" y="14" width="198" height="32" rx="10" fill="#059669" />
          <text x="725" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. APEX RETURN &amp; TESTS
          </text>
          <text x="640" y="66" fill="#065F46" fontSize="9.2" fontWeight="700">
            List&lt;List&lt;SObject&gt;&gt;
          </text>
          <text x="640" y="84" fill="#334155" fontSize="8.4">results[0] → List&lt;Account&gt;</text>
          <text x="640" y="100" fill="#334155" fontSize="8.4">results[1] → List&lt;Contact&gt;</text>
          <text x="640" y="116" fill="#334155" fontSize="8.4">results[2] → List&lt;Case&gt;</text>

          <rect x="638" y="130" width="174" height="48" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="646" y="148" fill="#92400E" fontSize="8.3" fontWeight="700">Unit Test Requirement:</text>
          <text x="646" y="164" fill="#78350F" fontSize="8">Test.setFixedSearchResults(ids)</text>

          {/* Bottom Comparison Matrix: SOQL vs SOSL */}
          <rect x="16" y="206" width="398" height="124" rx="10" fill="#0B2241" />
          <text x="32" y="230" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            SOQL (Structured Database Query)
          </text>
          <text x="32" y="250" fill="#F8FAFC" fontSize="8.8">• Scope: 1 Object + Parent/Child Relationships</text>
          <text x="32" y="268" fill="#F8FAFC" fontSize="8.8">• Return Type: List&lt;SObject&gt; / AggregateResult[]</text>
          <text x="32" y="286" fill="#A7F3D0" fontSize="8.8">• Governor Limits: 100 Sync Queries · 50,000 Rows</text>
          <text x="32" y="304" fill="#FDE68A" fontSize="8.8">• Supports SUM/COUNT/GROUP BY, Picklists, Dates, DML targets</text>

          <rect x="426" y="206" width="398" height="124" rx="10" fill="#1E1B4B" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="442" y="230" fill="#DDD6FE" fontSize="10.5" fontWeight="700">
            SOSL (Full-Text Search Engine)
          </text>
          <text x="442" y="250" fill="#F8FAFC" fontSize="8.8">• Scope: Multiple Unrelated Objects in 1 Call</text>
          <text x="442" y="268" fill="#F8FAFC" fontSize="8.8">• Return Type: List&lt;List&lt;SObject&gt;&gt; (1 list per object)</text>
          <text x="442" y="286" fill="#A7F3D0" fontSize="8.8">• Governor Limits: 20 Sync Searches · 2,000 Total Rows</text>
          <text x="442" y="304" fill="#FCA5A5" fontSize="8.8">• No Aggregates/GROUP BY · Faster than LIKE &apos;%word%&apos; scans</text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-apex-intro') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 23 · Apex Basics Execution Model: Syntax, Variables, Operators &amp; Control Flow
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Strongly Typed · Case-Insensitive · Multi-Tenant Server Bytecode
          </span>
        </div>

        <svg
          viewBox="0 0 840 325"
          className="w-full h-auto"
          role="img"
          aria-label="Apex Basics Syntax Variables Operators and Loops Diagram"
        >
          {/* Card 1: Variables & Data Types */}
          <rect x="16" y="16" width="194" height="218" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="16" width="194" height="32" rx="10" fill="#0176D3" />
          <text x="113" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. VARIABLES &amp; TYPES
          </text>
          <text x="28" y="68" fill="#0B2241" fontSize="8.8" fontWeight="600">String tier = &apos;Gold&apos;;</text>
          <text x="28" y="86" fill="#0B2241" fontSize="8.8" fontWeight="600">Integer qty = 5;</text>
          <text x="28" y="104" fill="#059669" fontSize="8.8" fontWeight="700">Decimal price = 99.50;</text>
          <text x="28" y="122" fill="#0B2241" fontSize="8.8" fontWeight="600">Boolean active = true;</text>
          <text x="28" y="140" fill="#0B2241" fontSize="8.8" fontWeight="600">Id recId = &apos;001...&apos;;</text>
          <text x="28" y="158" fill="#0B2241" fontSize="8.8" fontWeight="600">Date d = Date.today();</text>
          <rect x="28" y="172" width="170" height="48" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="36" y="191" fill="#92400E" fontSize="8.3" fontWeight="700">Null Rule:</text>
          <text x="36" y="207" fill="#78350F" fontSize="8">Uninitialized vars = null!</text>

          {/* Card 2: Operators */}
          <rect x="220" y="16" width="194" height="218" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="220" y="16" width="194" height="32" rx="10" fill="#5B21B6" />
          <text x="317" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. APEX OPERATORS
          </text>
          <text x="232" y="68" fill="#0B2241" fontSize="8.6" fontWeight="600">Math: +  -  *  /  ++  --</text>
          <text x="232" y="86" fill="#0B2241" fontSize="8.6" fontWeight="600">Compare: ==  !=  &lt;  &gt;</text>
          <text x="232" y="104" fill="#0B2241" fontSize="8.6" fontWeight="600">Logic: &amp;&amp; (AND)  || (OR)  !</text>
          <text x="232" y="122" fill="#5B21B6" fontSize="8.6" fontWeight="700">Ternary: cond ? A : B</text>
          <text x="232" y="140" fill="#059669" fontSize="8.6" fontWeight="700">Safe Nav: acc?.Owner?.Name</text>
          <text x="232" y="158" fill="#059669" fontSize="8.6" fontWeight="700">Coalesce: val ?? &apos;Default&apos;</text>
          <rect x="232" y="172" width="170" height="48" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="240" y="191" fill="#5B21B6" fontSize="8.3" fontWeight="700">Case Note:</text>
          <text x="240" y="207" fill="#475569" fontSize="8">&apos;Apex&apos; == &apos;apex&apos; is TRUE</text>

          {/* Card 3: If/Else & Switch */}
          <rect x="424" y="16" width="194" height="218" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="424" y="16" width="194" height="32" rx="10" fill="#059669" />
          <text x="521" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. IF / ELSE &amp; SWITCH
          </text>
          <text x="436" y="68" fill="#065F46" fontSize="8.6" fontWeight="700">if (amt &gt;= 100000 &amp;&amp; vip)</text>
          <text x="436" y="84" fill="#334155" fontSize="8.4">{'  return \'Platinum\';'}</text>
          <text x="436" y="102" fill="#065F46" fontSize="8.6" fontWeight="700">else if (amt &gt;= 25000)</text>
          <text x="436" y="118" fill="#334155" fontSize="8.4">{'  return \'Gold\';'}</text>
          <text x="436" y="136" fill="#065F46" fontSize="8.6" fontWeight="700">else</text>
          <text x="436" y="152" fill="#334155" fontSize="8.4">{'  return \'Standard\';'}</text>
          <rect x="436" y="172" width="170" height="48" rx="6" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="444" y="191" fill="#065F46" fontSize="8.3" fontWeight="700">Modern Switch:</text>
          <text x="444" y="207" fill="#334155" fontSize="8">switch on Trigger.operationType</text>

          {/* Card 4: 4 Loop Types */}
          <rect x="628" y="16" width="196" height="218" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="628" y="16" width="196" height="32" rx="10" fill="#D97706" />
          <text x="726" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            4. LOOPS &amp; EXIT
          </text>
          <text x="640" y="68" fill="#92400E" fontSize="8.6" fontWeight="700">For-Each (Best for Lists):</text>
          <text x="640" y="84" fill="#334155" fontSize="8.3">for (Account a : accList)</text>
          <text x="640" y="104" fill="#92400E" fontSize="8.6" fontWeight="700">Index For Loop:</text>
          <text x="640" y="120" fill="#334155" fontSize="8.3">for (Integer i=0; i&lt;n; i++)</text>
          <text x="640" y="140" fill="#92400E" fontSize="8.6" fontWeight="700">While / Do-While:</text>
          <text x="640" y="156" fill="#334155" fontSize="8.3">while (cond) · continue / break</text>
          <rect x="640" y="172" width="172" height="48" rx="6" fill="#FEF2F2" stroke="#EF4444" />
          <text x="648" y="191" fill="#991B1B" fontSize="8.3" fontWeight="700">Golden Governor Rule:</text>
          <text x="648" y="207" fill="#B91C1C" fontSize="8">ZERO SOQL/DML inside Loops!</text>

          {/* Bottom Ecosystem Architecture Bar */}
          <rect x="16" y="250" width="808" height="60" rx="10" fill="#0B2241" />
          <text x="34" y="273" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            APEX PLATFORM EXECUTION BOUNDARIES
          </text>
          <text x="34" y="294" fill="#F8FAFC" fontSize="9.1">
            Compiled on Lightning Platform  ·  Runs in System Mode by default → Add &quot;with sharing&quot; + &quot;WITH USER_MODE&quot;  ·  75%+ Test Coverage for Prod Deploy
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-classes-objects') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 24 · Apex OOP: Class Blueprint, Constructors, Object Instances &amp; Static Methods
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Encapsulation · Overloaded Constructors · Static vs Instance Memory Scope
          </span>
        </div>

        <svg
          viewBox="0 0 840 325"
          className="w-full h-auto"
          role="img"
          aria-label="Apex Classes Objects Constructors and Static Methods Diagram"
        >
          {/* Left: Class Blueprint */}
          <rect x="16" y="16" width="278" height="224" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.6" />
          <rect x="16" y="16" width="278" height="32" rx="10" fill="#0176D3" />
          <text x="155" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            CLASS BLUEPRINT (CourseEnrollment)
          </text>
          <text x="30" y="66" fill="#1E3A8A" fontSize="9" fontWeight="700">1. Fields &amp; Properties:</text>
          <text x="30" y="82" fill="#334155" fontSize="8.4">public String studentName;</text>
          <text x="30" y="97" fill="#5B21B6" fontSize="8.4" fontWeight="600">public static Integer totalInTx = 0;</text>

          <text x="30" y="120" fill="#1E3A8A" fontSize="9" fontWeight="700">2. Constructors (Same Name, No Return):</text>
          <text x="30" y="136" fill="#334155" fontSize="8.3">public CourseEnrollment(String name, Decimal fee)</text>
          <text x="30" y="151" fill="#047857" fontSize="8.2">this(name, 499) chains constructors!</text>

          <text x="30" y="174" fill="#1E3A8A" fontSize="9" fontWeight="700">3. Instance vs Static Methods:</text>
          <text x="30" y="191" fill="#334155" fontSize="8.3">• Instance: applyPromo(Decimal pct)</text>
          <text x="30" y="207" fill="#5B21B6" fontSize="8.3" fontWeight="600">• Static: static Decimal calcTax(amt)</text>
          <text x="30" y="226" fill="#64748B" fontSize="8">Modifiers: private | public | global + with sharing</text>

          {/* Arrow new -> Objects */}
          <line x1="294" y1="100" x2="334" y2="70" stroke="#0176D3" strokeWidth="2" />
          <polygon points="330,66 340,65 335,75" fill="#0176D3" />
          <line x1="294" y1="150" x2="334" y2="176" stroke="#059669" strokeWidth="2" />
          <polygon points="335,171 340,181 329,180" fill="#059669" />

          {/* Center: Object Instances */}
          <rect x="342" y="16" width="234" height="104" rx="10" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="459" y="37" fill="#0176D3" fontSize="10" fontWeight="700" textAnchor="middle">
            OBJECT 1 (new CourseEnrollment)
          </text>
          <text x="356" y="57" fill="#0B2241" fontSize="8.8" fontWeight="600">studentName = &quot;Priya&quot;</text>
          <text x="356" y="74" fill="#0B2241" fontSize="8.8" fontWeight="600">fee = 499.00</text>
          <text x="356" y="92" fill="#047857" fontSize="8.5" fontWeight="600">obj1.applyPromo(20) → 399.20</text>
          <text x="356" y="108" fill="#64748B" fontSize="8">Separate Heap State per Object</text>

          <rect x="342" y="136" width="234" height="104" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="459" y="157" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">
            OBJECT 2 (new CourseEnrollment)
          </text>
          <text x="356" y="177" fill="#0B2241" fontSize="8.8" fontWeight="600">studentName = &quot;Aarav&quot;</text>
          <text x="356" y="194" fill="#0B2241" fontSize="8.8" fontWeight="600">fee = 799.00</text>
          <text x="356" y="212" fill="#047857" fontSize="8.5" fontWeight="600">obj2.applyPromo(10) → 719.10</text>
          <text x="356" y="228" fill="#64748B" fontSize="8">Uses &apos;this&apos; to bind obj2&apos;s fields</text>

          {/* Right: Static Scope */}
          <rect x="594" y="16" width="230" height="224" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="594" y="16" width="230" height="32" rx="10" fill="#5B21B6" />
          <text x="709" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            STATIC CLASS SCOPE
          </text>
          <text x="608" y="68" fill="#5B21B6" fontSize="9.2" fontWeight="700">
            No &apos;new&apos; Object Required!
          </text>
          <text x="608" y="88" fill="#0B2241" fontSize="8.6" fontWeight="600">
            CourseEnrollment.calcTax(399.20)
          </text>
          <text x="608" y="110" fill="#334155" fontSize="8.4">• Ideal for Trigger Handlers,</text>
          <text x="608" y="126" fill="#334155" fontSize="8.4">  @AuraEnabled LWC, @future</text>
          <text x="608" y="144" fill="#EF4444" fontSize="8.4" fontWeight="600">• CANNOT access &apos;this&apos; or instance</text>
          <text x="608" y="160" fill="#EF4444" fontSize="8.4" fontWeight="600">  fields directly!</text>
          <rect x="608" y="176" width="202" height="50" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="616" y="195" fill="#5B21B6" fontSize="8.3" fontWeight="700">Static Variable Lifetime:</text>
          <text x="616" y="211" fill="#475569" fontSize="8">Persists for 1 Transaction ONLY</text>

          {/* Bottom Bar */}
          <rect x="16" y="256" width="808" height="54" rx="10" fill="#0B2241" />
          <text x="34" y="278" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            EXTENSIBILITY · INTERFACES, VIRTUAL / ABSTRACT &amp; WRAPPER DTOs
          </text>
          <text x="34" y="297" fill="#F8FAFC" fontSize="9.1">
            Use &apos;interface&apos; for pluggable contracts · &apos;virtual&apos;/&apos;abstract&apos; for inheritance · Inner Wrapper classes for strongly-typed LWC @AuraEnabled payloads.
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-list-set-map') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 25 · Apex Collections Deep Dive: List vs Set vs Map &amp; Bulk Lookup Pattern
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Ordered List · Unique Set · O(1) Key-Value Map · Zero Nested Loops
          </span>
        </div>

        <svg
          viewBox="0 0 840 325"
          className="w-full h-auto"
          role="img"
          aria-label="Apex List Set and Map Collections Comparison Diagram"
        >
          {/* List */}
          <rect x="16" y="16" width="256" height="178" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="16" width="256" height="32" rx="10" fill="#0176D3" />
          <text x="144" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            LIST&lt;T&gt; (Ordered Sequence)
          </text>
          <text x="30" y="66" fill="#0B2241" fontSize="8.8" fontWeight="600">[0] &apos;EMEA&apos; | [1] &apos;APAC&apos; | [2] &apos;EMEA&apos;</text>
          <text x="30" y="86" fill="#334155" fontSize="8.5">• Preserves order &amp; allows duplicates</text>
          <text x="30" y="102" fill="#334155" fontSize="8.5">• Index access: list[0] or .get(0)</text>
          <text x="30" y="118" fill="#334155" fontSize="8.5">• Methods: .add(), .sort(), .size()</text>
          <text x="30" y="138" fill="#059669" fontSize="8.6" fontWeight="700">✓ Accepted directly by DML (insert/update)</text>
          <text x="30" y="156" fill="#EF4444" fontSize="8.3" fontWeight="600">⚠ Two rows with same Id → Duplicate Id error</text>
          <text x="30" y="176" fill="#1E40AF" fontSize="8.2">List&lt;Account&gt; res = [SELECT ...];</text>

          {/* Set */}
          <rect x="292" y="16" width="256" height="178" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="292" y="16" width="256" height="32" rx="10" fill="#059669" />
          <text x="420" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            SET&lt;T&gt; (Unique Bag Only)
          </text>
          <text x="306" y="66" fill="#0B2241" fontSize="8.8" fontWeight="600">{'{\'EMEA\', \'APAC\'} (No Index!)'}</text>
          <text x="306" y="86" fill="#334155" fontSize="8.5">• Unordered; auto-rejects duplicates</text>
          <text x="306" y="102" fill="#334155" fontSize="8.5">• Fast O(1) .contains(val) check</text>
          <text x="306" y="118" fill="#065F46" fontSize="8.5" fontWeight="600">• Ideal for WHERE Id IN :acctIdSet</text>
          <text x="306" y="138" fill="#EF4444" fontSize="8.5" fontWeight="600">✗ Cannot pass Set&lt;SObject&gt; to DML</text>
          <text x="306" y="156" fill="#B45309" fontSize="8.3" fontWeight="600">Note: Set&lt;String&gt; IS case-sensitive!</text>
          <text x="306" y="176" fill="#047857" fontSize="8.2">static Set&lt;Id&gt; handledIds = new Set&lt;Id&gt;();</text>

          {/* Map */}
          <rect x="568" y="16" width="256" height="178" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="568" y="16" width="256" height="32" rx="10" fill="#5B21B6" />
          <text x="696" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            MAP&lt;K, V&gt; (Key → Value)
          </text>
          <text x="582" y="66" fill="#0B2241" fontSize="8.8" fontWeight="600">001A00 → Account(Acme)</text>
          <text x="582" y="86" fill="#334155" fontSize="8.5">• Unique keys; instant O(1) .get(key)</text>
          <text x="582" y="102" fill="#334155" fontSize="8.5">• .keySet() → Set&lt;K&gt; | .values() → List&lt;V&gt;</text>
          <text x="582" y="118" fill="#5B21B6" fontSize="8.5" fontWeight="600">• Direct SOQL Shortcut:</text>
          <text x="582" y="134" fill="#334155" fontSize="8.2">new Map&lt;Id, Account&gt;([SELECT ...])</text>
          <text x="582" y="154" fill="#059669" fontSize="8.5" fontWeight="700">✓ update map.values() prevents Dup IDs</text>
          <text x="582" y="176" fill="#6D28D9" fontSize="8.2">Always check .containsKey(k) != null!</text>

          {/* Bottom Canonical Combo */}
          <rect x="16" y="210" width="808" height="100" rx="10" fill="#0B2241" />
          <text x="34" y="234" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            CANONICAL BULK PATTERN · SET + MAP + LIST WORKING TOGETHER
          </text>
          <text x="34" y="256" fill="#F8FAFC" fontSize="9.2">
            1. Collect non-null parent IDs into Set&lt;Id&gt;  →  2. Run 1 SOQL into Map&lt;Id, Account&gt; WHERE Id IN :idSet
          </text>
          <text x="34" y="276" fill="#A7F3D0" fontSize="9.2">
            3. Stage modified parents in Map&lt;Id, Account&gt; toUpdate  →  4. Execute 1 DML: if (!toUpdate.isEmpty()) update toUpdate.values();
          </text>
          <text x="34" y="295" fill="#FDE68A" fontSize="8.8">
            Result: Replaces O(N²) nested loops with O(N) performance and constant 1 SOQL + 1 DML!
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-dml') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 26 · Apex &amp; Salesforce Database: SOQL in Apex, DML, Database.* &amp; Bulkification
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Bind Variables · Standalone vs Database.* Partial Success · Savepoint · 150 DML Cap
          </span>
        </div>

        <svg
          viewBox="0 0 840 345"
          className="w-full h-auto"
          role="img"
          aria-label="Apex SOQL DML Database Methods and Bulkification Diagram"
        >
          {/* Step 1: SOQL in Apex */}
          <rect x="16" y="14" width="248" height="190" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="14" width="248" height="32" rx="10" fill="#0176D3" />
          <text x="140" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            1. SOQL IN APEX (Read DB)
          </text>
          <text x="30" y="64" fill="#0B2241" fontSize="8.8" fontWeight="700">[SELECT Id, Name FROM Account</text>
          <text x="30" y="80" fill="#0176D3" fontSize="8.8" fontWeight="700"> WHERE Id IN :acctIdSet</text>
          <text x="30" y="96" fill="#059669" fontSize="8.8" fontWeight="700"> WITH USER_MODE]</text>
          <text x="30" y="118" fill="#334155" fontSize="8.3">• :bindVar blocks SOQL Injection</text>
          <text x="30" y="135" fill="#334155" fontSize="8.3">• Assign to List&lt;T&gt; or Map&lt;Id, T&gt;</text>
          <text x="30" y="152" fill="#334155" fontSize="8.3">• SOQL For Loop streams 200 rows</text>
          <text x="30" y="174" fill="#B45309" fontSize="8.3" fontWeight="700">Cap: 100 Sync SOQL / 50,000 Rows</text>
          <text x="30" y="190" fill="#64748B" fontSize="8">Dynamic SOQL: Database.queryWithBinds()</text>

          {/* Arrow 1 -> 2 */}
          <line x1="264" y1="109" x2="290" y2="109" stroke="#64748B" strokeWidth="2" />
          <polygon points="288,104 298,109 288,114" fill="#64748B" />

          {/* Step 2: DML Keywords */}
          <rect x="300" y="14" width="246" height="190" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="300" y="14" width="246" height="32" rx="10" fill="#059669" />
          <text x="423" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. STANDALONE DML (All-or-None)
          </text>
          <text x="314" y="64" fill="#065F46" fontSize="8.8" fontWeight="700">• INSERT: creates rows, sets .Id</text>
          <text x="314" y="82" fill="#065F46" fontSize="8.8" fontWeight="700">• UPDATE: saves modified rows</text>
          <text x="314" y="100" fill="#065F46" fontSize="8.8" fontWeight="700">• UPSERT: Id or External_Id__c</text>
          <text x="314" y="118" fill="#065F46" fontSize="8.8" fontWeight="700">• DELETE / UNDELETE / MERGE</text>
          <rect x="314" y="132" width="218" height="60" rx="6" fill="#FEF2F2" stroke="#EF4444" />
          <text x="322" y="150" fill="#991B1B" fontSize="8.3" fontWeight="700">All-or-Nothing Behavior:</text>
          <text x="322" y="166" fill="#7F1D1D" fontSize="8">1 failed row throws DmlException &amp;</text>
          <text x="322" y="180" fill="#7F1D1D" fontSize="8">rolls back ALL 200 rows in the list!</text>

          {/* Arrow 2 -> 3 */}
          <line x1="546" y1="109" x2="572" y2="109" stroke="#64748B" strokeWidth="2" />
          <polygon points="570,104 580,109 570,114" fill="#64748B" />

          {/* Step 3: Database.* Partial Success */}
          <rect x="582" y="14" width="242" height="190" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="582" y="14" width="242" height="32" rx="10" fill="#5B21B6" />
          <text x="703" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. DATABASE.* (Partial Success)
          </text>
          <text x="596" y="64" fill="#5B21B6" fontSize="8.6" fontWeight="700">
            Database.insert(list, false,
          </text>
          <text x="596" y="80" fill="#5B21B6" fontSize="8.6" fontWeight="700">
            {'  AccessLevel.USER_MODE)'}
          </text>
          <text x="596" y="102" fill="#334155" fontSize="8.3">• Returns SaveResult[] / UpsertResult[]</text>
          <text x="596" y="119" fill="#059669" fontSize="8.3" fontWeight="600">• Valid rows SAVE; errors logged via</text>
          <text x="596" y="135" fill="#059669" fontSize="8.3" fontWeight="600">  !sr.isSuccess() &amp; sr.getErrors()</text>
          <rect x="596" y="148" width="214" height="44" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="604" y="166" fill="#5B21B6" fontSize="8.2" fontWeight="700">Savepoint Rollback:</text>
          <text x="604" y="181" fill="#475569" fontSize="8">Savepoint sp → Database.rollback(sp)</text>

          {/* Bottom Guardrail */}
          <rect x="16" y="220" width="808" height="110" rx="10" fill="#0B2241" />
          <text x="34" y="244" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            GOVERNOR LIMITS &amp; BULKIFICATION CHECKLIST
          </text>
          <text x="34" y="266" fill="#F8FAFC" fontSize="9.2">
            • Sync Limits: 100 SOQL Queries (50k rows)  |  150 DML Statements (10k rows)  |  10,000ms CPU  |  6 MB Heap
          </text>
          <text x="34" y="287" fill="#A7F3D0" fontSize="9.2">
            • Bulkify Rule: Accumulate ALL inserts/updates in List&lt;SObject&gt; or Map&lt;Id, SObject&gt; inside loops, then run 1 DML after loop!
          </text>
          <text x="34" y="308" fill="#FDE68A" fontSize="9">
            • Always guard DML with: if (!recordsToSave.isEmpty()) update recordsToSave; to save DML statements when batches are empty.
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-triggers') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 27 · What is a Trigger, Syntax, Before Trigger vs After Trigger
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            1 Trigger per Object · Before (0 DML / .addError) → DB Save → After (Committed Id / Related DML)
          </span>
        </div>

        <svg
          viewBox="0 0 840 345"
          className="w-full h-auto"
          role="img"
          aria-label="Apex Triggers Before vs After Execution Lifecycle Diagram"
        >
          {/* Step 1: DML Initiator */}
          <rect x="16" y="16" width="150" height="174" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="91" y="39" fill="#0176D3" fontSize="10" fontWeight="700" textAnchor="middle">1. DML / UI EVENT</text>
          <text x="91" y="62" fill="#0B2241" fontSize="9" fontWeight="600" textAnchor="middle">Insert / Update</text>
          <text x="91" y="79" fill="#0B2241" fontSize="9" fontWeight="600" textAnchor="middle">Delete / Undelete</text>
          <rect x="28" y="96" width="126" height="42" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="91" y="114" fill="#1E40AF" fontSize="8.5" fontWeight="700" textAnchor="middle">Bulk Trigger Chunks</text>
          <text x="91" y="129" fill="#475569" fontSize="8.2" textAnchor="middle">Up to 200 rows/chunk</text>
          <text x="91" y="164" fill="#64748B" fontSize="8" textAnchor="middle">UI, Flow, API, Data Loader</text>

          <line x1="166" y1="103" x2="190" y2="103" stroke="#64748B" strokeWidth="2" />
          <polygon points="188,98 198,103 188,108" fill="#64748B" />

          {/* Step 2: BEFORE TRIGGER */}
          <rect x="200" y="16" width="212" height="174" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.6" />
          <rect x="200" y="16" width="212" height="32" rx="10" fill="#D97706" />
          <text x="306" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            2. BEFORE TRIGGER
          </text>
          <text x="214" y="65" fill="#92400E" fontSize="8.6" fontWeight="700">Events: before insert/update/delete</text>
          <text x="214" y="84" fill="#334155" fontSize="8.4">✓ Mutate Trigger.new directly (0 DML!)</text>
          <text x="214" y="101" fill="#334155" fontSize="8.4">✓ Validate via rec.addError(&apos;...&apos;)</text>
          <text x="214" y="118" fill="#334155" fontSize="8.4">✓ Protect delete on Trigger.old</text>
          <text x="214" y="140" fill="#EF4444" fontSize="8.3" fontWeight="600">✗ NO Record Id yet in before insert</text>
          <text x="214" y="157" fill="#EF4444" fontSize="8.3" fontWeight="600">✗ NO &apos;before undelete&apos; exists!</text>

          <line x1="412" y1="103" x2="434" y2="103" stroke="#64748B" strokeWidth="2" />
          <polygon points="432,98 442,103 432,108" fill="#64748B" />

          {/* Step 3: DB Save (Id assigned) */}
          <rect x="444" y="42" width="114" height="122" rx="10" fill="#0B2241" />
          <text x="501" y="76" fill="#93C5FD" fontSize="10" fontWeight="700" textAnchor="middle">DB SAVE</text>
          <text x="501" y="96" fill="#F8FAFC" fontSize="8.3" textAnchor="middle">(Not Committed)</text>
          <text x="501" y="118" fill="#A7F3D0" fontSize="8.4" fontWeight="600" textAnchor="middle">Id Assigned!</text>
          <text x="501" y="136" fill="#FDE68A" fontSize="8" textAnchor="middle">System Fields Set</text>

          <line x1="558" y1="103" x2="580" y2="103" stroke="#64748B" strokeWidth="2" />
          <polygon points="578,98 588,103 578,108" fill="#64748B" />

          {/* Step 4: AFTER TRIGGER */}
          <rect x="590" y="16" width="234" height="174" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <rect x="590" y="16" width="234" height="32" rx="10" fill="#059669" />
          <text x="707" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            3. AFTER TRIGGER
          </text>
          <text x="604" y="65" fill="#065F46" fontSize="8.4" fontWeight="700">Events: after insert/update/del/undelete</text>
          <text x="604" y="84" fill="#334155" fontSize="8.4">✓ Access generated Record Ids</text>
          <text x="604" y="101" fill="#334155" fontSize="8.4">✓ Create/Update Child &amp; Parent records</text>
          <text x="604" y="118" fill="#334155" fontSize="8.4">✓ Enqueue Queueable / Publish Events</text>
          <text x="604" y="140" fill="#EF4444" fontSize="8.3" fontWeight="600">✗ Trigger.new is READ-ONLY!</text>
          <text x="604" y="157" fill="#047857" fontSize="8.3" fontWeight="600">✓ Use Set&lt;Id&gt; recursion guard</text>

          {/* Bottom Syntax Blueprint */}
          <rect x="16" y="210" width="808" height="120" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <text x="34" y="233" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            LOGIC-LESS TRIGGER SYNTAX PATTERN (Strictly 1 Trigger per SObject → Handler Class)
          </text>
          <text x="34" y="257" fill="#FDE68A" fontSize="9.4" fontFamily="monospace">
            {'trigger AccountTrigger on Account (before insert, before update, before delete, after insert, after update, after delete, after undelete) {'}
          </text>
          <text x="54" y="278" fill="#A7F3D0" fontSize="9.4" fontFamily="monospace">
            {'AccountTriggerHandler.run(Trigger.operationType, Trigger.new, Trigger.old, Trigger.newMap, Trigger.oldMap);'}
          </text>
          <text x="34" y="297" fill="#FDE68A" fontSize="9.4" fontFamily="monospace">{'}'}</text>
          <text x="34" y="317" fill="#CBD5E1" fontSize="8.4">
            Rule: Business logic lives inside testable Handler classes—never inside the .trigger file itself!
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-trigger-events') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 28 · Trigger DML Events — Insert, Update, Delete &amp; Undelete
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            7 Total Events (No &apos;before undelete&apos;) · Real-World Rollup &amp; Guardrail Actions
          </span>
        </div>

        <svg
          viewBox="0 0 840 340"
          className="w-full h-auto"
          role="img"
          aria-label="Trigger DML Events Insert Update Delete Undelete Diagram"
        >
          {/* Card 1: INSERT */}
          <rect x="16" y="16" width="192" height="226" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.6" />
          <rect x="16" y="16" width="192" height="36" rx="12" fill="#0176D3" />
          <text x="112" y="39" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">1. INSERT</text>
          <text x="28" y="72" fill="#1E40AF" fontSize="9" fontWeight="700">before insert</text>
          <text x="28" y="88" fill="#334155" fontSize="8.3">• Default Rating / Owner</text>
          <text x="28" y="103" fill="#334155" fontSize="8.3">• Normalize Phone / Name</text>
          <text x="28" y="118" fill="#EF4444" fontSize="8.2">• Id is NULL! (newMap=null)</text>
          <line x1="28" y1="130" x2="196" y2="130" stroke="#BFDBFE" />
          <text x="28" y="150" fill="#1E40AF" fontSize="9" fontWeight="700">after insert</text>
          <text x="28" y="166" fill="#334155" fontSize="8.3">• Id &amp; newMap available</text>
          <text x="28" y="181" fill="#334155" fontSize="8.3">• Create Child Task/Contact</text>
          <text x="28" y="196" fill="#334155" fontSize="8.3">• Increment Parent Rollup</text>
          <text x="28" y="226" fill="#64748B" fontSize="8">old / oldMap = null</text>

          {/* Card 2: UPDATE */}
          <rect x="221" y="16" width="192" height="226" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.6" />
          <rect x="221" y="16" width="192" height="36" rx="12" fill="#7C3AED" />
          <text x="317" y="39" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">2. UPDATE</text>
          <text x="233" y="72" fill="#5B21B6" fontSize="9" fontWeight="700">before update</text>
          <text x="233" y="88" fill="#334155" fontSize="8.3">• Stamp ClosedDate on win</text>
          <text x="233" y="103" fill="#334155" fontSize="8.3">• Check field != oldMap.get()</text>
          <text x="233" y="118" fill="#334155" fontSize="8.3">• Validate state transitions</text>
          <line x1="233" y1="130" x2="401" y2="130" stroke="#DDD6FE" />
          <text x="233" y="150" fill="#5B21B6" fontSize="9" fontWeight="700">after update</text>
          <text x="233" y="166" fill="#334155" fontSize="8.3">• Recalc Old + New Parent</text>
          <text x="233" y="181" fill="#334155" fontSize="8.3">• Sync ERP / Fire Queueable</text>
          <text x="233" y="196" fill="#047857" fontSize="8.2" fontWeight="600">• Guard w/ Set&lt;Id&gt; loop check</text>
          <text x="233" y="226" fill="#5B21B6" fontSize="8" fontWeight="600">ALL 4 exist (new,newMap,old,oldMap)</text>

          {/* Card 3: DELETE */}
          <rect x="426" y="16" width="192" height="226" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
          <rect x="426" y="16" width="192" height="36" rx="12" fill="#DC2626" />
          <text x="522" y="39" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">3. DELETE</text>
          <text x="438" y="72" fill="#991B1B" fontSize="9" fontWeight="700">before delete</text>
          <text x="438" y="88" fill="#334155" fontSize="8.3">• Protect Closed Won deals</text>
          <text x="438" y="103" fill="#334155" fontSize="8.3">• oldOpp.addError(&apos;Blocked&apos;)</text>
          <text x="438" y="118" fill="#334155" fontSize="8.3">• Archive audit snapshot</text>
          <line x1="438" y1="130" x2="606" y2="130" stroke="#FECACA" />
          <text x="438" y="150" fill="#991B1B" fontSize="9" fontWeight="700">after delete</text>
          <text x="438" y="166" fill="#334155" fontSize="8.3">• Decrement Parent Rollup</text>
          <text x="438" y="181" fill="#334155" fontSize="8.3">• Read parent from oldList</text>
          <text x="438" y="196" fill="#334155" fontSize="8.3">• Clean up orphaned Lookup</text>
          <text x="438" y="226" fill="#DC2626" fontSize="8" fontWeight="600">new / newMap = NULL!</text>

          {/* Card 4: UNDELETE */}
          <rect x="631" y="16" width="193" height="226" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <rect x="631" y="16" width="193" height="36" rx="12" fill="#059669" />
          <text x="727" y="39" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">4. UNDELETE</text>
          <rect x="643" y="60" width="169" height="44" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="727" y="79" fill="#991B1B" fontSize="8.6" fontWeight="700" textAnchor="middle">NO &apos;before undelete&apos;!</text>
          <text x="727" y="95" fill="#7F1D1D" fontSize="7.9" textAnchor="middle">Syntax error if written</text>
          <text x="643" y="128" fill="#065F46" fontSize="9" fontWeight="700">after undelete (ONLY)</text>
          <text x="643" y="146" fill="#334155" fontSize="8.3">• Fires on Recycle Bin restore</text>
          <text x="643" y="162" fill="#334155" fontSize="8.3">• Re-add Parent Rollup total</text>
          <text x="643" y="178" fill="#334155" fontSize="8.3">• Clone new SObj to update</text>
          <text x="643" y="194" fill="#047857" fontSize="8.2" fontWeight="600">• Flows CANNOT run here!</text>
          <text x="643" y="226" fill="#065F46" fontSize="8" fontWeight="600">new + newMap exist (old=null)</text>

          {/* Bottom Summary Bar */}
          <rect x="16" y="258" width="808" height="66" rx="10" fill="#0B2241" />
          <text x="34" y="282" fill="#93C5FD" fontSize="10" fontWeight="700">
            COMPLETE CUSTOM LOOKUP ROLLUP ENGINE CHECKLIST:
          </text>
          <text x="34" y="303" fill="#F8FAFC" fontSize="8.9">
            Must subscribe to ALL 4 after events (after insert, after update [both old &amp; new AccountId!], after delete, after undelete) so Parent sums never drift.
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-trigger-context') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 29 · Trigger Context Variables Matrix Across All 7 Events
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            new · newMap · old · oldMap · operationType · size · isExecuting
          </span>
        </div>

        <svg
          viewBox="0 0 840 345"
          className="w-full h-auto"
          role="img"
          aria-label="Trigger Context Variables Matrix Diagram"
        >
          {/* Table Container */}
          <rect x="16" y="14" width="808" height="238" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="16" y="14" width="808" height="34" rx="10" fill="#0B2241" />
          <text x="90" y="35" fill="#93C5FD" fontSize="9.5" fontWeight="700" textAnchor="middle">EVENT (operationType)</text>
          <text x="275" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">Trigger.new (List)</text>
          <text x="435" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">Trigger.newMap</text>
          <text x="580" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">Trigger.old (List)</text>
          <text x="735" y="35" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">Trigger.oldMap</text>

          {/* Row 1: before insert */}
          <rect x="20" y="52" width="800" height="26" fill="#F8FAFC" />
          <text x="90" y="69" fill="#0B2241" fontSize="8.8" fontWeight="700" textAnchor="middle">BEFORE_INSERT</text>
          <text x="275" y="69" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Writable (Id = null)</text>
          <text x="435" y="69" fill="#DC2626" fontSize="8.6" fontWeight="700" textAnchor="middle">✗ NULL (no Ids yet)</text>
          <text x="580" y="69" fill="#94A3B8" fontSize="8.6" textAnchor="middle">✗ NULL</text>
          <text x="735" y="69" fill="#94A3B8" fontSize="8.6" textAnchor="middle">✗ NULL</text>

          {/* Row 2: after insert */}
          <text x="90" y="96" fill="#0B2241" fontSize="8.8" fontWeight="700" textAnchor="middle">AFTER_INSERT</text>
          <text x="275" y="96" fill="#D97706" fontSize="8.6" fontWeight="600" textAnchor="middle">✓ Read-Only (Has Id)</text>
          <text x="435" y="96" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>
          <text x="580" y="96" fill="#94A3B8" fontSize="8.6" textAnchor="middle">✗ NULL</text>
          <text x="735" y="96" fill="#94A3B8" fontSize="8.6" textAnchor="middle">✗ NULL</text>

          {/* Row 3: before update */}
          <rect x="20" y="106" width="800" height="26" fill="#F8FAFC" />
          <text x="90" y="123" fill="#0B2241" fontSize="8.8" fontWeight="700" textAnchor="middle">BEFORE_UPDATE</text>
          <text x="275" y="123" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Writable</text>
          <text x="435" y="123" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>
          <text x="580" y="123" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Read-Only</text>
          <text x="735" y="123" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>

          {/* Row 4: after update */}
          <text x="90" y="150" fill="#0B2241" fontSize="8.8" fontWeight="700" textAnchor="middle">AFTER_UPDATE</text>
          <text x="275" y="150" fill="#D97706" fontSize="8.6" fontWeight="600" textAnchor="middle">✓ Read-Only</text>
          <text x="435" y="150" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>
          <text x="580" y="150" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Read-Only</text>
          <text x="735" y="150" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>

          {/* Row 5: before delete */}
          <rect x="20" y="160" width="800" height="26" fill="#FEF2F2" />
          <text x="90" y="177" fill="#991B1B" fontSize="8.8" fontWeight="700" textAnchor="middle">BEFORE_DELETE</text>
          <text x="275" y="177" fill="#DC2626" fontSize="8.6" fontWeight="700" textAnchor="middle">✗ NULL</text>
          <text x="435" y="177" fill="#DC2626" fontSize="8.6" fontWeight="700" textAnchor="middle">✗ NULL</text>
          <text x="580" y="177" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ .addError() allowed</text>
          <text x="735" y="177" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>

          {/* Row 6: after delete */}
          <text x="90" y="204" fill="#991B1B" fontSize="8.8" fontWeight="700" textAnchor="middle">AFTER_DELETE</text>
          <text x="275" y="204" fill="#DC2626" fontSize="8.6" textAnchor="middle">✗ NULL</text>
          <text x="435" y="204" fill="#DC2626" fontSize="8.6" textAnchor="middle">✗ NULL</text>
          <text x="580" y="204" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Read-Only</text>
          <text x="735" y="204" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>

          {/* Row 7: after undelete */}
          <rect x="20" y="216" width="800" height="28" fill="#ECFDF5" />
          <text x="90" y="234" fill="#065F46" fontSize="8.8" fontWeight="700" textAnchor="middle">AFTER_UNDELETE</text>
          <text x="275" y="234" fill="#D97706" fontSize="8.6" fontWeight="600" textAnchor="middle">✓ Read-Only (Restored)</text>
          <text x="435" y="234" fill="#047857" fontSize="8.6" fontWeight="700" textAnchor="middle">✓ Available</text>
          <text x="580" y="234" fill="#94A3B8" fontSize="8.6" textAnchor="middle">✗ NULL</text>
          <text x="735" y="234" fill="#94A3B8" fontSize="8.6" textAnchor="middle">✗ NULL</text>

          {/* Bottom Helper Cards */}
          <rect x="16" y="264" width="260" height="66" rx="9" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="30" y="285" fill="#1E40AF" fontSize="9.2" fontWeight="700">Trigger.operationType</text>
          <text x="30" y="303" fill="#334155" fontSize="8.2">Enum for clean switch routing:</text>
          <text x="30" y="318" fill="#475569" fontSize="8" fontFamily="monospace">switch on Trigger.operationType</text>

          <rect x="290" y="264" width="260" height="66" rx="9" fill="#FFFBEB" stroke="#FCD34D" />
          <text x="304" y="285" fill="#92400E" fontSize="9.2" fontWeight="700">Trigger.size &amp; isExecuting</text>
          <text x="304" y="303" fill="#334155" fontSize="8.2">size = chunk count (1..200)</text>
          <text x="304" y="318" fill="#475569" fontSize="8">isExecuting = true inside trigger</text>

          <rect x="564" y="264" width="260" height="66" rx="9" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="578" y="285" fill="#991B1B" fontSize="9.2" fontWeight="700">.addError() Field Highlight</text>
          <text x="578" y="303" fill="#334155" fontSize="8.2">opp.StageName.addError(&apos;...&apos;);</text>
          <text x="578" y="318" fill="#475569" fontSize="8">highlights exact UI field in red!</text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-bulkification') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 30 · Bulk Triggers (200-Row Chunking &amp; Constant-Limit Set+Map Pattern)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            1 to 200 Records = 1 SOQL + 1 DML · Map&lt;Id, SObject&gt; Deduplication
          </span>
        </div>

        <svg
          viewBox="0 0 840 340"
          className="w-full h-auto"
          role="img"
          aria-label="Bulk Triggers Anti-Pattern vs Bulkified Set and Map Pattern Diagram"
        >
          {/* Top Bad Box: Anti-Pattern */}
          <rect x="16" y="14" width="808" height="96" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="34" y="36" fill="#991B1B" fontSize="10.5" fontWeight="700">
            ✗ ANTI-PATTERN (Single-Record Trigger / SOQL or DML Inside Loop)
          </text>
          <rect x="34" y="48" width="230" height="46" rx="7" fill="#FFFFFF" stroke="#FCA5A5" />
          <text x="149" y="67" fill="#7F1D1D" fontSize="8.6" fontWeight="700" textAnchor="middle">Data Loader Sends 200 Rows</text>
          <text x="149" y="83" fill="#475569" fontSize="8" textAnchor="middle">or 400 rows → Two 200-row chunks</text>
          <line x1="264" y1="71" x2="294" y2="71" stroke="#DC2626" strokeWidth="2" />
          <rect x="296" y="48" width="250" height="46" rx="7" fill="#FFFFFF" stroke="#FCA5A5" />
          <text x="421" y="67" fill="#991B1B" fontSize="8.6" fontWeight="700" textAnchor="middle">for (Opportunity o : Trigger.new)</text>
          <text x="421" y="83" fill="#DC2626" fontSize="8" fontFamily="monospace" textAnchor="middle">[SELECT ...] + update acc; // 200x!</text>
          <line x1="546" y1="71" x2="576" y2="71" stroke="#DC2626" strokeWidth="2" />
          <rect x="578" y="48" width="230" height="46" rx="7" fill="#DC2626" />
          <text x="693" y="67" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">CRASH AT RECORD #101!</text>
          <text x="693" y="83" fill="#FEE2E2" fontSize="8" textAnchor="middle">LimitException: Too many SOQL: 101</text>

          {/* Bottom Good Pipeline: Golden 3-Step Bulk Pattern */}
          <rect x="16" y="126" width="808" height="200" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <text x="34" y="150" fill="#065F46" fontSize="10.5" fontWeight="700">
            ✓ BULK TRIGGER GOLDEN PATTERN (1 SOQL + 1 DML for 1 to 200 Records!)
          </text>

          {/* Step 1 */}
          <rect x="30" y="166" width="182" height="106" rx="9" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="121" y="186" fill="#065F46" fontSize="9.2" fontWeight="700" textAnchor="middle">1. Collect Set&lt;Id&gt;</text>
          <text x="42" y="206" fill="#334155" fontSize="8.2">Loop Trigger.new once:</text>
          <text x="42" y="224" fill="#047857" fontSize="8.2" fontFamily="monospace">acctIds.add(o.AccountId);</text>
          <text x="42" y="244" fill="#475569" fontSize="7.9">Deduplicates parent Ids</text>
          <text x="42" y="259" fill="#475569" fontSize="7.9">Skips null lookups</text>

          <line x1="212" y1="219" x2="232" y2="219" stroke="#059669" strokeWidth="2" />
          <polygon points="230,214 240,219 230,224" fill="#059669" />

          {/* Step 2 */}
          <rect x="242" y="166" width="188" height="106" rx="9" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="336" y="186" fill="#065F46" fontSize="9.2" fontWeight="700" textAnchor="middle">2. Query ONCE</text>
          <text x="254" y="206" fill="#334155" fontSize="8.2">Single SOQL outside loop:</text>
          <text x="254" y="224" fill="#047857" fontSize="8" fontFamily="monospace">WHERE Id IN :acctIds</text>
          <text x="254" y="244" fill="#475569" fontSize="7.9">Load into Map&lt;Id, Account&gt;</text>
          <text x="254" y="259" fill="#0176D3" fontSize="7.9" fontWeight="600">Total SOQL used: 1 / 100</text>

          <line x1="430" y1="219" x2="450" y2="219" stroke="#059669" strokeWidth="2" />
          <polygon points="448,214 458,219 448,224" fill="#059669" />

          {/* Step 3 */}
          <rect x="460" y="166" width="184" height="106" rx="9" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="552" y="186" fill="#065F46" fontSize="9.2" fontWeight="700" textAnchor="middle">3. Stage in Map&lt;Id,T&gt;</text>
          <text x="472" y="206" fill="#334155" fontSize="8.2">Avoid Duplicate Id error:</text>
          <text x="472" y="224" fill="#047857" fontSize="8" fontFamily="monospace">toSave.put(a.Id, a);</text>
          <text x="472" y="244" fill="#475569" fontSize="7.9">O(1) memory lookups</text>
          <text x="472" y="259" fill="#475569" fontSize="7.9">No List duplicate crash</text>

          <line x1="644" y1="219" x2="664" y2="219" stroke="#059669" strokeWidth="2" />
          <polygon points="662,214 672,219 662,224" fill="#059669" />

          {/* Step 4 */}
          <rect x="674" y="166" width="136" height="106" rx="9" fill="#0B2241" />
          <text x="742" y="188" fill="#A7F3D0" fontSize="9.2" fontWeight="700" textAnchor="middle">4. Single DML</text>
          <text x="742" y="212" fill="#FFFFFF" fontSize="8.2" fontFamily="monospace" textAnchor="middle">update</text>
          <text x="742" y="228" fill="#FFFFFF" fontSize="8.2" fontFamily="monospace" textAnchor="middle">toSave.values();</text>
          <text x="742" y="255" fill="#93C5FD" fontSize="8" fontWeight="600" textAnchor="middle">DML used: 1 / 150</text>

          {/* Footer rule */}
          <text x="34" y="302" fill="#065F46" fontSize="8.8" fontWeight="700">
            Testing &amp; Recursion Rule: Always test with 200+ records in @isTest, and guard loops with Set&lt;Id&gt; (never a global Boolean that skips chunk 2 of 400 rows!).
          </text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'dev-trigger-vs-flow') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 31 · Save Order of Execution &amp; Flow vs Apex Trigger Decision Matrix
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Before-Save Flow → Before Trigger → Validation → After Trigger → After-Save Flow
          </span>
        </div>

        <svg
          viewBox="0 0 840 340"
          className="w-full h-auto"
          role="img"
          aria-label="Salesforce Order of Execution and Flow vs Trigger Comparison Diagram"
        >
          {/* Top Timeline: Order of Execution */}
          <rect x="16" y="14" width="808" height="104" rx="12" fill="#0B2241" />
          <text x="34" y="36" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            SALESFORCE SAVE ORDER OF EXECUTION (Know Where Flows &amp; Triggers Fire!)
          </text>

          <rect x="30" y="48" width="142" height="54" rx="7" fill="#1E3A8A" />
          <text x="101" y="70" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">1. Before-Save Flow</text>
          <text x="101" y="88" fill="#BFDBFE" fontSize="7.9" textAnchor="middle">Fast Field Updates (Step 3)</text>

          <line x1="172" y1="75" x2="186" y2="75" stroke="#93C5FD" strokeWidth="2" />

          <rect x="188" y="48" width="142" height="54" rx="7" fill="#D97706" />
          <text x="259" y="70" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">2. Before Trigger</text>
          <text x="259" y="88" fill="#FEF3C7" fontSize="7.9" textAnchor="middle">Apex Mutate / .addError()</text>

          <line x1="330" y1="75" x2="344" y2="75" stroke="#93C5FD" strokeWidth="2" />

          <rect x="346" y="48" width="136" height="54" rx="7" fill="#334155" />
          <text x="414" y="70" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">3. Val Rules + DB Save</text>
          <text x="414" y="88" fill="#CBD5E1" fontSize="7.9" textAnchor="middle">Validation → Gets Id</text>

          <line x1="482" y1="75" x2="496" y2="75" stroke="#93C5FD" strokeWidth="2" />

          <rect x="498" y="48" width="144" height="54" rx="7" fill="#059669" />
          <text x="570" y="70" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">4. After Trigger</text>
          <text x="570" y="88" fill="#D1FAE5" fontSize="7.9" textAnchor="middle">Related DML / Async</text>

          <line x1="642" y1="75" x2="656" y2="75" stroke="#93C5FD" strokeWidth="2" />

          <rect x="658" y="48" width="150" height="54" rx="7" fill="#5B21B6" />
          <text x="733" y="70" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">5. After-Save Flow</text>
          <text x="733" y="88" fill="#DDD6FE" fontSize="7.9" textAnchor="middle">Emails / Subflows → Commit</text>

          {/* Left Card: Choose Flow */}
          <rect x="16" y="134" width="398" height="190" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="34" y="158" fill="#0176D3" fontSize="11" fontWeight="700">
            CHOOSE RECORD-TRIGGERED FLOW WHEN:
          </text>
          <text x="34" y="182" fill="#0B2241" fontSize="9.2">✓ Simple same-record defaults (Before-Save = 10x faster)</text>
          <text x="34" y="202" fill="#0B2241" fontSize="9.2">✓ Admin-maintained updates, Tasks, Email Alerts &amp; Approvals</text>
          <text x="34" y="222" fill="#0B2241" fontSize="9.2">✓ Time-delayed Scheduled Paths &amp; External HTTP Callouts</text>
          <text x="34" y="242" fill="#0B2241" fontSize="9.2">✓ Screen UI wizards or small/medium record loops</text>
          <rect x="34" y="258" width="362" height="50" rx="7" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="46" y="278" fill="#1E40AF" fontSize="8.6" fontWeight="700">Flow Boundaries:</text>
          <text x="46" y="295" fill="#475569" fontSize="8.3">No &apos;undelete&apos; trigger · 2,000 executed elements cap · No Map&lt;Id,T&gt;</text>

          {/* Right Card: Choose Apex Trigger */}
          <rect x="426" y="134" width="398" height="190" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="444" y="158" fill="#065F46" fontSize="11" fontWeight="700">
            CHOOSE APEX TRIGGER (+ HANDLER) WHEN:
          </text>
          <text x="444" y="182" fill="#0B2241" fontSize="9.2">✓ Handling Recycle Bin restores (&quot;after undelete&quot;)</text>
          <text x="444" y="202" fill="#0B2241" fontSize="9.2">✓ Complex O(1) Map joins, RegEx, JSON, or heavy bulk math</text>
          <text x="444" y="222" fill="#0B2241" fontSize="9.2">✓ Partial-success Database.* (allOrNone=false) &amp; Savepoints</text>
          <text x="444" y="242" fill="#0B2241" fontSize="9.2">✓ High-scale Data Loader loads needing lowest CPU time</text>
          <rect x="444" y="258" width="362" height="50" rx="7" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="456" y="278" fill="#065F46" fontSize="8.6" fontWeight="700">Enterprise Trigger Guardrails:</text>
          <text x="456" y="295" fill="#334155" fontSize="8.3">1 Trigger/Object · Set&lt;Id&gt; Recursion Guard · $Permission Bypass · 200+ Tests</text>
        </svg>
      </div>
    );
  }

  // 32. Apex Testing Lifecycle (18. Testing)
  if (moduleId === 'dev-testing') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 32 · Apex Test Lifecycle (@TestSetup, Start/StopTest, Assertions &amp; Coverage)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            SeeAllData=false · Fresh Governor Limits · 75%+ Org &amp; &gt;0% Trigger Coverage
          </span>
        </div>

        <svg viewBox="0 0 840 330" className="w-full h-auto" role="img" aria-label="Apex Test Lifecycle Diagram">
          {/* 4-Stage Horizontal Execution Flow */}
          <rect x="16" y="14" width="186" height="118" rx="11" fill="#0B2241" />
          <text x="109" y="38" fill="#93C5FD" fontSize="10" fontWeight="700" textAnchor="middle">1. @TestSetup Data</text>
          <text x="30" y="60" fill="#FFFFFF" fontSize="8.8">• Runs ONCE per test class</text>
          <text x="30" y="78" fill="#E2E8F0" fontSize="8.8">• Synthetic test records only</text>
          <text x="30" y="96" fill="#E2E8F0" fontSize="8.8">• Auto-rolls back after each</text>
          <text x="30" y="114" fill="#93C5FD" fontSize="8.5" fontWeight="700">SeeAllData=false (Isolated)</text>

          <line x1="202" y1="73" x2="220" y2="73" stroke="#0176D3" strokeWidth="2.5" />

          <rect x="222" y="14" width="186" height="118" rx="11" fill="#0176D3" />
          <text x="315" y="38" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">2. Test.startTest()</text>
          <text x="236" y="60" fill="#EFF6FF" fontSize="8.8">• RESETS all Governor Limits</text>
          <text x="236" y="78" fill="#EFF6FF" fontSize="8.8">• Fresh 100 SOQL &amp; 150 DML</text>
          <text x="236" y="96" fill="#EFF6FF" fontSize="8.8">• Setup DML won&apos;t starve test</text>
          <text x="236" y="114" fill="#DBEAFE" fontSize="8.5" fontWeight="700">Run Target Action / 200 Rows</text>

          <line x1="408" y1="73" x2="426" y2="73" stroke="#0176D3" strokeWidth="2.5" />

          <rect x="428" y="14" width="186" height="118" rx="11" fill="#5B21B6" />
          <text x="521" y="38" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">3. Test.stopTest()</text>
          <text x="442" y="60" fill="#EDE9FE" fontSize="8.8">• Restores outer test limits</text>
          <text x="442" y="78" fill="#EDE9FE" fontSize="8.8">• Flushes @future &amp; Queueable</text>
          <text x="442" y="96" fill="#EDE9FE" fontSize="8.8">• Forces Batch execute sync</text>
          <text x="442" y="114" fill="#DDD6FE" fontSize="8.5" fontWeight="700">Async Results Ready Immediately</text>

          <line x1="614" y1="73" x2="632" y2="73" stroke="#059669" strokeWidth="2.5" />

          <rect x="634" y="14" width="190" height="118" rx="11" fill="#059669" />
          <text x="729" y="38" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">4. System.Assert Checks</text>
          <text x="648" y="60" fill="#ECFDF5" fontSize="8.8">• Assert.areEqual(exp, act)</text>
          <text x="648" y="78" fill="#ECFDF5" fontSize="8.8">• Assert.isTrue / isNotNull</text>
          <text x="648" y="96" fill="#ECFDF5" fontSize="8.8">• Negative: Assert.fail() catch</text>
          <text x="648" y="114" fill="#A7F3D0" fontSize="8.5" fontWeight="700">Verify Outcome + Rollback</text>

          {/* Bottom Split: Test Coverage Gate vs Test Cases */}
          <rect x="16" y="152" width="398" height="162" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="34" y="176" fill="#065F46" fontSize="10.5" fontWeight="700">
            PRODUCTION DEPLOYMENT COVERAGE GATE
          </text>
          <rect x="34" y="188" width="362" height="36" rx="7" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="46" y="210" fill="#0B2241" fontSize="9.2" fontWeight="700">
            Org-Wide Apex Coverage: &gt;= 75% (Enterprise Target: 85%+)
          </text>
          <rect x="34" y="232" width="362" height="36" rx="7" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="46" y="254" fill="#0B2241" fontSize="9.2" fontWeight="700">
            Every Deployed Trigger: &gt; 0% Coverage Mandatory
          </text>
          <text x="34" y="294" fill="#047857" fontSize="8.6">
            @isTest classes do NOT count toward the 6 MB org Apex character limit!
          </text>

          <rect x="426" y="152" width="398" height="162" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="444" y="176" fill="#92400E" fontSize="10.5" fontWeight="700">
            3 MANDATORY TEST SCENARIOS PER FEATURE
          </text>
          <text x="444" y="202" fill="#0B2241" fontSize="9.1">1. Positive Path: Valid record updates &amp; child rollups succeed</text>
          <text x="444" y="226" fill="#0B2241" fontSize="9.1">2. Negative Path: Validation/.addError throws expected DmlException</text>
          <text x="444" y="250" fill="#0B2241" fontSize="9.1">3. Bulk Path: Insert/update 200+ records in 1 DML (&lt; 10 SOQL)</text>
          <rect x="444" y="268" width="362" height="32" rx="7" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="456" y="288" fill="#B91C1C" fontSize="8.5" fontWeight="700">
            Anti-Pattern: Coverage without Assert.* hides silent logic bugs!
          </text>
        </svg>
      </div>
    );
  }

  // 33. Test Data Factories, RunAs & Callout Mocks (18. Testing)
  if (moduleId === 'dev-testing-coverage') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 33 · Enterprise Testing Pillars (TestDataFactory, RunAs &amp; Callout Mocks)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Zero Hardcoded IDs · Realistic Permission Testing · Offline HTTP Mocks
          </span>
        </div>

        <svg viewBox="0 0 840 315" className="w-full h-auto" role="img" aria-label="Enterprise Testing Pillars Diagram">
          {/* Card 1: TestDataFactory */}
          <rect x="16" y="16" width="260" height="196" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="16" width="260" height="34" rx="12" fill="#0176D3" />
          <text x="146" y="38" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">1. TestDataFactory (@isTest)</text>
          <text x="30" y="74" fill="#0B2241" fontSize="9">• Centralizes Account/Opp builders</text>
          <text x="30" y="96" fill="#0B2241" fontSize="9">• Uses doInsert Boolean parameter</text>
          <text x="30" y="118" fill="#0B2241" fontSize="9">• Test.getStandardPricebookId()</text>
          <text x="30" y="140" fill="#0B2241" fontSize="9">• Queries Profile by Name dynamically</text>
          <rect x="30" y="158" width="232" height="40" rx="7" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="42" y="176" fill="#1E40AF" fontSize="8.3" fontWeight="700">Why?</text>
          <text x="42" y="191" fill="#475569" fontSize="8.2">1 schema change updates 1 factory file!</text>

          {/* Card 2: System.runAs */}
          <rect x="290" y="16" width="260" height="196" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="290" y="16" width="260" height="34" rx="12" fill="#7C3AED" />
          <text x="420" y="38" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">2. System.runAs(user)</text>
          <text x="304" y="74" fill="#0B2241" fontSize="9">• Enforces Profile, Role &amp; FLS</text>
          <text x="304" y="96" fill="#0B2241" fontSize="9">• Verifies with sharing &amp; OWD rules</text>
          <text x="304" y="118" fill="#0B2241" fontSize="9">• Prevents MIXED_DML_OPERATION</text>
          <text x="304" y="140" fill="#0B2241" fontSize="9">  when inserting User + Account</text>
          <rect x="304" y="158" width="232" height="40" rx="7" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="316" y="176" fill="#5B21B6" fontSize="8.3" fontWeight="700">Tip:</text>
          <text x="316" y="191" fill="#475569" fontSize="8.2">Always test BOTH Admin &amp; Standard User!</text>

          {/* Card 3: HttpCalloutMock */}
          <rect x="564" y="16" width="260" height="196" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="564" y="16" width="260" height="34" rx="12" fill="#059669" />
          <text x="694" y="38" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">3. Test.setMock(HttpCalloutMock)</text>
          <text x="578" y="74" fill="#0B2241" fontSize="9">• Live HTTP callouts fail in tests</text>
          <text x="578" y="96" fill="#0B2241" fontSize="9">• Return simulated JSON + Status</text>
          <text x="578" y="118" fill="#0B2241" fontSize="9">• Test 200 OK AND 400/500 retries</text>
          <text x="578" y="140" fill="#0B2241" fontSize="9">• Use WebServiceMock for SOAP</text>
          <rect x="578" y="158" width="232" height="40" rx="7" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="590" y="176" fill="#065F46" fontSize="8.3" fontWeight="700">Rule:</text>
          <text x="590" y="191" fill="#475569" fontSize="8.2">Call Test.setMock() BEFORE startTest()</text>

          {/* Bottom Bar: Code Coverage Formula */}
          <rect x="16" y="230" width="808" height="70" rx="12" fill="#0B2241" />
          <text x="34" y="254" fill="#93C5FD" fontSize="10" fontWeight="700">
            HOW CODE COVERAGE IS CALCULATED &amp; @TestVisible
          </text>
          <text x="34" y="278" fill="#FFFFFF" fontSize="9.2">
            Coverage % = (Covered Executable Lines ÷ Total Executable Lines) × 100   |   Comments, braces {'{}'} &amp; System.debug ignored   |   Use @TestVisible for private helpers
          </text>
        </svg>
      </div>
    );
  }

  // 34. Lightning Experience, App Builder, Record Pages & LWC Basics (19. LWC)
  if (moduleId === 'lwc-lightning-overview') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 34 · Lightning Experience, App Builder &amp; 4-File LWC Component Structure
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            LEX Shell · Aura vs LWC · camelCase Bundle → kebab-case HTML Tag
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="Lightning Overview and LWC Component Structure Diagram">
          {/* Left Side: Lightning Experience -> App Builder -> Record Page */}
          <rect x="16" y="14" width="398" height="310" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="34" y="38" fill="#0176D3" fontSize="10.5" fontWeight="700">
            LIGHTNING APP BUILDER &amp; RECORD PAGE STACK
          </text>

          <rect x="34" y="52" width="362" height="52" rx="8" fill="#0B2241" />
          <text x="50" y="73" fill="#93C5FD" fontSize="9.5" fontWeight="700">1. Lightning Experience (LEX) Shell</text>
          <text x="50" y="92" fill="#E2E8F0" fontSize="8.5">App Launcher · Navigation Bar · Utility Bar · Dynamic Actions</text>

          <rect x="34" y="114" width="362" height="66" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="50" y="135" fill="#1E40AF" fontSize="9.5" fontWeight="700">2. Lightning Record Page (3 Page Types)</text>
          <text x="50" y="153" fill="#334155" fontSize="8.6">App Page · Home Page · Record Page (injects @api recordId)</text>
          <text x="50" y="170" fill="#059669" fontSize="8.3" fontWeight="700">Dynamic Forms + Component Visibility Filters</text>

          <rect x="34" y="190" width="362" height="64" rx="8" fill="#FFFFFF" stroke="#0176D3" />
          <text x="50" y="211" fill="#0176D3" fontSize="9.5" fontWeight="700">3. Activation Priority (Highest → Lowest)</text>
          <text x="50" y="229" fill="#0B2241" fontSize="8.8" fontWeight="700">App + Record Type + Profile  →  App Default  →  Org Default</text>
          <text x="50" y="245" fill="#475569" fontSize="8.2">More specific assignment always wins for the logged-in user</text>

          <rect x="34" y="264" width="362" height="46" rx="8" fill="#FEF3C7" stroke="#D97706" />
          <text x="50" y="284" fill="#92400E" fontSize="8.8" fontWeight="700">Lightning Components: LWC (W3C Standards) vs Aura (Legacy)</text>
          <text x="50" y="300" fill="#78350F" fontSize="8.2">Build all new components in LWC for Shadow DOM &amp; 10x speed</text>

          {/* Right Side: 4-File LWC Bundle */}
          <rect x="426" y="14" width="398" height="310" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="444" y="38" fill="#5B21B6" fontSize="10.5" fontWeight="700">
            LWC BUNDLE: force-app/main/default/lwc/dealSummary/
          </text>

          <rect x="444" y="52" width="362" height="54" rx="8" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="458" y="72" fill="#0176D3" fontSize="9.5" fontWeight="700">dealSummary.html (View Template)</text>
          <text x="458" y="92" fill="#334155" fontSize="8.6">&lt;template&gt; · SLDS markup · Parent tag: &lt;c-deal-summary&gt;</text>

          <rect x="444" y="114" width="362" height="54" rx="8" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="458" y="134" fill="#7C3AED" fontSize="9.5" fontWeight="700">dealSummary.js (ES6 Controller)</text>
          <text x="458" y="154" fill="#334155" fontSize="8.6">class DealSummary extends LightningElement {'{ @api recordId; }'}</text>

          <rect x="444" y="176" width="362" height="54" rx="8" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="458" y="196" fill="#059669" fontSize="9.5" fontWeight="700">dealSummary.css (Optional Scoped Styles)</text>
          <text x="458" y="216" fill="#334155" fontSize="8.6">Shadow DOM isolated — styles never leak to sibling cards</text>

          <rect x="444" y="238" width="362" height="72" rx="8" fill="#0B2241" />
          <text x="458" y="258" fill="#93C5FD" fontSize="9.5" fontWeight="700">dealSummary.js-meta.xml (Exposure &amp; Targets)</text>
          <text x="458" y="276" fill="#FFFFFF" fontSize="8.5">&lt;isExposed&gt;true&lt;/isExposed&gt; + &lt;target&gt;lightning__RecordPage&lt;/target&gt;</text>
          <text x="458" y="294" fill="#A7F3D0" fontSize="8.3">&lt;targetConfig&gt; exposes @api props to App Builder sidebar!</text>
        </svg>
      </div>
    );
  }

  // 35. Admin Lightning App Builder (Admin Track companion diagram)
  if (moduleId === 'adm-app-builder') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 35 · Lightning App Builder, Dynamic Forms &amp; Record Page Activation
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Zero-Code Page Composition · Conditional Visibility · Dynamic Actions
          </span>
        </div>

        <svg viewBox="0 0 840 295" className="w-full h-auto" role="img" aria-label="Lightning App Builder Layout Diagram">
          {/* Mock Record Page Wireframe */}
          <rect x="16" y="14" width="520" height="266" rx="12" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="30" y="26" width="492" height="44" rx="7" fill="#0B2241" />
          <text x="44" y="48" fill="#93C5FD" fontSize="9.5" fontWeight="700">Header Region: Highlights Panel + Dynamic Actions (Show/Hide by Stage)</text>
          <text x="44" y="62" fill="#E2E8F0" fontSize="8">Action Visibility: Show &quot;Submit Approval&quot; ONLY if Amount &gt; $50k</text>

          <rect x="30" y="78" width="492" height="26" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="276" y="95" fill="#0176D3" fontSize="8.8" fontWeight="700" textAnchor="middle">Sales Path / Case Guidance Region</text>

          <rect x="30" y="112" width="318" height="154" rx="8" fill="#ECFDF5" stroke="#059669" />
          <text x="44" y="133" fill="#065F46" fontSize="9.5" fontWeight="700">Main Region: Tabs + Dynamic Forms</text>
          <text x="44" y="153" fill="#0B2241" fontSize="8.6">• Field Section 1: Core Info</text>
          <text x="44" y="172" fill="#0B2241" fontSize="8.6">• Field Section 2: Conditional Discount</text>
          <text x="44" y="191" fill="#047857" fontSize="8.3">  (Visible when Stage = Negotiation)</text>
          <text x="44" y="216" fill="#0B2241" fontSize="8.6">• Tab 2: Related Lists / Custom LWC</text>
          <text x="44" y="242" fill="#475569" fontSize="8.2">Replaces multiple static Page Layouts!</text>

          <rect x="358" y="112" width="164" height="154" rx="8" fill="#F5F3FF" stroke="#7C3AED" />
          <text x="440" y="133" fill="#5B21B6" fontSize="9.5" fontWeight="700" textAnchor="middle">Right Sidebar</text>
          <text x="370" y="158" fill="#334155" fontSize="8.5">• Activity Timeline</text>
          <text x="370" y="178" fill="#334155" fontSize="8.5">• Chatter Feed</text>
          <text x="370" y="198" fill="#334155" fontSize="8.5">• Custom LWC Widget</text>
          <text x="370" y="218" fill="#5B21B6" fontSize="8.2">  (e.g. Deal Health)</text>

          {/* Right Panel: Activation Hierarchy */}
          <rect x="550" y="14" width="274" height="266" rx="12" fill="#0B2241" />
          <text x="568" y="40" fill="#93C5FD" fontSize="10.2" fontWeight="700">ACTIVATION PRIORITY</text>

          <rect x="568" y="56" width="238" height="58" rx="8" fill="#059669" />
          <text x="582" y="76" fill="#FFFFFF" fontSize="9.2" fontWeight="700">1. App + Record Type + Profile</text>
          <text x="582" y="94" fill="#ECFDF5" fontSize="8.2">Highest specificity (wins every time)</text>

          <rect x="568" y="126" width="238" height="54" rx="8" fill="#0176D3" />
          <text x="582" y="146" fill="#FFFFFF" fontSize="9.2" fontWeight="700">2. App Default</text>
          <text x="582" y="164" fill="#EFF6FF" fontSize="8.2">Applies to everyone inside that App</text>

          <rect x="568" y="192" width="238" height="54" rx="8" fill="#334155" />
          <text x="582" y="212" fill="#FFFFFF" fontSize="9.2" fontWeight="700">3. Org Default</text>
          <text x="582" y="230" fill="#CBD5E1" fontSize="8.2">Fallback across all Apps &amp; Profiles</text>
        </svg>
      </div>
    );
  }

  // 36. LWC HTML, CSS & JS Core Trio (19. LWC)
  if (moduleId === 'lwc-html') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 36 · LWC Core Web Stack (HTML Directives, Shadow DOM CSS &amp; ES6 JS)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            lwc:if / for:each · Scoped CSS + SLDS Hooks · No Inline Expressions
          </span>
        </div>

        <svg viewBox="0 0 840 280" className="w-full h-auto" role="img" aria-label="LWC HTML CSS JS Trio Diagram">
          <rect x="16" y="14" width="260" height="250" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="14" width="260" height="34" rx="12" fill="#0176D3" />
          <text x="146" y="36" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">HTML Template (.html)</text>
          <text x="30" y="72" fill="#0B2241" fontSize="9">• Root &lt;template&gt; wrapper</text>
          <text x="30" y="94" fill="#0B2241" fontSize="9">• lwc:if / lwc:elseif / lwc:else</text>
          <text x="30" y="116" fill="#0B2241" fontSize="9">• for:each={'{list}'} + unique key</text>
          <text x="30" y="138" fill="#0B2241" fontSize="9">• Base UI: &lt;lightning-card&gt;</text>
          <rect x="30" y="162" width="232" height="84" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="42" y="184" fill="#B91C1C" fontSize="8.6" fontWeight="700">Template Rule:</text>
          <text x="42" y="204" fill="#7F1D1D" fontSize="8.3">No inline JS like {'{a + b}'} or</text>
          <text x="42" y="220" fill="#7F1D1D" fontSize="8.3">{'{items.length > 0}'} — move logic</text>
          <text x="42" y="236" fill="#7F1D1D" fontSize="8.3">into a JS getter!</text>

          <rect x="290" y="14" width="260" height="250" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="290" y="14" width="260" height="34" rx="12" fill="#059669" />
          <text x="420" y="36" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">Scoped CSS (.css)</text>
          <text x="304" y="72" fill="#0B2241" fontSize="9">• Shadow DOM scopes rules strictly</text>
          <text x="304" y="94" fill="#0B2241" fontSize="9">• :host selector styles outer tag</text>
          <text x="304" y="116" fill="#0B2241" fontSize="9">• SLDS utility classes out-of-box</text>
          <text x="304" y="138" fill="#0B2241" fontSize="9">• --sds-c-* Styling Hooks customize</text>
          <rect x="304" y="162" width="232" height="84" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="316" y="184" fill="#065F46" fontSize="8.6" fontWeight="700">SLDS Tokens &amp; Hooks:</text>
          <text x="316" y="204" fill="#334155" fontSize="8.2">Style inside child lightning-* tags</text>
          <text x="316" y="220" fill="#334155" fontSize="8.2">safely via CSS custom properties</text>
          <text x="316" y="236" fill="#334155" fontSize="8.2">like --slds-c-button-brand-color</text>

          <rect x="564" y="14" width="260" height="250" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="564" y="14" width="260" height="34" rx="12" fill="#7C3AED" />
          <text x="694" y="36" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">ES6 Module (.js)</text>
          <text x="578" y="72" fill="#0B2241" fontSize="9">• extends LightningElement</text>
          <text x="578" y="94" fill="#0B2241" fontSize="9">• Computed getters: get hasRows()</text>
          <text x="578" y="116" fill="#0B2241" fontSize="9">• Spread [...arr] immutable updates</text>
          <text x="578" y="138" fill="#0B2241" fontSize="9">• async / await for Apex &amp; LDS</text>
          <rect x="578" y="162" width="232" height="84" rx="8" fill="#0B2241" />
          <text x="590" y="184" fill="#93C5FD" fontSize="8.6" fontWeight="700">Lifecycle Hooks:</text>
          <text x="590" y="204" fill="#FFFFFF" fontSize="8.2">constructor → connectedCallback</text>
          <text x="590" y="220" fill="#FFFFFF" fontSize="8.2">→ render → renderedCallback</text>
          <text x="590" y="236" fill="#A7F3D0" fontSize="8.2">→ disconnectedCallback</text>
        </svg>
      </div>
    );
  }

  // 37. LWC Properties & Decorators (19. LWC)
  if (moduleId === 'lwc-decorators') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 37 · LWC Properties &amp; Decorators (Private, @api, @track, @wire $)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            1 Decorator Max Per Field · Read-Only @api · Deep @track · Reactive $ Param
          </span>
        </div>

        <svg viewBox="0 0 840 300" className="w-full h-auto" role="img" aria-label="LWC Properties and Decorators Diagram">
          <rect x="16" y="14" width="196" height="270" rx="12" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <rect x="16" y="14" width="196" height="34" rx="12" fill="#334155" />
          <text x="114" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">Private Field + Getter</text>
          <text x="28" y="72" fill="#0B2241" fontSize="8.8" fontWeight="700">searchTerm = &apos;&apos;;</text>
          <text x="28" y="94" fill="#334155" fontSize="8.4">• Scoped to this LWC only</text>
          <text x="28" y="114" fill="#334155" fontSize="8.4">• Auto-reactive on reassign</text>
          <text x="28" y="134" fill="#334155" fontSize="8.4">• get fullTitle() derives UI</text>
          <rect x="28" y="210" width="172" height="58" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="38" y="232" fill="#0F172A" fontSize="8.2" fontWeight="700">Best Practice:</text>
          <text x="38" y="250" fill="#475569" fontSize="8">Use no decorator for primitives!</text>

          <rect x="224" y="14" width="196" height="270" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="224" y="14" width="196" height="34" rx="12" fill="#0176D3" />
          <text x="322" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">@api (Public Prop/Method)</text>
          <text x="236" y="72" fill="#0176D3" fontSize="8.8" fontWeight="700">@api recordId;</text>
          <text x="236" y="94" fill="#334155" fontSize="8.4">• Parent → Child data input</text>
          <text x="236" y="114" fill="#334155" fontSize="8.4">• Exposed to App Builder</text>
          <text x="236" y="134" fill="#334155" fontSize="8.4">• camelCase → kebab-case</text>
          <text x="236" y="154" fill="#334155" fontSize="8.4">  (myProp → my-prop)</text>
          <rect x="236" y="200" width="172" height="68" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="246" y="220" fill="#B91C1C" fontSize="8.2" fontWeight="700">Strict Read-Only Rule:</text>
          <text x="246" y="238" fill="#7F1D1D" fontSize="8">Child CANNOT mutate @api!</text>
          <text x="246" y="254" fill="#7F1D1D" fontSize="8">Use @api get/set + clone {'{...}'}</text>

          <rect x="432" y="14" width="196" height="270" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="432" y="14" width="196" height="34" rx="12" fill="#7C3AED" />
          <text x="530" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">@track (Deep Reactivity)</text>
          <text x="444" y="72" fill="#5B21B6" fontSize="8.8" fontWeight="700">@track filter = {'{ a: 1 }'};</text>
          <text x="444" y="94" fill="#334155" fontSize="8.4">• Tracks nested object keys</text>
          <text x="444" y="114" fill="#334155" fontSize="8.4">  (this.filter.a = 2)</text>
          <text x="444" y="134" fill="#334155" fontSize="8.4">• Tracks Array.push() edits</text>
          <rect x="444" y="200" width="172" height="68" rx="8" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="454" y="220" fill="#5B21B6" fontSize="8.2" fontWeight="700">Alternative without @track:</text>
          <text x="454" y="238" fill="#475569" fontSize="8">Reassign new reference:</text>
          <text x="454" y="254" fill="#475569" fontSize="8">this.filter = {'{...filter, a:2}'}</text>

          <rect x="640" y="14" width="184" height="270" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="640" y="14" width="184" height="34" rx="12" fill="#059669" />
          <text x="732" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">@wire (Reactive Stream)</text>
          <text x="652" y="72" fill="#065F46" fontSize="8.6" fontWeight="700">@wire(fn, {'{ id: "$recordId" }'})</text>
          <text x="652" y="94" fill="#334155" fontSize="8.4">• Streams LDS / Apex data</text>
          <text x="652" y="114" fill="#334155" fontSize="8.4">• Returns {'{ data, error }'}</text>
          <text x="652" y="134" fill="#334155" fontSize="8.4">• &apos;$&apos; prefix auto-re-runs</text>
          <text x="652" y="154" fill="#334155" fontSize="8.4">  when property changes</text>
          <rect x="652" y="200" width="160" height="68" rx="8" fill="#0B2241" />
          <text x="662" y="222" fill="#93C5FD" fontSize="8.2" fontWeight="700">Wait Guarantee:</text>
          <text x="662" y="240" fill="#FFFFFF" fontSize="7.9">Does NOT fire until &apos;$&apos; param</text>
          <text x="662" y="254" fill="#A7F3D0" fontSize="7.9">is non-undefined!</text>
        </svg>
      </div>
    );
  }

  // 38. LWC Events & Shadow DOM Propagation (19. LWC)
  if (moduleId === 'lwc-custom-events') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 38 · LWC Events (DOM Events, CustomEvent &amp; Shadow DOM Propagation)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Lowercase Event Names · detail Payload · bubbles &amp; composed Scopes
          </span>
        </div>

        <svg viewBox="0 0 840 300" className="w-full h-auto" role="img" aria-label="LWC Events and Shadow DOM Propagation Diagram">
          {/* 3 Propagation Modes */}
          <rect x="16" y="14" width="260" height="208" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="146" y="38" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">
            1. bubbles: false, composed: false
          </text>
          <text x="146" y="54" fill="#047857" fontSize="8.5" fontWeight="700" textAnchor="middle">(DEFAULT — RECOMMENDED)</text>
          <rect x="44" y="70" width="204" height="36" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeDasharray="4 3" />
          <text x="146" y="92" fill="#94A3B8" fontSize="8.6" textAnchor="middle">Grandparent (Does NOT hear)</text>
          <rect x="44" y="118" width="204" height="36" rx="7" fill="#059669" />
          <text x="146" y="140" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">Parent &lt;c-child onpick=...&gt; ✓</text>
          <rect x="64" y="168" width="164" height="34" rx="7" fill="#0B2241" />
          <text x="146" y="189" fill="#A7F3D0" fontSize="8.6" fontWeight="700" textAnchor="middle">Child dispatches &apos;pick&apos;</text>

          <rect x="290" y="14" width="260" height="208" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="420" y="38" fill="#0176D3" fontSize="10" fontWeight="700" textAnchor="middle">
            2. bubbles: true, composed: false
          </text>
          <text x="420" y="54" fill="#1E40AF" fontSize="8.5" fontWeight="700" textAnchor="middle">(INTERNAL SHADOW TREE ONLY)</text>
          <rect x="318" y="70" width="204" height="36" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeDasharray="4 3" />
          <text x="420" y="92" fill="#94A3B8" fontSize="8.6" textAnchor="middle">Grandparent (Stops at Shadow)</text>
          <rect x="318" y="118" width="204" height="36" rx="7" fill="#0176D3" />
          <text x="420" y="140" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">Parent &lt;div onpick=...&gt; ✓</text>
          <rect x="338" y="168" width="164" height="34" rx="7" fill="#0B2241" />
          <text x="420" y="189" fill="#93C5FD" fontSize="8.6" fontWeight="700" textAnchor="middle">Inner element dispatches</text>

          <rect x="564" y="14" width="260" height="208" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="694" y="38" fill="#92400E" fontSize="10" fontWeight="700" textAnchor="middle">
            3. bubbles: true, composed: true
          </text>
          <text x="694" y="54" fill="#B45309" fontSize="8.5" fontWeight="700" textAnchor="middle">(CROSSES SHADOW BOUNDARIES)</text>
          <rect x="592" y="70" width="204" height="36" rx="7" fill="#D97706" />
          <text x="694" y="92" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">Grandparent / Document ✓</text>
          <rect x="592" y="118" width="204" height="36" rx="7" fill="#F59E0B" />
          <text x="694" y="140" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">Parent Host (Retargeted) ✓</text>
          <rect x="612" y="168" width="164" height="34" rx="7" fill="#0B2241" />
          <text x="694" y="189" fill="#FDE68A" fontSize="8.6" fontWeight="700" textAnchor="middle">Deep Child dispatches</text>

          {/* Bottom DOM + Naming Guardrail Strip */}
          <rect x="16" y="236" width="808" height="50" rx="10" fill="#0B2241" />
          <text x="34" y="257" fill="#93C5FD" fontSize="9.2" fontWeight="700">
            DOM &amp; Naming Rules:
          </text>
          <text x="34" y="274" fill="#FFFFFF" fontSize="8.6">
            Lowercase event names only (coursepick → oncoursepick)  |  Read clicked row via event.currentTarget.dataset.id  |  Use LMS for unrelated sibling LWCs
          </text>
        </svg>
      </div>
    );
  }

  // 39. Apex + LWC Integration (19. LWC)
  if (moduleId === 'lwc-apex-integration') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 39 · Apex + LWC Integration (@wire Cacheable Reads vs Imperative DML + Sync)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            with sharing + WITH USER_MODE · AuraHandledException · notifyRecordUpdateAvailable
          </span>
        </div>

        <svg viewBox="0 0 840 310" className="w-full h-auto" role="img" aria-label="Apex and LWC Integration Flow Diagram">
          {/* Top Lane: Reactive @wire */}
          <rect x="16" y="14" width="808" height="122" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="32" y="36" fill="#0176D3" fontSize="10" fontWeight="700">
            PATH A — REACTIVE READS (@wire + @AuraEnabled(cacheable=true))
          </text>

          <rect x="32" y="50" width="220" height="68" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="44" y="70" fill="#0B2241" fontSize="9.2" fontWeight="700">LWC Client (@wire)</text>
          <text x="44" y="88" fill="#334155" fontSize="8.3">@wire(getDeals, {'{ accId: "$recordId" }'})</text>
          <text x="44" y="104" fill="#0176D3" fontSize="8.1">Stores full wiredResult for refreshApex()</text>

          <line x1="252" y1="84" x2="294" y2="84" stroke="#0176D3" strokeWidth="2" />

          <rect x="296" y="50" width="236" height="68" rx="8" fill="#0B2241" />
          <text x="310" y="70" fill="#93C5FD" fontSize="9.2" fontWeight="700">Lightning Client Cache</text>
          <text x="310" y="88" fill="#FFFFFF" fontSize="8.3">Serves cached JSON instantly on repeat views</text>
          <text x="310" y="104" fill="#A7F3D0" fontSize="8.1">Invalidated via refreshApex(wiredResult)</text>

          <line x1="532" y1="84" x2="574" y2="84" stroke="#0176D3" strokeWidth="2" />

          <rect x="576" y="50" width="232" height="68" rx="8" fill="#0176D3" />
          <text x="590" y="70" fill="#FFFFFF" fontSize="9.2" fontWeight="700">Apex @AuraEnabled(cacheable=true)</text>
          <text x="590" y="88" fill="#EFF6FF" fontSize="8.3">public with sharing + WITH USER_MODE</text>
          <text x="590" y="104" fill="#FDE68A" fontSize="8.1" fontWeight="700">NO DML allowed in cacheable=true!</text>

          {/* Bottom Lane: Imperative DML */}
          <rect x="16" y="150" width="808" height="144" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="32" y="172" fill="#065F46" fontSize="10" fontWeight="700">
            PATH B — USER ACTION / DML (Imperative async/await + LDS Cache Sync)
          </text>

          <rect x="32" y="186" width="180" height="88" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="44" y="206" fill="#0B2241" fontSize="9" fontWeight="700">1. Button / Form Submit</text>
          <text x="44" y="224" fill="#334155" fontSize="8.2">this.isSaving = true;</text>
          <text x="44" y="240" fill="#334155" fontSize="8.2">await closeDeal({'{ oppId }'})</text>
          <text x="44" y="258" fill="#475569" fontSize="8">finally {'{ isSaving = false }'}</text>

          <line x1="212" y1="230" x2="234" y2="230" stroke="#059669" strokeWidth="2" />

          <rect x="236" y="186" width="212" height="88" rx="8" fill="#059669" />
          <text x="248" y="206" fill="#FFFFFF" fontSize="9" fontWeight="700">2. Apex @AuraEnabled DML</text>
          <text x="248" y="224" fill="#ECFDF5" fontSize="8.2">update as user opp;</text>
          <text x="248" y="240" fill="#ECFDF5" fontSize="8.2">catch (DmlException ex) →</text>
          <text x="248" y="258" fill="#FDE68A" fontSize="8" fontWeight="700">throw new AuraHandledException()</text>

          <line x1="448" y1="230" x2="470" y2="230" stroke="#059669" strokeWidth="2" />

          <rect x="472" y="186" width="336" height="88" rx="8" fill="#0B2241" />
          <text x="486" y="206" fill="#93C5FD" fontSize="9" fontWeight="700">3. Sync Page Cache + User Feedback</text>
          <text x="486" y="225" fill="#A7F3D0" fontSize="8.2">✓ await notifyRecordUpdateAvailable([{'{ recordId }'}])</text>
          <text x="486" y="242" fill="#FFFFFF" fontSize="8.2">  (Refreshes Highlights Panel &amp; standard Record Details!)</text>
          <text x="486" y="260" fill="#DDD6FE" fontSize="8.2">✓ ShowToastEvent (success / error?.body?.message)</text>
        </svg>
      </div>
    );
  }

  // 40. Sandboxes, Developer Console & VS Code (20. Deployment & Dev Tools)
  if (moduleId === 'adv-dev-tools') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 40 · Sandbox Tiers, Developer Console &amp; VS Code Pro Engineering Setup
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Dev / Dev Pro / Partial / Full · SandboxPostCopy · Apex Replay Debugger
          </span>
        </div>

        <svg viewBox="0 0 840 325" className="w-full h-auto" role="img" aria-label="Sandbox Tiers and Dev Tools Diagram">
          {/* Top: 4 Sandbox Tiers */}
          <rect x="16" y="14" width="194" height="140" rx="11" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="113" y="36" fill="#0176D3" fontSize="10" fontWeight="700" textAnchor="middle">Developer Sandbox</text>
          <text x="113" y="54" fill="#1E40AF" fontSize="8.5" fontWeight="700" textAnchor="middle">200 MB · 1-Day Refresh</text>
          <text x="28" y="78" fill="#0B2241" fontSize="8.5">• Metadata copy ONLY</text>
          <text x="28" y="96" fill="#0B2241" fontSize="8.5">• Zero production records</text>
          <text x="28" y="114" fill="#0B2241" fontSize="8.5">• 1 dev per feature branch</text>
          <text x="28" y="138" fill="#0176D3" fontSize="8.2" fontWeight="700">Use: Coding &amp; Unit Tests</text>

          <rect x="220" y="14" width="194" height="140" rx="11" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="317" y="36" fill="#5B21B6" fontSize="10" fontWeight="700" textAnchor="middle">Developer Pro</text>
          <text x="317" y="54" fill="#6D28D9" fontSize="8.5" fontWeight="700" textAnchor="middle">1 GB · 1-Day Refresh</text>
          <text x="232" y="78" fill="#0B2241" fontSize="8.5">• Metadata copy ONLY</text>
          <text x="232" y="96" fill="#0B2241" fontSize="8.5">• Larger data capacity</text>
          <text x="232" y="114" fill="#0B2241" fontSize="8.5">• Shared integration hub</text>
          <text x="232" y="138" fill="#5B21B6" fontSize="8.2" fontWeight="700">Use: QA &amp; Automated Testing</text>

          <rect x="424" y="14" width="194" height="140" rx="11" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="521" y="36" fill="#92400E" fontSize="10" fontWeight="700" textAnchor="middle">Partial Copy</text>
          <text x="521" y="54" fill="#B45309" fontSize="8.5" fontWeight="700" textAnchor="middle">5 GB · 5-Day Refresh</text>
          <text x="436" y="78" fill="#0B2241" fontSize="8.5">• Metadata + Sample Data</text>
          <text x="436" y="96" fill="#0B2241" fontSize="8.5">• Uses Sandbox Template</text>
          <text x="436" y="114" fill="#0B2241" fontSize="8.5">• Up to 10k rows/object</text>
          <text x="436" y="138" fill="#92400E" fontSize="8.2" fontWeight="700">Use: UAT &amp; Training</text>

          <rect x="628" y="14" width="196" height="140" rx="11" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="726" y="36" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">Full Sandbox</text>
          <text x="726" y="54" fill="#047857" fontSize="8.5" fontWeight="700" textAnchor="middle">100% Data · 29-Day Refresh</text>
          <text x="640" y="78" fill="#0B2241" fontSize="8.5">• Exact Prod data replica</text>
          <text x="640" y="96" fill="#0B2241" fontSize="8.5">• Run SandboxPostCopy</text>
          <text x="640" y="114" fill="#0B2241" fontSize="8.5">  to mask real emails!</text>
          <text x="640" y="138" fill="#065F46" fontSize="8.2" fontWeight="700">Use: Load &amp; Release Staging</text>

          {/* Bottom Left: Developer Console vs Bottom Right: VS Code */}
          <rect x="16" y="172" width="398" height="138" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          <text x="34" y="196" fill="#0B2241" fontSize="10.2" fontWeight="700">
            DEVELOPER CONSOLE (Quick Browser IDE)
          </text>
          <text x="34" y="220" fill="#334155" fontSize="8.9">• Execute Anonymous: Run quick Apex tests &amp; cleanup snippets</text>
          <text x="34" y="240" fill="#334155" fontSize="8.9">• Query Editor: Live SOQL / Tooling API table inspection</text>
          <text x="34" y="260" fill="#334155" fontSize="8.9">• Debug Logs &amp; Checkpoints: Trace SOQL/CPU Limits</text>
          <text x="34" y="284" fill="#B91C1C" fontSize="8.3" fontWeight="700">Caution: No Git history — easy to overwrite teammate edits!</text>

          <rect x="426" y="172" width="398" height="138" rx="12" fill="#0B2241" />
          <text x="444" y="196" fill="#93C5FD" fontSize="10.2" fontWeight="700">
            VS CODE + SALESFORCE EXTENSION PACK (Pro Standard)
          </text>
          <text x="444" y="220" fill="#FFFFFF" fontSize="8.9">• Org Browser &amp; Manifests: Pull/deploy local XML &amp; LWC</text>
          <text x="444" y="240" fill="#FFFFFF" fontSize="8.9">• Apex Replay Debugger: Step breakpoints over downloaded logs</text>
          <text x="444" y="260" fill="#FFFFFF" fontSize="8.9">• PMD Static Scanner + Jest Local Tests + Native Git</text>
          <text x="444" y="284" fill="#A7F3D0" fontSize="8.3" fontWeight="700">Workflow: Authorize Org → Edit Locally → Deploy → Commit PR</text>
        </svg>
      </div>
    );
  }

  // 41. Salesforce CLI & Metadata Architecture (20. Deployment & Dev Tools)
  if (moduleId === 'adv-sfdx') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 41 · Metadata XML Architecture, Decomposed SFDX Source &amp; Salesforce CLI (sf)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Metadata vs Data · force-app/ · package.xml · Scratch Orgs
          </span>
        </div>

        <svg viewBox="0 0 840 315" className="w-full h-auto" role="img" aria-label="Salesforce Metadata Architecture and sf CLI Diagram">
          {/* Left Column: Local SFDX Project */}
          <rect x="16" y="14" width="290" height="286" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="32" y="38" fill="#0176D3" fontSize="10" fontWeight="700">LOCAL SFDX REPOSITORY</text>
          <rect x="32" y="50" width="258" height="106" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="44" y="70" fill="#0B2241" fontSize="9" fontWeight="700">force-app/main/default/ (Decomposed)</text>
          <text x="44" y="88" fill="#334155" fontSize="8.3">├── classes/ (Handler.cls + .cls-meta.xml)</text>
          <text x="44" y="105" fill="#334155" fontSize="8.3">├── triggers/ (OppTrigger.trigger)</text>
          <text x="44" y="122" fill="#334155" fontSize="8.3">├── lwc/ (html, js, css, js-meta.xml)</text>
          <text x="44" y="139" fill="#334155" fontSize="8.3">└── objects/Account/fields/*.field-meta.xml</text>

          <rect x="32" y="166" width="258" height="58" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="44" y="185" fill="#1E40AF" fontSize="8.9" fontWeight="700">manifest/package.xml</text>
          <text x="44" y="203" fill="#475569" fontSize="8.2">Lists exact &lt;types&gt; &amp; &lt;members&gt; to deploy</text>
          <text x="44" y="217" fill="#475569" fontSize="8.2">and retrieve across orgs.</text>

          <rect x="32" y="234" width="258" height="52" rx="8" fill="#FEF3C7" stroke="#D97706" />
          <text x="44" y="253" fill="#92400E" fontSize="8.9" fontWeight="700">.forceignore &amp; sfdx-project.json</text>
          <text x="44" y="271" fill="#78350F" fontSize="8.1">Excludes __tests__ / local files from push</text>

          {/* Center: sf CLI Engine */}
          <rect x="324" y="54" width="192" height="206" rx="12" fill="#0B2241" />
          <text x="420" y="80" fill="#93C5FD" fontSize="10.2" fontWeight="700" textAnchor="middle">SALESFORCE CLI (sf)</text>
          <rect x="338" y="96" width="164" height="36" rx="7" fill="#0176D3" />
          <text x="420" y="118" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">sf org login web</text>
          <rect x="338" y="142" width="164" height="36" rx="7" fill="#7C3AED" />
          <text x="420" y="164" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">sf project retrieve start</text>
          <rect x="338" y="188" width="164" height="36" rx="7" fill="#059669" />
          <text x="420" y="210" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">sf project deploy start</text>
          <text x="420" y="246" fill="#A7F3D0" fontSize="8.1" textAnchor="middle">sf apex run test --test-level</text>

          <line x1="306" y1="157" x2="324" y2="157" stroke="#0176D3" strokeWidth="2.5" />
          <line x1="516" y1="157" x2="534" y2="157" stroke="#059669" strokeWidth="2.5" />

          {/* Right Column: Orgs & Metadata vs Data */}
          <rect x="536" y="14" width="288" height="162" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="552" y="38" fill="#065F46" fontSize="10" fontWeight="700">TARGET ENVIRONMENTS</text>
          <rect x="552" y="50" width="256" height="52" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="564" y="70" fill="#065F46" fontSize="8.8" fontWeight="700">Scratch Orgs (Ephemeral, 7–30 Days)</text>
          <text x="564" y="88" fill="#475569" fontSize="8.1">Spun up from project-scratch-def.json</text>
          <rect x="552" y="112" width="256" height="50" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="564" y="132" fill="#0B2241" fontSize="8.8" fontWeight="700">Sandboxes &amp; Production</text>
          <text x="564" y="149" fill="#475569" fontSize="8.1">Target via --target-org uat / prod</text>

          <rect x="536" y="188" width="288" height="112" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="552" y="210" fill="#5B21B6" fontSize="9.8" fontWeight="700">METADATA vs DATA RULE</text>
          <text x="552" y="234" fill="#0B2241" fontSize="8.6">• Metadata = Schema, Flows, Apex, LWC</text>
          <text x="552" y="254" fill="#0B2241" fontSize="8.6">  (Moved by sf deploy / Change Sets)</text>
          <text x="552" y="276" fill="#5B21B6" fontSize="8.6">• Data = Records (Account, Contact)</text>
          <text x="552" y="292" fill="#475569" fontSize="8.1">  (Moved by Data Loader / sf data import)</text>
        </svg>
      </div>
    );
  }

  // 42. Version Control & Git Basics Workflow (20. Deployment & Dev Tools)
  if (moduleId === 'adv-git') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 42 · Version Control, Git Basics &amp; Pull Request Branching Flow
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            clone · checkout -b · add / commit · pull · push · PR Review
          </span>
        </div>

        <svg viewBox="0 0 840 300" className="w-full h-auto" role="img" aria-label="Git Branching and Salesforce Pull Request Workflow Diagram">
          {/* Main branch track */}
          <rect x="16" y="18" width="808" height="72" rx="12" fill="#0B2241" />
          <text x="34" y="42" fill="#93C5FD" fontSize="10" fontWeight="700">main BRANCH (Protected Production Source of Truth)</text>
          <line x1="60" y1="66" x2="770" y2="66" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="80" cy="66" r="9" fill="#0176D3" stroke="#FFFFFF" strokeWidth="2" />
          <text x="80" y="83" fill="#CBD5E1" fontSize="7.8" textAnchor="middle">v1.0 Prod</text>
          <circle cx="320" cy="66" r="9" fill="#0176D3" stroke="#FFFFFF" strokeWidth="2" />
          <text x="320" y="83" fill="#CBD5E1" fontSize="7.8" textAnchor="middle">git pull</text>
          <circle cx="720" cy="66" r="10" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
          <text x="720" y="83" fill="#A7F3D0" fontSize="8" fontWeight="700" textAnchor="middle">PR Merged ✓</text>

          {/* Feature branch curve */}
          <path d="M 80 75 Q 110 140 165 140 L 620 140 Q 675 140 715 75" fill="none" stroke="#7C3AED" strokeWidth="3" />

          {/* Steps along feature branch */}
          <rect x="108" y="114" width="136" height="54" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="176" y="135" fill="#5B21B6" fontSize="8.8" fontWeight="700" textAnchor="middle">1. checkout -b</text>
          <text x="176" y="153" fill="#334155" fontSize="8" textAnchor="middle">feat/ticket-42</text>

          <rect x="260" y="114" width="142" height="54" rx="8" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="331" y="135" fill="#0176D3" fontSize="8.8" fontWeight="700" textAnchor="middle">2. sf retrieve</text>
          <text x="331" y="153" fill="#334155" fontSize="8" textAnchor="middle">Pull Sandbox XML</text>

          <rect x="418" y="114" width="142" height="54" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="489" y="135" fill="#065F46" fontSize="8.8" fontWeight="700" textAnchor="middle">3. add + commit</text>
          <text x="489" y="153" fill="#334155" fontSize="8" textAnchor="middle">git status &amp; snapshot</text>

          <rect x="576" y="114" width="148" height="54" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="650" y="135" fill="#92400E" fontSize="8.8" fontWeight="700" textAnchor="middle">4. push &amp; Open PR</text>
          <text x="650" y="153" fill="#334155" fontSize="8" textAnchor="middle">Review + CI Validate</text>

          {/* Bottom Cards: Merge Conflict & .gitignore */}
          <rect x="16" y="188" width="398" height="98" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="34" y="210" fill="#5B21B6" fontSize="9.8" fontWeight="700">RESOLVING XML MERGE CONFLICTS</text>
          <text x="34" y="232" fill="#334155" fontSize="8.6">1. Run git pull origin main into feature branch</text>
          <text x="34" y="250" fill="#334155" fontSize="8.6">2. Inspect &lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD markers in VS Code XML</text>
          <text x="34" y="268" fill="#059669" fontSize="8.5" fontWeight="700">3. Keep valid blocks, test deploy to Sandbox, then commit!</text>

          <rect x="426" y="188" width="398" height="98" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="444" y="210" fill="#B91C1C" fontSize="9.8" fontWeight="700">SECURITY: .gitignore MUST EXCLUDE</text>
          <text x="444" y="232" fill="#7F1D1D" fontSize="8.6">• .sf/ &amp; .sfdx/ local org auth caches</text>
          <text x="444" y="250" fill="#7F1D1D" fontSize="8.6">• node_modules/, coverage/, *.log, .env</text>
          <text x="444" y="268" fill="#7F1D1D" fontSize="8.5" fontWeight="700">• Never commit sfdx-auth-url tokens or private .key files!</text>
        </svg>
      </div>
    );
  }

  // 43. Deployment Methods & Common Deployment Errors (20. Deployment & Dev Tools)
  if (moduleId === 'adv-deployment') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 43 · Deployment Pipelines (Change Sets vs sf CLI Quick Deploy) &amp; Deployment Errors
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Validate + 10-Day Quick Deploy · destructiveChangesPost.xml · Top 5 Error Fixes
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="Deployment Methods and Error Troubleshooting Diagram">
          {/* Left Card: Change Sets */}
          <rect x="16" y="14" width="396" height="148" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="34" y="38" fill="#92400E" fontSize="10.2" fontWeight="700">
            CHANGE SETS (Outbound → Inbound UI)
          </text>
          <text x="34" y="60" fill="#0B2241" fontSize="8.9">✓ Point-and-click between connected Orgs</text>
          <text x="34" y="80" fill="#0B2241" fontSize="8.9">✓ &quot;Add Dependencies&quot; checks linked metadata</text>
          <text x="34" y="102" fill="#B91C1C" fontSize="8.8">✗ NO Git history or PR code diffs</text>
          <text x="34" y="122" fill="#B91C1C" fontSize="8.8">✗ CANNOT delete old fields/classes</text>
          <text x="34" y="142" fill="#78350F" fontSize="8.3">Requires Deployment Settings Inbound Allow</text>

          {/* Right Card: sf CLI + DevOps Center */}
          <rect x="428" y="14" width="396" height="148" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="446" y="38" fill="#065F46" fontSize="10.2" fontWeight="700">
            SF CLI / DEVOPS CENTER (Pro Release)
          </text>
          <text x="446" y="60" fill="#0B2241" fontSize="8.9">✓ Git-backed across ANY org + delta diffs</text>
          <text x="446" y="80" fill="#0B2241" fontSize="8.9">✓ Validate (Check-Only) → 10-Day Quick Deploy</text>
          <text x="446" y="102" fill="#0B2241" fontSize="8.9">✓ Deletes metadata via destructiveChangesPost.xml</text>
          <text x="446" y="124" fill="#065F46" fontSize="8.6" fontWeight="700">Pre-Deploy: Create Labels · Post-Deploy: Perm Sets</text>
          <text x="446" y="144" fill="#047857" fontSize="8.2">Command: sf project deploy quick --job-id 0Af...</text>

          {/* Bottom Panel: Top 5 Deployment Errors & Fixes */}
          <rect x="16" y="176" width="808" height="150" rx="12" fill="#0B2241" />
          <text x="34" y="200" fill="#93C5FD" fontSize="10.5" fontWeight="700">
            TOP 5 DEPLOYMENT ERRORS &amp; EXACT PRODUCTION FIXES
          </text>

          <text x="34" y="224" fill="#FCA5A5" fontSize="8.8" fontWeight="700">1. Code Coverage &lt; 75% / 0% Trigger</text>
          <text x="275" y="224" fill="#E2E8F0" fontSize="8.8">→ Add bulk @isTest + Assert checks; deploy Tests in same run</text>

          <text x="34" y="246" fill="#FCA5A5" fontSize="8.8" fontWeight="700">2. Variable / Field Does Not Exist</text>
          <text x="275" y="246" fill="#E2E8F0" fontSize="8.8">→ Missing dependency! Include Custom Field / Helper Class in bundle</text>

          <text x="34" y="268" fill="#FCA5A5" fontSize="8.8" fontWeight="700">3. Profile Missing CRUD / FLS</text>
          <text x="275" y="268" fill="#E2E8F0" fontSize="8.8">→ Deploy Permission Sets instead of monolithic Profiles</text>

          <text x="34" y="290" fill="#FCA5A5" fontSize="8.8" fontWeight="700">4. FIELD_INTEGRITY_EXCEPTION</text>
          <text x="275" y="290" fill="#E2E8F0" fontSize="8.8">→ Remove hardcoded Sandbox 012... IDs; query by DeveloperName</text>

          <text x="34" y="312" fill="#FCA5A5" fontSize="8.8" fontWeight="700">5. Flow Deploys as Inactive</text>
          <text x="275" y="312" fill="#E2E8F0" fontSize="8.8">→ Enable &quot;Deploy processes &amp; flows as active&quot; + Flow Test</text>
        </svg>
      </div>
    );
  }

  // 44. PD1 Trailhead Blueprint & Scenario Question Decoder (21. PD1 Exam Prep)
  if (moduleId === 'adv-pd1-trailhead-practice') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 44 · PD1 Exam Blueprint, Trailhead Superbadges &amp; 4-Filter Question Decoder
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            60 Scored Questions · 105 Minutes · 68% Passing Score (41/60)
          </span>
        </div>

        <svg viewBox="0 0 840 325" className="w-full h-auto" role="img" aria-label="PD1 Exam Blueprint and Scenario Decoder Diagram">
          {/* Top Bar: 4 Official Exam Weights */}
          <rect x="16" y="14" width="808" height="100" rx="12" fill="#0B2241" />
          <text x="34" y="36" fill="#93C5FD" fontSize="10" fontWeight="700">
            OFFICIAL PD1 EXAM DOMAIN WEIGHTS + TRAILHEAD SUPERBADGES
          </text>

          <rect x="34" y="48" width="230" height="52" rx="8" fill="#0176D3" />
          <text x="149" y="69" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">Process Automation &amp; Logic: 30%</text>
          <text x="149" y="88" fill="#DBEAFE" fontSize="8.1" textAnchor="middle">Apex · Triggers · SOQL · Flow · Async</text>

          <rect x="274" y="48" width="194" height="52" rx="8" fill="#7C3AED" />
          <text x="371" y="69" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">User Interface (LWC): 25%</text>
          <text x="371" y="88" fill="#EDE9FE" fontSize="8.1" textAnchor="middle">@wire · LDS · Events · Apex + LWC</text>

          <rect x="478" y="48" width="174" height="52" rx="8" fill="#059669" />
          <text x="565" y="69" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">Dev Fundamentals: 23%</text>
          <text x="565" y="88" fill="#ECFDF5" fontSize="8.1" textAnchor="middle">Data Model · Security · Order</text>

          <rect x="662" y="48" width="146" height="52" rx="8" fill="#D97706" />
          <text x="735" y="69" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">Test &amp; Deploy: 22%</text>
          <text x="735" y="88" fill="#FEF3C7" fontSize="8.1" textAnchor="middle">@isTest · Mocks · sf CLI</text>

          {/* Middle: 4-Filter PD1 Scenario Decoder */}
          <rect x="16" y="130" width="808" height="106" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="34" y="152" fill="#0176D3" fontSize="10" fontWeight="700">
            4-FILTER PD1 SCENARIO QUESTION DECODER (RUN ON EVERY OPTION)
          </text>

          <rect x="34" y="164" width="178" height="58" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="123" y="184" fill="#0B2241" fontSize="9" fontWeight="700" textAnchor="middle">1. Declarative First?</text>
          <text x="123" y="203" fill="#475569" fontSize="8" textAnchor="middle">Formula / RUS / Before Flow?</text>

          <line x1="212" y1="193" x2="232" y2="193" stroke="#0176D3" strokeWidth="2" />

          <rect x="234" y="164" width="178" height="58" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="323" y="184" fill="#0B2241" fontSize="9" fontWeight="700" textAnchor="middle">2. Timing &amp; Context?</text>
          <text x="323" y="203" fill="#475569" fontSize="8" textAnchor="middle">Before vs After · Sync vs Async</text>

          <line x1="412" y1="193" x2="432" y2="193" stroke="#0176D3" strokeWidth="2" />

          <rect x="434" y="164" width="178" height="58" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="523" y="184" fill="#0B2241" fontSize="9" fontWeight="700" textAnchor="middle">3. Governor Safe?</text>
          <text x="523" y="203" fill="#475569" fontSize="8" textAnchor="middle">Zero SOQL/DML in loops?</text>

          <line x1="612" y1="193" x2="632" y2="193" stroke="#0176D3" strokeWidth="2" />

          <rect x="634" y="164" width="174" height="58" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="721" y="184" fill="#0B2241" fontSize="9" fontWeight="700" textAnchor="middle">4. Security &amp; Tests?</text>
          <text x="721" y="203" fill="#475569" fontSize="8" textAnchor="middle">with sharing · 75% Assert</text>

          {/* Bottom Strip: Trailhead & Distractor Elimination */}
          <rect x="16" y="250" width="398" height="62" rx="10" fill="#ECFDF5" stroke="#059669" />
          <text x="32" y="272" fill="#065F46" fontSize="9.2" fontWeight="700">Trailhead Superbadges to Build:</text>
          <text x="32" y="293" fill="#0B2241" fontSize="8.5">Apex Specialist · Process Automation · LWC Specialist</text>

          <rect x="426" y="250" width="398" height="62" rx="10" fill="#FEF2F2" stroke="#DC2626" />
          <text x="442" y="272" fill="#B91C1C" fontSize="9.2" fontWeight="700">Instant-Eliminate Distractors:</text>
          <text x="442" y="293" fill="#7F1D1D" fontSize="8.5">Workflow Rules · Process Builder · SeeAllData=true · Loop SOQL</text>
        </svg>
      </div>
    );
  }

  // 45. PD1 Scenarios: Flow, Security, Data Management & Automation (21. PD1 Exam Prep)
  if (moduleId === 'adv-pd1-scenarios-flow-sec') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 45 · PD1 Scenario Playbook (Flow, Security, Data Management &amp; Automation)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Exact Exam Decision Rules Across All 4 Scenario Categories
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="PD1 Flow Security Data and Automation Scenarios Diagram">
          {/* Quadrant 1: Flow Scenarios */}
          <rect x="16" y="14" width="398" height="148" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="34" y="38" fill="#0176D3" fontSize="10.2" fontWeight="700">1. FLOW SCENARIOS</text>
          <text x="34" y="60" fill="#0B2241" fontSize="8.8">• Same-record field update → Before-Save Flow (Step #5)</text>
          <text x="34" y="80" fill="#0B2241" fontSize="8.8">• Child records / Email → After-Save Flow (Step #14)</text>
          <text x="34" y="100" fill="#0B2241" fontSize="8.8">• External HTTP Callout → Flow Async Path + Fault Path</text>
          <rect x="34" y="114" width="362" height="36" rx="7" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="46" y="136" fill="#B91C1C" fontSize="8.4" fontWeight="700">
            Loop Rule: Assign to Collection inside Loop → ONE Update after Loop!
          </text>

          {/* Quadrant 2: Security Scenarios */}
          <rect x="426" y="14" width="398" height="148" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="444" y="38" fill="#5B21B6" fontSize="10.2" fontWeight="700">2. SECURITY SCENARIOS</text>
          <text x="444" y="60" fill="#0B2241" fontSize="8.8">• Hide peer records → OWD = Private (+ Role / Sharing Rules)</text>
          <text x="444" y="80" fill="#0B2241" fontSize="8.8">• Subtract 1 perm from PSG → Muting Permission Set</text>
          <text x="444" y="100" fill="#0B2241" fontSize="8.8">• Record Sharing in Apex → public with sharing class</text>
          <rect x="444" y="114" width="362" height="36" rx="7" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="456" y="136" fill="#5B21B6" fontSize="8.4" fontWeight="700">
            CRUD &amp; FLS in Apex: WITH USER_MODE / stripInaccessible()!
          </text>

          {/* Quadrant 3: Data Management Scenarios */}
          <rect x="16" y="178" width="398" height="148" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="34" y="202" fill="#065F46" fontSize="10.2" fontWeight="700">3. DATA MANAGEMENT SCENARIOS</text>
          <text x="34" y="224" fill="#0B2241" fontSize="8.8">• &lt;= 50,000 rows + simple dedupe → Data Import Wizard</text>
          <text x="34" y="244" fill="#0B2241" fontSize="8.8">• 50k–5M+ rows / Delete / Recycle Bin → Data Loader</text>
          <text x="34" y="264" fill="#0B2241" fontSize="8.8">• Parent-Child CSV without IDs → Upsert + External ID</text>
          <rect x="34" y="278" width="362" height="36" rx="7" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="46" y="300" fill="#065F46" fontSize="8.4" fontWeight="700">
            Excel VLOOKUP Trap: Use 18-char CASESAFEID(Id) formula!
          </text>

          {/* Quadrant 4: Automation & Order Scenarios */}
          <rect x="426" y="178" width="398" height="148" rx="12" fill="#0B2241" />
          <text x="444" y="202" fill="#93C5FD" fontSize="10.2" fontWeight="700">4. AUTOMATION &amp; ORDER OF EXECUTION</text>
          <text x="444" y="224" fill="#FFFFFF" fontSize="8.7">Order: Before Trigger (#3) → Sys Val (#4) → Before Flow (#5)</text>
          <text x="444" y="244" fill="#FFFFFF" fontSize="8.7">→ Custom Validation (#6) → Save (#7) → After Trigger (#8)</text>
          <text x="444" y="264" fill="#A7F3D0" fontSize="8.7">→ After Flow (#14) → Roll-Up Summary (#16) → Commit (#20)</text>
          <rect x="444" y="278" width="362" height="36" rx="7" fill="#1E3A8A" />
          <text x="456" y="300" fill="#FDE68A" fontSize="8.3" fontWeight="700">
            Need after undelete, O(1) Maps, or partial saves? → Apex Trigger!
          </text>
        </svg>
      </div>
    );
  }

  // 46. PD1 SOQL, Apex, Triggers, Async & LWC Practice Matrix (21. PD1 Exam Prep)
  if (moduleId === 'adv-pd1-soql-apex-practice') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 46 · PD1 Code &amp; Query Trace Matrix (SOQL/SOSL, Triggers, Async &amp; LWC)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            High-Frequency PD1 Programmatic Patterns &amp; Runtime Traps
          </span>
        </div>

        <svg viewBox="0 0 840 325" className="w-full h-auto" role="img" aria-label="PD1 SOQL Apex Triggers and LWC Practice Matrix Diagram">
          {/* Card 1: SOQL / SOSL */}
          <rect x="16" y="14" width="398" height="140" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="34" y="36" fill="#0176D3" fontSize="10" fontWeight="700">SOQL &amp; SOSL PRACTICE TRAPS</text>
          <text x="34" y="58" fill="#0B2241" fontSize="8.7">• Child → Parent: SELECT Course__r.Name FROM Enroll__c</text>
          <text x="34" y="78" fill="#0B2241" fontSize="8.7">• Parent → Child: (SELECT Id FROM Contacts) plural __r!</text>
          <text x="34" y="98" fill="#0B2241" fontSize="8.7">• GROUP BY + HAVING → Returns List&lt;AggregateResult&gt;</text>
          <text x="34" y="118" fill="#0B2241" fontSize="8.7">• SOSL: FIND {'{Acme*}'} RETURNING Account, Contact</text>
          <text x="34" y="138" fill="#1E40AF" fontSize="8.2" fontWeight="700">Query into List&lt;SObject&gt; to avoid QueryException on 0 rows!</text>

          {/* Card 2: Trigger & Async */}
          <rect x="426" y="14" width="398" height="140" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="444" y="36" fill="#065F46" fontSize="10" fontWeight="700">TRIGGER &amp; ASYNC APEX TRAPS</text>
          <text x="444" y="58" fill="#0B2241" fontSize="8.7">• before insert: Trigger.newMap is NULL (no IDs yet!)</text>
          <text x="444" y="78" fill="#0B2241" fontSize="8.7">• Bulkify: Set&lt;Id&gt; + Map&lt;Id, Parent&gt; + Recursion Set&lt;Id&gt;</text>
          <text x="444" y="98" fill="#0B2241" fontSize="8.7">• DML before Http().send() → CalloutException!</text>
          <text x="444" y="118" fill="#0B2241" fontSize="8.7">• Trigger Callout → Queueable (Database.AllowsCallouts)</text>
          <text x="444" y="138" fill="#065F46" fontSize="8.2" fontWeight="700">Queueable beats @future (accepts SObjects &amp; chains!)</text>

          {/* Card 3: Testing */}
          <rect x="16" y="170" width="398" height="140" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="34" y="192" fill="#92400E" fontSize="10" fontWeight="700">APEX TESTING &amp; COVERAGE TRAPS</text>
          <text x="34" y="214" fill="#0B2241" fontSize="8.7">• @TestSetup creates shared synthetic data once/class</text>
          <text x="34" y="234" fill="#0B2241" fontSize="8.7">• startTest()/stopTest() resets limits &amp; flushes Async</text>
          <text x="34" y="254" fill="#0B2241" fontSize="8.7">• System.runAs(user) tests sharing &amp; avoids Mixed DML</text>
          <text x="34" y="274" fill="#0B2241" fontSize="8.7">• Test.setMock(HttpCalloutMock.class, ...) before startTest</text>
          <text x="34" y="294" fill="#92400E" fontSize="8.2" fontWeight="700">Prod Gate: &gt;= 75% Total Apex + &gt; 0% Every Trigger!</text>

          {/* Card 4: LWC */}
          <rect x="426" y="170" width="398" height="140" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="444" y="192" fill="#5B21B6" fontSize="10" fontWeight="700">LWC &amp; APEX INTEGRATION TRAPS</text>
          <text x="444" y="214" fill="#0B2241" fontSize="8.7">• @wire requires @AuraEnabled(cacheable=true) — NO DML!</text>
          <text x="444" y="234" fill="#0B2241" fontSize="8.7">• refreshApex() takes full wired result, NOT result.data!</text>
          <text x="444" y="254" fill="#0B2241" fontSize="8.7">• Imperative DML → call notifyRecordUpdateAvailable()</text>
          <text x="444" y="274" fill="#0B2241" fontSize="8.7">• CustomEvent name strictly lowercase (bubbles: false default)</text>
          <text x="444" y="294" fill="#5B21B6" fontSize="8.2" fontWeight="700">Return user-friendly errors via AuraHandledException!</text>
        </svg>
      </div>
    );
  }

  // 47. PD1 Final 11-Pillar Complete Revision Map (21. PD1 Exam Prep)
  if (moduleId === 'adv-pd1-revision') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 47 · Complete PD1 Revision Map (All 11 Declarative &amp; Developer Pillars)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Security · Objects · Relationships · Automation · Flow · Data · Reports · Clouds · Apex · SOQL/SOSL
          </span>
        </div>

        <svg viewBox="0 0 840 350" className="w-full h-auto" role="img" aria-label="Complete PD1 Final Revision Cheat Sheet Diagram">
          {/* Column 1: Security, Objects, Relationships, Data Mgmt */}
          <rect x="16" y="14" width="260" height="252" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="14" width="260" height="34" rx="12" fill="#0176D3" />
          <text x="146" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">
            PART 1: DATA &amp; SECURITY
          </text>

          <text x="28" y="68" fill="#0176D3" fontSize="8.8" fontWeight="700">Security (4 Layers):</text>
          <text x="28" y="84" fill="#0B2241" fontSize="8.1">Org IP/Session → Profile/PermSet/Muting</text>
          <text x="28" y="98" fill="#0B2241" fontSize="8.1">→ FLS → OWD/Role/Sharing Rules</text>

          <text x="28" y="122" fill="#0176D3" fontSize="8.8" fontWeight="700">Objects &amp; Relationships:</text>
          <text x="28" y="138" fill="#0B2241" fontSize="8.1">Std/Custom (__c) · Formula · Record Types</text>
          <text x="28" y="152" fill="#0B2241" fontSize="8.1">Lookup vs M-D (RUS + Cascade, Max 2)</text>
          <text x="28" y="166" fill="#0B2241" fontSize="8.1">Junction (M:N) · Self · External (__x)</text>

          <text x="28" y="190" fill="#0176D3" fontSize="8.8" fontWeight="700">Data Management:</text>
          <text x="28" y="206" fill="#0B2241" fontSize="8.1">Import Wizard (&lt;=50k) vs Loader (5M+)</text>
          <text x="28" y="220" fill="#0B2241" fontSize="8.1">Matching + Duplicate Rules · Upsert</text>
          <text x="28" y="234" fill="#0B2241" fontSize="8.1">CSV · Export/Backup · CASESAFEID</text>

          {/* Column 2: Automation, Flow, Reports, Sales & Service Cloud */}
          <rect x="290" y="14" width="260" height="252" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="290" y="14" width="260" height="34" rx="12" fill="#059669" />
          <text x="420" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">
            PART 2: FLOW, REPORTS &amp; CLOUDS
          </text>

          <text x="302" y="68" fill="#065F46" fontSize="8.8" fontWeight="700">Automation &amp; Flow:</text>
          <text x="302" y="84" fill="#0B2241" fontSize="8.1">Validation Rules · Approvals · Flow Only</text>
          <text x="302" y="98" fill="#0B2241" fontSize="8.1">Before-Save vs After-Save · Screen/Sched</text>
          <text x="302" y="112" fill="#0B2241" fontSize="8.1">Loop + Collection Var · Fault Paths</text>

          <text x="302" y="136" fill="#065F46" fontSize="8.8" fontWeight="700">Reports &amp; Dashboards:</text>
          <text x="302" y="152" fill="#0B2241" fontSize="8.1">Tabular / Summary / Matrix / Joined</text>
          <text x="302" y="166" fill="#0B2241" fontSize="8.1">Dashboards · Dynamic Running User</text>

          <text x="302" y="190" fill="#065F46" fontSize="8.8" fontWeight="700">Sales &amp; Service Clouds:</text>
          <text x="302" y="206" fill="#0B2241" fontSize="8.1">Lead → Convert → Acct+Con+Opp → Quote</text>
          <text x="302" y="220" fill="#0B2241" fontSize="8.1">Products &amp; Price Books · Campaigns</text>
          <text x="302" y="234" fill="#0B2241" fontSize="8.1">Case → Assign/Queue/Escalate → Omni</text>

          {/* Column 3: Apex Basics, SOQL/SOSL, Limits */}
          <rect x="564" y="14" width="260" height="252" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="564" y="14" width="260" height="34" rx="12" fill="#7C3AED" />
          <text x="694" y="36" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">
            PART 3: APEX &amp; SOQL/SOSL
          </text>

          <text x="576" y="68" fill="#5B21B6" fontSize="8.8" fontWeight="700">Apex Basics &amp; Database:</text>
          <text x="576" y="84" fill="#0B2241" fontSize="8.1">Types (null default) · List / Set / Map</text>
          <text x="576" y="98" fill="#0B2241" fontSize="8.1">OOP Classes · try/catch · with sharing</text>
          <text x="576" y="112" fill="#0B2241" fontSize="8.1">Bulk Triggers + Database.*(allOrNone)</text>

          <text x="576" y="136" fill="#5B21B6" fontSize="8.8" fontWeight="700">SOQL vs SOSL:</text>
          <text x="576" y="152" fill="#0B2241" fontSize="8.1">SOQL: 1 Object + __r + GROUP BY/HAVING</text>
          <text x="576" y="166" fill="#0B2241" fontSize="8.1">SOSL: Multi-object FIND ... RETURNING</text>

          <text x="576" y="190" fill="#5B21B6" fontSize="8.8" fontWeight="700">Testing, LWC &amp; CLI:</text>
          <text x="576" y="206" fill="#0B2241" fontSize="8.1">@isTest (75%+) · start/stopTest · Mock</text>
          <text x="576" y="220" fill="#0B2241" fontSize="8.1">@api / @wire / CustomEvent / LDS</text>
          <text x="576" y="234" fill="#0B2241" fontSize="8.1">sf deploy validate · Quick Deploy · Git</text>

          {/* Bottom Sync Governor Limits Strip */}
          <rect x="16" y="280" width="808" height="56" rx="12" fill="#0B2241" />
          <text x="34" y="302" fill="#93C5FD" fontSize="9.5" fontWeight="700">
            FINAL EXAM NUMBERS TO MEMORIZE:
          </text>
          <text x="34" y="321" fill="#FFFFFF" fontSize="8.9">
            Sync: 100 SOQL · 150 DML · 50k SOQL Rows · 10k DML Rows · 10s CPU   |   Async: 200 SOQL · 60s CPU   |   Coverage: 75% Org + &gt;0% Trigger
          </text>
        </svg>
      </div>
    );
  }

  // 48. Prompt Builder Introduction & Template Lifecycle (1-2)
  if (moduleId === 'pb-intro-ai') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 48 · Prompt Builder Architecture, Versioning &amp; vs Agentforce
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            CRM Grounding → Einstein Trust Layer → LLM → Reusable Prompt Templates
          </span>
        </div>

        <svg viewBox="0 0 840 330" className="w-full h-auto" role="img" aria-label="Prompt Builder Architecture and Versioning Diagram">
          {/* Top Pipeline */}
          <rect x="16" y="14" width="180" height="86" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="106" y="36" fill="#0176D3" fontSize="10" fontWeight="700" textAnchor="middle">1. CRM INVOKER</text>
          <text x="106" y="54" fill="#0B2241" fontSize="8.8" textAnchor="middle">Sales Rep · Flow · Apex</text>
          <text x="106" y="70" fill="#475569" fontSize="8.2" textAnchor="middle">Dynamic Form / Email Composer</text>
          <text x="106" y="86" fill="#0176D3" fontSize="8.2" fontWeight="600" textAnchor="middle">Passes Record / Text Inputs</text>

          <line x1="196" y1="57" x2="220" y2="57" stroke="#0176D3" strokeWidth="2" />
          <polygon points="218,52 227,57 218,62" fill="#0176D3" />

          <rect x="228" y="14" width="190" height="86" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="323" y="36" fill="#5B21B6" fontSize="10" fontWeight="700" textAnchor="middle">2. PROMPT TEMPLATE</text>
          <text x="323" y="54" fill="#0B2241" fontSize="8.8" textAnchor="middle">Instructions + Merge Fields</text>
          <text x="323" y="70" fill="#475569" fontSize="8.2" textAnchor="middle">{'{!$Input:...}'} + Flow / Apex</text>
          <text x="323" y="86" fill="#7C3AED" fontSize="8.2" fontWeight="600" textAnchor="middle">Active Version Only (v2)</text>

          <line x1="418" y1="57" x2="442" y2="57" stroke="#059669" strokeWidth="2" />
          <polygon points="440,52 449,57 440,62" fill="#059669" />

          <rect x="450" y="14" width="184" height="86" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="542" y="36" fill="#065F46" fontSize="10" fontWeight="700" textAnchor="middle">3. TRUST LAYER</text>
          <text x="542" y="54" fill="#0B2241" fontSize="8.8" textAnchor="middle">FLS Check + PII Masking</text>
          <text x="542" y="70" fill="#475569" fontSize="8.2" textAnchor="middle">Zero Data Retention Gateway</text>
          <text x="542" y="86" fill="#059669" fontSize="8.2" fontWeight="600" textAnchor="middle">Toxicity Score + Demask</text>

          <line x1="634" y1="57" x2="658" y2="57" stroke="#D97706" strokeWidth="2" />
          <polygon points="656,52 665,57 656,62" fill="#D97706" />

          <rect x="666" y="14" width="158" height="86" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="745" y="36" fill="#92400E" fontSize="10" fontWeight="700" textAnchor="middle">4. LLM &amp; OUTPUT</text>
          <text x="745" y="54" fill="#0B2241" fontSize="8.8" textAnchor="middle">OpenAI / Anthropic / BYO</text>
          <text x="745" y="70" fill="#475569" fontSize="8.2" textAnchor="middle">Grounded Email / Field / JSON</text>
          <text x="745" y="86" fill="#92400E" fontSize="8.2" fontWeight="600" textAnchor="middle">Human Review or Flow Save</text>

          {/* Left Bottom: Prompt Builder vs Agentforce */}
          <rect x="16" y="120" width="400" height="194" rx="12" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="120" width="400" height="32" rx="12" fill="#0B2241" />
          <text x="216" y="140" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
            PROMPT BUILDER vs AGENTFORCE (COPILOT)
          </text>
          <text x="32" y="172" fill="#0176D3" fontSize="9.2" fontWeight="700">Prompt Builder (Content Engine)</text>
          <text x="32" y="189" fill="#334155" fontSize="8.4">• Designs single-purpose reusable Prompt Templates</text>
          <text x="32" y="205" fill="#334155" fontSize="8.4">• Triggered by Email UI, Field button, Flow, Apex, or Agent</text>
          <text x="32" y="221" fill="#334155" fontSize="8.4">• Standard (locked base) vs Custom (built from scratch)</text>

          <line x1="32" y1="234" x2="398" y2="234" stroke="#E2E8F0" strokeWidth="1" />
          <text x="32" y="253" fill="#5B21B6" fontSize="9.2" fontWeight="700">Agentforce (Autonomous Agent)</text>
          <text x="32" y="270" fill="#334155" fontSize="8.4">• Atlas Reasoning Engine orchestrates multi-turn chat</text>
          <text x="32" y="286" fill="#334155" fontSize="8.4">• Picks Topics &amp; chains Flows, Apex, and Prompt Actions</text>
          <text x="32" y="302" fill="#059669" fontSize="8.4" fontWeight="600">• Rule: Prompt Templates power Agentforce Actions!</text>

          {/* Right Bottom: Versioning Lifecycle */}
          <rect x="430" y="120" width="394" height="194" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="430" y="120" width="394" height="32" rx="12" fill="#5B21B6" />
          <text x="627" y="140" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
            TEMPLATE VERSIONING &amp; ACTIVATION RULE
          </text>

          <rect x="448" y="168" width="108" height="58" rx="8" fill="#F1F5F9" stroke="#94A3B8" />
          <text x="502" y="189" fill="#475569" fontSize="9.5" fontWeight="700" textAnchor="middle">Version 1</text>
          <text x="502" y="206" fill="#64748B" fontSize="8.3" textAnchor="middle">Status: Inactive</text>
          <text x="502" y="219" fill="#64748B" fontSize="7.8" textAnchor="middle">(Archived History)</text>

          <line x1="556" y1="197" x2="576" y2="197" stroke="#64748B" strokeWidth="1.8" />
          <polygon points="574,193 581,197 574,201" fill="#64748B" />

          <rect x="582" y="168" width="112" height="58" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="638" y="189" fill="#065F46" fontSize="9.5" fontWeight="700" textAnchor="middle">Version 2</text>
          <text x="638" y="206" fill="#059669" fontSize="8.3" fontWeight="700" textAnchor="middle">Status: ACTIVE</text>
          <text x="638" y="219" fill="#047857" fontSize="7.8" textAnchor="middle">(Live in UI &amp; Flow)</text>

          <line x1="694" y1="197" x2="714" y2="197" stroke="#64748B" strokeWidth="1.8" />
          <polygon points="712,193 719,197 712,201" fill="#64748B" />

          <rect x="720" y="168" width="88" height="58" rx="8" fill="#FFFBEB" stroke="#F59E0B" />
          <text x="764" y="189" fill="#92400E" fontSize="9.5" fontWeight="700" textAnchor="middle">Draft v3</text>
          <text x="764" y="206" fill="#B45309" fontSize="8.3" textAnchor="middle">Preview Only</text>
          <text x="764" y="219" fill="#78350F" fontSize="7.8" textAnchor="middle">(Safe Tuning)</text>

          <text x="448" y="254" fill="#0B2241" fontSize="8.5" fontWeight="700">Key Rules:</text>
          <text x="448" y="271" fill="#334155" fontSize="8.3">• Only ONE version can be Active per Prompt Template at a time.</text>
          <text x="448" y="287" fill="#334155" fontSize="8.3">• Activating v3 automatically deactivates v2 with zero downtime.</text>
          <text x="448" y="303" fill="#334155" fontSize="8.3">• Deactivating blocks new UI/Flow/Apex invocations immediately.</text>
        </svg>
      </div>
    );
  }

  // 49. 5 Prompt Template Types & Builder Components (3-4)
  if (moduleId === 'pb-template-types-components') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 49 · Five Prompt Template Types &amp; Builder Workspace Anatomy
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Sales Email · Field Generation · Record Summary · Flex · Service Reply
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="Prompt Template Types and Builder Components Diagram">
          {/* 5 Template Type Cards */}
          <rect x="16" y="14" width="154" height="122" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="14" width="154" height="28" rx="10" fill="#0176D3" />
          <text x="93" y="32" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">1. Sales Email</text>
          <text x="26" y="58" fill="#0B2241" fontSize="8.2" fontWeight="700">Inputs:</text>
          <text x="26" y="72" fill="#334155" fontSize="8">Contact / Lead + Related</text>
          <text x="26" y="92" fill="#0176D3" fontSize="8.2" fontWeight="700">Where it runs:</text>
          <text x="26" y="106" fill="#334155" fontSize="8">Email Composer (&quot;Draft</text>
          <text x="26" y="119" fill="#334155" fontSize="8">with Einstein&quot;) + Flows</text>

          <rect x="179" y="14" width="154" height="122" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="179" y="14" width="154" height="28" rx="10" fill="#059669" />
          <text x="256" y="32" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">2. Field Generation</text>
          <text x="189" y="58" fill="#0B2241" fontSize="8.2" fontWeight="700">Inputs:</text>
          <text x="189" y="72" fill="#334155" fontSize="8">1 Target Object + Field</text>
          <text x="189" y="92" fill="#065F46" fontSize="8.2" fontWeight="700">Where it runs:</text>
          <text x="189" y="106" fill="#334155" fontSize="8">Lightning Record Page</text>
          <text x="189" y="119" fill="#334155" fontSize="8">(Dynamic Forms Sparkle)</text>

          <rect x="342" y="14" width="154" height="122" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <rect x="342" y="14" width="154" height="28" rx="10" fill="#D97706" />
          <text x="419" y="32" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">3. Record Summary</text>
          <text x="352" y="58" fill="#0B2241" fontSize="8.2" fontWeight="700">Inputs:</text>
          <text x="352" y="72" fill="#334155" fontSize="8">CRM Record to digest</text>
          <text x="352" y="92" fill="#92400E" fontSize="8.2" fontWeight="700">Where it runs:</text>
          <text x="352" y="106" fill="#334155" fontSize="8">Agentforce Summaries,</text>
          <text x="352" y="119" fill="#334155" fontSize="8">Flows &amp; Record Digests</text>

          <rect x="505" y="14" width="156" height="122" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
          <rect x="505" y="14" width="156" height="28" rx="10" fill="#7C3AED" />
          <text x="583" y="32" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">4. Flex (Multi-Input)</text>
          <text x="515" y="58" fill="#0B2241" fontSize="8.2" fontWeight="700">Inputs:</text>
          <text x="515" y="72" fill="#334155" fontSize="8">Up to 5 Objects / Free Text</text>
          <text x="515" y="92" fill="#5B21B6" fontSize="8.2" fontWeight="700">Where it runs:</text>
          <text x="515" y="106" fill="#334155" fontSize="8">Flow, Apex ConnectApi,</text>
          <text x="515" y="119" fill="#334155" fontSize="8">REST API, Agent Actions</text>

          <rect x="670" y="14" width="154" height="122" rx="10" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.5" />
          <rect x="670" y="14" width="154" height="28" rx="10" fill="#0F766E" />
          <text x="747" y="32" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">5. Service Reply</text>
          <text x="680" y="58" fill="#0B2241" fontSize="8.2" fontWeight="700">Inputs:</text>
          <text x="680" y="72" fill="#334155" fontSize="8">Case / Messaging + KB</text>
          <text x="680" y="92" fill="#0F766E" fontSize="8.2" fontWeight="700">Where it runs:</text>
          <text x="680" y="106" fill="#334155" fontSize="8">Service Console Replies</text>
          <text x="680" y="119" fill="#334155" fontSize="8">(Email / Chat Grounding)</text>

          {/* Bottom Builder Anatomy */}
          <rect x="16" y="154" width="808" height="172" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="16" y="154" width="808" height="30" rx="12" fill="#0B2241" />
          <text x="420" y="173" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
            PROMPT BUILDER WORKSPACE COMPONENTS
          </text>

          <rect x="32" y="196" width="250" height="114" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="44" y="214" fill="#0176D3" fontSize="9" fontWeight="700">Prompt Instructions &amp; Context</text>
          <text x="44" y="232" fill="#334155" fontSize="8.2">• Role, Task &amp; Formatting Rules</text>
          <text x="44" y="248" fill="#334155" fontSize="8.2">• Output Format (Text / HTML / JSON)</text>
          <text x="44" y="264" fill="#334155" fontSize="8.2">• Merge Fields: {'{!$Input:Opp.StageName}'}</text>
          <text x="44" y="280" fill="#334155" fontSize="8.2">• Related List: {'{!$RelatedList:...}'}</text>
          <text x="44" y="296" fill="#0176D3" fontSize="8.2" fontWeight="600">• Match HTML/Plain Text to Target Field</text>

          <rect x="296" y="196" width="248" height="114" rx="8" fill="#F5F3FF" stroke="#C4B5FD" />
          <text x="308" y="214" fill="#5B21B6" fontSize="9" fontWeight="700">Resource Picker &amp; Model Config</text>
          <text x="308" y="232" fill="#334155" fontSize="8.2">• Insert Input Object &amp; Parent Fields (&gt;)</text>
          <text x="308" y="248" fill="#334155" fontSize="8.2">• Bind Flow / Apex / Data 360 DMOs</text>
          <text x="308" y="264" fill="#334155" fontSize="8.2">• Select LLM (Standard vs BYO-LLM)</text>
          <text x="308" y="280" fill="#334155" fontSize="8.2">• Configure Input Resources (max 5 Flex)</text>
          <text x="308" y="296" fill="#5B21B6" fontSize="8.2" fontWeight="600">• No manual typos—always use Picker</text>

          <rect x="558" y="196" width="250" height="114" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="570" y="214" fill="#065F46" fontSize="9" fontWeight="700">Preview &amp; Response Inspector</text>
          <text x="570" y="232" fill="#334155" fontSize="8.2">• Pick Real Sample Records</text>
          <text x="570" y="248" fill="#334155" fontSize="8.2">• Tab 1: Resolved Prompt (exact text)</text>
          <text x="570" y="264" fill="#334155" fontSize="8.2">• Tab 2: Generated Response (LLM)</text>
          <text x="570" y="280" fill="#334155" fontSize="8.2">• Save New Version &amp; Activate Live</text>
          <text x="570" y="296" fill="#059669" fontSize="8.2" fontWeight="600">• Compare v1 vs v2 Before Go-Live</text>
        </svg>
      </div>
    );
  }

  // 50. Grounding Sources, Merge Fields & Resource Picker (5-6)
  if (moduleId === 'pb-grounding-merge-fields') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 50 · Grounding Sources, Merge Fields &amp; Null-Safe Resource Resolution
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            CRM Objects · Related Lists · Flows · Apex · Data 360 · Files → Resolved Prompt
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="Grounding and Merge Fields Architecture Diagram">
          {/* Left Column: 6 Grounding Sources */}
          <rect x="16" y="14" width="275" height="44" rx="8" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.4" />
          <text x="28" y="33" fill="#0176D3" fontSize="9.2" fontWeight="700">1. CRM Record &amp; Parent Merge Fields</text>
          <text x="28" y="48" fill="#334155" fontSize="8">Account, Contact, Lead, Opp, Case ({'{!$Input:...}'})</text>

          <rect x="16" y="66" width="275" height="44" rx="8" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.4" />
          <text x="28" y="85" fill="#0176D3" fontSize="9.2" fontWeight="700">2. Related Lists &amp; Formula Fields</text>
          <text x="28" y="100" fill="#334155" fontSize="8">OppLineItems, CaseComments + Pre-computed Math</text>

          <rect x="16" y="118" width="275" height="44" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
          <text x="28" y="137" fill="#065F46" fontSize="9.2" fontWeight="700">3. Template-Triggered Prompt Flows</text>
          <text x="28" y="152" fill="#334155" fontSize="8">Filtered Get Records + Loops ({'{!$Flow:...}'})</text>

          <rect x="16" y="170" width="275" height="44" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.4" />
          <text x="28" y="189" fill="#5B21B6" fontSize="9.2" fontWeight="700">4. Invocable Apex Grounding</text>
          <text x="28" y="204" fill="#334155" fontSize="8">WITH USER_MODE SOQL Aggregates → Prompt String</text>

          <rect x="16" y="222" width="275" height="44" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
          <text x="28" y="241" fill="#92400E" fontSize="9.2" fontWeight="700">5. Data 360 (DMOs &amp; RAG Search Index)</text>
          <text x="28" y="256" fill="#334155" fontSize="8">Unified Profiles, Insights &amp; Unstructured PDFs</text>

          <rect x="16" y="274" width="275" height="44" rx="8" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
          <text x="28" y="293" fill="#0F766E" fontSize="9.2" fontWeight="700">6. Uploaded Files &amp; System Vars</text>
          <text x="28" y="308" fill="#334155" fontSize="8">{'{!$User.Name}'}, {'{!$Organization.Name}'}, PDFs</text>

          {/* Arrows into Resource Picker */}
          <line x1="291" y1="166" x2="338" y2="166" stroke="#0176D3" strokeWidth="2.5" />
          <polygon points="336,160 347,166 336,172" fill="#0176D3" />

          {/* Center Box: User-Context Security & Null Guard */}
          <rect x="348" y="34" width="212" height="264" rx="12" fill="#0B2241" />
          <text x="454" y="60" fill="#93C5FD" fontSize="10" fontWeight="700" textAnchor="middle">
            RUNTIME RESOLUTION
          </text>
          <text x="454" y="76" fill="#E2E8F0" fontSize="8.3" textAnchor="middle">
            (Inside Salesforce Before LLM)
          </text>

          <rect x="364" y="92" width="180" height="58" rx="8" fill="#1E3A8A" />
          <text x="454" y="112" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">User Sharing &amp; FLS Gate</text>
          <text x="454" y="128" fill="#CBD5E1" fontSize="8" textAnchor="middle">Checks OWD, Role &amp; FLS</text>
          <text x="454" y="141" fill="#93C5FD" fontSize="7.8" textAnchor="middle">Hidden fields never injected!</text>

          <rect x="364" y="160" width="180" height="58" rx="8" fill="#1E3A8A" />
          <text x="454" y="180" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">Dynamic Token Expansion</text>
          <text x="454" y="196" fill="#CBD5E1" fontSize="8" textAnchor="middle">{'{!$Input:Opp.Amount}'} → $125,000</text>
          <text x="454" y="209" fill="#93C5FD" fontSize="7.8" textAnchor="middle">{'{!$Flow:...}'} → Product List</text>

          <rect x="364" y="228" width="180" height="56" rx="8" fill="#065F46" />
          <text x="454" y="248" fill="#FFFFFF" fontSize="8.8" fontWeight="700" textAnchor="middle">Null / Missing Value Guard</text>
          <text x="454" y="264" fill="#D1FAE5" fontSize="7.9" textAnchor="middle">Blank fields → Safe fallback</text>
          <text x="454" y="276" fill="#6EE7B7" fontSize="7.8" textAnchor="middle">&quot;Do not invent missing data&quot;</text>

          {/* Arrow to Resolved Prompt */}
          <line x1="560" y1="166" x2="594" y2="166" stroke="#059669" strokeWidth="2.5" />
          <polygon points="592,160 603,166 592,172" fill="#059669" />

          {/* Right Box: Grounded Output Example */}
          <rect x="604" y="34" width="220" height="264" rx="12" fill="#FFFFFF" stroke="#059669" strokeWidth="1.8" />
          <rect x="604" y="34" width="220" height="32" rx="12" fill="#059669" />
          <text x="714" y="54" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">
            GROUNDED SALES EMAIL
          </text>
          <text x="618" y="86" fill="#0B2241" fontSize="8.6" fontWeight="700">Resolved Values:</text>
          <text x="618" y="104" fill="#334155" fontSize="8.2">• Contact: Priya Nair</text>
          <text x="618" y="120" fill="#334155" fontSize="8.2">• Account: Acme BioTech</text>
          <text x="618" y="136" fill="#334155" fontSize="8.2">• Opp Amount: $125,000</text>
          <text x="618" y="152" fill="#334155" fontSize="8.2">• Opp Stage: Proposal</text>
          <line x1="618" y1="166" x2="810" y2="166" stroke="#E2E8F0" />
          <text x="618" y="186" fill="#065F46" fontSize="8.6" fontWeight="700">Generated Email:</text>
          <text x="618" y="204" fill="#334155" fontSize="8">&quot;Hi Priya, following up on</text>
          <text x="618" y="218" fill="#334155" fontSize="8">Acme BioTech&apos;s $125,000</text>
          <text x="618" y="232" fill="#334155" fontSize="8">proposal currently in Proposal</text>
          <text x="618" y="246" fill="#334155" fontSize="8">stage. Let&apos;s confirm next</text>
          <text x="618" y="260" fill="#334155" fontSize="8">steps on Tuesday...&quot;</text>
          <text x="618" y="284" fill="#059669" fontSize="8" fontWeight="700">✓ 100% Fact-Anchored</text>
        </svg>
      </div>
    );
  }

  // 51. Einstein Trust Layer End-to-End Security Flow (7)
  if (moduleId === 'pb-trust-layer-security') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 51 · Einstein Trust Layer Security Pipeline (Masking, Zero Data Retention &amp; Toxicity)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Outbound Protection → Zero-Retention LLM → Inbound Safety &amp; Audit
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="Einstein Trust Layer Pipeline Diagram">
          {/* Salesforce Boundary Box */}
          <rect x="16" y="12" width="548" height="316" rx="14" fill="#F8FAFC" stroke="#0176D3" strokeWidth="1.8" strokeDasharray="6 4" />
          <text x="32" y="34" fill="#0176D3" fontSize="10" fontWeight="700">
            SALESFORCE TRUST BOUNDARY (YOUR ORG &amp; EINSTEIN TRUST LAYER)
          </text>

          {/* Step 1: Secure Grounding */}
          <rect x="32" y="48" width="154" height="84" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="109" y="69" fill="#0176D3" fontSize="9.2" fontWeight="700" textAnchor="middle">1. Secure Grounding</text>
          <text x="109" y="86" fill="#0B2241" fontSize="8" textAnchor="middle">Enforces OWD, Role &amp; FLS</text>
          <text x="109" y="101" fill="#334155" fontSize="8" textAnchor="middle">Priya · 415-555-0199</text>
          <text x="109" y="116" fill="#0176D3" fontSize="7.8" fontWeight="600" textAnchor="middle">+ Prompt Defense tags</text>

          <line x1="186" y1="90" x2="210" y2="90" stroke="#0176D3" strokeWidth="2" />
          <polygon points="208,85 217,90 208,95" fill="#0176D3" />

          {/* Step 2: Data Masking */}
          <rect x="218" y="48" width="164" height="84" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="300" y="69" fill="#92400E" fontSize="9.2" fontWeight="700" textAnchor="middle">2. Dynamic Data Masking</text>
          <text x="300" y="86" fill="#0B2241" fontSize="8" textAnchor="middle">Strips PII before exit:</text>
          <text x="300" y="101" fill="#B45309" fontSize="8" fontWeight="700" textAnchor="middle">&lt;PERSON_0&gt; &lt;PHONE_0&gt;</text>
          <text x="300" y="116" fill="#78350F" fontSize="7.8" textAnchor="middle">SSN / Email / Card masked</text>

          <line x1="382" y1="90" x2="406" y2="90" stroke="#D97706" strokeWidth="2" />
          <polygon points="404,85 413,90 404,95" fill="#D97706" />

          {/* Step 3: Secure Gateway */}
          <rect x="414" y="48" width="134" height="84" rx="10" fill="#0B2241" />
          <text x="481" y="70" fill="#93C5FD" fontSize="9.2" fontWeight="700" textAnchor="middle">3. LLM Gateway</text>
          <text x="481" y="88" fill="#FFFFFF" fontSize="8" textAnchor="middle">Encrypted TLS Tunnel</text>
          <text x="481" y="104" fill="#6EE7B7" fontSize="8" fontWeight="700" textAnchor="middle">Zero Data Retention</text>
          <text x="481" y="119" fill="#CBD5E1" fontSize="7.6" textAnchor="middle">No training on your data</text>

          {/* Outbound arrow to LLM */}
          <line x1="548" y1="90" x2="594" y2="90" stroke="#059669" strokeWidth="2.4" />
          <polygon points="592,85 602,90 592,95" fill="#059669" />
          <text x="576" y="80" fill="#065F46" fontSize="7.5" fontWeight="700" textAnchor="middle">Masked</text>

          {/* External LLM Box */}
          <rect x="604" y="40" width="220" height="262" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
          <text x="714" y="66" fill="#5B21B6" fontSize="10" fontWeight="700" textAnchor="middle">
            EXTERNAL / HOSTED LLM
          </text>
          <text x="714" y="84" fill="#475569" fontSize="8.3" textAnchor="middle">(OpenAI / Anthropic / Bedrock)</text>
          <rect x="622" y="102" width="184" height="80" rx="8" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="714" y="122" fill="#0B2241" fontSize="8.5" fontWeight="700" textAnchor="middle">Stateless Inference Only</text>
          <text x="714" y="139" fill="#475569" fontSize="8" textAnchor="middle">Sees: &lt;PERSON_0&gt; &lt;PHONE_0&gt;</text>
          <text x="714" y="155" fill="#059669" fontSize="8" fontWeight="700" textAnchor="middle">0 Bytes Retained Afterward</text>
          <text x="714" y="170" fill="#059669" fontSize="8" fontWeight="700" textAnchor="middle">0 Model Training Allowed</text>

          <rect x="622" y="198" width="184" height="84" rx="8" fill="#ECFDF5" stroke="#10B981" />
          <text x="714" y="218" fill="#065F46" fontSize="8.6" fontWeight="700" textAnchor="middle">Responsible AI Shield</text>
          <text x="714" y="235" fill="#334155" fontSize="7.9" textAnchor="middle">• Hallucination controls</text>
          <text x="714" y="250" fill="#334155" fontSize="7.9" textAnchor="middle">• Human-in-the-loop review</text>
          <text x="714" y="265" fill="#334155" fontSize="7.9" textAnchor="middle">• Grounded fact verification</text>

          {/* Return arrow from LLM to Step 4 */}
          <line x1="604" y1="226" x2="558" y2="226" stroke="#7C3AED" strokeWidth="2.4" />
          <polygon points="560,221 550,226 560,231" fill="#7C3AED" />
          <text x="576" y="216" fill="#5B21B6" fontSize="7.5" fontWeight="700" textAnchor="middle">Response</text>

          {/* Step 4: Toxicity Detection */}
          <rect x="380" y="182" width="168" height="88" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="464" y="203" fill="#991B1B" fontSize="9.2" fontWeight="700" textAnchor="middle">4. Toxicity Detection</text>
          <text x="464" y="220" fill="#334155" fontSize="8" textAnchor="middle">Scores safety categories</text>
          <text x="464" y="235" fill="#334155" fontSize="8" textAnchor="middle">(Hate, Violence, Profanity)</text>
          <text x="464" y="252" fill="#B91C1C" fontSize="7.8" fontWeight="700" textAnchor="middle">Flags / Blocks unsafe output</text>

          <line x1="380" y1="226" x2="356" y2="226" stroke="#EF4444" strokeWidth="2" />
          <polygon points="358,221 349,226 358,231" fill="#EF4444" />

          {/* Step 5: Demasking */}
          <rect x="206" y="182" width="142" height="88" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="277" y="203" fill="#065F46" fontSize="9.2" fontWeight="700" textAnchor="middle">5. Demasking</text>
          <text x="277" y="220" fill="#334155" fontSize="8" textAnchor="middle">Restores real values</text>
          <text x="277" y="235" fill="#059669" fontSize="8" fontWeight="700" textAnchor="middle">&lt;PERSON_0&gt; → Priya</text>
          <text x="277" y="252" fill="#334155" fontSize="7.8" textAnchor="middle">inside Salesforce only</text>

          <line x1="206" y1="226" x2="184" y2="226" stroke="#059669" strokeWidth="2" />
          <polygon points="186,221 177,226 186,231" fill="#059669" />

          {/* Step 6: Audit & User */}
          <rect x="32" y="182" width="144" height="88" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="104" y="203" fill="#0176D3" fontSize="9.2" fontWeight="700" textAnchor="middle">6. Audit &amp; CRM UI</text>
          <text x="104" y="220" fill="#334155" fontSize="8" textAnchor="middle">Logs Audit + Thumbs Feedback</text>
          <text x="104" y="235" fill="#334155" fontSize="8" textAnchor="middle">in Salesforce Data Cloud</text>
          <text x="104" y="252" fill="#0176D3" fontSize="7.8" fontWeight="700" textAnchor="middle">Delivered to Rep / Flow</text>

          <text x="290" y="312" fill="#475569" fontSize="8.3" fontWeight="600" textAnchor="middle">
            Every Prompt Builder, Flow, Apex, and Agentforce LLM call automatically traverses all 6 Trust Layer stages.
          </text>
        </svg>
      </div>
    );
  }

  // 52. Prompt Engineering Structure & Techniques (8)
  if (moduleId === 'pb-prompt-engineering') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 52 · Prompt Engineering Blueprint (Role, Context, Few-Shot, CoT &amp; Guardrails)
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Zero-Shot vs Few-Shot vs Chain-of-Thought · Negative Instructions
          </span>
        </div>

        <svg viewBox="0 0 840 325" className="w-full h-auto" role="img" aria-label="Prompt Engineering Techniques Diagram">
          {/* Top 4 Prompt Building Blocks */}
          <rect x="16" y="14" width="192" height="122" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="112" y="34" fill="#0176D3" fontSize="9.5" fontWeight="700" textAnchor="middle">1. ROLE &amp; PERSONA</text>
          <text x="28" y="54" fill="#0B2241" fontSize="8.2">&quot;You are a professional</text>
          <text x="28" y="69" fill="#0B2241" fontSize="8.2">Salesforce sales assistant.&quot;</text>
          <text x="28" y="94" fill="#475569" fontSize="8">Sets domain expertise,</text>
          <text x="28" y="108" fill="#475569" fontSize="8">vocabulary &amp; perspective.</text>

          <rect x="221" y="14" width="192" height="122" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="317" y="34" fill="#065F46" fontSize="9.5" fontWeight="700" textAnchor="middle">2. CONTEXT &amp; TASK</text>
          <text x="233" y="54" fill="#0B2241" fontSize="8.2">Contact: {'{!Contact.Name}'}</text>
          <text x="233" y="69" fill="#0B2241" fontSize="8.2">Company: {'{!Account.Name}'}</text>
          <text x="233" y="94" fill="#047857" fontSize="8">Task: Generate personalized</text>
          <text x="233" y="108" fill="#047857" fontSize="8">email with clear subject.</text>

          <rect x="426" y="14" width="192" height="122" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="522" y="34" fill="#5B21B6" fontSize="9.5" fontWeight="700" textAnchor="middle">3. STYLE &amp; LENGTH</text>
          <text x="438" y="54" fill="#0B2241" fontSize="8.2">• Tone: Professional, warm</text>
          <text x="438" y="69" fill="#0B2241" fontSize="8.2">• Cap: Under 100 words</text>
          <text x="438" y="94" fill="#5B21B6" fontSize="8">• Format: Subject + 2 short</text>
          <text x="438" y="108" fill="#5B21B6" fontSize="8">paragraphs (or strict JSON).</text>

          <rect x="631" y="14" width="193" height="122" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.5" />
          <text x="727" y="34" fill="#991B1B" fontSize="9.5" fontWeight="700" textAnchor="middle">4. NEGATIVE GUARDRAILS</text>
          <text x="643" y="54" fill="#0B2241" fontSize="8.2">• Do NOT invent customer info</text>
          <text x="643" y="69" fill="#0B2241" fontSize="8.2">• Do NOT promise discounts</text>
          <text x="643" y="94" fill="#B91C1C" fontSize="8">• Stops hallucinations &amp; gives</text>
          <text x="643" y="108" fill="#B91C1C" fontSize="8">safe fallback on blank fields.</text>

          {/* Bottom Comparison: Zero-Shot vs Few-Shot vs Chain-of-Thought */}
          <rect x="16" y="154" width="260" height="154" rx="12" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="154" width="260" height="30" rx="12" fill="#0176D3" />
          <text x="146" y="173" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">ZERO-SHOT PROMPTING</text>
          <text x="28" y="204" fill="#0B2241" fontSize="8.5" fontWeight="700">Instructions ONLY (0 examples)</text>
          <text x="28" y="224" fill="#334155" fontSize="8.1">• Fastest to write, minimal tokens</text>
          <text x="28" y="242" fill="#334155" fontSize="8.1">• Great for general emails &amp; summaries</text>
          <text x="28" y="260" fill="#475569" fontSize="8.1">• Example: &quot;Summarize Case in 3 bullets&quot;</text>
          <text x="28" y="286" fill="#0176D3" fontSize="8" fontWeight="700">Risk: Tone/JSON may vary slightly</text>

          <rect x="290" y="154" width="260" height="154" rx="12" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <rect x="290" y="154" width="260" height="30" rx="12" fill="#059669" />
          <text x="420" y="173" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">FEW-SHOT PROMPTING</text>
          <text x="302" y="204" fill="#0B2241" fontSize="8.5" fontWeight="700">2–4 Input → Ideal Output Examples</text>
          <text x="302" y="224" fill="#334155" fontSize="8.1">• Locks brand voice &amp; exact schema</text>
          <text x="302" y="242" fill="#334155" fontSize="8.1">• Dramatically boosts triage accuracy</text>
          <text x="302" y="260" fill="#475569" fontSize="8.1">• Example: Input A → Category: Billing</text>
          <text x="302" y="286" fill="#059669" fontSize="8" fontWeight="700">Best fix when LLM ignores formatting</text>

          <rect x="564" y="154" width="260" height="154" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="564" y="154" width="260" height="30" rx="12" fill="#7C3AED" />
          <text x="694" y="173" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">CHAIN-OF-THOUGHT (CoT)</text>
          <text x="576" y="204" fill="#0B2241" fontSize="8.5" fontWeight="700">Step-by-Step Reasoning Directives</text>
          <text x="576" y="224" fill="#334155" fontSize="8.1">• &quot;Step 1: Check SLA. Step 2: Check Tier&quot;</text>
          <text x="576" y="242" fill="#334155" fontSize="8.1">• Reduces logic &amp; multi-rule errors</text>
          <text x="576" y="260" fill="#475569" fontSize="8.1">• Essential for escalation &amp; risk scoring</text>
          <text x="576" y="286" fill="#5B21B6" fontSize="8" fontWeight="700">Pair with strict final output delimiter</text>
        </svg>
      </div>
    );
  }

  // 53. 13-Step Creation, Preview Debugging & Template Management (9-11)
  if (moduleId === 'pb-practical-testing-mgmt') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 53 · 13-Step Creation, Resolved-Prompt Debugging &amp; Template Governance
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Setup Wizard → Preview Inspector → Versioning &amp; Permission Sets
          </span>
        </div>

        <svg viewBox="0 0 840 335" className="w-full h-auto" role="img" aria-label="Prompt Template Creation Testing and Management Diagram">
          {/* Top 13-Step Bar */}
          <rect x="16" y="12" width="808" height="96" rx="12" fill="#0B2241" />
          <text x="32" y="34" fill="#93C5FD" fontSize="9.8" fontWeight="700">
            COMPLETE 13-STEP CREATION FLOW IN SALESFORCE SETUP
          </text>

          <rect x="30" y="46" width="186" height="48" rx="7" fill="#1E3A8A" />
          <text x="123" y="64" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">1-6. Setup &amp; Shell</text>
          <text x="123" y="80" fill="#CBD5E1" fontSize="7.6" textAnchor="middle">Setup → Prompt Builder → New → Type → Object</text>

          <line x1="216" y1="70" x2="228" y2="70" stroke="#93C5FD" strokeWidth="1.8" />

          <rect x="228" y="46" width="190" height="48" rx="7" fill="#1E3A8A" />
          <text x="323" y="64" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">7-9. Author &amp; Model</text>
          <text x="323" y="80" fill="#CBD5E1" fontSize="7.6" textAnchor="middle">Instructions + Merge Fields + LLM Config</text>

          <line x1="418" y1="70" x2="430" y2="70" stroke="#93C5FD" strokeWidth="1.8" />

          <rect x="430" y="46" width="190" height="48" rx="7" fill="#0F766E" />
          <text x="525" y="64" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">10-11. Preview &amp; Test</text>
          <text x="525" y="80" fill="#CCFBF1" fontSize="7.6" textAnchor="middle">Sample Records → Resolved &amp; Response</text>

          <line x1="620" y1="70" x2="632" y2="70" stroke="#6EE7B7" strokeWidth="1.8" />

          <rect x="632" y="46" width="176" height="48" rx="7" fill="#059669" />
          <text x="720" y="64" fill="#FFFFFF" fontSize="8.5" fontWeight="700" textAnchor="middle">12-13. Save &amp; Activate</text>
          <text x="720" y="80" fill="#ECFDF5" fontSize="7.6" textAnchor="middle">Save Draft → Activate Live Version</text>

          {/* Left Card: Debugging Decision Tree */}
          <rect x="16" y="124" width="400" height="196" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
          <rect x="16" y="124" width="400" height="30" rx="12" fill="#D97706" />
          <text x="216" y="143" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">
            TESTING &amp; DEBUGGING DIAGNOSTIC SPLIT
          </text>
          <text x="32" y="174" fill="#92400E" fontSize="8.8" fontWeight="700">Step A: Inspect RESOLVED PROMPT Tab First</text>
          <text x="32" y="191" fill="#334155" fontSize="8.1">• Are merge fields blank? → Check Record data, FLS, or Flow logic</text>
          <text x="32" y="207" fill="#334155" fontSize="8.1">• Wrong parent value? → Fix Resource Picker path (`&gt;`)</text>
          <line x1="32" y1="220" x2="398" y2="220" stroke="#FDE68A" />
          <text x="32" y="240" fill="#0176D3" fontSize="8.8" fontWeight="700">Step B: Inspect GENERATED RESPONSE Tab Second</text>
          <text x="32" y="257" fill="#334155" fontSize="8.1">• Wrong tone / too long? → Tighten numbered instructions + Few-Shot</text>
          <text x="32" y="273" fill="#334155" fontSize="8.1">• Test 3 records (rich, sparse/null, edge case) &amp; output languages</text>
          <text x="32" y="294" fill="#059669" fontSize="8.1" fontWeight="700">Compare v1 vs v2 side-by-side before clicking Activate!</text>

          {/* Right Card: Governance & Permissions */}
          <rect x="430" y="124" width="394" height="196" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="430" y="124" width="394" height="30" rx="12" fill="#5B21B6" />
          <text x="627" y="143" fill="#FFFFFF" fontSize="9.8" fontWeight="700" textAnchor="middle">
            MANAGEMENT, REFERENCES &amp; PERMISSIONS
          </text>
          <text x="446" y="174" fill="#5B21B6" fontSize="8.8" fontWeight="700">Permission Sets (Least Privilege):</text>
          <text x="446" y="191" fill="#334155" fontSize="8.1">• Prompt Template Manager → Build, edit, version &amp; activate</text>
          <text x="446" y="207" fill="#334155" fontSize="8.1">• Prompt Template User → Run active prompts in CRM UI / Flows</text>
          <line x1="446" y1="220" x2="806" y2="220" stroke="#DDD6FE" />
          <text x="446" y="240" fill="#0B2241" fontSize="8.8" fontWeight="700">Lifecycle Governance Checks:</text>
          <text x="446" y="257" fill="#334155" fontSize="8.1">• Check Template References (Flows/Pages/Agents) before Deactivating</text>
          <text x="446" y="273" fill="#334155" fontSize="8.1">• Standard templates: Save as New Version to customize safely</text>
          <text x="446" y="294" fill="#5B21B6" fontSize="8.1" fontWeight="700">• Swap LLM models per version without touching Flow or Apex code!</text>
        </svg>
      </div>
    );
  }

  // 54. Flow & Apex Integration (12-13)
  if (moduleId === 'pb-flow-apex-integration') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 54 · Flow Prompt Actions &amp; Apex ConnectApi / Invocable Integration
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Screen / Async Flow Automation + ConnectApi.EinsteinLLM + @InvocableMethod Grounding
          </span>
        </div>

        <svg viewBox="0 0 840 335" className="w-full h-auto" role="img" aria-label="Flow and Apex Prompt Builder Integration Diagram">
          {/* Top Lane: Flow Integration */}
          <rect x="16" y="14" width="808" height="136" rx="12" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="32" y="36" fill="#0176D3" fontSize="10" fontWeight="700">
            PATTERN A · CALLING PROMPT TEMPLATES FROM FLOW BUILDER (LOW-CODE)
          </text>

          <rect x="32" y="48" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#0176D3" />
          <text x="115" y="70" fill="#0B2241" fontSize="9" fontWeight="700" textAnchor="middle">1. Trigger / Screen</text>
          <text x="115" y="87" fill="#475569" fontSize="7.9" textAnchor="middle">Case Closed (Async Path)</text>
          <text x="115" y="102" fill="#475569" fontSize="7.9" textAnchor="middle">or Rep Screen Form</text>

          <line x1="198" y1="84" x2="224" y2="84" stroke="#0176D3" strokeWidth="2" />
          <polygon points="222,79 231,84 222,89" fill="#0176D3" />

          <rect x="232" y="48" width="194" height="72" rx="8" fill="#0B2241" />
          <text x="329" y="70" fill="#93C5FD" fontSize="9" fontWeight="700" textAnchor="middle">2. Prompt Template Action</text>
          <text x="329" y="87" fill="#FFFFFF" fontSize="7.9" textAnchor="middle">Pass {'{!$Record}'} / Text Vars</text>
          <text x="329" y="102" fill="#6EE7B7" fontSize="7.9" textAnchor="middle">Returns promptResponse</text>

          <line x1="426" y1="84" x2="452" y2="84" stroke="#059669" strokeWidth="2" />
          <polygon points="450,79 459,84 450,89" fill="#059669" />

          <rect x="460" y="48" width="168" height="72" rx="8" fill="#ECFDF5" stroke="#059669" />
          <text x="544" y="70" fill="#065F46" fontSize="9" fontWeight="700" textAnchor="middle">3. Update Record / UI</text>
          <text x="544" y="87" fill="#334155" fontSize="7.9" textAnchor="middle">Save Case.AI_Summary__c</text>
          <text x="544" y="102" fill="#334155" fontSize="7.9" textAnchor="middle">or show on Review Screen</text>

          <line x1="390" y1="120" x2="652" y2="120" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="644" y="48" width="164" height="72" rx="8" fill="#FEF2F2" stroke="#EF4444" />
          <text x="726" y="70" fill="#991B1B" fontSize="9" fontWeight="700" textAnchor="middle">Fault Path Guard</text>
          <text x="726" y="87" fill="#7F1D1D" fontSize="7.9" textAnchor="middle">Log {'{!$Flow.FaultMessage}'}</text>
          <text x="726" y="102" fill="#7F1D1D" fontSize="7.9" textAnchor="middle">Never block CRM save!</text>

          {/* Bottom Lane: Dual Apex Patterns */}
          <rect x="16" y="168" width="396" height="152" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="32" y="191" fill="#5B21B6" fontSize="9.8" fontWeight="700">
            PATTERN B · APEX → PROMPT (ConnectApi.EinsteinLLM)
          </text>
          <text x="32" y="213" fill="#0B2241" fontSize="8.3">1. Wrap Record Id: WrappedValue = {'{ \'id\' => oppId }'}</text>
          <text x="32" y="232" fill="#0B2241" fontSize="8.3">2. Key Prefix: &apos;Input:targetDeal&apos; in inputParams Map</text>
          <text x="32" y="251" fill="#0B2241" fontSize="8.3">3. Call generateMessagesForPromptTemplate(apiName, input)</text>
          <text x="32" y="270" fill="#0B2241" fontSize="8.3">4. Read output.generations[0].text for LWC / Batch / REST</text>
          <text x="32" y="298" fill="#5B21B6" fontSize="8" fontWeight="700">Use when LWC, Queueable, or Batch Apex needs AI output</text>

          <rect x="428" y="168" width="396" height="152" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="444" y="191" fill="#92400E" fontSize="9.8" fontWeight="700">
            PATTERN C · PROMPT → APEX (@InvocableMethod Grounding)
          </text>
          <text x="444" y="213" fill="#0B2241" fontSize="8.3">1. Prompt Builder calls Apex Resource ({'{!$Apex:...}'})</text>
          <text x="444" y="232" fill="#0B2241" fontSize="8.3">2. @InvocableMethod matches template CapabilityType</text>
          <text x="444" y="251" fill="#0B2241" fontSize="8.3">3. Queries SOQL WITH USER_MODE (enforces sharing/FLS)</text>
          <text x="444" y="270" fill="#0B2241" fontSize="8.3">4. Returns List&lt;Response&gt; with field named &apos;Prompt&apos;</text>
          <text x="444" y="298" fill="#92400E" fontSize="8" fontWeight="700">Use when Flow cannot express complex joins or aggregates</text>
        </svg>
      </div>
    );
  }

  // 55. Agentforce & Advanced Prompt Builder (14-15)
  if (moduleId === 'pb-agentforce-advanced') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
            Diagram 55 · Agentforce Atlas Reasoning + Prompt Actions &amp; Advanced Capabilities
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Topics · Agent Actions · Structured JSON / Lightning Types · Batch &amp; REST API
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="Agentforce and Advanced Prompt Builder Architecture Diagram">
          {/* Top Agentforce Loop */}
          <rect x="16" y="12" width="808" height="148" rx="12" fill="#0B2241" />
          <text x="32" y="34" fill="#93C5FD" fontSize="10" fontWeight="700">
            AGENTFORCE ATLAS REASONING ENGINE LOOP (USING PROMPT TEMPLATES AS ACTIONS)
          </text>

          <rect x="30" y="48" width="144" height="92" rx="9" fill="#1E3A8A" />
          <text x="102" y="69" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle">1. User Request</text>
          <text x="102" y="88" fill="#CBD5E1" fontSize="7.9" textAnchor="middle">&quot;Give me warranty brief</text>
          <text x="102" y="102" fill="#CBD5E1" fontSize="7.9" textAnchor="middle">for Acme in Spanish&quot;</text>
          <text x="102" y="122" fill="#93C5FD" fontSize="7.7" textAnchor="middle">Channel: Chat / CRM</text>

          <line x1="174" y1="94" x2="196" y2="94" stroke="#93C5FD" strokeWidth="2" />
          <polygon points="194,89 203,94 194,99" fill="#93C5FD" />

          <rect x="204" y="48" width="152" height="92" rx="9" fill="#5B21B6" />
          <text x="280" y="69" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle">2. Select Topic</text>
          <text x="280" y="88" fill="#EDE9FE" fontSize="7.9" textAnchor="middle">Atlas matches Topic:</text>
          <text x="280" y="102" fill="#FFFFFF" fontSize="8.2" fontWeight="700" textAnchor="middle">Warranty_Claims</text>
          <text x="280" y="122" fill="#DDD6FE" fontSize="7.6" textAnchor="middle">Reads Topic Instructions</text>

          <line x1="356" y1="94" x2="378" y2="94" stroke="#C4B5FD" strokeWidth="2" />
          <polygon points="376,89 385,94 376,99" fill="#C4B5FD" />

          <rect x="386" y="48" width="194" height="92" rx="9" fill="#0F766E" />
          <text x="483" y="69" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle">3. Execute Prompt Action</text>
          <text x="483" y="88" fill="#CCFBF1" fontSize="7.9" textAnchor="middle">Invokes Flex Prompt Template</text>
          <text x="483" y="102" fill="#FFFFFF" fontSize="7.9" textAnchor="middle">+ CRM + Data 360 PDF RAG</text>
          <text x="483" y="122" fill="#99F6E4" fontSize="7.6" textAnchor="middle">Passes Trust Layer checks</text>

          <line x1="580" y1="94" x2="602" y2="94" stroke="#6EE7B7" strokeWidth="2" />
          <polygon points="600,89 609,94 600,99" fill="#6EE7B7" />

          <rect x="610" y="48" width="198" height="92" rx="9" fill="#059669" />
          <text x="709" y="69" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle">4. Lightning Type Output</text>
          <text x="709" y="88" fill="#ECFDF5" fontSize="7.9" textAnchor="middle">Structured JSON rendered</text>
          <text x="709" y="102" fill="#FFFFFF" fontSize="8" fontWeight="700" textAnchor="middle">as Interactive LWC Card</text>
          <text x="709" y="122" fill="#D1FAE5" fontSize="7.6" textAnchor="middle">Verified in Agent Plan Trace</text>

          {/* Bottom 4 Advanced Capability Cards */}
          <rect x="16" y="176" width="192" height="148" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <text x="28" y="198" fill="#0176D3" fontSize="9.2" fontWeight="700">Structured Output +</text>
          <text x="28" y="212" fill="#0176D3" fontSize="9.2" fontWeight="700">Lightning Types</text>
          <text x="28" y="232" fill="#334155" fontSize="8">• Output strict JSON schema</text>
          <text x="28" y="248" fill="#334155" fontSize="8">• Map to LWC Lightning Types</text>
          <text x="28" y="264" fill="#334155" fontSize="8">• Multi-input Flex (up to 5)</text>
          <text x="28" y="286" fill="#0176D3" fontSize="7.9" fontWeight="700">Interactive UI cards in Chat</text>

          <rect x="221" y="176" width="192" height="148" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="233" y="198" fill="#5B21B6" fontSize="9.2" fontWeight="700">Models, BYO-LLM &amp;</text>
          <text x="233" y="212" fill="#5B21B6" fontSize="9.2" fontWeight="700">Multilingual Output</text>
          <text x="233" y="232" fill="#334155" fontSize="8">• Standard vs Custom BYO-LLM</text>
          <text x="233" y="248" fill="#334155" fontSize="8">• Tune per template version</text>
          <text x="233" y="264" fill="#334155" fontSize="8">• Respond in Preferred Lang</text>
          <text x="233" y="286" fill="#5B21B6" fontSize="7.9" fontWeight="700">Global scale without rewrites</text>

          <rect x="426" y="176" width="192" height="148" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="438" y="198" fill="#065F46" fontSize="9.2" fontWeight="700">File Grounding &amp;</text>
          <text x="438" y="212" fill="#065F46" fontSize="9.2" fontWeight="700">Data 360 Search RAG</text>
          <text x="438" y="232" fill="#334155" fontSize="8">• Ground on PDFs &amp; Manuals</text>
          <text x="438" y="248" fill="#334155" fontSize="8">• Vector Search Retrievers</text>
          <text x="438" y="264" fill="#334155" fontSize="8">• Citations from Knowledge</text>
          <text x="438" y="286" fill="#059669" fontSize="7.9" fontWeight="700">Accurate unstructured answers</text>

          <rect x="631" y="176" width="193" height="148" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="643" y="198" fill="#92400E" fontSize="9.2" fontWeight="700">Batch Processing &amp;</text>
          <text x="643" y="212" fill="#92400E" fontSize="9.2" fontWeight="700">Connect REST API</text>
          <text x="643" y="232" fill="#334155" fontSize="8">• Scheduled Flow / Batch Apex</text>
          <text x="643" y="248" fill="#334155" fontSize="8">• Small batch scope (10–25)</text>
          <text x="643" y="264" fill="#334155" fontSize="8">• POST /einstein/prompt-templates</text>
          <text x="643" y="286" fill="#92400E" fontSize="7.9" fontWeight="700">External MuleSoft / App sync</text>
        </svg>
      </div>
    );
  }

  if (moduleId === 'pb-real-world-projects') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            Diagram 56 · 5 Real-World Prompt Builder &amp; Agentforce Project Architectures
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Field Gen · Sales Email · Flow Lead Qual · Case + Knowledge Agentforce · Flex Recommendations
          </span>
        </div>

        <svg viewBox="0 0 840 340" className="w-full h-auto" role="img" aria-label="5 Real-World Prompt Builder Projects Architecture Diagram">
          {/* Top Progression Banner */}
          <rect x="16" y="12" width="808" height="44" rx="10" fill="#0B2241" />
          <text x="32" y="38" fill="#93C5FD" fontSize="10" fontWeight="700">
            REAL-WORLD AI PORTFOLIO: BEGINNER (UI/EMAIL) → INTERMEDIATE (FLOW/AGENTFORCE) → ADVANCED (MULTI-INPUT FLEX)
          </text>

          {/* Project 1 */}
          <rect x="16" y="70" width="152" height="252" rx="10" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
          <rect x="16" y="70" width="152" height="36" rx="10" fill="#0176D3" />
          <text x="92" y="86" fill="#FFFFFF" fontSize="9.2" fontWeight="700" textAnchor="middle">Project 1 (Beginner)</text>
          <text x="92" y="100" fill="#DBEAFE" fontSize="8.5" fontWeight="600" textAnchor="middle">AI Case Summary</text>
          <text x="26" y="126" fill="#1E3A8A" fontSize="8.3" fontWeight="700">Template Type:</text>
          <text x="26" y="140" fill="#334155" fontSize="8">Field Generation</text>
          <text x="26" y="162" fill="#1E3A8A" fontSize="8.3" fontWeight="700">Grounding:</text>
          <text x="26" y="176" fill="#334155" fontSize="8">Case Subject, Priority,</text>
          <text x="26" y="190" fill="#334155" fontSize="8">Description &amp; Comments</text>
          <text x="26" y="212" fill="#1E3A8A" fontSize="8.3" fontWeight="700">Delivery:</text>
          <text x="26" y="226" fill="#334155" fontSize="8">Dynamic Forms field</text>
          <text x="26" y="240" fill="#334155" fontSize="8">Case.AI_Case_Summary__c</text>
          <rect x="26" y="264" width="132" height="44" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="92" y="283" fill="#0176D3" fontSize="8" fontWeight="700" textAnchor="middle">1-Click Sparkle</text>
          <text x="92" y="298" fill="#475569" fontSize="7.6" textAnchor="middle">on Case Record Page</text>

          {/* Project 2 */}
          <rect x="180" y="70" width="152" height="252" rx="10" fill="#F0FDF4" stroke="#059669" strokeWidth="1.5" />
          <rect x="180" y="70" width="152" height="36" rx="10" fill="#059669" />
          <text x="256" y="86" fill="#FFFFFF" fontSize="9.2" fontWeight="700" textAnchor="middle">Project 2 (Beginner)</text>
          <text x="256" y="100" fill="#D1FAE5" fontSize="8.5" fontWeight="600" textAnchor="middle">AI Email Generator</text>
          <text x="190" y="126" fill="#065F46" fontSize="8.3" fontWeight="700">Template Type:</text>
          <text x="190" y="140" fill="#334155" fontSize="8">Sales Email</text>
          <text x="190" y="162" fill="#065F46" fontSize="8.3" fontWeight="700">Grounding:</text>
          <text x="190" y="176" fill="#334155" fontSize="8">Contact (Recipient) +</text>
          <text x="190" y="190" fill="#334155" fontSize="8">Account / Opportunity</text>
          <text x="190" y="212" fill="#065F46" fontSize="8.3" fontWeight="700">Delivery:</text>
          <text x="190" y="226" fill="#334155" fontSize="8">Salesforce Email</text>
          <text x="190" y="240" fill="#334155" fontSize="8">Composer Draft with AI</text>
          <rect x="190" y="264" width="132" height="44" rx="6" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="256" y="283" fill="#059669" fontSize="8" fontWeight="700" textAnchor="middle">Personalized Pitch</text>
          <text x="256" y="298" fill="#475569" fontSize="7.6" textAnchor="middle">CRM-Grounded Outreach</text>

          {/* Project 3 */}
          <rect x="344" y="70" width="152" height="252" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <rect x="344" y="70" width="152" height="36" rx="10" fill="#D97706" />
          <text x="420" y="86" fill="#FFFFFF" fontSize="9.2" fontWeight="700" textAnchor="middle">Project 3 (Interm.)</text>
          <text x="420" y="100" fill="#FEF3C7" fontSize="8.5" fontWeight="600" textAnchor="middle">AI Lead Qualification</text>
          <text x="354" y="126" fill="#92400E" fontSize="8.3" fontWeight="700">Template Type:</text>
          <text x="354" y="140" fill="#334155" fontSize="8">Flex (Input: Lead)</text>
          <text x="354" y="162" fill="#92400E" fontSize="8.3" fontWeight="700">Grounding:</text>
          <text x="354" y="176" fill="#334155" fontSize="8">Lead Title, Industry,</text>
          <text x="354" y="190" fill="#334155" fontSize="8">Revenue, Source &amp; Size</text>
          <text x="354" y="212" fill="#92400E" fontSize="8.3" fontWeight="700">Delivery:</text>
          <text x="354" y="226" fill="#334155" fontSize="8">Record-Triggered Flow</text>
          <text x="354" y="240" fill="#334155" fontSize="8">(Async + Fault Path)</text>
          <rect x="354" y="264" width="132" height="44" rx="6" fill="#FFFFFF" stroke="#FCD34D" />
          <text x="420" y="283" fill="#B45309" fontSize="8" fontWeight="700" textAnchor="middle">Auto Fit Summary</text>
          <text x="420" y="298" fill="#475569" fontSize="7.6" textAnchor="middle">Saved to Lead Field</text>

          {/* Project 4 */}
          <rect x="508" y="70" width="152" height="252" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <rect x="508" y="70" width="152" height="36" rx="10" fill="#5B21B6" />
          <text x="584" y="86" fill="#FFFFFF" fontSize="9.2" fontWeight="700" textAnchor="middle">Project 4 (Interm.)</text>
          <text x="584" y="100" fill="#EDE9FE" fontSize="8.2" fontWeight="600" textAnchor="middle">Support Assistant</text>
          <text x="518" y="126" fill="#5B21B6" fontSize="8.3" fontWeight="700">Template Type:</text>
          <text x="518" y="140" fill="#334155" fontSize="8">Service Reply / Flex</text>
          <text x="518" y="162" fill="#5B21B6" fontSize="8.3" fontWeight="700">Grounding:</text>
          <text x="518" y="176" fill="#334155" fontSize="8">Case Context +</text>
          <text x="518" y="190" fill="#334155" fontSize="8">Knowledge RAG Data</text>
          <text x="518" y="212" fill="#5B21B6" fontSize="8.3" fontWeight="700">Delivery:</text>
          <text x="518" y="226" fill="#334155" fontSize="8">Agentforce Topic +</text>
          <text x="518" y="240" fill="#334155" fontSize="8">Custom Agent Action</text>
          <rect x="518" y="264" width="132" height="44" rx="6" fill="#FFFFFF" stroke="#C4B5FD" />
          <text x="584" y="283" fill="#5B21B6" fontSize="8" fontWeight="700" textAnchor="middle">Cited Replies</text>
          <text x="584" y="298" fill="#475569" fontSize="7.6" textAnchor="middle">Service Agent + Console</text>

          {/* Project 5 */}
          <rect x="672" y="70" width="152" height="252" rx="10" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.5" />
          <rect x="672" y="70" width="152" height="36" rx="10" fill="#BE123C" />
          <text x="748" y="86" fill="#FFFFFF" fontSize="9.2" fontWeight="700" textAnchor="middle">Project 5 (Advanced)</text>
          <text x="748" y="100" fill="#FFE4E6" fontSize="8.2" fontWeight="600" textAnchor="middle">Sales Recommendation</text>
          <text x="682" y="126" fill="#9F1239" fontSize="8.3" fontWeight="700">Template Type:</text>
          <text x="682" y="140" fill="#334155" fontSize="8">Flex (Multi-Input)</text>
          <text x="682" y="162" fill="#9F1239" fontSize="8.3" fontWeight="700">Grounding:</text>
          <text x="682" y="176" fill="#334155" fontSize="8">Account + Opportunity +</text>
          <text x="682" y="190" fill="#334155" fontSize="8">Flow/Apex Open Tasks</text>
          <text x="682" y="212" fill="#9F1239" fontSize="8.3" fontWeight="700">Delivery:</text>
          <text x="682" y="226" fill="#334155" fontSize="8">Flow / ConnectApi /</text>
          <text x="682" y="240" fill="#334155" fontSize="8">LWC Deal Coach</text>
          <rect x="682" y="264" width="132" height="44" rx="6" fill="#FFFFFF" stroke="#FDA4AF" />
          <text x="748" y="283" fill="#BE123C" fontSize="8" fontWeight="700" textAnchor="middle">Next Best Action</text>
          <text x="748" y="298" fill="#475569" fontSize="7.6" textAnchor="middle">Account + Opp Strategy</text>
        </svg>
      </div>
    );
  }

  return null;
};

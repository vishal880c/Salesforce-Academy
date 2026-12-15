import React, { useState } from 'react';
import { DiagramHotspot } from '../data/promptBuilderTutorialData';

interface PromptBuilderStepDiagramProps {
  stepNumber: number;
  caption: string;
  hotspots: DiagramHotspot[];
}

export const PromptBuilderStepDiagram: React.FC<PromptBuilderStepDiagramProps> = ({
  stepNumber,
  caption,
  hotspots,
}) => {
  const [activePin, setActivePin] = useState<number>(hotspots[0]?.number ?? 1);

  const pinStroke = (n: number) => (activePin === n ? '#FFFFFF' : '#FFFFFF');
  const pinFill = (n: number) => (activePin === n ? '#EA580C' : '#0176D3');

  const renderBadge = (n: number, x: number, y: number) => (
    <g
      key={`pin-${n}`}
      onClick={() => setActivePin(n)}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`Highlight annotation ${n}`}
    >
      {activePin === n && (
        <circle cx={x} cy={y} r="17" fill="#FB923C" fillOpacity="0.28" />
      )}
      <circle
        cx={x}
        cy={y}
        r="12"
        fill={pinFill(n)}
        stroke={pinStroke(n)}
        strokeWidth="2"
      />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="700"
      >
        {n}
      </text>
    </g>
  );

  const renderSvgContent = () => {
    switch (stepNumber) {
      case 1:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 1 Login and Lightning Home walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            {/* Left card: Login Form */}
            <rect x="24" y="24" width="290" height="282" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="122" y="42" width="94" height="34" rx="8" fill="#0176D3" />
            <text x="169" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Salesforce</text>
            <text x="44" y="98" fill="#475569" fontSize="11" fontWeight="600">login.salesforce.com</text>
            <text x="44" y="124" fill="#334155" fontSize="10" fontWeight="600">Username</text>
            <rect x="44" y="130" width="250" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="54" y="149" fill="#0F172A" fontSize="10">admin@ai-playground.dev</text>
            <text x="44" y="180" fill="#334155" fontSize="10" fontWeight="600">Password</text>
            <rect x="44" y="186" width="250" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="54" y="205" fill="#0F172A" fontSize="10">••••••••••••</text>
            <rect x="44" y="232" width="250" height="34" rx="6" fill="#0176D3" />
            <text x="169" y="253" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Log In</text>
            <text x="169" y="286" textAnchor="middle" fill="#64748B" fontSize="10">MFA Verified · Dev / AI Playground Org</text>

            {/* Arrow between Login & Lightning Home */}
            <path d="M 326 165 L 366 165" stroke="#0176D3" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="364,159 376,165 364,171" fill="#0176D3" />

            {/* Right panel: Lightning Home */}
            <rect x="384" y="24" width="412" height="282" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            {/* Global Header */}
            <rect x="384" y="24" width="412" height="40" rx="12" fill="#FFFFFF" />
            <line x1="384" y1="64" x2="796" y2="64" stroke="#E2E8F0" />
            <rect x="400" y="34" width="22" height="22" rx="5" fill="#E0F2FE" stroke="#0176D3" />
            <text x="411" y="49" textAnchor="middle" fill="#0176D3" fontSize="11" fontWeight="800">::: </text>
            <text x="432" y="49" fill="#0F172A" fontSize="12" fontWeight="700">Sales — Lightning Home</text>
            <rect x="580" y="34" width="140" height="22" rx="6" fill="#F1F5F9" />
            <text x="592" y="48" fill="#64748B" fontSize="10">Search Salesforce...</text>
            {/* Nav Ribbon */}
            <rect x="384" y="64" width="412" height="28" fill="#F8FAFC" />
            <text x="404" y="82" fill="#0176D3" fontSize="10" fontWeight="700">Home</text>
            <text x="454" y="82" fill="#475569" fontSize="10">Accounts</text>
            <text x="516" y="82" fill="#475569" fontSize="10">Contacts</text>
            <text x="578" y="82" fill="#475569" fontSize="10">Opportunities</text>
            {/* Home Cards */}
            <rect x="402" y="108" width="182" height="86" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="416" y="130" fill="#0F172A" fontSize="11" fontWeight="700">Quarterly Performance</text>
            <rect x="416" y="144" width="150" height="8" rx="4" fill="#BAE6FD" />
            <rect x="416" y="144" width="108" height="8" rx="4" fill="#0176D3" />
            <text x="416" y="174" fill="#475569" fontSize="10">72% Quota Attained</text>

            <rect x="598" y="108" width="182" height="86" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="612" y="130" fill="#0F172A" fontSize="11" fontWeight="700">Today&apos;s Tasks</text>
            <text x="612" y="152" fill="#475569" fontSize="10">• Review Burlington Account</text>
            <text x="612" y="170" fill="#475569" fontSize="10">• Test Einstein AI Summary</text>

            <rect x="402" y="206" width="378" height="82" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
            <text x="418" y="232" fill="#1E3A8A" fontSize="11" fontWeight="700">Lightning Experience Confirmed</text>
            <text x="418" y="252" fill="#334155" fontSize="10">You are ready for Step 2: open Setup using the top-right Gear icon.</text>

            {renderBadge(1, 294, 249)}
            {renderBadge(2, 411, 32)}
            {renderBadge(3, 766, 224)}
          </svg>
        );

      case 2:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 2 Open Salesforce Setup and Quick Find walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            {/* Left frame: Gear Dropdown */}
            <rect x="24" y="24" width="320" height="282" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="24" y="24" width="320" height="44" rx="12" fill="#FFFFFF" />
            <line x1="24" y1="68" x2="344" y2="68" stroke="#E2E8F0" />
            <text x="42" y="51" fill="#0F172A" fontSize="12" fontWeight="700">Lightning Header</text>
            {/* Gear Highlight */}
            <rect x="258" y="34" width="32" height="24" rx="6" fill="#DBEAFE" stroke="#0176D3" strokeWidth="1.5" />
            <circle cx="274" cy="46" r="6" fill="none" stroke="#0176D3" strokeWidth="2" />
            <circle cx="312" cy="46" r="11" fill="#0B2241" />
            <text x="312" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">SA</text>

            {/* Dropdown Menu */}
            <rect x="130" y="74" width="194" height="172" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <rect x="138" y="84" width="178" height="42" rx="6" fill="#EFF6FF" stroke="#0176D3" />
            <text x="150" y="102" fill="#0176D3" fontSize="11" fontWeight="700">Setup</text>
            <text x="150" y="117" fill="#475569" fontSize="9.5">Opens Setup in a new tab</text>
            <text x="150" y="148" fill="#475569" fontSize="11">Service Setup</text>
            <text x="150" y="176" fill="#475569" fontSize="11">Developer Console</text>
            <text x="150" y="204" fill="#475569" fontSize="11">Edit Page</text>
            <text x="150" y="230" fill="#64748B" fontSize="10">Setup Home Tab Opens -&gt;</text>

            {/* Arrow */}
            <path d="M 356 165 L 392 165" stroke="#0176D3" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="390,159 402,165 390,171" fill="#0176D3" />

            {/* Right frame: Setup Home + Quick Find */}
            <rect x="408" y="24" width="388" height="282" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="408" y="24" width="388" height="40" rx="12" fill="#0B2241" />
            <text x="426" y="48" fill="#FFFFFF" fontSize="12" fontWeight="700">Setup</text>
            <rect x="486" y="32" width="56" height="24" rx="4" fill="#0176D3" />
            <text x="514" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">Home</text>
            <text x="562" y="48" fill="#CBD5E1" fontSize="10">Object Manager</text>

            {/* Left Setup Sidebar */}
            <rect x="408" y="64" width="166" height="242" fill="#F8FAFC" />
            <line x1="574" y1="64" x2="574" y2="306" stroke="#E2E8F0" />
            <text x="420" y="84" fill="#334155" fontSize="10" fontWeight="700">Setup Tree</text>
            <rect x="418" y="92" width="146" height="28" rx="6" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="428" y="110" fill="#0F172A" fontSize="10">Quick Find...</text>
            <text x="422" y="140" fill="#475569" fontSize="10">• Administration</text>
            <text x="422" y="160" fill="#475569" fontSize="10">• Platform Tools</text>
            <text x="430" y="180" fill="#0176D3" fontSize="10" fontWeight="600">• Einstein</text>
            <text x="422" y="200" fill="#475569" fontSize="10">• Process Automation</text>
            <text x="422" y="220" fill="#475569" fontSize="10">• Settings</text>

            {/* Setup Home Main Canvas */}
            <text x="594" y="94" fill="#0F172A" fontSize="13" fontWeight="700">Setup Home</text>
            <rect x="594" y="108" width="184" height="62" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="606" y="129" fill="#0F172A" fontSize="10.5" fontWeight="700">Create &amp; Configure</text>
            <text x="606" y="148" fill="#64748B" fontSize="9.5">Users, Objects, Flows &amp; AI</text>

            <rect x="594" y="184" width="184" height="104" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
            <text x="606" y="206" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Tip for Beginners</text>
            <text x="606" y="226" fill="#334155" fontSize="9.5">Always search inside Quick Find</text>
            <text x="606" y="242" fill="#334155" fontSize="9.5">on the left—not the top CRM</text>
            <text x="606" y="258" fill="#334155" fontSize="9.5">Global Search bar.</text>

            {renderBadge(1, 274, 24)}
            {renderBadge(2, 314, 104)}
            {renderBadge(3, 554, 106)}
          </svg>
        );

      case 3:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 3 Find Prompt Builder walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="24" y="20" width="772" height="290" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="24" y="20" width="772" height="40" rx="12" fill="#0B2241" />
            <text x="44" y="45" fill="#FFFFFF" fontSize="12" fontWeight="700">Setup Home &gt; Einstein Generative AI &gt; Prompt Builder</text>

            {/* Left Setup Sidebar */}
            <rect x="24" y="60" width="228" height="250" fill="#F8FAFC" />
            <line x1="252" y1="60" x2="252" y2="310" stroke="#E2E8F0" />
            <rect x="38" y="78" width="200" height="30" rx="6" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="48" y="97" fill="#0F172A" fontSize="11" fontWeight="600">Prompt Builder</text>

            <text x="42" y="132" fill="#64748B" fontSize="10" fontWeight="700">EINSTEIN GENERATIVE AI</text>
            <rect x="38" y="142" width="200" height="30" rx="6" fill="#DBEAFE" stroke="#0176D3" />
            <text x="50" y="161" fill="#0176D3" fontSize="11" fontWeight="700">Prompt Builder</text>
            <text x="50" y="192" fill="#475569" fontSize="10.5">Einstein Setup</text>
            <text x="50" y="216" fill="#475569" fontSize="10.5">Einstein Trust Layer</text>

            {/* Right Main Panel */}
            <text x="276" y="96" fill="#0F172A" fontSize="16" fontWeight="700">Prompt Builder</text>
            <text x="276" y="114" fill="#475569" fontSize="10.5">Create, manage, and activate CRM-grounded generative AI prompt templates.</text>
            <rect x="626" y="78" width="148" height="32" rx="6" fill="#0176D3" />
            <text x="700" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">New Prompt Template</text>

            {/* Table Header */}
            <rect x="276" y="134" width="498" height="28" rx="4" fill="#F1F5F9" />
            <text x="290" y="152" fill="#475569" fontSize="10" fontWeight="700">PROMPT TEMPLATE NAME</text>
            <text x="486" y="152" fill="#475569" fontSize="10" fontWeight="700">TYPE</text>
            <text x="610" y="152" fill="#475569" fontSize="10" fontWeight="700">OBJECT</text>
            <text x="706" y="152" fill="#475569" fontSize="10" fontWeight="700">STATUS</text>

            <line x1="276" y1="194" x2="774" y2="194" stroke="#E2E8F0" />
            <text x="290" y="182" fill="#0176D3" fontSize="10.5" fontWeight="600">Summarize Account Highlights</text>
            <text x="486" y="182" fill="#334155" fontSize="10">Record Summary</text>
            <text x="610" y="182" fill="#334155" fontSize="10">Account</text>
            <text x="706" y="182" fill="#059669" fontSize="10" fontWeight="700">Active</text>

            <rect x="276" y="216" width="498" height="72" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
            <text x="292" y="240" fill="#92400E" fontSize="11" fontWeight="700">Prompt Builder Not Visible Yet?</text>
            <text x="292" y="258" fill="#78350F" fontSize="10">Proceed to Step 4 (Einstein Setup) and Step 5 (Prompt Template Manager Permission Set)</text>
            <text x="292" y="274" fill="#78350F" fontSize="10">to unlock full access in Setup.</text>

            {renderBadge(1, 224, 92)}
            {renderBadge(2, 224, 157)}
            {renderBadge(3, 520, 148)}
          </svg>
        );

      case 4:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 4 Enable Einstein Generative AI walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="24" y="20" width="772" height="290" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="24" y="20" width="772" height="40" rx="12" fill="#0B2241" />
            <text x="44" y="45" fill="#FFFFFF" fontSize="12" fontWeight="700">Setup Home &gt; Einstein Setup</text>

            {/* Left Quick Find */}
            <rect x="24" y="60" width="218" height="250" fill="#F8FAFC" />
            <line x1="242" y1="60" x2="242" y2="310" stroke="#E2E8F0" />
            <rect x="38" y="78" width="190" height="30" rx="6" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="48" y="97" fill="#0F172A" fontSize="11" fontWeight="600">Einstein Setup</text>
            <rect x="38" y="124" width="190" height="30" rx="6" fill="#DBEAFE" stroke="#0176D3" />
            <text x="48" y="143" fill="#0176D3" fontSize="11" fontWeight="700">Einstein Setup</text>

            {/* Main Panel */}
            <text x="268" y="94" fill="#0F172A" fontSize="16" fontWeight="700">Einstein Setup</text>
            <text x="268" y="114" fill="#475569" fontSize="10.5">Verify Generative AI availability and turn on Einstein features for your organization.</text>

            {/* Toggle Card */}
            <rect x="268" y="132" width="504" height="82" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="288" y="160" fill="#0F172A" fontSize="13" fontWeight="700">Turn on Einstein</text>
            <text x="288" y="180" fill="#475569" fontSize="10.5">Enables Prompt Builder, Einstein Trust Layer, and Generative AI services.</text>
            {/* Active Switch */}
            <rect x="694" y="154" width="56" height="28" rx="14" fill="#059669" />
            <circle cx="736" cy="168" r="10" fill="#FFFFFF" />
            <text x="712" y="172" fill="#FFFFFF" fontSize="9.5" fontWeight="700">ON</text>

            {/* Verification Card */}
            <rect x="268" y="228" width="504" height="64" rx="10" fill="#ECFDF5" stroke="#6EE7B7" />
            <text x="288" y="254" fill="#065F46" fontSize="11.5" fontWeight="700">Activation Verified · Next Action: Hard-Refresh Browser</text>
            <text x="288" y="274" fill="#047857" fontSize="10">Press Ctrl+Shift+R (Cmd+Shift+R on Mac) so Prompt Builder &amp; Permission Sets update in Setup.</text>

            {renderBadge(1, 214, 93)}
            {renderBadge(2, 724, 146)}
            {renderBadge(3, 744, 248)}
          </svg>
        );

      case 5:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 5 Assign Prompt Template Manager Permission Set walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="24" y="20" width="772" height="290" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="24" y="20" width="772" height="40" rx="12" fill="#0B2241" />
            <text x="44" y="45" fill="#FFFFFF" fontSize="12" fontWeight="700">Setup &gt; Users &gt; Permission Sets &gt; Prompt Template Manager</text>

            {/* Left Column: Permission Sets Search */}
            <rect x="42" y="76" width="212" height="216" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="56" y="98" fill="#0F172A" fontSize="11" fontWeight="700">1. Search Permission Sets</text>
            <rect x="56" y="108" width="184" height="26" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="64" y="125" fill="#0F172A" fontSize="10">Permission Sets</text>
            <rect x="56" y="148" width="184" height="30" rx="5" fill="#DBEAFE" stroke="#0176D3" />
            <text x="64" y="167" fill="#0176D3" fontSize="10" fontWeight="700">Prompt Template Manager</text>
            <rect x="56" y="186" width="184" height="30" rx="5" fill="#FFFFFF" stroke="#E2E8F0" />
            <text x="64" y="205" fill="#334155" fontSize="10">Prompt Template User</text>
            <text x="56" y="244" fill="#64748B" fontSize="9">Manager = Build templates</text>
            <text x="56" y="260" fill="#64748B" fontSize="9">User = Run templates in CRM</text>

            {/* Right Column: Manage Assignments */}
            <rect x="274" y="76" width="500" height="216" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
            <text x="294" y="100" fill="#0F172A" fontSize="13" fontWeight="700">Prompt Template Manager</text>
            <rect x="614" y="84" width="144" height="30" rx="6" fill="#0176D3" />
            <text x="686" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Manage Assignments</text>
            <line x1="294" y1="126" x2="754" y2="126" stroke="#E2E8F0" />

            <text x="294" y="148" fill="#475569" fontSize="10.5" fontWeight="700">Assigned Users (Add Assignment -&gt; Select User -&gt; Assign)</text>
            <rect x="294" y="160" width="460" height="34" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <rect x="308" y="170" width="14" height="14" rx="3" fill="#0176D3" />
            <text x="312" y="181" fill="#FFFFFF" fontSize="10" fontWeight="700">✓</text>
            <text x="334" y="181" fill="#0F172A" fontSize="10.5" fontWeight="600">System Administrator (admin@ai-playground.dev)</text>
            <text x="668" y="181" fill="#059669" fontSize="10" fontWeight="700">Assigned</text>

            <rect x="646" y="236" width="108" height="32" rx="6" fill="#0B2241" />
            <text x="700" y="256" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Assign</text>
            <text x="294" y="256" fill="#64748B" fontSize="10">Tip: Also assign Prompt Template User to Sales/Service Reps.</text>

            {renderBadge(1, 224, 120)}
            {renderBadge(2, 224, 162)}
            {renderBadge(3, 686, 80)}
          </svg>
        );

      case 6:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 6 Open Prompt Builder after permissions walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="24" y="20" width="772" height="290" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="24" y="20" width="772" height="40" rx="12" fill="#0B2241" />
            <text x="44" y="45" fill="#FFFFFF" fontSize="12" fontWeight="700">Setup &gt; Prompt Builder (Permissions Active)</text>

            {/* Header area */}
            <rect x="44" y="76" width="732" height="58" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="62" y="100" fill="#0F172A" fontSize="14" fontWeight="700">Prompt Builder</text>
            <text x="62" y="118" fill="#475569" fontSize="10">Build custom prompt templates grounded in Salesforce CRM data.</text>
            <rect x="606" y="88" width="154" height="34" rx="7" fill="#0176D3" />
            <text x="683" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">+ New Prompt Template</text>

            {/* Templates Table */}
            <rect x="44" y="150" width="732" height="30" rx="4" fill="#F1F5F9" />
            <text x="62" y="169" fill="#475569" fontSize="10" fontWeight="700">TEMPLATE NAME</text>
            <text x="310" y="169" fill="#475569" fontSize="10" fontWeight="700">TYPE</text>
            <text x="470" y="169" fill="#475569" fontSize="10" fontWeight="700">STATUS</text>
            <text x="610" y="169" fill="#475569" fontSize="10" fontWeight="700">LAST MODIFIED</text>

            <text x="62" y="204" fill="#0176D3" fontSize="11" fontWeight="600">Standard Sales Email Intro</text>
            <text x="310" y="204" fill="#334155" fontSize="10.5">Sales Email</text>
            <text x="470" y="204" fill="#059669" fontSize="10.5" fontWeight="700">Active</text>
            <text x="610" y="204" fill="#64748B" fontSize="10.5">Standard Template</text>
            <line x1="44" y1="220" x2="776" y2="220" stroke="#E2E8F0" />

            <text x="62" y="244" fill="#0176D3" fontSize="11" fontWeight="600">Standard Case Summary</text>
            <text x="310" y="244" fill="#334155" fontSize="10.5">Record Summary</text>
            <text x="470" y="244" fill="#059669" fontSize="10.5" fontWeight="700">Active</text>
            <text x="610" y="244" fill="#64748B" fontSize="10.5">Standard Template</text>

            {renderBadge(1, 62, 74)}
            {renderBadge(2, 756, 88)}
            {renderBadge(3, 470, 148)}
          </svg>
        );

      case 7:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 7 Create First Prompt Template modal walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#E2E8F0" />
            <rect x="86" y="18" width="648" height="294" rx="12" fill="#FFFFFF" stroke="#94A3B8" />
            <rect x="86" y="18" width="648" height="44" rx="12" fill="#FFFFFF" />
            <line x1="86" y1="62" x2="734" y2="62" stroke="#E2E8F0" />
            <text x="410" y="45" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700">New Prompt Template</text>

            <text x="116" y="84" fill="#334155" fontSize="10.5" fontWeight="700">* Prompt Template Type</text>
            <rect x="116" y="90" width="282" height="30" rx="6" fill="#EFF6FF" stroke="#0176D3" strokeWidth="1.5" />
            <text x="128" y="109" fill="#0F172A" fontSize="11" fontWeight="600">Flex</text>

            <text x="422" y="84" fill="#334155" fontSize="10.5" fontWeight="700">* Prompt Template Name</text>
            <rect x="422" y="90" width="282" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="434" y="109" fill="#0F172A" fontSize="11">Account Executive Summary</text>

            <text x="116" y="142" fill="#334155" fontSize="10.5" fontWeight="700">* API Name</text>
            <rect x="116" y="148" width="282" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="128" y="167" fill="#0F172A" fontSize="10.5" fontFamily="monospace">Account_Executive_Summary</text>

            <text x="422" y="142" fill="#334155" fontSize="10.5" fontWeight="700">Description</text>
            <rect x="422" y="148" width="282" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="434" y="167" fill="#475569" fontSize="10">Concise &lt;100-word Account summary</text>

            {/* Input Resources Section */}
            <rect x="116" y="194" width="588" height="64" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="132" y="214" fill="#0F172A" fontSize="11" fontWeight="700">Configure Input Resources (Sources)</text>
            <text x="132" y="236" fill="#334155" fontSize="10.5">Name: </text>
            <text x="172" y="236" fill="#0176D3" fontSize="10.5" fontWeight="700">Account</text>
            <text x="258" y="236" fill="#334155" fontSize="10.5">Source Type: </text>
            <text x="332" y="236" fill="#0F172A" fontSize="10.5" fontWeight="600">Object</text>
            <text x="420" y="236" fill="#334155" fontSize="10.5">Object: </text>
            <text x="466" y="236" fill="#0176D3" fontSize="10.5" fontWeight="700">Account</text>

            <rect x="614" y="270" width="90" height="30" rx="6" fill="#0176D3" />
            <text x="659" y="289" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Next</text>

            {renderBadge(1, 386, 90)}
            {renderBadge(2, 692, 90)}
            {renderBadge(3, 692, 206)}
            {renderBadge(4, 704, 274)}
          </svg>
        );

      case 8:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 8 Write Prompt and Insert Account Resources walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="20" y="18" width="780" height="294" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="20" y="18" width="780" height="40" rx="12" fill="#0B2241" />
            <text x="40" y="43" fill="#FFFFFF" fontSize="12" fontWeight="700">Prompt Template Workspace — Account Executive Summary</text>

            {/* Toolbar above editor */}
            <rect x="38" y="70" width="492" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="48" y="76" width="128" height="24" rx="5" fill="#0176D3" />
            <text x="112" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">Insert Resource ▾</text>
            <text x="190" y="92" fill="#64748B" fontSize="10">Account &gt; Name, Industry, Type, Website</text>

            {/* Prompt Editor Box */}
            <rect x="38" y="114" width="492" height="184" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="52" y="136" fill="#0F172A" fontSize="10.5" fontWeight="600">You are a professional Salesforce CRM assistant.</text>
            <text x="52" y="156" fill="#334155" fontSize="10">Generate a summary containing:</text>
            <text x="52" y="176" fill="#334155" fontSize="10">1. Account Name: </text>
            <rect x="148" y="164" width="134" height="17" rx="4" fill="#DBEAFE" />
            <text x="154" y="176" fill="#0176D3" fontSize="9.5" fontFamily="monospace">{'{!$Input:Account.Name}'}</text>

            <text x="52" y="198" fill="#334155" fontSize="10">2. Industry: </text>
            <rect x="118" y="186" width="150" height="17" rx="4" fill="#DBEAFE" />
            <text x="124" y="198" fill="#0176D3" fontSize="9.5" fontFamily="monospace">{'{!$Input:Account.Industry}'}</text>

            <text x="52" y="220" fill="#334155" fontSize="10">3. Type: </text>
            <rect x="102" y="208" width="128" height="17" rx="4" fill="#DBEAFE" />
            <text x="108" y="220" fill="#0176D3" fontSize="9.5" fontFamily="monospace">{'{!$Input:Account.Type}'}</text>

            <text x="52" y="242" fill="#334155" fontSize="10">4. Website: </text>
            <rect x="116" y="230" width="148" height="17" rx="4" fill="#DBEAFE" />
            <text x="122" y="242" fill="#0176D3" fontSize="9.5" fontFamily="monospace">{'{!$Input:Account.Website}'}</text>

            <text x="52" y="268" fill="#475569" fontSize="9.5">Instructions: Simple English · Under 100 words · Do not invent missing information.</text>

            {/* Right Model Sidebar */}
            <rect x="546" y="70" width="236" height="228" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="562" y="94" fill="#0F172A" fontSize="11.5" fontWeight="700">Model Configuration</text>
            <rect x="562" y="106" width="204" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="572" y="125" fill="#0F172A" fontSize="10.5">OpenAI GPT-4o mini</text>
            <text x="562" y="160" fill="#0F172A" fontSize="11" fontWeight="700">Resource Picker Tree</text>
            <text x="562" y="180" fill="#0176D3" fontSize="10" fontWeight="600">▾ Input: Account</text>
            <text x="576" y="198" fill="#334155" fontSize="10">• Account Name</text>
            <text x="576" y="216" fill="#334155" fontSize="10">• Account Industry</text>
            <text x="576" y="234" fill="#334155" fontSize="10">• Account Type</text>
            <text x="576" y="252" fill="#334155" fontSize="10">• Account Website</text>

            {renderBadge(1, 494, 132)}
            {renderBadge(2, 168, 76)}
            {renderBadge(3, 290, 174)}
            {renderBadge(4, 764, 92)}
          </svg>
        );

      case 9:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 9 Preview Settings, Resolved Prompt, and Generated Response diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="20" y="18" width="780" height="294" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            <rect x="20" y="18" width="780" height="40" rx="12" fill="#0B2241" />
            <text x="40" y="43" fill="#FFFFFF" fontSize="12" fontWeight="700">Prompt Builder — Preview &amp; Test Mode</text>

            {/* Preview Settings Bar */}
            <rect x="38" y="70" width="744" height="52" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="54" y="90" fill="#475569" fontSize="10" fontWeight="700">PREVIEW SETTINGS — Select Account Record:</text>
            <rect x="310" y="79" width="286" height="32" rx="6" fill="#FFFFFF" stroke="#0176D3" />
            <text x="322" y="99" fill="#0F172A" fontSize="10.5" fontWeight="600">Burlington Textiles Corp of America</text>
            <rect x="614" y="79" width="150" height="32" rx="6" fill="#0176D3" />
            <text x="689" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Preview</text>

            {/* Resolved Prompt Panel */}
            <rect x="38" y="136" width="362" height="160" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="54" y="158" fill="#0F172A" fontSize="11.5" fontWeight="700">Resolved Prompt (CRM Grounded)</text>
            <line x1="54" y1="168" x2="384" y2="168" stroke="#E2E8F0" />
            <text x="54" y="188" fill="#334155" fontSize="9.8">1. Account Name: Burlington Textiles Corp of America</text>
            <text x="54" y="206" fill="#334155" fontSize="9.8">2. Account Industry: Apparel</text>
            <text x="54" y="224" fill="#334155" fontSize="9.8">3. Account Type: Customer - Direct</text>
            <text x="54" y="242" fill="#334155" fontSize="9.8">4. Account Website: www.burlington.com</text>
            <text x="54" y="274" fill="#059669" fontSize="9.8" fontWeight="700">All 4 merge fields resolved cleanly</text>

            {/* Generated Response Panel */}
            <rect x="418" y="136" width="364" height="160" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="434" y="158" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Generated Response (AI Output)</text>
            <line x1="434" y1="168" x2="764" y2="168" stroke="#BFDBFE" />
            <text x="434" y="190" fill="#0F172A" fontSize="10">Burlington Textiles Corp of America is a</text>
            <text x="434" y="207" fill="#0F172A" fontSize="10">Customer - Direct account in the Apparel</text>
            <text x="434" y="224" fill="#0F172A" fontSize="10">industry. Website: www.burlington.com.</text>
            <text x="434" y="266" fill="#0176D3" fontSize="9.8" fontWeight="700">24 words · Zero invented claims</text>

            {renderBadge(1, 584, 79)}
            {renderBadge(2, 756, 79)}
            {renderBadge(3, 382, 152)}
            {renderBadge(4, 764, 152)}
          </svg>
        );

      case 10:
      default:
        return (
          <svg viewBox="0 0 820 330" className="w-full h-auto" role="img" aria-label="Step 10 Save, Activate, and Version Control walkthrough diagram">
            <rect width="820" height="330" rx="14" fill="#F4F6F9" />
            <rect x="20" y="18" width="780" height="294" rx="12" fill="#FFFFFF" stroke="#D8DDE6" />
            {/* Top Action Toolbar */}
            <rect x="20" y="18" width="780" height="54" rx="12" fill="#0B2241" />
            <text x="42" y="42" fill="#FFFFFF" fontSize="13" fontWeight="700">Account Executive Summary</text>
            <text x="42" y="58" fill="#93C5FD" fontSize="10">Version 1 · Ready for activation</text>

            <rect x="444" y="30" width="90" height="30" rx="6" fill="#1E293B" stroke="#64748B" />
            <text x="489" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Save</text>

            <rect x="548" y="30" width="106" height="30" rx="6" fill="#059669" />
            <text x="601" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Activate</text>

            <rect x="668" y="30" width="114" height="30" rx="6" fill="#0176D3" />
            <text x="725" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Save As ▾</text>

            {/* Version Lifecycle Diagram below */}
            <rect x="46" y="106" width="212" height="174" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="64" y="132" fill="#475569" fontSize="11" fontWeight="700">Version 1 (Draft)</text>
            <text x="64" y="156" fill="#334155" fontSize="10">• Editable instructions</text>
            <text x="64" y="176" fill="#334155" fontSize="10">• Test in Preview</text>
            <text x="64" y="196" fill="#334155" fontSize="10">• Hidden from Flows &amp; Pages</text>

            <path d="M 268 190 L 304 190" stroke="#059669" strokeWidth="2.5" />
            <polygon points="302,184 314,190 302,196" fill="#059669" />

            <rect x="320" y="106" width="212" height="174" rx="10" fill="#ECFDF5" stroke="#34D399" />
            <text x="338" y="132" fill="#065F46" fontSize="11" fontWeight="700">Version 1 (Active)</text>
            <text x="338" y="156" fill="#047857" fontSize="10">• Live across Flows &amp; Apex</text>
            <text x="338" y="176" fill="#047857" fontSize="10">• Locked for audit safety</text>
            <text x="338" y="196" fill="#047857" fontSize="10">• Ready for Agentforce</text>

            <path d="M 542 190 L 578 190" stroke="#0176D3" strokeWidth="2.5" />
            <polygon points="576,184 588,190 576,196" fill="#0176D3" />

            <rect x="594" y="106" width="184" height="174" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="610" y="132" fill="#1E3A8A" fontSize="11" fontWeight="700">Save as New Version</text>
            <text x="610" y="156" fill="#334155" fontSize="10">• Creates Draft v2</text>
            <text x="610" y="176" fill="#334155" fontSize="10">• v1 stays live while</text>
            <text x="610" y="192" fill="#334155" fontSize="10">  you test v2 changes</text>

            {renderBadge(1, 489, 24)}
            {renderBadge(2, 601, 24)}
            {renderBadge(3, 725, 24)}
          </svg>
        );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          Interactive UI Walkthrough Diagram · Step {stepNumber}
        </span>
        <span>Click any numbered marker to highlight its action below</span>
      </div>

      <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-950/60">
        {renderSvgContent()}
      </div>

      {/* Annotated Legend Below Image */}
      <div className="px-4 py-3.5 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {caption}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {hotspots.map((spot) => {
            const selected = activePin === spot.number;
            return (
              <button
                key={spot.number}
                type="button"
                onClick={() => setActivePin(spot.number)}
                className={`text-left p-2.5 rounded-xl border transition-colors ${
                  selected
                    ? 'bg-sky-50/90 dark:bg-sky-950/30 border-[#0176D3]'
                    : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-[#0176D3]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                      selected ? 'bg-orange-600 text-white' : 'bg-[#0176D3] text-white'
                    }`}
                  >
                    {spot.number}
                  </span>
                  <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {spot.label}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {spot.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

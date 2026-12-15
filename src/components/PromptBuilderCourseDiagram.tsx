import React from 'react';

interface PromptBuilderCourseDiagramProps {
  moduleNumber: number;
  lessonTitle: string;
  highlight: string;
}

export const PromptBuilderCourseDiagram: React.FC<PromptBuilderCourseDiagramProps> = ({
  moduleNumber,
  lessonTitle,
  highlight,
}) => {
  const renderScene = () => {
    switch (moduleNumber) {
      case 1:
        // Module 1: Introduction - CRM + Prompt Builder + Trust Layer + LLM
        return (
          <g>
            <rect x="24" y="64" width="160" height="128" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="24" y="64" width="160" height="32" rx="12" fill="#0176D3" />
            <text x="104" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              Salesforce CRM Data
            </text>
            <text x="38" y="116" fill="#0F172A" fontSize="10.5" fontWeight="600">Account &amp; Contact</text>
            <text x="38" y="136" fill="#475569" fontSize="10">Opportunity Stage</text>
            <text x="38" y="156" fill="#475569" fontSize="10">Case History &amp; Notes</text>
            <text x="38" y="176" fill="#0176D3" fontSize="9.5" fontWeight="600">Verified Grounding</text>

            <path d="M188 128 L236 128" stroke="#0176D3" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />

            <rect x="242" y="54" width="184" height="148" rx="12" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.8" />
            <text x="334" y="78" textAnchor="middle" fill="#0B2241" fontSize="11.5" fontWeight="800">
              Prompt Builder
            </text>
            <rect x="256" y="92" width="156" height="42" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="334" y="110" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">
              Reusable Instructions
            </text>
            <text x="334" y="125" textAnchor="middle" fill="#0176D3" fontSize="9.5" fontFamily="monospace">
              {'{!$Input:Account.Name}'}
            </text>
            <rect x="256" y="144" width="156" height="42" rx="8" fill="#0B2241" />
            <text x="334" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              Einstein Trust Layer
            </text>
            <text x="334" y="177" textAnchor="middle" fill="#7DD3FC" fontSize="9">
              Masking &amp; Zero Retention
            </text>

            <path d="M430 128 L478 128" stroke="#0176D3" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />

            <rect x="484" y="64" width="172" height="128" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="484" y="64" width="172" height="32" rx="12" fill="#0F172A" />
            <text x="570" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              LLM &amp; CRM Delivery
            </text>
            <text x="498" y="116" fill="#0F172A" fontSize="10.5" fontWeight="600">Sales Email Drafts</text>
            <text x="498" y="136" fill="#475569" fontSize="10">Lightning Field Summary</text>
            <text x="498" y="156" fill="#475569" fontSize="10">Flow &amp; Apex Actions</text>
            <text x="498" y="176" fill="#059669" fontSize="9.5" fontWeight="700">Agentforce Ready</text>
          </g>
        );

      case 2:
        // Module 2: Salesforce Setup Flow
        return (
          <g>
            {[
              { x: 24, n: '1', title: 'Setup Gear', sub: 'Quick Find Box' },
              { x: 184, n: '2', title: 'Einstein Setup', sub: 'Enable GenAI Toggle' },
              { x: 344, n: '3', title: 'Permission Sets', sub: 'Manager & User' },
              { x: 504, n: '4', title: 'Prompt Builder', sub: 'New Template Ready' },
            ].map((step, i) => (
              <g key={step.n}>
                <rect
                  x={step.x}
                  y="74"
                  width="136"
                  height="112"
                  rx="12"
                  fill={i === 3 ? '#EEF4FF' : '#FFFFFF'}
                  stroke={i === 3 ? '#0176D3' : '#CBD5E1'}
                  strokeWidth={i === 3 ? '1.8' : '1.5'}
                />
                <circle cx={step.x + 26} cy="102" r="13" fill="#0176D3" />
                <text x={step.x + 26} y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
                  {step.n}
                </text>
                <text x={step.x + 16} y="136" fill="#0F172A" fontSize="11" fontWeight="700">
                  {step.title}
                </text>
                <text x={step.x + 16} y="156" fill="#475569" fontSize="10">
                  {step.sub}
                </text>
                {i < 3 && (
                  <path
                    d={`M${step.x + 140} 130 L${step.x + 156} 130`}
                    stroke="#0176D3"
                    strokeWidth="2.2"
                    markerEnd="url(#arrowBlue)"
                  />
                )}
              </g>
            ))}
          </g>
        );

      case 3:
        // Module 3: Prompt Template Lifecycle & Versioning
        return (
          <g>
            <rect x="28" y="72" width="144" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="100" y="98" textAnchor="middle" fill="#0176D3" fontSize="11" fontWeight="800">
              1. Create Draft
            </text>
            <text x="100" y="122" textAnchor="middle" fill="#334155" fontSize="10">Select Template Type</text>
            <text x="100" y="140" textAnchor="middle" fill="#334155" fontSize="10">Set API Name &amp; Inputs</text>
            <text x="100" y="160" textAnchor="middle" fill="#64748B" fontSize="9.5">Status: Inactive Draft</text>

            <path d="M176 127 L206 127" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="210" y="72" width="144" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="282" y="98" textAnchor="middle" fill="#0B2241" fontSize="11" fontWeight="800">
              2. Save &amp; Version
            </text>
            <text x="282" y="122" textAnchor="middle" fill="#334155" fontSize="10">Edit v1 / Save As v2</text>
            <text x="282" y="140" textAnchor="middle" fill="#334155" fontSize="10">Preview Sample Records</text>
            <text x="282" y="160" textAnchor="middle" fill="#64748B" fontSize="9.5">Safe Iteration</text>

            <path d="M358 127 L388 127" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="392" y="66" width="258" height="122" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
            <text x="521" y="94" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="800">
              3. Activate Version (Live)
            </text>
            <text x="521" y="118" textAnchor="middle" fill="#064E3B" fontSize="10">
              1 Active Version per API Name at a time
            </text>
            <text x="521" y="138" textAnchor="middle" fill="#064E3B" fontSize="10">
              Visible in Lightning, Flow, Apex &amp; Agentforce
            </text>
            <text x="521" y="160" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">
              Locked Against Accidental Edits
            </text>
          </g>
        );

      case 4:
        // Module 4: 5 Template Types
        return (
          <g>
            {[
              { x: 20, title: 'Sales Email', desc: 'Recipient + Deal' },
              { x: 148, title: 'Field Gen', desc: 'Dynamic Form Field' },
              { x: 276, title: 'Record Sum', desc: 'Overview Briefing' },
              { x: 404, title: 'Flex', desc: 'Multi-Input Flow/Apex' },
              { x: 532, title: 'Service Reply', desc: 'Case + Knowledge' },
            ].map((t, idx) => (
              <g key={t.title}>
                <rect
                  x={t.x}
                  y="74"
                  width="116"
                  height="112"
                  rx="10"
                  fill={idx === 3 ? '#EEF4FF' : '#FFFFFF'}
                  stroke={idx === 3 ? '#0176D3' : '#CBD5E1'}
                  strokeWidth={idx === 3 ? '1.8' : '1.4'}
                />
                <rect x={t.x} y="74" width="116" height="28" rx="10" fill={idx === 3 ? '#0176D3' : '#0B2241'} />
                <text x={t.x + 58} y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  {t.title}
                </text>
                <text x={t.x + 58} y="128" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">
                  {t.desc}
                </text>
                <text x={t.x + 58} y="152" textAnchor="middle" fill="#64748B" fontSize="9">
                  Prompt Template
                </text>
              </g>
            ))}
          </g>
        );

      case 5:
        // Module 5: Prompt Builder Workspace Components
        return (
          <g>
            <rect x="24" y="60" width="210" height="140" rx="10" fill="#FFFFFF" stroke="#0176D3" strokeWidth="1.6" />
            <text x="38" y="84" fill="#0176D3" fontSize="11" fontWeight="800">Prompt Workspace</text>
            <rect x="38" y="96" width="182" height="26" rx="6" fill="#F1F5F9" />
            <text x="48" y="113" fill="#0F172A" fontSize="9.5" fontWeight="600">1. Role &amp; Instructions</text>
            <rect x="38" y="128" width="182" height="26" rx="6" fill="#EEF4FF" />
            <text x="48" y="145" fill="#0176D3" fontSize="9.5" fontFamily="monospace">{'2. {!$Input:Account}'}</text>
            <rect x="38" y="160" width="182" height="26" rx="6" fill="#F1F5F9" />
            <text x="48" y="177" fill="#0F172A" fontSize="9.5" fontWeight="600">3. Output Formatting Rules</text>

            <path d="M238 130 L268 130" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="272" y="60" width="176" height="140" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="286" y="84" fill="#0B2241" fontSize="11" fontWeight="800">Resource Picker</text>
            <text x="286" y="108" fill="#334155" fontSize="10">Object Merge Fields</text>
            <text x="286" y="128" fill="#334155" fontSize="10">Related Lists</text>
            <text x="286" y="148" fill="#334155" fontSize="10">Flows &amp; Invocable Apex</text>
            <text x="286" y="168" fill="#334155" fontSize="10">Data 360 DMOs</text>

            <path d="M452 130 L482 130" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="486" y="60" width="170" height="140" rx="10" fill="#0B2241" />
            <text x="502" y="84" fill="#FFFFFF" fontSize="11" fontWeight="800">Model &amp; Preview</text>
            <text x="502" y="110" fill="#CBD5E1" fontSize="10">Model Configuration</text>
            <text x="502" y="132" fill="#7DD3FC" fontSize="10">Resolution Output</text>
            <text x="502" y="154" fill="#6EE7B7" fontSize="10">Generated Response</text>
          </g>
        );

      case 6:
        // Module 6: Grounding Sources Funnel
        return (
          <g>
            {[
              { y: 58, label: 'CRM Records (Account / Lead / Case)' },
              { y: 100, label: 'Related Lists & Parent Lookups' },
              { y: 142, label: 'Flows, Apex & Data 360 DMOs' },
            ].map((src) => (
              <g key={src.label}>
                <rect x="24" y={src.y} width="248" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
                <text x="38" y={src.y + 20} fill="#0F172A" fontSize="10" fontWeight="600">{src.label}</text>
                <path d={`M276 ${src.y + 16} L330 118`} stroke="#0176D3" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />
              </g>
            ))}

            <rect x="336" y="70" width="154" height="96" rx="12" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.8" />
            <text x="413" y="102" textAnchor="middle" fill="#0B2241" fontSize="11" fontWeight="800">
              Grounded Prompt
            </text>
            <text x="413" y="124" textAnchor="middle" fill="#334155" fontSize="9.5">
              Zero Guessing
            </text>
            <text x="413" y="142" textAnchor="middle" fill="#0176D3" fontSize="9.5" fontWeight="700">
              FLS Enforced
            </text>

            <path d="M494 118 L528 118" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="534" y="70" width="122" height="96" rx="12" fill="#059669" />
            <text x="595" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
              Factual CRM
            </text>
            <text x="595" y="128" textAnchor="middle" fill="#ECFDF5" fontSize="10">
              AI Output
            </text>
          </g>
        );

      case 7:
        // Module 7: Prompt Engineering Anatomy
        return (
          <g>
            {[
              { x: 22, title: 'Role & Persona', sub: 'Senior CRM Analyst', bg: '#0B2241', fg: '#FFFFFF' },
              { x: 180, title: 'CRM Context', sub: 'Merge Fields + Zero/Few-Shot', bg: '#EEF4FF', fg: '#0B2241' },
              { x: 338, title: 'Task & Format', sub: 'Word Limit & Bullets', bg: '#FFFFFF', fg: '#0F172A' },
              { x: 496, title: 'Guardrails', sub: 'Do Not Hallucinate', bg: '#ECFDF5', fg: '#065F46' },
            ].map((b, i) => (
              <g key={b.title}>
                <rect x={b.x} y="68" width="144" height="122" rx="12" fill={b.bg} stroke="#CBD5E1" strokeWidth="1.5" />
                <text x={b.x + 72} y="106" textAnchor="middle" fill={b.fg} fontSize="11" fontWeight="800">
                  {b.title}
                </text>
                <text x={b.x + 72} y="136" textAnchor="middle" fill={b.fg === '#FFFFFF' ? '#CBD5E1' : '#475569'} fontSize="9.5">
                  {b.sub}
                </text>
                {i < 3 && (
                  <path d={`M${b.x + 146} 129 L${b.x + 176} 129`} stroke="#0176D3" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                )}
              </g>
            ))}
          </g>
        );

      case 8:
        // Module 8: Einstein Trust Layer Security Gateway
        return (
          <g>
            <rect x="20" y="72" width="136" height="114" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="88" y="98" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">Resolved Prompt</text>
            <text x="88" y="122" textAnchor="middle" fill="#475569" fontSize="9.5">Priya Nair</text>
            <text x="88" y="140" textAnchor="middle" fill="#475569" fontSize="9.5">priya@acme.com</text>
            <text x="88" y="158" textAnchor="middle" fill="#475569" fontSize="9.5">+1-415-555-0192</text>

            <path d="M160 129 L190 129" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="194" y="54" width="232" height="150" rx="12" fill="#0B2241" />
            <text x="310" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
              Einstein Trust Layer
            </text>
            <text x="210" y="106" fill="#7DD3FC" fontSize="9.5">1. Secure Data Retrieval (FLS)</text>
            <text x="210" y="126" fill="#7DD3FC" fontSize="9.5">2. PII Masking: [PERSON_0] [EMAIL_0]</text>
            <text x="210" y="146" fill="#6EE7B7" fontSize="9.5">3. Toxicity Check &amp; Prompt Defense</text>
            <text x="210" y="166" fill="#CBD5E1" fontSize="9.5">4. Data Cloud Audit Log + Demask</text>

            <path d="M430 129 L460 129" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="464" y="72" width="192" height="114" rx="10" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.6" />
            <text x="560" y="98" textAnchor="middle" fill="#0B2241" fontSize="10.5" fontWeight="800">Partner ZDR LLM</text>
            <text x="560" y="122" textAnchor="middle" fill="#334155" fontSize="9.5">Zero Data Retention</text>
            <text x="560" y="140" textAnchor="middle" fill="#334155" fontSize="9.5">0 Model Training</text>
            <text x="560" y="160" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">Demasked on Return</text>
          </g>
        );

      case 9:
        // Module 9: Testing & Activation
        return (
          <g>
            <rect x="24" y="64" width="196" height="128" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="38" y="88" fill="#0176D3" fontSize="11" fontWeight="800">Preview Settings</text>
            <text x="38" y="114" fill="#334155" fontSize="10">Sample: Edge Comm.</text>
            <text x="38" y="134" fill="#334155" fontSize="10">Sparse Test Record</text>
            <text x="38" y="154" fill="#334155" fontSize="10">Model: GPT / Claude</text>

            <path d="M224 128 L254 128" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="258" y="64" width="212" height="128" rx="10" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.6" />
            <text x="274" y="88" fill="#0B2241" fontSize="11" fontWeight="800">Side-by-Side Debug</text>
            <rect x="274" y="102" width="180" height="34" rx="6" fill="#FFFFFF" />
            <text x="284" y="123" fill="#0F172A" fontSize="9.5" fontWeight="600">Tab 1: Resolved Prompt</text>
            <rect x="274" y="144" width="180" height="34" rx="6" fill="#FFFFFF" />
            <text x="284" y="165" fill="#059669" fontSize="9.5" fontWeight="600">Tab 2: Generated Response</text>

            <path d="M474 128 L504 128" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="508" y="76" width="146" height="104" rx="12" fill="#059669" />
            <text x="581" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">Save &amp; Activate</text>
            <text x="581" y="138" textAnchor="middle" fill="#ECFDF5" fontSize="9.5">Ready for Production</text>
          </g>
        );

      case 10:
        // Module 10: Flow Integration
        return (
          <g>
            <rect x="24" y="70" width="132" height="108" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="90" y="98" textAnchor="middle" fill="#0176D3" fontSize="10.5" fontWeight="800">Flow Trigger</text>
            <text x="90" y="120" textAnchor="middle" fill="#334155" fontSize="9.5">Screen Flow OR</text>
            <text x="90" y="138" textAnchor="middle" fill="#334155" fontSize="9.5">Async Record Path</text>

            <path d="M160 124 L190 124" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="194" y="58" width="186" height="130" rx="10" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.8" />
            <text x="287" y="84" textAnchor="middle" fill="#0B2241" fontSize="11" fontWeight="800">
              Action: Prompt Template
            </text>
            <text x="287" y="108" textAnchor="middle" fill="#334155" fontSize="9.5">
              Input: {'{!Get_Record}'}
            </text>
            <text x="287" y="128" textAnchor="middle" fill="#0176D3" fontSize="9.5" fontFamily="monospace">
              {'{!Action.promptResponse}'}
            </text>
            <rect x="220" y="144" width="134" height="30" rx="6" fill="#FEF2F2" stroke="#EF4444" />
            <text x="287" y="163" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="700">
              Fault Path -&gt; Safe UI
            </text>

            <path d="M384 124 L418 124" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="422" y="70" width="232" height="108" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.6" />
            <text x="538" y="98" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">
              Review &amp; Update Records
            </text>
            <text x="538" y="122" textAnchor="middle" fill="#334155" fontSize="9.5">
              Show on Screen for Human Review
            </text>
            <text x="538" y="142" textAnchor="middle" fill="#334155" fontSize="9.5">
              Commit to AI_Summary__c field
            </text>
          </g>
        );

      case 11:
        // Module 11: Apex Integration
        return (
          <g>
            <rect x="22" y="64" width="194" height="128" rx="10" fill="#0B2241" />
            <text x="36" y="88" fill="#7DD3FC" fontSize="10.5" fontWeight="800">Invocable Grounding</text>
            <text x="36" y="112" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">@InvocableMethod</text>
            <text x="36" y="130" fill="#CBD5E1" fontSize="9" fontFamily="monospace">CapabilityType=&apos;Flex...&apos;</text>
            <text x="36" y="150" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace">Response.Prompt</text>
            <text x="36" y="172" fill="#94A3B8" fontSize="9">Feeds Resource Picker</text>

            <path d="M220 128 L250 128" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="254" y="64" width="222" height="128" rx="10" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.6" />
            <text x="268" y="88" fill="#0B2241" fontSize="10.5" fontWeight="800">ConnectApi.EinsteinLLM</text>
            <text x="268" y="112" fill="#0F172A" fontSize="9.5" fontFamily="monospace">generateMessagesFor...</text>
            <text x="268" y="132" fill="#0176D3" fontSize="9.5" fontFamily="monospace">Input: &apos;Input:Account&apos;</text>
            <text x="268" y="152" fill="#334155" fontSize="9.5" fontFamily="monospace">WrappedValue(&#123;id&#125;)</text>
            <text x="268" y="172" fill="#059669" fontSize="9" fontWeight="700">generations[0].text</text>

            <path d="M480 128 L510 128" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="514" y="64" width="142" height="128" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="585" y="96" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">LWC &amp; Tests</text>
            <text x="585" y="122" textAnchor="middle" fill="#334155" fontSize="9.5">@AuraEnabled UI</text>
            <text x="585" y="142" textAnchor="middle" fill="#334155" fontSize="9.5">@TestVisible Mock</text>
            <text x="585" y="162" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">CI/CD Safe</text>
          </g>
        );

      case 12:
        // Module 12: Agentforce Architecture
        return (
          <g>
            <rect x="20" y="72" width="130" height="112" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="85" y="100" textAnchor="middle" fill="#0176D3" fontSize="10.5" fontWeight="800">User Chat</text>
            <text x="85" y="124" textAnchor="middle" fill="#334155" fontSize="9.5">&quot;Prep my call</text>
            <text x="85" y="140" textAnchor="middle" fill="#334155" fontSize="9.5">with Acme Corp&quot;</text>

            <path d="M154 128 L184 128" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="188" y="56" width="214" height="144" rx="12" fill="#0B2241" />
            <text x="295" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
              Atlas Reasoning Engine
            </text>
            <rect x="204" y="94" width="182" height="30" rx="6" fill="#1E3A5F" />
            <text x="295" y="113" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">Topic Selection + Scope</text>
            <rect x="204" y="132" width="182" height="30" rx="6" fill="#1E3A5F" />
            <text x="295" y="151" textAnchor="middle" fill="#6EE7B7" fontSize="9.5">Ordered Instructions Plan</text>
            <text x="295" y="182" textAnchor="middle" fill="#CBD5E1" fontSize="9">Conversation Preview Trace</text>

            <path d="M406 128 L436 128" stroke="#0176D3" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

            <rect x="440" y="56" width="216" height="144" rx="12" fill="#EEF4FF" stroke="#0176D3" strokeWidth="1.6" />
            <text x="548" y="82" textAnchor="middle" fill="#0B2241" fontSize="11" fontWeight="800">
              Custom Agent Actions
            </text>
            <rect x="456" y="96" width="184" height="28" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="548" y="114" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="600">
              1. Identify / Query Record
            </text>
            <rect x="456" y="132" width="184" height="28" rx="6" fill="#0176D3" />
            <text x="548" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
              2. Prompt Template Action
            </text>
            <text x="548" y="182" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="700">
              Show promptResponse in Chat
            </text>
          </g>
        );

      default:
        // Module 13: 5 Real-World Capstone Projects
        return (
          <g>
            {[
              { x: 18, n: 'P1', title: 'Case Summary', tech: 'Field Gen' },
              { x: 146, n: 'P2', title: 'Email Gen', tech: 'Sales Email' },
              { x: 274, n: 'P3', title: 'Lead Qualify', tech: 'Async Flow' },
              { x: 402, n: 'P4', title: 'Support AI', tech: 'Agentforce' },
              { x: 530, n: 'P5', title: 'Sales Rec', tech: 'Flex + Apex' },
            ].map((p, idx) => (
              <g key={p.n}>
                <rect
                  x={p.x}
                  y="70"
                  width="116"
                  height="116"
                  rx="11"
                  fill={idx >= 3 ? '#EEF4FF' : '#FFFFFF'}
                  stroke={idx >= 3 ? '#0176D3' : '#CBD5E1'}
                  strokeWidth="1.6"
                />
                <circle cx={p.x + 58} cy="96" r="13" fill="#0B2241" />
                <text x={p.x + 58} y="100" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                  {p.n}
                </text>
                <text x={p.x + 58} y="128" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">
                  {p.title}
                </text>
                <text x={p.x + 58} y="150" textAnchor="middle" fill="#0176D3" fontSize="9.5" fontWeight="600">
                  {p.tech}
                </text>
              </g>
            ))}
          </g>
        );
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950/60 overflow-hidden">
      <div className="px-4 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900 dark:text-white">
          Salesforce Architecture Diagram · Module {moduleNumber}
        </span>
        <span className="text-[#0176D3] dark:text-sky-400 font-semibold truncate">{highlight}</span>
      </div>
      <div className="p-3 overflow-x-auto">
        <svg
          viewBox="0 0 680 232"
          className="w-full min-w-[560px] h-auto select-none"
          role="img"
          aria-label={`${lessonTitle} architecture diagram`}
        >
          <defs>
            <marker
              id="arrowBlue"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L7,3 z" fill="#0176D3" />
            </marker>
          </defs>
          <rect x="0" y="0" width="680" height="232" rx="10" fill="#F8FAFC" />
          <text x="24" y="34" fill="#0B2241" fontSize="12" fontWeight="800">
            {lessonTitle}
          </text>
          <text x="656" y="34" textAnchor="end" fill="#64748B" fontSize="10" fontWeight="600">
            Focus: {highlight}
          </text>
          {renderScene()}
        </svg>
      </div>
    </div>
  );
};

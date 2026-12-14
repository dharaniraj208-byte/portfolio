import React from 'react';

interface ProjectVisualProps {
  projectId: string;
  compact?: boolean;
}

/**
 * Clean architectural diagrams crafted as inline SVGs to represent each
 * engineering project with domain authenticity and zero broken images.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId, compact = false }) => {
  const heightClass = compact ? 'h-48' : 'h-56';

  if (projectId === 'ecommerce-cart') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-xl bg-[#f3f2ee] border border-[#e6e4dd] overflow-hidden flex items-center justify-center p-5`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 200"
          className="w-full h-full max-w-[580px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle dot grid background */}
          <defs>
            <pattern id="cart-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="#d4d2c9" />
            </pattern>
          </defs>
          <rect width="640" height="200" fill="url(#cart-dots)" opacity="0.65" />

          {/* Connecting lines */}
          <path d="M148 100 H188" stroke="#b45309" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M312 100 H352" stroke="#1c1917" strokeWidth="1.5" />
          <path d="M476 100 H512" stroke="#1c1917" strokeWidth="1.5" />

          {/* Arrows */}
          <path d="M184 95 L191 100 L184 105" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M348 95 L355 100 L348 105" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M508 95 L515 100 L508 105" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Node 1: Catalog */}
          <rect x="20" y="56" width="128" height="88" rx="10" fill="#ffffff" stroke="#d6d3cb" strokeWidth="1.25" />
          <text x="34" y="82" fill="#78716c" fontSize="10" fontFamily="JetBrains Mono, monospace">MODULE 01</text>
          <text x="34" y="103" fill="#141413" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Cart Items</text>
          <text x="34" y="122" fill="#57534e" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">ID · Qty · Price</text>

          {/* Node 2: Stock Check */}
          <rect x="190" y="56" width="122" height="88" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
          <text x="204" y="82" fill="#b45309" fontSize="10" fontFamily="JetBrains Mono, monospace">MODULE 02</text>
          <text x="204" y="103" fill="#141413" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Stock Check</text>
          <text x="204" y="122" fill="#78350f" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">qty ≤ inventory</text>

          {/* Node 3: Pricing */}
          <rect x="354" y="56" width="122" height="88" rx="10" fill="#ffffff" stroke="#d6d3cb" strokeWidth="1.25" />
          <text x="368" y="82" fill="#78716c" fontSize="10" fontFamily="JetBrains Mono, monospace">MODULE 03</text>
          <text x="368" y="103" fill="#141413" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Pricing Engine</text>
          <text x="368" y="122" fill="#57534e" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Discounts · Tax</text>

          {/* Node 4: Summary */}
          <rect x="514" y="56" width="110" height="88" rx="10" fill="#141413" stroke="#141413" strokeWidth="1.25" />
          <text x="528" y="82" fill="#fbbf24" fontSize="10" fontFamily="JetBrains Mono, monospace">OUTPUT</text>
          <text x="528" y="103" fill="#fafaf8" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Order Bill</text>
          <text x="528" y="122" fill="#d6d3d1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Itemised</text>
        </svg>
      </div>
    );
  }

  if (projectId === 'market-basket') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-xl bg-[#f3f2ee] border border-[#e6e4dd] overflow-hidden flex items-center justify-center p-5`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 380 180" className="w-full h-full max-w-[360px]" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Metric bar visual */}
          <rect x="16" y="18" width="348" height="144" rx="10" fill="#ffffff" stroke="#e2e0d8" strokeWidth="1.2" />
          <text x="34" y="46" fill="#78716c" fontSize="10" fontFamily="JetBrains Mono, monospace">RULE EVALUATION METRICS</text>

          {/* Support */}
          <text x="34" y="76" fill="#141413" fontSize="11.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">Support</text>
          <rect x="118" y="65" width="210" height="14" rx="4" fill="#f3f2ee" />
          <rect x="118" y="65" width="96" height="14" rx="4" fill="#a8a29e" />
          <text x="222" y="76" fill="#57534e" fontSize="10" fontFamily="JetBrains Mono, monospace">P(A ∩ B)</text>

          {/* Confidence */}
          <text x="34" y="106" fill="#141413" fontSize="11.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">Confidence</text>
          <rect x="118" y="95" width="210" height="14" rx="4" fill="#f3f2ee" />
          <rect x="118" y="95" width="146" height="14" rx="4" fill="#141413" />
          <text x="272" y="106" fill="#57534e" fontSize="10" fontFamily="JetBrains Mono, monospace">P(B | A)</text>

          {/* Lift */}
          <text x="34" y="136" fill="#141413" fontSize="11.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">Lift</text>
          <rect x="118" y="125" width="210" height="14" rx="4" fill="#f3f2ee" />
          <rect x="118" y="125" width="178" height="14" rx="4" fill="#d97706" />
          <text x="303" y="136" fill="#92400e" fontSize="10" fontFamily="JetBrains Mono, monospace">&gt; 1.0</text>
        </svg>
      </div>
    );
  }

  if (projectId === 'video-rendering-scheduler') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-xl bg-[#f3f2ee] border border-[#e6e4dd] overflow-hidden flex items-center justify-center p-5`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 380 180" className="w-full h-full max-w-[360px]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="18" width="348" height="144" rx="10" fill="#ffffff" stroke="#e2e0d8" strokeWidth="1.2" />
          <text x="34" y="44" fill="#78716c" fontSize="10" fontFamily="JetBrains Mono, monospace">CPU SCHEDULING TIMELINE</text>

          {/* FCFS row */}
          <text x="34" y="72" fill="#57534e" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">FCFS</text>
          <rect x="86" y="59" width="130" height="22" rx="4" fill="#e7e5e4" stroke="#d6d3d1" />
          <text x="128" y="74" fill="#44403c" fontSize="9.5" fontFamily="JetBrains Mono, monospace">T1 (Low)</text>
          <rect x="220" y="59" width="52" height="22" rx="4" fill="#d97706" />
          <text x="233" y="74" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace">T2</text>
          <rect x="276" y="59" width="66" height="22" rx="4" fill="#141413" />
          <text x="296" y="74" fill="#fafaf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">T3</text>

          {/* Divider */}
          <line x1="34" y1="96" x2="342" y2="96" stroke="#eceae4" strokeWidth="1" />

          {/* Priority row */}
          <text x="34" y="124" fill="#57534e" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">PRIO</text>
          <rect x="86" y="111" width="52" height="22" rx="4" fill="#d97706" />
          <text x="99" y="126" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace">T2</text>
          <rect x="142" y="111" width="66" height="22" rx="4" fill="#141413" />
          <text x="162" y="126" fill="#fafaf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">T3</text>
          <rect x="212" y="111" width="130" height="22" rx="4" fill="#e7e5e4" stroke="#d6d3d1" />
          <text x="254" y="126" fill="#44403c" fontSize="9.5" fontFamily="JetBrains Mono, monospace">T1 (Low)</text>

          <text x="34" y="148" fill="#78716c" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Urgent jobs run ahead of low-priority tasks
          </text>
        </svg>
      </div>
    );
  }

  // SafeNet Campus
  return (
    <div
      className={`relative w-full ${heightClass} rounded-xl bg-[#f3f2ee] border border-[#e6e4dd] overflow-hidden flex items-center justify-center p-5`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 380 180" className="w-full h-full max-w-[360px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="18" width="348" height="144" rx="10" fill="#ffffff" stroke="#e2e0d8" strokeWidth="1.2" />
        <text x="34" y="44" fill="#78716c" fontSize="10" fontFamily="JetBrains Mono, monospace">REPORT &amp; EVIDENCE FLOW</text>

        {/* Step boxes */}
        <rect x="34" y="64" width="90" height="72" rx="8" fill="#fafaf8" stroke="#d6d3cb" />
        <text x="46" y="88" fill="#141413" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Report</text>
        <text x="46" y="106" fill="#57534e" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Cyberbullying</text>
        <text x="46" y="120" fill="#57534e" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Scams · Fakes</text>

        <path d="M128 100 H145" stroke="#b45309" strokeWidth="1.5" />
        <path d="M141 96 L146 100 L141 104" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="148" y="64" width="90" height="72" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="1.4" />
        <text x="160" y="88" fill="#141413" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Vault</text>
        <text x="160" y="106" fill="#78350f" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Protected</text>
        <text x="160" y="120" fill="#78350f" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Evidence Log</text>

        <path d="M242 100 H259" stroke="#141413" strokeWidth="1.5" />
        <path d="M255 96 L260 100 L255 104" stroke="#141413" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="262" y="64" width="84" height="72" rx="8" fill="#141413" />
        <text x="274" y="88" fill="#fafaf8" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Review</text>
        <text x="274" y="106" fill="#d6d3d1" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Campus</text>
        <text x="274" y="120" fill="#d6d3d1" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Response</text>
      </svg>
    </div>
  );
};

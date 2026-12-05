import React, { useState } from 'react';

const PATIENT_CASES = {
  diabetes: {
    patient: 'Md. Rafiqul Islam (54M • Type 2 Diabetes & Hypertension)',
    rx: [
      '1. HbA1c (Glycated Hemoglobin)',
      '2. Complete Blood Count (CBC)',
      '3. Serum Creatinine & eGFR',
      '4. Fasting Lipid Profile',
    ],
    history: [
      { test: 'HbA1c (6.8% — Stable)', date: '18 days ago', clinic: 'Popular Diagnostic, Dhanmondi' },
      { test: 'Complete Blood Count (CBC)', date: '11 days ago', clinic: 'Ibn Sina Consultation Center' },
      { test: 'Serum Creatinine (1.1 mg/dL)', date: '7 months ago', clinic: 'Labaid Diagnostic, Uttara' },
    ],
    cds: [
      {
        title: 'Potential Overlap: HbA1c & CBC',
        badge: 'High Confidence • Clinical Interval Notice',
        badgeStyle: 'bg-amber-100 text-amber-800 border-amber-300',
        reason: 'Previous HbA1c completed 18 days ago (6.8%, stable); previous CBC completed 11 days ago.',
        guideline: 'WHO/ADA guidelines recommend HbA1c every 90 days for stable glycemic control unless acute clinical change occurs.',
        action: 'Recommendation: Discuss with your physician whether repeat HbA1c & CBC are needed today (Est. savings: 1,650 BDT).',
      },
      {
        title: 'Clinically Due: Serum Creatinine & Lipid Profile',
        badge: 'Essential Follow-Up',
        badgeStyle: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        reason: 'Last renal function test was 7 months ago; no lipid profile recorded in past 12 months.',
        guideline: 'DGHS NCD protocol advises annual/semi-annual renal & lipid screening for Type 2 Diabetes.',
        action: 'Proceed with unbiased price comparison below for these 2 essential tests.',
      },
    ],
    prices: [
      { center: 'BIRDEM General Hospital Lab (Partner)', dist: '1.4 km', rating: 'DGHS Accredited • 4.7★', cost: '1,150 BDT', save: 'Save 950 BDT' },
      { center: 'Ibn Sina Diagnostic Center, Badda', dist: '0.9 km', rating: 'DGHS Accredited • 4.6★', cost: '1,450 BDT', save: 'Save 650 BDT' },
      { center: 'Metro Private Clinic & Lab', dist: '0.6 km', rating: 'DGHS Registered • 4.1★', cost: '2,100 BDT', save: 'Baseline' },
    ],
  },
  cardiac: {
    patient: 'Salma Begum (61F • Ischemic Heart Disease Follow-Up)',
    rx: [
      '1. 12-Lead Resting ECG',
      '2. Troponin-I (High Sensitivity)',
      '3. Echocardiogram (2D Doppler)',
      '4. Serum Electrolytes',
    ],
    history: [
      { test: 'Echocardiogram (LVEF 60% — Normal)', date: '22 days ago', clinic: 'National Heart Foundation' },
      { test: '12-Lead ECG', date: '22 days ago', clinic: 'National Heart Foundation' },
    ],
    cds: [
      {
        title: 'Potential Overlap: 2D Echocardiogram',
        badge: 'High Confidence • Clinical Interval Notice',
        badgeStyle: 'bg-amber-100 text-amber-800 border-amber-300',
        reason: 'Normal 2D Echocardiogram (LVEF 60%) recorded 22 days ago at National Heart Foundation.',
        guideline: 'ESC/WHO guidance notes repeat echocardiography within 30 days is rarely indicated without new murmur or hemodynamic instability.',
        action: 'Recommendation: Share prior report with your physician before repeating Echo (Est. savings: 2,500 BDT).',
      },
      {
        title: 'Clinically Due: Troponin-I, ECG & Electrolytes',
        badge: 'Acute Evaluation Priority',
        badgeStyle: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        reason: 'Biomarkers and acute ECG are time-sensitive for current symptoms.',
        guideline: 'Immediate diagnostic evaluation recommended.',
        action: 'Proceed with nearest verified center below.',
      },
    ],
    prices: [
      { center: 'National Heart Foundation Lab', dist: '2.1 km', rating: 'DGHS Accredited • 4.8★', cost: '1,600 BDT', save: 'Save 1,200 BDT' },
      { center: 'Popular Diagnostic Center, Badda', dist: '0.8 km', rating: 'DGHS Accredited • 4.5★', cost: '2,200 BDT', save: 'Save 600 BDT' },
      { center: 'City Care Diagnostic', dist: '0.5 km', rating: 'DGHS Registered • 4.0★', cost: '2,800 BDT', save: 'Baseline' },
    ],
  },
};

export default function App() {
  const [selectedCase, setSelectedCase] = useState('diabetes');
  const [selectedCenter, setSelectedCenter] = useState(null);
  const current = PATIENT_CASES[selectedCase];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Compliance Banner */}
      <div className="bg-teal-900 text-teal-50 text-xs py-2 px-4 text-center">
        <span className="font-semibold">Team AetherCare • Aethermind 2026 Round 1 Static React Prototype</span> • UN SDG Target 3.8 • Clinical Decision Support Only
      </div>

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
              প্র
            </div>
            <div>
              <span className="font-bold text-slate-900 text-lg tracking-tight">Proshanti</span>
              <span className="text-xs text-teal-700 font-medium block -mt-1">by Team AetherCare</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#workflow" className="hover:text-teal-600">4-Step Workflow</a>
            <a href="#demo" className="hover:text-teal-600">Interactive Demo</a>
            <a href="#architecture" className="hover:text-teal-600">MERN + AI Architecture</a>
          </div>
          <a href="#demo" className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm transition">
            Test 30-Sec Flow
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
              <span>SDG Target 3.8: Financial Risk Protection</span>
              <span>•</span>
              <span>Medical & Healthcare</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              Stop Paying Twice for <span className="text-teal-600">Fragmented Medical Records.</span>
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Bangladesh patients pay <strong className="text-slate-900">~74% of healthcare expenses out-of-pocket</strong>. Because paper prescriptions and lab slips stay unlinked across clinics, diabetic, cardiac, and CKD patients routinely undergo unnecessary repeat diagnostics. <strong>Proshanti</strong> unifies records via OCR, flags potential test overlap for physician review, and compares verified local diagnostic prices.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href="#demo" className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-lg shadow-sm transition">
                Launch Interactive Demo
              </a>
              <a href="#architecture" className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3 rounded-lg transition">
                View Planned MERN Architecture
              </a>
            </div>
          </div>

          <div className="md:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
            <div className="border-b border-slate-700 pb-3">
              <p className="text-xs uppercase tracking-wider text-teal-400 font-semibold">Evidence-Backed Problem Focus</p>
              <h2 className="text-xl font-bold mt-1">Why Proshanti Matters in Bangladesh</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/80 p-4 rounded-xl">
                <p className="text-2xl sm:text-3xl font-bold text-teal-400">~74%</p>
                <p className="text-xs text-slate-300 mt-1">Out-of-pocket healthcare expenditure in Bangladesh</p>
              </div>
              <div className="bg-slate-800/80 p-4 rounded-xl">
                <p className="text-2xl sm:text-3xl font-bold text-amber-400">30 Sec</p>
                <p className="text-xs text-slate-300 mt-1">Clinic desk or patient upload—zero doctor delay</p>
              </div>
            </div>
            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p><strong className="text-white">Primary Users:</strong> Diabetic, CKD & cardiac patients undergoing frequent repeat lab panels.</p>
              <p><strong className="text-white">Secondary & Tertiary:</strong> Outpatient clinics (30-sec intake) & NGOs/employers cutting claim leakage.</p>
            </div>
          </div>
        </div>
      </header>

      {/* 4-Step Linear Story */}
      <section id="workflow" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl font-bold text-slate-900">One Simple, Linear 4-Step Flow</h2>
          <p className="text-sm text-slate-600 mt-1">Clinical Decision Support that empowers physicians and protects patients—never replacing doctor judgment.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: 'Step 1 • OCR Capture', title: 'Prescription & Lab OCR', desc: 'Digitizes handwritten prescriptions and lab reports into structured biomarkers.' },
            { step: 'Step 2 • MongoDB Timeline', title: 'Unified Patient History', desc: 'Consolidates HbA1c, CBC, Creatinine, and imaging dates across all clinics.' },
            { step: 'Step 3 • AI Decision Support', title: 'Clinical Interval Check', desc: 'Flags recent tests within WHO/DGHS validity windows with confidence scores for doctor review.' },
            { step: 'Step 4 • Cost Transparency', title: 'Unbiased Price Comparator', desc: 'Compares essential tests across DGHS-registered centers ranked strictly by price, distance & rating.' },
          ].map((item) => (
            <div key={item.step} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold text-teal-600 uppercase">{item.step}</span>
              <h3 className="font-bold text-slate-900 mt-1">{item.title}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Simulator */}
      <section id="demo" className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
          <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap justify-between items-center gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-teal-400 font-semibold">Interactive Round 1 UI Mockup (Simulated Data)</span>
              <h2 className="text-base sm:text-lg font-bold">{current.patient}</h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setSelectedCase('diabetes'); setSelectedCenter(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${selectedCase === 'diabetes' ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`}
              >
                Case 1: Diabetes Follow-Up
              </button>
              <button
                onClick={() => { setSelectedCase('cardiac'); setSelectedCenter(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${selectedCase === 'cardiac' ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`}
              >
                Case 2: Cardiac Check
              </button>
            </div>
          </div>

          <div className="p-6 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-200 pb-6 lg:pb-0 lg:pr-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-teal-700">1. Scanned Prescription (Today)</span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">OCR Confidence: 96%</span>
                </div>
                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-sm space-y-1.5">
                  {current.rx.map((test) => (
                    <div key={test} className="font-medium text-slate-800">{test}</div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase text-teal-700 block mb-2">2. Unified Patient Lab History</span>
                <div className="space-y-2.5">
                  {current.history.map((h) => (
                    <div key={h.test} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-start gap-2">
                      <div>
                        <p className="text-xs font-bold text-slate-900">{h.test}</p>
                        <p className="text-[11px] text-slate-500">{h.clinic}</p>
                      </div>
                      <span className="text-[11px] font-semibold bg-teal-50 text-teal-700 px-2 py-0.5 rounded border border-teal-200 whitespace-nowrap">
                        {h.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-teal-700">3. Clinical Decision Support & Confidence Layer</span>
                  <span className="text-xs text-slate-500">Advisory Only • Never Overrides Physician</span>
                </div>
                <div className="space-y-3">
                  {current.cds.map((item) => (
                    <div key={item.title} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900">{item.title}</h4>
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${item.badgeStyle}`}>
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700"><strong>Reason:</strong> {item.reason}</p>
                      <p className="text-xs text-slate-700"><strong>Guideline:</strong> {item.guideline}</p>
                      <p className="text-xs font-semibold text-teal-800 bg-teal-50 p-2 rounded-lg border border-teal-100">
                        {item.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase text-teal-700">4. Verified Diagnostic Price Comparison</span>
                  <span className="text-xs text-emerald-700 font-medium">Ranked strictly by Price, Distance & DGHS Accreditation</span>
                </div>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">DGHS-Registered Center</th>
                        <th className="py-2.5 px-3">Distance</th>
                        <th className="py-2.5 px-3">Accreditation</th>
                        <th className="py-2.5 px-3">Total Cost</th>
                        <th className="py-2.5 px-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {current.prices.map((p, idx) => (
                        <tr key={p.center} className={idx === 0 ? 'bg-emerald-50/40' : 'bg-white'}>
                          <td className="py-2.5 px-3 font-semibold text-slate-900">{p.center}</td>
                          <td className="py-2.5 px-3 text-slate-600">{p.dist}</td>
                          <td className="py-2.5 px-3 text-slate-600">{p.rating}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">
                            {p.cost}
                            <span className="block text-[10px] font-medium text-emerald-700">{p.save}</span>
                          </td>
                          <td className="py-2.5 px-3">
                            <button
                              onClick={() => setSelectedCenter(p.center)}
                              className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-700 text-white font-semibold text-[11px]"
                            >
                              Select
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {selectedCenter && (
                  <div className="mt-3 p-3 rounded-lg bg-teal-50 border border-teal-200 text-xs text-teal-900 flex justify-between items-center">
                    <span><strong>Static Prototype Slip Generated:</strong> {selectedCenter} (Includes doctor discussion summary + transparent rate card).</span>
                    <button onClick={() => setSelectedCenter(null)} className="text-teal-700 underline ml-2">Dismiss</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planned MERN Architecture & Ethics */}
      <section id="architecture" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-base">Planned MERN + AI Stack (Dec 11–20)</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              <strong>MongoDB</strong> stores flexible longitudinal lab JSON schemas; <strong>Express & Node.js</strong> orchestrate REST APIs and clinical interval rules; <strong>React</strong> powers the 30-second upload UI; a lightweight <strong>OCR + ML clinical interval microservice</strong> extracts tests and computes redundancy confidence.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-base">Algorithmic Ranking Neutrality</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Diagnostic prices are curated from public DGHS-registered rate cards and partner schedules. Centers are ranked strictly by <strong>patient price, distance, DGHS accreditation, and ratings</strong>—referral commissions never alter ranking order.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-base">Zero Medical Liability Framing</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Proshanti never tells patients to skip a test. Every notice shows the <strong>prior test date</strong>, <strong>WHO/DGHS validity interval</strong>, and <strong>confidence score</strong>, prompting patients to confirm with their physician.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 px-4 text-center">
        <p className="text-slate-200 font-semibold">Proshanti (প্রশান্তি) by Team AetherCare — Aethermind 2026 National Innovation Challenge</p>
        <p className="mt-1">Category: Medical & Healthcare • UN SDG Target 3.8 • Round 1 Static React Mockup (No Backend/AI Code Included)</p>
      </footer>
    </div>
  );
}
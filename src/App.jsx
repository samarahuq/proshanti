import React, { useState } from 'react';

const PATIENT_CASES = {
  diabetes: {
    id: 'DH-2026-8841',
    patient: 'Md. Rafiqul Islam',
    meta: '54M • Mirpur-10, Dhaka • Type 2 Diabetes & Hypertension',
    doctor: 'Prof. Dr. M. A. Rahman (Endocrinology, BIRDEM)',
    rx: [
      { name: 'HbA1c (Glycated Hemoglobin)', tag: 'Blood • Routine' },
      { name: 'Complete Blood Count (CBC)', tag: 'Blood • Routine' },
      { name: 'Serum Creatinine & eGFR', tag: 'Renal • Due' },
      { name: 'Fasting Lipid Profile', tag: 'Cardiac • Due' },
    ],
    history: [
      { test: 'HbA1c (6.8% — Well Controlled)', date: '18 days ago', clinic: 'Popular Diagnostic Centre, Dhanmondi' },
      { test: 'Complete Blood Count (CBC)', date: '11 days ago', clinic: 'Ibn Sina Consultation Center, Kallayanpur' },
      { test: 'Serum Creatinine (1.1 mg/dL)', date: '7 months ago', clinic: 'Labaid Diagnostic, Uttara' },
    ],
    cds: [
      {
        title: 'Potential Test Overlap: HbA1c & CBC',
        badge: '96% Confidence • Clinical Interval Notice',
        badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
        reason: 'HbA1c was performed 18 days ago (6.8%, stable); CBC was completed 11 days ago.',
        guideline: 'WHO PEN & ADA Diabetes Standards recommend HbA1c every 90 days when glycemic targets are met, unless acute clinical change occurs.',
        action: 'Physician Discussion Note: Ask your doctor if recent reports from Popular & Ibn Sina can be reviewed today (Est. household savings: 1,650 BDT).',
      },
      {
        title: 'Clinically Due: Serum Creatinine & Fasting Lipid Profile',
        badge: 'Essential Screening • Proceed',
        badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        reason: 'Last renal function test was 7 months ago; no lipid panel recorded in the past 12 months.',
        guideline: 'DGHS Bangladesh NCD Protocol advises semi-annual renal & annual lipid screening for Type 2 Diabetes.',
        action: 'Compare verified DGHS-accredited diagnostic centers below for these 2 due tests.',
      },
    ],
    prices: [
      { center: 'BIRDEM General Hospital Lab (Shahbagh)', dist: '1.4 km', badge: 'DGHS Accredited • 4.8★', cost: '1,150 BDT', save: 'Save 950 BDT' },
      { center: 'Ibn Sina Diagnostic Center, Dhanmondi', dist: '0.9 km', badge: 'DGHS Accredited • 4.7★', cost: '1,450 BDT', save: 'Save 650 BDT' },
      { center: 'Medinova Medical Services, Malibagh', dist: '1.2 km', badge: 'DGHS Accredited • 4.5★', cost: '1,680 BDT', save: 'Save 420 BDT' },
      { center: 'City Care Private Diagnostic', dist: '0.5 km', badge: 'DGHS Registered • 4.1★', cost: '2,100 BDT', save: 'Standard Rate' },
    ],
  },
  cardiac: {
    id: 'DH-2026-4912',
    patient: 'Salma Begum',
    meta: '61F • Halishahar, Chattogram • Ischemic Heart Disease Follow-Up',
    doctor: 'Dr. Farhana Chowdhury (Cardiology, NHF)',
    rx: [
      { name: '12-Lead Resting ECG', tag: 'Cardiac • Acute' },
      { name: 'Troponin-I (High Sensitivity)', tag: 'Cardiac • Acute' },
      { name: 'Echocardiogram (2D Color Doppler)', tag: 'Imaging • Check' },
      { name: 'Serum Electrolytes', tag: 'Blood • Acute' },
    ],
    history: [
      { test: '2D Echocardiogram (LVEF 60% — Normal)', date: '22 days ago', clinic: 'National Heart Foundation, Mirpur' },
      { test: '12-Lead Resting ECG', date: '22 days ago', clinic: 'National Heart Foundation, Mirpur' },
    ],
    cds: [
      {
        title: 'Potential Test Overlap: 2D Color Doppler Echocardiogram',
        badge: '94% Confidence • Clinical Interval Notice',
        badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
        reason: 'Normal 2D Echocardiogram (LVEF 60%) documented 22 days ago at National Heart Foundation.',
        guideline: 'ESC/WHO clinical guidance notes repeat echocardiography within 30 days is rarely indicated without new murmur or hemodynamic change.',
        action: 'Physician Discussion Note: Share your prior NHF Echo report with your cardiologist before repeating (Est. household savings: 2,500 BDT).',
      },
      {
        title: 'Clinically Due: Troponin-I, Acute ECG & Electrolytes',
        badge: 'Urgent Clinical Priority',
        badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        reason: 'Acute cardiac biomarkers and resting ECG are time-sensitive for evaluating current chest discomfort.',
        guideline: 'Immediate diagnostic evaluation recommended.',
        action: 'Compare nearest DGHS-accredited cardiac labs below.',
      },
    ],
    prices: [
      { center: 'National Heart Foundation Lab', dist: '2.1 km', badge: 'DGHS Accredited • 4.9★', cost: '1,600 BDT', save: 'Save 1,200 BDT' },
      { center: 'Popular Diagnostic Centre, Chattogram', dist: '0.8 km', badge: 'DGHS Accredited • 4.6★', cost: '2,150 BDT', save: 'Save 650 BDT' },
      { center: 'Chevron Clinical Laboratory', dist: '1.1 km', badge: 'DGHS Accredited • 4.5★', cost: '2,300 BDT', save: 'Save 500 BDT' },
      { center: 'Metro Diagnostic & Consultation', dist: '0.4 km', badge: 'DGHS Registered • 4.0★', cost: '2,800 BDT', save: 'Standard Rate' },
    ],
  },
};

export default function App() {
  const [selectedCase, setSelectedCase] = useState('diabetes');
  const [selectedCenter, setSelectedCenter] = useState(null);
  const current = PATIENT_CASES[selectedCase];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-teal-100 selection:text-teal-900">
      {/* Subtle Top Bar */}
      <div className="bg-gradient-to-r from-teal-950 via-teal-900 to-emerald-900 text-teal-50 text-xs py-2 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span className="font-medium tracking-wide">
            প্রশান্তি • Clinical Decision Support & Diagnostic Cost Transparency for Bangladesh
          </span>
          <span className="text-teal-200 font-semibold">
            UN SDG Target 3.8 • Universal Health Coverage
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-teal-600/20">
              প্র
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-xl tracking-tight">Proshanti</span>
                <span className="text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                  প্রশান্তি
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block -mt-0.5">by Team AetherCare</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#problem" className="hover:text-teal-700 transition">Bangladesh Context</a>
            <a href="#workflow" className="hover:text-teal-700 transition">30-Sec Flow</a>
            <a href="#workspace" className="hover:text-teal-700 transition">Clinical Workspace</a>
            <a href="#governance" className="hover:text-teal-700 transition">Safety & Ethics</a>
          </div>

          <a
            href="#workspace"
            className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm shadow-teal-700/20 transition"
          >
            Open Patient Flow
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="problem" className="relative overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-teal-200 shadow-xs text-teal-800 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Built for Dhaka, Chattogram & Divisional Healthcare Ecosystems</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Protecting Bangladeshi Families from{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-emerald-600">
                Duplicate Diagnostic Costs.
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Across Bangladesh, <strong className="text-slate-900">~74% of healthcare spending is paid out-of-pocket</strong>. Because handwritten prescriptions and lab reports stay trapped in unlinked paper folders across private chambers, chronic diabetic, cardiac, and kidney patients frequently repeat tests they already took—while paying up to 2x more due to diagnostic price opacity.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#workspace"
                className="bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md shadow-teal-700/20 transition"
              >
                Try 30-Second Clinical Scan
              </a>
              <a
                href="#workflow"
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-6 py-3.5 rounded-xl transition"
              >
                How It Works
              </a>
            </div>
          </div>

          {/* Right Impact Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-teal-400 font-bold">National Health Reality</p>
                <h2 className="text-lg font-bold mt-0.5">Why Proshanti Exists</h2>
              </div>
              <span className="text-xs bg-teal-950 text-teal-300 border border-teal-800 px-2.5 py-1 rounded-lg font-semibold">
                BNHA-VI • WHO
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-slate-800/90 border border-slate-700/70 p-4 rounded-xl">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400">~74%</p>
                <p className="text-xs text-slate-300 mt-1 leading-snug">Out-of-pocket health spending paid directly by households</p>
              </div>
              <div className="bg-slate-800/90 border border-slate-700/70 p-4 rounded-xl">
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-400">13.1M+</p>
                <p className="text-xs text-slate-300 mt-1 leading-snug">Adults with diabetes in Bangladesh needing recurring labs</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-slate-800/40 p-4 rounded-xl border border-slate-800">
              <p className="flex items-start gap-2">
                <span className="text-teal-400 font-bold">✓</span>
                <span><strong className="text-white">Zero Doctor Friction:</strong> Chamber assistants digitize old lab folders in 30 seconds while patients wait outside.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-teal-400 font-bold">✓</span>
                <span><strong className="text-white">Verified DGHS Pricing:</strong> Transparent rate cards across accredited centers in Dhaka & Chattogram.</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 4-Step Linear Story */}
      <section id="workflow" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Seamless Clinic & Patient Journey</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">One Linear 30-Second Workflow</h2>
          <p className="text-sm text-slate-600 mt-2">
            Designed for busy outpatient chambers and diagnostic counters—supporting physicians without ever overriding clinical judgment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: '01',
              title: 'Prescription & Lab OCR',
              desc: 'Snap a photo of any Bangla/English handwritten prescription or printed lab slip in under 30 seconds.',
            },
            {
              num: '02',
              title: 'Unified Health Timeline',
              desc: 'Structures HbA1c, CBC, Serum Creatinine, and Echo dates across BIRDEM, Ibn Sina, Popular & local clinics.',
            },
            {
              num: '03',
              title: 'Clinical Interval Check',
              desc: 'Flags tests already completed within WHO & DGHS validity windows with confidence scores for doctor review.',
            },
            {
              num: '04',
              title: 'Unbiased Price Comparison',
              desc: 'Ranks DGHS-registered centers strictly by patient cost, distance, and accreditation—never commissions.',
            },
          ].map((item) => (
            <div
              key={item.num}
              className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-teal-300 transition"
            >
              <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 font-extrabold text-sm flex items-center justify-center border border-teal-200">
                {item.num}
              </div>
              <h3 className="font-bold text-slate-900 text-base mt-4">{item.title}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical Decision Support Workspace */}
      <section id="workspace" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          {/* Top Workspace Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-teal-950 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2.5 py-0.5 rounded-full font-bold">
                  Patient Health ID: {current.id}
                </span>
                <span className="text-xs text-slate-400">• {current.doctor}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold mt-1">{current.patient}</h2>
              <p className="text-xs text-slate-300">{current.meta}</p>
            </div>

            <div className="flex bg-slate-800/90 p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => { setSelectedCase('diabetes'); setSelectedCenter(null); }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                  selectedCase === 'diabetes'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Dhaka • Diabetes Follow-Up
              </button>
              <button
                onClick={() => { setSelectedCase('cardiac'); setSelectedCenter(null); }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                  selectedCase === 'cardiac'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Chattogram • Cardiac Check
              </button>
            </div>
          </div>

          {/* Workspace Body */}
          <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8">
            {/* Left Column: Prescription + Unified History */}
            <div className="lg:col-span-5 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-200 pb-6 lg:pb-0 lg:pr-7">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    1. Digitized Prescription (Today)
                  </span>
                  <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md">
                    OCR Verified
                  </span>
                </div>
                <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-4 space-y-2.5">
                  {current.rx.map((test, i) => (
                    <div key={test.name} className="flex justify-between items-center text-xs bg-white/80 px-3 py-2 rounded-lg border border-amber-100">
                      <span className="font-semibold text-slate-900">{i + 1}. {test.name}</span>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{test.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800 block mb-2.5">
                  2. Unified Cross-Clinic Lab Timeline
                </span>
                <div className="space-y-2.5">
                  {current.history.map((h) => (
                    <div
                      key={h.test}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 flex justify-between items-start gap-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">{h.test}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{h.clinic}</p>
                      </div>
                      <span className="text-[11px] font-bold bg-teal-50 text-teal-800 px-2.5 py-1 rounded-lg border border-teal-200 whitespace-nowrap">
                        {h.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Clinical Decision Support + Price Table */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    3. Clinical Decision Support (WHO / DGHS Protocols)
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    Physician Advisory • Never Overrides Doctor
                  </span>
                </div>

                <div className="space-y-3.5">
                  {current.cds.map((item) => (
                    <div key={item.title} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900">{item.title}</h4>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeStyle}`}>
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong>Prior Record:</strong> {item.reason}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong>Clinical Guideline:</strong> {item.guideline}
                      </p>
                      <div className="text-xs font-semibold text-teal-900 bg-teal-50/90 p-2.5 rounded-xl border border-teal-200/80">
                        {item.action}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    4. DGHS-Registered Diagnostic Cost Comparator
                  </span>
                  <span className="text-[11px] text-emerald-700 font-semibold">
                    Ranked Strictly by Patient Cost, Distance & Accreditation
                  </span>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-3.5">Diagnostic Center</th>
                        <th className="py-3 px-3">Distance</th>
                        <th className="py-3 px-3">Accreditation</th>
                        <th className="py-3 px-3">Due Tests Cost</th>
                        <th className="py-3 px-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {current.prices.map((p, idx) => (
                        <tr key={p.center} className={idx === 0 ? 'bg-emerald-50/50' : 'bg-white hover:bg-slate-50'}>
                          <td className="py-3 px-3.5 font-bold text-slate-900">
                            {p.center}
                            {idx === 0 && (
                              <span className="ml-2 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                                Lowest Cost
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-slate-600 font-medium">{p.dist}</td>
                          <td className="py-3 px-3 text-slate-600">{p.badge}</td>
                          <td className="py-3 px-3 font-extrabold text-slate-900">
                            {p.cost}
                            <span className="block text-[10px] font-semibold text-emerald-700">{p.save}</span>
                          </td>
                          <td className="py-3 px-3.5">
                            <button
                              onClick={() => setSelectedCenter(p.center)}
                              className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold text-[11px] shadow-xs transition"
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
                  <div className="mt-3.5 p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 flex flex-wrap justify-between items-center gap-2">
                    <span>
                      <strong>Patient Summary Slip Ready:</strong> {selectedCenter} — Includes prior lab timeline for your doctor + locked DGHS rate card.
                    </span>
                    <button
                      onClick={() => setSelectedCenter(null)}
                      className="text-teal-700 font-bold underline hover:text-teal-900"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Governance & Architecture */}
      <section id="governance" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-teal-700 uppercase">Clinical Safety</span>
            <h3 className="font-bold text-slate-900 text-base mt-1">Zero Medical Liability Framing</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Proshanti never instructs patients to skip a prescribed test. Every notice presents the <strong>exact prior test date</strong>, <strong>WHO/DGHS clinical interval</strong>, and <strong>confidence score</strong> so patients can consult their physician safely.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-teal-700 uppercase">Anti-Bias Guarantee</span>
            <h3 className="font-bold text-slate-900 text-base mt-1">Commission-Free Search Ranking</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Diagnostic prices are sourced from public DGHS-registered rate cards and verified partner schedules. Centers are ordered strictly by <strong>patient cost, distance, and accreditation</strong>—never referral commissions.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-teal-700 uppercase">System Architecture</span>
            <h3 className="font-bold text-slate-900 text-base mt-1">MERN + Clinical OCR Pipeline</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Built on <strong>MongoDB</strong> (flexible longitudinal biomarker records), <strong>Express & Node.js</strong> (WHO/DGHS interval rules), <strong>React</strong> (30-sec mobile UI), and <strong>Python FastAPI + PaddleOCR</strong> for Bangla/English prescription extraction.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-10 px-4 border-t border-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <p className="text-white font-bold text-sm">Proshanti (প্রশান্তি) — Team AetherCare</p>
            <p className="text-slate-400 mt-0.5">Clinical Decision Support & Diagnostic Cost Transparency • Bangladesh</p>
          </div>
          <div className="text-slate-400">
            <p>Aligned with <strong className="text-teal-400">UN SDG Target 3.8</strong> (Universal Health Coverage)</p>
            <p className="mt-0.5">Data Sources: BNHA-VI (MoHFW) • DGHS • WHO • IDF Diabetes Atlas</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
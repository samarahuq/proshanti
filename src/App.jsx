import React, { useState, useEffect } from 'react';

const PATIENT_CASES = {
  diabetes: {
    id: 'DH-2026-8841',
    patient: 'Md. Rafiqul Islam',
    ageGender: '54M',
    location: 'Mirpur-10, Dhaka',
    condition: 'Type 2 Diabetes & Hypertension',
    doctor: 'Prof. Dr. M. A. Rahman (Endocrinology, BIRDEM)',
    rawHandwriting: [
      'Rx: 1) HbA1c   2) CBC (Complete)',
      '    3) S. Creatinine + eGFR',
      '    4) Fasting Lipid Profile',
    ],
    rx: [
      { id: 'hba1c', name: 'HbA1c (Glycated Hemoglobin)', category: 'Blood • Glycemic', estCost: 1100, overlap: true },
      { id: 'cbc', name: 'Complete Blood Count (CBC)', category: 'Blood • Routine', estCost: 550, overlap: true },
      { id: 'creat', name: 'Serum Creatinine & eGFR', category: 'Renal • Due', estCost: 600, overlap: false },
      { id: 'lipid', name: 'Fasting Lipid Profile', category: 'Cardiac • Due', estCost: 1200, overlap: false },
    ],
    history: [
      { test: 'HbA1c (6.8% — Well Controlled)', date: '18 days ago', exactDate: '17 Nov 2026', clinic: 'Popular Diagnostic Centre, Dhanmondi' },
      { test: 'Complete Blood Count (CBC)', date: '11 days ago', exactDate: '24 Nov 2026', clinic: 'Ibn Sina Consultation Center, Kallayanpur' },
      { test: 'Serum Creatinine (1.1 mg/dL)', date: '7 months ago', exactDate: '04 May 2026', clinic: 'Labaid Diagnostic, Uttara' },
    ],
    cds: [
      {
        id: 'hba1c',
        testName: 'HbA1c (Glycated Hemoglobin)',
        savings: 1100,
        confidence: '97% Confidence',
        badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
        reason: 'Completed 18 days ago (6.8%, stable glycemic control) at Popular Diagnostic.',
        guideline: 'WHO PEN & ADA Standards advise repeating HbA1c every 90 days when targets are met.',
      },
      {
        id: 'cbc',
        testName: 'Complete Blood Count (CBC)',
        savings: 550,
        confidence: '95% Confidence',
        badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
        reason: 'Normal CBC panel recorded 11 days ago at Ibn Sina Consultation Center.',
        guideline: 'DGHS NCD Protocol notes routine repeat CBC within 14 days is rarely needed without acute fever/bleeding.',
      },
    ],
    prices: [
      { center: 'BIRDEM General Hospital Lab (Shahbagh)', distKm: 1.4, rating: 4.8, accredited: true, cost: 1150, baseline: 2100 },
      { center: 'Ibn Sina Diagnostic Center, Dhanmondi', distKm: 0.9, rating: 4.7, accredited: true, cost: 1450, baseline: 2100 },
      { center: 'Medinova Medical Services, Malibagh', distKm: 1.2, rating: 4.5, accredited: true, cost: 1680, baseline: 2100 },
      { center: 'City Care Private Diagnostic', distKm: 0.5, rating: 4.1, accredited: false, cost: 2100, baseline: 2100 },
    ],
  },
  cardiac: {
    id: 'DH-2026-4912',
    patient: 'Salma Begum',
    ageGender: '61F',
    location: 'Halishahar, Chattogram',
    condition: 'Ischemic Heart Disease Follow-Up',
    doctor: 'Dr. Farhana Chowdhury (Cardiology, NHF)',
    rawHandwriting: [
      'Rx: 1) 12-Lead ECG   2) hs-Troponin I',
      '    3) 2D Color Doppler Echo',
      '    4) Serum Electrolytes',
    ],
    rx: [
      { id: 'echo', name: '2D Color Doppler Echocardiogram', category: 'Imaging • Check', estCost: 2500, overlap: true },
      { id: 'ecg', name: '12-Lead Resting ECG', category: 'Cardiac • Acute', estCost: 400, overlap: false },
      { id: 'trop', name: 'Troponin-I (High Sensitivity)', category: 'Cardiac • Acute', estCost: 1100, overlap: false },
      { id: 'elec', name: 'Serum Electrolytes', category: 'Blood • Acute', estCost: 650, overlap: false },
    ],
    history: [
      { test: '2D Echocardiogram (LVEF 60% — Normal)', date: '22 days ago', exactDate: '13 Nov 2026', clinic: 'National Heart Foundation, Mirpur' },
      { test: '12-Lead Resting ECG', date: '22 days ago', exactDate: '13 Nov 2026', clinic: 'National Heart Foundation, Mirpur' },
    ],
    cds: [
      {
        id: 'echo',
        testName: '2D Color Doppler Echocardiogram',
        savings: 2500,
        confidence: '94% Confidence',
        badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
        reason: 'Normal 2D Echocardiogram (LVEF 60%) documented 22 days ago at National Heart Foundation.',
        guideline: 'ESC/WHO guidance notes repeat echocardiography within 30 days is rarely indicated without new murmur or hemodynamic change.',
      },
    ],
    prices: [
      { center: 'National Heart Foundation Lab', distKm: 2.1, rating: 4.9, accredited: true, cost: 1600, baseline: 2800 },
      { center: 'Popular Diagnostic Centre, Chattogram', distKm: 0.8, rating: 4.6, accredited: true, cost: 2150, baseline: 2800 },
      { center: 'Chevron Clinical Laboratory', distKm: 1.1, rating: 4.5, accredited: true, cost: 2300, baseline: 2800 },
      { center: 'Metro Diagnostic & Consultation', distKm: 0.4, rating: 4.0, accredited: false, cost: 2800, baseline: 2800 },
    ],
  },
};

export default function App() {
  const [selectedCase, setSelectedCase] = useState('diabetes');
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);
  const [flaggedForDoctor, setFlaggedForDoctor] = useState({ hba1c: true, cbc: true, echo: true });
  const [sortBy, setSortBy] = useState('cost'); // 'cost' | 'distance' | 'rating'
  const [accreditedOnly, setAccreditedOnly] = useState(false);
  const [slipCenter, setSlipCenter] = useState(null);
  const [copiedSlip, setCopiedSlip] = useState(false);

  const current = PATIENT_CASES[selectedCase];

  // Trigger fun OCR scan animation when switching cases or clicking scan
  const triggerScan = (caseKey = selectedCase) => {
    setSelectedCase(caseKey);
    setSlipCenter(null);
    setIsScanning(true);
    setScanComplete(false);
  };

  useEffect(() => {
    if (!isScanning) return;
    const timer = setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 1100);
    return () => clearTimeout(timer);
  }, [isScanning]);

  const toggleFlag = (id) => {
    setFlaggedForDoctor((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Live savings calculation based on toggled overlap cards
  const totalOverlapSavings = current.cds.reduce(
    (sum, item) => (flaggedForDoctor[item.id] ? sum + item.savings : sum),
    0
  );

  // Filter & sort diagnostic centers
  const filteredPrices = current.prices
    .filter((p) => (!accreditedOnly ? true : p.accredited))
    .sort((a, b) => {
      if (sortBy === 'cost') return a.cost - b.cost;
      if (sortBy === 'distance') return a.distKm - b.distKm;
      return b.rating - a.rating;
    });

  const bestPriceSavings = filteredPrices.length > 0 ? filteredPrices[0].baseline - filteredPrices[0].cost : 0;
  const combinedSavings = totalOverlapSavings + bestPriceSavings;

  const handleCopySlip = () => {
    const text = `PROSHANTI (প্রশান্তি) PATIENT SUMMARY SLIP\nPatient: ${current.patient} (${current.id})\nDoctor Review Items: ${current.cds
      .filter((c) => flaggedForDoctor[c.id])
      .map((c) => c.testName)
      .join(', ') || 'None'}\nSelected Lab: ${slipCenter?.center} — ${slipCenter?.cost} BDT\nEstimated Total Household Savings: ${combinedSavings} BDT`;
    navigator.clipboard?.writeText(text);
    setCopiedSlip(true);
    setTimeout(() => setCopiedSlip(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-teal-100 selection:text-teal-900">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-teal-950 via-teal-900 to-emerald-900 text-teal-50 text-xs py-2 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span className="font-medium tracking-wide flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            প্রশান্তি • Clinical Decision Support & Diagnostic Price Transparency for Bangladesh
          </span>
          <span className="text-teal-200 font-semibold">
            UN SDG Target 3.8 • Financial Risk Protection
          </span>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30">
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
            <a href="#problem" className="hover:text-teal-700 transition">National Context</a>
            <a href="#workflow" className="hover:text-teal-700 transition">30-Sec Journey</a>
            <a href="#workspace" className="hover:text-teal-700 transition">Interactive Simulator</a>
            <a href="#governance" className="hover:text-teal-700 transition">Clinical Safety</a>
          </div>

          <button
            onClick={() => {
              document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
              triggerScan(selectedCase);
            }}
            className="bg-teal-700 hover:bg-teal-800 active:scale-95 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm shadow-teal-700/20 transition cursor-pointer"
          >
            Simulate OCR Scan
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="problem" className="relative overflow-hidden bg-gradient-to-b from-white via-teal-50/40 to-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-teal-200 shadow-xs text-teal-800 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Built for Dhaka, Chattogram & Divisional Healthcare Ecosystems</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Stop Paying Twice for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-emerald-600">
                Fragmented Medical Records.
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              In Bangladesh, <strong className="text-slate-900">~74% of healthcare spending is paid out-of-pocket</strong>. Because handwritten prescriptions and lab slips stay trapped in unlinked paper folders across private chambers, chronic diabetic, cardiac, and kidney patients routinely repeat tests they already took—while paying up to 2x more due to diagnostic price opacity.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#workspace"
                className="bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md shadow-teal-700/20 transition"
              >
                Launch Interactive Simulator
              </a>
              <a
                href="#workflow"
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-6 py-3.5 rounded-xl transition"
              >
                See 4-Step Flow
              </a>
            </div>
          </div>

          {/* Right Impact Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-teal-400 font-bold">Evidence-Backed Impact</p>
                <h2 className="text-lg font-bold mt-0.5">Bangladesh Healthcare Reality</h2>
              </div>
              <span className="text-xs bg-teal-950 text-teal-300 border border-teal-800 px-2.5 py-1 rounded-lg font-semibold">
                BNHA-VI • WHO
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-slate-800/90 border border-slate-700/70 p-4 rounded-2xl">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400">~74%</p>
                <p className="text-xs text-slate-300 mt-1 leading-snug">Out-of-pocket health spending paid directly by families</p>
              </div>
              <div className="bg-slate-800/90 border border-slate-700/70 p-4 rounded-2xl">
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-400">13.1M+</p>
                <p className="text-xs text-slate-300 mt-1 leading-snug">Adults with diabetes in Bangladesh needing recurring labs</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-slate-800/50 p-4 rounded-2xl border border-slate-800">
              <p className="flex items-start gap-2">
                <span className="text-teal-400 font-bold">✓</span>
                <span><strong className="text-white">Zero Doctor Friction:</strong> Chamber assistants digitize past lab folders in 30 seconds while patients wait outside.</span>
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
      <section id="workflow" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Seamless Clinic & Patient Journey</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">One Linear 30-Second Workflow</h2>
          <p className="text-sm text-slate-600 mt-1.5">
            Empowering physicians and protecting patients—never overriding clinical judgment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '01', title: 'Prescription & Lab OCR', desc: 'Snap a photo of any Bangla/English handwritten prescription or printed lab slip in 30 seconds.' },
            { num: '02', title: 'Unified Health Timeline', desc: 'Structures HbA1c, CBC, Creatinine, and Echo dates across BIRDEM, Ibn Sina, Popular & local clinics.' },
            { num: '03', title: 'Clinical Interval Check', desc: 'Flags tests already completed within WHO & DGHS validity windows with confidence scores for doctor review.' },
            { num: '04', title: 'Unbiased Price Comparison', desc: 'Ranks DGHS-registered centers strictly by patient cost, distance, and accreditation—never commissions.' },
          ].map((item) => (
            <div
              key={item.num}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-teal-300 transition duration-200"
            >
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 font-extrabold text-xs flex items-center justify-center border border-teal-200">
                {item.num}
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-3.5">{item.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Clinical Decision Support Workspace */}
      <section id="workspace" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          {/* Top Patient Switcher & Live Savings Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-teal-950 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2.5 py-0.5 rounded-full font-bold">
                  ID: {current.id}
                </span>
                <span className="text-xs text-slate-300">{current.doctor}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold mt-1">
                {current.patient} <span className="text-sm font-normal text-slate-400">({current.ageGender} • {current.location})</span>
              </h2>
              <p className="text-xs text-teal-300 font-medium">{current.condition}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Live Dynamic Savings Pill */}
              <div className="bg-emerald-950/90 border border-emerald-500/40 px-4 py-2 rounded-2xl text-right">
                <span className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold block">
                  Est. Household Savings
                </span>
                <span className="text-lg font-extrabold text-emerald-400">
                  {combinedSavings.toLocaleString()} BDT
                </span>
              </div>

              {/* Case Switcher Tabs */}
              <div className="flex bg-slate-800/90 p-1 rounded-xl border border-slate-700">
                <button
                  onClick={() => triggerScan('diabetes')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    selectedCase === 'diabetes'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Dhaka • Diabetes
                </button>
                <button
                  onClick={() => triggerScan('cardiac')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    selectedCase === 'cardiac'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Chattogram • Cardiac
                </button>
              </div>
            </div>
          </div>

          {/* Main Interactive Body */}
          <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8">
            {/* Left Column: Prescription Scanner + Unified History */}
            <div className="lg:col-span-5 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-200 pb-6 lg:pb-0 lg:pr-7">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    1. Prescription OCR Capture
                  </span>
                  <button
                    onClick={() => triggerScan(selectedCase)}
                    className="text-[11px] font-bold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 px-2.5 py-1 rounded-lg transition cursor-pointer"
                  >
                    {isScanning ? 'Scanning...' : '↻ Re-Scan Rx'}
                  </button>
                </div>

                {/* Animated Scanner Box */}
                <div className="relative overflow-hidden bg-amber-50/80 border border-amber-200 rounded-2xl p-4">
                  {isScanning && (
                    <div className="absolute inset-0 bg-teal-900/10 backdrop-blur-[1px] flex flex-col items-center justify-center z-10">
                      <div className="w-full h-1 bg-teal-500 shadow-[0_0_12px_#14b8a6] animate-bounce" />
                      <span className="mt-2 text-xs font-extrabold text-teal-900 bg-white/90 px-3 py-1 rounded-full shadow-xs">
                        Extracting Bangla/English Biomarkers...
                      </span>
                    </div>
                  )}

                  {/* Simulated Handwritten Header */}
                  <div className="mb-3 pb-2 border-b border-amber-200/80 font-mono text-[11px] text-amber-900/80 space-y-0.5">
                    {current.rawHandwriting.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>

                  {/* Structured Digitized List */}
                  <div className={`space-y-2 transition-opacity duration-300 ${scanComplete ? 'opacity-100' : 'opacity-40'}`}>
                    {current.rx.map((test, i) => {
                      const isFlagged = test.overlap && flaggedForDoctor[test.id];
                      return (
                        <div
                          key={test.id}
                          className={`flex justify-between items-center text-xs px-3 py-2 rounded-xl border transition ${
                            isFlagged
                              ? 'bg-amber-100/70 border-amber-300 text-amber-950'
                              : 'bg-white border-amber-100 text-slate-900'
                          }`}
                        >
                          <span className="font-semibold">
                            {i + 1}. {test.name}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isFlagged
                                ? 'bg-amber-200 text-amber-900'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {isFlagged ? 'Overlap Flagged' : test.category}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Unified Patient History Timeline */}
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800 block mb-2.5">
                  2. Unified Cross-Clinic Lab Timeline
                </span>
                <div className="relative pl-4 border-l-2 border-teal-200 space-y-3">
                  {current.history.map((h) => (
                    <div
                      key={h.test}
                      className="relative p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-teal-300 transition"
                    >
                      <span className="absolute -left-[21px] top-4 w-2.5 h-2.5 rounded-full bg-teal-600 ring-4 ring-white" />
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="text-xs font-bold text-slate-900">{h.test}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{h.clinic}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-[11px] font-bold bg-teal-50 text-teal-800 px-2 py-0.5 rounded-md border border-teal-200 block whitespace-nowrap">
                            {h.date}
                          </span>
                          <span className="text-[10px] text-slate-400">{h.exactDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Interactive CDS Toggles + Sortable Price Table */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    3. Clinical Decision Support (Interactive Doctor Review)
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    Toggle items to include in your Doctor Discussion Slip
                  </span>
                </div>

                <div className="space-y-3">
                  {current.cds.map((item) => {
                    const active = !!flaggedForDoctor[item.id];
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl border transition ${
                          active
                            ? 'border-amber-300 bg-amber-50/40 shadow-xs'
                            : 'border-slate-200 bg-slate-50/60 opacity-75'
                        }`}
                      >
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-slate-900">{item.testName}</h4>
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeStyle}`}>
                              {item.confidence}
                            </span>
                          </div>

                          <button
                            onClick={() => toggleFlag(item.id)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              active
                                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                                : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                            }`}
                          >
                            {active ? `✓ Flagged (Save ${item.savings} BDT)` : '+ Flag for Doctor'}
                          </button>
                        </div>

                        <p className="text-xs text-slate-700 mt-2">
                          <strong>Prior Record:</strong> {item.reason}
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          <strong>Guideline:</strong> {item.guideline}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sortable & Filterable Diagnostic Price Table */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wide text-teal-800 block">
                      4. Verified Diagnostic Cost Comparator (Remaining Due Tests)
                    </span>
                    <span className="text-[11px] text-emerald-700 font-medium">
                      Commission-free ranking • Public DGHS & partner rate cards
                    </span>
                  </div>

                  {/* Interactive Sort & Filter Controls */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setAccreditedOnly(!accreditedOnly)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                        accreditedOnly
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {accreditedOnly ? '✓ DGHS Accredited Only' : 'All Registered Labs'}
                    </button>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="text-[11px] font-semibold bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-slate-700 focus:outline-none focus:border-teal-600"
                    >
                      <option value="cost">Sort: Lowest Price</option>
                      <option value="distance">Sort: Nearest Distance</option>
                      <option value="rating">Sort: Highest Rating</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-3.5">Diagnostic Center</th>
                        <th className="py-3 px-3">Distance</th>
                        <th className="py-3 px-3">Quality</th>
                        <th className="py-3 px-3">Due Tests Cost</th>
                        <th className="py-3 px-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredPrices.map((p, idx) => {
                        const saveAmount = p.baseline - p.cost;
                        return (
                          <tr key={p.center} className={idx === 0 ? 'bg-emerald-50/50' : 'bg-white hover:bg-slate-50'}>
                            <td className="py-3 px-3.5 font-bold text-slate-900">
                              {p.center}
                              {idx === 0 && (
                                <span className="ml-2 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                                  Top Match
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3 text-slate-600 font-medium">{p.distKm} km</td>
                            <td className="py-3 px-3 text-slate-600">
                              {p.accredited ? 'DGHS Accredited' : 'DGHS Registered'} • {p.rating}★
                            </td>
                            <td className="py-3 px-3 font-extrabold text-slate-900">
                              {p.cost.toLocaleString()} BDT
                              <span className="block text-[10px] font-semibold text-emerald-700">
                                {saveAmount > 0 ? `Save ${saveAmount} BDT` : 'Standard Rate'}
                              </span>
                            </td>
                            <td className="py-3 px-3.5">
                              <button
                                onClick={() => setSlipCenter(p)}
                                className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 active:scale-95 text-white font-semibold text-[11px] shadow-xs transition cursor-pointer"
                              >
                                Generate Slip
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Patient Consultation & Lab Slip Modal */}
      {slipCenter && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start border-b border-slate-200 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  Proshanti (প্রশান্তি) • Patient Summary Slip
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">{current.patient}</h3>
                <p className="text-xs text-slate-500">Health ID: {current.id} • {current.location}</p>
              </div>
              <button
                onClick={() => setSlipCenter(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg px-2 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
                <p className="font-bold text-amber-950 mb-1">1. Items Flagged to Discuss with Doctor:</p>
                {current.cds.filter((c) => flaggedForDoctor[c.id]).length > 0 ? (
                  <ul className="list-disc pl-4 space-y-1 text-amber-900">
                    {current.cds
                      .filter((c) => flaggedForDoctor[c.id])
                      .map((c) => (
                        <li key={c.id}>
                          <strong>{c.testName}</strong> — {c.reason}
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="text-amber-800">No tests flagged for overlap discussion.</p>
                )}
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5">
                <p className="font-bold text-emerald-950 mb-1">2. Selected Diagnostic Center (Due Tests):</p>
                <p className="text-emerald-900 font-semibold">{slipCenter.center}</p>
                <p className="text-emerald-800 mt-0.5">
                  Distance: {slipCenter.distKm} km • Locked Rate: <strong>{slipCenter.cost.toLocaleString()} BDT</strong>
                </p>
              </div>

              <div className="bg-slate-900 text-white rounded-xl p-3.5 flex justify-between items-center">
                <span className="font-semibold">Total Estimated Household Savings:</span>
                <span className="text-base font-extrabold text-emerald-400">
                  {combinedSavings.toLocaleString()} BDT
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                onClick={handleCopySlip}
                className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition cursor-pointer"
              >
                {copiedSlip ? '✓ Copied to Clipboard!' : 'Copy Summary Slip'}
              </button>
              <button
                onClick={() => setSlipCenter(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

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
import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Activity,
  AlertOctagon,
  ArrowRight,
  ServerCrash,
  RefreshCcw,
  CheckCircle2,
  Users,
  Database,
  GlobeLock,
  Network,
  Clock,
  ShieldCheck,
  Mail,
  Menu,
  X,
  FileText,
  DollarSign,
  ChevronDown,
  Building,
  Zap,
  Check
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  
  // Interactive Dependency State
  const [simulatedFailure, setSimulatedFailure] = useState(null);

  // Interactive Downtime Calculator State
  const [downtimeMinutes, setDowntimeMinutes] = useState(120);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) {
      setSubmittedHero(true);
    }
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) {
      setSubmittedBottom(true);
    }
  };

  const triggerSimulation = (node) => {
    setSimulatedFailure(node);
    setTimeout(() => {
      setSimulatedFailure(null);
    }, 4000);
  };

  const faqs = [
    {
      q: "What exactly makes Maletel AI different from our current disaster recovery plan?",
      a: "Your current plan is likely a static PDF sitting in a folder that gets outdated the moment your IT team changes a server or a vendor. Maletel AI is a living, breathing system. It actively watches your company's connections, alerts you before a recovery plan expires, and automatically updates emergency contact trees so you are never caught off guard."
    },
    {
      q: "Do I need to be a technical expert to use this platform?",
      a: "Not at all. We built Maletel AI for Risk Officers, Chief Operating Officers, and Business Leaders. The dashboard translates complex IT infrastructure into simple red-light/green-light health checks, plain English alerts, and step-by-step checklists."
    },
    {
      q: "How does the AI know when our disaster drills are out of date?",
      a: "You set your compliance requirements (e.g., 'Test database recovery every 90 days'). Maletel AI tracks your testing history globally and begins escalating warnings to leadership if a critical system approaches its deadline without a certified test."
    },
    {
      q: "Can it generate reports for our auditors and insurance providers?",
      a: "Yes. With a single click, Maletel AI generates fully certified, tamper-proof audit reports that prove to regulators and insurance companies that your business continuity plans are active, tested, and compliant."
    }
  ];

  // Calculated Downtime Estimates (Assuming $5,600 lost per minute for an enterprise)
  const costPerMinute = 5600;
  const totalLost = (downtimeMinutes * costPerMinute).toLocaleString();
  const savingsWithMaletel = (downtimeMinutes * costPerMinute * 0.85).toLocaleString();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      
      {/* SECTION 1: HEADER & NAVIGATION */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-slate-950/80 border-b border-cyan-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 p-[1px] shadow-lg shadow-cyan-500/20">
              <div className="h-full w-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                <Activity className="h-5 w-5 text-cyan-400" />
              </div>
            </div>
            <span className="text-2xl font-black tracking-tight text-white">Maletel<span className="text-cyan-500">AI</span></span>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-300">
            <a href="#problem" className="hover:text-cyan-400 transition">The Threat</a>
            <a href="#simulator" className="hover:text-cyan-400 transition">Live Radar</a>
            <a href="#features" className="hover:text-cyan-400 transition">Core Features</a>
            <a href="#calculator" className="hover:text-cyan-400 transition">Risk Calculator</a>
          </nav>

          <div className="hidden md:flex">
            <a href="#early-access" className="px-6 py-2.5 rounded-lg text-sm font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">
              Request Early Access
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-400">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 space-y-4 shadow-2xl">
            <a href="#problem" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300">The Threat</a>
            <a href="#simulator" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300">Live Radar</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300">Core Features</a>
            <a href="#early-access" onClick={() => setMobileMenuOpen(false)} className="block text-center mt-6 py-3 rounded-lg font-bold bg-cyan-500 text-slate-950">Request Access</a>
          </div>
        )}
      </header>

      {/* SECTION 2: HERO SECTION */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-600/15 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-800 mb-8">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span className="text-xs font-bold text-cyan-300 tracking-wide uppercase">The World's First Autonomous Disaster Recovery Brain</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-5xl mx-auto">
            Stop Trusting Your Company's Survival to a <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Dead PDF Document.</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            When a cyberattack or server failure hits, a static recovery manual won't save you. Maletel AI continuously maps your business systems, enforces testing drills, and triggers step-by-step emergency playbooks the second disaster strikes.
          </p>

          <div className="mt-12 max-w-lg mx-auto" id="early-access">
            {!submittedHero ? (
              <form onSubmit={handleHeroSubmit} className="flex flex-col sm:flex-row gap-3 p-1.5 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl">
                <div className="relative flex-grow flex items-center">
                  <Mail className="absolute left-4 h-5 w-5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={heroEmail}
                    onChange={(e) => setHeroEmail(e.target.value)}
                    placeholder="Enter your enterprise email..."
                    className="w-full pl-12 pr-4 py-3 bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm"
                  />
                </div>
                <button type="submit" className="px-6 py-3 rounded-lg font-bold text-sm bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition whitespace-nowrap shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  Secure Your Access
                </button>
              </form>
            ) : (
              <div className="p-6 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-center animate-fadeIn">
                <div className="h-12 w-12 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto mb-3">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Application Received</h4>
                <p className="mt-1 text-sm text-cyan-200">
                  Our team will review your request and be in touch shortly with your private access keys.
                </p>
              </div>
            )}
            <p className="mt-4 text-xs text-slate-500 font-medium">SOC-2 Compliant • End-to-End Encryption • Zero-Trust Architecture</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PROBLEM (STATIC VS ACTIVE) */}
      <section id="problem" className="py-24 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-cyan-500 font-bold tracking-widest text-xs uppercase mb-3">The Industry Flaw</h2>
              <h3 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6">
                Most Businesses Are Pretending to Be Safe.
              </h3>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                Companies spend thousands of hours writing massive Disaster Recovery (DR) documents just to check a compliance box. But businesses evolve daily. 
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <AlertOctagon className="h-6 w-6 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <p className="text-slate-300 text-sm"><strong className="text-white">Blind Spots:</strong> A new payment software is added, but no one updates the recovery manual.</p>
                </li>
                <li className="flex items-start">
                  <AlertOctagon className="h-6 w-6 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <p className="text-slate-300 text-sm"><strong className="text-white">Untested Systems:</strong> Your critical database recovery hasn't actually been practiced in over 2 years.</p>
                </li>
                <li className="flex items-start">
                  <AlertOctagon className="h-6 w-6 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <p className="text-slate-300 text-sm"><strong className="text-white">Chaos in Crisis:</strong> When servers crash at 2 AM, leadership is frantically searching for outdated emergency contact numbers.</p>
                </li>
              </ul>
            </div>
            
            <div className="relative p-1 rounded-2xl bg-gradient-to-b from-slate-700 to-slate-900 shadow-2xl">
              <div className="bg-slate-950 rounded-xl p-8">
                <div className="flex items-center space-x-3 text-red-400 mb-6 border-b border-slate-800 pb-4">
                  <ServerCrash className="h-6 w-6" />
                  <span className="font-bold">CRITICAL SYSTEM FAILURE DETECTED</span>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <div className="p-3 bg-red-950/30 text-red-200 rounded border border-red-900/50">
                  {`> ERROR: Payment Gateway Timeout `}<br/>
                  {`> IMPACT: $12,400 lost per minute `}<br/>
                  {`> ACTION: Searching for DR manual... `}<br/>
                  {`> ALERT: Last manual update was 840 days ago. File obsolete.  `}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE DEPENDENCY SIMULATOR */}
      <section id="simulator" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-cyan-500 font-bold tracking-widest text-xs uppercase mb-3">Live Dependency Radar</h2>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
              AI That Maps Your Business Ecosystem
            </h3>
            <p className="text-slate-400 text-lg">
              Maletel AI connects the dots. If one system goes down, the platform instantly knows exactly which downstream departments, apps, and executives are affected. Click a system below to simulate a disaster.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
              
              {/* Node 1 */}
              <button 
                onClick={() => triggerSimulation('payment')}
                className={`flex-1 w-full p-6 rounded-2xl border-2 transition-all text-center relative z-10 group ${
                  simulatedFailure === 'payment' ? 'bg-red-950/50 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]' : 'bg-slate-950 border-slate-700 hover:border-cyan-500 cursor-pointer'
                }`}
              >
                <DollarSign className={`h-8 w-8 mx-auto mb-3 ${simulatedFailure === 'payment' ? 'text-red-400 animate-pulse' : 'text-slate-400 group-hover:text-cyan-400'}`} />
                <h4 className="text-white font-bold mb-1">Payment API</h4>
                <p className="text-xs text-slate-500">Tier 1 Critical</p>
                {simulatedFailure === 'payment' && (
                  <div className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-bounce">
                    OFFLINE
                  </div>
                )}
              </button>

              <ArrowRight className="hidden md:block h-8 w-8 text-slate-700" />

              {/* Node 2 */}
              <button 
                onClick={() => triggerSimulation('database')}
                className={`flex-1 w-full p-6 rounded-2xl border-2 transition-all text-center relative z-10 group ${
                  simulatedFailure === 'database' || simulatedFailure === 'payment' ? 'bg-red-950/50 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]' : 'bg-slate-950 border-slate-700 hover:border-cyan-500 cursor-pointer'
                }`}
              >
                <Database className={`h-8 w-8 mx-auto mb-3 ${simulatedFailure === 'database' || simulatedFailure === 'payment' ? 'text-red-400 animate-pulse' : 'text-slate-400 group-hover:text-cyan-400'}`} />
                <h4 className="text-white font-bold mb-1">Customer DB</h4>
                <p className="text-xs text-slate-500">Last tested: 214 days ago</p>
              </button>

              <ArrowRight className="hidden md:block h-8 w-8 text-slate-700" />

              {/* Node 3 */}
              <button 
                onClick={() => triggerSimulation('cloud')}
                className={`flex-1 w-full p-6 rounded-2xl border-2 transition-all text-center relative z-10 group ${
                  simulatedFailure ? 'bg-red-950/50 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]' : 'bg-slate-950 border-slate-700 hover:border-cyan-500 cursor-pointer'
                }`}
              >
                <Network className={`h-8 w-8 mx-auto mb-3 ${simulatedFailure ? 'text-red-400 animate-pulse' : 'text-slate-400 group-hover:text-cyan-400'}`} />
                <h4 className="text-white font-bold mb-1">Cloud Infrastructure</h4>
                <p className="text-xs text-slate-500">Dependent System</p>
              </button>

            </div>

            {/* AI Response Box */}
            <div className="mt-12 p-6 rounded-xl bg-slate-950 border border-slate-800 min-h-[140px] flex items-center justify-center">
              {!simulatedFailure ? (
                <div className="text-slate-500 flex items-center text-sm font-medium">
                  <ShieldCheck className="h-5 w-5 mr-2" /> Systems stable. Awaiting simulation.
                </div>
              ) : (
                <div className="w-full text-left">
                  <div className="flex items-center text-cyan-400 font-bold mb-2">
                    <Activity className="h-5 w-5 mr-2 animate-spin-slow" />
                    Maletel AI Response Activated
                  </div>
                  <p className="text-slate-300 text-sm mb-3">
                    Detected failure in <span className="text-red-400 font-bold uppercase">{simulatedFailure}</span>. Cascading failure risk identified.
                  </p>
                  <div className="flex gap-2">
                    <span className="bg-slate-900 text-xs px-3 py-1 rounded text-slate-400 border border-slate-700">Notifying: Cloud Ops Team</span>
                    <span className="bg-slate-900 text-xs px-3 py-1 rounded text-slate-400 border border-slate-700">Deploying: Playbook #884</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CORE FEATURES GRID */}
      <section id="features" className="py-24 bg-slate-900/30 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-cyan-500 font-bold tracking-widest text-xs uppercase mb-3">Impervious Defense Grid</h2>
            <h3 className="text-3xl md:text-5xl font-black text-white mb-4">
              Superhuman Capabilities
            </h3>
            <p className="text-slate-400 text-lg">
              Maletel AI replaces manual guessing with mathematical certainty.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-cyan-900/30 flex items-center justify-center mb-6">
                <RefreshCcw className="h-6 w-6 text-cyan-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Living Continuity Plans</h4>
              <p className="text-slate-400 text-sm">
                Say goodbye to static documents. Your business continuity plans automatically adapt as you add new vendors, teams, or software into your network.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-blue-900/30 flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Omniscient Test Enforcer</h4>
              <p className="text-slate-400 text-sm">
                The AI monitors all your disaster drill schedules. If your server recovery hasn't been practiced in 90 days, it alerts executives before a real disaster happens.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-emerald-900/30 flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-emerald-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Instant Playbook Deployment</h4>
              <p className="text-slate-400 text-sm">
                During a crisis, there is no time to think. Maletel AI instantly sends actionable, step-by-step recovery checklists directly to the engineers who need them.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-purple-500/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-purple-900/30 flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Smart Emergency Contacts</h4>
              <p className="text-slate-400 text-sm">
                Automatically syncs with your HR systems to ensure your crisis response call tree is perfectly accurate. No more calling engineers who quit 6 months ago.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-amber-900/30 flex items-center justify-center mb-6">
                <FileText className="h-6 w-6 text-amber-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">One-Click Compliance Supremacy</h4>
              <p className="text-slate-400 text-sm">
                Pass enterprise risk audits effortlessly. Generate certified, tamper-proof logs proving that all your recovery systems are actively maintained and tested.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-rose-500/50 transition-colors">
              <div className="h-12 w-12 rounded-xl bg-rose-900/30 flex items-center justify-center mb-6">
                <GlobeLock className="h-6 w-6 text-rose-400" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Autonomous Threat Response</h4>
              <p className="text-slate-400 text-sm">
                Identifies third-party vendor outages instantly, allowing your team to failover to backup systems before your customers even notice a glitch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: RISK CALCULATOR */}
      <section id="calculator" className="py-24 border-y border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-cyan-500 font-bold tracking-widest text-xs uppercase mb-3">Financial Impact</h2>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                Calculate the True Cost of Obsolete Plans
              </h3>
              <p className="text-slate-400 text-lg mb-8">
                Every minute spent looking for an outdated disaster document costs enterprises thousands. See how Maletel AI's instant response protects your bottom line.
              </p>
              
              <div className="p-6 bg-slate-900 border border-slate-700 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-bold text-slate-300">Expected Downtime Minutes per Year:</label>
                  <span className="text-2xl font-black text-cyan-400">{downtimeMinutes}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="300"
                  step="10"
                  value={downtimeMinutes}
                  onChange={(e) => setDowntimeMinutes(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <p className="text-xs text-slate-500 mt-4 text-center">Based on enterprise average of $5,600 lost per minute.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-8 rounded-2xl bg-red-950/20 border border-red-900/30">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Cost of Manual Recovery</p>
                <p className="text-5xl font-black text-white">${totalLost}</p>
                <p className="text-sm text-red-400 mt-2">Revenue evaporated during manual PDF searching.</p>
              </div>
              
              <div className="p-8 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Capital Protected by Maletel AI</p>
                <p className="text-5xl font-black text-cyan-400">${savingsWithMaletel}</p>
                <p className="text-sm text-cyan-300 mt-2">Revenue saved through autonomous, instant recovery workflows.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7: TARGET INDUSTRIES */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Engineered for Zero-Downtime Enterprises
          </h2>
          <p className="text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
            Maletel AI is built specifically for heavily regulated industries where system failure is not an option.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center">
              <Building className="h-8 w-8 text-cyan-500 mb-4" />
              <h4 className="text-white font-bold">Banking & Finance</h4>
              <p className="text-xs text-slate-500 mt-2">SEC & FINRA Audit Ready</p>
            </div>
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center">
              <Activity className="h-8 w-8 text-blue-500 mb-4" />
              <h4 className="text-white font-bold">Healthcare Systems</h4>
              <p className="text-xs text-slate-500 mt-2">HIPAA Resiliency Verified</p>
            </div>
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center">
              <GlobeLock className="h-8 w-8 text-emerald-500 mb-4" />
              <h4 className="text-white font-bold">Government Ops</h4>
              <p className="text-xs text-slate-500 mt-2">Mission-Critical Availability</p>
            </div>
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center">
              <ServerCrash className="h-8 w-8 text-purple-500 mb-4" />
              <h4 className="text-white font-bold">Cloud SaaS Platforms</h4>
              <p className="text-xs text-slate-500 mt-2">SLA & Uptime Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section id="faq" className="py-24 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden transition-all hover:border-slate-700">
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className="font-bold text-white pr-4">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-cyan-500 transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === index && (
                  <div className="px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-slate-800 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: BOTTOM CTA */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Disaster is Inevitable. <br/> <span className="text-cyan-500">Downtime is Optional.</span>
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Stop relying on forgotten PDF documents. Deploy an active defense system and secure your business continuity today.
          </p>

          <div className="max-w-md mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your enterprise email..."
                  className="w-full px-5 py-4 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-center"
                />
                <button type="submit" className="w-full py-4 rounded-lg font-bold text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition shadow-lg">
                  Request Private Access
                </button>
              </form>
            ) : (
              <div className="p-6 rounded-xl bg-cyan-950/40 border border-cyan-500/30">
                <CheckCircle2 className="h-10 w-10 text-cyan-400 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white">Application Received</h4>
                <p className="mt-2 text-sm text-cyan-200">
                  Our team will review your application and be in touch shortly with your private access keys.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 10: FOOTER */}
      <footer className="py-8 bg-slate-950 border-t border-slate-900 text-center md:text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2 text-white font-bold">
            <Activity className="h-5 w-5 text-cyan-500" />
            <span>Maletel AI</span>
          </div>
          <div className="text-sm text-slate-500">
            &copy; 2026 Maletel AI Inc. All rights reserved. Enterprise Disaster Recovery.
          </div>
        </div>
      </footer>
    </div>
  );
}
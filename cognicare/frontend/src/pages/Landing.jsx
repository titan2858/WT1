import { useNavigate } from "react-router-dom";
import { Brain, ShieldCheck, BarChart3, Users } from "lucide-react";

const TESTS = [
  "Serial Subtraction", "Word Recall", "Clock Drawing",
  "Trail Making", "Orientation", "Digit Span",
  "Pattern Recognition", "Verbal Fluency",
];

const FEATURES = [
  { icon: Brain, title: "8 Validated Tests", desc: "Clinically-inspired tasks covering attention, memory, language & visuospatial skills." },
  { icon: BarChart3, title: "Instant Reports", desc: "Automatic scoring with radar charts and color-coded cognitive status indicators." },
  { icon: Users, title: "Doctor & Patient Portals", desc: "Doctors manage patients and assign sessions; patients take tests on any device." },
  { icon: ShieldCheck, title: "Secure & Private", desc: "JWT-based authentication. Patient data visible only to their assigned doctor." },
];

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-slate-50">
      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center animate-fade-in">
        <div className="inline-flex bg-brand-600 p-4 rounded-3xl mb-6 shadow-xl shadow-brand-200">
          <Brain className="h-10 w-10 text-white" />
        </div>
        <h1 className="text-5xl font-display font-bold text-slate-900 mb-4 leading-tight">
          CogniCare
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-8">
          A comprehensive cognitive assessment platform with 8 interactive tests
          designed to help clinicians screen and monitor patients.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button onClick={() => navigate("/signup")} className="btn-primary text-base px-8 py-3">
            Get Started Free
          </button>
          <button onClick={() => navigate("/login")} className="btn-secondary text-base px-8 py-3">
            Sign In
          </button>
        </div>
      </div>

      {/* Test badges */}
      <div className="max-w-3xl mx-auto px-6 pb-16">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-5">8 Cognitive Tests Included</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {TESTS.map((t, i) => (
            <span key={i} className="bg-white border border-brand-200 text-brand-700 text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
              {i + 1}. {t}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-brand-100 p-2.5 rounded-xl shrink-0">
                  <Icon className="h-5 w-5 text-brand-600" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-slate-800 mb-1">{title}</h3>
                  <p className="text-sm text-slate-500">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="text-center pb-8 text-xs text-slate-400">
        CogniCare — For screening purposes only. Not a substitute for clinical diagnosis.
      </footer>
    </div>
  );
}

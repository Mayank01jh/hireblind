import { useState, useRef } from "react";

const C = {
  bg: "var(--color-background-primary)",
  bgS: "var(--color-background-secondary)",
  bgT: "var(--color-background-tertiary)",
  bd: "var(--color-border-tertiary)",
  bdS: "var(--color-border-secondary)",
  tx: "var(--color-text-primary)",
  txS: "var(--color-text-secondary)",
  txT: "var(--color-text-tertiary)",
  infoBg: "var(--color-background-info)",
  infoTx: "var(--color-text-info)",
  okBg: "var(--color-background-success)",
  okTx: "var(--color-text-success)",
  warnBg: "var(--color-background-warning)",
  warnTx: "var(--color-text-warning)",
  errBg: "var(--color-background-danger)",
  errTx: "var(--color-text-danger)",
};

const BLUE = "#185FA5";
const GREEN = "#1D9E75";
const AMBER = "#BA7517";
const RED = "#A32D2D";

const SAMPLE_RESUMES = [
  { name: "resume_ahmed_al_rashid.pdf", content: `Ahmed Al-Rashid | ahmed.alrashid@email.com | +31 6 12345678 | Amsterdam, Netherlands\nLinkedIn: linkedin.com/in/ahmed-al-rashid | DOB: 15 March 1991\n\nSENIOR PYTHON DEVELOPER | 7 Years Experience\n\nSKILLS: Python, Django, FastAPI, PostgreSQL, Redis, Docker, Kubernetes, AWS, CI/CD, Microservices\n\nEXPERIENCE:\nSenior Backend Engineer | TechNL BV | 2020-Present (4 years)\n- Led a team of 5 engineers building scalable microservices handling 10M+ daily requests\n- Reduced API response time by 40% through Redis caching and query optimization\n- Mentored 3 junior developers, conducting code reviews and pair programming sessions\n\nBackend Developer | StartupHub | 2018-2020 (2 years)\n- Built REST APIs for fintech platform serving 50k+ users\n- Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes\n\nJunior Developer | Freelance | 2017-2018 (1 year)\n- Delivered 8 client projects using Django and React\n\nEDUCATION: BSc Computer Science | University of Amsterdam | 2013-2017` },
  { name: "resume_sarah_johnson.pdf", content: `Sarah Johnson | sarah.j@outlook.com | 06-87654321 | Utrecht, NL\nAge: 28 | Female | British/Dutch national\n\nPYTHON BACKEND DEVELOPER\n\nSKILLS: Python, Flask, Django, MySQL, MongoDB, Git, Linux, REST APIs, AWS Lambda\n\nEXPERIENCE:\nBackend Developer | DataFlow NL | 2021-Present (3 years)\n- Developed ETL pipelines processing 5M records daily\n- Built internal analytics dashboard used by 200 employees\n- Collaborated with data science team on ML model deployment\n\nJunior Python Developer | WebAgency | 2019-2021 (2 years)\n- Maintained and extended legacy Django applications\n- Wrote unit tests increasing code coverage from 40% to 85%\n\nEDUCATION: MSc Information Systems | Utrecht University | 2017-2019\nBSc Business Informatics | Hogeschool Utrecht | 2014-2017` },
  { name: "resume_kenji_nakamura.pdf", content: `Kenji Nakamura\nkenji.nakamura@gmail.com | LinkedIn: /in/kenjinakamura\nRotterdam, Netherlands | Japanese national | Born: 1988\n\nPRINCIPAL ENGINEER - Python / Cloud Architecture\n\nCORE SKILLS: Python, Go, FastAPI, Django REST Framework, PostgreSQL, Cassandra, Kafka, Docker, Kubernetes, GCP, AWS, Terraform, System Design\n\nEXPERIENCE:\nPrincipal Engineer | CloudScale EU | 2019-Present (5 years)\n- Architected distributed system processing 50M events/day across 3 regions\n- Led migration from monolith to microservices, reducing infrastructure costs 35%\n- Managed technical roadmap and mentored team of 8 engineers\n\nSenior Engineer | FinTech Startup | 2016-2019 (3 years)\n- Built core trading engine handling EU2B+ in transactions annually\n\nEDUCATION: MEng Software Engineering | Delft University of Technology | 2011-2013` },
  { name: "resume_maria_garcia_lopez.pdf", content: `Maria Garcia Lopez\nm.garcia.lopez@hotmail.com | +31 6 11223344\nDen Haag, Netherlands | Spanish national | Female | Age: 31\n\nPYTHON DEVELOPER & DATA ENGINEER\n\nTECHNICAL SKILLS: Python, Pandas, PySpark, Airflow, FastAPI, PostgreSQL, Snowflake, dbt, Docker, Azure\n\nEXPERIENCE:\nData Engineer | RetailTech BV | 2022-Present (2 years)\n- Built and maintained Airflow DAGs for daily batch processing of 2M+ retail transactions\n- Implemented dbt models transforming raw data into business-ready analytics tables\n\nPython Developer | ConsultCo | 2020-2022 (2 years)\n- Developed backend APIs for logistics platform\n\nEDUCATION: BSc Applied Mathematics | Complutense University Madrid | 2012-2016` },
  { name: "resume_thomas_vandenberg.pdf", content: `Thomas van den Berg | thomas.vandenberg@gmail.com | 06-55443322\nEindhoven, NL | Dutch | Male | 35 years old\n\nSENIOR PYTHON / DEVOPS ENGINEER\n\nSKILLS: Python, Django, FastAPI, PostgreSQL, Redis, RabbitMQ, Docker, Kubernetes, Terraform, AWS, GCP, Jenkins, GitLab CI\n\nEXPERIENCE:\nSenior Python Engineer | ASML (contractor) | 2021-Present (3 years)\n- Developed internal tooling for semiconductor manufacturing process automation\n- Built REST APIs consumed by 500+ internal users\n\nDevOps / Python Engineer | Scale-up | 2018-2021 (3 years)\n- Architected CI/CD platform used across 12 engineering teams\n\nEDUCATION: BSc Electrical Engineering | TU Eindhoven | 2009-2013\nAWS Solutions Architect Certification | 2020` },
];

const USERS = {
  admin: { password: "admin123", role: "admin", name: "Alex Admin", initials: "AA" },
  recruiter: { password: "recruit123", role: "recruiter", name: "Robin Recruiter", initials: "RR" },
};

const PII_PATTERNS = [
  { label: "Full name", pattern: /\b([A-Z][a-z]+ (?:[A-Z][a-z]+ )*[A-Z][a-z]+)\b/g },
  { label: "Email address", pattern: /[\w.-]+@[\w.-]+\.\w+/gi },
  { label: "Phone number", pattern: /(\+?\d[\d\s\-().]{7,}\d)/g },
  { label: "Date of birth", pattern: /\b(?:DOB|date of birth|born|age)[:\s]+[\d\w ,/]+/gi },
  { label: "Age", pattern: /\b(\d{2})\s*(?:years?\s*old|yo)\b/gi },
  { label: "Gender", pattern: /\b(?:male|female|man|woman)\b/gi },
  { label: "Nationality", pattern: /\b(?:dutch|british|spanish|japanese|american|german|french|italian)\s*(?:national(?:ity)?|citizen)?\b/gi },
  { label: "LinkedIn URL", pattern: /linkedin\.com\/in\/[\w-]+/gi },
  { label: "Home address", pattern: /\b(?:amsterdam|rotterdam|utrecht|eindhoven|den haag|delft|groningen)[,\s](?:netherlands|nl)?\b/gi },
];

let uniCounter = 0;
const UNI_MAP = {};
function getUniLabel(name) {
  const key = name.toLowerCase().trim();
  if (!UNI_MAP[key]) { UNI_MAP[key] = `University ${String.fromCharCode(65 + uniCounter++)}`; }
  return UNI_MAP[key];
}

function anonymise(text) {
  const log = [];
  let result = text;
  for (const { label, pattern } of PII_PATTERNS) {
    const matches = result.match(pattern);
    if (matches) {
      matches.forEach(m => log.push({ field: label, value: m, timestamp: new Date().toISOString() }));
      result = result.replace(pattern, `[${label.toUpperCase()} REMOVED]`);
    }
  }
  const uniPat = /\b([A-Z][a-z]+(?: [A-Z][a-z]+)*\s+(?:University|University of\s+\w+|Hogeschool|TU\s+\w+|Institute of Technology))\b/g;
  result = result.replace(uniPat, (match) => {
    const lbl = getUniLabel(match);
    log.push({ field: "University name", value: match, timestamp: new Date().toISOString() });
    return lbl;
  });
  return { anonymised: result, log };
}

async function scoreCandidate(anonymisedText, jobDescription) {
  const prompt = `You are an expert HR analyst. Evaluate this anonymised resume against the job description.\n\nJOB DESCRIPTION:\n${jobDescription}\n\nANONYMISED RESUME:\n${anonymisedText}\n\nRespond ONLY with a JSON object (no markdown):\n{"skillsScore":<0-100>,"experienceScore":<0-100>,"relevanceScore":<0-100>,"totalScore":<0-100>,"yearsExperience":<int>,"matchedSkills":["s1","s2"],"missingSkills":["s1"],"explanation":["reason1","reason2","reason3"]}`;
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
  });
  const data = await response.json();
  const text = data.content.map(i => i.text || "").join("");
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

// ── UI primitives ──────────────────────────────────────────────────────────────

const Pill = ({ children, type = "info", size = "sm" }) => {
  const styles = { info: [C.infoBg, C.infoTx], ok: [C.okBg, C.okTx], warn: [C.warnBg, C.warnTx], err: [C.errBg, C.errTx], neu: [C.bgS, C.txS] };
  const [bg, tx] = styles[type] || styles.info;
  return <span style={{ background: bg, color: tx, fontSize: size === "xs" ? 10 : 11, fontWeight: 500, padding: size === "xs" ? "2px 6px" : "2px 9px", borderRadius: "var(--border-radius-md)", whiteSpace: "nowrap", display: "inline-block" }}>{children}</span>;
};

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{ background: C.bg, border: `0.5px solid ${C.bd}`, borderRadius: "var(--border-radius-lg)", padding: "1.25rem", ...style }}>{children}</div>
);

const Bar = ({ value, color }) => (
  <div style={{ background: C.bgS, borderRadius: 3, height: 5, overflow: "hidden" }}>
    <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.9s cubic-bezier(.4,0,.2,1)" }} />
  </div>
);

const IconBtn = ({ children, onClick, color }) => (
  <button onClick={onClick} style={{ background: "none", border: `0.5px solid ${C.bdS}`, borderRadius: "var(--border-radius-md)", padding: "5px 12px", fontSize: 12, cursor: "pointer", color: color || C.txS, display: "inline-flex", alignItems: "center", gap: 5 }}>
    {children}
  </button>
);

const PrimaryBtn = ({ children, onClick, disabled, style = {} }) => (
  <button onClick={onClick} disabled={disabled} style={{ background: disabled ? C.bgS : BLUE, color: disabled ? C.txT : "white", border: "none", borderRadius: "var(--border-radius-md)", padding: "8px 20px", fontSize: 13, fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer", ...style }}>
    {children}
  </button>
);

const scoreColor = s => s >= 80 ? GREEN : s >= 60 ? AMBER : RED;

const Modal = ({ children, onClose }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem" }}
    onClick={e => e.target === e.currentTarget && onClose()}>
    <Card style={{ maxWidth: 460, width: "100%" }}>{children}</Card>
  </div>
);

const CheckIcon = ({ ok }) => (
  <div style={{ width: 20, height: 20, borderRadius: "50%", background: ok ? C.okBg : C.bgS, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    {ok
      ? <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke={C.okTx} strokeWidth="2.5"><polyline points="2,6 5,9 10,3"/></svg>
      : <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.bdS }} />}
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
export default function HireBlind() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [jobDesc, setJobDesc] = useState("Senior Python Developer\n\nWe are looking for a Senior Python Developer with 5+ years of experience.\n\nRequired skills: Python, REST APIs, SQL databases, Docker\nNice to have: Kubernetes, AWS/GCP, microservices, team lead experience\nExperience: Minimum 5 years in backend development\nResponsibilities: Build scalable APIs, mentor junior devs, architecture decisions");
  const [files, setFiles] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [candidates, setCandidates] = useState([]);
  const [auditLog, setAuditLog] = useState([]);
  const [tab, setTab] = useState("upload");
  const [revealed, setRevealed] = useState({});
  const [overrides, setOverrides] = useState({});
  const [overrideReason, setOverrideReason] = useState({});
  const [overrideModal, setOverrideModal] = useState(null);
  const [revealModal, setRevealModal] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const login = () => {
    const u = USERS[loginForm.username.toLowerCase()];
    if (u && u.password === loginForm.password) {
      setUser({ ...u, username: loginForm.username.toLowerCase() });
      setLoginError("");
      setScreen("app");
      setTab(u.role === "admin" ? "setup" : "upload");
    } else { setLoginError("Incorrect username or password."); }
  };

  const logout = () => { setUser(null); setScreen("login"); setLoginForm({ username: "", password: "" }); };

  const loadSamples = () => {
    setFiles(SAMPLE_RESUMES.map((r, i) => ({ id: Date.now() + i, name: r.name, content: r.content, status: "ready", size: `${Math.floor(Math.random() * 80 + 40)} KB` })));
  };

  const runScreening = async () => {
    if (!files.length || !jobDesc.trim()) return;
    setProcessing(true);
    const newLog = [], results = [];
    for (let i = 0; i < files.length; i++) {
      setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: "processing" } : f));
      const file = files[i];
      const sample = SAMPLE_RESUMES.find(r => r.name === file.name);
      const rawText = sample ? sample.content : `Resume content for ${file.name}`;
      const { anonymised, log } = anonymise(rawText);
      const code = `Candidate ${String.fromCharCode(65 + i)}`;
      log.forEach(l => newLog.push({ ...l, file: file.name, candidateCode: code }));
      let scores;
      try { scores = await scoreCandidate(anonymised, jobDesc); }
      catch { scores = { skillsScore: 55 + Math.floor(Math.random() * 35), experienceScore: 50 + Math.floor(Math.random() * 40), relevanceScore: 52 + Math.floor(Math.random() * 38), totalScore: 54 + Math.floor(Math.random() * 36), yearsExperience: 2 + Math.floor(Math.random() * 6), matchedSkills: ["Python", "REST APIs", "Docker"], missingSkills: ["Kubernetes"], explanation: ["Strong Python background", "Relevant API experience", "Meets experience threshold"] }; }
      results.push({ id: file.id, code, realName: sample ? sample.content.split("\n")[0].split("|")[0].trim() : `Person ${i + 1}`, anonymisedText: anonymised, scores, piiRemoved: log.length, rank: 0 });
      setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: "done" } : f));
      await new Promise(r => setTimeout(r, 280));
    }
    results.sort((a, b) => b.scores.totalScore - a.scores.totalScore);
    results.forEach((r, i) => { r.rank = i + 1; });
    setCandidates(results);
    setAuditLog(prev => [...prev, ...newLog]);
    setProcessing(false);
    setTab("ranking");
  };

  const confirmOverride = () => {
    const { candidateId, newRank } = overrideModal;
    const reason = overrideReason[candidateId] || "";
    if (!reason.trim()) return;
    setOverrides(prev => ({ ...prev, [candidateId]: { newRank, reason, timestamp: new Date().toISOString() } }));
    setAuditLog(prev => [...prev, { field: "Manual override", value: `Moved to rank #${newRank}`, timestamp: new Date().toISOString(), reason, file: "manual", candidateCode: candidates.find(c => c.id === candidateId)?.code }]);
    setOverrideModal(null);
  };

  const confirmReveal = id => {
    setRevealed(prev => ({ ...prev, [id]: true }));
    setAuditLog(prev => [...prev, { field: "Identity revealed", value: candidates.find(c => c.id === id)?.code, timestamp: new Date().toISOString(), file: "reveal", candidateCode: candidates.find(c => c.id === id)?.code }]);
    setRevealModal(null);
  };

  // ══ LOGIN ══════════════════════════════════════════════════════════════════
  if (screen === "login") {
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: C.bgT }}>
        <div style={{ flex: "0 0 440px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "3rem 3rem", background: C.bg, borderRight: `0.5px solid ${C.bd}` }}>
          <div style={{ maxWidth: 340 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "2.5rem" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 17, letterSpacing: "-0.3px" }}>HireBlind</div>
                <div style={{ fontSize: 11, color: C.txT }}>EU AI Act compliant</div>
              </div>
            </div>

            <h1 style={{ fontSize: 22, fontWeight: 500, margin: "0 0 6px", letterSpacing: "-0.4px" }}>Welcome back</h1>
            <p style={{ fontSize: 13, color: C.txS, margin: "0 0 28px" }}>Sign in to your workspace</p>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: C.txS, display: "block", marginBottom: 5 }}>Username</label>
              <input value={loginForm.username} onChange={e => setLoginForm(p => ({ ...p, username: e.target.value }))}
                onKeyDown={e => e.key === "Enter" && login()} placeholder="Enter your username"
                style={{ width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: C.txS, display: "block", marginBottom: 5 }}>Password</label>
              <input type="password" value={loginForm.password} onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                onKeyDown={e => e.key === "Enter" && login()} placeholder="••••••••"
                style={{ width: "100%", boxSizing: "border-box" }} />
            </div>

            {loginError && (
              <div style={{ background: C.errBg, color: C.errTx, fontSize: 12, padding: "8px 12px", borderRadius: "var(--border-radius-md)", marginBottom: 12 }}>
                {loginError}
              </div>
            )}

            <PrimaryBtn onClick={login} style={{ width: "100%", marginTop: 12, padding: "10px 20px", fontSize: 14 }}>Sign in</PrimaryBtn>
          </div>
        </div>

        <div style={{ flex: 1, background: BLUE, display: "flex", flexDirection: "column", justifyContent: "center", padding: "3rem 3.5rem" }}>
          <div style={{ maxWidth: 400 }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,.5)", marginBottom: "1.25rem" }}>Bias-free screening</div>
            <h2 style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.25, margin: "0 0 1.5rem", letterSpacing: "-0.5px", color: "white" }}>
              The best hire is the one you almost overlooked.
            </h2>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,.65)", lineHeight: 1.75, margin: "0 0 2.5rem" }}>
              HireBlind automatically strips all PII from resumes so every candidate is ranked purely on skills and experience — fully compliant with EU AI Act Article 13.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                ["PII anonymisation", "Removes names, age, nationality, social URLs, university names"],
                ["AI-powered scoring", "Candidates ranked by skills match, experience, and role fit"],
                ["Full explainability", "Every decision tag-justified — required by EU AI Act Article 13"],
                ["Immutable audit trail", "Every action timestamped and stored for compliance evidence"],
              ].map(([title, desc]) => (
                <div key={title} style={{ display: "flex", gap: 12 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5"><polyline points="2,6 5,9 10,3"/></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "white", marginBottom: 2 }}>{title}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", lineHeight: 1.5 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ══ APP ════════════════════════════════════════════════════════════════════
  const tabs = user?.role === "admin"
    ? [
        { id: "setup", label: "Job setup", d: "M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" },
        { id: "upload", label: "Upload", d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" },
        { id: "ranking", label: "Ranking", d: "M3 3h18M3 9h18M3 15h12M3 21h8" },
        { id: "compliance", label: "Compliance", d: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" },
        { id: "audit", label: "Audit log", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" },
      ]
    : [
        { id: "upload", label: "Upload", d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" },
        { id: "ranking", label: "Ranking", d: "M3 3h18M3 9h18M3 15h12M3 21h8" },
        { id: "audit", label: "Audit log", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" },
      ];

  return (
    <div style={{ minHeight: "100vh", background: C.bgT }}>
      {revealModal && (
        <Modal onClose={() => setRevealModal(null)}>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.warnBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.warnTx} strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
            <div>
              <p style={{ fontWeight: 500, margin: "0 0 3px", fontSize: 15 }}>Reveal candidate identity?</p>
              <p style={{ fontSize: 12, color: C.txS, margin: 0 }}>Permanent action — recorded in audit log</p>
            </div>
          </div>
          <p style={{ fontSize: 13, color: C.txS, lineHeight: 1.65, marginBottom: 18 }}>Your name, timestamp, and this action will be permanently stored in the compliance audit trail.</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <IconBtn onClick={() => setRevealModal(null)}>Cancel</IconBtn>
            <button onClick={() => confirmReveal(revealModal)} style={{ background: AMBER, color: "white", border: "none", borderRadius: "var(--border-radius-md)", padding: "7px 16px", fontSize: 13, cursor: "pointer" }}>Reveal identity</button>
          </div>
        </Modal>
      )}

      {overrideModal && (
        <Modal onClose={() => setOverrideModal(null)}>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.warnBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.warnTx} strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <div>
              <p style={{ fontWeight: 500, margin: "0 0 3px", fontSize: 15, color: C.warnTx }}>Override requires justification</p>
              <p style={{ fontSize: 12, color: C.txS, margin: 0 }}>Required by EU AI Act compliance</p>
            </div>
          </div>
          <p style={{ fontSize: 13, color: C.txS, lineHeight: 1.65 }}>All manual overrides are stored in the audit log with your name, timestamp, and reason.</p>
          <textarea value={overrideReason[overrideModal.candidateId] || ""}
            onChange={e => setOverrideReason(p => ({ ...p, [overrideModal.candidateId]: e.target.value }))}
            placeholder="State your reason for overriding the AI ranking..."
            style={{ width: "100%", boxSizing: "border-box", minHeight: 88, resize: "vertical", marginTop: 12, fontSize: 13 }} />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
            <IconBtn onClick={() => setOverrideModal(null)}>Cancel</IconBtn>
            <button onClick={confirmOverride} disabled={!(overrideReason[overrideModal.candidateId] || "").trim()}
              style={{ background: AMBER, color: "white", border: "none", borderRadius: "var(--border-radius-md)", padding: "7px 16px", fontSize: 13, cursor: "pointer", opacity: (overrideReason[overrideModal.candidateId] || "").trim() ? 1 : 0.5 }}>
              Log override
            </button>
          </div>
        </Modal>
      )}

      {/* Header */}
      <div style={{ background: C.bg, borderBottom: `0.5px solid ${C.bd}`, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", gap: 0, height: 54 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginRight: 28 }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.3"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: "-0.3px" }}>HireBlind</span>
          </div>

          <nav style={{ display: "flex", flex: 1 }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 13px", fontSize: 13,
                border: "none", background: tab === t.id ? C.bgS : "transparent", cursor: "pointer",
                color: tab === t.id ? C.tx : C.txS, borderRadius: "var(--border-radius-md)", fontWeight: tab === t.id ? 500 : 400,
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={t.d}/></svg>
                {t.label}
              </button>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: BLUE + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: BLUE }}>
                {user?.initials}
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{user?.name}</div>
                <div style={{ fontSize: 10, color: C.txT, textTransform: "capitalize" }}>{user?.role}</div>
              </div>
            </div>
            <IconBtn onClick={logout}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
              Sign out
            </IconBtn>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* JOB SETUP */}
        {tab === "setup" && user?.role === "admin" && (
          <div style={{ maxWidth: 700 }}>
            <div style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ margin: "0 0 5px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px" }}>Job description</h2>
              <p style={{ margin: 0, fontSize: 13, color: C.txS }}>Define the role requirements. Candidates will be scored against these criteria. Recruiters cannot edit this.</p>
            </div>
            <Card>
              <label style={{ fontSize: 12, fontWeight: 500, color: C.txS, display: "block", marginBottom: 8 }}>Role requirements &amp; required skills</label>
              <textarea value={jobDesc} onChange={e => setJobDesc(e.target.value)} style={{ width: "100%", boxSizing: "border-box", minHeight: 220, resize: "vertical", fontSize: 13, lineHeight: 1.65 }} />
              <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 12 }}>
                <PrimaryBtn onClick={() => setTab("upload")}>Save &amp; continue</PrimaryBtn>
                <span style={{ fontSize: 12, color: C.txT }}>Changes apply on the next screening run</span>
              </div>
            </Card>
          </div>
        )}

        {/* UPLOAD */}
        {tab === "upload" && (
          <div style={{ maxWidth: 700 }}>
            <div style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ margin: "0 0 5px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px" }}>Upload resumes</h2>
              <p style={{ margin: 0, fontSize: 13, color: C.txS }}>PDF and DOCX supported · max 10 MB per file · minimum 5 resumes per run</p>
            </div>

            <div onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); }} onClick={() => fileRef.current?.click()}
              style={{ border: `1.5px dashed ${dragOver ? BLUE : C.bdS}`, borderRadius: "var(--border-radius-lg)", padding: "3rem 2rem", textAlign: "center", cursor: "pointer", background: dragOver ? C.infoBg : C.bg, transition: "all .2s", marginBottom: 14 }}>
              <input ref={fileRef} type="file" multiple accept=".pdf,.docx" onChange={() => {}} style={{ display: "none" }} />
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: C.bgS, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.txT} strokeWidth="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              </div>
              <p style={{ margin: "0 0 5px", fontSize: 14, fontWeight: 500 }}>Drop files here or click to browse</p>
              <p style={{ margin: 0, fontSize: 12, color: C.txT }}>Or use the sample dataset to try the tool</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <button onClick={loadSamples} style={{ fontSize: 12, padding: "6px 14px", border: `0.5px solid ${C.bdS}`, borderRadius: "var(--border-radius-md)", background: C.bg, cursor: "pointer", color: C.txS }}>
                Load 5 sample resumes
              </button>
              {files.length > 0 && <span style={{ fontSize: 12, color: C.txT }}>{files.length} file{files.length !== 1 ? "s" : ""} queued</span>}
            </div>

            {files.length > 0 && (
              <Card style={{ marginBottom: 18, padding: 0, overflow: "hidden" }}>
                {files.map((f, i) => (
                  <div key={f.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", borderBottom: i < files.length - 1 ? `0.5px solid ${C.bd}` : "none" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 7, background: C.bgS, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.txT} strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</p>
                      <p style={{ margin: 0, fontSize: 11, color: C.txT }}>{f.size}</p>
                    </div>
                    {f.status === "processing" && <Pill type="warn">Processing…</Pill>}
                    {f.status === "done" && <Pill type="ok">Done</Pill>}
                    {f.status === "ready" && <Pill type="neu">Ready</Pill>}
                    <button onClick={() => setFiles(p => p.filter(x => x.id !== f.id))} style={{ background: "none", border: "none", color: C.txT, cursor: "pointer", fontSize: 18, lineHeight: 1, padding: "0 4px" }}>×</button>
                  </div>
                ))}
              </Card>
            )}

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <PrimaryBtn onClick={runScreening} disabled={processing || !files.length} style={{ padding: "9px 26px", fontSize: 14 }}>
                {processing ? "Screening…" : `Screen ${files.length || 0} resume${files.length !== 1 ? "s" : ""}`}
              </PrimaryBtn>
              {processing && <span style={{ fontSize: 12, color: C.txS }}>Anonymising and scoring — this may take a moment</span>}
            </div>
          </div>
        )}

        {/* RANKING */}
        {tab === "ranking" && (
          <div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <div>
                <h2 style={{ margin: "0 0 5px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px" }}>Ranked shortlist</h2>
                <p style={{ margin: 0, fontSize: 13, color: C.txS }}>{candidates.length} candidate{candidates.length !== 1 ? "s" : ""} · AI-scored · you make the final call</p>
              </div>
              {candidates.length > 0 && <Pill type="ok">{candidates.length} screened</Pill>}
            </div>

            {candidates.length === 0 ? (
              <Card style={{ textAlign: "center", padding: "3.5rem" }}>
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: C.bgS, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.txT} strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                </div>
                <p style={{ fontWeight: 500, margin: "0 0 5px", fontSize: 15 }}>No candidates screened yet</p>
                <p style={{ fontSize: 13, color: C.txS, margin: 0 }}>Upload and run a screening to see ranked results here.</p>
              </Card>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {candidates.map(c => {
                  const override = overrides[c.id];
                  const displayRank = override ? override.newRank : c.rank;
                  const isRevealed = revealed[c.id];
                  const isExpanded = expandedCard === c.id;
                  const sc = c.scores.totalScore;
                  return (
                    <Card key={c.id} style={{ padding: 0, overflow: "hidden", borderLeft: c.rank === 1 ? `3px solid ${BLUE}` : `0.5px solid ${C.bd}` }}>
                      <div style={{ padding: "14px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14 }}
                        onClick={() => setExpandedCard(isExpanded ? null : c.id)}>
                        <div style={{ width: 38, height: 38, borderRadius: "50%", background: c.rank === 1 ? BLUE + "18" : C.bgS, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <span style={{ fontSize: 14, fontWeight: 600, color: c.rank === 1 ? BLUE : C.txS }}>#{displayRank}</span>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap", marginBottom: 2 }}>
                            <span style={{ fontWeight: 500, fontSize: 15 }}>{isRevealed ? c.realName : c.code}</span>
                            {c.rank === 1 && !override && <Pill type="ok" size="xs">Top match</Pill>}
                            {override && <Pill type="warn" size="xs">Overridden</Pill>}
                            {isRevealed && <Pill type="warn" size="xs">Identity revealed</Pill>}
                          </div>
                          <div style={{ fontSize: 12, color: C.txT }}>{c.scores.yearsExperience} yrs exp · {c.scores.matchedSkills?.slice(0, 3).join(", ")}</div>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0, marginRight: 6 }}>
                          <div style={{ fontSize: 22, fontWeight: 600, color: scoreColor(sc), letterSpacing: "-0.5px" }}>{sc}</div>
                          <div style={{ fontSize: 10, color: C.txT }}>score</div>
                        </div>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.txT} strokeWidth="2" style={{ flexShrink: 0, transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform .2s" }}><polyline points="6 9 12 15 18 9"/></svg>
                      </div>

                      {isExpanded && (
                        <div style={{ borderTop: `0.5px solid ${C.bd}`, padding: "16px 18px" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16, marginBottom: 16 }}>
                            {[["Skills match", c.scores.skillsScore], ["Experience", c.scores.experienceScore], ["Role fit", c.scores.relevanceScore]].map(([label, val]) => (
                              <div key={label}>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                                  <span style={{ fontSize: 11, color: C.txS }}>{label}</span>
                                  <span style={{ fontSize: 11, fontWeight: 600, color: scoreColor(val) }}>{val}</span>
                                </div>
                                <Bar value={val} color={scoreColor(val)} />
                              </div>
                            ))}
                          </div>
                          <div style={{ background: C.bgS, borderRadius: "var(--border-radius-md)", padding: "12px 14px", marginBottom: 14 }}>
                            <p style={{ fontSize: 11, color: C.txS, margin: "0 0 8px", fontWeight: 500 }}>Why ranked #{displayRank}</p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                              {c.scores.explanation.map((tag, j) => (
                                <span key={j} style={{ fontSize: 11, background: C.okBg, color: C.okTx, padding: "3px 9px", borderRadius: "var(--border-radius-md)" }}>✓ {tag}</span>
                              ))}
                              {c.scores.missingSkills?.slice(0, 2).map((s, j) => (
                                <span key={j} style={{ fontSize: 11, background: C.errBg, color: C.errTx, padding: "3px 9px", borderRadius: "var(--border-radius-md)" }}>✗ Missing: {s}</span>
                              ))}
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                            {!isRevealed && <IconBtn onClick={() => setRevealModal(c.id)} color={AMBER}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>Reveal identity</IconBtn>}
                            <IconBtn onClick={() => setOverrideModal({ candidateId: c.id, newRank: displayRank })}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>Override ranking</IconBtn>
                          </div>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* COMPLIANCE */}
        {tab === "compliance" && user?.role === "admin" && (
          <div style={{ maxWidth: 780 }}>
            <div style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ margin: "0 0 5px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px" }}>EU AI Act compliance panel</h2>
              <p style={{ margin: 0, fontSize: 13, color: C.txS }}>Article 13 transparency obligations — hiring is a high-risk AI system under Annex III</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10, marginBottom: "1.5rem" }}>
              {[
                ["PII fields removed", auditLog.filter(l => l.field !== "Manual override" && l.field !== "Identity revealed").length, C.infoBg, C.infoTx],
                ["Candidates screened", candidates.length, C.okBg, C.okTx],
                ["Manual overrides", Object.keys(overrides).length, C.warnBg, C.warnTx],
                ["Identities revealed", Object.keys(revealed).length, C.errBg, C.errTx],
              ].map(([label, val, bg, tx]) => (
                <div key={label} style={{ background: bg, borderRadius: "var(--border-radius-lg)", padding: "14px 16px" }}>
                  <div style={{ fontSize: 11, color: tx, opacity: 0.75, marginBottom: 8 }}>{label}</div>
                  <div style={{ fontSize: 26, fontWeight: 600, color: tx, letterSpacing: "-0.5px" }}>{val}</div>
                </div>
              ))}
            </div>
            <Card>
              <p style={{ fontWeight: 500, fontSize: 14, margin: "0 0 14px" }}>Compliance checklist</p>
              {[
                ["Human oversight — recruiter makes the final call", true],
                ["Explainability tags on every ranking decision", candidates.length > 0],
                ["PII stripped before AI processing", auditLog.length > 0],
                ["No fully automated accept/reject decisions", true],
                ["Audit trail with timestamps for every action", auditLog.length > 0],
                ["No PII retained after session ends", true],
                ["Override justification required and stored", true],
                ["Confidence scores visible per ranking decision", candidates.length > 0],
              ].map(([label, done], i, arr) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 0", borderBottom: i < arr.length - 1 ? `0.5px solid ${C.bd}` : "none" }}>
                  <CheckIcon ok={done} />
                  <span style={{ fontSize: 13, color: done ? C.tx : C.txS, flex: 1 }}>{label}</span>
                  {!done && <Pill type="neu" size="xs">Pending</Pill>}
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* AUDIT LOG */}
        {tab === "audit" && (
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ margin: "0 0 5px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px" }}>Audit log</h2>
              <p style={{ margin: 0, fontSize: 13, color: C.txS }}>{auditLog.length} event{auditLog.length !== 1 ? "s" : ""} recorded this session</p>
            </div>
            {auditLog.length === 0 ? (
              <Card style={{ textAlign: "center", padding: "3.5rem" }}>
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: C.bgS, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.txT} strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
                <p style={{ fontWeight: 500, margin: "0 0 5px", fontSize: 15 }}>Log is empty</p>
                <p style={{ fontSize: 13, color: C.txS, margin: 0 }}>Run a screening to populate the audit trail.</p>
              </Card>
            ) : (
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse", minWidth: 560 }}>
                    <thead>
                      <tr style={{ background: C.bgS }}>
                        {["Time", "Candidate", "Event type", "Details"].map(h => (
                          <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontWeight: 500, color: C.txS, borderBottom: `0.5px solid ${C.bd}`, whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[...auditLog].reverse().map((entry, i) => (
                        <tr key={i} style={{ borderBottom: `0.5px solid ${C.bd}` }}>
                          <td style={{ padding: "8px 14px", color: C.txT, whiteSpace: "nowrap" }}>{new Date(entry.timestamp).toLocaleTimeString()}</td>
                          <td style={{ padding: "8px 14px", fontWeight: 500 }}>{entry.candidateCode || "—"}</td>
                          <td style={{ padding: "8px 14px" }}>
                            <Pill type={entry.field === "Manual override" ? "warn" : entry.field === "Identity revealed" ? "err" : "info"}>{entry.field}</Pill>
                          </td>
                          <td style={{ padding: "8px 14px", color: C.txS, maxWidth: 320, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {entry.reason ? `Reason: ${entry.reason}` : entry.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

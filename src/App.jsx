import { useState, useCallback } from "react";

// Nárameníky jako JSX – originální SVG data z MO ČR, viewBox zachován
const SHAPE = "#39403f";
const W = "#efedea";
const G = "#ffc200";
const G2 = "#ffcb00";
const W2 = "#f1efed";

// Sdílená cesta těla nárameníku
const BODY = "M-9.677.925,51.494,0V24.085L-9.677,23.16-18,11.467Z";
// Sdílený pěticípý tvar hvězdy (praporčíci/generálové)
const STAR5 = "M5.781,0,4.417,4.2H0L3.573,6.8,2.208,11,5.781,8.4,9.355,11,7.99,6.8l3.573-2.6H7.146Z";
// Sdílený tvar hvězdy (důstojníci)
const STAR4 = "M4.959,0,6.447,4.918,9.918,8.678,4.959,7.521,0,8.678,3.471,4.918Z";
// Sdílený tvar hvězdy (plukovnická skupina)
const STAR6 = "M5.258,0,4.017,3.82H0L3.249,6.181,2.008,10,5.258,7.64,8.507,10,7.266,6.181,10.515,3.82H6.5Z";
// Generálský pás
const GENPAS = "M21167,7928.086h0V7926l59.9-.762,7.105-8.719-7.105-9.668-59.9-.762V7904l61.174.922,8.324,11.693-8.324,10.542-61.172.927Z";

const SVG_COMPONENTS = {
  vojin: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <path d={BODY} transform="translate(51.494 24.085) rotate(180)" fill={SHAPE}/>
    </svg>
  ),
  svobodnik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -134)">
        <path d={BODY} transform="translate(292.494 158.085) rotate(180)" fill={SHAPE}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 145)" fill={W}/>
      </g>
    </svg>
  ),
  desatnik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -187)">
        <path d={BODY} transform="translate(292.494 211.085) rotate(180)" fill={SHAPE}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 202)" fill={W}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 193)" fill={W}/>
      </g>
    </svg>
  ),
  cetar: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -239)">
        <path d={BODY} transform="translate(292.494 263.085) rotate(180)" fill={SHAPE}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 255)" fill={W}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 250)" fill={W}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 244)" fill={W}/>
      </g>
    </svg>
  ),
  rotny: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -292)">
        <path d={BODY} transform="translate(292.494 316.085) rotate(180)" fill={SHAPE}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 310)" fill={W}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 305)" fill={W}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 300)" fill={W}/>
        <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 295)" fill={W}/>
      </g>
    </svg>
  ),
  rotmistr: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -343)">
        <path d={BODY} transform="translate(292.494 367.085) rotate(180)" fill={SHAPE}/>
        <rect width="4" height="14" transform="translate(247 348)" fill={W}/>
      </g>
    </svg>
  ),
  nadrotmistr: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -392)">
        <path d={BODY} transform="translate(292.494 416.085) rotate(180)" fill={SHAPE}/>
        <rect width="4" height="14" transform="translate(247 397)" fill={W}/>
        <rect width="4" height="14" transform="translate(253 397)" fill={W}/>
      </g>
    </svg>
  ),
  praporcik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -441)">
        <path d={BODY} transform="translate(292.494 465.085) rotate(180)" fill={SHAPE}/>
        <rect width="4" height="14" transform="translate(247 446)" fill={W}/>
        <rect width="4" height="14" transform="translate(253 446)" fill={W}/>
        <rect width="4" height="14" transform="translate(259 446)" fill={W}/>
      </g>
    </svg>
  ),
  nadpraporcik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -490)">
        <path d={BODY} transform="translate(292.494 514.085) rotate(180)" fill={SHAPE}/>
        <rect width="4" height="14" transform="translate(247 495)" fill={W}/>
        <rect width="4" height="14" transform="translate(253 495)" fill={W}/>
        <rect width="4" height="14" transform="translate(259 495)" fill={W}/>
        <rect width="4" height="14" transform="translate(265 495)" fill={W}/>
      </g>
    </svg>
  ),
  "stabni-praporcik": () => (
    <svg viewBox="0 0 69.498 24.087" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-240.998 -539)">
        <path d={BODY} transform="translate(292.494 563.085) rotate(180)" fill={SHAPE}/>
        <path d="M21167,7928.086h0V7926l59.9-.762,7.105-8.719-7.105-9.668-59.9-.762V7904l61.174.922,8.324,11.693-8.324,10.542-61.172.927Z" transform="translate(-20926 -7365)" fill={W2}/>
        <path d={STAR5} transform="translate(257.996 545.219) rotate(90)" fill={W}/>
      </g>
    </svg>
  ),
  porucik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -587)">
        <path d={BODY} transform="translate(292.494 611.085) rotate(180)" fill={SHAPE}/>
        <path d={STAR4} transform="translate(256.678 594) rotate(90)" fill={G}/>
        <path d={STAR4} transform="translate(269.678 594) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  nadporucik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -634.136)">
        <path d={BODY} transform="translate(292.494 658.221) rotate(180)" fill={SHAPE}/>
        <path d={STAR4} transform="translate(256.678 641.136) rotate(90)" fill={G}/>
        <path d={STAR4} transform="translate(269.678 641.136) rotate(90)" fill={G}/>
        <path d={STAR4} transform="translate(281.678 641.136) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  kapitan: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -681.272)">
        <path d={BODY} transform="translate(292.494 705.357) rotate(180)" fill={SHAPE}/>
        <path d={STAR4} transform="translate(256.678 688.272) rotate(90)" fill={G}/>
        <path d={STAR4} transform="translate(269.678 688.272) rotate(90)" fill={G}/>
        <path d={STAR4} transform="translate(281.678 688.272) rotate(90)" fill={G}/>
        <path d={STAR4} transform="translate(294.678 688.272) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  major: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -728)">
        <path d={BODY} transform="translate(292.494 752.085) rotate(180)" fill={SHAPE}/>
        <rect width="2" height="14" transform="translate(247 733)" fill={G}/>
        <path d={STAR6} transform="translate(264.996 735) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  podplukovnik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -775.325)">
        <path d={BODY} transform="translate(292.494 799.41) rotate(180)" fill={SHAPE}/>
        <rect width="2" height="14" transform="translate(247 780.325)" fill={G}/>
        <path d={STAR6} transform="translate(264.996 782.325) rotate(90)" fill={G}/>
        <path d={STAR6} transform="translate(276.992 782.325) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  plukovnik: () => (
    <svg viewBox="0 0 69.494 24.085" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-241 -822.65)">
        <path d={BODY} transform="translate(292.494 846.735) rotate(180)" fill={SHAPE}/>
        <rect width="2" height="14" transform="translate(247 827.65)" fill={G}/>
        <path d={STAR6} transform="translate(264.996 829.65) rotate(90)" fill={G}/>
        <path d={STAR6} transform="translate(276.992 829.65) rotate(90)" fill={G}/>
        <path d={STAR6} transform="translate(288.988 829.65) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  "brigadni-general": () => (
    <svg viewBox="0 0 69.498 24.087" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-240.998 -869.975)">
        <path d={BODY} transform="translate(292.494 894.061) rotate(180)" fill={SHAPE}/>
        <path d={GENPAS} transform="translate(-20926 -7034.024)" fill={G2}/>
        <path d={STAR5} transform="translate(257.996 876.194) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  generalmajor: () => (
    <svg viewBox="0 0 69.498 24.086" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-240.998 -917.567)">
        <path d={BODY} transform="translate(292.494 941.652) rotate(180)" fill={SHAPE}/>
        <path d={GENPAS} transform="translate(-20926 -6986.434)" fill={G}/>
        <path d={STAR5} transform="translate(257.996 923.785) rotate(90)" fill={G}/>
        <path d={STAR5} transform="translate(270.992 923.785) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  generalporucik: () => (
    <svg viewBox="0 0 69.498 24.087" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-240.998 -965.157)">
        <path d={BODY} transform="translate(292.494 989.243) rotate(180)" fill={SHAPE}/>
        <path d={GENPAS} transform="translate(-20926 -6938.842)" fill={G}/>
        <path d={STAR5} transform="translate(257.996 971.376) rotate(90)" fill={G}/>
        <path d={STAR5} transform="translate(270.992 971.376) rotate(90)" fill={G}/>
        <path d={STAR5} transform="translate(283.988 971.376) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
  "armadni-general": () => (
    <svg viewBox="0 0 69.498 24.086" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-240.998 -1012.748)">
        <path d={BODY} transform="translate(292.494 1036.833) rotate(180)" fill={SHAPE}/>
        <path d={GENPAS} transform="translate(-20926 -6891.252)" fill={G}/>
        <path d={STAR5} transform="translate(257.996 1018.967) rotate(90)" fill={G}/>
        <path d={STAR5} transform="translate(270.992 1018.967) rotate(90)" fill={G}/>
        <path d={STAR5} transform="translate(283.988 1018.967) rotate(90)" fill={G}/>
        <path d={STAR5} transform="translate(296.984 1018.967) rotate(90)" fill={G}/>
      </g>
    </svg>
  ),
};

function RankSVG({ svgId, scale = 5 }) {
  const Comp = SVG_COMPONENTS[svgId];
  if (!Comp) return <span style={{color:"red",fontSize:11}}>?{svgId}</span>;
  return (
    <div style={{ width: 69.494 * scale, height: 24.085 * scale, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <svg
        width={69.494 * scale}
        height={24.085 * scale}
        viewBox={svgId === "stabni-praporcik" || svgId === "brigadni-general" || svgId === "generalmajor" || svgId === "generalporucik" || svgId === "armadni-general" ? "0 0 69.498 24.087" : "0 0 69.494 24.085"}
        xmlns="http://www.w3.org/2000/svg"
        style={{overflow:"visible"}}
      >
        <Comp />
      </svg>
    </div>
  );
}

const ALL_RANKS = [
  { id:"vojin",            name:"Vojín",            group:"Mužstvo" },
  { id:"svobodnik",        name:"Svobodník",        group:"Mužstvo" },
  { id:"desatnik",         name:"Desátník",         group:"Poddůstojníci" },
  { id:"cetar",            name:"Četař",            group:"Poddůstojníci" },
  { id:"rotny",            name:"Rotný",            group:"Poddůstojníci" },
  { id:"rotmistr",         name:"Rotmistr",         group:"Praporčíci" },
  { id:"nadrotmistr",      name:"Nadrotmistr",      group:"Praporčíci" },
  { id:"praporcik",        name:"Praporčík",        group:"Praporčíci" },
  { id:"nadpraporcik",     name:"Nadpraporčík",     group:"Praporčíci" },
  { id:"stabni-praporcik", name:"Štábní praporčík", group:"Praporčíci" },
  { id:"porucik",          name:"Poručík",          group:"Nižší důstojníci" },
  { id:"nadporucik",       name:"Nadporučík",       group:"Nižší důstojníci" },
  { id:"kapitan",          name:"Kapitán",          group:"Nižší důstojníci" },
  { id:"major",            name:"Major",            group:"Vyšší důstojníci" },
  { id:"podplukovnik",     name:"Podplukovník",     group:"Vyšší důstojníci" },
  { id:"plukovnik",        name:"Plukovník",        group:"Vyšší důstojníci" },
  { id:"brigadni-general", name:"Brigádní generál", group:"Generálové" },
  { id:"generalmajor",     name:"Generálmajor",     group:"Generálové" },
  { id:"generalporucik",   name:"Generálporučík",   group:"Generálové" },
  { id:"armadni-general",  name:"Armádní generál",  group:"Generálové" },
];

const FUNNY = [
  "Neva, příště to vyjde! →",
  "Dnes se z toho nestřílí (ostrýma) →",
  "Zaznamenaná ztráta, pokračujeme →",
  "Rozumím, poučena, pohyb! →",
  "Velitel to neviděl. Dál! →",
  "Bude lépe. Pravděpodobně. →",
];

const normalize = s => s.trim().toLowerCase()
  .replace(/á/g,"a").replace(/č/g,"c").replace(/ď/g,"d")
  .replace(/[éě]/g,"e").replace(/í/g,"i").replace(/ň/g,"n")
  .replace(/ó/g,"o").replace(/ř/g,"r").replace(/š/g,"s")
  .replace(/ť/g,"t").replace(/[úů]/g,"u").replace(/ý/g,"y").replace(/ž/g,"z");

const isCorrect = (ans, rank) => normalize(ans) === normalize(rank.name);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function App() {
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState("question");
  const [wrongRank, setWrongRank] = useState(null);
  const [wrongInput, setWrongInput] = useState("");
  const [pendingRetry, setPendingRetry] = useState([]);
  const [score, setScore] = useState({ correct: 0, wrong: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [started, setStarted] = useState(false);
  const [funnyText, setFunnyText] = useState(FUNNY[0]);

  const advance = useCallback((q, pending, ans) => {
    let nq = [...q], np = [...pending];
    if (np.length > 0 && ans > 0 && ans % 3 === 0) {
      const retry = np.shift();
      nq = [{ rank: retry, type: "retry" }, ...nq];
    }
    if (nq.length === 0 && np.length === 0) { setPhase("done"); return; }
    if (nq.length === 0) { nq = np.map(r => ({ rank: r, type: "retry" })); np = []; }
    const next = nq[0];
    setQueue(nq.slice(1));
    setPendingRetry(np);
    setCurrent(next);
    setInput("");
    setPhase("question");
  }, []);

  const startQuiz = () => {
    const q = shuffle(ALL_RANKS).map(r => ({ rank: r, type: "normal" }));
    setQueue(q.slice(1));
    setCurrent(q[0]);
    setPhase("question");
    setInput("");
    setPendingRetry([]);
    setScore({ correct: 0, wrong: 0, total: 0 });
    setStreak(0);
    setAnswered(0);
    setStarted(true);
  };

  const submitAnswer = () => {
    if (!input.trim() || phase !== "question") return;
    const correct = isCorrect(input, current.rank);
    const newAns = answered + 1;
    setAnswered(newAns);
    if (correct) {
      setScore(s => ({ ...s, correct: s.correct + 1, total: s.total + 1 }));
      setStreak(s => s + 1);
      const np = [...pendingRetry];
      if (current.type === "normal") np.push({ ...current.rank, _confirm: true });
      advance(queue, np, newAns);
    } else {
      setScore(s => ({ ...s, wrong: s.wrong + 1, total: s.total + 1 }));
      setStreak(0);
      setWrongRank(current.rank);
      setWrongInput(input);
      setFunnyText(FUNNY[Math.floor(Math.random() * FUNNY.length)]);
      setPhase("wrong_reveal");
    }
  };

  const continueAfterWrong = () => {
    const np = [...pendingRetry, wrongRank];
    setWrongRank(null);
    advance(queue, np, answered);
  };

  const displayRank = phase === "wrong_reveal" ? wrongRank : current?.rank;
  const pct = Math.min(100, answered / ALL_RANKS.length * 100);

  if (!started) return (
    <div style={S.root}>
      <div style={S.card}>
        <div style={S.title}>🎖 Vojenské hodnosti AČR</div>
        <p style={S.sub}>Trénink rozpoznávání nárameníků.</p>
        <div style={S.rulesBox}>
          <p style={S.ruleHead}>Jak to funguje</p>
          <ul style={S.ruleList}>
            <li>Uvidíš nárameník → napiš hodnost</li>
            <li>Správně → hodnost se za ~3 otázky zopakuje pro potvrzení</li>
            <li>Špatně → uvidíš správný název a stále i nárameník, hodnost se vrátí za 3 otázky</li>
            <li>Diakritika není povinná</li>
          </ul>
        </div>
        <button style={S.btn} onClick={startQuiz}>Začít trénink</button>
      </div>
    </div>
  );

  if (phase === "done") {
    const p = score.total > 0 ? Math.round(score.correct / score.total * 100) : 0;
    return (
      <div style={S.root}>
        <div style={S.card}>
          <div style={S.title}>Hotovo! 🎯</div>
          <div style={S.scoreGrid}>
            <div style={S.scoreItem}><span style={S.scoreNum}>{score.correct}</span><span style={S.scoreLbl}>správně</span></div>
            <div style={S.scoreItem}><span style={S.scoreNum}>{score.wrong}</span><span style={S.scoreLbl}>chyb</span></div>
            <div style={S.scoreItem}><span style={{...S.scoreNum, color: p>=80?"#88c870":"#e07050"}}>{p}%</span><span style={S.scoreLbl}>úspěšnost</span></div>
          </div>
          <button style={S.btn} onClick={startQuiz}>Znovu</button>
        </div>
      </div>
    );
  }

  return (
    <div style={S.root}>
      <div style={S.header}>
        <span style={S.progLbl}>{answered}/{ALL_RANKS.length}</span>
        <div style={S.progBar}><div style={{...S.progFill, width:`${pct}%`}}/></div>
        <span style={S.progScore}>✓{score.correct} ✗{score.wrong}</span>
      </div>

      <div style={S.card}>
        {phase === "question" && current?.type === "retry" && <div style={S.badgeRetry}>🔁 Opakování</div>}
        {phase === "question" && current?.rank?._confirm && <div style={S.badgeConfirm}>✅ Potvrzení</div>}

        <div style={S.epaulette}>
          {displayRank && <RankSVG svgId={displayRank.id} scale={5} />}
        </div>

        {displayRank && <div style={S.group}>{displayRank.group}</div>}

        {phase === "question" && <>
          <input
            autoFocus
            key={current?.rank?.id}
            style={S.input}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") submitAnswer(); }}
            placeholder="Napiš hodnost..."
          />
          <button style={S.btn} onClick={submitAnswer}>Odpovědět</button>
          {streak >= 3 && <div style={S.streak}>🔥 Série: {streak} v řadě</div>}
        </>}

        {phase === "wrong_reveal" && wrongRank && (
          <div style={S.wrongBox}>
            <div style={S.wrongRow}>
              <span style={S.wrongLbl}>Tvoje odpověď:</span>
              <span style={S.wrongVal}>{wrongInput}</span>
            </div>
            <div style={S.correctRow}>
              <span style={S.correctLbl}>Správně:</span>
              <span style={S.correctVal}>{wrongRank.name}</span>
            </div>
            <p style={S.retryNote}>Hodnost se vrátí za 3 otázky.</p>
            <button style={S.funnyBtn} onClick={continueAfterWrong}>{funnyText}</button>
          </div>
        )}
      </div>
    </div>
  );
}

const S = {
  root: { minHeight:"100vh", background:"linear-gradient(160deg,#141a0d,#1e2814,#141a0d)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"Georgia,'Times New Roman',serif", padding:"20px", color:"#e0d8c0" },
  header: { display:"flex", alignItems:"center", gap:"10px", width:"100%", maxWidth:"440px", marginBottom:"12px" },
  progLbl: { fontSize:"12px", color:"#7a8a6a", minWidth:"48px" },
  progBar: { flex:1, height:"5px", background:"#2a3a1a", borderRadius:"3px", overflow:"hidden" },
  progFill: { height:"100%", background:"linear-gradient(90deg,#4a7a28,#c8a840)", transition:"width 0.5s ease", borderRadius:"3px" },
  progScore: { fontSize:"12px", color:"#7a8a6a", minWidth:"64px", textAlign:"right" },
  card: { background:"linear-gradient(170deg,#252f18,#1a2210)", border:"1px solid #3a4a28", borderRadius:"18px", padding:"36px 28px 32px", width:"100%", maxWidth:"440px", boxShadow:"0 24px 64px rgba(0,0,0,0.6)", display:"flex", flexDirection:"column", alignItems:"center", gap:"14px" },
  title: { fontSize:"24px", fontWeight:"bold", color:"#c8a840", textAlign:"center", letterSpacing:"0.03em" },
  sub: { color:"#8a9070", textAlign:"center", margin:0, fontSize:"14px" },
  rulesBox: { background:"#161e0e", border:"1px solid #2e3d1e", borderRadius:"10px", padding:"14px 18px", width:"100%", boxSizing:"border-box" },
  ruleHead: { margin:"0 0 6px", color:"#c8a840", fontWeight:"bold", fontSize:"13px" },
  ruleList: { margin:0, paddingLeft:"16px", color:"#9a9880", fontSize:"13px", lineHeight:"1.9", textAlign:"left" },
  btn: { background:"linear-gradient(135deg,#3a5a18,#5a7a28)", color:"#e0d8c0", border:"none", borderRadius:"9px", padding:"12px 0", fontSize:"14px", cursor:"pointer", fontFamily:"Georgia,serif", width:"100%", letterSpacing:"0.04em" },
  epaulette: { display:"flex", justifyContent:"center", alignItems:"center", padding:"24px 0 8px", background:"rgba(0,0,0,0.2)", borderRadius:"12px", width:"100%", minHeight:"140px" },
  group: { fontSize:"11px", color:"#6a7a58", letterSpacing:"0.12em", textTransform:"uppercase" },
  input: { width:"100%", background:"#161e0e", border:"2px solid #3a4a28", borderRadius:"10px", padding:"11px 15px", fontSize:"16px", color:"#e0d8c0", outline:"none", fontFamily:"Georgia,serif", boxSizing:"border-box" },
  streak: { fontSize:"13px", color:"#c8a840", textAlign:"center" },
  wrongBox: { width:"100%", display:"flex", flexDirection:"column", gap:"10px" },
  wrongRow: { display:"flex", alignItems:"center", gap:"10px", padding:"8px 14px", background:"rgba(180,60,30,0.12)", borderRadius:"8px", border:"1px solid rgba(180,60,30,0.25)" },
  wrongLbl: { fontSize:"12px", color:"#9a7060", minWidth:"110px" },
  wrongVal: { fontSize:"15px", color:"#c08070", textDecoration:"line-through" },
  correctRow: { display:"flex", alignItems:"center", gap:"10px", padding:"10px 14px", background:"rgba(60,140,60,0.12)", borderRadius:"8px", border:"1px solid rgba(60,140,60,0.3)" },
  correctLbl: { fontSize:"12px", color:"#6a9060", minWidth:"110px" },
  correctVal: { fontSize:"22px", color:"#88c870", fontWeight:"bold" },
  retryNote: { margin:"2px 0 0", fontSize:"12px", color:"#5a6a48", textAlign:"center" },
  funnyBtn: { background:"linear-gradient(135deg,#3a5a18,#5a7a28)", color:"#e0d8c0", border:"none", borderRadius:"9px", padding:"12px 0", fontSize:"14px", cursor:"pointer", fontFamily:"Georgia,serif", width:"100%", marginTop:"4px" },
  badgeRetry: { background:"#1a2840", border:"1px solid #2a4060", color:"#6a9ab8", borderRadius:"6px", padding:"3px 10px", fontSize:"11px", alignSelf:"flex-start" },
  badgeConfirm: { background:"#162418", border:"1px solid #2a4828", color:"#6ab878", borderRadius:"6px", padding:"3px 10px", fontSize:"11px", alignSelf:"flex-start" },
  scoreGrid: { display:"flex", gap:"28px", justifyContent:"center", padding:"16px 0" },
  scoreItem: { display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" },
  scoreNum: { fontSize:"34px", fontWeight:"bold", color:"#c8a840" },
  scoreLbl: { fontSize:"12px", color:"#6a7a58" },
};


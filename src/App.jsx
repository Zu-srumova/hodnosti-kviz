import { useState, useCallback } from "react";

const BG = "#39403f";
const W = "#efedea";
const G = "#ffc200";
const G2 = "#ffcb00";
const W2 = "#f1efed";
const BODY = "M-9.677.925,51.494,0V24.085L-9.677,23.16-18,11.467Z";
const S5 = "M5.781,0,4.417,4.2H0L3.573,6.8,2.208,11,5.781,8.4,9.355,11,7.99,6.8l3.573-2.6H7.146Z";
const S4 = "M4.959,0,6.447,4.918,9.918,8.678,4.959,7.521,0,8.678,3.471,4.918Z";
const S6 = "M5.258,0,4.017,3.82H0L3.249,6.181,2.008,10,5.258,7.64,8.507,10,7.266,6.181,10.515,3.82H6.5Z";
const GP = "M21167,7928.086h0V7926l59.9-.762,7.105-8.719-7.105-9.668-59.9-.762V7904l61.174.922,8.324,11.693-8.324,10.542-61.172.927Z";

const RANKS_SVG = {
  vojin: { vb:"0 0 69.494 24.085", el: <>
    <path d={BODY} transform="translate(51.494 24.085) rotate(180)" fill={BG}/>
  </>},
  svobodnik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -134)">
    <path d={BODY} transform="translate(292.494 158.085) rotate(180)" fill={BG}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 145)" fill={W}/>
  </g>},
  desatnik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -187)">
    <path d={BODY} transform="translate(292.494 211.085) rotate(180)" fill={BG}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 202)" fill={W}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 193)" fill={W}/>
  </g>},
  cetar: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -239)">
    <path d={BODY} transform="translate(292.494 263.085) rotate(180)" fill={BG}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 255)" fill={W}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 250)" fill={W}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 244)" fill={W}/>
  </g>},
  rotny: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -292)">
    <path d={BODY} transform="translate(292.494 316.085) rotate(180)" fill={BG}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 310)" fill={W}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 305)" fill={W}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 300)" fill={W}/>
    <circle cx="1.5" cy="1.5" r="1.5" transform="translate(252 295)" fill={W}/>
  </g>},
  rotmistr: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -343)">
    <path d={BODY} transform="translate(292.494 367.085) rotate(180)" fill={BG}/>
    <rect width="4" height="14" transform="translate(247 348)" fill={W}/>
  </g>},
  nadrotmistr: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -392)">
    <path d={BODY} transform="translate(292.494 416.085) rotate(180)" fill={BG}/>
    <rect width="4" height="14" transform="translate(247 397)" fill={W}/>
    <rect width="4" height="14" transform="translate(253 397)" fill={W}/>
  </g>},
  praporcik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -441)">
    <path d={BODY} transform="translate(292.494 465.085) rotate(180)" fill={BG}/>
    <rect width="4" height="14" transform="translate(247 446)" fill={W}/>
    <rect width="4" height="14" transform="translate(253 446)" fill={W}/>
    <rect width="4" height="14" transform="translate(259 446)" fill={W}/>
  </g>},
  nadpraporcik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -490)">
    <path d={BODY} transform="translate(292.494 514.085) rotate(180)" fill={BG}/>
    <rect width="4" height="14" transform="translate(247 495)" fill={W}/>
    <rect width="4" height="14" transform="translate(253 495)" fill={W}/>
    <rect width="4" height="14" transform="translate(259 495)" fill={W}/>
    <rect width="4" height="14" transform="translate(265 495)" fill={W}/>
  </g>},
  "stabni-praporcik": { vb:"0 0 69.498 24.087", el: <g transform="translate(-240.998 -539)">
    <path d={BODY} transform="translate(292.494 563.085) rotate(180)" fill={BG}/>
    <path d={GP} transform="translate(-20926 -7365)" fill={W2}/>
    <path d={S5} transform="translate(257.996 545.219) rotate(90)" fill={W}/>
  </g>},
  porucik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -587)">
    <path d={BODY} transform="translate(292.494 611.085) rotate(180)" fill={BG}/>
    <path d={S4} transform="translate(256.678 594) rotate(90)" fill={G}/>
    <path d={S4} transform="translate(269.678 594) rotate(90)" fill={G}/>
  </g>},
  nadporucik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -634.136)">
    <path d={BODY} transform="translate(292.494 658.221) rotate(180)" fill={BG}/>
    <path d={S4} transform="translate(256.678 641.136) rotate(90)" fill={G}/>
    <path d={S4} transform="translate(269.678 641.136) rotate(90)" fill={G}/>
    <path d={S4} transform="translate(281.678 641.136) rotate(90)" fill={G}/>
  </g>},
  kapitan: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -681.272)">
    <path d={BODY} transform="translate(292.494 705.357) rotate(180)" fill={BG}/>
    <path d={S4} transform="translate(256.678 688.272) rotate(90)" fill={G}/>
    <path d={S4} transform="translate(269.678 688.272) rotate(90)" fill={G}/>
    <path d={S4} transform="translate(281.678 688.272) rotate(90)" fill={G}/>
    <path d={S4} transform="translate(294.678 688.272) rotate(90)" fill={G}/>
  </g>},
  major: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -728)">
    <path d={BODY} transform="translate(292.494 752.085) rotate(180)" fill={BG}/>
    <rect width="2" height="14" transform="translate(247 733)" fill={G}/>
    <path d={S6} transform="translate(264.996 735) rotate(90)" fill={G}/>
  </g>},
  podplukovnik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -775.325)">
    <path d={BODY} transform="translate(292.494 799.41) rotate(180)" fill={BG}/>
    <rect width="2" height="14" transform="translate(247 780.325)" fill={G}/>
    <path d={S6} transform="translate(264.996 782.325) rotate(90)" fill={G}/>
    <path d={S6} transform="translate(276.992 782.325) rotate(90)" fill={G}/>
  </g>},
  plukovnik: { vb:"0 0 69.494 24.085", el: <g transform="translate(-241 -822.65)">
    <path d={BODY} transform="translate(292.494 846.735) rotate(180)" fill={BG}/>
    <rect width="2" height="14" transform="translate(247 827.65)" fill={G}/>
    <path d={S6} transform="translate(264.996 829.65) rotate(90)" fill={G}/>
    <path d={S6} transform="translate(276.992 829.65) rotate(90)" fill={G}/>
    <path d={S6} transform="translate(288.988 829.65) rotate(90)" fill={G}/>
  </g>},
  "brigadni-general": { vb:"0 0 69.498 24.087", el: <g transform="translate(-240.998 -869.975)">
    <path d={BODY} transform="translate(292.494 894.061) rotate(180)" fill={BG}/>
    <path d={GP} transform="translate(-20926 -7034.024)" fill={G2}/>
    <path d={S5} transform="translate(257.996 876.194) rotate(90)" fill={G}/>
  </g>},
  generalmajor: { vb:"0 0 69.498 24.086", el: <g transform="translate(-240.998 -917.567)">
    <path d={BODY} transform="translate(292.494 941.652) rotate(180)" fill={BG}/>
    <path d={GP} transform="translate(-20926 -6986.434)" fill={G}/>
    <path d={S5} transform="translate(257.996 923.785) rotate(90)" fill={G}/>
    <path d={S5} transform="translate(270.992 923.785) rotate(90)" fill={G}/>
  </g>},
  generalporucik: { vb:"0 0 69.498 24.087", el: <g transform="translate(-240.998 -965.157)">
    <path d={BODY} transform="translate(292.494 989.243) rotate(180)" fill={BG}/>
    <path d={GP} transform="translate(-20926 -6938.842)" fill={G}/>
    <path d={S5} transform="translate(257.996 971.376) rotate(90)" fill={G}/>
    <path d={S5} transform="translate(270.992 971.376) rotate(90)" fill={G}/>
    <path d={S5} transform="translate(283.988 971.376) rotate(90)" fill={G}/>
  </g>},
  "armadni-general": { vb:"0 0 69.498 24.086", el: <g transform="translate(-240.998 -1012.748)">
    <path d={BODY} transform="translate(292.494 1036.833) rotate(180)" fill={BG}/>
    <path d={GP} transform="translate(-20926 -6891.252)" fill={G}/>
    <path d={S5} transform="translate(257.996 1018.967) rotate(90)" fill={G}/>
    <path d={S5} transform="translate(270.992 1018.967) rotate(90)" fill={G}/>
    <path d={S5} transform="translate(283.988 1018.967) rotate(90)" fill={G}/>
    <path d={S5} transform="translate(296.984 1018.967) rotate(90)" fill={G}/>
  </g>},
};

function Epaulette({ id, scale = 5 }) {
  const r = RANKS_SVG[id];
  if (!r) return null;
  const [,, vw, vh] = r.vb.split(" ").map(Number);
  return (
    <svg width={vw*scale} height={vh*scale} viewBox={r.vb} xmlns="http://www.w3.org/2000/svg">
      {r.el}
    </svg>
  );
}

const ALL_RANKS = [
  { id:"vojin",            name:"Vojín",            group:"Mužstvo" },
  { id:"svobodnik",        name:"Svobodník",        group:"Mužstvo" },
  { id:"desatnik",         name:"Desátník",         group:"Mužstvo" },
  { id:"cetar",            name:"Četař",            group:"Mužstvo" },
  { id:"rotny",            name:"Rotný",            group:"Poddůstojníci" },
  { id:"rotmistr",         name:"Rotmistr",         group:"Poddůstojníci" },
  { id:"nadrotmistr",      name:"Nadrotmistr",      group:"Poddůstojníci" },
  { id:"praporcik",        name:"Praporčík",        group:"Poddůstojníci" },
  { id:"nadpraporcik",     name:"Nadpraporčík",     group:"Poddůstojníci" },
  { id:"stabni-praporcik", name:"Štábní praporčík", group:"Poddůstojníci" },
  { id:"porucik",          name:"Poručík",          group:"Důstojníci" },
  { id:"nadporucik",       name:"Nadporučík",       group:"Důstojníci" },
  { id:"kapitan",          name:"Kapitán",          group:"Důstojníci" },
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
  "Velitel to neviděl. Dál! →",
  "Bude lépe. Pravděpodobně. →",
];

const norm = s => s.trim().toLowerCase()
  .replace(/á/g,"a").replace(/č/g,"c").replace(/ď/g,"d")
  .replace(/[éě]/g,"e").replace(/í/g,"i").replace(/ň/g,"n")
  .replace(/ó/g,"o").replace(/ř/g,"r").replace(/š/g,"s")
  .replace(/ť/g,"t").replace(/[úů]/g,"u").replace(/ý/g,"y").replace(/ž/g,"z");

const ok = (ans, rank) => norm(ans) === norm(rank.name);

function shuffle(arr) {
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}

export default function App() {
  const [queue, setQueue] = useState([]);
  const [cur, setCur] = useState(null);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState("start");
  const [wrongRank, setWrongRank] = useState(null);
  const [wrongInput, setWrongInput] = useState("");
  const [pending, setPending] = useState([]);
  const [score, setScore] = useState({c:0,w:0,t:0});
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [funny, setFunny] = useState(FUNNY[0]);

  const advance = useCallback((q, pnd, ans) => {
    let nq=[...q], np=[...pnd];
    if(np.length>0 && ans>0 && ans%3===0){
      const r=np.shift();
      nq=[{rank:r,type:"retry"},...nq];
    }
    if(nq.length===0 && np.length===0){setPhase("done");return;}
    if(nq.length===0){nq=np.map(r=>({rank:r,type:"retry"}));np=[];}
    setQueue(nq.slice(1));
    setPending(np);
    setCur(nq[0]);
    setInput("");
    setPhase("q");
  },[]);

  const start = () => {
    const q=shuffle(ALL_RANKS).map(r=>({rank:r,type:"normal"}));
    setQueue(q.slice(1)); setCur(q[0]);
    setPhase("q"); setInput(""); setPending([]);
    setScore({c:0,w:0,t:0}); setStreak(0); setAnswered(0);
  };

  const submit = () => {
    if(!input.trim()||phase!=="q") return;
    const correct=ok(input,cur.rank);
    const na=answered+1;
    setAnswered(na);
    if(correct){
      setScore(s=>({...s,c:s.c+1,t:s.t+1}));
      setStreak(s=>s+1);
      const np=[...pending];
      if(cur.type==="normal") np.push({...cur.rank,_confirm:true});
      advance(queue,np,na);
    } else {
      setScore(s=>({...s,w:s.w+1,t:s.t+1}));
      setStreak(0);
      setWrongRank(cur.rank);
      setWrongInput(input);
      setFunny(FUNNY[Math.floor(Math.random()*FUNNY.length)]);
      setPhase("wrong");
    }
  };

  const cont = () => {
    const np=[...pending,wrongRank];
    setWrongRank(null);
    advance(queue,np,answered);
  };

  const dispRank = phase==="wrong" ? wrongRank : cur?.rank;
  const pct = Math.min(100, answered/ALL_RANKS.length*100);

  const wrap = (children) => (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#141a0d,#1e2814,#141a0d)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"Georgia,serif",padding:"20px",color:"#e0d8c0"}}>
      {children}
    </div>
  );

  const cardStyle = {background:"linear-gradient(170deg,#252f18,#1a2210)",border:"1px solid #3a4a28",borderRadius:"18px",padding:"36px 28px",width:"100%",maxWidth:"420px",boxShadow:"0 24px 64px rgba(0,0,0,0.6)",display:"flex",flexDirection:"column",alignItems:"center",gap:"16px"};
  const btnStyle = {background:"linear-gradient(135deg,#3a5a18,#5a7a28)",color:"#e0d8c0",border:"none",borderRadius:"9px",padding:"13px 0",fontSize:"15px",cursor:"pointer",fontFamily:"Georgia,serif",width:"100%"};

  if(phase==="start") return wrap(
    <div style={cardStyle}>
      <div style={{fontSize:"26px",fontWeight:"bold",color:"#c8a840"}}>🎖 Vojenské hodnosti AČR</div>
      <p style={{color:"#8a9070",textAlign:"center",margin:0,fontSize:"14px"}}>Trénink rozpoznávání nárameníků.</p>
      <div style={{background:"#161e0e",border:"1px solid #2e3d1e",borderRadius:"10px",padding:"14px 18px",width:"100%",boxSizing:"border-box"}}>
        <p style={{margin:"0 0 6px",color:"#c8a840",fontWeight:"bold",fontSize:"13px"}}>Jak to funguje</p>
        <ul style={{margin:0,paddingLeft:"16px",color:"#9a9880",fontSize:"13px",lineHeight:"1.9"}}>
          <li>Uvidíš nárameník → napiš hodnost</li>
          <li>Správně → hodnost se zopakuje za ~3 otázky</li>
          <li>Špatně → uvidíš správnou odpověď i nárameník, hodnost se vrátí za 3 otázky</li>
          <li>Diakritika není povinná</li>
        </ul>
      </div>
      <button style={btnStyle} onClick={start}>Začít trénink</button>
    </div>
  );

  if(phase==="done") {
    const p=score.t>0?Math.round(score.c/score.t*100):0;
    return wrap(
      <div style={cardStyle}>
        <div style={{fontSize:"26px",fontWeight:"bold",color:"#c8a840"}}>Hotovo! 🎯</div>
        <div style={{display:"flex",gap:"28px",padding:"16px 0"}}>
          {[{n:score.c,l:"správně"},{n:score.w,l:"chyb"},{n:p+"%",l:"úspěšnost",col:p>=80?"#88c870":"#e07050"}].map(x=>(
            <div key={x.l} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
              <span style={{fontSize:"34px",fontWeight:"bold",color:x.col||"#c8a840"}}>{x.n}</span>
              <span style={{fontSize:"12px",color:"#6a7a58"}}>{x.l}</span>
            </div>
          ))}
        </div>
        <button style={btnStyle} onClick={start}>Znovu</button>
      </div>
    );
  }

  return wrap(<>
    <div style={{display:"flex",alignItems:"center",gap:"10px",width:"100%",maxWidth:"420px",marginBottom:"12px"}}>
      <span style={{fontSize:"12px",color:"#7a8a6a",minWidth:"48px"}}>{answered}/{ALL_RANKS.length}</span>
      <div style={{flex:1,height:"5px",background:"#2a3a1a",borderRadius:"3px",overflow:"hidden"}}>
        <div style={{height:"100%",background:"linear-gradient(90deg,#4a7a28,#c8a840)",width:`${pct}%`,transition:"width 0.5s ease"}}/>
      </div>
      <span style={{fontSize:"12px",color:"#7a8a6a",minWidth:"64px",textAlign:"right"}}>✓{score.c} ✗{score.w}</span>
    </div>

    <div style={{...cardStyle,gap:"14px",padding:"32px 28px"}}>
      {phase==="q" && cur?.type==="retry" && <div style={{background:"#1a2840",border:"1px solid #2a4060",color:"#6a9ab8",borderRadius:"6px",padding:"3px 10px",fontSize:"11px",alignSelf:"flex-start"}}>🔁 Opakování</div>}
      {phase==="q" && cur?.rank?._confirm && <div style={{background:"#162418",border:"1px solid #2a4828",color:"#6ab878",borderRadius:"6px",padding:"3px 10px",fontSize:"11px",alignSelf:"flex-start"}}>✅ Potvrzení</div>}

      <div style={{display:"flex",justifyContent:"center",alignItems:"center",padding:"20px 0 8px",background:"rgba(0,0,0,0.2)",borderRadius:"12px",width:"100%",minHeight:"130px"}}>
        {dispRank && <Epaulette id={dispRank.id} scale={5}/>}
      </div>

      {dispRank && <div style={{fontSize:"11px",color:"#6a7a58",letterSpacing:"0.12em",textTransform:"uppercase"}}>{dispRank.group}</div>}

      {phase==="q" && <>
        <input autoFocus key={cur?.rank?.id}
          style={{width:"100%",background:"#161e0e",border:"2px solid #3a4a28",borderRadius:"10px",padding:"11px 15px",fontSize:"16px",color:"#e0d8c0",outline:"none",fontFamily:"Georgia,serif",boxSizing:"border-box"}}
          value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter")submit();}}
          placeholder="Napiš hodnost..."
        />
        <button style={{...btnStyle,fontSize:"14px",padding:"12px 0"}} onClick={submit}>Odpovědět</button>
        {streak>=3 && <div style={{fontSize:"13px",color:"#c8a840"}}>🔥 Série: {streak} v řadě</div>}
      </>}

      {phase==="wrong" && wrongRank && <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"10px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px",padding:"8px 14px",background:"rgba(180,60,30,0.12)",borderRadius:"8px",border:"1px solid rgba(180,60,30,0.25)"}}>
          <span style={{fontSize:"12px",color:"#9a7060",minWidth:"110px"}}>Tvoje odpověď:</span>
          <span style={{fontSize:"15px",color:"#c08070",textDecoration:"line-through"}}>{wrongInput}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"10px",padding:"10px 14px",background:"rgba(60,140,60,0.12)",borderRadius:"8px",border:"1px solid rgba(60,140,60,0.3)"}}>
          <span style={{fontSize:"12px",color:"#6a9060",minWidth:"110px"}}>Správně:</span>
          <span style={{fontSize:"22px",color:"#88c870",fontWeight:"bold"}}>{wrongRank.name}</span>
        </div>
        <p style={{margin:"2px 0 0",fontSize:"12px",color:"#5a6a48",textAlign:"center"}}>Hodnost se vrátí za 3 otázky.</p>
        <button style={{...btnStyle,fontSize:"14px",padding:"12px 0",marginTop:"4px"}} onClick={cont}>{funny}</button>
      </div>}
    </div>
  </>);
}

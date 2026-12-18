
// core.ts — ARA 1569 Research Ethics Planner.
// Educational heuristic only; the institution's ethics committee decides.
export class Erro extends Error {}
export interface Protocol { id:string; title:string; participants:number; vulnerable:boolean;
  consent:string; dataSensitivity:string; anonymized:boolean; intervention:string; risk:string;
  documentsReady:number; documentsTotal:number; dataRetentionYears:number; sharingExternal:boolean }
const CONSENT=["documented","verbal","waived","none"];
const SENS=["low","medium","high"]; const INTERV=["none","survey","behavioral","clinical"]; const RISK=["minimal","moderate","high"];
function num(v:unknown,name:string,min=0):number{ if(typeof v!=="number"||!Number.isFinite(v)||v<min) throw new Erro(name+" must be a number >= "+min); return v; }
function bool(v:unknown,name:string):boolean{ if(typeof v!=="boolean") throw new Erro(name+" must be a boolean"); return v; }
function oneOf(v:unknown,name:string,allowed:string[]):string{ if(typeof v!=="string"||!allowed.includes(v)) throw new Erro(name+" must be one of "+allowed.join("|")); return v; }
export function validateProtocol(raw:unknown,index=0):Protocol{
  if(!raw||typeof raw!=="object"||Array.isArray(raw)) throw new Erro("protocol "+index+" must be an object");
  const o=raw as Record<string,unknown>;
  if(typeof o.title!=="string"||!o.title.trim()) throw new Erro("title must be a non-empty string");
  const ready=num(o.documentsReady??0,"documentsReady"), total=num(o.documentsTotal??1,"documentsTotal");
  if(total<1) throw new Erro("documentsTotal must be >= 1");
  if(ready>total) throw new Erro("documentsReady cannot exceed documentsTotal");
  return {id:typeof o.id==="string"&&o.id?o.id:"P"+(index+1),title:o.title.trim(),
    participants:Math.floor(num(o.participants??0,"participants")),
    vulnerable:bool(o.vulnerable??false,"vulnerable"),
    consent:oneOf(o.consent??"none","consent",CONSENT),
    dataSensitivity:oneOf(o.dataSensitivity??"low","dataSensitivity",SENS),
    anonymized:bool(o.anonymized??false,"anonymized"),
    intervention:oneOf(o.intervention??"none","intervention",INTERV),
    risk:oneOf(o.risk??"minimal","risk",RISK),
    documentsReady:ready,documentsTotal:total,
    dataRetentionYears:num(o.dataRetentionYears??5,"dataRetentionYears"),
    sharingExternal:bool(o.sharingExternal??false,"sharingExternal")};
}
export function reviewLevel(p:Protocol):string{
  if(p.risk==="high"||p.intervention==="clinical"||(p.vulnerable&&p.dataSensitivity==="high"&&!p.anonymized))return "full_board";
  if(p.vulnerable||p.risk==="moderate"||p.intervention==="behavioral"||p.dataSensitivity==="high")return "expedited";
  return "minimal";
}
const round2=(x:number)=>Math.round(x*100)/100;
export function assess(input:unknown){
  const list=Array.isArray(input)?input:(input as any)?.protocols;
  if(!Array.isArray(list)||list.length===0) throw new Erro("expected {\"protocols\":[...]} with at least one protocol");
  const items=list.map((raw,i)=>{
    const p=validateProtocol(raw,i); const flags:string[]=[];
    let score=40*(p.documentsReady/p.documentsTotal);
    if(p.documentsReady<p.documentsTotal)flags.push("documents_incomplete");
    score+= p.consent==="documented"?25:p.consent==="verbal"?15:p.consent==="waived"?10:0;
    if(p.participants>0&&p.consent==="none")flags.push("consent_missing");
    if(p.anonymized)score+=15; else if(p.dataSensitivity==="low")score+=8; else flags.push("not_anonymized");
    if(p.dataRetentionYears<=5)score+=10; else if(p.dataRetentionYears<=10)score+=5; else flags.push("long_retention");
    if(!p.sharingExternal)score+=10; else flags.push("external_sharing");
    if(p.vulnerable)flags.push("vulnerable_participants");
    if(p.dataSensitivity==="high")flags.push("sensitive_data");
    if(p.risk==="high")flags.push("high_risk");
    score=Math.max(0,Math.min(100,round2(score)));
    const blocked=p.participants>0&&p.consent==="none";
    const status=blocked?"blocked":score>=80?"ready":"needs_work";
    return {id:p.id,name:p.title,score,status,flags,
      metrics:{reviewLevel:reviewLevel(p),participants:p.participants,consent:p.consent,
        documents:p.documentsReady+"/"+p.documentsTotal,dataSensitivity:p.dataSensitivity,risk:p.risk}};
  }).sort((a,b)=>a.score-b.score||a.id.localeCompare(b.id));
  const recs=new Set<string>(["consult_committee"]);
  for(const it of items)for(const f of it.flags){
    if(f==="documents_incomplete")recs.add("complete_documents");
    if(f==="consent_missing"||f==="vulnerable_participants")recs.add("strengthen_consent");
    if(f==="not_anonymized"||f==="sensitive_data")recs.add("anonymize_data");
    if(f==="long_retention"||f==="external_sharing")recs.add("data_plan");
  }
  recs.add("pilot");
  const best=[...items].sort((a,b)=>b.score-a.score)[0];
  return {items,summary:{count:items.length,
    averageScore:round2(items.reduce((s,i)=>s+i.score,0)/items.length),
    flagged:items.filter(i=>i.status!=="ready").length,top:best.name,recommendations:[...recs]}};
}
export const DEMO_PROTOCOLS=[
 {id:"E1",title:"School meals survey (fictional)",participants:240,vulnerable:true,consent:"documented",dataSensitivity:"medium",anonymized:true,intervention:"survey",risk:"minimal",documentsReady:8,documentsTotal:8,dataRetentionYears:5,sharingExternal:false},
 {id:"E2",title:"Clinical sleep trial (fictional)",participants:60,vulnerable:true,consent:"documented",dataSensitivity:"high",anonymized:false,intervention:"clinical",risk:"high",documentsReady:9,documentsTotal:12,dataRetentionYears:15,sharingExternal:true},
 {id:"E3",title:"Anonymous transit poll (fictional)",participants:900,vulnerable:false,consent:"waived",dataSensitivity:"low",anonymized:true,intervention:"survey",risk:"minimal",documentsReady:5,documentsTotal:5,dataRetentionYears:3,sharingExternal:false},
 {id:"E4",title:"Workplace interviews (fictional)",participants:35,vulnerable:false,consent:"verbal",dataSensitivity:"medium",anonymized:true,intervention:"behavioral",risk:"moderate",documentsReady:6,documentsTotal:9,dataRetentionYears:7,sharingExternal:false},
 {id:"E5",title:"Genomic cohort (fictional)",participants:120,vulnerable:true,consent:"documented",dataSensitivity:"high",anonymized:false,intervention:"none",risk:"moderate",documentsReady:10,documentsTotal:11,dataRetentionYears:20,sharingExternal:true},
 {id:"E6",title:"Classroom observation (fictional)",participants:80,vulnerable:true,consent:"none",dataSensitivity:"medium",anonymized:false,intervention:"behavioral",risk:"minimal",documentsReady:3,documentsTotal:8,dataRetentionYears:5,sharingExternal:false},
];
export function demo(){ return assess({protocols:DEMO_PROTOCOLS}); }

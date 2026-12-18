
import { test } from "node:test";
import assert from "node:assert/strict";
import { assess, demo, reviewLevel, validateProtocol, Erro } from "../src/core.ts";
import { gerarGrafico } from "../src/grafico.ts";
const base={title:"Study",participants:50,vulnerable:false,consent:"documented",dataSensitivity:"low",
  anonymized:true,intervention:"survey",risk:"minimal",documentsReady:8,documentsTotal:8,
  dataRetentionYears:5,sharingExternal:false};
test("complete low-risk protocol is ready, minimal review",()=>{
  const r=assess({protocols:[base]});
  assert.equal(r.items[0].status,"ready"); assert.equal(r.items[0].score,100);
  assert.equal(r.items[0].metrics.reviewLevel,"minimal");
});
test("clinical high-risk goes to full board",()=>{
  const p=validateProtocol({...base,intervention:"clinical",risk:"high",vulnerable:true});
  assert.equal(reviewLevel(p),"full_board");
});
test("vulnerable survey is expedited",()=>{
  const p=validateProtocol({...base,vulnerable:true});
  assert.equal(reviewLevel(p),"expedited");
});
test("participants without consent are blocked",()=>{
  const r=assess({protocols:[{...base,consent:"none"}]});
  assert.equal(r.items[0].status,"blocked");
  assert.ok(r.items[0].flags.includes("consent_missing"));
  assert.ok(r.summary.recommendations.includes("strengthen_consent"));
});
test("incomplete documents and sensitive data are flagged",()=>{
  const r=assess({protocols:[{...base,documentsReady:3,dataSensitivity:"high",anonymized:false,dataRetentionYears:20,sharingExternal:true}]});
  for(const f of ["documents_incomplete","sensitive_data","not_anonymized","long_retention","external_sharing"])
    assert.ok(r.items[0].flags.includes(f),f);
});
test("invalid input throws",()=>{
  assert.throws(()=>assess({protocols:[]}),Erro);
  assert.throws(()=>assess({protocols:[{...base,consent:"maybe"}]}),Erro);
  assert.throws(()=>assess({protocols:[{...base,documentsReady:9}]}),Erro);
  assert.throws(()=>assess({protocols:[{...base,participants:-1}]}),Erro);
});
test("demo has a blocked and a ready protocol, sorted by score",()=>{
  const d=demo();
  assert.equal(d.summary.count,6);
  assert.ok(d.items.some(i=>i.status==="blocked"));
  assert.ok(d.items.some(i=>i.status==="ready"));
  assert.ok(d.items[0].score<=d.items[d.items.length-1].score);
});
test("demo and chart deterministic, committee advice present",()=>{
  assert.deepEqual(demo(),demo());
  assert.equal(gerarGrafico(),gerarGrafico());
  assert.ok(demo().summary.recommendations.includes("consult_committee"));
});


import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";
let server:any, base="";
before(async()=>{ server=criarServidor(); await new Promise<void>(r=>server.listen(0,"127.0.0.1",r));
  base="http://127.0.0.1:"+server.address().port; });
after(()=>server.close());
test("health contract",async()=>{
  const j=await (await fetch(base+"/api/health")).json();
  assert.deepEqual(j,{ok:true,agente:"ara1569",porta:15690});
  assert.equal(PORTA_PADRAO,15690);
});
test("demo and page",async()=>{
  const j=await (await fetch(base+"/api/demo")).json();
  assert.ok(j.items.length>=3); assert.ok(j.summary.count===j.items.length);
  const html=await (await fetch(base+"/")).text();
  assert.ok(html.includes('data-lang="pt"'));
});
test("POST main endpoint and invalid input",async()=>{
  const ok=await fetch(base+"/api/assess",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({"protocols":[{"title":"Poll","participants":10,"consent":"documented","documentsReady":5,"documentsTotal":5,"anonymized":true}]})});
  assert.equal(ok.status,200); const j=await ok.json(); assert.ok(j.items.length>=1);
  const bad=await fetch(base+"/api/assess",{method:"POST",headers:{"content-type":"application/json"},body:"{nope"});
  assert.equal(bad.status,400);
  const nf=await fetch(base+"/nope"); assert.equal(nf.status,404);
});

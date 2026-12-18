
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { Erro } from "./core.ts";
import { demo, runMain, TITLES } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
export { VERSAO };
const CMD="assess", AGENTE="ara1569";
export function relatorio(data:any, lang="en"):string{
  const lines=[(TITLES as any)[lang]||TITLES.en];
  for(const it of data.items)
    lines.push("- "+it.name+"  score "+it.score+"  "+it.status+(it.flags.length?"  ["+it.flags.join(", ")+"]":""));
  const s=data.summary;
  lines.push(s.count+" items · average "+s.averageScore+" · flagged "+s.flagged+" · top "+s.top);
  lines.push("next: "+s.recommendations.join(", "));
  return lines.join("\n");
}
export function main(argv:string[]):number{
  const [cmd,...rest]=argv;
  const li=rest.indexOf("--lang"); const lang=li>=0&&["en","pt","es"].includes(rest[li+1])?rest[li+1]:"en";
  try{
    if(cmd==="--version"||cmd==="version") console.log(AGENTE+" "+VERSAO);
    else if(cmd===undefined||cmd==="help"||cmd==="--help")
      console.log("ARA 1569 · Research Ethics Planner "+VERSAO+"\nUsage: ./bin/ara1569 demo|"+CMD+" <file.json>|grafico [out.svg]|serve|--version [--lang en|pt|es] [--json]\nLocal only at http://127.0.0.1:15690/");
    else if(cmd==="demo"){ const d=demo(); console.log(rest.includes("--json")?JSON.stringify(d,null,2):relatorio(d,lang)); }
    else if(cmd===CMD){
      const file=rest.find(x=>!x.startsWith("--")&&x!==lang);
      if(!file) throw new Erro("usage: ara1569 "+CMD+" exemplo/protocols.json");
      let parsed:unknown;
      try{ parsed=JSON.parse(readFileSync(file,"utf-8")); }
      catch(e){ throw new Erro("could not read JSON from "+file+": "+(e as Error).message); }
      const d=runMain(parsed);
      console.log(rest.includes("--json")?JSON.stringify(d,null,2):relatorio(d,lang));
    }
    else if(cmd==="grafico"){
      const svg=gerarGrafico(); const file=rest.find(x=>!x.startsWith("--"));
      if(file){ writeFileSync(file,svg); console.log("wrote "+file); } else process.stdout.write(svg);
    }
    else if(cmd==="serve"){
      const pi=rest.indexOf("--porta"); const porta=pi>=0?Number(rest[pi+1]):PORTA_PADRAO;
      if(!Number.isInteger(porta)||porta<1||porta>65535) throw new Erro("--porta must be 1..65535");
      servir(porta);
    }
    else { console.error("unknown command: "+cmd); return 2; }
    return 0;
  }catch(e){ console.error("error: "+(e instanceof Error?e.message:String(e))); return 1; }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  process.exitCode=main(process.argv.slice(2));


import { demo } from "./demo.ts";
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
export function gerarGrafico():string{
  const data=demo(); const items=data.items.slice(0,10);
  const w=920,h=90+items.length*52;
  let rows="";
  items.forEach((it:any,i:number)=>{
    const y=76+i*52, bw=Math.round(520*Math.max(0,Math.min(100,it.score))/100);
    rows+='<text x="36" y="'+(y+20)+'" fill="#e6edf5" font-size="16">'+esc(it.name.slice(0,34))+'</text>'
      +'<rect x="330" y="'+y+'" width="520" height="24" rx="12" fill="#232b3a"/>'
      +'<rect x="330" y="'+y+'" width="'+bw+'" height="24" rx="12" fill="#2dd4bf"/>'
      +'<text x="862" y="'+(y+19)+'" fill="#2dd4bf" font-size="16" font-weight="bold">'+it.score+'</text>';
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="ARA 1569 demo scores">'
    +'<rect width="'+w+'" height="'+h+'" rx="24" fill="#0b0f17"/>'
    +'<text x="36" y="44" fill="#f2f5f9" font-size="26" font-weight="bold">ARA 1569 · Research Ethics Planner — demo scores</text>'
    +rows+'</svg>\n';
}

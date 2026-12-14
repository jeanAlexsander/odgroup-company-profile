import { chromium } from "@playwright/test";
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("measurements/about/flow",{recursive:true});
const jobs=[["local","http://127.0.0.1:3107/about",1521],["local","http://127.0.0.1:3107/about",390],["reference","https://www.humaan.com/about",1521],["reference","https://www.humaan.com/about",390]];
const browser=await chromium.launch();
for(const [target,base,width] of jobs){
  const page=await browser.newPage({viewport:{width,height:width>760?900:844}});
  await page.goto(base,{waitUntil:"domcontentloaded",timeout:60000});
  await page.waitForTimeout(target==="reference"?2500:1200);
  await page.evaluate(()=>document.fonts.ready);
  const data=await page.evaluate((target)=>{
    const main=document.querySelector("main");
    const out=[];
    for(const el of [...main.children, document.querySelector("footer")]){
      const cs=getComputedStyle(el);
      out.push({
        tag:el.tagName.toLowerCase(),
        cls:typeof el.className==="string"?el.className:"",
        top:el.offsetTop,
        h:el.offsetHeight,
        mt:cs.marginTop, mb:cs.marginBottom, pt:cs.paddingTop, pb:cs.paddingBottom,
      });
    }
    return {clientWidth:document.documentElement.clientWidth, mainH:main.offsetHeight, out};
  },target);
  writeFileSync(`measurements/about/flow/${target}-${width}.json`,JSON.stringify(data,null,2));
  console.log("\n###",target,width);
  for(let i=0;i<data.out.length;i++){
    const o=data.out[i];
    const prev=i?data.out[i-1]:null;
    const gap=prev?(o.top-(prev.top+prev.h)):null;
    console.log(i,o.tag,o.cls.slice(0,22),"top",o.top,"h",o.h,"gapPrev",gap,"mt",o.mt,"mb",o.mb,"pt",o.pt,"pb",o.pb);
  }
  await page.close();
}
await browser.close();
